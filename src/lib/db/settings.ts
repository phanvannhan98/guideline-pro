import { db, type UserSettings } from "./index";

function createDefaultSettings(): UserSettings {
  return {
    id: "user_settings",
    theme: "system",
    recentGuidelines: [],
    recentTemplates: [],
    favoriteGuidelines: [],
    favoriteTemplates: [],
    updatedAt: new Date(),
  };
}

export const settingsRepository = {
  async get(): Promise<UserSettings> {
    const settings = await db.settings.get("user_settings");
    if (!settings) {
      const defaultSettings = createDefaultSettings();
      await db.settings.add(defaultSettings);
      return defaultSettings;
    }
    return settings;
  },

  async update(
    updates: Partial<Omit<UserSettings, "id">>
  ): Promise<UserSettings> {
    const current = await this.get();
    const updated = {
      ...current,
      ...updates,
      updatedAt: new Date(),
    };
    await db.settings.put(updated);
    return updated;
  },

  async setTheme(theme: "light" | "dark" | "system"): Promise<void> {
    await this.update({ theme });
  },

  async setDefaultPlatform(platform: string): Promise<void> {
    await this.update({ defaultPlatform: platform });
  },

  async addRecentTemplate(templateId: string): Promise<void> {
    const settings = await this.get();
    const recent = settings.recentTemplates.filter((id: string) => id !== templateId);
    recent.unshift(templateId);
    await this.update({ recentTemplates: recent.slice(0, 10) });
  },

  async toggleFavoriteTemplate(templateId: string): Promise<boolean> {
    const settings = await this.get();
    const isFavorite = settings.favoriteTemplates.includes(templateId);

    if (isFavorite) {
      await this.update({
        favoriteTemplates: settings.favoriteTemplates.filter(
          (id: string) => id !== templateId
        ),
      });
      return false;
    } else {
      await this.update({
        favoriteTemplates: [...settings.favoriteTemplates, templateId],
      });
      return true;
    }
  },
};
