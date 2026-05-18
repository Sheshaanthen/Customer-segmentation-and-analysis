/**
 * PurchaseTrendsChart - Area chart showing monthly revenue and order trends.
 * Features dual Y-axis for revenue and orders.
 */
import { useState } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import DashboardCard from './DashboardCard';
import { monthlyTrends } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, label, isDark }) => {
  if (active && payload && payload.length) {
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold mb-1">{label}</p>
        {payload.map((p, i) => (
          <p key={i} style={{ color: p.color }}>
            {p.name}: {p.name === 'Revenue' ? `$${(p.value / 1000).toFixed(0)}K` : p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function PurchaseTrendsChart() {
  const { isDark } = useTheme();
  const [metric, setMetric] = useState('both');

  return (
    <DashboardCard
      title="Monthly Purchase Trends"
      subtitle="Revenue and order volume over 12 months"
      delay={0.3}
      headerRight={
        <div className={`flex gap-0.5 p-0.5 rounded-lg ${isDark ? 'bg-surface-700' : 'bg-surface-100'}`}>
          {[
            { key: 'both', label: 'Both' },
            { key: 'revenue', label: 'Revenue' },
            { key: 'orders', label: 'Orders' },
          ].map((opt) => (
            <button
              key={opt.key}
              onClick={() => setMetric(opt.key)}
              className={`
                px-2.5 py-1 rounded-md text-[10px] font-medium transition-all cursor-pointer
                ${metric === opt.key
                  ? isDark ? 'bg-surface-600 text-white' : 'bg-white text-surface-700 shadow-sm'
                  : isDark ? 'text-surface-400' : 'text-surface-500'
                }
              `}
            >
              {opt.label}
            </button>
          ))}
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={300}>
        <AreaChart data={monthlyTrends} margin={{ top: 5, right: 5, bottom: 5, left: -10 }}>
          <defs>
            <linearGradient id="gradientRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradientOrders" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#334155' : '#e2e8f0'} opacity={0.5} vertical={false} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: isDark ? '#475569' : '#cbd5e1' }}
            tickLine={false}
          />
          <YAxis
            yAxisId="left"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={(v) => `$${v / 1000}K`}
          />
          <YAxis
            yAxisId="right"
            orientation="right"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: 11, paddingTop: 8 }} />
          {(metric === 'both' || metric === 'revenue') && (
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#3b82f6"
              strokeWidth={2}
              fill="url(#gradientRevenue)"
              animationDuration={1200}
            />
          )}
          {(metric === 'both' || metric === 'orders') && (
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="orders"
              name="Orders"
              stroke="#10b981"
              strokeWidth={2}
              fill="url(#gradientOrders)"
              animationDuration={1200}
              animationBegin={300}
            />
          )}
        </AreaChart>
      </ResponsiveContainer>
    </DashboardCard>
  );
}
