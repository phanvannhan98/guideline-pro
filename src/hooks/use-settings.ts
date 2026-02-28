"use client";

import { useState, useEffect, useCallback } from "react";
import { settingsRepository } from "@/lib/db/settings";
import type { UserSettings } from "@/lib/db/index";

export function useSettings() {
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const data = await settingsRepository.get();
      setSettings(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error("Failed to load settings"));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const setTheme = useCallback(async (theme: "light" | "dark" | "system") => {
    await settingsRepository.setTheme(theme);
    setSettings((prev) => (prev ? { ...prev, theme } : null));
  }, []);

  const setDefaultPlatform = useCallback(async (platform: string) => {
    await settingsRepository.setDefaultPlatform(platform);
    setSettings((prev) => (prev ? { ...prev, defaultPlatform: platform } : null));
  }, []);

  const addRecentTemplate = useCallback(async (templateId: string) => {
    await settingsRepository.addRecentTemplate(templateId);
    const updated = await settingsRepository.get();
    setSettings(updated);
  }, []);

  const toggleFavoriteTemplate = useCallback(async (templateId: string) => {
    const isFavorite = await settingsRepository.toggleFavoriteTemplate(templateId);
    const updated = await settingsRepository.get();
    setSettings(updated);
    return isFavorite;
  }, []);

  return {
    settings,
    loading,
    error,
    reload: load,
    setTheme,
    setDefaultPlatform,
    addRecentTemplate,
    toggleFavoriteTemplate,
  };
}
