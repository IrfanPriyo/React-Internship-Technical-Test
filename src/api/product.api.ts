import type { Product, ProductsResponse, SearchParams } from '@/types/product';

const BASE_URL = 'https://dummyjson.com';

class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new APIError(
      `API request failed: ${response.statusText}`,
      response.status,
      response.statusText
    );
  }
  return response.json();
}

export const productAPI = {
  /**
   * Fetch all products with pagination
   */
  async getProducts(params: SearchParams = {}): Promise<ProductsResponse> {
    const { limit = 30, skip = 0 } = params;
    const url = `${BASE_URL}/products?limit=${limit}&skip=${skip}`;
    
    const response = await fetch(url);
    return handleResponse<ProductsResponse>(response);
  },

  /**
   * Search products by keyword
   */
  async searchProducts(params: SearchParams): Promise<ProductsResponse> {
    const { query, limit = 30, skip = 0 } = params;
    
    if (!query || query.trim() === '') {
      return this.getProducts({ limit, skip });
    }

    const url = `${BASE_URL}/products/search?q=${encodeURIComponent(query)}&limit=${limit}&skip=${skip}`;
    const response = await fetch(url);
    return handleResponse<ProductsResponse>(response);
  },

  /**
   * Fetch single product by ID
   */
  async getProductById(id: number): Promise<Product> {
    const url = `${BASE_URL}/products/${id}`;
    const response = await fetch(url);
    return handleResponse<Product>(response);
  },
};
