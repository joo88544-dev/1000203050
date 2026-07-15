import { useNavigate } from 'react-router-dom';
import {
  Activity,
  Brain,
  MessageCircle,
  BookOpen,
  Users,
  Compass,
  ChevronRight,
  Heart,
  Bell,
  Clock,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { quickActions, resources } from '../../data';
import { useCommunity } from '../../hooks/useCommunity';
import { useNotifications } from '../../hooks/useNotifications';
import { useMoodTracker } from '../../hooks/useMoodTracker';
import { useChat } from '../../hooks/useChat';
import { useSettings } from '../../context/SettingsContext';
import Card from '../ui/Card';
import PostCard from '../ui/PostCard';

const iconMap: Record<string, LucideIcon> = {
  activity: Activity,
  brain: Brain,
  message: MessageCircle,
  book: BookOpen,
  users: Users,
  compass: Compass,
};

export function QuickActionsCard() {
  const navigate = useNavigate();

  return (
    <Card className="p-5" delay={0.1}>
      <h3 className="font-bold text-gray-800 mb-4">Quick Actions</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {quickActions.map((action, i) => {
          const Icon = iconMap[action.icon] ?? Activity;
          return (
            <motion.button
              key={action.label}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 + i * 0.05 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate(action.path)}
              className="flex flex-col items-center gap-2 p-4 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors group"
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${action.color} flex items-center justify-center text-white shadow-sm`}>
                <Icon size={18} />
              </div>
              <span className="text-xs font-semibold text-gray-700 group-hover:text-primary-600">{action.label}</span>
            </motion.button>
          );
        })}
      </div>
    </Card>
  );
}

export function CommunityPreview() {
  const { posts, toggleLike, addComment, getTimeAgo } = useCommunity();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const previewPosts = posts.slice(0, 2);

  return (
    <Card className="p-5" delay={0.12}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-800">Community</h3>
          <p className="text-xs text-gray-500">Latest from the community</p>
        </div>
        <button
          onClick={() => navigate('/community')}
          className="text-xs text-primary-600 font-medium hover:text-primary-700 flex items-center gap-0.5"
        >
          View all <ChevronRight size={14} />
        </button>
      </div>
      <div className="space-y-3">
        {previewPosts.map((post, i) => (
          <PostCard
            key={post.id}
            post={post}
            index={i}
            timeAgo={getTimeAgo(post.timestamp)}
            onLike={toggleLike}
            onComment={(id, content) => addComment(id, content, settings.profile.name)}
            compact
          />
        ))}
      </div>
    </Card>
  );
}

export function ResourcesPreview() {
  const navigate = useNavigate();
  const previewResources = resources.slice(0, 4);

  return (
    <Card className="p-5" delay={0.14}>
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-gray-800">Resources</h3>
          <p className="text-xs text-gray-500">Helpful tools & guides</p>
        </div>
        <button
          onClick={() => navigate('/resources')}
          className="text-xs text-primary-600 font-medium hover:text-primary-700 flex items-center gap-0.5"
        >
          Browse all <ChevronRight size={14} />
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {previewResources.map((r) => (
          <button
            key={r.id}
            onClick={() => navigate('/resources')}
            className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors text-left"
          >
            <div className="w-9 h-9 rounded-lg bg-primary-50 flex items-center justify-center flex-shrink-0">
              <BookOpen size={16} className="text-primary-500" />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate">{r.title}</p>
              <p className="text-xs text-gray-400 truncate">{r.category}</p>
            </div>
          </button>
        ))}
      </div>
    </Card>
  );
}

export function RecentActivityCard() {
  const { entries } = useMoodTracker();
  const { conversations } = useChat();
  const { posts } = useCommunity();
  const navigate = useNavigate();

  const activities = [
    ...entries.slice(0, 2).map((e) => ({
      id: e.id,
      icon: Activity,
      title: `Logged mood: ${e.mood}`,
      time: e.date,
      link: '/mood',
      color: 'text-violet-500 bg-violet-50',
    })),
    ...conversations.slice(0, 1).map((c) => ({
      id: c.id,
      icon: Brain,
      title: `AI session: ${c.title}`,
      time: new Date(c.updatedAt).toLocaleDateString(),
      link: '/ai-therapist',
      color: 'text-pink-500 bg-pink-50',
    })),
    ...posts.filter((p) => p.isOwn).slice(0, 1).map((p) => ({
      id: p.id,
      icon: Heart,
      title: 'Posted to community',
      time: new Date(p.timestamp).toLocaleDateString(),
      link: '/community',
      color: 'text-rose-500 bg-rose-50',
    })),
  ].slice(0, 4);

  return (
    <Card className="p-5" delay={0.16}>
      <div className="flex items-center gap-2 mb-4">
        <Clock size={16} className="text-primary-500" />
        <h3 className="font-bold text-gray-800">Recent Activity</h3>
      </div>
      {activities.length === 0 ? (
        <p className="text-sm text-gray-400 text-center py-4">No recent activity yet</p>
      ) : (
        <div className="space-y-2">
          {activities.map((a) => {
            const Icon = a.icon;
            return (
              <button
                key={a.id}
                onClick={() => navigate(a.link)}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors text-left"
              >
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${a.color}`}>
                  <Icon size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-700 truncate">{a.title}</p>
                  <p className="text-xs text-gray-400">{a.time}</p>
                </div>
                <ChevronRight size={14} className="text-gray-300 flex-shrink-0" />
              </button>
            );
          })}
        </div>
      )}
    </Card>
  );
}

export function NotificationsPreview() {
  const { notifications, formatTime, markAsRead } = useNotifications();
  const navigate = useNavigate();
  const preview = notifications.slice(0, 4);

  return (
    <Card className="p-5" delay={0.18}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Bell size={16} className="text-primary-500" />
          <h3 className="font-bold text-gray-800">Notifications</h3>
        </div>
      </div>
      <div className="space-y-1">
        {preview.map((n) => (
          <button
            key={n.id}
            onClick={() => {
              markAsRead(n.id);
              if (n.link) navigate(n.link);
            }}
            className={`w-full text-left px-3 py-2.5 rounded-xl transition-colors ${
              !n.read ? 'bg-primary-50/60' : 'hover:bg-gray-50'
            }`}
          >
            <p className="text-sm font-medium text-gray-700">{n.title}</p>
            <p className="text-xs text-gray-400 mt-0.5">{formatTime(n.timestamp)}</p>
          </button>
        ))}
      </div>
    </Card>
  );
}
