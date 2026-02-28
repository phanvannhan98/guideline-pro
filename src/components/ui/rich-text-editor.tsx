"use client";

import * as React from "react";
import { cn } from "@/lib/utils";
import {
  Bold,
  Italic,
  List,
  ListOrdered,
  Heading2,
  Quote,
  Code,
  Link as LinkIcon,
  Undo,
  Redo,
} from "lucide-react";
import { Button } from "./button";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  className?: string;
}

interface ToolbarButton {
  icon: React.ElementType;
  label: string;
  action: string;
  prefix?: string;
  suffix?: string;
  block?: boolean;
}

const TOOLBAR_BUTTONS: ToolbarButton[] = [
  { icon: Bold, label: "Bold", action: "bold", prefix: "**", suffix: "**" },
  { icon: Italic, label: "Italic", action: "italic", prefix: "_", suffix: "_" },
  { icon: Heading2, label: "Heading", action: "heading", prefix: "## ", block: true },
  { icon: Quote, label: "Quote", action: "quote", prefix: "> ", block: true },
  { icon: Code, label: "Code", action: "code", prefix: "`", suffix: "`" },
  { icon: List, label: "Bullet List", action: "bullet", prefix: "- ", block: true },
  { icon: ListOrdered, label: "Numbered List", action: "number", prefix: "1. ", block: true },
  { icon: LinkIcon, label: "Link", action: "link", prefix: "[", suffix: "](url)" },
];

export function RichTextEditor({
  value,
  onChange,
  placeholder = "Start writing...",
  minHeight = "200px",
  className,
}: RichTextEditorProps) {
  const textareaRef = React.useRef<HTMLTextAreaElement>(null);
  const [history, setHistory] = React.useState<string[]>([value]);
  const [historyIndex, setHistoryIndex] = React.useState(0);
  const isExternalUpdate = React.useRef(false);

  // Sync history when value changes externally
  React.useEffect(() => {
    if (isExternalUpdate.current) {
      isExternalUpdate.current = false;
      return;
    }
    // If value changed externally and differs from current history position
    if (value !== history[historyIndex]) {
      setHistory([value]);
      setHistoryIndex(0);
    }
  }, [value]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveToHistory = React.useCallback((newValue: string) => {
    setHistory((prev) => {
      const newHistory = prev.slice(0, historyIndex + 1);
      newHistory.push(newValue);
      return newHistory.slice(-50); // Keep last 50 states
    });
    setHistoryIndex((prev) => Math.min(prev + 1, 49));
  }, [historyIndex]);

  const handleUndo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1;
      setHistoryIndex(newIndex);
      isExternalUpdate.current = true;
      onChange(history[newIndex]);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1;
      setHistoryIndex(newIndex);
      isExternalUpdate.current = true;
      onChange(history[newIndex]);
    }
  };

  const applyFormat = (button: ToolbarButton) => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const selectedText = value.substring(start, end);

    let newText: string;
    let newCursorPos: number;

    if (button.block) {
      // For block-level formatting, apply to each line
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const lineEnd = value.indexOf("\n", end);
      const actualEnd = lineEnd === -1 ? value.length : lineEnd;
      const lineContent = value.substring(lineStart, actualEnd);

      // Check if already has prefix
      if (lineContent.startsWith(button.prefix || "")) {
        // Remove prefix
        newText = value.substring(0, lineStart) +
                  lineContent.substring((button.prefix || "").length) +
                  value.substring(actualEnd);
        newCursorPos = start - (button.prefix || "").length;
      } else {
        // Add prefix
        newText = value.substring(0, lineStart) +
                  (button.prefix || "") +
                  lineContent +
                  value.substring(actualEnd);
        newCursorPos = start + (button.prefix || "").length;
      }
    } else {
      // For inline formatting
      if (selectedText) {
        newText = value.substring(0, start) +
                  (button.prefix || "") +
                  selectedText +
                  (button.suffix || "") +
                  value.substring(end);
        newCursorPos = end + (button.prefix || "").length + (button.suffix || "").length;
      } else {
        // No selection, insert placeholder
        const placeholder = button.action;
        newText = value.substring(0, start) +
                  (button.prefix || "") +
                  placeholder +
                  (button.suffix || "") +
                  value.substring(end);
        newCursorPos = start + (button.prefix || "").length + placeholder.length;
      }
    }

    onChange(newText);
    saveToHistory(newText);

    // Restore cursor position
    setTimeout(() => {
      textarea.focus();
      textarea.setSelectionRange(newCursorPos, newCursorPos);
    }, 0);
  };

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newValue = e.target.value;
    onChange(newValue);
  };

  const handleBlur = () => {
    if (value !== history[historyIndex]) {
      saveToHistory(value);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Keyboard shortcuts
    if (e.metaKey || e.ctrlKey) {
      switch (e.key) {
        case "b":
          e.preventDefault();
          applyFormat(TOOLBAR_BUTTONS.find((b) => b.action === "bold")!);
          break;
        case "i":
          e.preventDefault();
          applyFormat(TOOLBAR_BUTTONS.find((b) => b.action === "italic")!);
          break;
        case "z":
          e.preventDefault();
          if (e.shiftKey) {
            handleRedo();
          } else {
            handleUndo();
          }
          break;
        case "y":
          e.preventDefault();
          handleRedo();
          break;
      }
    }

    // Tab for indentation
    if (e.key === "Tab") {
      e.preventDefault();
      const textarea = textareaRef.current;
      if (!textarea) return;

      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const newValue = value.substring(0, start) + "  " + value.substring(end);
      onChange(newValue);

      setTimeout(() => {
        textarea.setSelectionRange(start + 2, start + 2);
      }, 0);
    }
  };

  return (
    <div className={cn("rounded-lg border border-border overflow-hidden", className)}>
      {/* Toolbar */}
      <div className="flex items-center gap-1 border-b border-border bg-muted p-2 flex-wrap">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleUndo}
          disabled={historyIndex <= 0}
          className="h-8 w-8 p-0"
          title="Undo (Ctrl+Z)"
        >
          <Undo className="h-4 w-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={handleRedo}
          disabled={historyIndex >= history.length - 1}
          className="h-8 w-8 p-0"
          title="Redo (Ctrl+Y)"
        >
          <Redo className="h-4 w-4" />
        </Button>

        <div className="mx-2 h-6 w-px bg-border" />

        {TOOLBAR_BUTTONS.map((button) => (
          <Button
            key={button.action}
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => applyFormat(button)}
            className="h-8 w-8 p-0"
            title={button.label}
          >
            <button.icon className="h-4 w-4" />
          </Button>
        ))}
      </div>

      {/* Editor */}
      <textarea
        ref={textareaRef}
        value={value}
        onChange={handleChange}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="w-full resize-none border-0 bg-background text-foreground p-4 font-mono text-sm focus:outline-none focus:ring-0"
        style={{ minHeight }}
      />

      {/* Footer */}
      <div className="flex items-center justify-between border-t border-border bg-muted px-3 py-2 text-xs text-muted-foreground">
        <span>Markdown supported</span>
        <span>{value.length} characters</span>
      </div>
    </div>
  );
}
