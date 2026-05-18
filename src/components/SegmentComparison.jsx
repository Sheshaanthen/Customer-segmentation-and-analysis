/**
 * SegmentComparison - Side-by-side segment comparison cards.
 */
import { useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { segmentComparison } from '../data/mockData';
import DashboardCard from './DashboardCard';
import { GitCompare } from 'lucide-react';

export default function SegmentComparison() {
  const { isDark } = useTheme();
  const [selected, setSelected] = useState([0, 3]); // Premium vs Enterprise

  const toggleSelect = (idx) => {
    if (selected.includes(idx)) {
      if (selected.length > 1) setSelected(selected.filter((s) => s !== idx));
    } else {
      if (selected.length >= 3) setSelected([...selected.slice(1), idx]);
      else setSelected([...selected, idx]);
    }
  };

  const metrics = [
    { key: 'avgSpending', label: 'Avg Spending', format: (v) => `$${v}` },
    { key: 'retentionRate', label: 'Retention Rate', format: (v) => `${v}%` },
    { key: 'avgLTV', label: 'Avg Lifetime Value', format: (v) => `$${v.toLocaleString()}` },
    { key: 'purchaseFreq', label: 'Purchase Freq/Mo', format: (v) => v },
    { key: 'satisfaction', label: 'Satisfaction', format: (v) => `${v}/5.0` },
    { key: 'churnRisk', label: 'Churn Risk', format: (v) => v },
  ];

  const selectedData = selected.map((i) => segmentComparison[i]);

  return (
    <DashboardCard
      title="Segment Comparison"
      subtitle="Compare key metrics across segments"
      delay={0.45}
      headerRight={<GitCompare className={`w-4 h-4 ${isDark ? 'text-surface-500' : 'text-surface-400'}`} />}
    >
      {/* Segment selector pills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {segmentComparison.map((seg, i) => (
          <button
            key={seg.segment}
            onClick={() => toggleSelect(i)}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all cursor-pointer border ${
              selected.includes(i)
                ? 'text-white border-transparent'
                : isDark
                  ? 'text-surface-400 border-surface-600 hover:border-surface-500'
                  : 'text-surface-500 border-surface-300 hover:border-surface-400'
            }`}
            style={selected.includes(i) ? { backgroundColor: seg.color } : {}}
          >
            {seg.segment}
          </button>
        ))}
      </div>

      {/* Comparison table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className={`border-b ${isDark ? 'border-surface-700' : 'border-surface-200'}`}>
              <th className={`text-left text-[11px] font-semibold py-2 pr-4 ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>Metric</th>
              {selectedData.map((seg) => (
                <th key={seg.segment} className="text-center text-[11px] font-semibold py-2 px-2">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full" style={{ backgroundColor: seg.color }} />
                    <span className={isDark ? 'text-surface-200' : 'text-surface-700'}>{seg.segment}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {metrics.map((m, mi) => {
              const values = selectedData.map((s) => s[m.key]);
              const numericVals = values.filter((v) => typeof v === 'number');
              const maxVal = Math.max(...numericVals);
              return (
                <motion.tr
                  key={m.key}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: mi * 0.05 }}
                  className={`border-b ${isDark ? 'border-surface-700/50' : 'border-surface-100'}`}
                >
                  <td className={`py-2.5 pr-4 text-xs ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>{m.label}</td>
                  {selectedData.map((seg) => {
                    const val = seg[m.key];
                    const isBest = typeof val === 'number' && val === maxVal && numericVals.length > 1;
                    return (
                      <td key={seg.segment} className="py-2.5 px-2 text-center">
                        <span className={`text-xs font-semibold ${isBest ? 'text-accent-500' : isDark ? 'text-surface-200' : 'text-surface-700'}`}>
                          {m.format(val)}
                        </span>
                      </td>
                    );
                  })}
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </DashboardCard>
  );
}
