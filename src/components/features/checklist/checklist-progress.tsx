"use client";

import { Progress } from "@/components/ui/progress";
import { CheckCircle2, Circle } from "lucide-react";

interface ChecklistProgressProps {
  completedCount: number;
  totalCount: number;
  showDetails?: boolean;
}

export function ChecklistProgress({
  completedCount,
  totalCount,
  showDetails = true,
}: ChecklistProgressProps) {
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
  const isComplete = completedCount === totalCount && totalCount > 0;

  return (
    <div className="space-y-3">
      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-sm font-medium">
            {isComplete ? (
              <span className="flex items-center gap-1 text-success-600">
                <CheckCircle2 className="h-4 w-4" />
                Complete!
              </span>
            ) : (
              <span className="flex items-center gap-1">
                <Circle className="h-4 w-4 text-muted-foreground" />
                In Progress
              </span>
            )}
          </span>
          <span className="text-sm text-muted-foreground">
            {completedCount} / {totalCount} ({Math.round(progress)}%)
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </div>

      {/* Details */}
      {showDetails && (
        <div className="grid grid-cols-3 gap-4 text-center">
          <div className="space-y-1">
            <p className="text-2xl font-bold text-primary">{totalCount}</p>
            <p className="text-xs text-muted-foreground">Total Items</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-success-600">{completedCount}</p>
            <p className="text-xs text-muted-foreground">Completed</p>
          </div>
          <div className="space-y-1">
            <p className="text-2xl font-bold text-muted-foreground">
              {totalCount - completedCount}
            </p>
            <p className="text-xs text-muted-foreground">Remaining</p>
          </div>
        </div>
      )}
    </div>
  );
}
