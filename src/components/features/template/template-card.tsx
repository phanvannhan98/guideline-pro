"use client"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import type { Template } from "@/types/template"
import { FileText, Eye, Star, TrendingUp } from "lucide-react"

interface TemplateCardProps {
  template: Template
  onPreview?: (template: Template) => void
  onUse?: (template: Template) => void
}

const CATEGORY_COLORS: Record<string, string> = {
  "brand-voice": "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400",
  "content-calendar": "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
  "platform-guide": "bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400",
  "strategy": "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
}

export function TemplateCard({ template, onPreview, onUse }: TemplateCardProps) {
  const categoryColor = CATEGORY_COLORS[template.category] || "bg-muted text-muted-foreground"

  return (
    <Card className="group hover:shadow-lg transition-all duration-200 hover:-translate-y-1 h-full flex flex-col">
      <CardHeader className="space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-lg text-foreground line-clamp-2 mb-1">
              {template.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2">
              {template.description}
            </p>
          </div>
          {template.isPremium && (
            <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 shrink-0">
              <Star className="h-3 w-3 mr-1" />
              Pro
            </Badge>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className={categoryColor}>
            {template.category.replace("-", " ")}
          </Badge>
          {template.platform && template.platform.length > 0 && (
            <Badge variant="outline" className="capitalize">
              {template.platform.length === 1
                ? template.platform[0]
                : `${template.platform.length} platforms`}
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="flex-1">
        <div className="space-y-2">
          {template.variables && template.variables.length > 0 && (
            <div className="text-xs text-muted-foreground">
              <span className="font-medium">{template.variables.length}</span> customizable fields
            </div>
          )}

          {template.popularity > 0 && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <TrendingUp className="h-3 w-3" />
              <span>{template.popularity} uses</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex gap-2 pt-4 border-t border-border">
        {onPreview && (
          <Button
            variant="outline"
            size="sm"
            onClick={() => onPreview(template)}
            className="flex-1 gap-2"
          >
            <Eye className="h-4 w-4" />
            Preview
          </Button>
        )}
        {onUse && (
          <Button
            size="sm"
            onClick={() => onUse(template)}
            className="flex-1 gap-2"
          >
            <FileText className="h-4 w-4" />
            Use Template
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}
