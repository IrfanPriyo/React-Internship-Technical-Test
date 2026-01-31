import { useState, useMemo } from 'react';
import { useAppContext } from '@/store/AppContext';
import { useProducts, useDebounce } from '@/hooks';
import { 
  SearchBar, 
  Loading, 
  ErrorMessage, 
  Pagination, 
  ViewModeToggle 
} from '@/components/common';
import { ProductGrid, ProductList } from '@/components/product';
import { calculateTotalPages } from '@/utils/helpers';
import styles from './ProductListPage.module.css';

export function ProductListPage() {
  const { 
    searchKeyword, 
    setSearchKeyword, 
    userPreferences,
    setViewMode 
  } = useAppContext();

  const [currentPage, setCurrentPage] = useState(1);
  
  // Debounce search to reduce API calls
  const debouncedSearch = useDebounce(searchKeyword, 500);

  // Calculate pagination
  const skip = (currentPage - 1) * userPreferences.itemsPerPage;
  
  // Fetch products with SWR
  const { products, total, isLoading, isError, error, mutate } = useProducts({
    searchQuery: debouncedSearch,
    limit: userPreferences.itemsPerPage,
    skip,
  });

  // Calculate total pages
  const totalPages = useMemo(
    () => calculateTotalPages(total, userPreferences.itemsPerPage),
    [total, userPreferences.itemsPerPage]
  );

  // Reset to page 1 when search changes
  useMemo(() => {
    setCurrentPage(1);
  }, [debouncedSearch]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRetry = () => {
    mutate();
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <div>
            <h1 className={styles.title}>Product Dashboard</h1>
            <p className={styles.subtitle}>
              {total} {total === 1 ? 'product' : 'products'} available
            </p>
          </div>
        </div>
      </header>

      <div className={styles.controls}>
        <SearchBar
          value={searchKeyword}
          onChange={setSearchKeyword}
          placeholder="Search products..."
        />
        <ViewModeToggle
          mode={userPreferences.viewMode}
          onModeChange={setViewMode}
        />
      </div>

      <main className={styles.main}>
        {isLoading ? (
          <Loading message="Loading products..." />
        ) : isError ? (
          <ErrorMessage 
            message={error?.message || 'Failed to load products'} 
            onRetry={handleRetry}
          />
        ) : userPreferences.viewMode === 'grid' ? (
          <ProductGrid products={products} />
        ) : (
          <ProductList products={products} />
        )}
      </main>

      {!isLoading && !isError && products.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
