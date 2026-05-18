/**
 * PurchaseHeatmap - Grid heatmap for purchase frequency by day and hour.
 */
import DashboardCard from './DashboardCard';
import { purchaseHeatmap } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hours = ['6AM', '8AM', '10AM', '12PM', '2PM', '4PM', '6PM', '8PM', '10PM'];

function getColor(value, max) {
  const ratio = value / max;
  if (ratio > 0.75) return { bg: '#1d4ed8', text: '#fff' };
  if (ratio > 0.5) return { bg: '#3b82f6', text: '#fff' };
  if (ratio > 0.3) return { bg: '#93c5fd', text: '#1e3a8a' };
  return { bg: '#dbeafe', text: '#3b82f6' };
}

function getColorDark(value, max) {
  const ratio = value / max;
  if (ratio > 0.75) return { bg: '#3b82f6', text: '#fff' };
  if (ratio > 0.5) return { bg: '#2563eb80', text: '#93c5fd' };
  if (ratio > 0.3) return { bg: '#1e40af40', text: '#60a5fa' };
  return { bg: '#1e3a8a30', text: '#60a5fa' };
}

export default function PurchaseHeatmap() {
  const { isDark } = useTheme();
  const [hoveredCell, setHoveredCell] = useState(null);
  const maxVal = Math.max(...purchaseHeatmap.map((d) => d.value));

  return (
    <DashboardCard title="Purchase Frequency Heatmap" subtitle="Orders by day and time" delay={0.4}>
      <div className="overflow-x-auto">
        <div className="min-w-[500px]">
          {/* Hour labels */}
          <div className="flex ml-10 mb-1">
            {hours.map((h) => (
              <div key={h} className={`flex-1 text-center text-[10px] ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
                {h}
              </div>
            ))}
          </div>
          {/* Grid */}
          {days.map((day, di) => (
            <div key={day} className="flex items-center gap-1 mb-1">
              <div className={`w-9 text-right text-[11px] font-medium pr-1 ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                {day}
              </div>
              {hours.map((hour, hi) => {
                const cell = purchaseHeatmap.find((c) => c.dayIndex === di && c.hourIndex === hi);
                const val = cell?.value || 0;
                const colors = isDark ? getColorDark(val, maxVal) : getColor(val, maxVal);
                const isHovered = hoveredCell?.day === di && hoveredCell?.hour === hi;
                return (
                  <div
                    key={`${day}-${hour}`}
                    className="flex-1 aspect-[1.8] rounded-md flex items-center justify-center text-[10px] font-medium heatmap-cell cursor-pointer relative"
                    style={{ backgroundColor: colors.bg, color: colors.text }}
                    onMouseEnter={() => setHoveredCell({ day: di, hour: hi })}
                    onMouseLeave={() => setHoveredCell(null)}
                  >
                    {val}
                    {isHovered && (
                      <div className={`absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 rounded-lg text-[10px] whitespace-nowrap z-20 shadow-lg ${isDark ? 'bg-surface-700 text-surface-200' : 'bg-surface-800 text-white'}`}>
                        {day} {hour}: {val} orders
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
