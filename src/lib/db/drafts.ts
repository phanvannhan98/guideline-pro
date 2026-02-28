import { db, type Draft } from "./index";
import type { Guideline } from "@/types/guideline";

export const draftsRepository = {
  /**
   * Save a draft for editing a guideline
   */
  async saveDraft(
    guidelineId: string,
    data: Partial<Guideline>,
    type: "edit" | "new" = "edit"
  ): Promise<void> {
    await db.drafts.put({
      id: guidelineId,
      type,
      data,
      savedAt: new Date(),
    });
  },

  /**
   * Get a draft by guideline id
   */
  async getDraft(guidelineId: string): Promise<Draft | undefined> {
    return db.drafts.get(guidelineId);
  },

  /**
   * Delete a draft (after successful save)
   */
  async deleteDraft(guidelineId: string): Promise<void> {
    await db.drafts.delete(guidelineId);
  },

  /**
   * Check if a draft exists and is newer than the saved version
   */
  async hasDraft(guidelineId: string, lastSavedAt?: Date): Promise<boolean> {
    const draft = await db.drafts.get(guidelineId);
    if (!draft) return false;
    if (!lastSavedAt) return true;
    return draft.savedAt > lastSavedAt;
  },

  /**
   * Get all drafts
   */
  async getAllDrafts(): Promise<Draft[]> {
    return db.drafts.toArray();
  },

  /**
   * Clear old drafts (older than 7 days)
   */
  async clearOldDrafts(): Promise<void> {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    await db.drafts.where("savedAt").below(sevenDaysAgo).delete();
  },
};
