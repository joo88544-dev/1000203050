import {
  Home,
  MessageCircle,
  Activity,
  Users,
  BookOpen,
  Compass,
  Settings,
  Brain,
  User,
  X,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import type { View } from '../../types';
import { sidebarLinks } from '../../data';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const iconMap: Record<View, LucideIcon> = {
  home: Home,
  'ai-therapist': Brain,
  messages: MessageCircle,
  friends: Users,
  community: Users,
  discovery: Compass,
  mood: Activity,
  resources: BookOpen,
  profile: User,
  settings: Settings,
};

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const navigate = useNavigate();
  const location = useLocation();

  const handleNav = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-black/40 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          x: isOpen ? 0 : -280,
        }}
        transition={{
          duration: 0.25,
          ease: 'easeInOut',
        }}
        className="fixed top-0 left-0 z-50 h-screen w-[260px] bg-white border-r border-safespace-purple-pale/50 flex flex-col shadow-xl lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:translate-x-0"
      >
        {/* Mobile Header */}
        <div className="flex items-center justify-between p-5 border-b lg:hidden">
          <span className="font-semibold text-gray-700">
            Menu
          </span>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Menu
          </p>

          {sidebarLinks.map((link) => {
            const Icon = iconMap[link.view];
            const active = location.pathname === link.path;

            return (
              <button
                key={link.view}
                onClick={() => handleNav(link.path)}
                className={`w-full flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                  active
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
                    : 'text-gray-600 hover:bg-primary-50 hover:text-primary-600'
                }`}
              >
                {Icon && <Icon size={20} />}
                <span>{link.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Premium Card */}
        <div className="p-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 p-4 text-white shadow-lg">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-white/10" />
            <div className="absolute -right-2 -bottom-8 h-20 w-20 rounded-full bg-white/10" />

            <div className="relative">
              <p className="mb-1 text-sm font-semibold">
                Go Premium
              </p>

              <p className="mb-3 text-xs leading-relaxed text-white/80">
                Unlock unlimited AI sessions and exclusive content.
              </p>

              <button
                onClick={() => handleNav('/settings')}
                className="w-full rounded-lg bg-white py-2 text-xs font-semibold text-primary-600 hover:bg-primary-50 transition-colors"
              >
                Upgrade Now
              </button>
            </div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}