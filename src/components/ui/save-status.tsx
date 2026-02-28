"use client";

import { CheckCircle2, Loader2, Circle } from "lucide-react";

export interface SaveStatusProps {
  status: "saving" | "saved" | "unsaved";
  message: string;
  className?: string;
}

export function SaveStatus({ status, message, className = "" }: SaveStatusProps) {
  return (
    <div className={`flex items-center gap-2 text-sm ${className}`}>
      {status === "saving" && (
        <>
          <Loader2 className="h-4 w-4 animate-spin text-blue-500" />
          <span className="text-blue-600">{message}</span>
        </>
      )}
      {status === "saved" && (
        <>
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <span className="text-green-600">{message}</span>
        </>
      )}
      {status === "unsaved" && (
        <>
          <Circle className="h-4 w-4 text-muted-foreground" />
          <span className="text-muted-foreground">{message}</span>
        </>
      )}
    </div>
  );
}
