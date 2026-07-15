import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, MessageCircle, Users, Bell, Settings, LogOut, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';
import { useNotifications } from '../../hooks/useNotifications';
import { useMessages } from '../../hooks/useMessages';

export default function ProfileDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { settings } = useSettings();
  const { unreadCount } = useNotifications();
  const { totalUnread } = useMessages();

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const menuItems = [
    { label: 'Profile', icon: User, path: '/profile' },
    { label: 'Messages', icon: MessageCircle, path: '/messages', badge: totalUnread },
    { label: 'Friends', icon: Users, path: '/friends' },
    { label: 'Notifications', icon: Bell, path: '/', badge: unreadCount },
    { label: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleNav = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 p-1 rounded-full hover:bg-primary-50 transition-colors"
        aria-label="Profile menu"
      >
        <div className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-primary-500 flex items-center justify-center text-white font-semibold text-sm ring-2 ring-white shadow-sm">
          {settings.profile.avatarText}
        </div>
        <ChevronDown
          size={14}
          className={`text-gray-400 hidden sm:block transition-transform ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            className="absolute right-0 top-full mt-2 w-56 bg-white rounded-2xl shadow-card-md border border-safespace-purple-pale/40 overflow-hidden z-50"
          >
            <div className="px-4 py-3 border-b border-gray-100">
              <p className="text-sm font-semibold text-gray-800">{settings.profile.name}</p>
              <p className="text-xs text-gray-400 truncate">{settings.profile.email}</p>
            </div>
            <div className="py-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    onClick={() => handleNav(item.path)}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-primary-50 transition-colors"
                  >
                    <Icon size={16} className="text-gray-400" />
                    <span className="flex-1 text-left">{item.label}</span>
                    {item.badge !== undefined && item.badge > 0 && (
                      <span className="text-xs font-semibold bg-pink-500 text-white px-1.5 py-0.5 rounded-full min-w-[18px] text-center">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <div className="border-t border-gray-100 py-1">
              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = '/';
                }}
                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
