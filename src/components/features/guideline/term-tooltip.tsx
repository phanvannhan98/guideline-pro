"use client";

import { useState, useCallback } from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Loader2, BookOpen } from "lucide-react";

interface TermTooltipProps {
  term: string;
  context?: string;
  children: React.ReactNode;
}

interface TermDefinition {
  definition: string;
  example?: string;
  related?: string[];
}

export function TermTooltip({ term, context, children }: TermTooltipProps) {
  const [definition, setDefinition] = useState<TermDefinition | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchDefinition = useCallback(async () => {
    if (definition || loading) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/explain-term", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, context }),
      });

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setDefinition(data);
    } catch {
      setError("Không thể tải định nghĩa");
    } finally {
      setLoading(false);
    }
  }, [term, context, definition, loading]);

  return (
    <TooltipProvider delayDuration={300}>
      <Tooltip>
        <TooltipTrigger asChild onMouseEnter={fetchDefinition}>
          <span className="border-b border-dashed border-blue-400 cursor-help text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-colors">
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs p-3 space-y-2">
          {loading && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="h-3 w-3 animate-spin" />
              <span className="text-xs">Đang tải...</span>
            </div>
          )}
          {error && <p className="text-xs text-red-500">{error}</p>}
          {definition && (
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <BookOpen className="h-3 w-3 mt-0.5 text-blue-500 shrink-0" />
                <div>
                  <p className="font-medium text-sm">{term}</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {definition.definition}
                  </p>
                </div>
              </div>
              {definition.example && (
                <p className="text-xs text-muted-foreground italic border-l-2 border-blue-200 pl-2">
                  Ví dụ: {definition.example}
                </p>
              )}
              {definition.related && definition.related.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {definition.related.slice(0, 3).map((r) => (
                    <span
                      key={r}
                      className="text-[10px] bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 rounded"
                    >
                      {r}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
