import type { ViewMode } from '@/types/state';
import styles from './ViewModeToggle.module.css';

interface ViewModeToggleProps {
  mode: ViewMode;
  onModeChange: (mode: ViewMode) => void;
}

export function ViewModeToggle({ mode, onModeChange }: ViewModeToggleProps) {
  return (
    <div className={styles.container}>
      <button
        className={`${styles.button} ${mode === 'grid' ? styles.active : ''}`}
        onClick={() => onModeChange('grid')}
        aria-label="Grid view"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="2" width="6" height="6" stroke="currentColor" strokeWidth="2"/>
          <rect x="12" y="2" width="6" height="6" stroke="currentColor" strokeWidth="2"/>
          <rect x="2" y="12" width="6" height="6" stroke="currentColor" strokeWidth="2"/>
          <rect x="12" y="12" width="6" height="6" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </button>
      <button
        className={`${styles.button} ${mode === 'list' ? styles.active : ''}`}
        onClick={() => onModeChange('list')}
        aria-label="List view"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <rect x="2" y="3" width="16" height="3" stroke="currentColor" strokeWidth="2"/>
          <rect x="2" y="9" width="16" height="3" stroke="currentColor" strokeWidth="2"/>
          <rect x="2" y="15" width="16" height="3" stroke="currentColor" strokeWidth="2"/>
        </svg>
      </button>
    </div>
  );
}
