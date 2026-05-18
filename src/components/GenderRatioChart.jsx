/**
 * GenderRatioChart - Donut chart showing gender ratio distribution.
 */
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import DashboardCard from './DashboardCard';
import { genderRatio } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    const total = genderRatio.reduce((s, g) => s + g.value, 0);
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold">{d.name}</p>
        <p>{d.value.toLocaleString()} customers</p>
        <p>{((d.value / total) * 100).toFixed(1)}%</p>
      </div>
    );
  }
  return null;
};

export default function GenderRatioChart() {
  const { isDark } = useTheme();
  const total = genderRatio.reduce((s, g) => s + g.value, 0);

  return (
    <DashboardCard title="Gender Ratio" subtitle="Customer gender distribution" delay={0.35}>
      <div className="flex items-center gap-4">
        {/* Donut Chart */}
        <div className="flex-1">
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={genderRatio}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={4}
                dataKey="value"
                animationDuration={1000}
              >
                {genderRatio.map((entry, index) => (
                  <Cell key={index} fill={entry.color} stroke="none" />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip isDark={isDark} />} />
              {/* Center text */}
              <text
                x="50%"
                y="47%"
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-2xl font-bold"
                fill={isDark ? '#f1f5f9' : '#1e293b'}
                fontSize={22}
                fontWeight={700}
              >
                {(total / 1000).toFixed(1)}K
              </text>
              <text
                x="50%"
                y="58%"
                textAnchor="middle"
                dominantBaseline="middle"
                fill={isDark ? '#94a3b8' : '#64748b'}
                fontSize={10}
              >
                Total
              </text>
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="space-y-3 pr-2">
          {genderRatio.map((g) => (
            <div key={g.name} className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: g.color }} />
              <div>
                <p className={`text-xs font-medium ${isDark ? 'text-surface-200' : 'text-surface-700'}`}>
                  {g.name}
                </p>
                <p className={`text-[10px] ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
                  {((g.value / total) * 100).toFixed(1)}% · {g.value.toLocaleString()}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardCard>
  );
}
