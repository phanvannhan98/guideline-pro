# Phase 3: Brand Voice Builder & Checklists - Overview

**Status**: 🟡 Not Started (Ready to Begin)  
**Priority**: High  
**Complexity**: Medium-High  
**Dependencies**: ✅ Phase 2 Complete

---

## 📋 Phase 3 Objectives

Phase 3 focuses on **interactive tools** that help creators define their brand identity and maintain content quality:

1. **Brand Voice Builder** - Help users define and maintain consistent brand personality
2. **Content Checklist Generator** - Create reusable checklists for quality control
3. **Interactive Quiz System** - Guide users through brand voice discovery

---

## 🎯 Main Features

### 3.1 Brand Voice Builder

#### 3.1.1 Brand Personality Quiz
**Interactive multi-step quiz to discover brand voice**

**Features:**
- Multi-step quiz interface (10-15 questions)
- Progress indicator showing completion
- Questions cover:
  - Brand values and mission
  - Target audience demographics
  - Communication style preferences
  - Industry/niche positioning
  - Tone and personality preferences
- Results calculation algorithm
- Visual results display with charts/graphs

**Technical Requirements:**
- React state management for quiz flow
- Progress tracking (e.g., "Question 3 of 12")
- Answer validation
- Score calculation logic
- Results visualization

---

#### 3.1.2 Brand Voice Configurator
**Manual controls for fine-tuning brand voice**

**Features:**
- **Tone Selector**: Choose from preset tones
  - Professional
  - Casual
  - Friendly
  - Bold
  - Witty
  - Authoritative
  - Playful
  
- **Personality Traits**: Multi-select checkboxes
  - Helpful, Innovative, Trustworthy
  - Fun, Serious, Inspiring
  - Expert, Relatable, Premium

- **Brand Keywords**: Input field for brand-specific terms
  - Industry jargon
  - Brand catchphrases
  - Unique terminology

- **Voice Attributes**: Dual sliders (opposite scales)
  - Formal ↔ Casual
  - Serious ↔ Playful
  - Informative ↔ Entertaining
  - Conservative ↔ Bold

**Technical Requirements:**
- Range sliders (0-100 scale)
- Multi-select components
- Tag input for keywords
- Real-time preview of voice profile

---

#### 3.1.3 Brand Voice Guideline Generator
**Auto-generate comprehensive brand voice guidelines**

**Generated Content:**
- **Overview**: Brand voice summary paragraph
- **Dos and Don'ts**: 
  - DO: Use these words/phrases
  - DON'T: Avoid these words/phrases
- **Example Captions**: 3-5 sample captions in brand voice
- **Vocabulary Guidelines**:
  - Preferred words list
  - Words to avoid
  - Industry-specific terms
- **Tone Variations by Context**:
  - Formal announcements
  - Social media posts
  - Customer service responses
  - Error messages
- **Editable sections**: Users can customize all generated text
- **Save as guideline**: Stores in IndexedDB with type "brand-voice"

**Technical Requirements:**
- Template engine for content generation
- Variation algorithms based on quiz/configurator inputs
- Rich text editor for customization
- Save to guidelines database

---

### 3.2 Content Checklist Generator

#### 3.2.1 Checklist Builder Interface
**Create custom checklists for content workflows**

**Features:**
- **Platform Selector**: Choose target platform
  - TikTok, Instagram, YouTube, LinkedIn, Twitter, Facebook
- **Content Type Selector**:
  - Video (Reels, Shorts, Feed videos)
  - Image (Single, Carousel)
  - Story/Ephemeral content
  - Text posts
- **Checklist Template Library**: Pre-built starting points
- **Custom Item Addition**: Add your own checklist items
- **Item Categories**:
  - Pre-post preparation
  - Content quality checks
  - SEO optimization
  - Engagement optimization
  - Post-publishing tasks

**Technical Requirements:**
- Form builder interface
- Drag-and-drop item ordering
- Category grouping
- Template selection modal

---

#### 3.2.2 Pre-built Checklists
**7 ready-to-use checklists**

**Checklists to Create:**

1. **TikTok Video Checklist** (15-20 items)
   - Hook in first 3 seconds
   - Trending sound check
   - Hashtag strategy (3-5 tags)
   - Caption with CTA
   - Optimal video length (21-34 sec)
   - Text overlays for accessibility
   - Posted at peak time

2. **Instagram Reel Checklist** (15-20 items)
   - 9:16 aspect ratio
   - Cover image uploaded
   - Trending audio used
   - First 2 seconds hook
   - Captions added
   - Hashtags (3-5)
   - Share to Stories

3. **Instagram Post Checklist** (12-15 items)
   - High-quality image (1080x1080 or 4:5)
   - Alt text added
   - Engaging caption
   - Hashtags researched
   - Tagged relevant accounts
   - Location tagged (if relevant)
   - Posted at optimal time

4. **YouTube Shorts Checklist** (15-18 items)
   - Vertical video (9:16)
   - #Shorts in title/description
   - Strong thumbnail frame
   - Hook within 2 seconds
   - CTA at end
   - Keywords in title
   - Tags added

5. **LinkedIn Post Checklist** (10-12 items)
   - Professional tone maintained
   - Hook in first 2 lines
   - Value-focused content
   - 3-5 relevant hashtags
   - Tagged relevant people/companies
   - Engaging question at end
   - Posted on weekday

6. **Universal SEO Checklist** (12-15 items)
   - Target keyword identified
   - Keyword in first paragraph
   - Meta description written
   - Alt text on images
   - Internal links added
   - External authoritative links
   - Mobile-friendly check

7. **Accessibility Checklist** (10-12 items)
   - Captions on video
   - Alt text on images
   - High color contrast
   - Readable font sizes
   - Keyboard navigation works
   - Screen reader tested

**Technical Requirements:**
- JSON data structure for checklists
- Checklist item schema with categories
- Platform-specific validation

---

#### 3.2.3 Checklist Features
**Interactive checklist functionality**

**Features:**
- **Check/Uncheck Items**: Simple checkbox toggle
- **Add Notes to Items**: Expandable note field per item
- **Reorder Items**: Drag-and-drop reordering
- **Save Checklist Template**: Save customized versions
- **Print-friendly View**: Optimized CSS for printing
- **Export Options**:
  - PDF with checkboxes
  - Image (screenshot)
  - Copy to clipboard as text

**Technical Requirements:**
- Checkbox state management
- Note input fields (collapsible)
- Drag-and-drop library (dnd-kit or react-beautiful-dnd)
- Print CSS media queries
- Export integration with existing export system

---

### 3.3 Dashboard Integration

**Connect new features to existing app**

**Requirements:**
- Save Brand Voice as guideline type: "brand-voice"
- Save Checklists as guideline type: "content-checklist"
- Quick access cards on dashboard:
  - "Create Brand Voice" CTA
  - "New Checklist" CTA
- Link brand voice to content guidelines (metadata relationship)
- Filter guidelines by type to show brand voices separately

**Technical Requirements:**
- Update guideline type enum
- Dashboard component updates
- Navigation updates
- Metadata linking system

---

## 🏗️ Technical Architecture

### New Routes/Pages
```
/brand-voice/new          - Brand voice builder (quiz + configurator)
/brand-voice/[id]         - View brand voice guideline
/brand-voice/[id]/edit    - Edit brand voice

/checklists/new           - Checklist builder
/checklists/[id]          - View/use checklist (interactive)
/checklists/[id]/edit     - Edit checklist template
```

### New Components
```
/components/features/brand-voice/
  ├── quiz-step.tsx               - Individual quiz question
  ├── quiz-progress.tsx           - Progress indicator
  ├── quiz-results.tsx            - Results visualization
  ├── voice-configurator.tsx      - Manual voice settings
  ├── tone-selector.tsx           - Tone preset selector
  ├── attribute-slider.tsx        - Dual-range slider
  └── voice-preview.tsx           - Live preview of voice

/components/features/checklist/
  ├── checklist-builder.tsx       - Checklist creation interface
  ├── checklist-item.tsx          - Individual item with checkbox
  ├── checklist-category.tsx      - Category grouping
  ├── checklist-template-picker.tsx - Template selection
  └── checklist-interactive.tsx   - Active checklist view
```

### New Hooks
```
/hooks/
  ├── use-quiz.ts                 - Quiz state management
  ├── use-brand-voice-generator.ts - Content generation
  └── use-checklist.ts            - Checklist CRUD operations
```

### Data Structures

**BrandVoice Interface:**
```typescript
interface BrandVoice {
  id: string;
  userId?: string;
  brandName: string;
  tone: string[];
  personality: string[];
  keywords: string[];
  attributes: {
    formalCasual: number;      // 0-100
    seriousPlayful: number;
    informativeEntertaining: number;
    conservativeBold: number;
  };
  guidelines: {
    dos: string[];
    donts: string[];
    vocabulary: {
      preferred: string[];
      avoid: string[];
    };
    exampleCaptions: string[];
    toneVariations: {
      context: string;
      example: string;
    }[];
  };
  quizResults?: {
    answers: QuizAnswer[];
    scores: Record<string, number>;
  };
  createdAt: Date;
  updatedAt: Date;
}
```

**Checklist Interface:**
```typescript
interface Checklist {
  id: string;
  name: string;
  description?: string;
  platform: Platform;
  contentType: 'video' | 'image' | 'carousel' | 'story' | 'text';
  categories: ChecklistCategory[];
  items: ChecklistItem[];
  isTemplate: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface ChecklistItem {
  id: string;
  text: string;
  category: string;
  order: number;
  isChecked?: boolean;
  note?: string;
  required?: boolean;
}

interface ChecklistCategory {
  id: string;
  name: string;
  order: number;
}
```

---

## 📊 Acceptance Criteria

### Brand Voice Builder ✅
- [ ] Quiz has 10-15 meaningful questions
- [ ] Progress indicator updates correctly
- [ ] Results are calculated accurately
- [ ] Generated guidelines are coherent and useful
- [ ] Users can edit all generated content
- [ ] Configurator provides manual fine-tuning
- [ ] Brand voice saves as guideline type

### Checklist Generator ✅
- [ ] All 7 pre-built checklists created
- [ ] Platform selector filters relevant checklists
- [ ] Custom items can be added/removed
- [ ] Items can be reordered via drag-and-drop
- [ ] Check/uncheck persists correctly
- [ ] Notes can be added to items
- [ ] Export to PDF works
- [ ] Print view is clean and usable

### Integration ✅
- [ ] Dashboard shows quick access cards
- [ ] Brand voices appear in guidelines list
- [ ] Checklists appear in guidelines list
- [ ] Filter by type works correctly
- [ ] Brand voice can link to content guidelines

---

## 🎨 UX/UI Considerations

### Brand Voice Quiz
- One question per screen (better focus)
- Large, tappable answer buttons
- Visual progress bar at top
- "Previous" and "Next" navigation
- Results page with charts/visualizations
- Smooth transitions between steps

### Voice Configurator
- Clear labels for all sliders
- Real-time preview of voice profile
- Reset to defaults button
- Preset tone quick-select buttons
- Visual feedback on selections

### Checklist Builder
- Drag handle icons for reordering
- Expandable categories
- Inline item editing
- Template preview before selection
- Clear "Add item" button

---

## ⚡ Performance Considerations

- **Quiz State**: Use React Context or Zustand for quiz flow
- **Checklist Rendering**: Virtualize long checklists (100+ items)
- **Auto-save**: Debounce checklist changes
- **Template Loading**: Lazy load checklist templates
- **Export**: Show loading state for PDF generation

---

## 🔒 Data Storage

**IndexedDB Tables:**
- `brandVoices` - Store brand voice profiles
- `checklists` - Store checklist templates
- `checklistInstances` - Store active checklist states (in-progress)

**LocalStorage Fallback:**
- Quiz progress (in case of page refresh)
- Checklist draft states

---

## 📦 External Dependencies (Possible)

- `react-beautiful-dnd` or `@dnd-kit/core` - Drag and drop
- `recharts` or `chart.js` - Quiz results visualization
- `react-hook-form` - Form management
- None required - can build all features with existing stack

---

## 🚀 Implementation Approach

### Phase 3A: Brand Voice Builder (Week 1-2)
1. Create quiz data structure and questions
2. Build quiz UI components
3. Implement quiz flow and state management
4. Build configurator UI
5. Create content generation algorithm
6. Implement save/edit functionality

### Phase 3B: Checklist Generator (Week 2-3)
1. Design checklist data structure
2. Create 7 pre-built checklist JSONs
3. Build checklist builder UI
4. Implement drag-and-drop
5. Add interactive checklist features
6. Integrate export functionality

### Phase 3C: Integration & Polish (Week 3)
1. Dashboard updates
2. Navigation updates
3. Testing and bug fixes
4. UX polish and animations
5. Documentation

---

## 📈 Estimated Complexity

| Feature | Complexity | Reason |
|---------|-----------|---------|
| Quiz System | Medium | State management, flow control |
| Voice Generator | Medium-High | Algorithm for coherent content |
| Configurator UI | Medium | Multiple input types, sliders |
| Checklist Builder | Medium | Drag-drop, categories |
| Pre-built Checklists | Low | Content creation (time-consuming) |
| Integration | Low | Extend existing systems |
| **Overall** | **Medium-High** | Multiple interactive features |

---

## 🎯 Success Metrics

After Phase 3 completion:
- Users can generate brand voice in under 10 minutes
- Generated brand voice is 80%+ ready to use
- 7 checklist templates available
- Checklists can be customized and saved
- Export functionality works for both features
- Dashboard shows brand voice and checklists

---

## 📝 Next Steps

1. Review Phase 3 requirements
2. Create detailed UI mockups (optional)
3. Define quiz questions (10-15 questions)
4. Write checklist content (7 checklists)
5. Begin implementation with Brand Voice Builder

---

*Document created: January 27, 2026*  
*Phase 3 complexity: Medium-High*  
*Estimated duration: 3-4 weeks*
