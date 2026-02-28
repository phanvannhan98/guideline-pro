import { db } from "./index";
import type { Template, TemplateCategory } from "@/types/template";
import type { Platform } from "@/types/guideline";

// Pre-built templates data
const BUILT_IN_TEMPLATES: Template[] = [
  {
    id: "tpl_tiktok_brand_voice",
    name: "TikTok Brand Voice",
    description: "Define your unique brand voice for TikTok content that resonates with Gen Z audience.",
    category: "brand-voice",
    platform: ["tiktok"],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Brand Personality",
          content: "Describe your brand's core personality traits that will shine through in your TikTok content.",
          order: 1,
        },
        {
          id: "s2",
          type: "dos-donts",
          title: "Tone Guidelines",
          content: "DO: Be authentic, use trending sounds, engage with comments\nDON'T: Be overly promotional, ignore trends, use formal language",
          order: 2,
        },
        {
          id: "s3",
          type: "example",
          title: "Caption Examples",
          content: "Example 1: \"POV: When your morning coffee hits different ☕✨\"\nExample 2: \"No one asked but here's my hot take 🔥\"",
          order: 3,
        },
      ],
    },
    variables: [
      { key: "brandName", label: "Brand Name", type: "text" },
      { key: "targetAudience", label: "Target Audience", type: "text" },
    ],
    isPremium: false,
    popularity: 95,
    tags: ["tiktok", "brand-voice", "gen-z", "social-media"],
  },
  {
    id: "tpl_instagram_content_guide",
    name: "Instagram Content Guidelines",
    description: "Comprehensive content guidelines for Instagram posts, stories, and reels.",
    category: "platform-guide",
    platform: ["instagram"],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Visual Style",
          content: "Define your Instagram aesthetic: color palette, filters, and composition guidelines.",
          order: 1,
        },
        {
          id: "s2",
          type: "checklist",
          title: "Post Checklist",
          content: "- High-quality image (1080x1080 or 1080x1350)\n- Engaging caption with CTA\n- Relevant hashtags (20-30)\n- Location tag\n- Alt text for accessibility",
          order: 2,
        },
        {
          id: "s3",
          type: "list",
          title: "Hashtag Strategy",
          content: "- 5 branded hashtags\n- 10 niche hashtags\n- 10 popular hashtags\n- 5 location hashtags",
          order: 3,
        },
      ],
    },
    variables: [
      { key: "brandColors", label: "Brand Colors", type: "text" },
      { key: "hashtagSet", label: "Core Hashtags", type: "text" },
    ],
    isPremium: false,
    popularity: 92,
    tags: ["instagram", "visual", "hashtags", "content-guide"],
  },
  {
    id: "tpl_youtube_shorts_checklist",
    name: "YouTube Shorts Checklist",
    description: "Pre-upload checklist for YouTube Shorts to maximize reach and engagement.",
    category: "strategy",
    platform: ["youtube"],
    content: {
      sections: [
        {
          id: "s1",
          type: "checklist",
          title: "Pre-Recording",
          content: "- Hook planned for first 1-2 seconds\n- Vertical format (9:16)\n- Good lighting setup\n- Clear audio check\n- Script or outline ready",
          order: 1,
        },
        {
          id: "s2",
          type: "checklist",
          title: "Editing",
          content: "- Duration under 60 seconds\n- Captions added\n- Smooth transitions\n- Background music (royalty-free)\n- End with CTA",
          order: 2,
        },
        {
          id: "s3",
          type: "checklist",
          title: "Upload",
          content: "- Catchy title (under 40 chars)\n- Relevant hashtags (#Shorts included)\n- Custom thumbnail considered\n- Best posting time selected",
          order: 3,
        },
      ],
    },
    variables: [],
    isPremium: false,
    popularity: 88,
    tags: ["youtube", "shorts", "checklist", "video"],
  },
  {
    id: "tpl_linkedin_professional_voice",
    name: "LinkedIn Professional Voice",
    description: "Establish a professional yet engaging voice for LinkedIn content.",
    category: "brand-voice",
    platform: ["linkedin"],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Professional Tone",
          content: "Balance professionalism with authenticity. Share insights, not just achievements.",
          order: 1,
        },
        {
          id: "s2",
          type: "dos-donts",
          title: "Content Guidelines",
          content: "DO: Share industry insights, celebrate team wins, engage thoughtfully\nDON'T: Over-promote, use clickbait, ignore comments",
          order: 2,
        },
        {
          id: "s3",
          type: "example",
          title: "Post Templates",
          content: "Insight Post: \"After 5 years in [industry], here's what I've learned...\"\nStory Post: \"Last week, something happened that changed my perspective...\"",
          order: 3,
        },
      ],
    },
    variables: [
      { key: "industry", label: "Industry", type: "text" },
      { key: "expertise", label: "Area of Expertise", type: "text" },
    ],
    isPremium: false,
    popularity: 85,
    tags: ["linkedin", "professional", "b2b", "thought-leadership"],
  },
  {
    id: "tpl_content_calendar_weekly",
    name: "Weekly Content Calendar",
    description: "Plan your weekly content across all platforms with this structured template.",
    category: "content-calendar",
    platform: ["tiktok", "instagram", "youtube", "linkedin"],
    content: {
      sections: [
        {
          id: "s1",
          type: "table",
          title: "Weekly Schedule",
          content: "Monday: Educational content\nTuesday: Behind-the-scenes\nWednesday: User engagement\nThursday: Product/Service spotlight\nFriday: Fun/Trending content\nSaturday: Community feature\nSunday: Week recap/Planning",
          order: 1,
        },
        {
          id: "s2",
          type: "checklist",
          title: "Weekly Prep",
          content: "- Review last week's analytics\n- Identify trending topics\n- Schedule posts in advance\n- Prepare visual assets\n- Plan engagement time",
          order: 2,
        },
      ],
    },
    variables: [
      { key: "postingFrequency", label: "Posts per Day", type: "select", options: ["1", "2", "3", "4+"] },
    ],
    isPremium: false,
    popularity: 90,
    tags: ["calendar", "planning", "schedule", "organization"],
  },
  {
    id: "tpl_hashtag_strategy",
    name: "Hashtag Strategy Guide",
    description: "Develop a comprehensive hashtag strategy for maximum reach.",
    category: "strategy",
    platform: ["instagram", "tiktok", "twitter"],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Hashtag Categories",
          content: "Organize hashtags into: Branded, Niche, Popular, Location, and Campaign-specific categories.",
          order: 1,
        },
        {
          id: "s2",
          type: "list",
          title: "Research Process",
          content: "1. Analyze competitor hashtags\n2. Use hashtag research tools\n3. Check hashtag popularity\n4. Test and measure performance\n5. Update monthly",
          order: 2,
        },
        {
          id: "s3",
          type: "table",
          title: "Hashtag Sets",
          content: "Set A (High reach): 500K+ posts\nSet B (Medium reach): 100K-500K posts\nSet C (Niche): 10K-100K posts\nSet D (Micro): Under 10K posts",
          order: 3,
        },
      ],
    },
    variables: [],
    isPremium: false,
    popularity: 82,
    tags: ["hashtags", "reach", "discovery", "seo"],
  },
  {
    id: "tpl_brand_voice_general",
    name: "General Brand Voice",
    description: "Universal brand voice template adaptable for any platform.",
    category: "brand-voice",
    platform: [],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Brand Mission",
          content: "Define your brand's core mission and how it translates to content.",
          order: 1,
        },
        {
          id: "s2",
          type: "list",
          title: "Voice Attributes",
          content: "- Primary tone (e.g., friendly, professional)\n- Secondary tone (e.g., witty, informative)\n- Communication style\n- Vocabulary preferences",
          order: 2,
        },
        {
          id: "s3",
          type: "dos-donts",
          title: "Voice Guidelines",
          content: "DO: Be consistent, authentic, audience-focused\nDON'T: Use jargon, be inconsistent, ignore feedback",
          order: 3,
        },
        {
          id: "s4",
          type: "example",
          title: "Voice Examples",
          content: "Formal: \"We are pleased to announce...\"\nCasual: \"Guess what? We've got exciting news!\"\nYour voice: [Add your example]",
          order: 4,
        },
      ],
    },
    variables: [
      { key: "brandName", label: "Brand Name", type: "text" },
      { key: "primaryTone", label: "Primary Tone", type: "select", options: ["Professional", "Friendly", "Casual", "Bold", "Witty"] },
    ],
    isPremium: false,
    popularity: 87,
    tags: ["brand-voice", "universal", "tone", "personality"],
  },
  {
    id: "tpl_content_calendar_monthly",
    name: "Monthly Content Calendar",
    description: "Plan your entire month of content with themes and campaigns.",
    category: "content-calendar",
    platform: ["tiktok", "instagram", "youtube", "linkedin"],
    content: {
      sections: [
        {
          id: "s1",
          type: "text",
          title: "Monthly Theme",
          content: "Define your overarching theme for the month that ties all content together.",
          order: 1,
        },
        {
          id: "s2",
          type: "table",
          title: "Weekly Breakdown",
          content: "Week 1: Awareness content\nWeek 2: Educational content\nWeek 3: Engagement focus\nWeek 4: Conversion content",
          order: 2,
        },
        {
          id: "s3",
          type: "checklist",
          title: "Monthly Review",
          content: "- Content performance analysis\n- Top performing posts\n- Audience growth metrics\n- Engagement rate trends\n- Lessons learned",
          order: 3,
        },
      ],
    },
    variables: [
      { key: "monthlyTheme", label: "Monthly Theme", type: "text" },
    ],
    isPremium: false,
    popularity: 84,
    tags: ["calendar", "monthly", "planning", "strategy"],
  },
];

export const templatesRepository = {
  async getAll(): Promise<Template[]> {
    // First, check if templates exist in DB
    const dbTemplates = await db.templates.toArray();

    if (dbTemplates.length === 0) {
      // Seed with built-in templates
      await db.templates.bulkAdd(BUILT_IN_TEMPLATES);
      return BUILT_IN_TEMPLATES;
    }

    return dbTemplates;
  },

  async getById(id: string): Promise<Template | undefined> {
    return db.templates.get(id);
  },

  async getByCategory(category: TemplateCategory): Promise<Template[]> {
    return db.templates.where("category").equals(category).toArray();
  },

  async getByPlatform(platform: Platform): Promise<Template[]> {
    const all = await this.getAll();
    return all.filter((t) => t.platform && t.platform.includes(platform));
  },

  async search(query: string): Promise<Template[]> {
    const lowerQuery = query.toLowerCase();
    const all = await this.getAll();
    return all.filter(
      (t) =>
        t.name.toLowerCase().includes(lowerQuery) ||
        t.description.toLowerCase().includes(lowerQuery) ||
        t.tags.some((tag) => tag.toLowerCase().includes(lowerQuery))
    );
  },

  async getFeatured(limit: number = 4): Promise<Template[]> {
    const all = await this.getAll();
    return all
      .sort((a, b) => b.popularity - a.popularity)
      .slice(0, limit);
  },

  async getCategories(): Promise<{ category: TemplateCategory; count: number }[]> {
    const all = await this.getAll();
    const counts = new Map<TemplateCategory, number>();

    for (const template of all) {
      counts.set(template.category, (counts.get(template.category) || 0) + 1);
    }

    return Array.from(counts.entries()).map(([category, count]) => ({
      category,
      count,
    }));
  },

  async seedIfEmpty(): Promise<void> {
    const count = await db.templates.count();
    if (count === 0) {
      await db.templates.bulkAdd(BUILT_IN_TEMPLATES);
    }
  },
};
