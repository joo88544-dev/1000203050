import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { DirectMessage, MessageThread } from '../types';

const STORAGE_KEY = 'safespace-message-threads';

const seedThreads: MessageThread[] = [
  {
    id: 't1',
    participantId: 'f1',
    participantName: 'Maya R.',
    avatarBg: '#F6A5C0',
    avatarText: 'M',
    isOnline: true,
    unreadCount: 2,
    lastMessage: 'That breathing exercise really helped!',
    updatedAt: Date.now() - 300000,
    messages: [
      { id: 'm1', senderId: 'f1', content: 'Hey! How are you doing today?', timestamp: Date.now() - 3600000, type: 'text', read: true },
      { id: 'm2', senderId: 'me', content: "I'm doing better, thanks for checking in!", timestamp: Date.now() - 3500000, type: 'text', read: true },
      { id: 'm3', senderId: 'f1', content: 'That breathing exercise really helped!', timestamp: Date.now() - 300000, type: 'text', read: false },
    ],
  },
  {
    id: 't2',
    participantId: 'f2',
    participantName: 'Jordan L.',
    avatarBg: '#7C5AF6',
    avatarText: 'J',
    isOnline: true,
    unreadCount: 0,
    lastMessage: 'See you at the support group!',
    updatedAt: Date.now() - 7200000,
    messages: [
      { id: 'm4', senderId: 'me', content: 'Are you going to the support group tomorrow?', timestamp: Date.now() - 8000000, type: 'text', read: true },
      { id: 'm5', senderId: 'f2', content: 'Yes! I found it really helpful last time.', timestamp: Date.now() - 7500000, type: 'text', read: true },
      { id: 'm6', senderId: 'f2', content: 'See you at the support group!', timestamp: Date.now() - 7200000, type: 'text', read: true },
    ],
  },
  {
    id: 't3',
    participantId: 'f3',
    participantName: 'Sam K.',
    avatarBg: '#F5B86E',
    avatarText: 'S',
    isOnline: false,
    unreadCount: 1,
    lastMessage: 'Check out this meditation app I found',
    updatedAt: Date.now() - 86400000,
    messages: [
      { id: 'm7', senderId: 'f3', content: 'Check out this meditation app I found', timestamp: Date.now() - 86400000, type: 'text', read: false },
    ],
  },
  {
    id: 't4',
    participantId: 'f4',
    participantName: 'Alex P.',
    avatarBg: '#6BBF9B',
    avatarText: 'A',
    isOnline: false,
    unreadCount: 0,
    lastMessage: 'Thanks for the resource recommendation!',
    updatedAt: Date.now() - 172800000,
    messages: [
      { id: 'm8', senderId: 'me', content: 'You should try the sleep stories in resources', timestamp: Date.now() - 180000000, type: 'text', read: true },
      { id: 'm9', senderId: 'f4', content: 'Thanks for the resource recommendation!', timestamp: Date.now() - 172800000, type: 'text', read: true },
    ],
  },
];

export function useMessages() {
  const [threads, setThreads] = useLocalStorage<MessageThread[]>(STORAGE_KEY, seedThreads);
  const [activeThreadId, setActiveThreadId] = useLocalStorage<string>('safespace-active-thread', 't1');

  const activeThread = threads.find((t) => t.id === activeThreadId) ?? threads[0];
  const totalUnread = threads.reduce((sum, t) => sum + t.unreadCount, 0);

  const sendMessage = useCallback(
    (content: string, type: DirectMessage['type'] = 'text', attachment?: string) => {
      const msg: DirectMessage = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        senderId: 'me',
        content,
        timestamp: Date.now(),
        type,
        attachment,
        read: true,
      };
      setThreads((prev) =>
        prev.map((t) =>
          t.id === activeThreadId
            ? {
                ...t,
                messages: [...t.messages, msg],
                lastMessage: content,
                updatedAt: Date.now(),
              }
            : t,
        ),
      );
    },
    [activeThreadId, setThreads],
  );

  const markAsRead = useCallback(
    (threadId: string) => {
      setThreads((prev) =>
        prev.map((t) =>
          t.id === threadId
            ? {
                ...t,
                unreadCount: 0,
                messages: t.messages.map((m) => ({ ...m, read: true })),
              }
            : t,
        ),
      );
    },
    [setThreads],
  );

  const selectThread = useCallback(
    (id: string) => {
      setActiveThreadId(id);
      markAsRead(id);
    },
    [setActiveThreadId, markAsRead],
  );

  const searchThreads = useCallback(
    (query: string) => {
      const q = query.toLowerCase();
      return threads.filter(
        (t) =>
          t.participantName.toLowerCase().includes(q) ||
          t.lastMessage.toLowerCase().includes(q),
      );
    },
    [threads],
  );

  const formatTime = useCallback((timestamp: number) => {
    const diff = Date.now() - timestamp;
    const minutes = Math.floor(diff / 60000);
    if (minutes < 1) return 'Now';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h`;
    const days = Math.floor(hours / 24);
    return `${days}d`;
  }, []);

  return {
    threads,
    activeThread,
    activeThreadId,
    totalUnread,
    sendMessage,
    markAsRead,
    selectThread,
    searchThreads,
    formatTime,
  };
}
