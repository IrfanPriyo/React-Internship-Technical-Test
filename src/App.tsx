import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SWRConfig } from 'swr';
import { AppProvider } from '@/store/AppContext';
import { ErrorBoundary } from '@/components/common';
import { ProductListPage } from '@/pages/ProductListPage';
import { ProductDetailPage } from '@/pages/ProductDetailPage';
import './App.css';

function App() {
  return (
    <ErrorBoundary>
      <SWRConfig
        value={{
          shouldRetryOnError: true,
          errorRetryCount: 3,
          errorRetryInterval: 1000,
          dedupingInterval: 2000,
        }}
      >
        <AppProvider>
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<ProductListPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </SWRConfig>
    </ErrorBoundary>
  );
}

export default App;
