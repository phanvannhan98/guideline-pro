"use client";

import { Check, Circle, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GuidelineStep, StepStatus } from "@/types/guideline";

interface TimelineProps {
  steps: GuidelineStep[];
  stepsProgress: Record<string, StepStatus>;
  currentStepId: string | null;
  onStepClick: (stepId: string) => void;
}

export function Timeline({
  steps,
  stepsProgress,
  currentStepId,
  onStepClick,
}: TimelineProps) {
  const getStepStatus = (stepId: string): StepStatus => {
    return stepsProgress[stepId] || "pending";
  };

  const completedCount = Object.values(stepsProgress).filter(
    (s) => s === "completed"
  ).length;
  const progressPercent = (completedCount / steps.length) * 100;

  return (
    <div className="bg-card rounded-lg border border-border p-4">
      {/* Progress Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-foreground">Tiến độ</span>
          <span className="text-sm text-muted-foreground">
            {completedCount}/{steps.length} bước
          </span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-500 rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Steps List */}
      <div className="space-y-1">
        {steps.map((step, index) => {
          const status = getStepStatus(step.id);
          const isActive = step.id === currentStepId;

          return (
            <button
              key={step.id}
              onClick={() => onStepClick(step.id)}
              className={cn(
                "w-full flex items-center gap-3 p-2 rounded-md text-left transition-colors",
                isActive
                  ? "bg-primary-50 dark:bg-primary-900/30"
                  : "hover:bg-muted",
                status === "completed" && "text-green-700 dark:text-green-400"
              )}
            >
              {/* Status Icon */}
              <span
                className={cn(
                  "flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs",
                  status === "completed"
                    ? "bg-green-500 text-white"
                    : status === "in_progress"
                    ? "bg-primary-500 text-white"
                    : "bg-muted text-muted-foreground"
                )}
              >
                {status === "completed" ? (
                  <Check className="h-3 w-3" />
                ) : status === "in_progress" ? (
                  <Play className="h-3 w-3" />
                ) : (
                  <Circle className="h-3 w-3" />
                )}
              </span>

              {/* Step Info */}
              <div className="flex-1 min-w-0">
                <span
                  className={cn(
                    "block text-sm font-medium truncate",
                    status === "completed"
                      ? "text-green-700 dark:text-green-400"
                      : status === "in_progress"
                      ? "text-primary-700 dark:text-primary-400"
                      : "text-foreground"
                  )}
                >
                  {index + 1}. {step.title}
                </span>
              </div>

              {/* Active Indicator */}
              {isActive && (
                <span className="h-2 w-2 rounded-full bg-primary-500" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
