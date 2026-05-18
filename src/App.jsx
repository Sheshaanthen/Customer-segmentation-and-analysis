/**
 * App.jsx - Main application shell for the Customer Segmentation Dashboard.
 * Manages layout with sidebar, header, and scrollable content area.
 * All dashboard sections are composed here.
 */
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from './context/ThemeContext';
import { useDashboard } from './context/DashboardContext';

// Layout components
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Dashboard sections
import KPISection from './components/KPISection';
import FilterBar from './components/FilterBar';
import SegmentationPieChart from './components/SegmentationPieChart';
import ClusterScatterPlot from './components/ClusterScatterPlot';
import AgeDistributionChart from './components/AgeDistributionChart';
import GenderRatioChart from './components/GenderRatioChart';
import PurchaseTrendsChart from './components/PurchaseTrendsChart';
import ProductCategoriesChart from './components/ProductCategoriesChart';
import PurchaseHeatmap from './components/PurchaseHeatmap';
import CountryAnalysisChart from './components/CountryAnalysisChart';
import InsightsPanel from './components/InsightsPanel';
import CustomerTable from './components/CustomerTable';
import SegmentComparison from './components/SegmentComparison';
import { SkeletonCard, SkeletonChart, SkeletonTable } from './components/LoadingSkeleton';

export default function App() {
  const { isDark } = useTheme();
  const { isLoading } = useDashboard();
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [activePage, setActivePage] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auto-collapse sidebar on small screens
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setSidebarCollapsed(true);
      else setSidebarCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const sidebarWidth = sidebarCollapsed ? 72 : 260;

  // Loading state
  if (isLoading) {
    return (
      <div className={`min-h-screen ${isDark ? 'bg-surface-900' : 'bg-surface-100'}`}>
        <div className="flex">
          {/* Skeleton sidebar */}
          <div className={`w-[72px] h-screen border-r flex-shrink-0 ${isDark ? 'bg-surface-900 border-surface-700' : 'bg-white border-surface-200'}`} />
          <div className="flex-1 p-6 space-y-4">
            {/* Skeleton header */}
            <div className={`h-12 rounded-2xl skeleton`} />
            {/* Skeleton KPIs */}
            <div className="grid grid-cols-5 gap-4">
              {Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={i} />)}
            </div>
            {/* Skeleton charts */}
            <div className="grid grid-cols-2 gap-4">
              <SkeletonChart height="h-72" />
              <SkeletonChart height="h-72" />
            </div>
            <SkeletonTable rows={6} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${isDark ? 'bg-surface-900' : 'bg-surface-100'}`}>
      {/* Sidebar */}
      <Sidebar
        isCollapsed={sidebarCollapsed}
        setIsCollapsed={setSidebarCollapsed}
        activePage={activePage}
        setActivePage={setActivePage}
      />

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-30 lg:hidden"
            onClick={() => setMobileMenuOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Main Content Area */}
      <div
        className="transition-all duration-300 min-h-screen"
        style={{ marginLeft: sidebarWidth }}
      >
        {/* Header */}
        <Header onMenuToggle={() => setSidebarCollapsed(!sidebarCollapsed)} />

        {/* Dashboard Content */}
        <main className="p-4 md:p-6 space-y-5 max-w-[1600px] mx-auto">
          {/* Filter Bar */}
          <FilterBar />

          {/* KPI Cards */}
          <KPISection />

          {/* Row: Segmentation Pie + Cluster Scatter */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <SegmentationPieChart />
            <ClusterScatterPlot />
          </div>

          {/* Row: Purchase Trends (full width) */}
          <PurchaseTrendsChart />

          {/* Row: Demographics */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            <AgeDistributionChart />
            <GenderRatioChart />
            <CountryAnalysisChart />
          </div>

          {/* Row: Product Categories + Heatmap */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <ProductCategoriesChart />
            <PurchaseHeatmap />
          </div>

          {/* Row: AI Insights + Segment Comparison */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <InsightsPanel />
            <SegmentComparison />
          </div>

          {/* Customer Table (full width) */}
          <CustomerTable />

          {/* Footer */}
          <footer className={`text-center py-4 text-xs ${isDark ? 'text-surface-600' : 'text-surface-400'}`}>
            © 2026 SegmentIQ Analytics Platform · Customer Segmentation Dashboard
          </footer>
        </main>
      </div>
    </div>
  );
}
