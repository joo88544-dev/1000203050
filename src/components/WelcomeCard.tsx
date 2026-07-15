import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';
import { moodOptions, dailyQuote } from '../data';
import { useMoodTracker } from '../hooks/useMoodTracker';
import Card from './ui/Card';

export default function WelcomeCard() {
  const { settings } = useSettings();
  const navigate = useNavigate();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-6 sm:p-8 text-white shadow-lg"
    >
      <div className="absolute -right-10 -top-10 w-48 h-48 rounded-full bg-white/10" />
      <div className="absolute -right-12 top-20 w-32 h-32 rounded-full bg-white/5" />
      <div className="relative flex items-center justify-between gap-4 flex-wrap">
        <div className="max-w-xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 backdrop-blur-sm text-xs font-medium mb-3">
            <Sparkles size={12} />
            <span>A safe space for your mind</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold leading-tight mb-2">
            {greeting}, {settings.profile.name}
          </h1>
          <p className="text-white/85 text-sm sm:text-base leading-relaxed">
            How are you feeling today? Take a moment to check in with yourself.
            Every emotion is valid here.
          </p>
          <div className="flex flex-wrap gap-2 mt-5">
            <button
              onClick={() => navigate('/mood')}
              className="bg-white text-primary-600 text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-primary-50 transition-colors shadow-sm"
            >
              Daily Check-in
            </button>
            <button
              onClick={() => navigate('/ai-therapist')}
              className="bg-white/15 backdrop-blur-sm text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-white/25 transition-colors border border-white/20"
            >
              Talk to AI Therapist
            </button>
          </div>
        </div>
        <div className="hidden sm:block w-28 h-28 lg:w-36 lg:h-36 flex-shrink-0">
          <svg viewBox="0 0 160 160" fill="none" className="w-full h-full">
            <circle cx="80" cy="80" r="70" fill="white" fillOpacity="0.12" />
            <circle cx="80" cy="80" r="50" fill="white" fillOpacity="0.15" />
            <path d="M55 85c5 12 20 20 25 20s20-8 25-20" stroke="white" strokeWidth="4" strokeLinecap="round" fill="none" />
            <circle cx="65" cy="70" r="5" fill="white" />
            <circle cx="95" cy="70" r="5" fill="white" />
          </svg>
        </div>
      </div>
    </motion.div>
  );
}

export function MoodCheckCard() {
  const navigate = useNavigate();
  const { entries } = useMoodTracker();
  const today = new Date().toISOString().split('T')[0];
  const todayEntry = entries.find((e) => e.date === today);

  return (
    <Card className="p-5" delay={0.05}>
      <h3 className="font-bold text-gray-800 mb-1">Mood Check</h3>
      <p className="text-xs text-gray-500 mb-4">
        {todayEntry ? "You've checked in today" : 'How are you feeling right now?'}
      </p>
      {todayEntry ? (
        <div className="flex items-center gap-3 p-3 rounded-xl bg-primary-50">
          <span className="text-3xl">{todayEntry.moodEmoji}</span>
          <div>
            <p className="text-sm font-semibold text-gray-800">{todayEntry.mood}</p>
            {todayEntry.note && <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{todayEntry.note}</p>}
          </div>
        </div>
      ) : (
        <div className="flex gap-2">
          {moodOptions.map((m) => (
            <button
              key={m.label}
              onClick={() => navigate('/mood')}
              className="flex-1 flex flex-col items-center gap-1 p-2 rounded-xl bg-gray-50 hover:bg-primary-50 transition-colors"
              title={m.label}
            >
              <span className="text-xl">{m.emoji}</span>
              <span className="text-[10px] font-medium text-gray-500 hidden sm:block">{m.label}</span>
            </button>
          ))}
        </div>
      )}
    </Card>
  );
}

export function DailyQuoteCard() {
  return (
    <Card className="p-5 relative overflow-hidden" delay={0.08}>
      <div className="absolute -right-6 -top-6 w-20 h-20 rounded-full bg-primary-50" />
      <p className="text-xs font-semibold text-primary-600 uppercase tracking-wider mb-2">Daily Quote</p>
      <p className="text-sm text-gray-700 leading-relaxed italic mb-2">&ldquo;{dailyQuote.text}&rdquo;</p>
      <p className="text-xs text-gray-400">— {dailyQuote.author}</p>
    </Card>
  );
}
