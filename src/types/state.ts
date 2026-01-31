export type ViewMode = 'grid' | 'list';

export interface UserPreferences {
  viewMode: ViewMode;
  itemsPerPage: number;
}

export interface AppState {
  searchKeyword: string;
  userPreferences: UserPreferences;
}

export interface AppContextValue extends AppState {
  setSearchKeyword: (keyword: string) => void;
  setViewMode: (mode: ViewMode) => void;
  setItemsPerPage: (count: number) => void;
}
