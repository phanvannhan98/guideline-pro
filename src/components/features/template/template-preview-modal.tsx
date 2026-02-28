"use client"

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { Template } from "@/types/template"
import { FileText, Star } from "lucide-react"

interface TemplatePreviewModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  template: Template | null
  onUseTemplate?: (template: Template) => void
}

export function TemplatePreviewModal({
  open,
  onOpenChange,
  template,
  onUseTemplate,
}: TemplatePreviewModalProps) {
  if (!template) return null

  const handleUseTemplate = () => {
    if (onUseTemplate) {
      onUseTemplate(template)
    }
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[700px] max-h-[80vh]">
        <DialogHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <DialogTitle className="text-2xl">{template.name}</DialogTitle>
              <DialogDescription className="mt-2">
                {template.description}
              </DialogDescription>
            </div>
            {template.isPremium && (
              <Badge variant="default" className="bg-gradient-to-r from-yellow-500 to-orange-500">
                <Star className="h-3 w-3 mr-1" />
                Premium
              </Badge>
            )}
          </div>

          {/* Metadata */}
          <div className="flex flex-wrap gap-2 mt-4">
            <Badge variant="outline">{template.category}</Badge>
            {template.platform && template.platform.length > 0 && (
              <>
                {template.platform.map((p) => (
                  <Badge key={p} variant="secondary" className="capitalize">
                    {p}
                  </Badge>
                ))}
              </>
            )}
            {template.tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                #{tag}
              </Badge>
            ))}
          </div>
        </DialogHeader>

        {/* Preview Content */}
        <ScrollArea className="max-h-[400px] rounded-md border border-border p-6">
          <div className="space-y-6">
            {template.content.sections.map((section, index) => (
              <div key={section.id || index} className="space-y-2">
                <h3 className="text-lg font-semibold text-foreground">
                  {section.title}
                </h3>
                <div className="prose prose-sm dark:prose-invert max-w-none">
                  <p className="text-muted-foreground whitespace-pre-wrap">
                    {section.content}
                  </p>
                </div>
                {index < template.content.sections.length - 1 && (
                  <hr className="my-4 border-border" />
                )}
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Variables Info */}
        {template.variables && template.variables.length > 0 && (
          <div className="rounded-lg bg-blue-50 dark:bg-blue-900/30 p-4">
            <p className="text-sm font-medium text-blue-900 dark:text-blue-400 mb-2">
              Customizable Fields:
            </p>
            <div className="flex flex-wrap gap-2">
              {template.variables.map((variable) => (
                <code
                  key={variable.key}
                  className="px-2 py-1 bg-card rounded text-xs text-blue-700 dark:text-blue-400 border border-blue-200 dark:border-blue-800"
                >
                  {variable.label}
                </code>
              ))}
            </div>
          </div>
        )}

        <DialogFooter className="gap-2">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button onClick={handleUseTemplate} className="gap-2">
            <FileText className="h-4 w-4" />
            Use This Template
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
