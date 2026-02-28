/**
 * Guideline Platform - Type Definitions
 * Based on requirements for step-based journey guidelines
 */

// Category for guidelines - supports any domain
export type GuidelineCategory =
  | "tech"
  | "ops"
  | "content"
  | "onboarding"
  | "marketing"
  | "development"
  | "design"
  | "other";

// Step status for tracking progress
export type StepStatus = "pending" | "in_progress" | "completed";

/**
 * Media attachment for a step
 */
export interface StepMedia {
  type: "image" | "video" | "gif";
  url: string;
  caption?: string;
}

/**
 * File attachment for a step
 */
export interface StepAttachment {
  id: string;
  name: string;
  type: string; // MIME type
  url: string; // Can be data URL or external URL
  size?: number;
}

/**
 * A single step in a guideline journey
 */
export interface GuidelineStep {
  id: string;
  title: string;
  goal: string;
  content: string;
  code: string | null;
  codeLanguage?: string; // Language for syntax highlighting (e.g., "yaml", "bash", "javascript")
  common_mistake: string | null;
  duration_frames: number; // For video generation (60 frames = 1 second at 60fps)
  order: number;
  media?: StepMedia; // Optional image/video/gif
  attachments?: StepAttachment[]; // Optional file attachments
}

/**
 * Step with runtime progress state
 */
export interface StepWithProgress extends GuidelineStep {
  status: StepStatus;
  completedAt?: Date;
}

/**
 * Guideline metadata
 */
export interface GuidelineMetadata {
  isFavorite: boolean;
  viewCount: number;
  lastViewedAt?: Date;
  hasVideo: boolean;
  videoUrl?: string;
  forkedFrom?: string; // ID of the original guideline if this is a fork
  isPublic?: boolean; // Whether the guideline is publicly shareable
  shareId?: string; // Short ID for public sharing
}

/**
 * Main Guideline entity
 * Represents a complete journey to achieve a specific goal
 */
export interface Guideline {
  id: string;
  title: string;
  description: string;
  category: GuidelineCategory;
  estimated_time: string; // e.g., "10 phút", "30 phút"
  steps: GuidelineStep[];
  metadata: GuidelineMetadata;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

/**
 * Input for creating a new guideline
 */
export interface CreateGuidelineInput {
  title: string;
  description: string;
  category: GuidelineCategory;
  estimated_time: string;
  steps: Omit<GuidelineStep, "id" | "order">[];
  tags?: string[];
}

/**
 * Input for updating an existing guideline
 */
export interface UpdateGuidelineInput {
  title?: string;
  description?: string;
  category?: GuidelineCategory;
  estimated_time?: string;
  steps?: GuidelineStep[];
  tags?: string[];
  metadata?: Partial<GuidelineMetadata>;
}

/**
 * User progress on a guideline
 */
export interface GuidelineProgress {
  guidelineId: string;
  stepsProgress: Record<string, StepStatus>;
  currentStepId: string | null;
  startedAt: Date;
  completedAt?: Date;
}

/**
 * Summary for guideline cards
 */
export interface GuidelineSummary {
  id: string;
  title: string;
  description: string;
  category: GuidelineCategory;
  estimated_time: string;
  stepCount: number;
  hasVideo: boolean;
  isFavorite: boolean;
  updatedAt: Date;
}

// Legacy types for backward compatibility during migration
export type Platform =
  | "tiktok"
  | "instagram"
  | "youtube"
  | "linkedin"
  | "twitter"
  | "facebook";

export type GuidelineType =
  | "brand-voice"
  | "content-checklist"
  | "hashtag-strategy"
  | "content-template"
  | "custom";

export type SectionType =
  | "text"
  | "list"
  | "table"
  | "code"
  | "example"
  | "dos-donts"
  | "checklist";

export interface Section {
  id: string;
  type: SectionType;
  title: string;
  content: string;
  order: number;
  metadata?: Record<string, unknown>;
}

export interface GuidelineContent {
  sections: Section[];
}
