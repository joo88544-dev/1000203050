import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCommunity } from '../hooks/useCommunity';
import { useSettings } from '../context/SettingsContext';
import { moodOptions } from '../data';
import PostCard from './ui/PostCard';

interface CommunityFeedProps {
  fullPage?: boolean;
}

export default function CommunityFeed({ fullPage = false }: CommunityFeedProps) {
  const { posts, createPost, toggleLike, addComment, deletePost, getTimeAgo, anonymousMode, setAnonymousMode } =
    useCommunity();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [showCreate, setShowCreate] = useState(false);
  const [newContent, setNewContent] = useState('');
  const [selectedMood, setSelectedMood] = useState(moodOptions[0]);
  const [visibleCount, setVisibleCount] = useState(fullPage ? posts.length : 2);

  const displayPosts = fullPage ? posts.slice(0, visibleCount) : posts.slice(0, 2);

  const handleCreate = () => {
    if (!newContent.trim()) return;
    createPost(
      newContent.trim(),
      `Feeling ${selectedMood.label.toLowerCase()}`,
      selectedMood.color,
      settings.profile.name,
      settings.profile.avatarText,
    );
    setNewContent('');
    setShowCreate(false);
    if (!fullPage) setVisibleCount(2);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
    >
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="font-bold text-gray-800 text-lg">Community Feed</h2>
          <p className="text-sm text-gray-500">Supportive stories from the community</p>
        </div>
        <div className="flex items-center gap-2">
          {fullPage && (
            <label className="flex items-center gap-2 text-xs text-gray-500 cursor-pointer">
              <input
                type="checkbox"
                checked={anonymousMode}
                onChange={(e) => setAnonymousMode(e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              Anonymous
            </label>
          )}
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 bg-primary-50 hover:bg-primary-100 px-3 py-2 rounded-lg transition-colors"
          >
            <Plus size={16} />
            <span className="hidden sm:inline">Share</span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showCreate && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-5 overflow-hidden"
          >
            <div className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-gray-700">New Post</span>
                <button onClick={() => setShowCreate(false)} className="text-gray-400 hover:text-gray-600">
                  <X size={16} />
                </button>
              </div>
              <textarea
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                placeholder="Share your thoughts with the community..."
                rows={3}
                className="w-full text-sm bg-white rounded-lg px-3 py-2 outline-none border border-gray-200 focus:border-primary-300 resize-none"
              />
              <div className="flex flex-wrap gap-2">
                {moodOptions.map((m) => (
                  <button
                    key={m.label}
                    onClick={() => setSelectedMood(m)}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      selectedMood.label === m.label
                        ? 'ring-2 ring-primary-400 bg-white'
                        : 'bg-white hover:bg-primary-50'
                    }`}
                  >
                    {m.emoji} {m.label}
                  </button>
                ))}
              </div>
              <button
                onClick={handleCreate}
                disabled={!newContent.trim()}
                className="w-full py-2 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg hover:opacity-90 transition-opacity disabled:opacity-50"
              >
                Post to Community
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="space-y-4">
        {displayPosts.map((post, i) => (
          <PostCard
            key={post.id}
            post={post}
            index={i}
            timeAgo={getTimeAgo(post.timestamp)}
            onLike={toggleLike}
            onComment={(id, content) => addComment(id, content, settings.profile.name)}
            onDelete={post.isOwn ? deletePost : undefined}
            compact={!fullPage}
          />
        ))}
      </div>

      {fullPage && visibleCount < posts.length && (
        <button
          onClick={() => setVisibleCount((c) => c + 4)}
          className="w-full mt-5 py-2.5 text-sm font-medium text-primary-600 hover:text-primary-700 border border-primary-100 rounded-xl hover:bg-primary-50 transition-colors"
        >
          Load more posts
        </button>
      )}

      {!fullPage && (
        <button
          onClick={() => navigate('/community')}
          className="w-full mt-5 py-2.5 text-sm font-medium text-primary-600 hover:text-primary-700 border border-primary-100 rounded-xl hover:bg-primary-50 transition-colors"
        >
          View full community
        </button>
      )}
    </motion.div>
  );
}
