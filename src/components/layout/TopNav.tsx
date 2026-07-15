import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Menu } from 'lucide-react';
import { motion } from 'framer-motion';
import { navItems } from '../../data';
import { useSettings } from '../../context/SettingsContext';
import SearchModal from '../ui/SearchModal';
import NotificationDropdown from '../ui/NotificationDropdown';

interface TopNavProps {
  onMenuClick: () => void;
}

export default function TopNav({ onMenuClick }: TopNavProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { settings } = useSettings();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-safespace-purple-pale/60">
        <div className="flex items-center justify-between px-4 lg:px-6 h-16">
          <div className="flex items-center gap-3">
            <button
              className="lg:hidden p-2 -ml-2 text-gray-600 hover:text-primary-500"
              onClick={onMenuClick}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2.5"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center shadow-md">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-xl font-bold text-gray-800 hidden sm:block">
                Safe<span className="text-primary-500">Space</span>
              </span>
            </button>
          </div>

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const active = location.pathname === item.path;
              return (
                <button
                  key={item.view}
                  onClick={() => navigate(item.path)}
                  className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active ? 'text-primary-600' : 'text-gray-500 hover:text-gray-800'
                  }`}
                >
                  {item.label}
                  {active && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute inset-0 bg-primary-50 rounded-lg -z-10"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-gray-500 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors hidden sm:block"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <NotificationDropdown />
            <button
              onClick={() => navigate('/settings')}
              className="w-9 h-9 rounded-full bg-gradient-to-br from-pink-400 to-primary-500 flex items-center justify-center text-white font-semibold text-sm cursor-pointer ring-2 ring-white shadow-sm hover:opacity-90 transition-opacity"
              title="Settings"
            >
              {settings.profile.avatarText}
            </button>
          </div>
        </div>
      </header>

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
