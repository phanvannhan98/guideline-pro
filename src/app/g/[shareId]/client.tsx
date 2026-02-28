"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useParams } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StepCard } from "@/components/features/guideline/step-card";
import {
  Clock,
  ListOrdered,
  Loader2,
  Copy,
  Check,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";
import type { Guideline } from "@/types/guideline";

const CATEGORY_COLORS: Record<string, string> = {
  tech: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  ops: "bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400",
  content: "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  onboarding: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  marketing: "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  development: "bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400",
  design: "bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400",
  other: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
};

export default function SharedGuidelineClient() {
  const params = useParams();
  const shareId = params.shareId as string;

  const [guideline, setGuideline] = useState<Guideline | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const stepRefs = useRef<Record<string, HTMLDivElement | null>>({});

  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(`/api/guidelines/share/${shareId}`);
        if (!response.ok) {
          if (response.status === 404) {
            setError("Guideline không tồn tại hoặc không được chia sẻ công khai.");
          }
          throw new Error("Failed to fetch");
        }

        const data = await response.json();
        if (data.guideline) {
          setGuideline(data.guideline);
        } else {
          setError("Guideline không tồn tại hoặc không được chia sẻ công khai.");
        }
      } catch (err) {
        setError("Không thể tải guideline");
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [shareId]);

  const handleCopyLink = useCallback(async () => {
    const url = window.location.href;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center bg-muted/30 dark:bg-gray-950">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !guideline) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 bg-muted/30 dark:bg-gray-950">
          <div className="mx-auto max-w-2xl px-4 py-16 text-center">
            <Card className="border-border dark:border-gray-800">
              <CardContent className="py-12">
                <AlertCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h1 className="text-xl font-bold text-foreground mb-2">
                  Không tìm thấy
                </h1>
                <p className="text-muted-foreground mb-6">
                  {error || "Guideline không tồn tại hoặc đã bị xóa."}
                </p>
                <Button asChild>
                  <Link href="/guidelines">Xem tất cả Guidelines</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 dark:bg-gray-950">
        {/* Hero */}
        <div className="bg-background border-b border-border dark:border-gray-800">
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="flex items-start gap-3 mb-3">
              <Badge className={CATEGORY_COLORS[guideline.category] || CATEGORY_COLORS.other}>
                {guideline.category}
              </Badge>
              <Badge variant="outline" className="gap-1">
                Shared
              </Badge>
            </div>

            <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
              {guideline.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-4">
              {guideline.description}
            </p>

            <div className="flex flex-wrap items-center gap-6 text-muted-foreground mb-6">
              <span className="flex items-center gap-2">
                <Clock className="h-5 w-5" />
                {guideline.estimated_time}
              </span>
              <span className="flex items-center gap-2">
                <ListOrdered className="h-5 w-5" />
                {guideline.steps.length} bước
              </span>
            </div>

            <Button
              variant="outline"
              className="gap-2"
              onClick={handleCopyLink}
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" />
                  Đã copy!
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy link
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Steps */}
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="space-y-6">
            {guideline.steps
              .sort((a, b) => a.order - b.order)
              .map((step, index) => (
                <div
                  key={step.id}
                  ref={(el) => {
                    stepRefs.current[step.id] = el;
                  }}
                >
                  <StepCard
                    step={step}
                    stepNumber={index + 1}
                    status="pending"
                    isCompact={false}
                    onComplete={() => {}}
                  />
                </div>
              ))}
          </div>

          {/* Tags */}
          {guideline.tags.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-2">
              {guideline.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-muted px-3 py-1 text-sm text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
