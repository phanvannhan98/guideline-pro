import { prisma } from "./prisma";
import type {
  Guideline,
  CreateGuidelineInput,
  UpdateGuidelineInput,
  GuidelineCategory,
  GuidelineSummary,
  GuidelineProgress,
  StepStatus,
  GuidelineStep,
} from "@/types/guideline";

// Helper to convert Prisma model to Guideline type
function toGuideline(
  guideline: {
    id: string;
    title: string;
    description: string;
    category: string;
    estimatedTime: string;
    tags: string[];
    metadata: unknown;
    createdAt: Date;
    updatedAt: Date;
  },
  steps: {
    id: string;
    title: string;
    goal: string;
    content: string;
    code: string | null;
    codeLanguage: string | null;
    commonMistake: string | null;
    durationFrames: number;
    order: number;
    media: unknown;
    attachments: unknown;
  }[]
): Guideline {
  return {
    id: guideline.id,
    title: guideline.title,
    description: guideline.description,
    category: guideline.category as GuidelineCategory,
    estimated_time: guideline.estimatedTime,
    tags: guideline.tags,
    metadata: guideline.metadata as Guideline["metadata"],
    createdAt: guideline.createdAt,
    updatedAt: guideline.updatedAt,
    steps: steps.map((s) => ({
      id: s.id,
      title: s.title,
      goal: s.goal,
      content: s.content,
      code: s.code,
      codeLanguage: s.codeLanguage || undefined,
      common_mistake: s.commonMistake,
      duration_frames: s.durationFrames,
      order: s.order,
      media: s.media as GuidelineStep["media"],
      attachments: s.attachments as GuidelineStep["attachments"],
    })),
  };
}

export const guidelinesRepository = {
  async create(input: CreateGuidelineInput): Promise<Guideline> {
    const guideline = await prisma.guideline.create({
      data: {
        title: input.title,
        description: input.description,
        category: input.category,
        estimatedTime: input.estimated_time,
        tags: input.tags || [],
        steps: {
          create: input.steps.map((step, index) => ({
            title: step.title,
            goal: step.goal,
            content: step.content,
            code: step.code,
            codeLanguage: step.codeLanguage,
            commonMistake: step.common_mistake,
            durationFrames: step.duration_frames || 120,
            order: index,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            media: step.media as any,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            attachments: step.attachments as any,
          })),
        },
      },
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
    });

    return toGuideline(guideline, guideline.steps);
  },

  async getById(id: string): Promise<Guideline | undefined> {
    const guideline = await prisma.guideline.findUnique({
      where: { id },
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!guideline) return undefined;
    return toGuideline(guideline, guideline.steps);
  },

  async getAll(): Promise<Guideline[]> {
    const guidelines = await prisma.guideline.findMany({
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return guidelines.map((g: { id: string; title: string; description: string; category: string; estimatedTime: string; tags: string[]; metadata: unknown; createdAt: Date; updatedAt: Date; steps: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }[] }) => toGuideline(g, g.steps));
  },

  async getAllSummaries(): Promise<GuidelineSummary[]> {
    const guidelines = await prisma.guideline.findMany({
      orderBy: { updatedAt: "desc" },
    });

    return guidelines.map((g: { id: string; title: string; description: string; category: string; estimatedTime: string; metadata: unknown; updatedAt: Date }) => {
      const metadata = g.metadata as { hasVideo?: boolean; isFavorite?: boolean };
      return {
        id: g.id,
        title: g.title,
        description: g.description,
        category: g.category as GuidelineCategory,
        estimated_time: g.estimatedTime,
        stepCount: 0, // Will be counted separately if needed
        hasVideo: metadata?.hasVideo || false,
        isFavorite: metadata?.isFavorite || false,
        updatedAt: g.updatedAt,
      };
    });
  },

  async getByCategory(category: GuidelineCategory): Promise<Guideline[]> {
    const guidelines = await prisma.guideline.findMany({
      where: { category },
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return guidelines.map((g: { id: string; title: string; description: string; category: string; estimatedTime: string; tags: string[]; metadata: unknown; createdAt: Date; updatedAt: Date; steps: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }[] }) => toGuideline(g, g.steps));
  },

  async getFavorites(): Promise<Guideline[]> {
    const guidelines = await prisma.guideline.findMany({
      where: {
        metadata: {
          path: ["isFavorite"],
          equals: true,
        },
      },
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
      orderBy: { updatedAt: "desc" },
    });

    return guidelines.map((g: { id: string; title: string; description: string; category: string; estimatedTime: string; tags: string[]; metadata: unknown; createdAt: Date; updatedAt: Date; steps: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }[] }) => toGuideline(g, g.steps));
  },

  async search(query: string): Promise<Guideline[]> {
    // Search in guidelines
    const titleMatch = await prisma.guideline.findMany({
      where: {
        OR: [
          { title: { contains: query, mode: "insensitive" } },
          { description: { contains: query, mode: "insensitive" } },
        ],
      },
      include: {
        steps: { orderBy: { order: "asc" } },
      },
    });

    // Search in tags
    const tagMatch = await prisma.guideline.findMany({
      where: {
        tags: { hasSome: [query] },
      },
      include: {
        steps: { orderBy: { order: "asc" } },
      },
    });

    // Search in steps
    const stepMatch = await prisma.guideline.findMany({
      where: {
        steps: {
          some: {
            OR: [
              { title: { contains: query, mode: "insensitive" } },
              { goal: { contains: query, mode: "insensitive" } },
            ],
          },
        },
      },
      include: {
        steps: { orderBy: { order: "asc" } },
      },
    });

    // Combine and deduplicate
    const all = [...titleMatch, ...tagMatch, ...stepMatch];
    const seen = new Set<string>();
    const unique = all.filter((g: { id: string; title: string; description: string; category: string; estimatedTime: string; tags: string[]; metadata: unknown; createdAt: Date; updatedAt: Date; steps: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }[] }) => {
      if (seen.has(g.id)) return false;
      seen.add(g.id);
      return true;
    });

    return unique.map((g: { id: string; title: string; description: string; category: string; estimatedTime: string; tags: string[]; metadata: unknown; createdAt: Date; updatedAt: Date; steps: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }[] }) => toGuideline(g, g.steps));
  },

  async update(
    id: string,
    updates: UpdateGuidelineInput
  ): Promise<Guideline | undefined> {
    const existing = await prisma.guideline.findUnique({
      where: { id },
      include: { steps: true },
    });

    if (!existing) return undefined;

    // Delete existing steps if updating steps
    if (updates.steps) {
      await prisma.guidelineStep.deleteMany({
        where: { guidelineId: id },
      });
    }

    const guideline = await prisma.guideline.update({
      where: { id },
      data: {
        ...(updates.title && { title: updates.title }),
        ...(updates.description && { description: updates.description }),
        ...(updates.category && { category: updates.category }),
        ...(updates.estimated_time && { estimatedTime: updates.estimated_time }),
        ...(updates.tags && { tags: updates.tags }),
        ...(updates.metadata && { metadata: updates.metadata }),
        ...(updates.steps && {
          steps: {
            create: updates.steps.map((step, index) => ({
              title: step.title,
              goal: step.goal,
              content: step.content,
              code: step.code,
              codeLanguage: step.codeLanguage,
              commonMistake: step.common_mistake,
              durationFrames: step.duration_frames || 120,
              order: index,
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              media: step.media as any,
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              attachments: step.attachments as any,
            })),
          },
        }),
      },
      include: {
        steps: {
          orderBy: { order: "asc" },
        },
      },
    });

    return toGuideline(guideline, guideline.steps);
  },

  async toggleFavorite(id: string): Promise<Guideline | undefined> {
    const guideline = await prisma.guideline.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    if (!guideline) return undefined;

    const currentMetadata = guideline.metadata as { isFavorite?: boolean };
    const isFavorite = currentMetadata?.isFavorite || false;
    await prisma.guideline.update({
      where: { id },
      data: {
        metadata: {
          ...currentMetadata,
          isFavorite: !isFavorite,
        },
      },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    // Fetch updated guideline
    const updated = await prisma.guideline.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    return updated ? toGuideline(updated, updated.steps) : undefined;
  },

  async setHasVideo(id: string, hasVideo: boolean, videoUrl?: string): Promise<void> {
    const guideline = await prisma.guideline.findUnique({ where: { id } });
    if (!guideline) return;

    const currentMetadata = guideline.metadata as { hasVideo?: boolean; videoUrl?: string };
    await prisma.guideline.update({
      where: { id },
      data: {
        metadata: {
          ...currentMetadata,
          hasVideo,
          videoUrl,
        },
      },
    });
  },

  async incrementViewCount(id: string): Promise<void> {
    const guideline = await prisma.guideline.findUnique({ where: { id } });
    if (!guideline) return;

    const currentMetadata = guideline.metadata as { viewCount?: number; lastViewedAt?: Date };
    await prisma.guideline.update({
      where: { id },
      data: {
        metadata: {
          ...currentMetadata,
          viewCount: (currentMetadata?.viewCount || 0) + 1,
          lastViewedAt: new Date(),
        },
      },
    });
  },

  async delete(id: string): Promise<void> {
    await prisma.guideline.delete({ where: { id } });
  },

  async deleteMultiple(ids: string[]): Promise<void> {
    await prisma.guideline.deleteMany({
      where: { id: { in: ids } },
    });
  },

  async fork(id: string): Promise<Guideline | undefined> {
    const original = await prisma.guideline.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    if (!original) return undefined;

    const forked = await prisma.guideline.create({
      data: {
        title: `${original.title} (Copy)`,
        description: original.description,
        category: original.category,
        estimatedTime: original.estimatedTime,
        tags: [...original.tags],
        metadata: {
          isFavorite: false,
          viewCount: 0,
          hasVideo: false,
          forkedFrom: id,
        },
        steps: {
          create: original.steps.map((step: { id: string; title: string; goal: string; content: string; code: string | null; codeLanguage: string | null; commonMistake: string | null; durationFrames: number; order: number; media: unknown; attachments: unknown; }) => ({
            title: step.title,
            goal: step.goal,
            content: step.content,
            code: step.code,
            codeLanguage: step.codeLanguage,
            commonMistake: step.commonMistake,
            durationFrames: step.durationFrames,
            order: step.order,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            media: step.media as unknown as any,
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            attachments: step.attachments as unknown as any,
          })),
        },
      },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    return toGuideline(forked, forked.steps);
  },

  generateShareId(): string {
    return Math.random().toString(36).substring(2, 8);
  },

  async makePublic(id: string): Promise<string | undefined> {
    const guideline = await prisma.guideline.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    if (!guideline) return undefined;

    const currentMetadata = guideline.metadata as { shareId?: string; isPublic?: boolean };
    const shareId = currentMetadata?.shareId || this.generateShareId();

    await prisma.guideline.update({
      where: { id },
      data: {
        metadata: {
          ...currentMetadata,
          isPublic: true,
          shareId,
        },
      },
    });

    return shareId;
  },

  async makePrivate(id: string): Promise<void> {
    const guideline = await prisma.guideline.findUnique({ where: { id } });
    if (!guideline) return;

    const currentMetadata = guideline.metadata as { isPublic?: boolean };
    await prisma.guideline.update({
      where: { id },
      data: {
        metadata: {
          ...currentMetadata,
          isPublic: false,
        },
      },
    });
  },

  async getByShareId(shareId: string): Promise<Guideline | undefined> {
    const guidelines = await prisma.guideline.findMany({
      where: {
        metadata: {
          path: ["shareId"],
          equals: shareId,
        },
      },
      include: { steps: { orderBy: { order: "asc" } } },
    });

    // Also check isPublic flag
    for (const g of guidelines) {
      const metadata = g.metadata as { isPublic?: boolean };
      if (metadata?.isPublic === true) {
        return toGuideline(g, g.steps);
      }
    }

    return undefined;
  },

  async getCount(): Promise<number> {
    return prisma.guideline.count();
  },

  async getCountByCategory(): Promise<Record<GuidelineCategory, number>> {
    const guidelines = await prisma.guideline.findMany();
    const counts: Record<string, number> = {};

    for (const g of guidelines) {
      counts[g.category] = (counts[g.category] || 0) + 1;
    }

    return counts as Record<GuidelineCategory, number>;
  },
};

// Progress tracking repository
export const progressRepository = {
  async getProgress(guidelineId: string): Promise<GuidelineProgress | undefined> {
    const progress = await prisma.guidelineProgress.findUnique({
      where: { guidelineId },
    });

    if (!progress) return undefined;

    return {
      guidelineId: progress.guidelineId,
      stepsProgress: progress.stepsProgress as Record<string, StepStatus>,
      currentStepId: progress.currentStepId,
      startedAt: progress.startedAt,
      completedAt: progress.completedAt || undefined,
    };
  },

  async startGuideline(guidelineId: string, firstStepId: string): Promise<GuidelineProgress> {
    const progress = await prisma.guidelineProgress.create({
      data: {
        guidelineId,
        stepsProgress: { [firstStepId]: "in_progress" },
        currentStepId: firstStepId,
      },
    });

    return {
      guidelineId: progress.guidelineId,
      stepsProgress: progress.stepsProgress as Record<string, StepStatus>,
      currentStepId: progress.currentStepId,
      startedAt: progress.startedAt,
    };
  },

  async updateStepStatus(
    guidelineId: string,
    stepId: string,
    status: StepStatus
  ): Promise<GuidelineProgress | undefined> {
    const existing = await prisma.guidelineProgress.findUnique({
      where: { guidelineId },
    });

    if (!existing) return undefined;

    const currentProgress = existing.stepsProgress as Record<string, StepStatus>;
    const updated = await prisma.guidelineProgress.update({
      where: { guidelineId },
      data: {
        stepsProgress: {
          ...currentProgress,
          [stepId]: status,
        },
        currentStepId: status === "in_progress" ? stepId : existing.currentStepId,
      },
    });

    return {
      guidelineId: updated.guidelineId,
      stepsProgress: updated.stepsProgress as Record<string, StepStatus>,
      currentStepId: updated.currentStepId,
      startedAt: updated.startedAt,
    };
  },

  async completeStep(
    guidelineId: string,
    stepId: string,
    nextStepId: string | null
  ): Promise<GuidelineProgress | undefined> {
    const existing = await prisma.guidelineProgress.findUnique({
      where: { guidelineId },
    });

    if (!existing) return undefined;

    const currentProgress = existing.stepsProgress as Record<string, StepStatus>;
    const updatedStepsProgress: Record<string, StepStatus> = {
      ...currentProgress,
      [stepId]: "completed",
    };

    if (nextStepId) {
      updatedStepsProgress[nextStepId] = "in_progress";
    }

    const updated = await prisma.guidelineProgress.update({
      where: { guidelineId },
      data: {
        stepsProgress: updatedStepsProgress,
        currentStepId: nextStepId,
        completedAt: nextStepId ? null : new Date(),
      },
    });

    return {
      guidelineId: updated.guidelineId,
      stepsProgress: updated.stepsProgress as Record<string, StepStatus>,
      currentStepId: updated.currentStepId,
      startedAt: updated.startedAt,
      completedAt: updated.completedAt || undefined,
    };
  },

  async resetProgress(guidelineId: string): Promise<void> {
    await prisma.guidelineProgress.delete({
      where: { guidelineId },
    });
  },

  async isCompleted(guidelineId: string): Promise<boolean> {
    const progress = await prisma.guidelineProgress.findUnique({
      where: { guidelineId },
    });
    return progress?.completedAt !== null;
  },
};
