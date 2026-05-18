/**
 * Header - Top bar with title, search, notifications, user profile, and theme toggle.
 */
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useDashboard } from '../context/DashboardContext';
import {
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
  Menu,
} from 'lucide-react';

export default function Header({ onMenuToggle }) {
  const { isDark, toggleTheme } = useTheme();
  const { searchQuery, setSearchQuery } = useDashboard();
  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    { id: 1, text: '847 customers flagged as high churn risk', time: '5m ago', unread: true },
    { id: 2, text: 'Enterprise segment exceeded Q2 targets', time: '1h ago', unread: true },
    { id: 3, text: 'New customer cohort analysis available', time: '3h ago', unread: false },
  ];

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <header
      className={`
        sticky top-0 z-30 h-16 flex items-center justify-between px-6 border-b theme-transition
        ${isDark
          ? 'bg-surface-900/80 border-surface-700 backdrop-blur-xl'
          : 'bg-white/80 border-surface-200 backdrop-blur-xl'
        }
      `}
    >
      {/* Left: Menu toggle (mobile) + Title */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className={`lg:hidden p-2 rounded-lg ${isDark ? 'hover:bg-surface-800 text-surface-300' : 'hover:bg-surface-100 text-surface-600'}`}
        >
          <Menu className="w-5 h-5" />
        </button>
        <div>
          <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-surface-800'}`}>
            Customer Segmentation Analytics
          </h1>
          <p className={`text-xs ${isDark ? 'text-surface-400' : 'text-surface-500'} hidden sm:block`}>
            Real-time customer insights & analytics
          </p>
        </div>
      </div>

      {/* Right: Search + Actions */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className={`
          hidden md:flex items-center gap-2 px-3 py-2 rounded-xl w-64
          ${isDark ? 'bg-surface-800 text-surface-300' : 'bg-surface-100 text-surface-500'}
        `}>
          <Search className="w-4 h-4 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search customers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={`
              bg-transparent text-sm outline-none w-full
              ${isDark ? 'text-surface-200 placeholder:text-surface-500' : 'text-surface-700 placeholder:text-surface-400'}
            `}
          />
        </div>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className={`
            p-2.5 rounded-xl transition-all duration-200 cursor-pointer
            ${isDark
              ? 'bg-surface-800 text-yellow-400 hover:bg-surface-700'
              : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
            }
          `}
          title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className={`
              p-2.5 rounded-xl transition-all duration-200 relative cursor-pointer
              ${isDark
                ? 'bg-surface-800 text-surface-300 hover:bg-surface-700'
                : 'bg-surface-100 text-surface-600 hover:bg-surface-200'
              }
            `}
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center pulse-dot">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          <AnimatePresence>
            {showNotifications && (
              <motion.div
                initial={{ opacity: 0, y: 10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 10, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className={`
                  absolute right-0 top-12 w-80 rounded-2xl shadow-modal border z-50 overflow-hidden
                  ${isDark ? 'bg-surface-800 border-surface-700' : 'bg-white border-surface-200'}
                `}
              >
                <div className={`px-4 py-3 border-b ${isDark ? 'border-surface-700' : 'border-surface-200'}`}>
                  <h4 className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-surface-800'}`}>
                    Notifications
                  </h4>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`
                        px-4 py-3 border-b last:border-0 cursor-pointer transition-colors
                        ${n.unread
                          ? isDark ? 'bg-brand-600/10' : 'bg-brand-50/50'
                          : ''
                        }
                        ${isDark
                          ? 'border-surface-700 hover:bg-surface-700'
                          : 'border-surface-100 hover:bg-surface-50'
                        }
                      `}
                    >
                      <p className={`text-xs ${isDark ? 'text-surface-200' : 'text-surface-700'}`}>
                        {n.text}
                      </p>
                      <p className={`text-[10px] mt-1 ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
                        {n.time}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* User Profile */}
        <div className="flex items-center gap-2 ml-1 cursor-pointer">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-brand-400 to-accent-500 flex items-center justify-center text-white text-xs font-bold">
            SA
          </div>
          <div className="hidden md:block">
            <p className={`text-xs font-semibold ${isDark ? 'text-surface-200' : 'text-surface-700'}`}>
              Sarah Admin
            </p>
            <p className={`text-[10px] ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
              Analytics Lead
            </p>
          </div>
          <ChevronDown className={`w-3 h-3 hidden md:block ${isDark ? 'text-surface-500' : 'text-surface-400'}`} />
        </div>
      </div>
    </header>
  );
}
