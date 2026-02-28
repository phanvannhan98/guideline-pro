"use client";

import { ChecklistItem } from "./checklist-item";
import type { ChecklistCategory as ChecklistCategoryType, ChecklistItem as ChecklistItemType } from "@/types/checklist";
import { ChevronDown, ChevronRight } from "lucide-react";
import { useState } from "react";

interface ChecklistCategoryProps {
  category: ChecklistCategoryType;
  items: (ChecklistItemType & { isChecked?: boolean; note?: string })[];
  onToggleItem: (itemId: string) => void;
  onUpdateNote?: (itemId: string, note: string) => void;
  readonly?: boolean;
  defaultExpanded?: boolean;
}

export function ChecklistCategory({
  category,
  items,
  onToggleItem,
  onUpdateNote,
  readonly = false,
  defaultExpanded = true,
}: ChecklistCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const completedCount = items.filter((item) => item.isChecked).length;
  const totalCount = items.length;
  const progress = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

  return (
    <div className="space-y-3">
      {/* Category Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
      >
        <div className="flex items-center gap-2">
          {isExpanded ? (
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-4 w-4 text-muted-foreground" />
          )}
          <h3 className="font-semibold text-sm">{category.name}</h3>
          {category.description && (
            <span className="text-xs text-muted-foreground">
              — {category.description}
            </span>
          )}
        </div>

        {/* Progress Badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground">
            {completedCount}/{totalCount}
          </span>
          <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </button>

      {/* Category Items */}
      {isExpanded && (
        <div className="space-y-2 pl-6">
          {items.length === 0 ? (
            <p className="text-sm text-muted-foreground py-4">
              No items in this category
            </p>
          ) : (
            items
              .sort((a, b) => a.order - b.order)
              .map((item) => (
                <ChecklistItem
                  key={item.id}
                  item={item}
                  onToggle={onToggleItem}
                  onUpdateNote={onUpdateNote}
                  readonly={readonly}
                />
              ))
          )}
        </div>
      )}
    </div>
  );
}
