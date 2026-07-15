import { useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';
import type { Post, Comment } from '../types';
import { communityPosts as seedPosts, type SeedPost } from '../data';

const STORAGE_KEY = 'safespace-community-posts';

function formatTimeAgo(timestamp: number): string {
  const diff = Date.now() - timestamp;
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return 'Just now';
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

function toStoredPost(post: SeedPost, isOwn = false): Post {
  const ts = Date.now() - Math.random() * 86400000;
  const commentCount = typeof post.comments === 'number' ? post.comments : 0;
  return {
    id: post.id,
    author: post.author,
    avatarBg: post.avatarBg,
    avatarText: post.avatarText,
    timestamp: ts,
    content: post.content,
    mood: post.mood,
    moodColor: post.moodColor,
    likes: post.likes,
    likedByMe: false,
    savedByMe: false,
    comments: Array.from({ length: commentCount }, (_, i) => ({
      id: `c-${post.id}-${i}`,
      author: ['Taylor', 'Riley', 'Casey', 'Morgan'][i % 4],
      content: ['Sending support!', 'Thank you for sharing.', 'This resonates with me.', 'You are not alone.'][i % 4],
      timestamp: ts + i * 60000,
      isAnonymous: false,
    })),
    isOwn,
    isAnonymous: false,
  };
}

const defaultPosts: Post[] = seedPosts.map((p) => toStoredPost(p));

export function useCommunity() {
  const [posts, setPosts] = useLocalStorage<Post[]>(STORAGE_KEY, defaultPosts);
  const [anonymousMode, setAnonymousMode] = useLocalStorage<boolean>(
    'safespace-anonymous-mode',
    false,
  );

  const createPost = useCallback(
    (content: string, mood: string, moodColor: string, authorName: string, avatarText: string) => {
      const post: Post = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        author: anonymousMode ? 'Anonymous' : authorName,
        avatarBg: anonymousMode ? '#9CA3AF' : '#7C5AF6',
        avatarText: anonymousMode ? '?' : avatarText,
        timestamp: Date.now(),
        content,
        mood,
        moodColor,
        likes: 0,
        likedByMe: false,
        savedByMe: false,
        comments: [],
        isOwn: true,
        isAnonymous: anonymousMode,
      };
      setPosts((prev) => [post, ...prev]);
      return post;
    },
    [anonymousMode, setPosts],
  );

  const toggleLike = useCallback(
    (postId: string) => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const liked = !p.likedByMe;
          return { ...p, likedByMe: liked, likes: liked ? p.likes + 1 : Math.max(0, p.likes - 1) };
        }),
      );
    },
    [setPosts],
  );

  const addComment = useCallback(
    (postId: string, content: string, authorName: string) => {
      const comment: Comment = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        author: anonymousMode ? 'Anonymous' : authorName,
        content,
        timestamp: Date.now(),
        isAnonymous: anonymousMode,
      };
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, comments: [...p.comments, comment] } : p)),
      );
    },
    [anonymousMode, setPosts],
  );

  const deletePost = useCallback(
    (postId: string) => {
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    },
    [setPosts],
  );

  const toggleSave = useCallback(
    (postId: string) => {
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, savedByMe: !p.savedByMe } : p)),
      );
    },
    [setPosts],
  );

  const getTimeAgo = useCallback((timestamp: number) => formatTimeAgo(timestamp), []);

  return {
    posts,
    anonymousMode,
    setAnonymousMode,
    createPost,
    toggleLike,
    toggleSave,
    addComment,
    deletePost,
    getTimeAgo,
  };
}
