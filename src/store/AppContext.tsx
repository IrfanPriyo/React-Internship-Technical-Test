import { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import type { AppContextValue, ViewMode, UserPreferences } from '@/types/state';

const AppContext = createContext<AppContextValue | undefined>(undefined);

interface AppProviderProps {
  children: ReactNode;
}

const DEFAULT_PREFERENCES: UserPreferences = {
  viewMode: 'grid',
  itemsPerPage: 12,
};

export function AppProvider({ children }: AppProviderProps) {
  const [searchKeyword, setSearchKeywordState] = useState<string>('');
  const [userPreferences, setUserPreferences] = useState<UserPreferences>(DEFAULT_PREFERENCES);

  const setSearchKeyword = useCallback((keyword: string) => {
    setSearchKeywordState(keyword);
  }, []);

  const setViewMode = useCallback((mode: ViewMode) => {
    setUserPreferences(prev => ({ ...prev, viewMode: mode }));
  }, []);

  const setItemsPerPage = useCallback((count: number) => {
    setUserPreferences(prev => ({ ...prev, itemsPerPage: count }));
  }, []);

  const value: AppContextValue = {
    searchKeyword,
    userPreferences,
    setSearchKeyword,
    setViewMode,
    setItemsPerPage,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
}
