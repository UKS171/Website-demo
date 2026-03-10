'use client';

import { useState, useEffect, useCallback } from 'react';
import { productsApi } from '@/src/lib/api';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  download_link: string | null;
  image: string | null;
  category: string;
  featured: boolean;
  created_at: string;
}

interface UseProductsReturn {
  products: Product[];
  isLoading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  refetch: () => void;
}

export function useProducts(options: {
  category?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
} = {}): UseProductsReturn {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchProducts = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await productsApi.getAll(options);
      setProducts(response.data.products);
      setTotal(response.data.total);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch products');
    } finally {
      setIsLoading(false);
    }
  }, [options.category, options.featured, options.page, options.limit]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return {
    products,
    isLoading,
    error,
    total,
    totalPages,
    refetch: fetchProducts,
  };
}

export function useProduct(id: number) {
  const [product, setProduct] = useState<Product | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await productsApi.getById(id);
        setProduct(response.data.product);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch product');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  return { product, isLoading, error };
}

export function useProductCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await productsApi.getCategories();
        setCategories(response.data.categories);
      } catch (err) {
        console.error('Failed to fetch categories');
      } finally {
        setIsLoading(false);
      }
    };

    fetchCategories();
  }, []);

  return { categories, isLoading };
}
