import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, MessageCircle, Share2, Trash2, Send } from 'lucide-react';
import type { Post } from '../../types';

interface PostCardProps {
  post: Post;
  index: number;
  timeAgo: string;
  onLike: (id: string) => void;
  onComment: (id: string, content: string) => void;
  onDelete?: (id: string) => void;
  compact?: boolean;
}

export default function PostCard({
  post,
  index,
  timeAgo,
  onLike,
  onComment,
  onDelete,
  compact = false,
}: PostCardProps) {
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [shared, setShared] = useState(false);

  const handleShare = async () => {
    const text = `${post.author}: ${post.content}`;
    if (navigator.share) {
      try {
        await navigator.share({ text });
        setShared(true);
      } catch {
        /* user cancelled */
      }
    } else {
      await navigator.clipboard.writeText(text);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    }
  };

  const handleComment = () => {
    if (!commentText.trim()) return;
    onComment(post.id, commentText.trim());
    setCommentText('');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.08 }}
      whileHover={{ y: -2 }}
      className="bg-white rounded-2xl p-5 shadow-card border border-safespace-purple-pale/40 hover:shadow-card-md transition-shadow"
    >
      <div className="flex items-start gap-3 mb-3">
        <div
          className="w-11 h-11 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
          style={{ backgroundColor: post.avatarBg }}
        >
          {post.avatarText}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-gray-800 text-sm">{post.author}</span>
            <span className="text-xs text-gray-400">· {timeAgo}</span>
            {post.isOwn && onDelete && (
              <button
                onClick={() => onDelete(post.id)}
                className="ml-auto p-1 text-gray-400 hover:text-red-500 transition-colors"
                aria-label="Delete post"
              >
                <Trash2 size={14} />
              </button>
            )}
          </div>
          <span
            className="inline-block mt-0.5 text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ color: post.moodColor, backgroundColor: `${post.moodColor}15` }}
          >
            {post.mood}
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-600 leading-relaxed mb-4">{post.content}</p>

      <div className="flex items-center gap-5 text-gray-400">
        <button
          onClick={() => onLike(post.id)}
          className={`flex items-center gap-1.5 text-xs transition-colors ${
            post.likedByMe ? 'text-pink-500' : 'hover:text-pink-500'
          }`}
        >
          <Heart size={16} fill={post.likedByMe ? 'currentColor' : 'none'} />
          <span>{post.likes}</span>
        </button>
        <button
          onClick={() => setShowComments(!showComments)}
          className="flex items-center gap-1.5 text-xs hover:text-primary-500 transition-colors"
        >
          <MessageCircle size={16} />
          <span>{post.comments.length}</span>
        </button>
        <button
          onClick={handleShare}
          className="flex items-center gap-1.5 text-xs hover:text-primary-500 transition-colors ml-auto"
        >
          <Share2 size={16} />
          <span className="hidden sm:inline">{shared ? 'Copied!' : 'Share'}</span>
        </button>
      </div>

      {showComments && !compact && (
        <div className="mt-4 pt-4 border-t border-gray-100 space-y-3">
          {post.comments.map((c) => (
            <div key={c.id} className="flex gap-2">
              <div className="w-7 h-7 rounded-full bg-gray-200 flex items-center justify-center text-xs font-semibold text-gray-600 flex-shrink-0">
                {c.author[0]}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold text-gray-700">{c.author}</p>
                <p className="text-sm text-gray-600">{c.content}</p>
              </div>
            </div>
          ))}
          <div className="flex items-center gap-2">
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleComment()}
              placeholder="Write a comment..."
              className="flex-1 text-sm bg-gray-50 rounded-lg px-3 py-2 outline-none border border-gray-100 focus:border-primary-300"
            />
            <button
              onClick={handleComment}
              disabled={!commentText.trim()}
              className="p-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors disabled:opacity-40"
            >
              <Send size={16} />
            </button>
          </div>
        </div>
      )}
    </motion.div>
  );
}
