/**
 * KPICard - Animated metric card showing a key performance indicator.
 * Features trend indicator, icon, and entrance animation.
 */
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { TrendingUp, TrendingDown } from 'lucide-react';

export default function KPICard({ title, value, change, trend, icon: Icon, color, delay = 0 }) {
  const { isDark } = useTheme();

  const colorMap = {
    blue: {
      bg: isDark ? 'bg-brand-600/15' : 'bg-brand-50',
      icon: 'text-brand-500',
      gradient: 'from-brand-500 to-brand-600',
    },
    green: {
      bg: isDark ? 'bg-accent-600/15' : 'bg-accent-50',
      icon: 'text-accent-500',
      gradient: 'from-accent-500 to-accent-600',
    },
    purple: {
      bg: isDark ? 'bg-purple-600/15' : 'bg-purple-50',
      icon: 'text-purple-500',
      gradient: 'from-purple-500 to-purple-600',
    },
    amber: {
      bg: isDark ? 'bg-amber-600/15' : 'bg-amber-50',
      icon: 'text-amber-500',
      gradient: 'from-amber-500 to-amber-600',
    },
    rose: {
      bg: isDark ? 'bg-rose-600/15' : 'bg-rose-50',
      icon: 'text-rose-500',
      gradient: 'from-rose-500 to-rose-600',
    },
  };

  const colors = colorMap[color] || colorMap.blue;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      whileHover={{ y: -2, transition: { duration: 0.2 } }}
      className={`
        rounded-2xl p-5 border theme-transition cursor-pointer
        ${isDark
          ? 'bg-surface-800 border-surface-700 hover:border-surface-600'
          : 'bg-white border-surface-200 hover:border-surface-300'
        }
        shadow-card hover:shadow-card-hover transition-all duration-300
      `}
    >
      <div className="flex items-start justify-between mb-4">
        <div className={`w-10 h-10 rounded-xl ${colors.bg} flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${colors.icon}`} />
        </div>
        <div className={`
          flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium
          ${trend === 'up'
            ? isDark ? 'bg-accent-600/15 text-accent-400' : 'bg-accent-50 text-accent-600'
            : isDark ? 'bg-rose-600/15 text-rose-400' : 'bg-rose-50 text-rose-600'
          }
        `}>
          {trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {Math.abs(change)}%
        </div>
      </div>
      <p className={`text-xs font-medium mb-1 ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
        {title}
      </p>
      <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-surface-800'}`}>
        {value}
      </p>
    </motion.div>
  );
}
