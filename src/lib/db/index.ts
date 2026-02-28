import Dexie, { type EntityTable } from "dexie";
import type { Guideline, GuidelineProgress } from "@/types/guideline";
import type { Template } from "@/types/template";
import type { BrandVoice } from "@/types/brand-voice";
import type { ChecklistTemplate, ChecklistInstance } from "@/types/checklist";

export interface UserSettings {
  id: string;
  theme: "light" | "dark" | "system";
  defaultCategory?: string;
  defaultPlatform?: string;
  recentGuidelines: string[];
  recentTemplates: string[];
  favoriteGuidelines: string[];
  favoriteTemplates: string[];
  updatedAt: Date;
}

export interface Draft {
  id: string; // Same as guideline id for edit drafts, or "new" for new guidelines
  type: "edit" | "new";
  data: Partial<Guideline>;
  savedAt: Date;
}

type ChecklistUnion = ChecklistTemplate | ChecklistInstance;

const db = new Dexie("GuidelinePlatform") as Dexie & {
  guidelines: EntityTable<Guideline, "id">;
  guidelineProgress: EntityTable<GuidelineProgress, "guidelineId">;
  templates: EntityTable<Template, "id">;
  brandVoices: EntityTable<BrandVoice, "id">;
  checklists: EntityTable<ChecklistUnion, "id">;
  settings: EntityTable<UserSettings, "id">;
  drafts: EntityTable<Draft, "id">;
};

// Version 5: Added drafts table for auto-save
db.version(5).stores({
  guidelines:
    "id, title, category, estimated_time, createdAt, updatedAt, *tags, metadata.isFavorite, metadata.hasVideo",
  guidelineProgress: "guidelineId, currentStepId, startedAt, completedAt",
  templates: "id, name, category, *platform, isPremium, popularity, *tags",
  brandVoices: "id, brandName, createdAt, updatedAt, *tone, *personality, metadata.isFavorite",
  checklists: "id, name, *platform, *contentType, isTemplate, createdAt, updatedAt",
  settings: "id",
  drafts: "id, type, savedAt",
});

export { db };
export type { BrandVoice, ChecklistTemplate, ChecklistInstance };
