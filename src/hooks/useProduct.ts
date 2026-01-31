import useSWR from 'swr';
import { productAPI } from '@/api/product.api';
import type { Product } from '@/types/product';

export function useProduct(id: number | undefined) {
  const { data, error, isLoading } = useSWR<Product>(
    id ? ['product', id] : null,
    () => productAPI.getProductById(id!),
    {
      revalidateOnFocus: false,
    }
  );

  return {
    product: data,
    isLoading,
    isError: !!error,
    error,
  };
}
