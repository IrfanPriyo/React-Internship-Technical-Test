import useSWR from 'swr';
import { productAPI } from '@/api/product.api';
import type { ProductsResponse, SearchParams } from '@/types/product';

interface UseProductsOptions {
  searchQuery?: string;
  limit?: number;
  skip?: number;
}

export function useProducts(options: UseProductsOptions = {}) {
  const { searchQuery, limit = 30, skip = 0 } = options;

  const params: SearchParams = { limit, skip };
  
  const key = searchQuery // Generate uniquekey buat SWR cache
    ? ['products', 'search', searchQuery, limit, skip]
    : ['products', limit, skip];

  const { data, error, isLoading, mutate } = useSWR<ProductsResponse>(
    key,
    () => searchQuery 
      ? productAPI.searchProducts({ ...params, query: searchQuery })
      : productAPI.getProducts(params),
    {
      revalidateOnFocus: false,
      dedupingInterval: 60000,
    }
  );

  return {
    products: data?.products ?? [],
    total: data?.total ?? 0,
    isLoading,
    isError: !!error,
    error,
    mutate,
  };
}
