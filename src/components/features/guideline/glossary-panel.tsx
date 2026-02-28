"use client";

import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  BookOpen,
  Loader2,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  X,
} from "lucide-react";

interface Term {
  term: string;
  definition: string;
}

interface GlossaryPanelProps {
  content: string;
}

export function GlossaryPanel({ content }: GlossaryPanelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [terms, setTerms] = useState<Term[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedTerms, setExpandedTerms] = useState<Set<string>>(new Set());
  const [hasLoaded, setHasLoaded] = useState(false);

  const detectTerms = useCallback(async () => {
    if (!content) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch("/api/detect-terms", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });

      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setTerms(data.terms || []);
      setHasLoaded(true);
    } catch {
      setError("Không thể phát hiện thuật ngữ");
    } finally {
      setLoading(false);
    }
  }, [content]);

  useEffect(() => {
    if (isOpen && !hasLoaded && !loading) {
      detectTerms();
    }
  }, [isOpen, hasLoaded, loading, detectTerms]);

  const toggleTerm = (term: string) => {
    setExpandedTerms((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(term)) {
        newSet.delete(term);
      } else {
        newSet.add(term);
      }
      return newSet;
    });
  };

  if (!isOpen) {
    return (
      <Button
        variant="outline"
        size="sm"
        onClick={() => setIsOpen(true)}
        className="gap-2"
      >
        <BookOpen className="h-4 w-4" />
        Thuật ngữ
      </Button>
    );
  }

  return (
    <Card className="border-blue-200 dark:border-blue-900">
      <CardHeader className="py-3 px-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-blue-500" />
            Thuật ngữ trong guideline
          </CardTitle>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={detectTerms}
              disabled={loading}
              className="h-7 w-7 p-0"
            >
              <RefreshCw className={`h-3 w-3 ${loading ? "animate-spin" : ""}`} />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="h-7 w-7 p-0"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent className="py-2 px-4">
        {loading && (
          <div className="flex items-center justify-center py-4 text-muted-foreground">
            <Loader2 className="h-4 w-4 animate-spin mr-2" />
            <span className="text-sm">Đang phân tích...</span>
          </div>
        )}

        {error && (
          <p className="text-sm text-red-500 py-2">{error}</p>
        )}

        {!loading && terms.length === 0 && !error && (
          <p className="text-sm text-muted-foreground py-2">
            Không tìm thấy thuật ngữ kỹ thuật đặc biệt.
          </p>
        )}

        {terms.length > 0 && (
          <div className="space-y-1 max-h-64 overflow-y-auto">
            {terms.map((item) => (
              <div
                key={item.term}
                className="border-b border-gray-100 dark:border-gray-800 last:border-0"
              >
                <button
                  onClick={() => toggleTerm(item.term)}
                  className="w-full flex items-center justify-between py-2 text-left hover:bg-gray-50 dark:hover:bg-gray-900 transition-colors rounded px-2 -mx-2"
                >
                  <span className="font-medium text-sm text-blue-600 dark:text-blue-400">
                    {item.term}
                  </span>
                  {expandedTerms.has(item.term) ? (
                    <ChevronUp className="h-3 w-3 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-3 w-3 text-muted-foreground" />
                  )}
                </button>
                {expandedTerms.has(item.term) && (
                  <p className="text-xs text-muted-foreground pb-2 px-2">
                    {item.definition}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
