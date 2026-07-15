import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  User,
  MapPin,
  Calendar,
  Star,
  Brain,
  Users,
  Compass,
  Heart,
  Settings,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import { achievements } from '../data';

const achievementIcons: Record<string, LucideIcon> = {
  star: Star,
  calendar: Calendar,
  users: Users,
  brain: Brain,
  compass: Compass,
  heart: Heart,
};

export default function ProfilePage() {
  const { settings } = useSettings();
  const navigate = useNavigate();
  const { profile } = settings;
  const unlockedCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="space-y-6 max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-start gap-5">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-pink-400 to-primary-500 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
            {profile.avatarText}
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="text-xl font-bold text-gray-800">{profile.name}</h2>
            <p className="text-sm text-gray-500 mt-1">{profile.email}</p>
            {profile.bio && (
              <p className="text-sm text-gray-600 mt-3 leading-relaxed">{profile.bio}</p>
            )}
            <div className="flex flex-wrap gap-4 mt-3 text-xs text-gray-400">
              {profile.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin size={12} />
                  {profile.location}
                </span>
              )}
              <span className="inline-flex items-center gap-1">
                <Calendar size={12} />
                Joined {profile.joinedDate}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => navigate('/settings')}
          className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-primary-600 bg-primary-50 hover:bg-primary-100 rounded-xl transition-colors"
        >
          <Settings size={16} />
          Edit Profile
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center">
              <User size={22} className="text-primary-500" />
            </div>
            <div>
              <h3 className="font-bold text-gray-800">Achievements</h3>
              <p className="text-xs text-gray-500">
                {unlockedCount} of {achievements.length} unlocked
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {achievements.map((achievement, i) => {
            const Icon = achievementIcons[achievement.icon] ?? Star;
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.05 }}
                className={`flex items-center gap-3 p-3 rounded-xl border ${
                  achievement.unlocked
                    ? 'bg-primary-50/50 border-primary-100'
                    : 'bg-gray-50 border-gray-100 opacity-60'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    achievement.unlocked
                      ? 'bg-gradient-to-br from-primary-500 to-primary-600 text-white'
                      : 'bg-gray-200 text-gray-400'
                  }`}
                >
                  <Icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-800">{achievement.title}</p>
                  <p className="text-xs text-gray-500">{achievement.description}</p>
                  {achievement.date && (
                    <p className="text-xs text-primary-500 mt-0.5">{achievement.date}</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
