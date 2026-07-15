export type View =
  | 'home'
  | 'ai-therapist'
  | 'messages'
  | 'friends'
  | 'community'
  | 'discovery'
  | 'mood'
  | 'resources'
  | 'profile'
  | 'settings';

export interface Comment {
  id: string;
  author: string;
  content: string;
  timestamp: number;
  isAnonymous?: boolean;
}

export interface Post {
  id: string;
  author: string;
  avatarBg: string;
  avatarText: string;
  timestamp: number;
  content: string;
  mood: string;
  moodColor: string;
  likes: number;
  likedByMe: boolean;
  savedByMe: boolean;
  comments: Comment[];
  isOwn: boolean;
  isAnonymous: boolean;
}

export interface Quote {
  text: string;
  author: string;
}

export interface DiscoveryCard {
  id: string;
  title: string;
  description: string;
  duration: string;
  icon: string;
  gradient: string;
  questions: DiscoveryQuestion[];
}

export interface DiscoveryQuestion {
  id: string;
  question: string;
  options: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: number;
  attachment?: string;
}

export interface Conversation {
  id: string;
  title: string;
  messages: ChatMessage[];
  updatedAt: number;
}

export interface MoodEntry {
  id: string;
  mood: string;
  moodEmoji: string;
  moodColor: string;
  note: string;
  date: string;
  timestamp: number;
}

export type Language = 'en' | 'es' | 'fr' | 'ar';

export interface NotificationSettings {
  dailyCheckIn: boolean;
  communityActivity: boolean;
  moodReminders: boolean;
  aiSuggestions: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  avatarText: string;
  bio: string;
  location: string;
  joinedDate: string;
}

export interface UserSettings {
  profile: UserProfile;
  darkMode: boolean;
  language: Language;
  notifications: NotificationSettings;
  privacy: {
    profileVisible: boolean;
    showOnlineStatus: boolean;
    allowMessages: boolean;
  };
}

export interface ResourceItem {
  id: string;
  title: string;
  description: string;
  category: string;
  type: 'article' | 'video' | 'meditation' | 'breathing' | 'sleep' | 'emergency';
  url?: string;
  phone?: string;
  icon: string;
  duration?: string;
}

export interface Friend {
  id: string;
  name: string;
  avatarBg: string;
  avatarText: string;
  bio: string;
  isOnline: boolean;
  mutualFriends: number;
  status: 'friend' | 'pending' | 'suggested' | 'incoming';
}

export interface DirectMessage {
  id: string;
  senderId: string;
  content: string;
  timestamp: number;
  type: 'text' | 'image' | 'file' | 'voice';
  attachment?: string;
  read: boolean;
}

export interface MessageThread {
  id: string;
  participantId: string;
  participantName: string;
  avatarBg: string;
  avatarText: string;
  isOnline: boolean;
  messages: DirectMessage[];
  unreadCount: number;
  lastMessage: string;
  updatedAt: number;
}

export interface AppNotification {
  id: string;
  type: 'like' | 'comment' | 'friend_request' | 'ai_reminder' | 'mood_reminder' | 'system';
  title: string;
  message: string;
  timestamp: number;
  read: boolean;
  link?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
}

export interface ActivityItem {
  id: string;
  type: 'mood' | 'post' | 'chat' | 'friend' | 'resource';
  title: string;
  description: string;
  timestamp: number;
  link: string;
}
