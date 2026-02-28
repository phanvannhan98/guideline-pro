"use client";

import { useState, useEffect, useCallback } from "react";
import { templatesRepository } from "@/lib/db/templates";
import type { Template, TemplateCategory } from "@/types/template";
import type { Platform } from "@/types/guideline";

export function useTemplates() {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await templatesRepository.getAll();
      setTemplates(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load templates"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const search = useCallback(async (query: string) => {
    if (!query.trim()) {
      return templates;
    }
    return templatesRepository.search(query);
  }, [templates]);

  return {
    templates,
    loading,
    error,
    reload: load,
    search,
  };
}

export function useTemplatesByCategory(category: TemplateCategory) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    templatesRepository
      .getByCategory(category)
      .then((data) => {
        setTemplates(data);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load templates"));
      })
      .finally(() => setLoading(false));
  }, [category]);

  return { templates, loading, error };
}

export function useTemplatesByPlatform(platform: Platform) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    templatesRepository
      .getByPlatform(platform)
      .then((data) => {
        setTemplates(data);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load templates"));
      })
      .finally(() => setLoading(false));
  }, [platform]);

  return { templates, loading, error };
}

export function useTemplate(id: string | undefined) {
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setTemplate(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    templatesRepository
      .getById(id)
      .then((data) => {
        setTemplate(data || null);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load template"));
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { template, loading, error };
}

export function useFeaturedTemplates(limit: number = 4) {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    templatesRepository
      .getFeatured(limit)
      .then((data) => {
        setTemplates(data);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load templates"));
      })
      .finally(() => setLoading(false));
  }, [limit]);

  return { templates, loading, error };
}

export function useTemplateCategories() {
  const [categories, setCategories] = useState<{ category: TemplateCategory; count: number }[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    templatesRepository
      .getCategories()
      .then((data) => {
        setCategories(data);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load categories"));
      })
      .finally(() => setLoading(false));
  }, []);

  return { categories, loading, error };
}
