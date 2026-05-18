/**
 * LoadingSkeleton - Animated skeleton placeholders for loading states.
 * Provides various skeleton shapes for different content types.
 */
import { useTheme } from '../context/ThemeContext';

export function SkeletonCard({ className = '' }) {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-800' : 'bg-white'} ${className}`}>
      <div className={`skeleton h-4 w-24 rounded-lg mb-4`} />
      <div className={`skeleton h-8 w-32 rounded-lg mb-2`} />
      <div className={`skeleton h-3 w-20 rounded-lg`} />
    </div>
  );
}

export function SkeletonChart({ className = '', height = 'h-64' }) {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-800' : 'bg-white'} ${className}`}>
      <div className={`skeleton h-5 w-40 rounded-lg mb-6`} />
      <div className={`skeleton ${height} w-full rounded-xl`} />
    </div>
  );
}

export function SkeletonTable({ rows = 5, className = '' }) {
  const { isDark } = useTheme();
  return (
    <div className={`rounded-2xl p-6 ${isDark ? 'bg-surface-800' : 'bg-white'} ${className}`}>
      <div className={`skeleton h-5 w-48 rounded-lg mb-6`} />
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="flex gap-4">
            <div className="skeleton h-4 w-20 rounded" />
            <div className="skeleton h-4 w-32 rounded flex-1" />
            <div className="skeleton h-4 w-24 rounded" />
            <div className="skeleton h-4 w-16 rounded" />
          </div>
        ))}
      </div>
    </div>
  );
}
