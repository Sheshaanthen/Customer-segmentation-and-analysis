/**
 * DashboardCard - Reusable card wrapper with consistent styling.
 * Provides title, optional subtitle, and content area with theme support.
 */
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

export default function DashboardCard({
  title,
  subtitle,
  children,
  className = '',
  headerRight,
  noPadding = false,
  delay = 0,
}) {
  const { isDark } = useTheme();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: 'easeOut' }}
      className={`
        rounded-2xl border theme-transition
        ${isDark
          ? 'bg-surface-800 border-surface-700'
          : 'bg-white border-surface-200'
        }
        shadow-card hover:shadow-card-hover transition-shadow duration-300
        ${className}
      `}
    >
      {/* Card Header */}
      {title && (
        <div className={`flex items-center justify-between ${noPadding ? 'px-6 pt-6' : 'px-6 pt-6'}`}>
          <div>
            <h3 className={`text-base font-semibold ${isDark ? 'text-surface-100' : 'text-surface-800'}`}>
              {title}
            </h3>
            {subtitle && (
              <p className={`text-xs mt-0.5 ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                {subtitle}
              </p>
            )}
          </div>
          {headerRight && <div>{headerRight}</div>}
        </div>
      )}

      {/* Card Body */}
      <div className={noPadding ? '' : 'p-6 pt-4'}>
        {children}
      </div>
    </motion.div>
  );
}
