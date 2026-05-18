/**
 * InsightsPanel - AI-generated insights cards with recommendations.
 */
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { aiInsights } from '../data/mockData';
import { Sparkles, AlertTriangle, TrendingUp, Lightbulb } from 'lucide-react';
import DashboardCard from './DashboardCard';

const ICON_MAP = {
  success: { icon: TrendingUp, bg: 'bg-accent-500/15', text: 'text-accent-500' },
  warning: { icon: AlertTriangle, bg: 'bg-amber-500/15', text: 'text-amber-500' },
  info: { icon: TrendingUp, bg: 'bg-brand-500/15', text: 'text-brand-500' },
  recommendation: { icon: Lightbulb, bg: 'bg-purple-500/15', text: 'text-purple-500' },
};

export default function InsightsPanel() {
  const { isDark } = useTheme();

  return (
    <DashboardCard
      title="AI-Powered Insights"
      subtitle="Automated recommendations"
      delay={0.4}
      headerRight={
        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[10px] font-medium ${isDark ? 'bg-purple-500/15 text-purple-400' : 'bg-purple-50 text-purple-600'}`}>
          <Sparkles className="w-3 h-3" />
          AI Generated
        </div>
      }
    >
      <div className="space-y-3">
        {aiInsights.map((insight, i) => {
          const config = ICON_MAP[insight.type];
          const Icon = config.icon;
          return (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.5 + i * 0.1 }}
              className={`
                flex gap-3 p-3.5 rounded-xl border transition-all duration-200 cursor-pointer
                ${isDark
                  ? 'bg-surface-800/50 border-surface-700 hover:border-surface-600'
                  : 'bg-surface-50 border-surface-200 hover:border-surface-300'
                }
              `}
            >
              <div className={`w-9 h-9 rounded-lg ${config.bg} flex items-center justify-center flex-shrink-0`}>
                <Icon className={`w-4 h-4 ${config.text}`} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`text-xs font-semibold ${isDark ? 'text-surface-200' : 'text-surface-700'}`}>
                    {insight.title}
                  </h4>
                  <div className={`flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold ${config.bg} ${config.text}`}>
                    {insight.metric}
                    <span className="font-normal opacity-70">{insight.metricLabel}</span>
                  </div>
                </div>
                <p className={`text-[11px] leading-relaxed ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
                  {insight.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </DashboardCard>
  );
}
