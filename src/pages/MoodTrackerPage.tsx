import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Trash2, TrendingUp } from 'lucide-react';
import { useMoodTracker } from '../hooks/useMoodTracker';
import { moodOptions } from '../data';

export default function MoodTrackerPage() {
  const { entries, addEntry, deleteEntry } = useMoodTracker();
  const [selectedMood, setSelectedMood] = useState(moodOptions[0]);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState(false);

  const today = new Date().toISOString().split('T')[0];
  const todayEntries = entries.filter((e) => e.date === today);

  const handleSave = () => {
    addEntry({
      mood: selectedMood.label,
      moodEmoji: selectedMood.emoji,
      moodColor: selectedMood.color,
      note: note.trim(),
      date: today,
    });
    setNote('');
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const moodCounts = moodOptions.map((m) => ({
    ...m,
    count: entries.filter((e) => e.mood === m.label).length,
  }));

  const maxCount = Math.max(...moodCounts.map((m) => m.count), 1);

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center text-white shadow-md">
            <Calendar size={22} />
          </div>
          <div>
            <h2 className="font-bold text-gray-800 text-lg">Mood Tracker</h2>
            <p className="text-sm text-gray-500">How are you feeling today?</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 mb-5">
          {moodOptions.map((m) => (
            <button
              key={m.label}
              onClick={() => setSelectedMood(m)}
              className={`flex flex-col items-center gap-1 px-4 py-3 rounded-xl transition-all ${
                selectedMood.label === m.label
                  ? 'bg-primary-50 ring-2 ring-primary-400 shadow-sm'
                  : 'bg-gray-50 hover:bg-primary-50/50'
              }`}
            >
              <span className="text-2xl">{m.emoji}</span>
              <span className="text-xs font-medium text-gray-600">{m.label}</span>
            </button>
          ))}
        </div>

        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note about how you're feeling (optional)..."
          rows={3}
          className="w-full text-sm bg-gray-50 rounded-xl px-4 py-3 outline-none border border-gray-100 focus:border-primary-300 resize-none mb-4"
        />

        <button
          onClick={handleSave}
          className="w-full py-3 text-sm font-semibold text-white bg-gradient-to-r from-primary-500 to-primary-600 rounded-xl hover:opacity-90 transition-opacity"
        >
          {saved ? 'Saved!' : 'Save Mood Entry'}
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-primary-500" />
          <h3 className="font-bold text-gray-800">Mood Overview</h3>
        </div>
        <div className="space-y-3">
          {moodCounts.map((m) => (
            <div key={m.label} className="flex items-center gap-3">
              <span className="text-lg w-8">{m.emoji}</span>
              <span className="text-sm text-gray-600 w-20">{m.label}</span>
              <div className="flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all duration-500"
                  style={{
                    width: `${(m.count / maxCount) * 100}%`,
                    backgroundColor: m.color,
                  }}
                />
              </div>
              <span className="text-xs text-gray-400 w-6 text-right">{m.count}</span>
            </div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <h3 className="font-bold text-gray-800 mb-4">
          {todayEntries.length > 0 ? "Today's Entries" : 'Mood History'}
        </h3>
        {entries.length === 0 ? (
          <p className="text-sm text-gray-400 text-center py-8">
            No mood entries yet. Start tracking how you feel!
          </p>
        ) : (
          <div className="space-y-3">
            {entries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-start gap-3 p-3 rounded-xl bg-gray-50/70 border border-gray-100"
              >
                <span className="text-2xl">{entry.moodEmoji}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-gray-800">{entry.mood}</span>
                    <span className="text-xs text-gray-400">{entry.date}</span>
                  </div>
                  {entry.note && (
                    <p className="text-sm text-gray-600 mt-1">{entry.note}</p>
                  )}
                </div>
                <button
                  onClick={() => deleteEntry(entry.id)}
                  className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                  aria-label="Delete entry"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
}
