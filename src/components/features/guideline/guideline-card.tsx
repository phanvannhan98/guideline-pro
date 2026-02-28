"use client";

import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { GuidelineSummary } from "@/types/guideline";
import {
  Star,
  MoreVertical,
  Pencil,
  Copy,
  Trash2,
  FileDown,
  Clock,
  ListOrdered,
  Video,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface GuidelineCardProps {
  guideline: GuidelineSummary;
  onToggleFavorite?: (id: string) => void;
  onDuplicate?: (id: string) => void;
  onDelete?: (id: string) => void;
  onExport?: (id: string) => void;
}

// Dark mode compatible category colors
const CATEGORY_COLORS: Record<string, string> = {
  tech: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-400 dark:border-blue-800",
  ops: "bg-orange-100 text-orange-700 border-orange-200 dark:bg-orange-900/30 dark:text-orange-400 dark:border-orange-800",
  content: "bg-purple-100 text-purple-700 border-purple-200 dark:bg-purple-900/30 dark:text-purple-400 dark:border-purple-800",
  onboarding: "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
  marketing: "bg-pink-100 text-pink-700 border-pink-200 dark:bg-pink-900/30 dark:text-pink-400 dark:border-pink-800",
  development: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-400 dark:border-indigo-800",
  design: "bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-400 dark:border-cyan-800",
  other: "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-700",
};

export function GuidelineCard({
  guideline,
  onToggleFavorite,
  onDuplicate,
  onDelete,
  onExport,
}: GuidelineCardProps) {
  const categoryColor = CATEGORY_COLORS[guideline.category] || CATEGORY_COLORS.other;

  const handleAction = (e: React.MouseEvent, action: () => void) => {
    e.preventDefault();
    e.stopPropagation();
    action();
  };

  return (
    <Link href={`/guidelines/${guideline.id}`} className="block cursor-pointer">
      <Card className="group hover:shadow-md transition-shadow h-full border-border dark:border-gray-800">
        <CardContent className="p-4">
          <div className="space-y-3">
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-medium text-foreground line-clamp-1">
                    {guideline.title}
                  </h3>
                  {guideline.isFavorite && (
                    <Star className="h-4 w-4 fill-amber-500 text-amber-500 shrink-0" aria-label="Favorited" />
                  )}
                </div>
                {guideline.description && (
                  <p className="text-sm text-muted-foreground line-clamp-2">
                    {guideline.description}
                  </p>
                )}
              </div>

              {/* Actions Menu - Always visible on touch, hover on desktop */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild onClick={(e) => e.preventDefault()}>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-10 w-10 shrink-0 opacity-60 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity focus:opacity-100"
                    aria-label="Open menu"
                  >
                    <MoreVertical className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link href={`/guidelines/${guideline.id}/edit`} className="cursor-pointer">
                      <Pencil className="h-4 w-4 mr-2" />
                      Edit
                    </Link>
                  </DropdownMenuItem>
                  {onToggleFavorite && (
                    <DropdownMenuItem
                      onClick={(e) => handleAction(e, () => onToggleFavorite(guideline.id))}
                      className="cursor-pointer"
                    >
                      <Star className="h-4 w-4 mr-2" />
                      {guideline.isFavorite ? "Unfavorite" : "Favorite"}
                    </DropdownMenuItem>
                  )}
                  {onDuplicate && (
                    <DropdownMenuItem
                      onClick={(e) => handleAction(e, () => onDuplicate(guideline.id))}
                      className="cursor-pointer"
                    >
                      <Copy className="h-4 w-4 mr-2" />
                      Duplicate
                    </DropdownMenuItem>
                  )}
                  {onExport && (
                    <DropdownMenuItem
                      onClick={(e) => handleAction(e, () => onExport(guideline.id))}
                      className="cursor-pointer"
                    >
                      <FileDown className="h-4 w-4 mr-2" />
                      Export
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  {onDelete && (
                    <DropdownMenuItem
                      onClick={(e) => handleAction(e, () => onDelete(guideline.id))}
                      className="text-error-600 dark:text-error-400 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            {/* Stats Row */}
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{guideline.estimated_time}</span>
              </span>
              <span className="flex items-center gap-1">
                <ListOrdered className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{guideline.stepCount} steps</span>
              </span>
              {guideline.hasVideo && (
                <span className="flex items-center gap-1 text-primary-600 dark:text-primary-400">
                  <Video className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Video</span>
                </span>
              )}
            </div>

            {/* Category Badge */}
            <div className="flex flex-wrap gap-2">
              <Badge variant="outline" className={categoryColor}>
                {guideline.category}
              </Badge>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border dark:border-gray-800">
              <span>Updated {new Date(guideline.updatedAt).toLocaleDateString()}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
