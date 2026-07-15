import { useState } from 'react';
import { motion } from 'framer-motion';
import { Users, UserPlus, UserCheck, UserX, Search } from 'lucide-react';
import { useFriends } from '../hooks/useFriends';

type Tab = 'friends' | 'requests' | 'suggested';

export default function FriendsPage() {
  const {
    friendList,
    incomingRequests,
    suggestedFriends,
    acceptRequest,
    declineRequest,
    sendRequest,
    removeFriend,
    searchFriends,
  } = useFriends();
  const [activeTab, setActiveTab] = useState<Tab>('friends');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: 'friends', label: 'Friends', count: friendList.length },
    { id: 'requests', label: 'Requests', count: incomingRequests.length },
    { id: 'suggested', label: 'Suggested', count: suggestedFriends.length },
  ];

  const getDisplayedFriends = () => {
    const list =
      activeTab === 'friends'
        ? friendList
        : activeTab === 'requests'
          ? incomingRequests
          : suggestedFriends;
    return searchQuery.trim() ? searchFriends(searchQuery).filter((f) => list.includes(f)) : list;
  };

  const displayed = getDisplayedFriends();

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md">
            <Users size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Friends</h2>
            <p className="text-sm text-gray-500">Your support network and connections</p>
          </div>
        </div>

        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100 mb-4">
          <Search size={16} className="text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search friends..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {tab.label}
              {tab.count > 0 && (
                <span className="ml-1.5 text-xs opacity-80">({tab.count})</span>
              )}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {displayed.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">
              {activeTab === 'friends'
                ? 'No friends yet. Check suggested connections!'
                : activeTab === 'requests'
                  ? 'No pending requests'
                  : 'No suggestions available'}
            </p>
          ) : (
            displayed.map((friend, i) => (
              <motion.div
                key={friend.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-gray-50/70 border border-gray-100"
              >
                <div className="relative flex-shrink-0">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center text-white font-semibold"
                    style={{ backgroundColor: friend.avatarBg }}
                  >
                    {friend.avatarText}
                  </div>
                  {friend.isOnline && (
                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{friend.name}</p>
                  <p className="text-xs text-gray-500 truncate">{friend.bio}</p>
                  {friend.mutualFriends > 0 && (
                    <p className="text-xs text-gray-400 mt-0.5">
                      {friend.mutualFriends} mutual friend{friend.mutualFriends !== 1 ? 's' : ''}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                  {activeTab === 'friends' && (
                    <button
                      onClick={() => removeFriend(friend.id)}
                      className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove friend"
                    >
                      <UserX size={16} />
                    </button>
                  )}
                  {activeTab === 'requests' && (
                    <>
                      <button
                        onClick={() => acceptRequest(friend.id)}
                        className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors"
                        title="Accept"
                      >
                        <UserCheck size={16} />
                      </button>
                      <button
                        onClick={() => declineRequest(friend.id)}
                        className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                        title="Decline"
                      >
                        <UserX size={16} />
                      </button>
                    </>
                  )}
                  {activeTab === 'suggested' && (
                    <button
                      onClick={() => sendRequest(friend.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-lg transition-colors"
                    >
                      <UserPlus size={14} />
                      Add
                    </button>
                  )}
                </div>
              </motion.div>
            ))
          )}
        </div>
      </motion.div>
    </div>
  );
}
