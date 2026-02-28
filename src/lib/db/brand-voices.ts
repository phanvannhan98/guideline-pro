import { db, type BrandVoice } from "./index";
import type { TonePreset, PersonalityTrait, VoiceAttributes, VoiceGuidelines, QuizResults } from "@/types/brand-voice";

function generateId(): string {
  return `bv_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;
}

export interface CreateBrandVoiceInput {
  brandName: string;
  description?: string;
  tone: TonePreset[];
  personality: PersonalityTrait[];
  keywords: string[];
  attributes: VoiceAttributes;
  guidelines: VoiceGuidelines;
  quizResults?: QuizResults;
}

export const brandVoicesRepository = {
  async create(input: CreateBrandVoiceInput): Promise<BrandVoice> {
    const now = new Date();
    const brandVoice: BrandVoice = {
      id: generateId(),
      userId: undefined,
      brandName: input.brandName,
      description: input.description,
      tone: input.tone,
      personality: input.personality,
      keywords: input.keywords,
      attributes: input.attributes,
      guidelines: input.guidelines,
      quizResults: input.quizResults,
      createdAt: now,
      updatedAt: now,
      metadata: {
        isFavorite: false,
        linkedGuidelineIds: [],
      },
    };

    await db.brandVoices.add(brandVoice);
    return brandVoice;
  },

  async getById(id: string): Promise<BrandVoice | undefined> {
    return db.brandVoices.get(id);
  },

  async getAll(): Promise<BrandVoice[]> {
    return db.brandVoices.orderBy("updatedAt").reverse().toArray();
  },

  async update(
    id: string,
    updates: Partial<Omit<BrandVoice, "id" | "createdAt">>
  ): Promise<BrandVoice | undefined> {
    await db.brandVoices.update(id, {
      ...updates,
      updatedAt: new Date(),
    });
    return db.brandVoices.get(id);
  },

  async delete(id: string): Promise<void> {
    await db.brandVoices.delete(id);
  },

  async getCount(): Promise<number> {
    return db.brandVoices.count();
  },

  async toggleFavorite(id: string): Promise<void> {
    const brandVoice = await db.brandVoices.get(id);
    if (!brandVoice) {
      throw new Error(`Brand voice with id ${id} not found`);
    }

    await db.brandVoices.update(id, {
      metadata: {
        ...brandVoice.metadata,
        isFavorite: !brandVoice.metadata.isFavorite,
      },
      updatedAt: new Date(),
    });
  },

  async linkGuideline(brandVoiceId: string, guidelineId: string): Promise<void> {
    const brandVoice = await db.brandVoices.get(brandVoiceId);
    if (!brandVoice) {
      throw new Error(`Brand voice with id ${brandVoiceId} not found`);
    }

    const linkedIds = brandVoice.metadata.linkedGuidelineIds || [];
    if (!linkedIds.includes(guidelineId)) {
      await db.brandVoices.update(brandVoiceId, {
        metadata: {
          ...brandVoice.metadata,
          linkedGuidelineIds: [...linkedIds, guidelineId],
        },
        updatedAt: new Date(),
      });
    }
  },

  async unlinkGuideline(brandVoiceId: string, guidelineId: string): Promise<void> {
    const brandVoice = await db.brandVoices.get(brandVoiceId);
    if (!brandVoice) {
      throw new Error(`Brand voice with id ${brandVoiceId} not found`);
    }

    const linkedIds = brandVoice.metadata.linkedGuidelineIds || [];
    await db.brandVoices.update(brandVoiceId, {
      metadata: {
        ...brandVoice.metadata,
        linkedGuidelineIds: linkedIds.filter(id => id !== guidelineId),
      },
      updatedAt: new Date(),
    });
  },
};
