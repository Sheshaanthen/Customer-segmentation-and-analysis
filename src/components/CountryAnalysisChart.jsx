/**
 * CountryAnalysisChart - Bar chart for customer geographic distribution.
 */
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import DashboardCard from './DashboardCard';
import { countryDistribution } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const CONTINENT_COLORS = {
  'North America': '#3b82f6',
  'Europe': '#10b981',
  'Asia': '#f59e0b',
  'Oceania': '#8b5cf6',
  'South America': '#ec4899',
  'Africa': '#06b6d4',
};

export default function CountryAnalysisChart() {
  const { isDark } = useTheme();
  const tip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold">{d.country}</p>
        <p className={`text-[10px] ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>{d.continent}</p>
        <p>{d.customers.toLocaleString()} customers</p>
      </div>
    );
  };

  return (
    <DashboardCard title="Geographic Distribution" subtitle="Customers by country" delay={0.35}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={countryDistribution} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} vertical={false} />
          <XAxis dataKey="country" tick={{ fontSize: 9, fill: isDark ? '#94a3b8' : '#64748b', angle: -35, textAnchor: 'end' }} axisLine={false} tickLine={false} height={60} />
          <YAxis tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} />
          <Tooltip content={tip} />
          <Bar dataKey="customers" radius={[4, 4, 0, 0]} animationDuration={1000} barSize={24}>
            {countryDistribution.map((e, i) => <Cell key={i} fill={CONTINENT_COLORS[e.continent] || '#64748b'} fillOpacity={0.85} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 mt-2">
        {Object.entries(CONTINENT_COLORS).map(([name, color]) => (
          <div key={name} className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
            <span className={`text-[10px] ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>{name}</span>
          </div>
        ))}
      </div>
    </DashboardCard>
  );
}
