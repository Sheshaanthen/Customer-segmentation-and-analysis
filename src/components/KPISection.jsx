/**
 * KPISection - Grid of 5 KPI cards displaying key metrics.
 */
import KPICard from './KPICard';
import { kpiData } from '../data/mockData';
import { Users, UserCheck, DollarSign, RefreshCw, TrendingUp } from 'lucide-react';

export default function KPISection() {
  const cards = [
    {
      title: 'Total Customers',
      value: kpiData.totalCustomers.value.toLocaleString(),
      change: kpiData.totalCustomers.change,
      trend: kpiData.totalCustomers.trend,
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Active Customers',
      value: kpiData.activeCustomers.value.toLocaleString(),
      change: kpiData.activeCustomers.change,
      trend: kpiData.activeCustomers.trend,
      icon: UserCheck,
      color: 'green',
    },
    {
      title: 'Average Spending',
      value: `$${kpiData.avgSpending.value}`,
      change: kpiData.avgSpending.change,
      trend: kpiData.avgSpending.trend,
      icon: DollarSign,
      color: 'amber',
    },
    {
      title: 'Retention Rate',
      value: `${kpiData.retentionRate.value}%`,
      change: kpiData.retentionRate.change,
      trend: kpiData.retentionRate.trend,
      icon: RefreshCw,
      color: 'purple',
    },
    {
      title: 'Revenue Growth',
      value: `${kpiData.revenueGrowth.value}%`,
      change: kpiData.revenueGrowth.change,
      trend: kpiData.revenueGrowth.trend,
      icon: TrendingUp,
      color: 'rose',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
      {cards.map((card, i) => (
        <KPICard key={card.title} {...card} delay={i * 0.08} />
      ))}
    </div>
  );
}
