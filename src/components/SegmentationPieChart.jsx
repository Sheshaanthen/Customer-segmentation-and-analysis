/**
 * SegmentationPieChart - Pie chart showing customer segment distribution.
 * Features custom labels, legend, and animated entrance.
 */
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import DashboardCard from './DashboardCard';
import { segmentDistribution } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

// Custom label renderer for pie chart
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percentage }) => {
  const RADIAN = Math.PI / 180;
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central" fontSize={12} fontWeight={600}>
      {`${percentage}%`}
    </text>
  );
};

// Custom tooltip
const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold">{data.name}</p>
        <p>{data.value.toLocaleString()} customers</p>
        <p>{data.percentage}% of total</p>
      </div>
    );
  }
  return null;
};

// Custom legend
const CustomLegend = ({ payload, isDark }) => (
  <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 mt-2">
    {payload.map((entry, index) => (
      <div key={index} className="flex items-center gap-1.5">
        <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: entry.color }} />
        <span className={`text-xs ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
          {entry.value}
        </span>
      </div>
    ))}
  </div>
);

export default function SegmentationPieChart() {
  const { isDark } = useTheme();

  return (
    <DashboardCard title="Customer Segmentation" subtitle="Distribution by segment" delay={0.2}>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={segmentDistribution}
            cx="50%"
            cy="45%"
            innerRadius={60}
            outerRadius={110}
            paddingAngle={3}
            dataKey="value"
            label={renderCustomLabel}
            labelLine={false}
            animationBegin={200}
            animationDuration={1000}
          >
            {segmentDistribution.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          <Legend content={<CustomLegend isDark={isDark} />} />
        </PieChart>
      </ResponsiveContainer>
    </DashboardCard>
  );
}
