import type { Platform } from "./guideline";

export type ContentType = "video" | "image" | "carousel" | "story" | "text" | "live";

export type ChecklistCategoryType =
  | "pre-post"
  | "quality"
  | "seo"
  | "engagement"
  | "accessibility"
  | "technical"
  | "post-publishing";

export interface ChecklistCategory {
  id: string;
  name: string;
  type: ChecklistCategoryType;
  order: number;
  description?: string;
}

export interface ChecklistItem {
  id: string;
  categoryId: string;
  text: string;
  description?: string;
  order: number;
  isChecked?: boolean;
  note?: string;
  required?: boolean;
  link?: string; // Optional link to documentation/help
}

export interface ChecklistTemplate {
  id: string;
  name: string;
  description: string;
  platform: Platform | Platform[];
  contentType: ContentType | ContentType[];
  categories: ChecklistCategory[];
  items: ChecklistItem[];
  tags: string[];
  isBuiltIn: boolean;
  isPremium?: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChecklistInstance {
  id: string;
  templateId: string;
  name: string;
  platform: Platform;
  contentType: ContentType;
  items: ChecklistItem[]; // Items with checked state and notes
  completedCount: number;
  totalCount: number;
  progress: number; // 0-100
  createdAt: Date;
  updatedAt: Date;
  completedAt?: Date;
  metadata: {
    contentTitle?: string;
    contentUrl?: string;
    notes?: string;
  };
}

export interface ChecklistStats {
  total: number;
  completed: number;
  inProgress: number;
  byPlatform: Record<Platform, number>;
  byContentType: Record<ContentType, number>;
}
