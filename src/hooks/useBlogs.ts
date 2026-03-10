'use client';

import { useState, useEffect, useCallback } from 'react';
import { blogsApi } from '@/src/lib/api';

interface Blog {
  id: number;
  title: string;
  slug: string;
  description: string;
  content: string;
  image: string | null;
  category: string;
  author_name: string | null;
  created_at: string;
}

interface UseBlogsReturn {
  blogs: Blog[];
  isLoading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  refetch: () => void;
}

export function useBlogs(options: {
  category?: string;
  search?: string;
  page?: number;
  limit?: number;
} = {}): UseBlogsReturn {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchBlogs = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await blogsApi.getAll(options);
      setBlogs(response.data.blogs);
      setTotal(response.data.total);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch blogs');
    } finally {
      setIsLoading(false);
    }
  }, [options.category, options.search, options.page, options.limit]);

  useEffect(() => {
    fetchBlogs();
  }, [fetchBlogs]);

  return {
    blogs,
    isLoading,
    error,
    total,
    totalPages,
    refetch: fetchBlogs,
  };
}

export function useBlog(slug: string) {
  const [blog, setBlog] = useState<Blog | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await blogsApi.getBySlug(slug);
        setBlog(response.data.blog);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch blog');
      } finally {
        setIsLoading(false);
      }
    };

    if (slug) {
      fetchBlog();
    }
  }, [slug]);

  return { blog, isLoading, error };
}

export function useBlogCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await blogsApi.getCategories();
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
