/**
 * ClusterScatterPlot - Scatter plot visualization for K-Means customer clustering.
 * Shows 4 clusters with different colors, hover tooltips, and interactive legend.
 */
import { useState } from 'react';
import {
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, ZAxis,
} from 'recharts';
import DashboardCard from './DashboardCard';
import { clusterData } from '../data/mockData';
import { useTheme } from '../context/ThemeContext';

const CLUSTERS = [
  { name: 'High Value', color: '#3b82f6', cluster: 0 },
  { name: 'Mid Value', color: '#10b981', cluster: 1 },
  { name: 'Low Value', color: '#f59e0b', cluster: 2 },
  { name: 'Occasional Big Spenders', color: '#8b5cf6', cluster: 3 },
];

const CustomTooltip = ({ active, payload, isDark }) => {
  if (active && payload && payload.length) {
    const d = payload[0].payload;
    return (
      <div className={`px-3 py-2 rounded-xl text-xs shadow-lg border ${isDark ? 'bg-surface-800 border-surface-700 text-surface-200' : 'bg-white border-surface-200 text-surface-700'}`}>
        <p className="font-semibold" style={{ color: d.color }}>{d.name}</p>
        <p>Purchase Frequency: {d.x.toFixed(0)}</p>
        <p>Spending Score: {d.y.toFixed(0)}</p>
      </div>
    );
  }
  return null;
};

export default function ClusterScatterPlot() {
  const { isDark } = useTheme();
  const [activeCluster, setActiveCluster] = useState(null);

  const filteredData = activeCluster !== null
    ? clusterData.filter((d) => d.cluster === activeCluster)
    : clusterData;

  return (
    <DashboardCard
      title="Customer Cluster Analysis"
      subtitle="K-Means clustering by spending & frequency"
      delay={0.25}
      headerRight={
        <div className="flex gap-1.5 flex-wrap">
          {CLUSTERS.map((c) => (
            <button
              key={c.cluster}
              onClick={() => setActiveCluster(activeCluster === c.cluster ? null : c.cluster)}
              className={`
                px-2 py-1 rounded-lg text-[10px] font-medium transition-all duration-200 cursor-pointer border
                ${activeCluster === c.cluster
                  ? 'text-white border-transparent'
                  : isDark
                    ? 'text-surface-400 border-surface-600 hover:border-surface-500'
                    : 'text-surface-500 border-surface-300 hover:border-surface-400'
                }
              `}
              style={activeCluster === c.cluster ? { backgroundColor: c.color } : {}}
            >
              {c.name}
            </button>
          ))}
        </div>
      }
    >
      <ResponsiveContainer width="100%" height={320}>
        <ScatterChart margin={{ top: 10, right: 10, bottom: 10, left: 0 }}>
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={isDark ? '#334155' : '#e2e8f0'}
            opacity={0.5}
          />
          <XAxis
            type="number"
            dataKey="x"
            name="Purchase Frequency"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: isDark ? '#475569' : '#cbd5e1' }}
            tickLine={false}
            label={{ value: 'Purchase Frequency', position: 'bottom', offset: -5, fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
          />
          <YAxis
            type="number"
            dataKey="y"
            name="Spending Score"
            tick={{ fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
            axisLine={{ stroke: isDark ? '#475569' : '#cbd5e1' }}
            tickLine={false}
            label={{ value: 'Spending Score', angle: -90, position: 'insideLeft', offset: 10, fontSize: 11, fill: isDark ? '#94a3b8' : '#64748b' }}
          />
          <ZAxis type="number" dataKey="size" range={[30, 80]} />
          <Tooltip content={<CustomTooltip isDark={isDark} />} />
          {CLUSTERS.map((c) => (
            <Scatter
              key={c.cluster}
              name={c.name}
              data={filteredData.filter((d) => d.cluster === c.cluster)}
              fill={c.color}
              fillOpacity={0.7}
              animationDuration={800}
            />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    </DashboardCard>
  );
}
