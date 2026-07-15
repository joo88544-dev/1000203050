import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Moon, Sun, Bell, Globe, RotateCcw, Save } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import type { Language } from '../types';

const languages: { value: Language; label: string }[] = [
  { value: 'en', label: 'English' },
  { value: 'es', label: 'Español' },
  { value: 'fr', label: 'Français' },
  { value: 'ar', label: 'العربية' },
];

export default function SettingsPage() {
  const { settings, updateProfile, updateSettings, updateNotifications, resetSettings } =
    useSettings();
  const [name, setName] = useState(settings.profile.name);
  const [email, setEmail] = useState(settings.profile.email);
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = () => {
    updateProfile({
      name: name.trim() || 'Alex',
      email: email.trim(),
      avatarText: (name.trim() || 'Alex')[0].toUpperCase(),
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md">
            <User size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Profile</h2>
            <p className="text-sm text-gray-500">Manage your personal information</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mb-5">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-400 to-primary-500 flex items-center justify-center text-white font-bold text-xl">
            {settings.profile.avatarText}
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Display Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full text-sm bg-gray-50 rounded-lg px-3 py-2 outline-none border border-gray-100 focus:border-primary-300"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full text-sm bg-gray-50 rounded-lg px-3 py-2 outline-none border border-gray-100 focus:border-primary-300"
              />
            </div>
          </div>
        </div>

        <button
          onClick={handleSaveProfile}
          className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:opacity-90 transition-opacity"
        >
          <Save size={16} />
          {saved ? 'Saved!' : 'Save Profile'}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
            {settings.darkMode ? (
              <Moon size={22} className="text-indigo-500" />
            ) : (
              <Sun size={22} className="text-amber-500" />
            )}
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Appearance</h2>
            <p className="text-sm text-gray-500">Customize how SafeSpace looks</p>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
          <span className="text-sm font-medium text-gray-700">Dark Mode</span>
          <button
            onClick={() => updateSettings({ darkMode: !settings.darkMode })}
            className={`relative w-11 h-6 rounded-full transition-colors ${
              settings.darkMode ? 'bg-primary-500' : 'bg-gray-300'
            }`}
            aria-label="Toggle dark mode"
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                settings.darkMode ? 'translate-x-5' : 'translate-x-0.5'
              }`}
            />
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
            <Globe size={22} className="text-primary-500" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Language</h2>
            <p className="text-sm text-gray-500">Choose your preferred language</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {languages.map((lang) => (
            <button
              key={lang.value}
              onClick={() => updateSettings({ language: lang.value })}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                settings.language === lang.value
                  ? 'bg-primary-50 text-primary-600 ring-2 ring-primary-300'
                  : 'bg-gray-50 text-gray-600 hover:bg-primary-50/50'
              }`}
            >
              {lang.label}
            </button>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
            <Bell size={22} className="text-pink-500" />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Notifications</h2>
            <p className="text-sm text-gray-500">Manage your notification preferences</p>
          </div>
        </div>

        <div className="space-y-3">
          {(
            [
              ['dailyCheckIn', 'Daily Check-in Reminders'],
              ['communityActivity', 'Community Activity'],
              ['moodReminders', 'Mood Tracking Reminders'],
              ['aiSuggestions', 'AI Suggestions'],
            ] as const
          ).map(([key, label]) => (
            <div key={key} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
              <span className="text-sm font-medium text-gray-700">{label}</span>
              <button
                onClick={() =>
                  updateNotifications({ [key]: !settings.notifications[key] })
                }
                className={`relative w-11 h-6 rounded-full transition-colors ${
                  settings.notifications[key] ? 'bg-primary-500' : 'bg-gray-300'
                }`}
                aria-label={`Toggle ${label}`}
              >
                <span
                  className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform ${
                    settings.notifications[key] ? 'translate-x-5' : 'translate-x-0.5'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <button
          onClick={resetSettings}
          className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-red-600 hover:bg-red-50 rounded-xl transition-colors"
        >
          <RotateCcw size={16} />
          Reset All Settings
        </button>
      </motion.div>
    </div>
  );
}
