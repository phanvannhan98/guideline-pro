"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChecklistCategory } from "./checklist-category";
import { ChecklistProgress } from "./checklist-progress";
import type { ChecklistInstance } from "@/types/checklist";
import { ArrowLeft, Trash2, Download } from "lucide-react";

interface ChecklistContainerProps {
  instance: ChecklistInstance;
  onToggleItem: (itemId: string) => void;
  onUpdateNote?: (itemId: string, note: string) => void;
  onDelete?: () => void;
  onBack?: () => void;
  readonly?: boolean;
}

export function ChecklistContainer({
  instance,
  onToggleItem,
  onUpdateNote,
  onDelete,
  onBack,
  readonly = false,
}: ChecklistContainerProps) {
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  // Group items by category
  const itemsByCategory = instance.items.reduce((acc, item) => {
    if (!acc[item.categoryId]) {
      acc[item.categoryId] = [];
    }
    acc[item.categoryId].push(item);
    return acc;
  }, {} as Record<string, typeof instance.items>);

  const handleExport = () => {
    const exportData = {
      name: instance.name,
      platform: instance.platform,
      contentType: instance.contentType,
      progress: instance.progress,
      items: instance.items.map((item) => ({
        text: item.text,
        isChecked: item.isChecked,
        note: item.note,
      })),
      exportedAt: new Date().toISOString(),
    };

    const blob = new Blob([JSON.stringify(exportData, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${instance.name.replace(/\s+/g, "-").toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const categories = instance.items
    .map((item) => item.categoryId)
    .filter((v, i, a) => a.indexOf(v) === i)
    .map((categoryId) => {
      return {
        id: categoryId,
        name: categoryId.replace(/^cat-/, "").replace(/-/g, " "),
        type: "quality" as const,
        order: 0,
      };
    });

  return (
    <div className="space-y-6">
      {/* Header */}
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              {onBack && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onBack}
                  className="mb-2 -ml-2"
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back
                </Button>
              )}
              <CardTitle className="text-2xl">{instance.name}</CardTitle>
              <CardDescription>
                {instance.platform} • {instance.contentType}
              </CardDescription>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              {!readonly && onDelete && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          <ChecklistProgress
            completedCount={instance.completedCount}
            totalCount={instance.totalCount}
          />
        </CardContent>
      </Card>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <Card className="border-error-500">
          <CardContent className="pt-6">
            <div className="space-y-4">
              <p className="text-sm">
                Are you sure you want to delete this checklist? This action cannot be
                undone.
              </p>
              <div className="flex gap-2">
                <Button
                  variant="destructive"
                  onClick={() => {
                    onDelete?.();
                    setShowDeleteConfirm(false);
                  }}
                >
                  Yes, Delete
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowDeleteConfirm(false)}
                >
                  Cancel
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Checklist Categories */}
      <div className="space-y-4">
        {categories.map((category) => (
          <Card key={category.id}>
            <CardContent className="pt-6">
              <ChecklistCategory
                category={category}
                items={itemsByCategory[category.id] || []}
                onToggleItem={onToggleItem}
                onUpdateNote={onUpdateNote}
                readonly={readonly}
              />
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Completion Message */}
      {instance.progress === 100 && (
        <Card className="bg-success-50 border-success-500">
          <CardContent className="pt-6 text-center">
            <h3 className="text-lg font-semibold text-success-700 mb-2">
              🎉 Checklist Complete!
            </h3>
            <p className="text-sm text-success-600">
              Great job! You&apos;ve completed all items in this checklist.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
