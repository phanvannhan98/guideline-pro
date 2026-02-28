"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import {
  ArrowLeft,
  Sparkles,
  Loader2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Save,
  Target,
  Clock,
  Layers,
  RefreshCw,
  Lightbulb,
  Container,
  UserPlus,
  Video,
  Rocket,
  Link2,
  type LucideIcon,
} from "lucide-react";
import { CodeBlock } from "@/components/ui/code-block";
import { AICreatorChat } from "@/components/features/guideline/ai-creator-chat";
import type { GuidelineCategory } from "@/types/guideline";

interface GeneratedStep {
  title: string;
  goal: string;
  content: string;
  code: string | null;
  codeLanguage?: string;
  common_mistake: string | null;
  duration_frames?: number;
}

interface GeneratedGuideline {
  title: string;
  description: string;
  category: GuidelineCategory;
  estimated_time: string;
  tags: string[];
  steps: GeneratedStep[];
}

const CATEGORY_LABELS: Record<GuidelineCategory, string> = {
  tech: "Công nghệ",
  ops: "Vận hành",
  content: "Nội dung",
  onboarding: "Onboarding",
  marketing: "Marketing",
  development: "Phát triển",
  design: "Thiết kế",
  other: "Khác",
};

const CATEGORY_COLORS: Record<GuidelineCategory, string> = {
  tech: "bg-blue-100 text-blue-700 border-blue-200",
  ops: "bg-orange-100 text-orange-700 border-orange-200",
  content: "bg-purple-100 text-purple-700 border-purple-200",
  onboarding: "bg-green-100 text-green-700 border-green-200",
  marketing: "bg-pink-100 text-pink-700 border-pink-200",
  development: "bg-indigo-100 text-indigo-700 border-indigo-200",
  design: "bg-rose-100 text-rose-700 border-rose-200",
  other: "bg-gray-100 text-gray-700 border-gray-200",
};

const EXAMPLE_PROMPTS: { text: string; icon: LucideIcon }[] = [
  {
    text: "Hướng dẫn cài đặt Docker trên Ubuntu 22.04",
    icon: Container,
  },
  {
    text: "Quy trình onboard nhân sự Marketing mới",
    icon: UserPlus,
  },
  {
    text: "Cách tạo video TikTok viral cho người mới",
    icon: Video,
  },
  {
    text: "Thiết lập CI/CD với GitHub Actions",
    icon: Rocket,
  },
];

export default function NewGuidelinePage() {
  const router = useRouter();
  const [prompt, setPrompt] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedGuideline, setGeneratedGuideline] =
    useState<GeneratedGuideline | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Set<number>>(new Set());
  const [extractMode, setExtractMode] = useState<"prompt" | "url">("prompt");

  // Detect URL in prompt
  const detectedUrl = useMemo(() => {
    const urlRegex = /(https?:\/\/[^\s]+)/g;
    const matches = prompt.match(urlRegex);
    return matches ? matches[0] : null;
  }, [prompt]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Vui lòng nhập yêu cầu của bạn");
      return;
    }

    setIsGenerating(true);
    setError(null);
    setGeneratedGuideline(null);

    try {
      // If extracting from URL, modify the prompt
      const finalPrompt = extractMode === "url" && detectedUrl
        ? `Tạo guideline từ nội dung URL sau: ${detectedUrl}. Trích xuất các bước hướng dẫn từ bài viết/video này.`
        : prompt.trim();

      const response = await fetch("/api/generate-guideline", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt: finalPrompt }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Lỗi khi tạo guideline");
      }

      setGeneratedGuideline(data.guideline);
      setExpandedSteps(
        new Set(data.guideline.steps.map((_: GeneratedStep, i: number) => i))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi không xác định");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!generatedGuideline) return;

    setIsSaving(true);
    setError(null);

    try {
      const response = await fetch("/api/guidelines", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: generatedGuideline.title,
          description: generatedGuideline.description,
          category: generatedGuideline.category,
          estimated_time: generatedGuideline.estimated_time,
          tags: generatedGuideline.tags,
          steps: generatedGuideline.steps,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save guideline");
      }

      const data = await response.json();
      router.push(`/guidelines/${data.guideline.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Lỗi khi lưu guideline");
      setIsSaving(false);
    }
  };

  const toggleStep = (index: number) => {
    const newExpanded = new Set(expandedSteps);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedSteps(newExpanded);
  };

  const toggleAllSteps = () => {
    if (generatedGuideline) {
      if (expandedSteps.size === generatedGuideline.steps.length) {
        setExpandedSteps(new Set());
      } else {
        setExpandedSteps(
          new Set(generatedGuideline.steps.map((_, i) => i))
        );
      }
    }
  };

  const handleExampleClick = (example: string) => {
    setPrompt(example);
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 dark:from-gray-900 dark:via-gray-900 dark:to-indigo-950/20">
      <Header />

      <main className="flex-1">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Back button */}
          <div className="mb-6">
            <Button variant="ghost" size="sm" asChild className="gap-2 text-gray-600 hover:text-gray-900">
              <Link href="/guidelines">
                <ArrowLeft className="h-4 w-4" />
                Quay lại danh sách
              </Link>
            </Button>
          </div>

          {/* Header */}
          <div className="mb-8 text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-200 dark:shadow-indigo-900/30 mb-4">
              <Sparkles className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">
              Tạo Guideline với AI
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Mô tả yêu cầu của bạn và AI sẽ tự động tạo guideline chi tiết với các bước thực hiện cụ thể,
              code mẫu và cảnh báo lỗi thường gặp.
            </p>
          </div>

          {/* Input Form */}
          <Card className="mb-8 shadow-lg border-0 overflow-hidden">
            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-6 py-4">
              <h2 className="text-white font-semibold flex items-center gap-2">
                <Lightbulb className="h-5 w-5" />
                Bạn muốn tạo hướng dẫn về gì?
              </h2>
            </div>
            <CardContent className="p-6 space-y-5">
              <div>
                <label htmlFor="prompt" className="sr-only">
                  Mô tả yêu cầu của bạn
                </label>
                <Textarea
                  id="prompt"
                  placeholder="Ví dụ: Hướng dẫn cài đặt và cấu hình Nginx làm reverse proxy cho ứng dụng Node.js, bao gồm SSL/TLS với Let's Encrypt…"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  aria-describedby="prompt-hint"
                  className="min-h-[140px] text-base border-gray-200 focus:border-indigo-300 focus:ring-indigo-200 resize-none dark:border-gray-700 dark:bg-gray-800"
                  disabled={isGenerating}
                />
                <p id="prompt-hint" className="mt-2 text-sm text-muted-foreground">
                  Mô tả càng chi tiết, guideline được tạo ra càng chính xác và hữu ích.
                  Bạn cũng có thể paste URL bài viết/video để trích xuất guideline.
                </p>
              </div>

              {/* URL Detected Banner */}
              {detectedUrl && (
                <div className="p-4 bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-xl">
                  <div className="flex items-start gap-3">
                    <Link2 className="h-5 w-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-blue-800 dark:text-blue-300 mb-2">
                        Phát hiện URL trong nội dung
                      </p>
                      <p className="text-xs text-blue-600 dark:text-blue-400 truncate mb-3">
                        {detectedUrl}
                      </p>
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant={extractMode === "url" ? "default" : "outline"}
                          onClick={() => setExtractMode("url")}
                          className="text-xs"
                        >
                          <Link2 className="h-3 w-3 mr-1" />
                          Trích xuất từ URL
                        </Button>
                        <Button
                          size="sm"
                          variant={extractMode === "prompt" ? "default" : "outline"}
                          onClick={() => setExtractMode("prompt")}
                          className="text-xs"
                        >
                          <Sparkles className="h-3 w-3 mr-1" />
                          Dùng như prompt
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Example prompts */}
              <div className="space-y-3">
                <p className="text-sm font-medium text-foreground">Gợi ý nhanh:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EXAMPLE_PROMPTS.map((example, index) => {
                    const IconComponent = example.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => handleExampleClick(example.text)}
                        className="flex items-center gap-3 text-left text-sm px-4 py-3 bg-muted hover:bg-primary-50 dark:hover:bg-primary-900/30 hover:border-primary-200 dark:hover:border-primary-800 border border-border rounded-xl text-foreground transition-all duration-200 cursor-pointer"
                        disabled={isGenerating}
                      >
                        <IconComponent className="h-5 w-5 text-primary-500 shrink-0" aria-hidden="true" />
                        <span>{example.text}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              <Button
                onClick={handleGenerate}
                disabled={isGenerating || !prompt.trim()}
                size="lg"
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-lg shadow-indigo-200 text-base py-6"
              >
                {isGenerating ? (
                  <>
                    <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                    Đang tạo guideline…
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5 mr-2" />
                    Tạo Guideline
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Generated Guideline Preview */}
          {generatedGuideline && (
            <Card className="shadow-lg border-0 overflow-hidden">
              {/* Guideline Header */}
              <div className="bg-card border-b border-border px-6 py-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className={`${CATEGORY_COLORS[generatedGuideline.category]} border`}>
                        {CATEGORY_LABELS[generatedGuideline.category] ||
                          generatedGuideline.category}
                      </Badge>
                      <span className="text-muted-foreground/70">•</span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {generatedGuideline.estimated_time}
                      </span>
                      <span className="text-muted-foreground/70">•</span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Layers className="h-3.5 w-3.5" />
                        {generatedGuideline.steps.length} bước
                      </span>
                    </div>
                    <h2 className="text-xl font-bold text-foreground">
                      {generatedGuideline.title}
                    </h2>
                    <p className="text-muted-foreground">
                      {generatedGuideline.description}
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-4">
                  {generatedGuideline.tags.map((tag, index) => (
                    <Badge key={index} variant="outline" className="text-xs bg-muted">
                      #{tag}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Steps Toggle */}
              <div className="bg-muted/50 px-6 py-3 border-b border-border flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">
                  Các bước thực hiện
                </span>
                <button
                  onClick={toggleAllSteps}
                  className="text-sm text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 font-medium"
                >
                  {expandedSteps.size === generatedGuideline.steps.length
                    ? "Thu gọn tất cả"
                    : "Mở rộng tất cả"}
                </button>
              </div>

              {/* Steps List */}
              <CardContent className="p-0 divide-y divide-border">
                {generatedGuideline.steps.map((step, index) => (
                  <div key={index} className="bg-card">
                    <button
                      onClick={() => toggleStep(index)}
                      className="w-full flex items-center justify-between text-left px-6 py-4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white text-sm font-bold shadow-md">
                          {index + 1}
                        </div>
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {step.title}
                          </h3>
                          <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-0.5">
                            <Target className="h-3.5 w-3.5" />
                            {step.goal}
                          </p>
                        </div>
                      </div>
                      <div className={`p-2 rounded-full transition-colors ${expandedSteps.has(index) ? 'bg-primary-100 dark:bg-primary-900/30' : 'bg-muted'}`}>
                        {expandedSteps.has(index) ? (
                          <ChevronUp className="h-4 w-4 text-primary-600 dark:text-primary-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-muted-foreground" />
                        )}
                      </div>
                    </button>

                    {expandedSteps.has(index) && (
                      <div className="px-6 pb-5 pt-1 ml-[52px] space-y-4">
                        <div className="prose prose-sm dark:prose-invert max-w-none text-muted-foreground leading-relaxed">
                          {step.content}
                        </div>

                        {step.code && (
                          <CodeBlock code={step.code} language={step.codeLanguage} />
                        )}

                        {step.common_mistake && (
                          <div className="flex gap-3 p-4 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200 dark:border-amber-800">
                            <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-500 shrink-0 mt-0.5" />
                            <div>
                              <p className="text-sm font-semibold text-amber-800 dark:text-amber-400 mb-1">
                                Lưu ý quan trọng
                              </p>
                              <p className="text-sm text-amber-700 dark:text-amber-500">
                                {step.common_mistake}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>

              {/* Action Buttons */}
              <div className="border-t border-border bg-muted/50 p-4 flex gap-3">
                <Button
                  onClick={handleSave}
                  disabled={isSaving}
                  size="lg"
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 shadow-lg shadow-green-200"
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                      Đang lưu…
                    </>
                  ) : (
                    <>
                      <Save className="h-5 w-5 mr-2" />
                      Lưu Guideline
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleGenerate}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <RefreshCw className={`h-4 w-4 ${isGenerating ? 'animate-spin' : ''}`} />
                  Tạo lại
                </Button>
              </div>
            </Card>
          )}
        </div>
      </main>

      {/* AI Chat Assistant */}
      <AICreatorChat
        prompt={prompt}
        guideline={generatedGuideline}
        onUpdateStep={(stepIndex, newStep) => {
          if (generatedGuideline) {
            const updatedSteps = [...generatedGuideline.steps];
            updatedSteps[stepIndex] = newStep;
            setGeneratedGuideline({ ...generatedGuideline, steps: updatedSteps });
          }
        }}
        onAddStep={(newStep, insertAfter) => {
          if (generatedGuideline) {
            const updatedSteps = [...generatedGuideline.steps];
            const insertIndex = insertAfter !== undefined ? insertAfter : updatedSteps.length;
            updatedSteps.splice(insertIndex, 0, newStep);
            setGeneratedGuideline({ ...generatedGuideline, steps: updatedSteps });
          }
        }}
        onDeleteStep={(stepIndex) => {
          if (generatedGuideline && generatedGuideline.steps.length > 1) {
            const updatedSteps = generatedGuideline.steps.filter((_, i) => i !== stepIndex);
            setGeneratedGuideline({ ...generatedGuideline, steps: updatedSteps });
          }
        }}
      />

      <Footer />
    </div>
  );
}
