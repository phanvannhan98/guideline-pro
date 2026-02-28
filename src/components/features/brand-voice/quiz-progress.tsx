"use client";

import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";

interface QuizProgressProps {
  currentStep: number;
  totalSteps: number;
  completedSteps: number[];
}

export function QuizProgress({ currentStep, totalSteps, completedSteps }: QuizProgressProps) {
  const progress = (completedSteps.length / totalSteps) * 100;

  return (
    <div className="w-full max-w-2xl space-y-4">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>Question {currentStep + 1} of {totalSteps}</span>
          <span>{Math.round(progress)}% complete</span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Step Indicators */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {Array.from({ length: totalSteps }, (_, i) => {
          const isCompleted = completedSteps.includes(i);
          const isCurrent = i === currentStep;

          return (
            <div
              key={i}
              className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium transition-colors ${
                isCurrent
                  ? "bg-primary text-primary-foreground ring-2 ring-primary ring-offset-2"
                  : isCompleted
                  ? "bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground"
              }`}
            >
              {isCompleted ? <Check className="h-4 w-4" /> : i + 1}
            </div>
          );
        })}
      </div>
    </div>
  );
}
