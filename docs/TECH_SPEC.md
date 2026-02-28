# Technical Specification - Content Creator Hub

## 1. SYSTEM ARCHITECTURE

### 1.1 Architecture Overview
```
┌─────────────────────────────────────────────────────┐
│                   Client Browser                     │
│  ┌───────────────────────────────────────────────┐  │
│  │          Next.js 14 App (React 18)            │  │
│  │                                                │  │
│  │  ┌──────────────┐      ┌──────────────┐      │  │
│  │  │   UI Layer   │◄────►│ State Layer  │      │  │
│  │  │  (Components)│      │   (Hooks)    │      │  │
│  │  └──────────────┘      └──────────────┘      │  │
│  │         ▲                      ▲              │  │
│  │         │                      │              │  │
│  │         ▼                      ▼              │  │
│  │  ┌──────────────┐      ┌──────────────┐      │  │
│  │  │ Utils Layer  │      │ Storage Layer│      │  │
│  │  │  (Helpers)   │      │ (IndexedDB)  │      │  │
│  │  └──────────────┘      └──────────────┘      │  │
│  └───────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

### 1.2 Architecture Principles
- **Client-Side Only**: No backend, all data stored locally
- **Component-Based**: Reusable, composable components
- **Type-Safe**: TypeScript throughout
- **Performance First**: Code splitting, lazy loading, optimizations
- **Accessibility First**: WCAG 2.1 AA compliance
- **Progressive Enhancement**: Works without JS (basic content)

---

## 1.3 IMPORTANT TECHNICAL CONSIDERATIONS

### 1.3.1 Language Support (i18n)
- **MVP**: English only
- **Future**: Vietnamese support planned
- **Text Analysis**: Current algorithms (Flesch-Kincaid readability) only work for English
- **PDF Export**: Default fonts may not support Vietnamese characters - need embedded fonts
- **Hashtag Extraction**: Regex patterns may need adjustment for non-Latin characters

### 1.3.2 Static Export Limitations
Since using `output: 'export'` (static site):
- ❌ No API routes available
- ❌ No server-side middleware
- ❌ No dynamic server rendering
- ✅ Can deploy to any static hosting (Vercel, Netlify, GitHub Pages)

**Share Feature Clarification**:
- "Shareable links" will encode guideline data in URL parameters (base64)
- Limited by URL length (~2000 chars) - only works for small guidelines
- Alternative: Export as file and share manually
- Full sharing requires backend (future enhancement)

### 1.3.3 Storage Limits
- **IndexedDB**: ~50MB typical browser limit (varies by browser)
- **LocalStorage**: ~5MB limit
- **Recommendation**: Implement storage quota checker, warn users at 80% capacity
- **Backup**: Encourage regular JSON exports for data safety

---

## 2. TECHNOLOGY STACK

### 2.1 Core Framework
```json
{
  "framework": "Next.js 14.x",
  "react": "18.x",
  "typescript": "5.x",
  "node": ">=18.x"
}
```

> **Note**: Using stable versions (Next.js 14, React 18) instead of bleeding-edge (Next.js 15, React 19) for production stability. Can upgrade when stable releases are available.

### 2.2 Styling & UI
```json
{
  "styling": "Tailwind CSS 3.4.x",
  "components": "shadcn/ui (Radix UI)",
  "icons": "lucide-react",
  "animations": "framer-motion (optional)",
  "fonts": "next/font (Google Fonts)"
}
```

> **Note**: Tailwind 3.4.x is the current stable version. Tailwind 4.x is still in development.

### 2.3 Data & Storage
```json
{
  "database": "IndexedDB (via Dexie.js 4.x)",
  "fallback": "LocalStorage",
  "validation": "Zod",
  "state": "React hooks (useState, useReducer, useContext)"
}
```

### 2.4 Export & Generation
```json
{
  "pdf": "jsPDF + html2canvas",
  "markdown": "Custom generator",
  "images": "html2canvas",
  "clipboard": "Navigator Clipboard API"
}
```

### 2.5 Development Tools
```json
{
  "linting": "ESLint 9.x",
  "formatting": "Prettier",
  "git_hooks": "Husky + lint-staged",
  "testing": "Jest + React Testing Library (optional Phase 5)"
}
```

### 2.6 Deployment
```json
{
  "hosting": "Vercel (recommended)",
  "alternative": "Netlify / Cloudflare Pages",
  "ci_cd": "GitHub Actions (optional)",
  "domain": "Custom domain (optional)"
}
```

---

## 3. PROJECT STRUCTURE

### 3.1 Directory Structure
```
content-creator-hub/
├── .github/                    # GitHub configs
├── .husky/                     # Git hooks
├── public/                     # Static assets
│   ├── images/
│   │   ├── logos/
│   │   ├── illustrations/
│   │   └── platform-icons/
│   ├── templates/              # Pre-built template JSONs
│   └── favicon/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Landing page
│   │   ├── dashboard/
│   │   │   ├── page.tsx
│   │   │   └── layout.tsx
│   │   ├── templates/
│   │   │   ├── page.tsx
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── create/
│   │   │   └── page.tsx
│   │   ├── edit/
│   │   │   └── [id]/
│   │   │       └── page.tsx
│   │   ├── tools/
│   │   │   ├── page.tsx
│   │   │   ├── caption-analyzer/
│   │   │   ├── hashtag-builder/
│   │   │   ├── schedule-optimizer/
│   │   │   └── brand-voice-quiz/
│   │   ├── resources/
│   │   │   └── page.tsx
│   │   └── settings/
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   │   ├── button.tsx
│   │   │   ├── card.tsx
│   │   │   ├── dialog.tsx
│   │   │   ├── input.tsx
│   │   │   ├── toast.tsx
│   │   │   └── ...
│   │   ├── layout/             # Layout components
│   │   │   ├── header.tsx
│   │   │   ├── footer.tsx
│   │   │   ├── sidebar.tsx
│   │   │   └── navigation.tsx
│   │   ├── features/           # Feature components
│   │   │   ├── guideline/
│   │   │   │   ├── guideline-card.tsx
│   │   │   │   ├── guideline-editor.tsx
│   │   │   │   ├── guideline-preview.tsx
│   │   │   │   └── guideline-list.tsx
│   │   │   ├── template/
│   │   │   │   ├── template-card.tsx
│   │   │   │   ├── template-browser.tsx
│   │   │   │   └── template-preview.tsx
│   │   │   ├── brand-voice/
│   │   │   │   ├── quiz.tsx
│   │   │   │   ├── configurator.tsx
│   │   │   │   └── result-display.tsx
│   │   │   ├── checklist/
│   │   │   │   ├── checklist-builder.tsx
│   │   │   │   └── checklist-item.tsx
│   │   │   └── tools/
│   │   │       ├── caption-analyzer.tsx
│   │   │       ├── hashtag-builder.tsx
│   │   │       └── schedule-optimizer.tsx
│   │   └── shared/             # Shared components
│   │       ├── platform-icon.tsx
│   │       ├── loading-skeleton.tsx
│   │       ├── empty-state.tsx
│   │       └── error-boundary.tsx
│   ├── lib/
│   │   ├── storage/            # Storage layer
│   │   │   ├── db.ts           # Dexie setup
│   │   │   ├── guideline-store.ts
│   │   │   ├── template-store.ts
│   │   │   └── settings-store.ts
│   │   ├── utils/              # Utility functions
│   │   │   ├── cn.ts           # classNames utility
│   │   │   ├── date.ts
│   │   │   ├── export.ts
│   │   │   ├── validation.ts
│   │   │   └── text-analysis.ts
│   │   ├── constants/          # Constants
│   │   │   ├── platforms.ts
│   │   │   ├── templates.ts
│   │   │   └── defaults.ts
│   │   └── hooks/              # Custom hooks
│   │       ├── use-guidelines.ts
│   │       ├── use-local-storage.ts
│   │       ├── use-debounce.ts
│   │       └── use-media-query.ts
│   ├── types/
│   │   ├── guideline.ts
│   │   ├── template.ts
│   │   ├── brand-voice.ts
│   │   ├── checklist.ts
│   │   └── platform.ts
│   └── styles/
│       └── globals.css
├── .env.local
├── .eslintrc.json
├── .gitignore
├── .prettierrc
├── next.config.js
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

---

## 4. DATA MODELS

### 4.1 Core Entities

#### Guideline
```typescript
interface Guideline {
  id: string;                    // UUID v4
  title: string;
  description?: string;
  type: GuidelineType;
  platform?: Platform[];         // Multiple platforms
  content: GuidelineContent;
  metadata: GuidelineMetadata;
  createdAt: Date;
  updatedAt: Date;
  tags: string[];
}

type GuidelineType =
  | 'brand-voice'
  | 'content-checklist'
  | 'hashtag-strategy'
  | 'content-template'
  | 'custom';

interface GuidelineContent {
  sections: Section[];
}

interface Section {
  id: string;
  type: SectionType;
  title: string;
  content: string;              // Markdown or rich text
  order: number;
  metadata?: Record<string, any>;
}

type SectionType =
  | 'text'
  | 'list'
  | 'table'
  | 'code'
  | 'example'
  | 'dos-donts'
  | 'checklist';

interface GuidelineMetadata {
  templateId?: string;           // If created from template
  color?: string;                // Brand color
  isFavorite: boolean;
  lastViewedAt?: Date;
  viewCount: number;
}
```

#### Template
```typescript
interface Template {
  id: string;
  name: string;
  description: string;
  category: TemplateCategory;
  platform?: Platform[];
  previewImage?: string;
  content: GuidelineContent;     // Pre-filled content
  variables: TemplateVariable[]; // Customizable fields
  isPremium: boolean;            // For future use
  popularity: number;            // Usage count
  tags: string[];
}

type TemplateCategory =
  | 'brand-voice'
  | 'content-calendar'
  | 'platform-guide'
  | 'strategy';

interface TemplateVariable {
  key: string;                   // e.g., {{brand_name}}
  label: string;
  type: 'text' | 'select' | 'color';
  defaultValue?: string;
  options?: string[];            // For select type
}
```

#### BrandVoice
```typescript
interface BrandVoice {
  id: string;
  guidelineId?: string;          // Link to guideline
  personality: PersonalityTrait[];
  tone: ToneAttributes;
  keywords: string[];
  vocabulary: Vocabulary;
  examples: BrandVoiceExample[];
  quizResults?: QuizResults;
  createdAt: Date;
  updatedAt: Date;
}

type PersonalityTrait =
  | 'professional'
  | 'friendly'
  | 'casual'
  | 'bold'
  | 'witty'
  | 'empathetic'
  | 'authoritative'
  | 'playful';

interface ToneAttributes {
  formality: number;             // 1-5 scale
  enthusiasm: number;            // 1-5 scale
  humor: number;                 // 1-5 scale
  directness: number;            // 1-5 scale
}

interface Vocabulary {
  preferred: string[];           // Words to use
  avoid: string[];               // Words to avoid
  branded: string[];             // Brand-specific terms
}

interface BrandVoiceExample {
  context: string;               // e.g., "Product launch"
  good: string;                  // Example in brand voice
  bad?: string;                  // Counter-example
}

interface QuizResults {
  answers: Record<string, string>;
  scores: Record<PersonalityTrait, number>;
  recommendations: string[];
}
```

#### Checklist
```typescript
interface Checklist {
  id: string;
  name: string;
  platform: Platform;
  contentType: ContentType;
  items: ChecklistItem[];
  isTemplate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

type ContentType =
  | 'video'
  | 'image'
  | 'carousel'
  | 'story'
  | 'text-post';

interface ChecklistItem {
  id: string;
  text: string;
  category: ChecklistCategory;
  isRequired: boolean;
  isChecked: boolean;
  notes?: string;
  order: number;
}

type ChecklistCategory =
  | 'pre-post'
  | 'quality'
  | 'seo'
  | 'engagement'
  | 'accessibility'
  | 'legal';
```

#### Platform
```typescript
type Platform =
  | 'tiktok'
  | 'instagram'
  | 'youtube'
  | 'linkedin'
  | 'twitter'
  | 'facebook';

interface PlatformSpecs {
  platform: Platform;
  video: VideoSpecs;
  image: ImageSpecs;
  text: TextSpecs;
  bestTimes: BestTime[];
  algorithm: AlgorithmTips;
}

interface VideoSpecs {
  maxLength: number;             // seconds
  minLength?: number;
  aspectRatios: string[];        // e.g., ["9:16", "16:9"]
  maxSize: number;               // MB
  formats: string[];             // e.g., ["mp4", "mov"]
}

interface ImageSpecs {
  dimensions: {
    width: number;
    height: number;
  }[];
  maxSize: number;
  formats: string[];
}

interface TextSpecs {
  maxLength: number;             // characters
  maxHashtags?: number;
  supportsMarkdown: boolean;
}

interface BestTime {
  day: string;
  hours: number[];
  engagement: 'high' | 'medium' | 'low';
}

interface AlgorithmTips {
  priority: string[];            // What algorithm prioritizes
  avoid: string[];               // What hurts reach
  bestPractices: string[];
}
```

#### UserSettings
```typescript
interface UserSettings {
  id: 'user-settings';           // Singleton
  preferences: {
    defaultPlatform?: Platform;
    defaultView: 'grid' | 'list';
    theme: 'light' | 'dark' | 'system';
    exportFormat: 'pdf' | 'markdown' | 'image';
  };
  onboarding: {
    completed: boolean;
    currentStep?: number;
    skipped: boolean;
  };
  storage: {
    lastBackup?: Date;
    autoBackup: boolean;
  };
  updatedAt: Date;
}
```

### 4.2 IndexedDB Schema (Dexie.js)

```typescript
import Dexie, { Table } from 'dexie';

export class ContentCreatorDB extends Dexie {
  guidelines!: Table<Guideline>;
  templates!: Table<Template>;
  brandVoices!: Table<BrandVoice>;
  checklists!: Table<Checklist>;
  settings!: Table<UserSettings>;

  constructor() {
    super('ContentCreatorDB');

    this.version(1).stores({
      guidelines: 'id, type, *platform, *tags, createdAt, updatedAt',
      templates: 'id, category, *platform, *tags, popularity',
      brandVoices: 'id, guidelineId, createdAt, updatedAt',
      checklists: 'id, platform, contentType, isTemplate, createdAt',
      settings: 'id'
    });
  }
}

export const db = new ContentCreatorDB();
```

---

## 5. API DESIGN (Internal)

### 5.1 Storage API

```typescript
// lib/storage/guideline-store.ts

export const guidelineStore = {
  // Create
  async create(data: Omit<Guideline, 'id' | 'createdAt' | 'updatedAt'>): Promise<Guideline> {
    const guideline: Guideline = {
      id: generateId(),
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    await db.guidelines.add(guideline);
    return guideline;
  },

  // Read
  async getById(id: string): Promise<Guideline | undefined> {
    return await db.guidelines.get(id);
  },

  async getAll(filters?: GuidelineFilters): Promise<Guideline[]> {
    let query = db.guidelines.toCollection();

    if (filters?.platform) {
      query = db.guidelines.where('platform').equals(filters.platform);
    }
    if (filters?.type) {
      query = query.filter(g => g.type === filters.type);
    }

    return await query.reverse().sortBy('updatedAt');
  },

  async search(searchTerm: string): Promise<Guideline[]> {
    return await db.guidelines
      .filter(g =>
        g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        g.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      )
      .toArray();
  },

  // Update
  async update(id: string, updates: Partial<Guideline>): Promise<void> {
    await db.guidelines.update(id, {
      ...updates,
      updatedAt: new Date()
    });
  },

  // Delete
  async delete(id: string): Promise<void> {
    await db.guidelines.delete(id);
  },

  // Batch operations
  async deleteMultiple(ids: string[]): Promise<void> {
    await db.guidelines.bulkDelete(ids);
  },

  // Export
  async exportAll(): Promise<Guideline[]> {
    return await db.guidelines.toArray();
  },

  // Import
  async importAll(guidelines: Guideline[]): Promise<void> {
    await db.guidelines.bulkPut(guidelines);
  }
};

interface GuidelineFilters {
  platform?: Platform;
  type?: GuidelineType;
  tags?: string[];
  isFavorite?: boolean;
}
```

### 5.2 Export API

```typescript
// lib/utils/export.ts

export const exportService = {
  async toPDF(guideline: Guideline, options?: ExportOptions): Promise<Blob> {
    const pdf = new jsPDF(options?.orientation || 'portrait');

    // Add title
    pdf.setFontSize(24);
    pdf.text(guideline.title, 20, 20);

    // Add content sections
    let yPosition = 40;
    for (const section of guideline.content.sections) {
      pdf.setFontSize(16);
      pdf.text(section.title, 20, yPosition);
      yPosition += 10;

      pdf.setFontSize(12);
      const lines = pdf.splitTextToSize(section.content, 170);
      pdf.text(lines, 20, yPosition);
      yPosition += lines.length * 7 + 10;
    }

    return pdf.output('blob');
  },

  toMarkdown(guideline: Guideline): string {
    let markdown = `# ${guideline.title}\n\n`;

    if (guideline.description) {
      markdown += `${guideline.description}\n\n`;
    }

    for (const section of guideline.content.sections) {
      markdown += `## ${section.title}\n\n`;
      markdown += `${section.content}\n\n`;
    }

    markdown += `---\n`;
    markdown += `*Created: ${formatDate(guideline.createdAt)}*\n`;
    markdown += `*Last updated: ${formatDate(guideline.updatedAt)}*\n`;

    return markdown;
  },

  async toImage(elementId: string, options?: ImageOptions): Promise<Blob> {
    const element = document.getElementById(elementId);
    if (!element) throw new Error('Element not found');

    const canvas = await html2canvas(element, {
      scale: options?.scale || 2,
      backgroundColor: options?.backgroundColor || '#ffffff'
    });

    return new Promise((resolve) => {
      canvas.toBlob((blob) => {
        if (blob) resolve(blob);
      }, options?.format || 'image/png');
    });
  }
};

interface ExportOptions {
  orientation?: 'portrait' | 'landscape';
  format?: 'a4' | 'letter';
  includeMetadata?: boolean;
}

interface ImageOptions {
  scale?: number;
  backgroundColor?: string;
  format?: 'image/png' | 'image/jpeg';
}
```

### 5.3 Text Analysis API

```typescript
// lib/utils/text-analysis.ts

export const textAnalyzer = {
  analyzeCaption(text: string, platform: Platform): CaptionAnalysis {
    const specs = platformSpecs[platform];

    return {
      characterCount: text.length,
      wordCount: text.split(/\s+/).length,
      lineCount: text.split('\n').length,
      hashtags: this.extractHashtags(text),
      mentions: this.extractMentions(text),
      emojis: this.extractEmojis(text),
      readability: this.calculateReadability(text),
      platformCompliance: {
        withinLimit: text.length <= specs.text.maxLength,
        maxLength: specs.text.maxLength,
        remaining: specs.text.maxLength - text.length
      },
      suggestions: this.generateSuggestions(text, platform)
    };
  },

  extractHashtags(text: string): string[] {
    const regex = /#[a-zA-Z0-9_]+/g;
    return text.match(regex) || [];
  },

  extractMentions(text: string): string[] {
    const regex = /@[a-zA-Z0-9_]+/g;
    return text.match(regex) || [];
  },

  extractEmojis(text: string): string[] {
    const regex = /[\u{1F300}-\u{1F9FF}]/gu;
    return text.match(regex) || [];
  },

  calculateReadability(text: string): ReadabilityScore {
    // Simplified Flesch Reading Ease
    const words = text.split(/\s+/).length;
    const sentences = text.split(/[.!?]+/).length;
    const syllables = this.countSyllables(text);

    const score = 206.835 - 1.015 * (words / sentences) - 84.6 * (syllables / words);

    return {
      score: Math.round(score),
      level: this.getReadabilityLevel(score)
    };
  },

  countSyllables(text: string): number {
    // Simplified syllable counter
    return text.toLowerCase()
      .replace(/[^a-z]/g, '')
      .replace(/[^aeiouy]+/g, ' ')
      .trim()
      .split(/\s+/).length;
  },

  getReadabilityLevel(score: number): string {
    if (score >= 90) return 'Very Easy';
    if (score >= 80) return 'Easy';
    if (score >= 70) return 'Fairly Easy';
    if (score >= 60) return 'Standard';
    if (score >= 50) return 'Fairly Difficult';
    return 'Difficult';
  },

  generateSuggestions(text: string, platform: Platform): string[] {
    const suggestions: string[] = [];
    const analysis = this.analyzeCaption(text, platform);

    // Check first line (hook)
    const firstLine = text.split('\n')[0];
    if (firstLine.length < 10) {
      suggestions.push('Consider a stronger opening hook');
    }

    // Check hashtags
    if (analysis.hashtags.length === 0) {
      suggestions.push('Add relevant hashtags for better discoverability');
    }

    // Check CTA
    const hasCTA = /click|link|check|visit|follow|subscribe|comment/i.test(text);
    if (!hasCTA) {
      suggestions.push('Consider adding a call-to-action');
    }

    // Platform-specific
    if (platform === 'linkedin' && text.length < 100) {
      suggestions.push('LinkedIn performs better with longer, value-driven posts');
    }

    return suggestions;
  }
};

interface CaptionAnalysis {
  characterCount: number;
  wordCount: number;
  lineCount: number;
  hashtags: string[];
  mentions: string[];
  emojis: string[];
  readability: ReadabilityScore;
  platformCompliance: {
    withinLimit: boolean;
    maxLength: number;
    remaining: number;
  };
  suggestions: string[];
}

interface ReadabilityScore {
  score: number;
  level: string;
}
```

---

## 6. COMPONENT ARCHITECTURE

### 6.1 Component Hierarchy

```
App
├── Layout (Root)
│   ├── Header
│   │   ├── Logo
│   │   ├── Navigation
│   │   └── UserMenu (future)
│   ├── Main Content
│   │   └── [Page Components]
│   └── Footer
│
├── Page: Landing
│   ├── Hero
│   ├── Features
│   ├── CTA
│   └── Testimonials (future)
│
├── Page: Dashboard
│   ├── DashboardHeader
│   │   ├── SearchBar
│   │   └── FilterControls
│   ├── GuidelineList
│   │   └── GuidelineCard[]
│   └── EmptyState
│
├── Page: Templates
│   ├── TemplateFilter
│   ├── TemplateBrowser
│   │   └── TemplateCard[]
│   └── TemplatePreviewModal
│
├── Page: Create/Edit Guideline
│   ├── GuidelineForm
│   │   ├── MetadataSection
│   │   ├── GuidelineEditor
│   │   │   ├── Toolbar
│   │   │   ├── EditorCanvas
│   │   │   └── SectionList
│   │   └── ActionBar
│   └── PreviewPanel
│
└── Page: Tools
    ├── ToolSelector
    ├── CaptionAnalyzer
    ├── HashtagBuilder
    ├── BrandVoiceQuiz
    └── ScheduleOptimizer
```

### 6.2 Key Component Specifications

#### GuidelineEditor Component
```typescript
// components/features/guideline/guideline-editor.tsx

interface GuidelineEditorProps {
  initialContent?: GuidelineContent;
  onChange: (content: GuidelineContent) => void;
  autoSave?: boolean;
  readOnly?: boolean;
}

export function GuidelineEditor({
  initialContent,
  onChange,
  autoSave = true,
  readOnly = false
}: GuidelineEditorProps) {
  const [content, setContent] = useState(initialContent || defaultContent);
  const debouncedOnChange = useDebounce(onChange, 1000);

  useEffect(() => {
    if (autoSave) {
      debouncedOnChange(content);
    }
  }, [content, autoSave, debouncedOnChange]);

  // Implementation...
}
```

#### TemplateCard Component
```typescript
// components/features/template/template-card.tsx

interface TemplateCardProps {
  template: Template;
  onSelect: (template: Template) => void;
  onPreview: (template: Template) => void;
}

export function TemplateCard({ template, onSelect, onPreview }: TemplateCardProps) {
  return (
    <Card className="hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div>
            <CardTitle>{template.name}</CardTitle>
            <CardDescription>{template.description}</CardDescription>
          </div>
          {template.platform && (
            <PlatformIcon platform={template.platform[0]} />
          )}
        </div>
      </CardHeader>
      <CardFooter className="flex gap-2">
        <Button variant="outline" onClick={() => onPreview(template)}>
          Preview
        </Button>
        <Button onClick={() => onSelect(template)}>
          Use Template
        </Button>
      </CardFooter>
    </Card>
  );
}
```

---

## 7. ROUTING STRUCTURE

### 7.1 Route Map

```typescript
// App Router Structure

/                           → Landing page (marketing)
/dashboard                  → User dashboard (guideline list)
/templates                  → Template browser
/templates/[id]             → Template preview
/create                     → Create new guideline (from scratch)
/create/from-template/[id]  → Create from template
/edit/[id]                  → Edit guideline
/view/[id]                  → View guideline (read-only)
/tools                      → Tools hub
/tools/caption-analyzer     → Caption analyzer tool
/tools/hashtag-builder      → Hashtag strategy builder
/tools/brand-voice-quiz     → Brand voice quiz
/tools/schedule-optimizer   → Posting schedule tool
/resources                  → Resource hub (guides, tips)
/resources/[platform]       → Platform-specific resources
/settings                   → User settings
```

### 7.2 Route Configuration

```typescript
// next.config.js

const nextConfig = {
  output: 'export', // Static export for client-only app
  images: {
    unoptimized: true // For static export
  },
  // Other configs...
};
```

---

## 8. STATE MANAGEMENT

### 8.1 State Strategy
- **Local Component State**: `useState` for UI-only state
- **Shared State**: React Context for app-wide state
- **Persistent State**: IndexedDB via custom hooks
- **Form State**: Controlled components với validation

### 8.2 Context Providers

```typescript
// contexts/guideline-context.tsx

interface GuidelineContextType {
  guidelines: Guideline[];
  loading: boolean;
  error: Error | null;
  createGuideline: (data: CreateGuidelineInput) => Promise<Guideline>;
  updateGuideline: (id: string, updates: Partial<Guideline>) => Promise<void>;
  deleteGuideline: (id: string) => Promise<void>;
  searchGuidelines: (term: string) => Promise<Guideline[]>;
  refreshGuidelines: () => Promise<void>;
}

export const GuidelineContext = createContext<GuidelineContextType | undefined>(undefined);

export function GuidelineProvider({ children }: { children: React.ReactNode }) {
  const [guidelines, setGuidelines] = useState<Guideline[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Load guidelines on mount
  useEffect(() => {
    loadGuidelines();
  }, []);

  const loadGuidelines = async () => {
    try {
      setLoading(true);
      const data = await guidelineStore.getAll();
      setGuidelines(data);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  // ... other methods

  return (
    <GuidelineContext.Provider value={value}>
      {children}
    </GuidelineContext.Provider>
  );
}

export function useGuidelines() {
  const context = useContext(GuidelineContext);
  if (!context) {
    throw new Error('useGuidelines must be used within GuidelineProvider');
  }
  return context;
}
```

---

## 9. PERFORMANCE OPTIMIZATION

### 9.1 Code Splitting Strategy
```typescript
// Dynamic imports for heavy components

const GuidelineEditor = dynamic(
  () => import('@/components/features/guideline/guideline-editor'),
  {
    loading: () => <EditorSkeleton />,
    ssr: false
  }
);

const CaptionAnalyzer = dynamic(
  () => import('@/components/features/tools/caption-analyzer'),
  { ssr: false }
);
```

### 9.2 Image Optimization
- Use Next.js Image component
- WebP format với fallbacks
- Lazy loading với blur placeholder
- Responsive images

### 9.3 Bundle Optimization
- Tree shaking enabled
- Remove unused CSS
- Minimize dependencies
- Use lighter alternatives where possible

### 9.4 Runtime Optimization
- Debounce search/filter inputs
- Virtualize long lists (react-window)
- Memoize expensive calculations
- Lazy load below-the-fold content

---

## 10. ACCESSIBILITY IMPLEMENTATION

### 10.1 WCAG 2.1 AA Checklist
- [ ] Keyboard navigation cho all interactive elements
- [ ] Focus indicators visible (min 2px outline)
- [ ] Color contrast ratios ≥ 4.5:1 (text), ≥ 3:1 (UI components)
- [ ] Alt text for all images
- [ ] ARIA labels cho icon buttons
- [ ] Semantic HTML (proper heading hierarchy)
- [ ] Form labels và error messages
- [ ] Skip links
- [ ] Screen reader announcements (live regions)

### 10.2 Implementation Example
```typescript
// components/ui/button.tsx

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, children, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        // Accessibility
        aria-disabled={props.disabled}
        tabIndex={props.disabled ? -1 : 0}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';
```

---

## 11. SEO IMPLEMENTATION

### 11.1 Meta Tags Strategy
```typescript
// app/layout.tsx

export const metadata: Metadata = {
  title: {
    default: 'Content Creator Hub - Professional Content Guidelines',
    template: '%s | Content Creator Hub'
  },
  description: 'Create professional content guidelines for TikTok, Instagram, YouTube, and LinkedIn. Build brand voice, checklists, and strategies in minutes.',
  keywords: ['content creation', 'social media', 'guidelines', 'brand voice'],
  authors: [{ name: 'Your Name' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://contentcreatorhub.com',
    title: 'Content Creator Hub',
    description: 'Professional content guidelines for creators',
    siteName: 'Content Creator Hub',
    images: [{
      url: '/og-image.png',
      width: 1200,
      height: 630,
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Content Creator Hub',
    description: 'Professional content guidelines for creators',
    images: ['/og-image.png'],
  },
};
```

### 11.2 Structured Data
```typescript
// app/page.tsx

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebApplication',
  name: 'Content Creator Hub',
  description: 'Create professional content guidelines',
  applicationCategory: 'BusinessApplication',
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD'
  }
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Page content */}
    </>
  );
}
```

---

## 12. TESTING STRATEGY

### 12.1 Testing Approach (Phase 5)
- **Unit Tests**: Utility functions, hooks
- **Integration Tests**: Component interactions
- **E2E Tests**: Critical user flows (optional)
- **Manual Testing**: Browser compatibility, accessibility

### 12.2 Test Coverage Goals
- Utility functions: 80%+
- Custom hooks: 70%+
- Critical components: 60%+

---

## 13. DEPLOYMENT STRATEGY

### 13.1 Vercel Deployment (Recommended)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### 13.2 Build Configuration
```json
// package.json scripts
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "export": "next build && next export"
  }
}
```

---

## 14. SECURITY CONSIDERATIONS

### 14.1 Client-Side Security
- [ ] Sanitize user input (XSS prevention)
- [ ] Content Security Policy (CSP) headers
- [ ] No sensitive data in LocalStorage
- [ ] Secure external links (rel="noopener noreferrer")

### 14.2 Data Privacy
- [ ] All data stored locally
- [ ] No tracking scripts (privacy-first)
- [ ] Clear data export/delete options
- [ ] Privacy policy page

---

## 15. MONITORING & ANALYTICS

### 15.1 Recommended Tools (Optional)
- **Analytics**: Plausible (privacy-friendly)
- **Error Tracking**: Sentry (frontend errors)
- **Performance**: Vercel Analytics
- **User Feedback**: Custom feedback widget

---

## REVISION HISTORY

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-26 | Initial | Complete technical specification |

---

**Document Status**: Draft for Review
**Next Action**: Review all 3 documents, then begin Phase 1 implementation
