'use client';

import { useState, useEffect, useCallback } from 'react';
import { projectsApi } from '@/src/lib/api';

interface Project {
  id: number;
  title: string;
  description: string;
  tech_stack: string[];
  github_link: string | null;
  demo_link: string | null;
  image: string | null;
  category: string;
  featured: boolean;
  created_at: string;
}

interface UseProjectsReturn {
  projects: Project[];
  isLoading: boolean;
  error: string | null;
  total: number;
  totalPages: number;
  refetch: () => void;
}

export function useProjects(options: {
  category?: string;
  featured?: boolean;
  page?: number;
  limit?: number;
} = {}): UseProjectsReturn {
  const [projects, setProjects] = useState<Project[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const fetchProjects = useCallback(async () => {
    try {
      setIsLoading(true);
      setError(null);
      const response = await projectsApi.getAll(options);
      setProjects(response.data.projects);
      setTotal(response.data.total);
      setTotalPages(response.data.totalPages);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to fetch projects');
    } finally {
      setIsLoading(false);
    }
  }, [options.category, options.featured, options.page, options.limit]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  return {
    projects,
    isLoading,
    error,
    total,
    totalPages,
    refetch: fetchProjects,
  };
}

export function useProject(id: number) {
  const [project, setProject] = useState<Project | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const response = await projectsApi.getById(id);
        setProject(response.data.project);
      } catch (err: any) {
        setError(err.response?.data?.error || 'Failed to fetch project');
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id]);

  return { project, isLoading, error };
}

export function useProjectCategories() {
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await projectsApi.getCategories();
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
