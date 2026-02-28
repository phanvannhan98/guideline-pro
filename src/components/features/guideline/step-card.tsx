"use client";

import { Check, Target, AlertTriangle, Paperclip, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";
import { CodeBlock } from "@/components/ui/code-block";
import type { GuidelineStep, StepStatus } from "@/types/guideline";

interface StepCardProps {
  step: GuidelineStep;
  stepNumber: number;
  status: StepStatus;
  onComplete: (stepId: string) => void;
  isCompact?: boolean;
}

export function StepCard({
  step,
  stepNumber,
  status,
  onComplete,
  isCompact = false,
}: StepCardProps) {
  const handleCheckboxChange = () => {
    if (status !== "completed") {
      onComplete(step.id);
    }
  };

  return (
    <div
      id={`step-${step.id}`}
      className={cn(
        "rounded-lg border bg-card p-6 transition-all",
        status === "completed" && "border-green-200 dark:border-green-800 bg-green-50/50 dark:bg-green-950/30",
        status === "in_progress" && "border-primary-300 dark:border-primary-700 ring-2 ring-primary-100 dark:ring-primary-900/50",
        status === "pending" && "border-border"
      )}
    >
      {/* Step Header */}
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          <span
            className={cn(
              "flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold",
              status === "completed"
                ? "bg-green-500 text-white"
                : status === "in_progress"
                ? "bg-primary-500 text-white"
                : "bg-muted text-muted-foreground"
            )}
          >
            {status === "completed" ? (
              <Check className="h-4 w-4" />
            ) : (
              stepNumber
            )}
          </span>
          <h3 className="text-lg font-semibold text-foreground">{step.title}</h3>
        </div>

        {/* Completion Checkbox */}
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={status === "completed"}
            onChange={handleCheckboxChange}
            className="h-5 w-5 rounded border-border text-primary-600 focus:ring-primary-500"
          />
          <span className="text-sm text-muted-foreground">
            {status === "completed" ? "Hoàn thành" : "Đã xong"}
          </span>
        </label>
      </div>

      {/* Goal */}
      <div className="flex items-start gap-2 mb-3 p-3 bg-primary-50 dark:bg-primary-900/30 rounded-md">
        <Target className="h-4 w-4 text-primary-600 dark:text-primary-400 mt-0.5 shrink-0" />
        <div>
          <span className="text-xs font-medium text-primary-600 dark:text-primary-400 uppercase tracking-wide">
            Mục tiêu
          </span>
          <p className="text-sm text-muted-foreground mt-0.5">{step.goal}</p>
        </div>
      </div>

      {/* Content */}
      {!isCompact && (
        <div className="mb-3">
          <p className="text-sm text-muted-foreground leading-relaxed">{step.content}</p>
        </div>
      )}

      {/* Code Block */}
      {step.code && (
        <div className="mb-3">
          <CodeBlock code={step.code} language={step.codeLanguage} />
        </div>
      )}

      {/* Media */}
      {!isCompact && step.media?.url && (
        <div className="mb-3">
          {step.media.url.includes("youtube.com") || step.media.url.includes("youtu.be") ? (
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                src={step.media.url.replace("watch?v=", "embed/").replace("youtu.be/", "youtube.com/embed/")}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          ) : (
            <img
              src={step.media.url}
              alt={step.media.caption || step.title}
              className="rounded-lg max-w-full h-auto"
            />
          )}
          {step.media.caption && (
            <p className="text-xs text-muted-foreground mt-1 text-center">{step.media.caption}</p>
          )}
        </div>
      )}

      {/* Common Mistake */}
      {!isCompact && step.common_mistake && (
        <div className="flex items-start gap-2 p-3 bg-amber-50 dark:bg-amber-950/30 rounded-md border border-amber-200 dark:border-amber-800">
          <AlertTriangle className="h-4 w-4 text-amber-600 dark:text-amber-500 mt-0.5 shrink-0" />
          <div>
            <span className="text-xs font-medium text-amber-700 dark:text-amber-400 uppercase tracking-wide">
              Dễ sai
            </span>
            <p className="text-sm text-amber-800 dark:text-amber-400 mt-0.5">{step.common_mistake}</p>
          </div>
        </div>
      )}

      {/* Attachments */}
      {!isCompact && step.attachments && step.attachments.length > 0 && (
        <div className="mt-3">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide flex items-center gap-1 mb-2">
            <Paperclip className="h-3 w-3" />
            Tệp đính kèm
          </span>
          <div className="flex flex-wrap gap-2">
            {step.attachments.map((attachment) => (
              <a
                key={attachment.id}
                href={attachment.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-3 py-1.5 bg-muted rounded-md text-sm hover:bg-muted/80 transition-colors"
              >
                <Paperclip className="h-3 w-3 text-muted-foreground" />
                <span className="truncate max-w-[150px]">{attachment.name}</span>
                <ExternalLink className="h-3 w-3 text-muted-foreground" />
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
