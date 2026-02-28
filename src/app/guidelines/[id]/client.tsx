"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import dynamic from "next/dynamic";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { StepCard } from "@/components/features/guideline/step-card";
import { Timeline } from "@/components/features/guideline/timeline";
import {
  ArrowLeft,
  Play,
  Clock,
  RotateCcw,
  Loader2,
  Pencil,
  Printer,
  Layout,
  MoreVertical,
  Heart,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import Link from "next/link";
import { exportAndPrint } from "@/lib/utils/export";
import { AIChat } from "@/components/features/guideline/ai-chat";
import { GlossaryPanel } from "@/components/features/guideline/glossary-panel";
import { useGuideline, useGuidelineProgress, toggleFavorite } from "@/hooks/use-guideline";
import type { Guideline } from "@/types/guideline";

// Dynamically import VideoPlayer to avoid SSR issues with Remotion
const VideoPlayer = dynamic(
  () => import("@/components/video/video-player").then((mod) => mod.VideoPlayer),
  { ssr: false, loading: () => <div className="aspect-video bg-gray-900 rounded-lg animate-pulse" /> }
);

const CATEGORY_COLORS: Record<string, string> = {
  tech: "bg-blue-100 text-blue-700",
  ops: "bg-orange-100 text-orange-700",
  content: "bg-purple-100 text-purple-700",
  onboarding: "bg-green-100 text-green-700",
  marketing: "bg-pink-100 text-pink-700",
  development: "bg-indigo-100 text-indigo-700",
  design: "bg-cyan-100 text-cyan-700",
  other: "bg-gray-100 text-gray-700",
};

export default function GuidelineDetailClient() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const { guideline: guidelineFromHook, loading, error } = useGuideline(id);
  const [guideline, setGuideline] = useState<Guideline | null>(null);
  const {
    progress,
    loadProgress,
    startGuideline,
    completeStep,
  } = useGuidelineProgress(id);

  // Sync guideline from hook to local state
  useEffect(() => {
    if (guidelineFromHook) {
      setGuideline(guidelineFromHook);
    }
  }, [guidelineFromHook]);

  const [showVideo, setShowVideo] = useState(false);
  const [viewMode, setViewMode] = useState<"full" | "compact">("full");

  const stepRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Load progress when guideline loads
  useEffect(() => {
    if (guideline) {
      loadProgress();
    }
  }, [guideline, loadProgress]);

  // Start guideline
  const handleStart = async () => {
    if (!guideline || guideline.steps.length === 0) return;

    const firstStep = guideline.steps.sort((a, b) => a.order - b.order)[0];
    await startGuideline(firstStep.id);
  };

  // Handle step click
  const handleStepClick = useCallback((stepId: string) => {
    const el = stepRefs.current[stepId];
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }, []);

  // Handle step complete
  const handleStepAction = async (stepId: string) => {
    if (!guideline) return;

    const steps = guideline.steps.sort((a, b) => a.order - b.order);
    const currentIndex = steps.findIndex((s) => s.id === stepId);
    const nextStep = steps[currentIndex + 1];

    await completeStep(stepId, nextStep?.id || null);
    await loadProgress();
  };

  // Print guideline
  const handlePrint = () => {
    if (!guideline) return;
    exportAndPrint(guideline);
  };

  // Toggle favorite
  const handleToggleFavorite = async () => {
    if (!guideline) return;

    try {
      const updated = await toggleFavorite(guideline.id);
      setGuideline(updated);
    } catch (error) {
      console.error("Failed to toggle favorite:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
      </div>
    );
  }

  if (error || !guideline) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <Card className="mx-4 max-w-md p-8 text-center">
            <p className="text-red-500 mb-4">{error || "Không tìm thấy guideline"}</p>
            <Button variant="outline" asChild>
              <Link href="/guidelines">Quay lại</Link>
            </Button>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const sortedSteps = guideline.steps.sort((a, b) => a.order - b.order);
  const stepsProgress = progress?.stepsProgress || {};

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 dark:bg-gray-950">
        {/* Header */}
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/guidelines" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Quay lại</span>
              </Link>
            </Button>
            <div className="flex gap-1 sm:gap-2">
              {/* Favorite - always visible */}
              <Button
                variant={guideline.metadata.isFavorite ? "secondary" : "outline"}
                size="sm"
                onClick={handleToggleFavorite}
                className="px-2 sm:px-3"
              >
                <Heart className={`h-4 w-4 ${guideline.metadata.isFavorite ? "fill-current" : ""}`} />
                <span className="hidden sm:inline ml-1">{guideline.metadata.isFavorite ? "Đã thích" : "Thích"}</span>
              </Button>

              {/* Start button - always visible */}
              <Button
                variant={progress ? "secondary" : "default"}
                size="sm"
                onClick={
                  progress
                    ? () => router.push("/guidelines")
                    : handleStart
                }
                className="px-2 sm:px-3"
              >
                {progress ? (
                  <>
                    <RotateCcw className="h-4 w-4" />
                    <span className="hidden sm:inline ml-1">Làm lại</span>
                  </>
                ) : (
                  <>
                    <Play className="h-4 w-4" />
                    <span className="hidden sm:inline ml-1">Bắt đầu</span>
                  </>
                )}
              </Button>

              {/* Desktop-only buttons */}
              <div className="hidden md:flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push(`/guidelines/${id}/edit`)}
                  className="gap-2"
                >
                  <Pencil className="h-4 w-4" />
                  Chỉnh sửa
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handlePrint}
                  className="gap-2"
                >
                  <Printer className="h-4 w-4" />
                  In PDF
                </Button>
                {guideline.metadata.hasVideo && (
                  <Button
                    onClick={() => setShowVideo(!showVideo)}
                    variant={showVideo ? "outline" : "default"}
                    className="gap-2"
                  >
                    <Play className="h-4 w-4" />
                    {showVideo ? "Ẩn video" : "Xem video"}
                  </Button>
                )}
                <Button
                  onClick={() => setViewMode(viewMode === "full" ? "compact" : "full")}
                  variant={viewMode === "compact" ? "outline" : "secondary"}
                  size="sm"
                  className="gap-2"
                >
                  <Layout className="h-4 w-4" />
                  {viewMode === "full" ? "Đơn giản" : "Đầy đủ"}
                </Button>
              </div>

              {/* Mobile-only more button */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm" className="md:hidden px-2">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => router.push(`/guidelines/${id}/edit`)}>
                    <Pencil className="h-4 w-4 mr-2" />
                    Chỉnh sửa
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={handlePrint}>
                    <Printer className="h-4 w-4 mr-2" />
                    In PDF
                  </DropdownMenuItem>
                  {guideline.metadata.hasVideo && (
                    <DropdownMenuItem onClick={() => setShowVideo(!showVideo)}>
                      <Play className="h-4 w-4 mr-2" />
                      {showVideo ? "Ẩn video" : "Xem video"}
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem onClick={() => setViewMode(viewMode === "full" ? "compact" : "full")}>
                    <Layout className="h-4 w-4 mr-2" />
                    {viewMode === "full" ? "Đơn giản" : "Đầy đủ"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Title Card */}
          <Card className="mb-6 border-border dark:border-gray-800">
            <CardContent className="p-6">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className={CATEGORY_COLORS[guideline.category] || CATEGORY_COLORS.other}>
                      {guideline.category}
                    </Badge>
                    {guideline.metadata.isPublic && (
                      <Badge variant="outline" className="text-green-600 border-green-200 dark:border-green-800">
                        Public
                      </Badge>
                    )}
                    {guideline.metadata.forkedFrom && (
                      <Badge variant="outline" className="text-muted-foreground">
                        Forked
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl font-bold text-foreground mb-2">
                    {guideline.title}
                  </h1>
                  <p className="text-muted-foreground mb-4">{guideline.description}</p>
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      {guideline.estimated_time}
                    </span>
                    <span>•</span>
                    <span>{sortedSteps.length} bước</span>
                    {guideline.metadata.viewCount > 0 && (
                      <>
                        <span>•</span>
                        <span>{guideline.metadata.viewCount} lượt xem</span>
                      </>
                    )}
                  </div>
                  {guideline.tags.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {guideline.tags.map((tag) => (
                        <Badge
                          key={tag}
                          variant="secondary"
                          className="text-xs"
                        >
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
          </div>

          {/* Video Section */}
          {showVideo && guideline.metadata.hasVideo && (
            <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
              <VideoPlayer guideline={guideline} className="shadow-lg" />
            </div>
          )}

          {/* Progress bar */}
          {progress && (
            <Card className="mb-6 border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950/30">
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
                    Tiến độ: {Object.values(stepsProgress).filter((s) => s === "completed").length} /{" "}
                    {sortedSteps.length} bước
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => router.push("/guidelines")}
                    className="h-7 text-xs px-2"
                  >
                    Làm lại
                  </Button>
                </div>
                <div className="w-full bg-primary-200 dark:bg-primary-900 rounded-full h-2">
                  <div
                    className="bg-primary-600 dark:bg-primary-400 h-2 rounded-full transition-all duration-300"
                    style={{
                      width: `${(Object.values(stepsProgress).filter((s) => s === "completed").length / sortedSteps.length) * 100}%`,
                    }}
                  />
                </div>
              </CardContent>
            </Card>
          )}

          {/* Main Content */}
          <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
            <div className={`grid gap-8 ${viewMode === "full" ? "grid-cols-1 lg:grid-cols-4" : "grid-cols-1"}`}>
              {/* Timeline Sidebar - only show in full mode */}
              {viewMode === "full" && (
                <div className="lg:col-span-1">
                  <div className="sticky top-8">
                    <Timeline
                      steps={sortedSteps}
                      stepsProgress={stepsProgress}
                      currentStepId={progress?.currentStepId || null}
                      onStepClick={handleStepClick}
                    />
                    <GlossaryPanel
                      content={sortedSteps.map(s => `${s.title}\n${s.goal}\n${s.content}`).join("\n\n")}
                    />
                  </div>
                </div>
              )}

              {/* Steps List */}
              <div className={`${viewMode === "full" ? "lg:col-span-3" : "col-span-1"} space-y-6`}>
                {sortedSteps.map((step, index) => (
                  <div
                    key={step.id}
                    ref={(el) => {
                      stepRefs.current[step.id] = el;
                    }}
                  >
                    <StepCard
                      step={step}
                      stepNumber={index + 1}
                      status={stepsProgress[step.id] || "pending"}
                      onComplete={() => handleStepAction(step.id)}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>

        {/* AI Chat */}
        <AIChat guideline={guideline} />
      </main>

      <Footer />
    </div>
  );
}
