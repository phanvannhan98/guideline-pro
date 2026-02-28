import type { Platform } from "./guideline";
import type { GuidelineContent } from "./guideline";

export type TemplateCategory =
  | "brand-voice"
  | "content-calendar"
  | "platform-guide"
  | "strategy";

export interface TemplateVariable {
  key: string;
  label: string;
  type: "text" | "select" | "color";
  defaultValue?: string;
  options?: string[];
}

export interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  platform?: Platform[];
  previewImage?: string;
  content: GuidelineContent;
  variables: TemplateVariable[];
  isPremium: boolean;
  popularity: number;
  tags: string[];
}
