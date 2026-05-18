/**
 * CustomerTable - Sortable, searchable table of recent customer activity.
 */
import { useState, useMemo, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { useDashboard } from '../context/DashboardContext';
import { customers } from '../data/mockData';
import DashboardCard from './DashboardCard';
import { ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';

const STATUS_STYLES = {
  Active: { light: 'bg-accent-50 text-accent-700', dark: 'bg-accent-500/15 text-accent-400' },
  Inactive: { light: 'bg-surface-100 text-surface-600', dark: 'bg-surface-700 text-surface-400' },
  Churned: { light: 'bg-red-50 text-red-700', dark: 'bg-red-500/15 text-red-400' },
  'At Risk': { light: 'bg-amber-50 text-amber-700', dark: 'bg-amber-500/15 text-amber-400' },
};

const PAGE_SIZE = 8;

export default function CustomerTable() {
  const { isDark } = useTheme();
  const { searchQuery, selectedSegment, selectedContinent } = useDashboard();
  const [sortKey, setSortKey] = useState('spendingScore');
  const [sortDir, setSortDir] = useState('desc');
  const [page, setPage] = useState(0);

  // Reset page when filters change
  useEffect(() => {
    setPage(0);
  }, [searchQuery, selectedSegment, selectedContinent]);

  const toggleSort = (key) => {
    if (sortKey === key) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else { setSortKey(key); setSortDir('desc'); }
    setPage(0);
  };

  const filtered = useMemo(() => {
    let data = [...customers];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      data = data.filter((c) => c.name.toLowerCase().includes(q) || c.id.toLowerCase().includes(q) || c.email.toLowerCase().includes(q));
    }
    if (selectedSegment !== 'All') data = data.filter((c) => c.segment === selectedSegment);
    if (selectedContinent !== 'All') data = data.filter((c) => c.continent === selectedContinent);
    data.sort((a, b) => {
      const av = a[sortKey], bv = b[sortKey];
      const cmp = typeof av === 'string' ? av.localeCompare(bv) : av - bv;
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return data;
  }, [searchQuery, selectedSegment, selectedContinent, sortKey, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const pageData = filtered.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);

  const SortHeader = ({ label, dataKey }) => (
    <th
      className={`px-3 py-3 text-left text-[11px] font-semibold uppercase tracking-wider cursor-pointer select-none whitespace-nowrap ${isDark ? 'text-surface-400' : 'text-surface-500'}`}
      onClick={() => toggleSort(dataKey)}
    >
      <div className="flex items-center gap-1">
        {label}
        <ArrowUpDown className={`w-3 h-3 ${sortKey === dataKey ? (isDark ? 'text-brand-400' : 'text-brand-500') : 'opacity-30'}`} />
      </div>
    </th>
  );

  return (
    <DashboardCard title="Recent Customer Activity" subtitle={`${filtered.length} customers found`} delay={0.45}>
      <div className="overflow-x-auto -mx-6">
        <table className="w-full min-w-[700px]">
          <thead>
            <tr className={`border-b ${isDark ? 'border-surface-700' : 'border-surface-200'}`}>
              <SortHeader label="Customer" dataKey="name" />
              <SortHeader label="Segment" dataKey="segment" />
              <SortHeader label="Last Purchase" dataKey="lastPurchase" />
              <SortHeader label="Spending Score" dataKey="spendingScore" />
              <SortHeader label="LTV" dataKey="lifetimeValue" />
              <SortHeader label="Status" dataKey="status" />
            </tr>
          </thead>
          <tbody>
            {pageData.map((c, i) => {
              const statusStyle = STATUS_STYLES[c.status] || STATUS_STYLES.Active;
              return (
                <motion.tr
                  key={c.id}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: i * 0.03 }}
                  className={`border-b table-row-hover ${isDark ? 'border-surface-700/50 hover:bg-surface-700/30' : 'border-surface-100 hover:bg-surface-50'}`}
                >
                  <td className="px-3 py-2.5">
                    <div>
                      <p className={`text-xs font-medium ${isDark ? 'text-surface-200' : 'text-surface-700'}`}>{c.name}</p>
                      <p className={`text-[10px] ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>{c.id}</p>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.segmentColor }} />
                      {c.segment}
                    </span>
                  </td>
                  <td className={`px-3 py-2.5 text-xs ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>{c.lastPurchase}</td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className={`w-16 h-1.5 rounded-full ${isDark ? 'bg-surface-700' : 'bg-surface-200'}`}>
                        <div className="h-full rounded-full bg-brand-500" style={{ width: `${c.spendingScore}%` }} />
                      </div>
                      <span className={`text-xs font-medium ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>{c.spendingScore}</span>
                    </div>
                  </td>
                  <td className={`px-3 py-2.5 text-xs font-medium ${isDark ? 'text-surface-300' : 'text-surface-600'}`}>
                    ${c.lifetimeValue.toLocaleString()}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className={`px-2 py-0.5 rounded-md text-[10px] font-medium ${isDark ? statusStyle.dark : statusStyle.light}`}>
                      {c.status}
                    </span>
                  </td>
                </motion.tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {/* Pagination */}
      <div className="flex items-center justify-between mt-4 px-1">
        <p className={`text-[11px] ${isDark ? 'text-surface-500' : 'text-surface-400'}`}>
          Showing {page * PAGE_SIZE + 1}-{Math.min((page + 1) * PAGE_SIZE, filtered.length)} of {filtered.length}
        </p>
        <div className="flex items-center gap-1">
          <button onClick={() => setPage(Math.max(0, page - 1))} disabled={page === 0} className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 ${isDark ? 'hover:bg-surface-700 text-surface-400' : 'hover:bg-surface-100 text-surface-500'}`}>
            <ChevronLeft className="w-4 h-4" />
          </button>
          {Array.from({ length: Math.min(totalPages, 5) }).map((_, i) => (
            <button
              key={i} onClick={() => setPage(i)}
              className={`w-7 h-7 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${page === i ? 'bg-brand-500 text-white' : isDark ? 'text-surface-400 hover:bg-surface-700' : 'text-surface-500 hover:bg-surface-100'}`}
            >{i + 1}</button>
          ))}
          <button onClick={() => setPage(Math.min(totalPages - 1, page + 1))} disabled={page >= totalPages - 1} className={`p-1.5 rounded-lg transition-colors cursor-pointer disabled:opacity-30 ${isDark ? 'hover:bg-surface-700 text-surface-400' : 'hover:bg-surface-100 text-surface-500'}`}>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </DashboardCard>
  );
}
