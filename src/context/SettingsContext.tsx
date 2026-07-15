import { createContext, useContext, useEffect, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { UserSettings } from '../types';

const defaultSettings: UserSettings = {
  profile: {
    name: 'Alex',
    email: 'alex@example.com',
    avatarText: 'A',
    bio: 'On a journey of self-discovery and mental wellness. Here to support and be supported.',
    location: 'San Francisco, CA',
    joinedDate: '2026-01-01',
  },
  darkMode: false,
  language: 'en',
  notifications: {
    dailyCheckIn: true,
    communityActivity: true,
    moodReminders: true,
    aiSuggestions: true,
  },
  privacy: {
    profileVisible: true,
    showOnlineStatus: true,
    allowMessages: true,
  },
};

interface SettingsContextValue {
  settings: UserSettings;
  updateSettings: (updates: Partial<UserSettings>) => void;
  updateProfile: (updates: Partial<UserSettings['profile']>) => void;
  updateNotifications: (updates: Partial<UserSettings['notifications']>) => void;
  updatePrivacy: (updates: Partial<UserSettings['privacy']>) => void;
  resetSettings: () => void;
  exportData: () => void;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useLocalStorage<UserSettings>(
    'safespace-settings',
    defaultSettings,
  );

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  const updateSettings = (updates: Partial<UserSettings>) => {
    setSettings((prev) => ({ ...prev, ...updates }));
  };

  const updateProfile = (updates: Partial<UserSettings['profile']>) => {
    setSettings((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...updates },
    }));
  };

  const updateNotifications = (updates: Partial<UserSettings['notifications']>) => {
    setSettings((prev) => ({
      ...prev,
      notifications: { ...prev.notifications, ...updates },
    }));
  };

  const updatePrivacy = (updates: Partial<UserSettings['privacy']>) => {
    setSettings((prev) => ({
      ...prev,
      privacy: { ...prev.privacy, ...updates },
    }));
  };

  const resetSettings = () => setSettings(defaultSettings);

  const exportData = () => {
    const keys = [
      'safespace-settings',
      'safespace-mood-history',
      'safespace-community-posts',
      'safespace-conversations',
      'safespace-friends',
      'safespace-message-threads',
      'safespace-notifications',
      'safespace-resource-favorites',
      'safespace-resource-recent',
    ];
    const data: Record<string, unknown> = {};
    keys.forEach((key) => {
      const val = localStorage.getItem(key);
      if (val) data[key] = JSON.parse(val);
    });
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'safespace-data-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <SettingsContext.Provider
      value={{
        settings,
        updateSettings,
        updateProfile,
        updateNotifications,
        updatePrivacy,
        resetSettings,
        exportData,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
}
