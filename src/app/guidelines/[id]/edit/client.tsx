"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  GripVertical,
  ChevronDown,
  ChevronUp,
  Loader2,
  Eye,
  Edit3,
  AlertCircle,
  Cloud,
  CloudOff,
  RotateCcw,
  X,
  Paperclip,
  FileText,
  Sparkles,
  Wand2,
} from "lucide-react";
import { draftsRepository } from "@/lib/db/drafts";
import type { Guideline, GuidelineStep, GuidelineCategory } from "@/types/guideline";

const AUTO_SAVE_DELAY = 2000; // 2 seconds

const CATEGORIES: { value: GuidelineCategory; label: string }[] = [
  { value: "tech", label: "Tech" },
  { value: "ops", label: "Ops" },
  { value: "content", label: "Content" },
  { value: "onboarding", label: "Onboarding" },
  { value: "marketing", label: "Marketing" },
  { value: "development", label: "Development" },
  { value: "design", label: "Design" },
  { value: "other", label: "Khác" },
];

interface StepEditorProps {
  step: GuidelineStep;
  index: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
  onChange: (step: GuidelineStep) => void;
  onDelete: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  isFirst: boolean;
  isLast: boolean;
  onImprove: () => void;
  isImproving: boolean;
  pendingImprovement?: {
    improved: Partial<GuidelineStep>;
  } | null;
  onApplyImprovement?: () => void;
  onCancelImprovement?: () => void;
  dragHandleProps?: {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    attributes: any;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    listeners: any;
  };
}

// Sortable wrapper component
function SortableStepEditor(props: StepEditorProps & { id: string }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: props.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 1000 : 'auto',
  };

  return (
    <div ref={setNodeRef} style={style as React.CSSProperties}>
      <StepEditor
        {...props}
        dragHandleProps={{ attributes, listeners }}
      />
    </div>
  );
}

function StepEditor({
  step,
  index,
  isExpanded,
  onToggleExpand,
  onChange,
  onDelete,
  onMoveUp,
  onMoveDown,
  isFirst,
  isLast,
  onImprove,
  isImproving,
  pendingImprovement,
  onApplyImprovement,
  onCancelImprovement,
  dragHandleProps,
}: StepEditorProps) {
  return (
    <Card className="border-border dark:border-gray-800">
      <div
        className="flex items-center gap-3 p-4 cursor-pointer hover:bg-muted/50 transition-colors"
        onClick={onToggleExpand}
      >
        <div
          className="flex items-center gap-2 text-muted-foreground cursor-grab active:cursor-grabbing"
          {...dragHandleProps?.attributes}
          {...dragHandleProps?.listeners}
          onClick={(e) => e.stopPropagation()}
        >
          <GripVertical className="h-4 w-4" />
          <span className="font-medium text-sm w-6">{index + 1}</span>
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-foreground truncate">
            {step.title || "Untitled step"}
          </p>
        </div>
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onMoveUp();
            }}
            disabled={isFirst}
          >
            <ChevronUp className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onMoveDown();
            }}
            disabled={isLast}
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/30"
            onClick={(e) => {
              e.stopPropagation();
              onDelete();
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-purple-500 hover:text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-950/30"
            onClick={(e) => {
              e.stopPropagation();
              onImprove();
            }}
            disabled={isImproving}
            title="Cải thiện step với AI"
          >
            {isImproving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Wand2 className="h-4 w-4" />
            )}
          </Button>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      </div>

      {isExpanded && (
        <CardContent className="pt-0 pb-4 px-4 space-y-4 border-t border-border dark:border-gray-800">
          {/* AI Improvement Preview */}
          {pendingImprovement && (
            <div className="p-4 bg-purple-50 dark:bg-purple-950/30 border border-purple-200 dark:border-purple-800 rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-purple-700 dark:text-purple-300 flex items-center gap-2">
                  <Wand2 className="h-4 w-4" />
                  Xem trước cải thiện từ AI
                </span>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={onCancelImprovement}
                    className="h-7 text-xs"
                  >
                    Hủy
                  </Button>
                  <Button
                    size="sm"
                    onClick={onApplyImprovement}
                    className="h-7 text-xs bg-purple-600 hover:bg-purple-700"
                  >
                    Áp dụng
                  </Button>
                </div>
              </div>
              <div className="grid gap-3 text-sm">
                {pendingImprovement.improved.title !== step.title && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Tiêu đề mới:</p>
                    <p className="text-purple-700 dark:text-purple-300">{pendingImprovement.improved.title}</p>
                  </div>
                )}
                {pendingImprovement.improved.goal !== step.goal && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Mục tiêu mới:</p>
                    <p className="text-purple-700 dark:text-purple-300">{pendingImprovement.improved.goal}</p>
                  </div>
                )}
                {pendingImprovement.improved.content !== step.content && (
                  <div>
                    <p className="text-xs text-muted-foreground mb-1">Nội dung mới:</p>
                    <p className="text-purple-700 dark:text-purple-300 whitespace-pre-wrap">{pendingImprovement.improved.content}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Tiêu đề step
            </label>
            <input
              type="text"
              value={step.title}
              onChange={(e) => onChange({ ...step, title: e.target.value })}
              placeholder="VD: Cài đặt dependencies"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Mục tiêu
            </label>
            <input
              type="text"
              value={step.goal}
              onChange={(e) => onChange({ ...step, goal: e.target.value })}
              placeholder="Mục tiêu của bước này là gì?"
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Nội dung chi tiết
            </label>
            <textarea
              value={step.content}
              onChange={(e) => onChange({ ...step, content: e.target.value })}
              placeholder="Mô tả chi tiết cách thực hiện bước này..."
              rows={4}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Code snippet (tùy chọn)
            </label>
            <textarea
              value={step.code || ""}
              onChange={(e) =>
                onChange({ ...step, code: e.target.value || null })
              }
              placeholder="npm install package-name"
              rows={3}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm font-mono text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Lỗi thường gặp (tùy chọn)
            </label>
            <textarea
              value={step.common_mistake || ""}
              onChange={(e) =>
                onChange({ ...step, common_mistake: e.target.value || null })
              }
              placeholder="Cảnh báo về lỗi người dùng hay mắc phải..."
              rows={2}
              className="w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
            />
          </div>

          {/* Media URL */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Hình ảnh/Video minh họa (tùy chọn)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={step.media?.url || ""}
                onChange={(e) =>
                  onChange({
                    ...step,
                    media: e.target.value
                      ? { type: "image", url: e.target.value }
                      : undefined,
                  })
                }
                placeholder="Paste URL hình ảnh hoặc video..."
                className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
              />
              {step.media?.url && (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onChange({ ...step, media: undefined })}
                  className="shrink-0"
                >
                  <X className="h-4 w-4" />
                </Button>
              )}
            </div>
            {step.media?.url && (
              <div className="mt-2 relative">
                {step.media.url.includes("youtube") || step.media.url.includes("youtu.be") ? (
                  <div className="aspect-video bg-muted rounded-lg flex items-center justify-center text-muted-foreground text-sm">
                    YouTube video sẽ hiển thị khi xem
                  </div>
                ) : (
                  <img
                    src={step.media.url}
                    alt="Preview"
                    className="max-h-40 rounded-lg object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).style.display = "none";
                    }}
                  />
                )}
              </div>
            )}
          </div>

          {/* Attachments */}
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">
              Tệp đính kèm (tùy chọn)
            </label>
            <div className="space-y-2">
              {step.attachments?.map((attachment, idx) => (
                <div
                  key={attachment.id}
                  className="flex items-center gap-2 p-2 bg-muted rounded-md"
                >
                  <FileText className="h-4 w-4 text-muted-foreground" />
                  <span className="flex-1 text-sm truncate">{attachment.name}</span>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6"
                    onClick={() => {
                      const newAttachments = [...(step.attachments || [])];
                      newAttachments.splice(idx, 1);
                      onChange({ ...step, attachments: newAttachments.length > 0 ? newAttachments : undefined });
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Paste URL tệp đính kèm..."
                  className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      const input = e.target as HTMLInputElement;
                      const url = input.value.trim();
                      if (url) {
                        const name = url.split("/").pop() || "Attachment";
                        const newAttachment = {
                          id: `att_${Date.now()}`,
                          name,
                          type: "application/octet-stream",
                          url,
                        };
                        onChange({
                          ...step,
                          attachments: [...(step.attachments || []), newAttachment],
                        });
                        input.value = "";
                      }
                    }
                  }}
                />
                <Button variant="outline" size="sm" className="gap-1">
                  <Paperclip className="h-4 w-4" />
                  Thêm
                </Button>
              </div>
              <p className="text-xs text-muted-foreground">
                Nhấn Enter để thêm URL tệp
              </p>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
}

export default function EditGuidelineClient() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;

  const [guideline, setGuideline] = useState<Guideline | null>(null);
  const [originalGuideline, setOriginalGuideline] = useState<Guideline | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<Set<string>>(new Set());
  const [hasChanges, setHasChanges] = useState(false);
  const [draftStatus, setDraftStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [hasDraft, setHasDraft] = useState(false);
  const [improvingStepId, setImprovingStepId] = useState<string | null>(null);
  const [suggestingSteps, setSuggestingSteps] = useState(false);
  const [suggestedSteps, setSuggestedSteps] = useState<(GuidelineStep & { insertAfter: number; reason?: string })[]>([]);
  const [generatingTitle, setGeneratingTitle] = useState(false);
  const [titleSuggestions, setTitleSuggestions] = useState<string[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);
  const [pendingImprovement, setPendingImprovement] = useState<{
    stepId: string;
    original: GuidelineStep;
    improved: Partial<GuidelineStep>;
  } | null>(null);

  const autoSaveTimerRef = useRef<NodeJS.Timeout | null>(null);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Handle drag end for reordering steps
  const handleDragEnd = useCallback((event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id && guideline) {
      const sortedSteps = [...guideline.steps].sort((a, b) => a.order - b.order);
      const oldIndex = sortedSteps.findIndex((s) => s.id === active.id);
      const newIndex = sortedSteps.findIndex((s) => s.id === over.id);

      if (oldIndex !== -1 && newIndex !== -1) {
        const newSteps = arrayMove(sortedSteps, oldIndex, newIndex).map((step, i) => ({
          ...step,
          order: i,
        }));

        setGuideline({ ...guideline, steps: newSteps });
        setHasChanges(true);
      }
    }
  }, [guideline]);

  // Load guideline and check for draft
  useEffect(() => {
    async function load() {
      try {
        const response = await fetch(`/api/guidelines/${id}`);
        if (!response.ok) {
          if (response.status === 404) {
            setError("Không tìm thấy guideline");
          }
          throw new Error("Failed to fetch");
        }

        const data = await response.json();
        if (data.guideline) {
          setOriginalGuideline(data.guideline);

          // Check for existing draft
          const draft = await draftsRepository.getDraft(id);
          if (draft && draft.savedAt > data.guideline.updatedAt) {
            setHasDraft(true);
            // Load draft data
            setGuideline({ ...data.guideline, ...draft.data } as Guideline);
            setHasChanges(true);
          } else {
            setGuideline(data.guideline);
            // Clear old draft if exists
            if (draft) {
              await draftsRepository.deleteDraft(id);
            }
          }
        } else {
          setError("Không tìm thấy guideline");
        }
      } catch (err) {
        console.error("Failed to load guideline:", err);
        setError("Không thể tải guideline");
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [id]);

  // Auto-save draft when guideline changes
  useEffect(() => {
    if (!guideline || !hasChanges) return;

    // Clear existing timer
    if (autoSaveTimerRef.current) {
      clearTimeout(autoSaveTimerRef.current);
    }

    // Set new timer
    autoSaveTimerRef.current = setTimeout(async () => {
      try {
        setDraftStatus("saving");
        await draftsRepository.saveDraft(id, {
          title: guideline.title,
          description: guideline.description,
          category: guideline.category,
          estimated_time: guideline.estimated_time,
          steps: guideline.steps,
          tags: guideline.tags,
        });
        setDraftStatus("saved");
        setHasDraft(true);
      } catch (err) {
        console.error("Failed to auto-save draft:", err);
        setDraftStatus("error");
      }
    }, AUTO_SAVE_DELAY);

    return () => {
      if (autoSaveTimerRef.current) {
        clearTimeout(autoSaveTimerRef.current);
      }
    };
  }, [guideline, hasChanges, id]);

  // Restore original (discard draft)
  const handleDiscardDraft = useCallback(async () => {
    if (!originalGuideline) return;
    setGuideline(originalGuideline);
    setHasChanges(false);
    setHasDraft(false);
    setDraftStatus("idle");
    await draftsRepository.deleteDraft(id);
  }, [originalGuideline, id]);

  // Track changes
  const updateGuideline = useCallback((updates: Partial<Guideline>) => {
    setGuideline((prev) => (prev ? { ...prev, ...updates } : null));
    setHasChanges(true);
  }, []);

  // Step operations
  const updateStep = useCallback((stepId: string, updatedStep: GuidelineStep) => {
    setGuideline((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        steps: prev.steps.map((s) => (s.id === stepId ? updatedStep : s)),
      };
    });
    setHasChanges(true);
  }, []);

  const deleteStep = useCallback((stepId: string) => {
    setGuideline((prev) => {
      if (!prev) return null;
      const newSteps = prev.steps
        .filter((s) => s.id !== stepId)
        .map((s, i) => ({ ...s, order: i }));
      return { ...prev, steps: newSteps };
    });
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      newSet.delete(stepId);
      return newSet;
    });
    setHasChanges(true);
  }, []);

  const addStep = useCallback(() => {
    const newStep: GuidelineStep = {
      id: `step_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      title: "",
      goal: "",
      content: "",
      code: null,
      common_mistake: null,
      duration_frames: 180,
      order: guideline?.steps.length || 0,
    };
    setGuideline((prev) => {
      if (!prev) return null;
      return { ...prev, steps: [...prev.steps, newStep] };
    });
    setExpandedSteps((prev) => new Set(prev).add(newStep.id));
    setHasChanges(true);
  }, [guideline?.steps.length]);

  // AI improve step
  const improveStep = useCallback(async (stepId: string) => {
    if (!guideline) return;
    const step = guideline.steps.find((s) => s.id === stepId);
    if (!step) return;

    setImprovingStepId(stepId);
    try {
      const response = await fetch("/api/generate-guideline", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          prompt: `Cải thiện bước hướng dẫn sau để rõ ràng và dễ hiểu hơn. Giữ nguyên ý nghĩa nhưng viết lại cho hay hơn.

Tiêu đề: ${step.title}
Mục tiêu: ${step.goal}
Nội dung: ${step.content}
${step.common_mistake ? `Lỗi thường gặp: ${step.common_mistake}` : ""}

Tạo guideline với 1 step duy nhất là phiên bản cải thiện của step trên.`,
        }),
      });

      if (!response.ok) {
        throw new Error("API request failed");
      }

      const data = await response.json();
      if (data.guideline?.steps?.[0]) {
        const improved = data.guideline.steps[0];
        // Show preview instead of applying directly
        setPendingImprovement({
          stepId,
          original: step,
          improved: {
            title: improved.title || step.title,
            goal: improved.goal || step.goal,
            content: improved.content || step.content,
            common_mistake: improved.common_mistake || step.common_mistake,
          },
        });
        // Auto expand the step to show preview
        setExpandedSteps((prev) => new Set(prev).add(stepId));
      }
    } catch (err) {
      console.error("Failed to improve step:", err);
      setError("Không thể cải thiện step. Vui lòng thử lại.");
    } finally {
      setImprovingStepId(null);
    }
  }, [guideline]);

  // Apply pending improvement
  const applyImprovement = useCallback(() => {
    if (!pendingImprovement || !guideline) return;

    setGuideline((prev) => {
      if (!prev) return null;
      return {
        ...prev,
        steps: prev.steps.map((s) =>
          s.id === pendingImprovement.stepId
            ? { ...s, ...pendingImprovement.improved }
            : s
        ),
      };
    });
    setHasChanges(true);
    setPendingImprovement(null);
  }, [pendingImprovement, guideline]);

  // Cancel pending improvement
  const cancelImprovement = useCallback(() => {
    setPendingImprovement(null);
  }, []);

  // AI suggest missing steps
  const suggestMissingSteps = useCallback(async () => {
    if (!guideline || guideline.steps.length === 0) return;

    setSuggestingSteps(true);
    setSuggestedSteps([]);

    try {
      const response = await fetch("/api/suggest-steps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: guideline.title,
          description: guideline.description,
          steps: guideline.steps
            .sort((a, b) => a.order - b.order)
            .map((s) => ({ title: s.title, goal: s.goal, order: s.order })),
        }),
      });

      if (!response.ok) throw new Error("API request failed");

      const data = await response.json();
      if (data.suggestions && data.suggestions.length > 0) {
        const newSteps = data.suggestions.map((s: { title: string; goal: string; content: string; insertAfter: number; reason?: string }, i: number) => ({
          id: `suggested-${Date.now()}-${i}`,
          title: s.title || "",
          goal: s.goal || "",
          content: s.content || "",
          common_mistake: "",
          order: 0,
          insertAfter: s.insertAfter,
          reason: s.reason,
        }));
        setSuggestedSteps(newSteps);
      }
    } catch (err) {
      console.error("Failed to suggest steps:", err);
      setError("Không thể gợi ý steps. Vui lòng thử lại.");
    } finally {
      setSuggestingSteps(false);
    }
  }, [guideline]);

  // Add suggested step to guideline at correct position
  const addSuggestedStep = useCallback((step: GuidelineStep & { insertAfter: number }) => {
    setGuideline((prev) => {
      if (!prev) return null;

      const sortedSteps = [...prev.steps].sort((a, b) => a.order - b.order);
      const insertIndex = step.insertAfter; // insertAfter: 0 = đầu, 1 = sau step 1, etc.

      // Tạo step mới
      const newStep = {
        ...step,
        id: `step-${Date.now()}`,
        order: insertIndex,
      };

      // Chèn vào đúng vị trí
      sortedSteps.splice(insertIndex, 0, newStep);

      // Cập nhật lại order cho tất cả steps
      const reorderedSteps = sortedSteps.map((s, i) => ({ ...s, order: i }));

      return {
        ...prev,
        steps: reorderedSteps,
      };
    });
    setSuggestedSteps((prev) => prev.filter((s) => s.id !== step.id));
    setHasChanges(true);
  }, []);

  // AI generate title suggestions
  const generateTitleSuggestions = useCallback(async () => {
    if (!guideline || guideline.steps.length === 0) return;

    setGeneratingTitle(true);
    setTitleSuggestions([]);

    try {
      const response = await fetch("/api/suggest-title", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          steps: guideline.steps
            .sort((a, b) => a.order - b.order)
            .map((s) => ({ title: s.title, goal: s.goal })),
          description: guideline.description,
        }),
      });

      if (!response.ok) throw new Error("API request failed");

      const data = await response.json();
      if (data.titles && Array.isArray(data.titles)) {
        setTitleSuggestions(data.titles);
      }
    } catch (err) {
      console.error("Failed to generate titles:", err);
      setError("Không thể tạo tiêu đề. Vui lòng thử lại.");
    } finally {
      setGeneratingTitle(false);
    }
  }, [guideline]);

  // Apply suggested title
  const applyTitle = useCallback((title: string) => {
    setGuideline((prev) => {
      if (!prev) return null;
      return { ...prev, title };
    });
    setTitleSuggestions([]);
    setHasChanges(true);
  }, []);

  const moveStep = useCallback((stepId: string, direction: "up" | "down") => {
    setGuideline((prev) => {
      if (!prev) return null;
      const steps = [...prev.steps];
      const index = steps.findIndex((s) => s.id === stepId);
      if (index === -1) return prev;

      const newIndex = direction === "up" ? index - 1 : index + 1;
      if (newIndex < 0 || newIndex >= steps.length) return prev;

      [steps[index], steps[newIndex]] = [steps[newIndex], steps[index]];
      return {
        ...prev,
        steps: steps.map((s, i) => ({ ...s, order: i })),
      };
    });
    setHasChanges(true);
  }, []);

  const toggleStepExpand = useCallback((stepId: string) => {
    setExpandedSteps((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(stepId)) {
        newSet.delete(stepId);
      } else {
        newSet.add(stepId);
      }
      return newSet;
    });
  }, []);

  // Save
  const handleSave = async () => {
    if (!guideline) return;

    // Validate
    if (!guideline.title.trim()) {
      setError("Tiêu đề không được để trống");
      return;
    }
    if (guideline.steps.length === 0) {
      setError("Cần có ít nhất 1 step");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      const response = await fetch(`/api/guidelines/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: guideline.title,
          description: guideline.description,
          category: guideline.category,
          estimated_time: guideline.estimated_time,
          steps: guideline.steps,
          tags: guideline.tags,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save");
      }

      // Clear draft after successful save
      await draftsRepository.deleteDraft(id);
      setHasChanges(false);
      setHasDraft(false);
      setDraftStatus("idle");
      router.push(`/guidelines/${id}`);
    } catch (err) {
      console.error("Failed to save:", err);
      setError("Không thể lưu guideline");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 bg-muted/30 dark:bg-gray-950 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </main>
        <Footer />
      </div>
    );
  }

  if (!guideline) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 bg-muted/30 dark:bg-gray-950">
          <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
            <Card className="border-border dark:border-gray-800">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <AlertCircle className="h-12 w-12 text-muted-foreground mb-4" />
                <h2 className="text-lg font-medium text-foreground mb-2">
                  {error || "Không tìm thấy guideline"}
                </h2>
                <Button asChild>
                  <Link href="/guidelines">Quay lại danh sách</Link>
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
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Top bar */}
          <div className="mb-6 flex items-center justify-between">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/guidelines/${id}`} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Quay lại
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              {/* Draft status indicator */}
              {draftStatus === "saving" && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Loader2 className="h-3 w-3 animate-spin" />
                  Đang lưu draft...
                </span>
              )}
              {draftStatus === "saved" && (
                <span className="flex items-center gap-1 text-xs text-green-600 dark:text-green-400">
                  <Cloud className="h-3 w-3" />
                  Draft đã lưu
                </span>
              )}
              {draftStatus === "error" && (
                <span className="flex items-center gap-1 text-xs text-red-500">
                  <CloudOff className="h-3 w-3" />
                  Lỗi lưu draft
                </span>
              )}
              {hasChanges && (
                <Badge variant="outline" className="text-amber-600 border-amber-300 dark:border-amber-700">
                  Chưa lưu
                </Badge>
              )}
              {hasDraft && (
                <Button variant="ghost" size="sm" onClick={handleDiscardDraft} className="gap-1 text-xs">
                  <RotateCcw className="h-3 w-3" />
                  Hủy thay đổi
                </Button>
              )}
              <Button
                variant={isPreviewMode ? "default" : "outline"}
                size="sm"
                onClick={() => setIsPreviewMode(!isPreviewMode)}
                className="gap-2"
              >
                {isPreviewMode ? (
                  <>
                    <Edit3 className="h-4 w-4" />
                    Chỉnh sửa
                  </>
                ) : (
                  <>
                    <Eye className="h-4 w-4" />
                    Xem trước
                  </>
                )}
              </Button>
              <Button size="sm" onClick={handleSave} disabled={saving} className="gap-2">
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Lưu
              </Button>
            </div>
          </div>

          {/* Error message */}
          {error && (
            <Card className="mb-6 border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-950/30">
              <CardContent className="flex items-center gap-3 p-4">
                <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400" />
                <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
              </CardContent>
            </Card>
          )}

          {/* Draft restored notice */}
          {hasDraft && draftStatus === "idle" && (
            <Card className="mb-6 border-blue-200 dark:border-blue-800 bg-blue-50 dark:bg-blue-950/30">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <Cloud className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  <p className="text-sm text-blue-600 dark:text-blue-400">
                    Đã khôi phục bản nháp từ phiên làm việc trước.
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={handleDiscardDraft} className="text-blue-600 dark:text-blue-400">
                  Hủy và dùng bản gốc
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Preview Mode */}
          {isPreviewMode ? (
            <div className="space-y-6">
              {/* Preview header */}
              <Card className="border-border dark:border-gray-800">
                <CardContent className="p-6">
                  <Badge className="mb-3">{CATEGORIES.find(c => c.value === guideline.category)?.label || guideline.category}</Badge>
                  <h1 className="text-2xl font-bold text-foreground mb-2">{guideline.title || "Chưa có tiêu đề"}</h1>
                  <p className="text-muted-foreground">{guideline.description || "Chưa có mô tả"}</p>
                  <div className="flex items-center gap-4 mt-4 text-sm text-muted-foreground">
                    <span>⏱️ {guideline.estimated_time || "Chưa ước tính"}</span>
                    <span>📋 {guideline.steps.length} bước</span>
                  </div>
                </CardContent>
              </Card>

              {/* Preview steps */}
              <div className="space-y-4">
                {guideline.steps
                  .sort((a, b) => a.order - b.order)
                  .map((step, index) => (
                    <Card key={step.id} className="border-border dark:border-gray-800">
                      <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                          <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">
                            {index + 1}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg text-foreground mb-1">{step.title || "Chưa có tiêu đề"}</h3>
                            <p className="text-sm text-muted-foreground mb-3">{step.goal || "Chưa có mục tiêu"}</p>
                            <div className="prose prose-sm dark:prose-invert max-w-none">
                              <p className="text-foreground whitespace-pre-wrap">{step.content || "Chưa có nội dung"}</p>
                            </div>
                            {step.code && (
                              <pre className="mt-3 p-3 bg-gray-900 text-gray-100 rounded-md overflow-x-auto text-sm">
                                <code>{step.code}</code>
                              </pre>
                            )}
                            {step.common_mistake && (
                              <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 rounded-md">
                                <p className="text-sm text-amber-800 dark:text-amber-200">
                                  ⚠️ <strong>Lỗi thường gặp:</strong> {step.common_mistake}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
              </div>

              {guideline.steps.length === 0 && (
                <Card className="border-dashed border-border dark:border-gray-800">
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <p className="text-muted-foreground">Chưa có step nào để xem trước</p>
                  </CardContent>
                </Card>
              )}
            </div>
          ) : (
            <>
          {/* Basic info */}
          <Card className="mb-6 border-border dark:border-gray-800">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <Edit3 className="h-5 w-5 text-muted-foreground" />
                <h2 className="text-lg font-semibold text-foreground">Thông tin cơ bản</h2>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Tiêu đề *
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={guideline.title}
                    onChange={(e) => updateGuideline({ title: e.target.value })}
                    placeholder="Tiêu đề guideline"
                    className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={generateTitleSuggestions}
                    disabled={generatingTitle || guideline.steps.length === 0}
                    title="AI gợi ý tiêu đề"
                  >
                    {generatingTitle ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles className="h-4 w-4" />
                    )}
                  </Button>
                </div>
                {titleSuggestions.length > 0 && (
                  <div className="mt-2 p-3 bg-muted rounded-md space-y-2">
                    <p className="text-xs text-muted-foreground font-medium">Gợi ý tiêu đề:</p>
                    {titleSuggestions.map((title, i) => (
                      <button
                        key={i}
                        onClick={() => applyTitle(title)}
                        className="block w-full text-left text-sm px-2 py-1.5 rounded hover:bg-background transition-colors"
                      >
                        {title}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-1">
                  Mô tả
                </label>
                <textarea
                  value={guideline.description}
                  onChange={(e) => updateGuideline({ description: e.target.value })}
                  placeholder="Mô tả ngắn về guideline này"
                  rows={3}
                  className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Danh mục
                  </label>
                  <select
                    value={guideline.category}
                    onChange={(e) =>
                      updateGuideline({ category: e.target.value as GuidelineCategory })
                    }
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Thời gian ước tính
                  </label>
                  <input
                    type="text"
                    value={guideline.estimated_time}
                    onChange={(e) => updateGuideline({ estimated_time: e.target.value })}
                    placeholder="VD: 30 phút"
                    className="w-full rounded-md border border-border bg-background px-3 py-2 text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Steps */}
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-foreground">
              Steps ({guideline.steps.length})
            </h2>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={suggestMissingSteps}
                disabled={suggestingSteps || guideline.steps.length === 0}
                className="gap-2"
              >
                {suggestingSteps ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="h-4 w-4" />
                )}
                AI gợi ý
              </Button>
              <Button variant="outline" size="sm" onClick={addStep} className="gap-2">
                <Plus className="h-4 w-4" />
                Thêm step
              </Button>
            </div>
          </div>

          {/* Suggested steps */}
          {suggestedSteps.length > 0 && (
            <Card className="mb-4 border-green-200 dark:border-green-800 bg-green-50 dark:bg-green-950/30">
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-green-600 dark:text-green-400" />
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">
                    AI gợi ý thêm {suggestedSteps.length} bước:
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSuggestedSteps([])}
                    className="ml-auto text-xs"
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
                <div className="space-y-2">
                  {suggestedSteps.map((step) => (
                    <div
                      key={step.id}
                      className="p-3 bg-background rounded-md"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-sm">{step.title}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{step.goal}</p>
                          {step.reason && (
                            <p className="text-xs text-green-600 dark:text-green-400 mt-1 italic">
                              → {step.reason}
                            </p>
                          )}
                          <p className="text-xs text-muted-foreground mt-1">
                            📍 Chèn {step.insertAfter === 0 ? "vào đầu" : `sau step ${step.insertAfter}`}
                          </p>
                        </div>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => addSuggestedStep(step)}
                          className="shrink-0"
                        >
                          <Plus className="h-3 w-3 mr-1" />
                          Thêm
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
          >
            <SortableContext
              items={guideline.steps.sort((a, b) => a.order - b.order).map((s) => s.id)}
              strategy={verticalListSortingStrategy}
            >
              <div className="space-y-3">
                {guideline.steps
                  .sort((a, b) => a.order - b.order)
                  .map((step, index) => (
                    <SortableStepEditor
                      key={step.id}
                      id={step.id}
                      step={step}
                      index={index}
                      isExpanded={expandedSteps.has(step.id)}
                      onToggleExpand={() => toggleStepExpand(step.id)}
                      onChange={(updatedStep) => updateStep(step.id, updatedStep)}
                      onDelete={() => deleteStep(step.id)}
                      onMoveUp={() => moveStep(step.id, "up")}
                      onMoveDown={() => moveStep(step.id, "down")}
                      isFirst={index === 0}
                      isLast={index === guideline.steps.length - 1}
                      onImprove={() => improveStep(step.id)}
                      isImproving={improvingStepId === step.id}
                      pendingImprovement={pendingImprovement?.stepId === step.id ? { improved: pendingImprovement.improved } : null}
                      onApplyImprovement={applyImprovement}
                      onCancelImprovement={cancelImprovement}
                    />
                  ))}

                {guideline.steps.length === 0 && (
              <Card className="border-dashed border-border dark:border-gray-800">
                <CardContent className="flex flex-col items-center justify-center py-12">
                  <p className="text-muted-foreground mb-4">Chưa có step nào</p>
                  <Button variant="outline" onClick={addStep} className="gap-2">
                    <Plus className="h-4 w-4" />
                    Thêm step đầu tiên
                  </Button>
                </CardContent>
              </Card>
            )}
              </div>
            </SortableContext>
          </DndContext>

          {/* Bottom save button */}
          {guideline.steps.length > 0 && (
            <div className="mt-6 flex justify-end">
              <Button onClick={handleSave} disabled={saving} className="gap-2">
                {saving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                Lưu thay đổi
              </Button>
            </div>
          )}
            </>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
