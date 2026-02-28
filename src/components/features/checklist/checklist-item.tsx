"use client";

import { useState } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { ChecklistItem as ChecklistItemType } from "@/types/checklist";
import { Check, FileText, X, StickyNote } from "lucide-react";

interface ChecklistItemProps {
  item: ChecklistItemType & { isChecked?: boolean; note?: string };
  onToggle: (itemId: string) => void;
  onUpdateNote?: (itemId: string, note: string) => void;
  readonly?: boolean;
}

export function ChecklistItem({ item, onToggle, onUpdateNote, readonly = false }: ChecklistItemProps) {
  const [isEditingNote, setIsEditingNote] = useState(false);
  const [noteText, setNoteText] = useState(item.note || "");

  const handleSaveNote = () => {
    if (onUpdateNote && noteText !== item.note) {
      onUpdateNote(item.id, noteText);
    }
    setIsEditingNote(false);
  };

  const handleCancelNote = () => {
    setNoteText(item.note || "");
    setIsEditingNote(false);
  };

  return (
    <div
      className={`group rounded-lg border p-3 transition-all ${
        item.isChecked
          ? "bg-muted/30 border-muted"
          : "bg-background hover:border-primary/50 hover:shadow-sm"
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Checkbox */}
        <Checkbox
          id={item.id}
          checked={item.isChecked || false}
          onCheckedChange={() => !readonly && onToggle(item.id)}
          disabled={readonly}
          className="mt-0.5"
        />

        {/* Content */}
        <div className="flex-1 space-y-2">
          <div className="flex items-start justify-between gap-2">
            <Label
              htmlFor={item.id}
              className={`text-sm font-medium cursor-pointer ${
                item.isChecked ? "line-through text-muted-foreground" : ""
              }`}
            >
              {item.text}
              {item.required && (
                <span className="ml-1 text-error-500" title="Required">
                  *
                </span>
              )}
            </Label>

            {/* Note Button */}
            {!readonly && onUpdateNote && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsEditingNote(!isEditingNote)}
                className="h-6 w-6 p-0 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <FileText className="h-3.5 w-3.5" />
              </Button>
            )}
          </div>

          {/* Description */}
          {item.description && (
            <p className="text-xs text-muted-foreground">{item.description}</p>
          )}

          {/* Link */}
          {item.link && (
            <a
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline"
            >
              Learn more →
            </a>
          )}

          {/* Note Display/Edit */}
          {(item.note || isEditingNote) && (
            <div className="pt-2 border-t space-y-2">
              {isEditingNote ? (
                <>
                  <Textarea
                    value={noteText}
                    onChange={(e) => setNoteText(e.target.value)}
                    placeholder="Add a note..."
                    rows={2}
                    className="text-xs"
                  />
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      onClick={handleSaveNote}
                      className="h-7 text-xs"
                    >
                      <Check className="h-3 w-3 mr-1" />
                      Save
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleCancelNote}
                      className="h-7 text-xs"
                    >
                      <X className="h-3 w-3 mr-1" />
                      Cancel
                    </Button>
                  </div>
                </>
              ) : (
                item.note && (
                  <p className="text-xs text-muted-foreground bg-muted/50 p-2 rounded flex items-start gap-1.5">
                    <StickyNote className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{item.note}</span>
                  </p>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
