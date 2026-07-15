import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Friend } from '../types';
import { seedFriends } from '../data';

const STORAGE_KEY = 'safespace-friends';

export function useFriends() {
  const [friends, setFriends] = useLocalStorage<Friend[]>(STORAGE_KEY, seedFriends);

  const friendList = friends.filter((f) => f.status === 'friend');
  const pendingRequests = friends.filter((f) => f.status === 'pending');
  const incomingRequests = friends.filter((f) => f.status === 'incoming');
  const suggestedFriends = friends.filter((f) => f.status === 'suggested');

  const acceptRequest = useCallback(
    (id: string) => {
      setFriends((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status: 'friend' as const } : f)),
      );
    },
    [setFriends],
  );

  const declineRequest = useCallback(
    (id: string) => {
      setFriends((prev) => prev.filter((f) => f.id !== id));
    },
    [setFriends],
  );

  const sendRequest = useCallback(
    (id: string) => {
      setFriends((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status: 'pending' as const } : f)),
      );
    },
    [setFriends],
  );

  const addFriend = useCallback(
    (id: string) => {
      setFriends((prev) =>
        prev.map((f) => (f.id === id ? { ...f, status: 'friend' as const } : f)),
      );
    },
    [setFriends],
  );

  const removeFriend = useCallback(
    (id: string) => {
      setFriends((prev) => prev.filter((f) => f.id !== id));
    },
    [setFriends],
  );

  const searchFriends = useCallback(
    (query: string) => {
      const q = query.toLowerCase();
      return friends.filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          f.bio.toLowerCase().includes(q),
      );
    },
    [friends],
  );

  const getFriend = useCallback(
    (id: string) => friends.find((f) => f.id === id),
    [friends],
  );

  return {
    friends,
    friendList,
    pendingRequests,
    incomingRequests,
    suggestedFriends,
    acceptRequest,
    declineRequest,
    sendRequest,
    addFriend,
    removeFriend,
    searchFriends,
    getFriend,
  };
}
