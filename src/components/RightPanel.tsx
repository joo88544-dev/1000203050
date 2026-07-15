import { Quote as QuoteIcon, Brain, Heart, Zap, Clock, ChevronRight, Sparkles } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { dailyQuote, discoveryCards } from '../data';
import type { DiscoveryCard } from '../types';

const iconMap: Record<string, LucideIcon> = {
  brain: Brain,
  heart: Heart,
  zap: Zap,
};

function DiscoveryItem({
  card,
  index,
  onClick,
}: {
  card: DiscoveryCard;
  index: number;
  onClick: () => void;
}) {
  const Icon = iconMap[card.icon] ?? Sparkles;
  return (
    <motion.button
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 + index * 0.1 }}
      whileHover={{ y: -3 }}
      onClick={onClick}
      className="w-full flex items-center gap-3 p-3 rounded-xl bg-gray-50/70 hover:bg-primary-50/60 border border-transparent hover:border-primary-100 transition-all text-left group"
    >
      <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center text-white shadow-sm flex-shrink-0`}>
        <Icon size={20} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">{card.title}</p>
        <p className="text-xs text-gray-500 truncate">{card.description}</p>
      </div>
      <div className="flex items-center gap-1 text-xs text-gray-400 flex-shrink-0">
        <Clock size={12} />
        <span>{card.duration}</span>
      </div>
    </motion.button>
  );
}

export default function RightPanel() {
  const navigate = useNavigate();

  return (
    <aside className="w-full lg:w-[320px] flex-shrink-0 space-y-5">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-6 text-white shadow-lg"
      >
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="absolute -left-10 -bottom-10 w-28 h-28 rounded-full bg-white/5" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-3">
            <QuoteIcon size={18} className="text-white/90" />
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Daily Quote
            </span>
          </div>
          <p className="text-base font-medium leading-relaxed mb-3">
            &ldquo;{dailyQuote.text}&rdquo;
          </p>
          <p className="text-sm text-white/80">— {dailyQuote.author}</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl p-5 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-gray-800">Self Discovery</h3>
          <button
            onClick={() => navigate('/discovery')}
            className="text-xs text-primary-600 font-medium hover:text-primary-700 flex items-center gap-0.5"
          >
            See all <ChevronRight size={14} />
          </button>
        </div>
        <div className="space-y-2">
          {discoveryCards.map((card, i) => (
            <DiscoveryItem
              key={card.id}
              card={card}
              index={i}
              onClick={() => navigate('/discovery')}
            />
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-white rounded-2xl p-5 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-pink-100 flex items-center justify-center">
            <Sparkles size={18} className="text-pink-500" />
          </div>
          <div>
            <h3 className="font-bold text-gray-800 text-sm">Need Help?</h3>
            <p className="text-xs text-gray-500">Crisis resources & hotlines</p>
          </div>
        </div>
        <button
          onClick={() => navigate('/resources')}
          className="w-full text-sm font-semibold text-primary-600 hover:text-primary-700 py-2.5 rounded-xl bg-primary-50 hover:bg-primary-100 transition-colors"
        >
          View Resources
        </button>
      </motion.div>
    </aside>
  );
}
