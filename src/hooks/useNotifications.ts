import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { AppNotification } from '../types';

const STORAGE_KEY = 'safespace-notifications';

const seedNotifications: AppNotification[] = [
  { id: 'n1', type: 'like', title: 'Maya liked your post', message: 'Your gratitude journal post received a like', timestamp: Date.now() - 1800000, read: false, link: '/community' },
  { id: 'n2', type: 'comment', title: 'Jordan commented', message: 'Great insight! This really resonates with me.', timestamp: Date.now() - 3600000, read: false, link: '/community' },
  { id: 'n3', type: 'friend_request', title: 'New friend request', message: 'Riley M. wants to connect with you', timestamp: Date.now() - 7200000, read: false, link: '/friends' },
  { id: 'n4', type: 'ai_reminder', title: 'AI Check-in Reminder', message: 'Time for your daily wellness check-in with AI Therapist', timestamp: Date.now() - 14400000, read: false, link: '/ai-therapist' },
  { id: 'n5', type: 'mood_reminder', title: 'Mood Check-in', message: "How are you feeling today? Don't forget to log your mood.", timestamp: Date.now() - 28800000, read: true, link: '/mood' },
  { id: 'n6', type: 'system', title: 'Welcome to SafeSpace', message: 'Your account is set up. Explore all features to get started!', timestamp: Date.now() - 86400000, read: true, link: '/' },
  { id: 'n7', type: 'like', title: 'Sam liked your post', message: 'Your meditation journey post is getting attention', timestamp: Date.now() - 172800000, read: true, link: '/community' },
];

export function useNotifications() {
  const [notifications, setNotifications] = useLocalStorage<AppNotification[]>(
    STORAGE_KEY,
    seedNotifications,
  );

  const unreadCount = notifications.filter((n) => !n.read).length;

  const markAsRead = useCallback(
    (id: string) => {
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
      );
    },
    [setNotifications],
  );

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, [setNotifications]);

  const formatTime = useCallback((timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  }, []);

  const getByType = useCallback(
    (type: AppNotification['type']) => notifications.filter((n) => n.type === type),
    [notifications],
  );

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllRead,
    formatTime,
    getByType,
  };
}
