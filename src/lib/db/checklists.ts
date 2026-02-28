import { db } from "./index";
import type { ChecklistTemplate, ChecklistInstance, ChecklistItem, ContentType } from "@/types/checklist";
import type { Platform } from "@/types/guideline";

function generateId(): string {
  return `chk_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function generateItemId(): string {
  return `item_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
}

// Load built-in templates from JSON files
async function loadBuiltInTemplates(): Promise<ChecklistTemplate[]> {
  const templateFiles = [
    '/data/checklists/tiktok-video.json',
    '/data/checklists/instagram-reel.json',
    '/data/checklists/instagram-post.json',
    '/data/checklists/youtube-shorts.json',
    '/data/checklists/linkedin-post.json',
    '/data/checklists/seo-universal.json',
    '/data/checklists/accessibility.json',
  ];

  const templates: ChecklistTemplate[] = [];

  for (const file of templateFiles) {
    try {
      const response = await fetch(file);
      if (response.ok) {
        const template = await response.json();
        const now = new Date();
        templates.push({
          ...template,
          createdAt: now,
          updatedAt: now,
        });
      }
    } catch (error) {
      console.error(`Failed to load template ${file}:`, error);
    }
  }

  return templates;
}

export const checklistTemplatesRepository = {
  async getAll(): Promise<ChecklistTemplate[]> {
    return db.checklists.where("isTemplate").equals(1).toArray() as Promise<ChecklistTemplate[]>;
  },

  async getById(id: string): Promise<ChecklistTemplate | undefined> {
    const result = await db.checklists.get(id);
    if (result && 'isBuiltIn' in result) {
      return result as ChecklistTemplate;
    }
    return undefined;
  },

  async getByPlatform(platform: Platform): Promise<ChecklistTemplate[]> {
    const all = await this.getAll();
    return all.filter(t => {
      if (Array.isArray(t.platform)) {
        return t.platform.includes(platform);
      }
      return t.platform === platform;
    });
  },

  async getByContentType(contentType: ContentType): Promise<ChecklistTemplate[]> {
    const all = await this.getAll();
    return all.filter(t => {
      if (Array.isArray(t.contentType)) {
        return t.contentType.includes(contentType);
      }
      return t.contentType === contentType;
    });
  },

  async create(data: Omit<ChecklistTemplate, "id" | "createdAt" | "updatedAt" | "isBuiltIn">): Promise<ChecklistTemplate> {
    const now = new Date();
    const template: ChecklistTemplate = {
      ...data,
      id: generateId(),
      isBuiltIn: false,
      createdAt: now,
      updatedAt: now,
    };
    await db.checklists.add(template);
    return template;
  },

  async update(id: string, data: Partial<Omit<ChecklistTemplate, "id" | "createdAt" | "isBuiltIn">>): Promise<void> {
    await db.checklists.update(id, {
      ...data,
      updatedAt: new Date(),
    });
  },

  async delete(id: string): Promise<void> {
    // Don't allow deleting built-in templates
    const template = await this.getById(id);
    if (template?.isBuiltIn) {
      throw new Error("Cannot delete built-in templates");
    }
    await db.checklists.delete(id);
  },

  async seedBuiltInTemplates(): Promise<void> {
    const existingCount = await db.checklists.where({ isBuiltIn: true }).count();

    if (existingCount === 0) {
      const templates = await loadBuiltInTemplates();
      if (templates.length > 0) {
        await db.checklists.bulkAdd(templates);
      }
    }
  },
};

export const checklistInstancesRepository = {
  async getAll(): Promise<ChecklistInstance[]> {
    return db.checklists.where("isTemplate").equals(0).toArray() as Promise<ChecklistInstance[]>;
  },

  async getById(id: string): Promise<ChecklistInstance | undefined> {
    const result = await db.checklists.get(id);
    if (result && !('isBuiltIn' in result)) {
      return result as ChecklistInstance;
    }
    return undefined;
  },

  async getByPlatform(platform: Platform): Promise<ChecklistInstance[]> {
    const all = await this.getAll();
    return all.filter(instance => instance.platform === platform);
  },

  async getInProgress(): Promise<ChecklistInstance[]> {
    const all = await this.getAll();
    return all.filter(instance => instance.progress > 0 && instance.progress < 100);
  },

  async getCompleted(): Promise<ChecklistInstance[]> {
    const all = await this.getAll();
    return all.filter(instance => instance.progress === 100);
  },

  async createFromTemplate(templateId: string, customName?: string): Promise<ChecklistInstance> {
    const template = await checklistTemplatesRepository.getById(templateId);
    if (!template) {
      throw new Error(`Template with id ${templateId} not found`);
    }

    const now = new Date();
    const items = template.items.map(item => ({
      ...item,
      id: generateItemId(),
      isChecked: false,
      note: undefined,
    }));

    const totalCount = items.length;
    const completedCount = 0;

    const instance: ChecklistInstance = {
      id: generateId(),
      templateId: template.id,
      name: customName || template.name,
      platform: Array.isArray(template.platform) ? template.platform[0] : template.platform,
      contentType: Array.isArray(template.contentType) ? template.contentType[0] : template.contentType,
      items,
      completedCount,
      totalCount,
      progress: 0,
      createdAt: now,
      updatedAt: now,
      metadata: {},
    };

    await db.checklists.add(instance);
    return instance;
  },

  async update(id: string, data: Partial<Omit<ChecklistInstance, "id" | "createdAt" | "templateId">>): Promise<void> {
    await db.checklists.update(id, {
      ...data,
      updatedAt: new Date(),
    });
  },

  async toggleItem(checklistId: string, itemId: string): Promise<void> {
    const instance = await this.getById(checklistId);
    if (!instance) {
      throw new Error(`Checklist instance with id ${checklistId} not found`);
    }

    const items = instance.items.map(item =>
      item.id === itemId ? { ...item, isChecked: !item.isChecked } : item
    );

    const completedCount = items.filter(item => item.isChecked).length;
    const progress = Math.round((completedCount / items.length) * 100);
    const completedAt = progress === 100 ? new Date() : instance.completedAt;

    await this.update(checklistId, {
      items,
      completedCount,
      progress,
      completedAt,
    });
  },

  async updateItemNote(checklistId: string, itemId: string, note: string): Promise<void> {
    const instance = await this.getById(checklistId);
    if (!instance) {
      throw new Error(`Checklist instance with id ${checklistId} not found`);
    }

    const items = instance.items.map(item =>
      item.id === itemId ? { ...item, note } : item
    );

    await this.update(checklistId, { items });
  },

  async addCustomItem(checklistId: string, item: Omit<ChecklistItem, "id" | "order">): Promise<void> {
    const instance = await this.getById(checklistId);
    if (!instance) {
      throw new Error(`Checklist instance with id ${checklistId} not found`);
    }

    const newItem: ChecklistItem = {
      ...item,
      id: generateItemId(),
      order: instance.items.length,
      isChecked: false,
    };

    const items = [...instance.items, newItem];
    const totalCount = items.length;

    await this.update(checklistId, { items, totalCount });
  },

  async removeItem(checklistId: string, itemId: string): Promise<void> {
    const instance = await this.getById(checklistId);
    if (!instance) {
      throw new Error(`Checklist instance with id ${checklistId} not found`);
    }

    const items = instance.items
      .filter(item => item.id !== itemId)
      .map((item, index) => ({ ...item, order: index }));

    const totalCount = items.length;
    const completedCount = items.filter(item => item.isChecked).length;
    const progress = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    await this.update(checklistId, { items, totalCount, completedCount, progress });
  },

  async reorderItems(checklistId: string, itemIds: string[]): Promise<void> {
    const instance = await this.getById(checklistId);
    if (!instance) {
      throw new Error(`Checklist instance with id ${checklistId} not found`);
    }

    const itemsMap = new Map(instance.items.map(item => [item.id, item]));
    const items = itemIds
      .map(id => itemsMap.get(id))
      .filter((item): item is ChecklistItem => item !== undefined)
      .map((item, index) => ({ ...item, order: index }));

    await this.update(checklistId, { items });
  },

  async delete(id: string): Promise<void> {
    await db.checklists.delete(id);
  },

  async getStats(): Promise<{
    total: number;
    completed: number;
    inProgress: number;
  }> {
    const all = await this.getAll();
    return {
      total: all.length,
      completed: all.filter(c => c.progress === 100).length,
      inProgress: all.filter(c => c.progress > 0 && c.progress < 100).length,
    };
  },
};
