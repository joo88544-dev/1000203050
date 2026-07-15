import { useState, type FormEvent, type KeyboardEvent } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Send, Search } from 'lucide-react';
import { useMessages } from '../hooks/useMessages';
import { useAutoScroll } from '../hooks/useAutoScroll';

export default function MessagesPage() {
  const {
    threads,
    activeThread,
    activeThreadId,
    sendMessage,
    selectThread,
    searchThreads,
    formatTime,
  } = useMessages();
  const [input, setInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const bottomRef = useAutoScroll([activeThread?.messages]);

  const displayedThreads = searchQuery.trim()
    ? searchThreads(searchQuery)
    : threads;

  const handleSend = (e?: FormEvent) => {
    e?.preventDefault();
    if (!input.trim()) return;
    sendMessage(input.trim());
    setInput('');
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-card border border-safespace-purple-pale/40 overflow-hidden"
      >
        <div className="flex items-center gap-3 p-5 sm:p-6 border-b border-gray-100">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md">
            <MessageCircle size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Messages</h2>
            <p className="text-sm text-gray-500">Connect with your support network</p>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row min-h-[28rem]">
          <div className="lg:w-80 border-b lg:border-b-0 lg:border-r border-gray-100">
            <div className="p-3 border-b border-gray-100">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-100">
                <Search size={16} className="text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search conversations..."
                  className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
                />
              </div>
            </div>
            <div className="max-h-80 lg:max-h-[28rem] overflow-y-auto custom-scroll">
              {displayedThreads.map((thread) => (
                <button
                  key={thread.id}
                  onClick={() => selectThread(thread.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                    activeThreadId === thread.id
                      ? 'bg-primary-50 border-l-2 border-primary-500'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="relative flex-shrink-0">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                      style={{ backgroundColor: thread.avatarBg }}
                    >
                      {thread.avatarText}
                    </div>
                    {thread.isOnline && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-emerald-500 rounded-full ring-2 ring-white" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-gray-800 truncate">
                        {thread.participantName}
                      </span>
                      <span className="text-xs text-gray-400 flex-shrink-0">
                        {formatTime(thread.updatedAt)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 truncate">{thread.lastMessage}</p>
                  </div>
                  {thread.unreadCount > 0 && (
                    <span className="text-xs font-semibold bg-pink-500 text-white px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                      {thread.unreadCount}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 flex flex-col min-h-[20rem]">
            {activeThread ? (
              <>
                <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-100">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                    style={{ backgroundColor: activeThread.avatarBg }}
                  >
                    {activeThread.avatarText}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-800">
                      {activeThread.participantName}
                    </p>
                    <p className="text-xs text-gray-400">
                      {activeThread.isOnline ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto custom-scroll p-5 space-y-3">
                  {activeThread.messages.map((msg) => {
                    const isMe = msg.senderId === 'me';
                    return (
                      <div
                        key={msg.id}
                        className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                            isMe
                              ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-tr-sm'
                              : 'bg-gray-100 text-gray-700 rounded-tl-sm'
                          }`}
                        >
                          <p className="text-sm leading-relaxed">{msg.content}</p>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={bottomRef} />
                </div>

                <form
                  onSubmit={handleSend}
                  className="flex items-center gap-2 p-4 border-t border-gray-100"
                >
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={onKeyDown}
                    placeholder="Type a message..."
                    className="flex-1 text-sm bg-gray-50 rounded-xl px-4 py-2.5 outline-none border border-gray-100 focus:border-primary-300"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim()}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 text-white flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
                  >
                    <Send size={16} />
                  </button>
                </form>
              </>
            ) : (
              <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
                Select a conversation to start messaging
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
