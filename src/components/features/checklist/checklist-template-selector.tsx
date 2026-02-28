"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { ChecklistTemplate } from "@/types/checklist";
import { ChevronRight, FileCheck } from "lucide-react";

interface ChecklistTemplateSelectorProps {
  templates: ChecklistTemplate[];
  onSelectTemplate: (templateId: string) => void;
  loading?: boolean;
}

export function ChecklistTemplateSelector({
  templates,
  onSelectTemplate,
  loading = false,
}: ChecklistTemplateSelectorProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <Card key={i} className="animate-pulse">
            <CardHeader>
              <div className="h-5 w-3/4 bg-muted rounded" />
              <div className="h-4 w-1/2 bg-muted rounded mt-2" />
            </CardHeader>
            <CardContent>
              <div className="h-16 bg-muted rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  if (templates.length === 0) {
    return (
      <Card>
        <CardContent className="py-12 text-center">
          <FileCheck className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <h3 className="text-lg font-semibold mb-2">No Templates Available</h3>
          <p className="text-sm text-muted-foreground">
            Checklist templates will appear here once they are loaded.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {templates.map((template) => {
        const platformArray = Array.isArray(template.platform)
          ? template.platform
          : [template.platform];
        const contentTypeArray = Array.isArray(template.contentType)
          ? template.contentType
          : [template.contentType];

        return (
          <Card
            key={template.id}
            className="group hover:shadow-lg hover:border-primary/50 transition-all cursor-pointer"
            onClick={() => onSelectTemplate(template.id)}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg flex items-center gap-2">
                    {template.name}
                    {template.isBuiltIn && (
                      <Badge variant="secondary" className="text-xs">
                        Built-in
                      </Badge>
                    )}
                  </CardTitle>
                  <CardDescription>{template.description}</CardDescription>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
            </CardHeader>

            <CardContent className="space-y-3">
              {/* Platforms */}
              <div className="flex flex-wrap gap-2">
                {platformArray.map((platform) => (
                  <Badge key={platform} variant="outline" className="capitalize">
                    {platform}
                  </Badge>
                ))}
              </div>

              {/* Content Types */}
              <div className="flex flex-wrap gap-2">
                {contentTypeArray.map((type) => (
                  <Badge key={type} className="text-xs capitalize">
                    {type}
                  </Badge>
                ))}
              </div>

              {/* Stats */}
              <div className="flex items-center gap-4 text-xs text-muted-foreground pt-2 border-t">
                <span>{template.items.length} items</span>
                <span>•</span>
                <span>{template.categories.length} categories</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
