"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {
  FileText,
  FileDown,
  Loader2,
  Copy,
  Printer,
} from "lucide-react"
import { toast } from "@/hooks/use-toast"
import type { Guideline } from "@/types/guideline"
import {
  exportToHTMLFile,
  exportToMarkdown,
  downloadText,
  copyToClipboard,
} from "@/lib/utils/export"

interface ExportDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  guideline: Guideline
}

type ExportFormat = "html" | "markdown"

export function ExportDialog({
  open,
  onOpenChange,
  guideline,
}: ExportDialogProps) {
  const [loading, setLoading] = useState(false)
  const [selectedFormat, setSelectedFormat] = useState<ExportFormat | null>(null)

  const handleExport = async (format: ExportFormat) => {
    setLoading(true)
    setSelectedFormat(format)

    try {
      const filename = `${guideline.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}`

      switch (format) {
        case "html": {
          exportToHTMLFile(guideline, `${filename}.html`)
          toast({
            title: "HTML exported successfully",
            description: `${filename}.html has been downloaded`,
            variant: "success",
          })
          break
        }

        case "markdown": {
          const markdown = exportToMarkdown(guideline)
          downloadText(markdown, `${filename}.md`)
          toast({
            title: "Markdown exported successfully",
            description: `${filename}.md has been downloaded`,
            variant: "success",
          })
          break
        }
      }

      // Close dialog after short delay
      setTimeout(() => {
        onOpenChange(false)
      }, 1500)
    } catch (err) {
      console.error("Export failed:", err)
      const errorMessage = err instanceof Error
        ? err.message
        : "An unknown error occurred while exporting"
      toast({
        title: "Export failed",
        description: errorMessage,
        variant: "error",
      })
    } finally {
      setLoading(false)
      setSelectedFormat(null)
    }
  }

  const handlePrint = async () => {
    try {
      // Open print dialog - this will show the formatted HTML
      (await import("@/lib/utils/export")).exportAndPrint(guideline)
      toast({
        title: "Print dialog opened",
        description: "Choose 'Save as PDF' in the print dialog",
        variant: "success",
      })
    } catch {
      toast({
        title: "Print failed",
        description: "Could not open print dialog",
        variant: "error",
      })
    }
  }

  const handleCopyMarkdown = async () => {
    try {
      const markdown = exportToMarkdown(guideline)
      await copyToClipboard(markdown)
      toast({
        title: "Copied!",
        description: "Markdown content copied to clipboard",
        variant: "success",
      })
    } catch (err) {
      const errorMessage = err instanceof Error
        ? err.message
        : "Could not copy to clipboard"
      toast({
        title: "Copy failed",
        description: errorMessage,
        variant: "error",
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Export Guideline</DialogTitle>
          <DialogDescription>
            Choose a format to export &quot;{guideline.title}&quot;
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          {/* Export Options */}
          <div className="space-y-3">
            <Label>Export Formats</Label>

            {/* Print to PDF */}
            <button
              onClick={handlePrint}
              disabled={loading}
              className="w-full flex items-center gap-4 p-4 border border-border rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 dark:bg-red-900/30">
                <Printer className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Print / Save as PDF</p>
                <p className="text-sm text-muted-foreground">
                  Open print dialog with formatted document
                </p>
              </div>
            </button>

            {/* HTML Export */}
            <button
              onClick={() => handleExport("html")}
              disabled={loading}
              className="w-full flex items-center gap-4 p-4 border border-border rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-orange-100 dark:bg-orange-900/30">
                <FileText className="h-6 w-6 text-orange-600 dark:text-orange-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Export as HTML</p>
                <p className="text-sm text-muted-foreground">
                  Standalone HTML file with styles
                </p>
              </div>
              {loading && selectedFormat === "html" && (
                <Loader2 className="h-5 w-5 animate-spin text-primary-500" />
              )}
            </button>

            {/* Markdown Export */}
            <button
              onClick={() => handleExport("markdown")}
              disabled={loading}
              className="w-full flex items-center gap-4 p-4 border border-border rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                <FileDown className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Export as Markdown</p>
                <p className="text-sm text-muted-foreground">Plain text with formatting</p>
              </div>
              {loading && selectedFormat === "markdown" && (
                <Loader2 className="h-5 w-5 animate-spin text-primary-500" />
              )}
            </button>

            {/* Copy to Clipboard */}
            <button
              onClick={handleCopyMarkdown}
              disabled={loading}
              className="w-full flex items-center gap-4 p-4 border border-border rounded-lg hover:border-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/30 transition-colors text-left disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                <Copy className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div className="flex-1">
                <p className="font-medium text-foreground">Copy to Clipboard</p>
                <p className="text-sm text-muted-foreground">Copy as markdown text</p>
              </div>
            </button>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
