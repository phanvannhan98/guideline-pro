"use client";

import { useState, useEffect, useCallback } from "react";
import { guidelinesRepository } from "@/lib/db/guidelines";
import type {
  Guideline,
  CreateGuidelineInput,
  UpdateGuidelineInput,
  GuidelineCategory,
} from "@/types/guideline";

export function useGuidelines() {
  const [guidelines, setGuidelines] = useState<Guideline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await guidelinesRepository.getAll();
      setGuidelines(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load guidelines"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(async (input: CreateGuidelineInput) => {
    const guideline = await guidelinesRepository.create(input);
    setGuidelines((prev) => [guideline, ...prev]);
    return guideline;
  }, []);

  const update = useCallback(
    async (id: string, updates: UpdateGuidelineInput) => {
      const updated = await guidelinesRepository.update(id, updates);
      if (updated) {
        setGuidelines((prev) =>
          prev.map((g) => (g.id === id ? updated : g))
        );
      }
      return updated;
    },
    []
  );

  const remove = useCallback(async (id: string) => {
    await guidelinesRepository.delete(id);
    setGuidelines((prev) => prev.filter((g) => g.id !== id));
  }, []);

  const toggleFavorite = useCallback(async (id: string) => {
    const updated = await guidelinesRepository.toggleFavorite(id);
    if (updated) {
      setGuidelines((prev) =>
        prev.map((g) => (g.id === id ? updated : g))
      );
    }
    return updated;
  }, []);

  return {
    guidelines,
    loading,
    error,
    reload: load,
    create,
    update,
    remove,
    toggleFavorite,
  };
}

export function useGuidelinesByCategory(category: GuidelineCategory) {
  const [guidelines, setGuidelines] = useState<Guideline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    setLoading(true);
    guidelinesRepository
      .getByCategory(category)
      .then((data: Guideline[]) => {
        setGuidelines(data);
        setError(null);
      })
      .catch((err: Error) => {
        setError(err instanceof Error ? err : new Error("Failed to load guidelines"));
      })
      .finally(() => setLoading(false));
  }, [category]);

  return { guidelines, loading, error };
}

export function useGuideline(id: string | undefined) {
  const [guideline, setGuideline] = useState<Guideline | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setGuideline(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    guidelinesRepository
      .getById(id)
      .then((data) => {
        setGuideline(data || null);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load guideline"));
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { guideline, loading, error };
}
