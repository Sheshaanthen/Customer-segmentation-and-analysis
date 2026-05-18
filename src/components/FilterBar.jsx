/**
 * FilterBar - Dropdown filters for segment, continent, and export controls.
 */
import { useTheme } from '../context/ThemeContext';
import { useDashboard } from '../context/DashboardContext';
import { SEGMENTS } from '../data/mockData';
import { Filter, Download, FileText } from 'lucide-react';
import { customers } from '../data/mockData';

const CONTINENTS = ['All', 'North America', 'Europe', 'Asia', 'Oceania', 'South America', 'Africa'];

function exportCSV() {
  const headers = ['ID', 'Name', 'Segment', 'Country', 'Spending Score', 'LTV', 'Status'];
  const rows = customers.map((c) => [c.id, c.name, c.segment, c.country, c.spendingScore, c.lifetimeValue, c.status]);
  const csv = [headers, ...rows].map((r) => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'customer_segmentation.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function exportPDF() {
  window.print();
}

export default function FilterBar() {
  const { isDark } = useTheme();
  const { selectedSegment, setSelectedSegment, selectedContinent, setSelectedContinent } = useDashboard();

  const selectClass = `
    px-3 py-2 rounded-xl text-xs font-medium outline-none cursor-pointer border transition-all
    ${isDark
      ? 'bg-surface-800 border-surface-700 text-surface-200 hover:border-surface-600'
      : 'bg-white border-surface-200 text-surface-700 hover:border-surface-300'
    }
  `;

  const btnClass = `
    flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium cursor-pointer border transition-all
    ${isDark
      ? 'bg-surface-800 border-surface-700 text-surface-300 hover:bg-surface-700 hover:border-surface-600'
      : 'bg-white border-surface-200 text-surface-600 hover:bg-surface-50 hover:border-surface-300'
    }
  `;

  return (
    <div className="flex flex-wrap items-center gap-2">
      <div className={`flex items-center gap-1.5 text-xs font-medium ${isDark ? 'text-surface-400' : 'text-surface-500'}`}>
        <Filter className="w-3.5 h-3.5" />
        Filters:
      </div>

      <select value={selectedSegment} onChange={(e) => setSelectedSegment(e.target.value)} className={selectClass}>
        <option value="All">All Segments</option>
        {SEGMENTS.map((s) => <option key={s.id} value={s.name}>{s.name}</option>)}
      </select>

      <select value={selectedContinent} onChange={(e) => setSelectedContinent(e.target.value)} className={selectClass}>
        {CONTINENTS.map((c) => <option key={c} value={c}>{c === 'All' ? 'All Regions' : c}</option>)}
      </select>

      <div className="flex-1" />

      <button onClick={exportCSV} className={btnClass}>
        <Download className="w-3.5 h-3.5" /> CSV
      </button>
      <button onClick={exportPDF} className={btnClass}>
        <FileText className="w-3.5 h-3.5" /> PDF
      </button>
    </div>
  );
}
