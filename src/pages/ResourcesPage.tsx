import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Phone,
  MessageCircle,
  Wind,
  Heart,
  Moon,
  Search,
  Users,
  ExternalLink,
  Sparkles,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { resources } from '../data';

const iconMap: Record<string, LucideIcon> = {
  phone: Phone,
  message: MessageCircle,
  wind: Wind,
  heart: Heart,
  moon: Moon,
  search: Search,
  users: Users,
};

const categories = ['All', 'Crisis', 'Self-Help', 'Professional Help', 'Community'];

export default function ResourcesPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = resources.filter((r) => {
    const matchesCategory = activeCategory === 'All' || r.category === activeCategory;
    const matchesSearch =
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-6 text-white shadow-lg"
      >
        <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white/10" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Sparkles size={18} />
            <span className="text-xs font-semibold uppercase tracking-wider text-white/90">
              Support Resources
            </span>
          </div>
          <h2 className="text-xl font-bold mb-2">You Are Not Alone</h2>
          <p className="text-sm text-white/85 max-w-lg">
            If you or someone you know is in crisis, please reach out. These resources are
            available 24/7 and completely confidential.
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="bg-white rounded-2xl p-5 sm:p-6 shadow-card border border-safespace-purple-pale/40"
      >
        <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2.5 border border-gray-100 focus-within:border-primary-300 transition-colors mb-4">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search resources..."
            className="flex-1 bg-transparent text-sm text-gray-700 placeholder-gray-400 outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeCategory === cat
                  ? 'bg-primary-500 text-white shadow-sm'
                  : 'bg-gray-100 text-gray-600 hover:bg-primary-50 hover:text-primary-600'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-8">No resources found</p>
          ) : (
            filtered.map((resource, i) => {
              const Icon = iconMap[resource.icon] ?? Sparkles;
              return (
                <motion.div
                  key={resource.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50/70 border border-gray-100 hover:border-primary-100 transition-all"
                >
                  <div className="w-10 h-10 rounded-xl bg-primary-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={18} className="text-primary-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-sm font-semibold text-gray-800">{resource.title}</h3>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-primary-50 text-primary-600 font-medium">
                        {resource.category}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">{resource.description}</p>
                    <div className="flex items-center gap-3 mt-2">
                      {resource.phone && (
                        <a
                          href={`tel:${resource.phone}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700"
                        >
                          <Phone size={12} /> {resource.phone}
                        </a>
                      )}
                      {resource.url && (
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700"
                        >
                          <ExternalLink size={12} /> Visit
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </motion.div>
    </div>
  );
}
