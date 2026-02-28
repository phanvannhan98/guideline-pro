import { useState, useEffect } from "react";
import type { Guideline, GuidelineProgress } from "@/types/guideline";

export function useGuideline(id: string) {
  const [guideline, setGuideline] = useState<Guideline | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`/api/guidelines/${id}`);
      if (!response.ok) {
        if (response.status === 404) {
          setError("Không tìm thấy guideline");
          setGuideline(null);
          return;
        }
        throw new Error("Failed to fetch");
      }

      const data = await response.json();
      setGuideline(data.guideline);
    } catch (err) {
      console.error("Failed to load guideline:", err);
      setError("Không thể tải guideline");
    } finally {
      setLoading(false);
    }
  };

  // Auto-load when id changes
  useEffect(() => {
    load();
  }, [id]);

  return { guideline, loading, error, reload: load };
}

export function useGuidelineProgress(id: string) {
  const [progress, setProgress] = useState<GuidelineProgress | null>(null);

  const loadProgress = async () => {
    if (!id) return;

    try {
      const response = await fetch(`/api/guidelines/${id}/progress`);
      if (!response.ok) {
        if (response.status === 404) {
          setProgress(null);
          return;
        }
        throw new Error("Failed to fetch");
      }

      const data = await response.json();
      setProgress(data.progress);
    } catch (err) {
      console.error("Failed to load progress:", err);
    }
  };

  const startGuideline = async (firstStepId: string) => {
    const response = await fetch(`/api/guidelines/${id}/progress`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ firstStepId }),
    });

    if (!response.ok) throw new Error("Failed to start");

    const data = await response.json();
    setProgress(data.progress);
    return data.progress;
  };

  const updateStepStatus = async (stepId: string, status: "pending" | "in_progress" | "completed") => {
    const response = await fetch(`/api/guidelines/${id}/progress`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stepId, status }),
    });

    if (!response.ok) throw new Error("Failed to update step");

    const data = await response.json();
    setProgress(data.progress);
    return data.progress;
  };

  const completeStep = async (stepId: string, nextStepId: string | null) => {
    const response = await fetch(`/api/guidelines/${id}/progress`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ stepId, nextStepId, action: "complete" }),
    });

    if (!response.ok) throw new Error("Failed to complete step");

    const data = await response.json();
    setProgress(data.progress);
    return data.progress;
  };

  const resetProgress = async () => {
    await fetch(`/api/guidelines/${id}/progress`, {
      method: "DELETE",
    });
    setProgress(null);
  };

  return {
    progress,
    loadProgress,
    startGuideline,
    updateStepStatus,
    completeStep,
    resetProgress,
  };
}

// Server actions for guideline operations
export async function toggleFavorite(id: string): Promise<Guideline> {
  const response = await fetch(`/api/guidelines/${id}/favorite`, {
    method: "POST",
  });

  if (!response.ok) throw new Error("Failed to toggle favorite");

  const data = await response.json();
  return data.guideline;
}

export async function forkGuideline(id: string): Promise<Guideline> {
  const response = await fetch(`/api/guidelines/${id}/fork`, {
    method: "POST",
  });

  if (!response.ok) throw new Error("Failed to fork guideline");

  const data = await response.json();
  return data.guideline;
}

export async function deleteGuideline(id: string): Promise<void> {
  const response = await fetch(`/api/guidelines/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) throw new Error("Failed to delete guideline");
}
