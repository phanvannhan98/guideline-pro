"use client";

import { useState, useEffect, useCallback } from "react";
import { brandVoicesRepository, type CreateBrandVoiceInput } from "@/lib/db/brand-voices";
import type { BrandVoice } from "@/lib/db/index";

export function useBrandVoices() {
  const [brandVoices, setBrandVoices] = useState<BrandVoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await brandVoicesRepository.getAll();
      setBrandVoices(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load brand voices"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const create = useCallback(async (input: CreateBrandVoiceInput) => {
    const brandVoice = await brandVoicesRepository.create(input);
    setBrandVoices((prev) => [brandVoice, ...prev]);
    return brandVoice;
  }, []);

  const update = useCallback(
    async (id: string, updates: Partial<Omit<BrandVoice, "id" | "createdAt">>) => {
      const updated = await brandVoicesRepository.update(id, updates);
      if (updated) {
        setBrandVoices((prev) =>
          prev.map((bv) => (bv.id === id ? updated : bv))
        );
      }
      return updated;
    },
    []
  );

  const remove = useCallback(async (id: string) => {
    await brandVoicesRepository.delete(id);
    setBrandVoices((prev) => prev.filter((bv) => bv.id !== id));
  }, []);

  return {
    brandVoices,
    loading,
    error,
    reload: load,
    create,
    update,
    remove,
  };
}

export function useBrandVoice(id: string | undefined) {
  const [brandVoice, setBrandVoice] = useState<BrandVoice | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setBrandVoice(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    brandVoicesRepository
      .getById(id)
      .then((data) => {
        setBrandVoice(data || null);
        setError(null);
      })
      .catch((err) => {
        setError(err instanceof Error ? err : new Error("Failed to load brand voice"));
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { brandVoice, loading, error };
}
