import type { View, Quote, DiscoveryCard, ResourceItem, Friend, Achievement } from './types';

export const sidebarLinks: { label: string; view: View; path: string }[] = [
  { label: 'Home', view: 'home', path: '/' },
  { label: 'AI Therapist', view: 'ai-therapist', path: '/ai-therapist' },
  { label: 'Messages', view: 'messages', path: '/messages' },
  { label: 'Friends', view: 'friends', path: '/friends' },
  { label: 'Community', view: 'community', path: '/community' },
  { label: 'Self Discovery', view: 'discovery', path: '/discovery' },
  { label: 'Mood Tracker', view: 'mood', path: '/mood' },
  { label: 'Resources', view: 'resources', path: '/resources' },
  { label: 'Profile', view: 'profile', path: '/profile' },
  { label: 'Settings', view: 'settings', path: '/settings' },
];

export const navItems = sidebarLinks.slice(0, 6);

export interface SeedPost {
  id: string;
  author: string;
  avatarBg: string;
  avatarText: string;
  mood: string;
  moodColor: string;
  content: string;
  likes: number;
  comments: number;
}

export const communityPosts: SeedPost[] = [
  {
    id: '1',
    author: 'Maya R.',
    avatarBg: '#F6A5C0',
    avatarText: 'M',
    mood: 'Feeling hopeful',
    moodColor: '#7C5AF6',
    content:
      "Started my gratitude journal today. Even on tough days, writing down 3 things I'm grateful for shifts my mindset completely. Small steps!",
    likes: 24,
    comments: 5,
  },
  {
    id: '2',
    author: 'Jordan L.',
    avatarBg: '#7C5AF6',
    avatarText: 'J',
    mood: 'Feeling reflective',
    moodColor: '#5B9BD5',
    content:
      'The AI check-in helped me understand my anxiety triggers this week. Has anyone tried the breathing exercise before big meetings?',
    likes: 41,
    comments: 12,
  },
  {
    id: '3',
    author: 'Sam K.',
    avatarBg: '#F5B86E',
    avatarText: 'S',
    mood: 'Feeling calm',
    moodColor: '#6BBF9B',
    content:
      "Day 7 of morning meditation! I never thought I'd be someone who enjoys silence. SafeSpace has been my companion through this journey.",
    likes: 67,
    comments: 18,
  },
  {
    id: '4',
    author: 'Alex P.',
    avatarBg: '#6BBF9B',
    avatarText: 'A',
    mood: 'Feeling grateful',
    moodColor: '#7C5AF6',
    content:
      "Therapy session went really well today. We talked about setting boundaries. It's hard but necessary work. Thanks to this community for support.",
    likes: 89,
    comments: 23,
  },
  {
    id: '5',
    author: 'Taylor W.',
    avatarBg: '#5B9BD5',
    avatarText: 'T',
    mood: 'Feeling motivated',
    moodColor: '#6BBF9B',
    content:
      'Completed my first week of consistent mood tracking. The patterns are already helping me understand my triggers better!',
    likes: 52,
    comments: 8,
  },
  {
    id: '6',
    author: 'Riley M.',
    avatarBg: '#E87B9C',
    avatarText: 'R',
    mood: 'Feeling peaceful',
    moodColor: '#7C5AF6',
    content:
      'The 4-7-8 breathing technique from resources has been a game changer for my anxiety. Highly recommend trying it before bed.',
    likes: 73,
    comments: 15,
  },
];

export const dailyQuote: Quote = {
  text: "You don't have to be perfect to be worthy of love and belonging.",
  author: 'Brené Brown',
};

export const discoveryCards: DiscoveryCard[] = [
  {
    id: '1',
    title: 'Personality Quiz',
    description: 'Discover traits that make you uniquely you',
    duration: '10 min',
    icon: 'brain',
    gradient: 'from-violet-500 to-purple-600',
    questions: [
      {
        id: 'pq1',
        question: 'At a social gathering, you tend to:',
        options: [
          'Talk to many people and make new friends',
          'Stick with a few close friends',
          'Observe and listen more than talk',
          'Leave early when it gets too crowded',
        ],
      },
      {
        id: 'pq2',
        question: 'When making decisions, you rely most on:',
        options: ['Logic and facts', 'Gut feelings', "Others' opinions", 'Past experiences'],
      },
      {
        id: 'pq3',
        question: 'Your ideal weekend involves:',
        options: [
          'Adventure and new experiences',
          'Relaxing at home with a book',
          'Quality time with loved ones',
          'Working on personal projects',
        ],
      },
    ],
  },
  {
    id: '2',
    title: 'Values Assessment',
    description: 'Explore what matters most in your life',
    duration: '15 min',
    icon: 'heart',
    gradient: 'from-pink-500 to-rose-500',
    questions: [
      {
        id: 'va1',
        question: 'What motivates you most in life?',
        options: ['Personal growth', 'Helping others', 'Achievement', 'Security and stability'],
      },
      {
        id: 'va2',
        question: 'Which quality do you admire most in others?',
        options: ['Honesty', 'Compassion', 'Courage', 'Creativity'],
      },
      {
        id: 'va3',
        question: 'If you had extra free time, you would:',
        options: [
          'Volunteer for a cause',
          'Learn a new skill',
          'Spend time in nature',
          'Create something artistic',
        ],
      },
    ],
  },
  {
    id: '3',
    title: 'Strengths Test',
    description: 'Identify your personal strengths and gifts',
    duration: '12 min',
    icon: 'zap',
    gradient: 'from-amber-500 to-orange-500',
    questions: [
      {
        id: 'st1',
        question: 'Friends often come to you for:',
        options: ['Advice and perspective', 'Emotional support', 'Creative ideas', 'Practical help'],
      },
      {
        id: 'st2',
        question: 'You feel most energized when:',
        options: [
          'Solving complex problems',
          'Connecting with people',
          'Creating something new',
          'Organizing and planning',
        ],
      },
      {
        id: 'st3',
        question: 'Your proudest moments usually involve:',
        options: [
          'Overcoming a challenge',
          'Making someone happy',
          'Learning something difficult',
          'Leading a team to success',
        ],
      },
    ],
  },
];

export const moodOptions = [
  { label: 'Great', emoji: '😊', color: '#6BBF9B' },
  { label: 'Good', emoji: '🙂', color: '#7C5AF6' },
  { label: 'Okay', emoji: '😐', color: '#5B9BD5' },
  { label: 'Low', emoji: '😔', color: '#F5B86E' },
  { label: 'Struggling', emoji: '😢', color: '#F6A5C0' },
];

export const resources: ResourceItem[] = [
  {
    id: '1',
    title: '988 Suicide & Crisis Lifeline',
    description: 'Free, confidential support for people in distress, 24/7.',
    category: 'Emergency Help',
    type: 'emergency',
    phone: '988',
    icon: 'phone',
  },
  {
    id: '2',
    title: 'Crisis Text Line',
    description: 'Text HOME to 741741 to connect with a crisis counselor.',
    category: 'Emergency Help',
    type: 'emergency',
    phone: '741741',
    icon: 'message',
  },
  {
    id: '3',
    title: 'SAMHSA National Helpline',
    description: 'Treatment referral and information service, 24/7.',
    category: 'Emergency Help',
    type: 'emergency',
    phone: '1-800-662-4357',
    icon: 'phone',
  },
  {
    id: '4',
    title: 'Deep Breathing Exercise',
    description: '4-7-8 breathing technique to calm anxiety in minutes.',
    category: 'Breathing',
    type: 'breathing',
    url: 'https://www.healthline.com/health/4-7-8-breathing',
    icon: 'wind',
    duration: '5 min',
  },
  {
    id: '5',
    title: 'Progressive Muscle Relaxation',
    description: 'Step-by-step guide to release physical tension and stress.',
    category: 'Meditation',
    type: 'meditation',
    url: 'https://www.healthline.com/health/progressive-muscle-relaxation',
    icon: 'heart',
    duration: '15 min',
  },
  {
    id: '6',
    title: 'Sleep Hygiene Tips',
    description: 'Evidence-based practices for better sleep quality.',
    category: 'Sleep',
    type: 'sleep',
    url: 'https://www.sleepfoundation.org/sleep-hygiene',
    icon: 'moon',
    duration: '10 min read',
  },
  {
    id: '7',
    title: 'Understanding Anxiety',
    description: 'A comprehensive guide to recognizing and managing anxiety.',
    category: 'Articles',
    type: 'article',
    url: 'https://www.nimh.nih.gov/health/topics/anxiety-disorders',
    icon: 'book',
    duration: '8 min read',
  },
  {
    id: '8',
    title: 'Guided Meditation for Beginners',
    description: 'A gentle introduction to mindfulness meditation.',
    category: 'Meditation',
    type: 'meditation',
    url: 'https://www.headspace.com/meditation/meditation-for-beginners',
    icon: 'sparkles',
    duration: '10 min',
  },
  {
    id: '9',
    title: 'Box Breathing Technique',
    description: 'Navy SEAL breathing method for instant calm.',
    category: 'Breathing',
    type: 'breathing',
    url: 'https://www.healthline.com/health/box-breathing',
    icon: 'wind',
    duration: '4 min',
  },
  {
    id: '10',
    title: 'Sleep Stories Collection',
    description: 'Calming narratives designed to help you fall asleep.',
    category: 'Sleep',
    type: 'sleep',
    url: 'https://www.calm.com/sleep',
    icon: 'moon',
    duration: '20 min',
  },
  {
    id: '11',
    title: 'Managing Depression',
    description: 'Evidence-based strategies for coping with depression.',
    category: 'Articles',
    type: 'article',
    url: 'https://www.nimh.nih.gov/health/topics/depression',
    icon: 'book',
    duration: '12 min read',
  },
  {
    id: '12',
    title: 'Mindfulness for Stress Relief',
    description: 'Video guide to mindfulness practices for daily stress.',
    category: 'Videos',
    type: 'video',
    url: 'https://www.youtube.com/watch?v=ssss7V1_eyA',
    icon: 'play',
    duration: '15 min',
  },
  {
    id: '13',
    title: 'Find a Therapist',
    description: 'Search for licensed mental health professionals near you.',
    category: 'Professional Help',
    type: 'article',
    url: 'https://www.psychologytoday.com/us/therapists',
    icon: 'search',
  },
  {
    id: '14',
    title: 'NAMI Support Groups',
    description: 'Free peer-led support groups for mental health conditions.',
    category: 'Community',
    type: 'article',
    url: 'https://www.nami.org/Support-Education/Support-Groups',
    icon: 'users',
  },
];

export const resourceCategories = [
  'All',
  'Articles',
  'Videos',
  'Meditation',
  'Sleep',
  'Breathing',
  'Emergency Help',
  'Professional Help',
  'Community',
];

export const seedFriends: Friend[] = [
  {
    id: 'f1',
    name: 'Maya R.',
    avatarBg: '#F6A5C0',
    avatarText: 'M',
    bio: 'Mindfulness enthusiast & yoga lover',
    isOnline: true,
    mutualFriends: 3,
    status: 'friend',
  },
  {
    id: 'f2',
    name: 'Jordan L.',
    avatarBg: '#7C5AF6',
    avatarText: 'J',
    bio: 'Mental health advocate',
    isOnline: true,
    mutualFriends: 5,
    status: 'friend',
  },
  {
    id: 'f3',
    name: 'Sam K.',
    avatarBg: '#F5B86E',
    avatarText: 'S',
    bio: 'Meditation teacher in training',
    isOnline: false,
    mutualFriends: 2,
    status: 'friend',
  },
  {
    id: 'f4',
    name: 'Alex P.',
    avatarBg: '#6BBF9B',
    avatarText: 'A',
    bio: 'Therapy journey sharer',
    isOnline: false,
    mutualFriends: 4,
    status: 'friend',
  },
  {
    id: 'f5',
    name: 'Taylor W.',
    avatarBg: '#5B9BD5',
    avatarText: 'T',
    bio: 'Wellness coach & writer',
    isOnline: true,
    mutualFriends: 1,
    status: 'friend',
  },
  {
    id: 'f6',
    name: 'Casey D.',
    avatarBg: '#E87B9C',
    avatarText: 'C',
    bio: 'Art therapy student',
    isOnline: false,
    mutualFriends: 0,
    status: 'pending',
  },
  {
    id: 'f7',
    name: 'Riley M.',
    avatarBg: '#9D93F8',
    avatarText: 'R',
    bio: 'Peer support volunteer',
    isOnline: true,
    mutualFriends: 0,
    status: 'incoming',
  },
  {
    id: 'f8',
    name: 'Morgan H.',
    avatarBg: '#6BBF9B',
    avatarText: 'M',
    bio: 'Journaling & self-care',
    isOnline: false,
    mutualFriends: 2,
    status: 'suggested',
  },
  {
    id: 'f9',
    name: 'Jamie F.',
    avatarBg: '#F5B86E',
    avatarText: 'J',
    bio: 'Anxiety support group member',
    isOnline: true,
    mutualFriends: 1,
    status: 'suggested',
  },
  {
    id: 'f10',
    name: 'Quinn B.',
    avatarBg: '#7C5AF6',
    avatarText: 'Q',
    bio: 'Breathwork practitioner',
    isOnline: false,
    mutualFriends: 3,
    status: 'suggested',
  },
];

export const aiSuggestedPrompts = [
  "I'm feeling anxious today",
  'Help me process my emotions',
  'I need coping strategies for stress',
  'Can we talk about sleep issues?',
  'I had a difficult day at work',
  'Guide me through a breathing exercise',
];

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Check-in', description: 'Completed your first mood entry', icon: 'star', unlocked: true, date: '2026-01-15' },
  { id: 'a2', title: 'Week Warrior', description: '7 days of mood tracking', icon: 'calendar', unlocked: true, date: '2026-01-22' },
  { id: 'a3', title: 'Community Voice', description: 'Shared your first post', icon: 'users', unlocked: true, date: '2026-02-01' },
  { id: 'a4', title: 'AI Explorer', description: 'Had 10 AI therapy sessions', icon: 'brain', unlocked: false },
  { id: 'a5', title: 'Self Discoverer', description: 'Completed all quizzes', icon: 'compass', unlocked: false },
  { id: 'a6', title: 'Supportive Friend', description: 'Made 5 new connections', icon: 'heart', unlocked: false },
];

export const quickActions = [
  { label: 'Log Mood', path: '/mood', icon: 'activity', color: 'from-violet-500 to-purple-600' },
  { label: 'AI Therapist', path: '/ai-therapist', icon: 'brain', color: 'from-pink-500 to-rose-500' },
  { label: 'Messages', path: '/messages', icon: 'message', color: 'from-sky-500 to-blue-600' },
  { label: 'Resources', path: '/resources', icon: 'book', color: 'from-amber-500 to-orange-500' },
  { label: 'Community', path: '/community', icon: 'users', color: 'from-emerald-500 to-teal-600' },
  { label: 'Self Discovery', path: '/discovery', icon: 'compass', color: 'from-indigo-500 to-violet-600' },
];

export const searchItems = [
  ...sidebarLinks.map((l) => ({ label: l.label, path: l.path, type: 'page' as const })),
  ...discoveryCards.map((c) => ({ label: c.title, path: '/discovery', type: 'quiz' as const })),
  ...resources.map((r) => ({ label: r.title, path: '/resources', type: 'resource' as const })),
  ...seedFriends.filter((f) => f.status === 'friend').map((f) => ({ label: f.name, path: '/friends', type: 'user' as const })),
];
