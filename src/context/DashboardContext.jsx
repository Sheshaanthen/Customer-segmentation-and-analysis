/**
 * DashboardContext - Global state for filters, search, and sort configuration.
 */
import { createContext, useContext, useState, useEffect } from 'react';

const DashboardContext = createContext();

export function DashboardProvider({ children }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSegment, setSelectedSegment] = useState('All');
  const [selectedContinent, setSelectedContinent] = useState('All');
  const [sortConfig, setSortConfig] = useState({ key: 'spendingScore', direction: 'desc' });
  const [isLoading, setIsLoading] = useState(true);

  // Simulate initial loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  const value = {
    searchQuery,
    setSearchQuery,
    selectedSegment,
    setSelectedSegment,
    selectedContinent,
    setSelectedContinent,
    sortConfig,
    setSortConfig,
    isLoading,
    setIsLoading,
  };

  return (
    <DashboardContext.Provider value={value}>
      {children}
    </DashboardContext.Provider>
  );
}

export const useDashboard = () => useContext(DashboardContext);
