"use client";

import * as React from "react";
import { GripVertical } from "lucide-react";
import { cn } from "@/lib/utils";

interface SortableItem {
  id: string;
  [key: string]: unknown;
}

interface SortableListProps<T extends SortableItem> {
  items: T[];
  onReorder: (items: T[]) => void;
  renderItem: (item: T, index: number, dragHandleProps: DragHandleProps) => React.ReactNode;
  className?: string;
}

interface DragHandleProps {
  onPointerDown: (e: React.PointerEvent) => void;
  onKeyDown: (e: React.KeyboardEvent) => void;
  tabIndex: number;
  role: string;
  "aria-grabbed": boolean;
  "aria-label": string;
  className?: string;
}

export function SortableList<T extends SortableItem>({
  items,
  onReorder,
  renderItem,
  className,
}: SortableListProps<T>) {
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = React.useState<number | null>(null);

  const handleDragStart = (index: number) => {
    setDraggedIndex(index);
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragEnd = () => {
    if (draggedIndex !== null && dragOverIndex !== null && draggedIndex !== dragOverIndex) {
      const newItems = [...items];
      const [removed] = newItems.splice(draggedIndex, 1);
      newItems.splice(dragOverIndex, 0, removed);
      onReorder(newItems);
    }
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleKeyboardMove = (index: number, direction: "up" | "down") => {
    const newIndex = direction === "up" ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= items.length) return;

    const newItems = [...items];
    const [removed] = newItems.splice(index, 1);
    newItems.splice(newIndex, 0, removed);
    onReorder(newItems);
  };

  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item, index) => {
        const dragHandleProps: DragHandleProps = {
          onPointerDown: () => handleDragStart(index),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === "ArrowUp") {
              e.preventDefault();
              handleKeyboardMove(index, "up");
            } else if (e.key === "ArrowDown") {
              e.preventDefault();
              handleKeyboardMove(index, "down");
            }
          },
          tabIndex: 0,
          role: "button",
          "aria-grabbed": draggedIndex === index,
          "aria-label": `Reorder item ${index + 1}. Use arrow keys to move.`,
          className: "cursor-grab active:cursor-grabbing focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 rounded",
        };

        return (
          <div
            key={item.id}
            draggable
            onDragStart={() => handleDragStart(index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDragEnd={handleDragEnd}
            onDragLeave={handleDragLeave}
            className={cn(
              "transition-all duration-200",
              draggedIndex === index && "opacity-50",
              dragOverIndex === index && "border-t-2 border-primary-500"
            )}
          >
            {renderItem(item, index, dragHandleProps)}
          </div>
        );
      })}
    </div>
  );
}

export function DragHandle({ className, ...props }: { className?: string } & Partial<DragHandleProps>) {
  return (
    <div
      className={cn("flex items-center justify-center text-muted-foreground hover:text-foreground", className)}
      {...props}
    >
      <GripVertical className="h-5 w-5" />
    </div>
  );
}
