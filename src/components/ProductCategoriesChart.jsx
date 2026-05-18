/**
 * ProductCategoriesChart - Horizontal bar chart for top product categories.
 */
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import DashboardCard from './DashboardCard';
import { PRODUCT_CATEGORIES } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const sorted = [...PRODUCT_CATEGORIES].sort((a, b) => b.revenue - a.revenue);

export default function ProductCategoriesChart() {
  const { isDark } = useTheme();
  const tip = ({ active, payload }) => {
    if (!active || !payload?.length) return null;
    const d = payload[0].payload;
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold">{d.name} <span className="font-normal text-surface-400">({d.category})</span></p>
        <p>Revenue: ${(d.revenue / 1000).toFixed(0)}K</p>
        <p>Units: {d.units.toLocaleString()}</p>
      </div>
    );
  };
  return (
    <DashboardCard title="Top Product Categories" subtitle="Revenue by product" delay={0.35}>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={sorted} layout="vertical" margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} tickFormatter={(v) => `$${v/1000}K`} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }} axisLine={false} tickLine={false} width={100} />
          <Tooltip content={tip} />
          <Bar dataKey="revenue" radius={[0, 6, 6, 0]} animationDuration={1000} barSize={20}>
            {sorted.map((e, i) => <Cell key={i} fill={e.category === 'Software' ? '#3b82f6' : '#10b981'} fillOpacity={0.85} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      <div className="flex items-center justify-center gap-6 mt-2">
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-brand-500" /><span className={`text-xs ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>Software</span></div>
        <div className="flex items-center gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-accent-500" /><span className={`text-xs ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>Hardware</span></div>
      </div>
    </DashboardCard>
  );
}
