"use client";

import { useState, useRef, useEffect, useCallback, useMemo } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  MessageCircle,
  X,
  Send,
  Loader2,
  Bot,
  User,
  Minimize2,
  Check,
  Undo2,
  ChevronDown,
  ChevronUp,
  Trash2,
} from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  stepEdit?: {
    stepIndex: number;
    oldStep: GeneratedStep;
    newStep: GeneratedStep;
    changes: string;
    applied?: boolean;
  };
  stepAdd?: {
    newStep: GeneratedStep;
    insertAfter: number;
    applied?: boolean;
  };
  stepDelete?: {
    stepIndex: number;
    deletedStep: GeneratedStep;
    applied?: boolean;
  };
}

interface GeneratedStep {
  title: string;
  goal: string;
  content: string;
  code: string | null;
  codeLanguage?: string;
  common_mistake: string | null;
  duration_frames?: number;
}

interface GeneratedGuideline {
  title: string;
  description: string;
  category: string;
  estimated_time: string;
  tags: string[];
  steps: GeneratedStep[];
}

interface AICreatorChatProps {
  prompt: string;
  guideline: GeneratedGuideline | null;
  onUpdateStep?: (stepIndex: number, newStep: GeneratedStep) => void;
  onAddStep?: (step: GeneratedStep, insertAfter?: number) => void;
  onDeleteStep?: (stepIndex: number) => void;
  onUpdateGuideline?: (updates: Partial<GeneratedGuideline>) => void;
}

export function AICreatorChat({ prompt, guideline, onUpdateStep, onAddStep, onDeleteStep }: AICreatorChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [expandedDiffs, setExpandedDiffs] = useState<Set<string>>(new Set());
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  // Scroll to bottom when new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Focus input when opened
  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  // Detect edit step command
  const parseEditCommand = (text: string): { stepIndex: number; instruction: string } | null => {
    const patterns = [
      // "sửa code step 2: làm gì đó" hoặc "sửa step 2 code: làm gì đó"
      /(?:sửa|chỉnh|edit|cải thiện|viết lại)\s*(?:code\s+)?step\s*(\d+)(?:\s+code)?[:\s]+(.+)/i,
      // "sửa step 2: làm gì đó"
      /(?:sửa|chỉnh|edit|cải thiện|viết lại)\s*step\s*(\d+)[:\s]+(.+)/i,
      // "step 2: làm gì đó"
      /step\s*(\d+)[:\s]+(.+)/i,
    ];

    for (const pattern of patterns) {
      const match = text.match(pattern);
      if (match) {
        const stepNum = parseInt(match[1], 10);
        const instruction = match[2].trim();
        if (stepNum > 0 && instruction) {
          return { stepIndex: stepNum - 1, instruction };
        }
      }
    }
    return null;
  };

  // Detect add/insert/delete step command
  const parseManageCommand = (text: string): { action: "add" | "insert" | "delete"; instruction: string; targetStepIndex?: number } | null => {
    // Delete patterns
    const deletePatterns = [
      /(?:xóa|xoá|delete|remove|bỏ)\s*step\s*(\d+)/i,
    ];
    for (const pattern of deletePatterns) {
      const match = text.match(pattern);
      if (match) {
        return { action: "delete", instruction: text, targetStepIndex: parseInt(match[1], 10) - 1 };
      }
    }

    // Insert patterns (after specific step)
    const insertPatterns = [
      /(?:thêm|chèn|insert|add)\s*(?:step\s*)?(?:sau|after)\s*step\s*(\d+)[:\s]+(.+)/i,
      /(?:chèn|insert)\s*step\s*(?:vào\s*)?(?:sau|after)\s*step\s*(\d+)[:\s]+(.+)/i,
    ];
    for (const pattern of insertPatterns) {
      const match = text.match(pattern);
      if (match) {
        return { action: "insert", instruction: match[2].trim(), targetStepIndex: parseInt(match[1], 10) };
      }
    }

    // Add patterns (at the end)
    const addPatterns = [
      /(?:thêm|add)\s*(?:step\s*)?(?:mới\s*)?[:\s]+(.+)/i,
      /(?:thêm|add)\s*(?:một\s*)?step\s*(.+)/i,
    ];
    for (const pattern of addPatterns) {
      const match = text.match(pattern);
      if (match) {
        return { action: "add", instruction: match[1].trim() };
      }
    }

    return null;
  };

  // Build context
  const buildContext = useCallback(() => {
    if (guideline) {
      const stepsText = guideline.steps
        .map(
          (s, i) =>
            `Step ${i + 1}: ${s.title}\n  Mục tiêu: ${s.goal}\n  Nội dung: ${s.content}`
        )
        .join("\n\n");

      return `Guideline đang tạo: "${guideline.title}"
Mô tả: ${guideline.description}

Các bước:
${stepsText}`;
    }

    return `User đang muốn tạo guideline với yêu cầu: "${prompt}"`;
  }, [guideline, prompt]);

  // Auto-suggest based on context and recent messages
  const suggestions = useMemo(() => {
    const lastUserMsg = [...messages].reverse().find(m => m.role === "user");
    const lastAssistantMsg = [...messages].reverse().find(m => m.role === "assistant");

    // If there was a step edit, suggest related actions
    if (lastAssistantMsg?.stepEdit) {
      const stepNum = lastAssistantMsg.stepEdit.stepIndex + 1;
      const nextStep = stepNum + 1;
      const suggestions = [`Sửa step ${stepNum}: thêm ví dụ`];
      if (guideline && nextStep <= guideline.steps.length) {
        suggestions.push(`Sửa step ${nextStep}: viết ngắn gọn hơn`);
      }
      suggestions.push("Tóm tắt các thay đổi");
      return suggestions;
    }

    // If asking about a step, suggest editing it
    if (lastUserMsg?.content) {
      const stepMatch = lastUserMsg.content.match(/step\s*(\d+)/i);
      if (stepMatch) {
        const stepNum = parseInt(stepMatch[1], 10);
        return [
          `Sửa step ${stepNum}: viết chi tiết hơn`,
          `Sửa step ${stepNum}: thêm code example`,
          `Step ${stepNum} có lỗi gì thường gặp?`,
        ];
      }
    }

    // Default suggestions based on state
    if (guideline) {
      return [
        "Sửa step 1: viết ngắn gọn hơn",
        "Step nào cần cải thiện?",
        `Thêm ví dụ cho step ${Math.min(2, guideline.steps.length)}`,
      ];
    }

    return [
      "Gợi ý chủ đề guideline",
      "Viết prompt tốt hơn",
      "Guideline nên có gì?",
    ];
  }, [messages, guideline]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const editCommand = parseEditCommand(userMessage.content);
      const manageCommand = parseManageCommand(userMessage.content);

      console.log("Chat debug:", {
        hasGuideline: !!guideline,
        stepsCount: guideline?.steps?.length,
        editCommand,
        manageCommand
      });

      // Handle delete step
      if (manageCommand?.action === "delete" && guideline && manageCommand.targetStepIndex !== undefined) {
        const stepIndex = manageCommand.targetStepIndex;
        if (stepIndex >= 0 && stepIndex < guideline.steps.length) {
          const deletedStep = guideline.steps[stepIndex];
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: `🗑️ Xóa Step ${stepIndex + 1}: "${deletedStep.title}"`,
            stepDelete: {
              stepIndex,
              deletedStep: { ...deletedStep },
              applied: false,
            },
          };
          setMessages((prev) => [...prev, assistantMessage]);
        } else {
          setMessages((prev) => [...prev, {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: `Không tìm thấy step ${stepIndex + 1}.`,
          }]);
        }
        setLoading(false);
        return;
      }

      // Handle add/insert step
      if ((manageCommand?.action === "add" || manageCommand?.action === "insert") && guideline) {
        const response = await fetch("/api/manage-steps", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: manageCommand.action,
            guidelineTitle: guideline.title,
            guidelineDescription: guideline.description,
            currentSteps: guideline.steps.map(s => ({ title: s.title, goal: s.goal, content: s.content })),
            instruction: manageCommand.instruction,
            targetStepIndex: manageCommand.targetStepIndex,
          }),
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();

        if (data.step) {
          const newStep: GeneratedStep = {
            title: data.step.title || "",
            goal: data.step.goal || "",
            content: data.step.content || "",
            code: data.step.code || null,
            codeLanguage: data.step.codeLanguage || null,
            common_mistake: data.step.common_mistake || null,
          };

          const insertAfter = data.insertAfter ?? guideline.steps.length;

          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: `➕ Thêm Step mới: "${newStep.title}"\n📍 Vị trí: ${insertAfter === 0 ? "Đầu tiên" : `Sau step ${insertAfter}`}`,
            stepAdd: {
              newStep,
              insertAfter,
              applied: false,
            },
          };

          setMessages((prev) => [...prev, assistantMessage]);
        }
        setLoading(false);
        return;
      }

      // Handle edit step
      if (editCommand && guideline && editCommand.stepIndex < guideline.steps.length) {
        const step = guideline.steps[editCommand.stepIndex];

        // Check if user asks for code edit but step has no code
        const isCodeEditRequest = /code|mã|lệnh|command/i.test(editCommand.instruction);
        if (isCodeEditRequest && !step.code) {
          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: `⚠️ Step ${editCommand.stepIndex + 1} "${step.title}" không có code.\n\nBạn có thể yêu cầu thêm code bằng cách: "sửa step ${editCommand.stepIndex + 1}: thêm code ví dụ"`,
          };
          setMessages((prev) => [...prev, assistantMessage]);
          setLoading(false);
          return;
        }

        console.log("Edit step request:", { stepIndex: editCommand.stepIndex, step, hasCode: !!step.code });
        const response = await fetch("/api/edit-step", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            step: {
              title: step.title,
              goal: step.goal,
              content: step.content,
              code: step.code,
              codeLanguage: step.codeLanguage,
              common_mistake: step.common_mistake,
            },
            instruction: editCommand.instruction,
            guidelineContext: `Guideline: ${guideline.title}\nMô tả: ${guideline.description}`,
          }),
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();

        if (data.step) {
          const newStep: GeneratedStep = {
            ...step,
            title: data.step.title || step.title,
            goal: data.step.goal || step.goal,
            content: data.step.content || step.content,
            code: data.step.code !== undefined ? data.step.code : step.code,
            codeLanguage: data.step.codeLanguage !== undefined ? data.step.codeLanguage : step.codeLanguage,
            common_mistake: data.step.common_mistake !== undefined ? data.step.common_mistake : step.common_mistake,
          };

          const assistantMessage: Message = {
            id: (Date.now() + 1).toString(),
            role: "assistant",
            content: `✏️ Đã chỉnh sửa Step ${editCommand.stepIndex + 1}`,
            stepEdit: {
              stepIndex: editCommand.stepIndex,
              oldStep: { ...step },
              newStep,
              changes: data.changes || "Cập nhật theo yêu cầu",
              applied: false,
            },
          };

          setMessages((prev) => [...prev, assistantMessage]);
          // Auto expand diff
          setExpandedDiffs((prev) => new Set(prev).add(assistantMessage.id));
        }
      } else {
        const context = buildContext();

        const response = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: userMessage.content,
            context: `Bạn là trợ lý AI giúp tạo và chỉnh sửa guideline.

${context}

Nhiệm vụ:
1. Trả lời câu hỏi về nội dung guideline
2. Gợi ý cách cải thiện
3. Giải thích các bước
4. Nếu user muốn sửa step, hướng dẫn họ dùng format: "Sửa step X: yêu cầu chỉnh sửa"`,
            history: messages.map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (!response.ok) throw new Error("API request failed");

        const data = await response.json();

        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.answer || "Xin lỗi, tôi không thể trả lời câu hỏi này.",
        };

        setMessages((prev) => [...prev, assistantMessage]);
      }
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: "Có lỗi xảy ra. Vui lòng thử lại.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleApplyEdit = (msgId: string, stepEdit: { stepIndex: number; newStep: GeneratedStep }) => {
    if (onUpdateStep) {
      onUpdateStep(stepEdit.stepIndex, stepEdit.newStep);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.stepEdit
            ? { ...m, stepEdit: { ...m.stepEdit, applied: true } }
            : m
        )
      );
    }
  };

  const handleRevertEdit = (msgId: string, stepEdit: { stepIndex: number; oldStep: GeneratedStep }) => {
    if (onUpdateStep) {
      onUpdateStep(stepEdit.stepIndex, stepEdit.oldStep);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.stepEdit
            ? { ...m, stepEdit: { ...m.stepEdit, applied: false } }
            : m
        )
      );
    }
  };

  const handleApplyAdd = (msgId: string, stepAdd: { newStep: GeneratedStep; insertAfter: number }) => {
    if (onAddStep) {
      onAddStep(stepAdd.newStep, stepAdd.insertAfter);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.stepAdd
            ? { ...m, stepAdd: { ...m.stepAdd, applied: true } }
            : m
        )
      );
    }
  };

  const handleApplyDelete = (msgId: string, stepDelete: { stepIndex: number }) => {
    if (onDeleteStep) {
      onDeleteStep(stepDelete.stepIndex);
      setMessages((prev) =>
        prev.map((m) =>
          m.id === msgId && m.stepDelete
            ? { ...m, stepDelete: { ...m.stepDelete, applied: true } }
            : m
        )
      );
    }
  };

  const toggleDiff = (msgId: string) => {
    setExpandedDiffs((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(msgId)) {
        newSet.delete(msgId);
      } else {
        newSet.add(msgId);
      }
      return newSet;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      {/* Floating Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-20 right-6 z-[9999] flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 transition-all hover:scale-105"
          aria-label="Mở chat AI hỗ trợ"
        >
          <MessageCircle className="h-6 w-6" />
        </button>
      )}

      {/* Chat Panel */}
      {isOpen && (
        <Card className="fixed bottom-20 right-6 z-[9999] flex h-[520px] w-[400px] flex-col shadow-2xl border-border">
          {/* Header */}
          <div className="flex items-center justify-between border-b p-4 bg-primary text-primary-foreground rounded-t-lg">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5" />
              <span className="font-medium">AI Hỗ trợ</span>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => setIsOpen(false)}
              >
                <Minimize2 className="h-4 w-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="h-8 w-8 text-primary-foreground hover:bg-primary-foreground/20"
                onClick={() => {
                  setIsOpen(false);
                  setMessages([]);
                }}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.length === 0 && (
              <div className="text-center text-muted-foreground py-6">
                <Bot className="h-10 w-10 mx-auto mb-2 opacity-50" />
                <p className="text-sm mb-1">
                  {guideline ? "Hỏi hoặc yêu cầu chỉnh sửa!" : "Cần hỗ trợ viết prompt?"}
                </p>
                {guideline && (
                  <p className="text-xs text-muted-foreground mb-3">
                    VD: &quot;Sửa step 1: viết ngắn gọn hơn&quot;
                  </p>
                )}
              </div>
            )}

            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex-shrink-0 h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary" />
                  </div>
                )}
                <div className="max-w-[85%] space-y-2">
                  <div
                    className={`rounded-lg px-3 py-2 text-sm ${
                      msg.role === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    {msg.content}
                  </div>

                  {/* Step edit diff view */}
                  {msg.stepEdit && (
                    <div className="bg-muted/50 rounded-lg p-2 text-xs space-y-2">
                      {/* Toggle diff button */}
                      <button
                        onClick={() => toggleDiff(msg.id)}
                        className="flex items-center gap-1 text-muted-foreground hover:text-foreground w-full"
                      >
                        {expandedDiffs.has(msg.id) ? (
                          <ChevronUp className="h-3 w-3" />
                        ) : (
                          <ChevronDown className="h-3 w-3" />
                        )}
                        <span>{msg.stepEdit.changes}</span>
                      </button>

                      {/* Expanded diff */}
                      {expandedDiffs.has(msg.id) && (
                        <div className="space-y-2 pt-2 border-t border-border">
                          {/* Before */}
                          <div>
                            <span className="text-red-500 font-medium">- Trước:</span>
                            <p className="text-muted-foreground mt-0.5 line-through">
                              {msg.stepEdit.oldStep.content.slice(0, 150)}
                              {msg.stepEdit.oldStep.content.length > 150 && "..."}
                            </p>
                          </div>
                          {/* After */}
                          <div>
                            <span className="text-green-500 font-medium">+ Sau:</span>
                            <p className="text-foreground mt-0.5">
                              {msg.stepEdit.newStep.content.slice(0, 150)}
                              {msg.stepEdit.newStep.content.length > 150 && "..."}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Action buttons */}
                      {onUpdateStep && (
                        <div className="flex gap-2 pt-1">
                          {!msg.stepEdit.applied ? (
                            <Button
                              size="sm"
                              variant="default"
                              className="gap-1 text-xs h-7"
                              onClick={() => handleApplyEdit(msg.id, msg.stepEdit!)}
                            >
                              <Check className="h-3 w-3" />
                              Áp dụng
                            </Button>
                          ) : (
                            <Button
                              size="sm"
                              variant="outline"
                              className="gap-1 text-xs h-7"
                              onClick={() => handleRevertEdit(msg.id, msg.stepEdit!)}
                            >
                              <Undo2 className="h-3 w-3" />
                              Hoàn tác
                            </Button>
                          )}
                          {msg.stepEdit.applied && (
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Đã áp dụng
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step add view */}
                  {msg.stepAdd && (
                    <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-2 text-xs space-y-2">
                      <div className="text-green-700 dark:text-green-300">
                        <p className="font-medium">{msg.stepAdd.newStep.title}</p>
                        <p className="text-green-600 dark:text-green-400 mt-1">
                          {msg.stepAdd.newStep.content.slice(0, 100)}
                          {msg.stepAdd.newStep.content.length > 100 && "..."}
                        </p>
                      </div>
                      {onAddStep && (
                        <div className="flex gap-2 pt-1">
                          {!msg.stepAdd.applied ? (
                            <Button
                              size="sm"
                              variant="default"
                              className="gap-1 text-xs h-7"
                              onClick={() => handleApplyAdd(msg.id, msg.stepAdd!)}
                            >
                              <Check className="h-3 w-3" />
                              Thêm step này
                            </Button>
                          ) : (
                            <span className="text-xs text-green-600 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Đã thêm
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Step delete view */}
                  {msg.stepDelete && (
                    <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-2 text-xs space-y-2">
                      <div className="text-red-700 dark:text-red-300">
                        <p className="font-medium line-through">{msg.stepDelete.deletedStep.title}</p>
                        <p className="text-red-600 dark:text-red-400 mt-1 line-through">
                          {msg.stepDelete.deletedStep.content.slice(0, 80)}...
                        </p>
                      </div>
                      {onDeleteStep && (
                        <div className="flex gap-2 pt-1">
                          {!msg.stepDelete.applied ? (
                            <Button
                              size="sm"
                              variant="destructive"
                              className="gap-1 text-xs h-7"
                              onClick={() => handleApplyDelete(msg.id, msg.stepDelete!)}
                            >
                              <Trash2 className="h-3 w-3" />
                              Xác nhận xóa
                            </Button>
                          ) : (
                            <span className="text-xs text-red-600 flex items-center gap-1">
                              <Check className="h-3 w-3" /> Đã xóa
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
                {msg.role === "user" && (
                  <div className="flex-shrink-0 h-7 w-7 rounded-full bg-muted flex items-center justify-center">
                    <User className="h-4 w-4" />
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="flex gap-2 justify-start">
                <div className="flex-shrink-0 h-7 w-7 rounded-full bg-primary/10 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-primary" />
                </div>
                <div className="bg-muted rounded-lg px-3 py-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Always visible suggestions */}
          <div className="px-3 py-2 border-t border-border bg-muted/30">
            <div className="flex flex-wrap gap-1.5">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="text-xs px-2.5 py-1 rounded-full bg-background border border-border hover:bg-muted transition-colors truncate max-w-[180px]"
                  title={s}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="border-t p-3">
            <div className="flex gap-2">
              <textarea
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={guideline ? "Sửa step X: ..." : "Nhập câu hỏi..."}
                className="flex-1 resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
                rows={1}
                disabled={loading}
              />
              <Button
                onClick={sendMessage}
                disabled={!input.trim() || loading}
                size="icon"
                className="h-9 w-9"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      )}
    </>
  );
}
