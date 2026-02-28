import { useEffect, useRef, useCallback, useState } from 'react';

// Simple deep equality check for better performance than JSON.stringify
function deepEqual(obj1: unknown, obj2: unknown): boolean {
  if (obj1 === obj2) return true;

  if (obj1 == null || obj2 == null) return obj1 === obj2;

  if (typeof obj1 !== 'object' || typeof obj2 !== 'object') return obj1 === obj2;

  const keys1 = Object.keys(obj1);
  const keys2 = Object.keys(obj2);

  if (keys1.length !== keys2.length) return false;

  for (const key of keys1) {
    if (!keys2.includes(key)) return false;
    if (!deepEqual((obj1 as Record<string, unknown>)[key], (obj2 as Record<string, unknown>)[key])) return false;
  }

  return true;
}

export interface UseAutoSaveOptions {
  delay?: number;
  onSave: () => Promise<void>;
  enabled?: boolean;
}

export interface UseAutoSaveReturn {
  triggerSave: () => void;
  isSaving: boolean;
  lastSaved: Date | null;
}

export function useAutoSave<T>(
  data: T,
  options: UseAutoSaveOptions
): UseAutoSaveReturn {
  const { delay = 2000, onSave, enabled = true } = options;

  const [isSaving, setIsSaving] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout>();
  const previousDataRef = useRef<T>(data);

  const triggerSave = useCallback(async () => {
    if (isSaving || !enabled) return;

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    try {
      setIsSaving(true);
      await onSave();
      setLastSaved(new Date());
      previousDataRef.current = data;
    } catch (error) {
      console.error('Auto-save failed:', error);
    } finally {
      setIsSaving(false);
    }
  }, [data, onSave, enabled, isSaving]);

  useEffect(() => {
    if (!enabled) return;

    // Use optimized deep equality check instead of JSON.stringify
    const dataChanged = !deepEqual(data, previousDataRef.current);

    if (dataChanged && !isSaving) {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }

      timeoutRef.current = setTimeout(() => {
        triggerSave();
      }, delay);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [data, delay, enabled, triggerSave, isSaving]);

  return {
    triggerSave,
    isSaving,
    lastSaved,
  };
}

export function useSaveStatus(
  isSaving: boolean,
  lastSaved: Date | null
): { status: 'saving' | 'saved' | 'unsaved'; message: string } {
  if (isSaving) {
    return { status: 'saving', message: 'Saving...' };
  }

  if (lastSaved) {
    const now = new Date();
    const diffInSeconds = Math.floor((now.getTime() - lastSaved.getTime()) / 1000);

    if (diffInSeconds < 60) {
      return { status: 'saved', message: 'Saved just now' };
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return { status: 'saved', message: `Saved ${minutes}m ago` };
    } else {
      const hours = Math.floor(diffInSeconds / 3600);
      return { status: 'saved', message: `Saved ${hours}h ago` };
    }
  }

  return { status: 'unsaved', message: 'Not saved' };
}
