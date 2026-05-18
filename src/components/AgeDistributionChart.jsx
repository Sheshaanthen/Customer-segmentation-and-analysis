/**
 * AgeDistributionChart - Stacked bar chart showing age demographics by gender.
 */
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import DashboardCard from './DashboardCard';
import { ageDistribution } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold mb-1">Age: {label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>
            {p.name}: {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AgeDistributionChart() {
  const { isDark } = useTheme();

  return (
    <DashboardCard title="Age Distribution" subtitle="Customer demographics by age group" delay={0.3}>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={ageDistribution} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} vertical={false} />
          <XAxis
            dataKey="range"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: isDark ? '#475569' : '#cbd5e1' }}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: 11, paddingTop: 8 }}
          />
          <Bar dataKey="male" name="Male" fill="#3b82f6" radius={[4, 4, 0, 0]} animationDuration={1000} />
          <Bar dataKey="female" name="Female" fill="#ec4899" radius={[4, 4, 0, 0]} animationDuration={1000} animationBegin={200} />
        </BarChart>
      </ResponsiveContainer>
    </DashboardCard>
  );
}
