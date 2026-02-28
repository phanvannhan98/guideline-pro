"use client";

import { useState, useEffect, useCallback } from "react";
import {
  checklistTemplatesRepository,
  checklistInstancesRepository
} from "@/lib/db/checklists";
import type { ChecklistTemplate, ChecklistInstance, ContentType } from "@/types/checklist";
import type { Platform } from "@/types/guideline";

export function useChecklistTemplates() {
  const [templates, setTemplates] = useState<ChecklistTemplate[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await checklistTemplatesRepository.getAll();
      setTemplates(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load checklist templates"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const getByPlatform = useCallback(async (platform: Platform) => {
    return checklistTemplatesRepository.getByPlatform(platform);
  }, []);

  const getByContentType = useCallback(async (contentType: ContentType) => {
    return checklistTemplatesRepository.getByContentType(contentType);
  }, []);

  const seedBuiltIns = useCallback(async () => {
    try {
      await checklistTemplatesRepository.seedBuiltInTemplates();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to seed templates"));
    }
  }, [load]);

  return {
    templates,
    loading,
    error,
    reload: load,
    getByPlatform,
    getByContentType,
    seedBuiltIns,
  };
}

export function useChecklistInstances() {
  const [instances, setInstances] = useState<ChecklistInstance[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await checklistInstancesRepository.getAll();
      setInstances(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load checklist instances"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const createFromTemplate = useCallback(async (templateId: string, customName?: string) => {
    const instance = await checklistInstancesRepository.createFromTemplate(templateId, customName);
    setInstances(prev => [instance, ...prev]);
    return instance;
  }, []);

  const toggleItem = useCallback(async (checklistId: string, itemId: string) => {
    await checklistInstancesRepository.toggleItem(checklistId, itemId);
    await load();
  }, [load]);

  const updateItemNote = useCallback(async (checklistId: string, itemId: string, note: string) => {
    await checklistInstancesRepository.updateItemNote(checklistId, itemId, note);
    await load();
  }, [load]);

  const remove = useCallback(async (id: string) => {
    await checklistInstancesRepository.delete(id);
    setInstances(prev => prev.filter(c => c.id !== id));
  }, []);

  const getStats = useCallback(async () => {
    return checklistInstancesRepository.getStats();
  }, []);

  return {
    instances,
    loading,
    error,
    reload: load,
    createFromTemplate,
    toggleItem,
    updateItemNote,
    remove,
    getStats,
  };
}

export function useChecklistInstance(id: string | undefined) {
  const [instance, setInstance] = useState<ChecklistInstance | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!id) {
      setInstance(null);
      setLoading(false);
      return;
    }

    setLoading(true);
    checklistInstancesRepository
      .getById(id)
      .then(data => {
        setInstance(data || null);
        setError(null);
      })
      .catch(err => {
        setError(err instanceof Error ? err : new Error("Failed to load checklist instance"));
      })
      .finally(() => setLoading(false));
  }, [id]);

  return { instance, loading, error };
}
