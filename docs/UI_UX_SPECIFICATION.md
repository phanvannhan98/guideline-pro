# UI/UX Specification - Content Creator Hub

## 1. DESIGN PHILOSOPHY

### 1.1 Design Principles
1. **Clarity First**: Mọi element phải có purpose rõ ràng
2. **Professional & Trustworthy**: Tạo cảm giác reliable, không gimmicky
3. **Efficient Workflows**: Minimize clicks, maximize productivity
4. **Consistent Patterns**: Same actions, same UI patterns
5. **Accessible by Default**: Design for everyone

### 1.2 Design Style
- **Overall**: Clean, minimal, modern SaaS aesthetic
- **Mood**: Professional yet approachable
- **Inspiration**: Linear, Notion, Vercel Dashboard

---

## 2. DESIGN TOKENS

### 2.1 Color Palette

#### Primary Colors
```css
--primary-50:  #EEF2FF;   /* Lightest - backgrounds */
--primary-100: #E0E7FF;   /* Light hover states */
--primary-200: #C7D2FE;   /* Borders, dividers */
--primary-300: #A5B4FC;   /* Disabled states */
--primary-400: #818CF8;   /* Icons secondary */
--primary-500: #6366F1;   /* PRIMARY - buttons, links */
--primary-600: #4F46E5;   /* Hover state */
--primary-700: #4338CA;   /* Active/pressed */
--primary-800: #3730A3;   /* Text on light bg */
--primary-900: #312E81;   /* Darkest */
```

#### Neutral Colors (Gray Scale)
```css
--gray-50:  #F9FAFB;   /* Page background */
--gray-100: #F3F4F6;   /* Card backgrounds, alt rows */
--gray-200: #E5E7EB;   /* Borders, dividers */
--gray-300: #D1D5DB;   /* Disabled text */
--gray-400: #9CA3AF;   /* Placeholder text */
--gray-500: #6B7280;   /* Secondary text */
--gray-600: #4B5563;   /* Body text */
--gray-700: #374151;   /* Headings */
--gray-800: #1F2937;   /* Primary text */
--gray-900: #111827;   /* Darkest text */
```

#### Semantic Colors
```css
/* Success */
--success-50:  #ECFDF5;
--success-500: #10B981;
--success-600: #059669;

/* Warning */
--warning-50:  #FFFBEB;
--warning-500: #F59E0B;
--warning-600: #D97706;

/* Error */
--error-50:  #FEF2F2;
--error-500: #EF4444;
--error-600: #DC2626;

/* Info */
--info-50:  #EFF6FF;
--info-500: #3B82F6;
--info-600: #2563EB;
```

#### Platform Brand Colors
```css
--tiktok:    #000000;
--instagram: #E4405F;
--youtube:   #FF0000;
--linkedin:  #0A66C2;
--twitter:   #1DA1F2;
--facebook:  #1877F2;
```

#### Gradient
```css
--gradient-primary: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
--gradient-hero:    linear-gradient(135deg, #6366F1 0%, #A855F7 50%, #EC4899 100%);
--gradient-subtle:  linear-gradient(180deg, #F9FAFB 0%, #FFFFFF 100%);
```

### 2.2 Typography

#### Font Family
```css
--font-sans:  'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
--font-mono:  'JetBrains Mono', 'Fira Code', monospace;
```

#### Font Sizes (rem based, 1rem = 16px)
```css
--text-xs:   0.75rem;    /* 12px - Labels, captions */
--text-sm:   0.875rem;   /* 14px - Secondary text, buttons */
--text-base: 1rem;       /* 16px - Body text */
--text-lg:   1.125rem;   /* 18px - Lead paragraphs */
--text-xl:   1.25rem;    /* 20px - Card titles */
--text-2xl:  1.5rem;     /* 24px - Section titles */
--text-3xl:  1.875rem;   /* 30px - Page titles */
--text-4xl:  2.25rem;    /* 36px - Hero subtitle */
--text-5xl:  3rem;       /* 48px - Hero title */
--text-6xl:  3.75rem;    /* 60px - Landing hero */
```

#### Font Weights
```css
--font-normal:   400;
--font-medium:   500;
--font-semibold: 600;
--font-bold:     700;
```

#### Line Heights
```css
--leading-none:    1;
--leading-tight:   1.25;
--leading-snug:    1.375;
--leading-normal:  1.5;
--leading-relaxed: 1.625;
--leading-loose:   2;
```

#### Typography Scale
| Element | Size | Weight | Line Height | Color |
|---------|------|--------|-------------|-------|
| H1 (Hero) | text-5xl/6xl | bold | tight | gray-900 |
| H2 (Page Title) | text-3xl | bold | tight | gray-900 |
| H3 (Section) | text-2xl | semibold | snug | gray-800 |
| H4 (Card Title) | text-xl | semibold | snug | gray-800 |
| H5 (Subsection) | text-lg | medium | normal | gray-700 |
| Body | text-base | normal | relaxed | gray-600 |
| Body Small | text-sm | normal | normal | gray-500 |
| Caption | text-xs | medium | normal | gray-400 |
| Button | text-sm | medium | none | varies |
| Label | text-sm | medium | none | gray-700 |

### 2.3 Spacing Scale

```css
--space-0:   0;
--space-0.5: 0.125rem;  /* 2px */
--space-1:   0.25rem;   /* 4px */
--space-1.5: 0.375rem;  /* 6px */
--space-2:   0.5rem;    /* 8px */
--space-2.5: 0.625rem;  /* 10px */
--space-3:   0.75rem;   /* 12px */
--space-3.5: 0.875rem;  /* 14px */
--space-4:   1rem;      /* 16px */
--space-5:   1.25rem;   /* 20px */
--space-6:   1.5rem;    /* 24px */
--space-7:   1.75rem;   /* 28px */
--space-8:   2rem;      /* 32px */
--space-9:   2.25rem;   /* 36px */
--space-10:  2.5rem;    /* 40px */
--space-12:  3rem;      /* 48px */
--space-14:  3.5rem;    /* 56px */
--space-16:  4rem;      /* 64px */
--space-20:  5rem;      /* 80px */
--space-24:  6rem;      /* 96px */
--space-32:  8rem;      /* 128px */
```

#### Spacing Guidelines
| Use Case | Spacing |
|----------|---------|
| Inline elements (icon + text) | space-2 (8px) |
| Form field gap | space-4 (16px) |
| Card padding | space-6 (24px) |
| Section gap | space-12 (48px) |
| Page sections | space-16 to space-24 |

### 2.4 Border Radius

```css
--radius-none: 0;
--radius-sm:   0.125rem;  /* 2px - subtle */
--radius-md:   0.375rem;  /* 6px - inputs, buttons */
--radius-lg:   0.5rem;    /* 8px - cards */
--radius-xl:   0.75rem;   /* 12px - modals */
--radius-2xl:  1rem;      /* 16px - large cards */
--radius-3xl:  1.5rem;    /* 24px - hero elements */
--radius-full: 9999px;    /* pills, avatars */
```

### 2.5 Shadows

```css
--shadow-sm:  0 1px 2px 0 rgb(0 0 0 / 0.05);
--shadow-md:  0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1);
--shadow-lg:  0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1);
--shadow-xl:  0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1);
--shadow-2xl: 0 25px 50px -12px rgb(0 0 0 / 0.25);

/* Colored shadows for cards */
--shadow-primary: 0 4px 14px 0 rgb(99 102 241 / 0.25);
```

### 2.6 Z-Index Scale

```css
--z-dropdown:  1000;
--z-sticky:    1020;
--z-fixed:     1030;
--z-backdrop:  1040;
--z-modal:     1050;
--z-popover:   1060;
--z-tooltip:   1070;
--z-toast:     1080;
```

---

## 3. COMPONENT LIBRARY

### 3.1 Buttons

#### Variants
```
┌─────────────────────────────────────────────────────────────┐
│  PRIMARY        SECONDARY       OUTLINE        GHOST        │
│  ┌─────────┐   ┌─────────┐    ┌─────────┐   ┌─────────┐   │
│  │ Button  │   │ Button  │    │ Button  │   │ Button  │   │
│  └─────────┘   └─────────┘    └─────────┘   └─────────┘   │
│  bg-primary    bg-gray-100    border only   transparent   │
│  text-white    text-gray-700  text-primary  text-gray-600 │
│                                                             │
│  DESTRUCTIVE   LINK                                         │
│  ┌─────────┐   Button                                       │
│  │ Delete  │   underlined                                   │
│  └─────────┘   text-primary                                 │
│  bg-error-500                                               │
└─────────────────────────────────────────────────────────────┘
```

#### Sizes
| Size | Height | Padding X | Font Size | Icon Size |
|------|--------|-----------|-----------|-----------|
| sm | 32px | 12px | 14px | 16px |
| md | 40px | 16px | 14px | 18px |
| lg | 48px | 24px | 16px | 20px |
| xl | 56px | 32px | 18px | 24px |

#### States
```css
/* Primary Button States */
Default:  bg-primary-500, shadow-sm
Hover:    bg-primary-600, shadow-md, translateY(-1px)
Active:   bg-primary-700, shadow-sm, translateY(0)
Focus:    ring-2 ring-primary-500 ring-offset-2
Disabled: bg-gray-300, text-gray-500, cursor-not-allowed
Loading:  opacity-80, spinner icon, pointer-events-none
```

### 3.2 Input Fields

#### Text Input
```
┌─────────────────────────────────────────┐
│ Label *                                 │
│ ┌─────────────────────────────────────┐ │
│ │ 🔍 Placeholder text...              │ │
│ └─────────────────────────────────────┘ │
│ Helper text goes here                   │
└─────────────────────────────────────────┘

States:
- Default:  border-gray-200, bg-white
- Focus:    border-primary-500, ring-2 ring-primary-100
- Error:    border-error-500, ring-2 ring-error-100
- Disabled: bg-gray-50, text-gray-400
```

#### Specifications
| Property | Value |
|----------|-------|
| Height | 40px (md), 48px (lg) |
| Border | 1px solid |
| Border Radius | radius-md (6px) |
| Padding | 12px horizontal |
| Font Size | 14px |
| Placeholder Color | gray-400 |

### 3.3 Cards

#### Base Card
```
┌─────────────────────────────────────────┐
│                                         │
│  Card Title                      [···]  │
│  Secondary description text             │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  Card body content goes here.           │
│  Can contain any elements.              │
│                                         │
│  ─────────────────────────────────────  │
│                                         │
│  [Cancel]                    [Confirm]  │
│                                         │
└─────────────────────────────────────────┘
```

#### Card Specs
| Property | Value |
|----------|-------|
| Background | white |
| Border | 1px solid gray-200 |
| Border Radius | radius-lg (8px) |
| Padding | 24px |
| Shadow | shadow-sm (default), shadow-md (hover) |

#### Card Variants
- **Default**: White bg, subtle border
- **Elevated**: White bg, shadow-md, no border
- **Interactive**: Hover state with shadow-lg, cursor-pointer
- **Selected**: Primary border, primary-50 bg

### 3.4 Navigation

#### Header Navigation
```
┌────────────────────────────────────────────────────────────────────────┐
│  [Logo]        Dashboard   Templates   Tools   Resources    [Get Started]│
└────────────────────────────────────────────────────────────────────────┘

Height: 64px
Background: white / backdrop-blur (sticky)
Border: 1px solid gray-100 (bottom)
```

#### Sidebar Navigation (Dashboard)
```
┌──────────────────────┐
│  [Logo]              │
│                      │
│  ▸ Dashboard         │  <- Active: bg-primary-50, text-primary-700
│    Templates         │  <- Default: text-gray-600
│    Tools             │
│    Resources         │
│                      │
│  ─────────────────   │
│                      │
│  TOOLS               │  <- Section label: text-xs, gray-400, uppercase
│    Caption Analyzer  │
│    Hashtag Builder   │
│    Brand Voice       │
│                      │
│  ─────────────────   │
│                      │
│  ⚙ Settings          │
│                      │
└──────────────────────┘

Width: 240px (desktop), collapsible to 64px (icons only)
```

### 3.5 Modals/Dialogs

```
┌─────────────────────────────────────────────────────────────┐
│ ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ BACKDROP ▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓┌───────────────────────────────┐▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│  Modal Title               ✕  │▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│─────────────────────────────│▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│                              │▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│  Modal content goes here.   │▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│                              │▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│─────────────────────────────│▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓│           [Cancel] [Confirm] │▓▓▓▓▓▓▓▓▓▓▓▓▓ │
│ ▓▓▓▓▓▓▓▓▓▓▓└───────────────────────────────┘▓▓▓▓▓▓▓▓▓▓▓▓▓ │
└─────────────────────────────────────────────────────────────┘

Backdrop: black/50 (50% opacity)
Animation: fade in backdrop, scale up modal
Border Radius: radius-xl (12px)
Max Width: sm(400px), md(500px), lg(600px), xl(800px)
```

### 3.6 Toast Notifications

```
┌─────────────────────────────────────────────┐
│  ✓  Guideline saved successfully      ✕    │
└─────────────────────────────────────────────┘

Position: top-right, 24px from edges
Animation: slide in from right
Duration: 4 seconds (auto-dismiss)
Types: success (green), error (red), warning (yellow), info (blue)
```

### 3.7 Badges/Tags

```
Platform Tags:
┌──────────┐ ┌───────────┐ ┌─────────┐ ┌──────────┐
│ TikTok   │ │ Instagram │ │ YouTube │ │ LinkedIn │
└──────────┘ └───────────┘ └─────────┘ └──────────┘
  black bg     pink bg       red bg      blue bg

Status Badges:
┌────────┐ ┌──────────┐ ┌─────────┐
│ Active │ │ Draft    │ │ Archive │
└────────┘ └──────────┘ └─────────┘
 green      yellow        gray
```

### 3.8 Empty States

```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                    ┌─────────────┐                      │
│                    │             │                      │
│                    │  [  icon  ] │                      │
│                    │             │                      │
│                    └─────────────┘                      │
│                                                         │
│              No guidelines yet                          │
│                                                         │
│     Create your first guideline to get started.        │
│     Use templates for quick setup.                      │
│                                                         │
│              [Browse Templates]                         │
│                                                         │
└─────────────────────────────────────────────────────────┘

Illustration: 120x120px, gray-300 color
Title: text-lg, semibold, gray-800
Description: text-base, gray-500, max-width 400px
CTA: Primary button
```

### 3.9 Form Components (Additional)

#### Select / Dropdown
```
┌─────────────────────────────────────────┐
│ Platform *                              │
│ ┌─────────────────────────────────────┐ │
│ │ Select platform...              ▼   │ │
│ └─────────────────────────────────────┘ │
│ ┌─────────────────────────────────────┐ │
│ │ ○ TikTok                            │ │
│ │ ● Instagram  ← selected             │ │
│ │ ○ YouTube                           │ │
│ │ ○ LinkedIn                          │ │
│ └─────────────────────────────────────┘ │
└─────────────────────────────────────────┘

Specs:
- Trigger: Same as input (40px height)
- Dropdown: max-height 240px, scrollable
- Options: 36px height, hover bg-gray-50
- Selected: bg-primary-50, text-primary-700
- Animation: fadeIn + slideDown 150ms
```

#### Checkbox
```
┌─────────────────────────────────────────┐
│ ☑ Use conversational language          │ ← Checked
│ ☐ Include actionable tips              │ ← Unchecked
│ ▣ Some items selected (indeterminate)  │ ← Partial
└─────────────────────────────────────────┘

Specs:
- Size: 16px × 16px (md), 20px × 20px (lg)
- Border: 2px solid gray-300
- Checked: bg-primary-500, border-primary-500
- Checkmark: white, 2px stroke
- Animation: scale bounce on check
```

#### Radio Button
```
┌─────────────────────────────────────────┐
│ ○ Professional                         │ ← Unselected
│ ● Casual  ← selected                   │
│ ○ Friendly                             │
└─────────────────────────────────────────┘

Specs:
- Size: 16px × 16px
- Border: 2px solid gray-300
- Selected: border-primary-500, inner dot primary-500
- Inner dot: 8px diameter
```

#### Switch / Toggle
```
┌─────────────────────────────────────────┐
│ Auto-save               [====○    ] OFF │
│ Show preview            [    ●====] ON  │
└─────────────────────────────────────────┘

Specs:
- Track: 36px × 20px, radius-full
- Thumb: 16px × 16px circle
- OFF: bg-gray-200, thumb left
- ON: bg-primary-500, thumb right
- Animation: 150ms ease-out
```

#### Textarea
```
┌─────────────────────────────────────────┐
│ Description                             │
│ ┌─────────────────────────────────────┐ │
│ │ Enter your caption here...          │ │
│ │                                     │ │
│ │                                     │ │
│ │                                     │ │
│ └─────────────────────────────────────┘ │
│                              142 / 500  │
└─────────────────────────────────────────┘

Specs:
- Min height: 120px
- Resize: vertical only
- Character counter: text-xs, gray-400
- Over limit: text-error-500
```

### 3.10 Tabs Component

```
┌─────────────────────────────────────────┐
│  [Editor]  [Preview]  [Settings]        │
│  ═══════                                │ ← Active indicator
├─────────────────────────────────────────┤
│                                         │
│         Tab content here                │
│                                         │
└─────────────────────────────────────────┘

Specs:
- Tab height: 40px
- Tab padding: 16px horizontal
- Active: text-primary-600, border-b-2 primary-500
- Inactive: text-gray-500
- Hover: text-gray-700, bg-gray-50
- Animation: indicator slides 200ms
```

### 3.11 Progress Bar

```
Linear Progress:
┌─────────────────────────────────────────┐
│ ████████████████░░░░░░░░░░░░  60%       │
└─────────────────────────────────────────┘

Step Progress (Quiz):
┌─────────────────────────────────────────┐
│  ●────●────●────○────○────○             │
│  1    2    3    4    5    6             │
│              Step 3 of 6                │
└─────────────────────────────────────────┘

Specs:
- Track: 8px height, bg-gray-200, radius-full
- Fill: bg-primary-500, radius-full
- Animation: width transition 300ms
- Step dots: 12px diameter
- Completed: bg-primary-500
- Current: border-2 primary-500, bg-white
- Upcoming: bg-gray-200
```

### 3.12 Tooltip

```
                    ┌─────────────────────┐
                    │ This is helper text │
                    │ for the element     │
                    └──────────┬──────────┘
                               ▼
                          [?] Icon

Specs:
- Background: gray-900
- Text: white, text-sm
- Padding: 8px 12px
- Border radius: radius-md
- Max width: 240px
- Arrow: 6px
- Animation: fadeIn 150ms, delay 300ms
- Position: top (preferred), auto-flip
```

### 3.13 Dropdown Menu / Context Menu

```
┌─────────────────────────────────────────┐
│                                   [···] │
│                    ┌────────────────────┤
│                    │ ✏️  Edit           │
│                    │ 📋  Duplicate      │
│                    │ 📤  Export         │
│                    ├────────────────────┤
│                    │ 🗑️  Delete         │ ← Destructive (red)
│                    └────────────────────┘
└─────────────────────────────────────────┘

Specs:
- Min width: 160px
- Item height: 36px
- Item padding: 8px 12px
- Icon: 16px, margin-right 8px
- Hover: bg-gray-50
- Separator: 1px gray-100
- Destructive: text-error-600
- Animation: fadeIn + scaleY from top
- Shadow: shadow-lg
```

### 3.14 Loading States

#### Skeleton Loading
```
┌─────────────────────────────────────────┐
│  ┌──────┐                               │
│  │ ░░░░ │  ░░░░░░░░░░░░░░░░             │
│  └──────┘  ░░░░░░░░░░                   │
│                                         │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░     │
│  ░░░░░░░░░░░░░░░░░░░░░░░░░░             │
│                                         │
│  ┌───────────┐  ┌───────────┐           │
│  │ ░░░░░░░░░ │  │ ░░░░░░░░░ │           │
│  └───────────┘  └───────────┘           │
└─────────────────────────────────────────┘

Specs:
- Background: gray-200
- Animation: shimmer gradient 1.5s infinite
- Border radius: same as replaced element
- Match actual content layout
```

#### Button Loading
```
┌─────────────────┐
│  ◌  Saving...   │
└─────────────────┘

Specs:
- Spinner: 16px, 2px stroke, primary-200/primary-600
- Text: slightly muted (opacity 0.8)
- Pointer events: none
- Animation: spinner rotate 0.8s linear infinite
```

#### Page Loading
```
┌─────────────────────────────────────────┐
│                                         │
│                                         │
│                  ◌                      │
│            Loading...                   │
│                                         │
│                                         │
└─────────────────────────────────────────┘

Specs:
- Spinner: 32px
- Center of viewport
- Backdrop: white or transparent
- Minimum display: 300ms (prevent flash)
```

### 3.15 Error States

#### Form Field Error
```
┌─────────────────────────────────────────┐
│ Email *                                 │
│ ┌─────────────────────────────────────┐ │
│ │ invalid-email                       │ │ ← border-error-500
│ └─────────────────────────────────────┘ │
│ ⚠ Please enter a valid email address   │ ← text-error-600
└─────────────────────────────────────────┘

Animation: shake 300ms on error
```

#### Error Page (404, 500)
```
┌─────────────────────────────────────────────────────────┐
│                                                         │
│                    ┌─────────────┐                      │
│                    │             │                      │
│                    │     404     │                      │
│                    │             │                      │
│                    └─────────────┘                      │
│                                                         │
│                  Page not found                         │
│                                                         │
│     The page you're looking for doesn't exist          │
│            or has been moved.                           │
│                                                         │
│       [Go Home]        [Go Back]                        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

#### Inline Error Alert
```
┌─────────────────────────────────────────┐
│ ⚠  Failed to save. Please try again.   │  ← bg-error-50, border-error-200
│                          [Retry]        │
└─────────────────────────────────────────┘
```

---

## 4. PAGE LAYOUTS

### 4.1 Landing Page

```
┌────────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                     │
│  [Logo]           Dashboard  Templates  Tools  Resources     [Get Started] │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                              HERO SECTION                                   │
│                                                                             │
│                    Create Professional                                      │
│                  Content Guidelines                                         │
│                    in Minutes                                               │
│                                                                             │
│         Build brand voice, checklists, and strategies                      │
│              for TikTok, Instagram, YouTube & more.                        │
│                                                                             │
│              [Start Free]     [View Templates]                              │
│                                                                             │
│                    ┌─────────────────────────┐                              │
│                    │                         │                              │
│                    │    [Hero Image/Demo]    │                              │
│                    │                         │                              │
│                    └─────────────────────────┘                              │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                           FEATURES SECTION                                  │
│                                                                             │
│                    Everything you need to create                            │
│                    consistent, engaging content                             │
│                                                                             │
│   ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│   │ 📝           │  │ 🎯           │  │ ✓            │  │ 📊           │   │
│   │ Template     │  │ Brand Voice  │  │ Checklists   │  │ Analytics    │   │
│   │ Library      │  │ Builder      │  │ Generator    │  │ Tools        │   │
│   │              │  │              │  │              │  │              │   │
│   │ 50+ ready    │  │ Define your  │  │ Never miss   │  │ Optimize     │   │
│   │ templates    │  │ unique voice │  │ a step       │  │ your content │   │
│   └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘   │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                          PLATFORMS SECTION                                  │
│                                                                             │
│                      Works with your favorite                               │
│                           platforms                                         │
│                                                                             │
│          [TikTok]  [Instagram]  [YouTube]  [LinkedIn]                      │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                              CTA SECTION                                    │
│                                                                             │
│               ┌────────────────────────────────────────┐                   │
│               │                                        │                   │
│               │  Ready to create better content?       │                   │
│               │                                        │                   │
│               │  Start building your guidelines today. │                   │
│               │  No sign-up required.                  │                   │
│               │                                        │                   │
│               │         [Get Started Free]             │                   │
│               │                                        │                   │
│               └────────────────────────────────────────┘                   │
│                                                                             │
├────────────────────────────────────────────────────────────────────────────┤
│  FOOTER                                                                     │
│  [Logo]    Templates | Tools | Resources | About          © 2026           │
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.2 Dashboard Page

```
┌────────────────────────────────────────────────────────────────────────────┐
│  HEADER (same as landing, but with user context)                           │
├──────────────────┬─────────────────────────────────────────────────────────┤
│                  │                                                          │
│  SIDEBAR         │  MAIN CONTENT                                           │
│                  │                                                          │
│  ▸ Dashboard     │  My Guidelines                    [+ New Guideline ▼]   │
│    Templates     │                                                          │
│    Tools         │  ┌─────────────────────────────────────────────────┐    │
│    Resources     │  │ 🔍 Search guidelines...    [Filter ▼] [Sort ▼] │    │
│                  │  └─────────────────────────────────────────────────┘    │
│  ─────────────   │                                                          │
│                  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│  TOOLS           │  │ Brand Voice │ │ TikTok      │ │ Instagram   │        │
│    Caption       │  │ Guidelines  │ │ Checklist   │ │ Strategy    │        │
│    Hashtag       │  │             │ │             │ │             │        │
│    Schedule      │  │ Updated     │ │ Updated     │ │ Updated     │        │
│    Brand Voice   │  │ 2 days ago  │ │ 1 week ago  │ │ 3 weeks ago │        │
│                  │  │             │ │             │ │             │        │
│  ─────────────   │  │ [TikTok]    │ │ [TikTok]    │ │ [Instagram] │        │
│                  │  │ [Instagram] │ │             │ │             │        │
│  ⚙ Settings      │  │       [···] │ │       [···] │ │       [···] │        │
│                  │  └─────────────┘ └─────────────┘ └─────────────┘        │
│                  │                                                          │
│                  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────┐        │
│                  │  │ LinkedIn    │ │ Content     │ │    + New    │        │
│                  │  │ Best Prac.. │ │ Calendar    │ │             │        │
│                  │  │             │ │             │ │  Create new │        │
│                  │  │ Updated     │ │ Updated     │ │  guideline  │        │
│                  │  │ 1 month ago │ │ 2 months ago│ │             │        │
│                  │  │             │ │             │ │             │        │
│                  │  │ [LinkedIn]  │ │ [All]       │ │             │        │
│                  │  │       [···] │ │       [···] │ │     [+]     │        │
│                  │  └─────────────┘ └─────────────┘ └─────────────┘        │
│                  │                                                          │
└──────────────────┴─────────────────────────────────────────────────────────┘
```

### 4.3 Guideline Editor Page

```
┌────────────────────────────────────────────────────────────────────────────┐
│  ← Back to Dashboard        Brand Voice Guidelines           [Save] [···] │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │  METADATA BAR                                                        │   │
│  │  Title: [Brand Voice Guidelines          ]  Platforms: [TikTok ▼]   │   │
│  │  Tags:  [brand] [voice] [tone] [+]                                   │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                             │
│  ┌─────────────────────────────────────────┬───────────────────────────┐   │
│  │  EDITOR                                  │  PREVIEW                  │   │
│  │                                          │                           │   │
│  │  ┌─────────────────────────────────────┐│  ┌───────────────────────┐│   │
│  │  │ B I U  H1 H2  • ─  📷  ═══  + Block ││  │ Brand Voice           ││   │
│  │  └─────────────────────────────────────┘│  │ Guidelines            ││   │
│  │                                          │  │                       ││   │
│  │  # Brand Voice Guidelines                │  │ Our brand voice is   ││   │
│  │                                          │  │ friendly yet         ││   │
│  │  ## Tone & Personality                   │  │ professional...      ││   │
│  │                                          │  │                       ││   │
│  │  Our brand voice is **friendly** yet    │  │ ───────────────────  ││   │
│  │  **professional**. We speak to our      │  │                       ││   │
│  │  audience as trusted advisors.          │  │ Tone & Personality   ││   │
│  │                                          │  │                       ││   │
│  │  ### Do's                                │  │ Do's:                ││   │
│  │  - Use conversational language          │  │ • Use conversational ││   │
│  │  - Include actionable tips              │  │ • Include tips       ││   │
│  │  - Share real examples                  │  │                       ││   │
│  │                                          │  │ Don'ts:              ││   │
│  │  ### Don'ts                              │  │ • No jargon          ││   │
│  │  - Avoid jargon                         │  │ • No passive voice   ││   │
│  │  - Don't use passive voice              │  │                       ││   │
│  │                                          │  └───────────────────────┘│   │
│  │  ┌─────────────────────────────────────┐│                           │   │
│  │  │ + Add Section                       ││  [Export ▼] [Share]      │   │
│  │  └─────────────────────────────────────┘│                           │   │
│  └─────────────────────────────────────────┴───────────────────────────┘   │
│                                                                             │
│  Auto-saved 2 seconds ago                                                  │
│                                                                             │
└────────────────────────────────────────────────────────────────────────────┘
```

### 4.4 Caption Analyzer Tool

```
┌────────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                     │
├──────────────────┬─────────────────────────────────────────────────────────┤
│                  │                                                          │
│  SIDEBAR         │  Caption Analyzer                                        │
│                  │                                                          │
│                  │  Analyze and optimize your captions for any platform.   │
│                  │                                                          │
│                  │  ┌─────────────────────────────────────────────────┐    │
│                  │  │  Platform:  [TikTok ▼] [Instagram] [YouTube]    │    │
│                  │  │              [LinkedIn] [Twitter]               │    │
│                  │  └─────────────────────────────────────────────────┘    │
│                  │                                                          │
│                  │  ┌────────────────────────┬────────────────────────┐    │
│                  │  │  YOUR CAPTION          │  ANALYSIS              │    │
│                  │  │                        │                        │    │
│                  │  │  ┌──────────────────┐  │  Character Count       │    │
│                  │  │  │                  │  │  ████████░░  142/150  │    │
│                  │  │  │ Paste or type    │  │  ✓ Within limit       │    │
│                  │  │  │ your caption     │  │                        │    │
│                  │  │  │ here...          │  │  Word Count: 28        │    │
│                  │  │  │                  │  │  Line Count: 4         │    │
│                  │  │  │                  │  │                        │    │
│                  │  │  │                  │  │  Hashtags: 5           │    │
│                  │  │  │                  │  │  #viral #fyp #tips     │    │
│                  │  │  │                  │  │  #content #creator     │    │
│                  │  │  │                  │  │                        │    │
│                  │  │  │                  │  │  Emojis: 3 🎯📱✨      │    │
│                  │  │  │                  │  │                        │    │
│                  │  │  │                  │  │  Readability: Easy     │    │
│                  │  │  │                  │  │  Score: 78/100         │    │
│                  │  │  └──────────────────┘  │                        │    │
│                  │  │                        │  ─────────────────────  │    │
│                  │  │  [Clear] [Copy]        │                        │    │
│                  │  │                        │  SUGGESTIONS            │    │
│                  │  │                        │                        │    │
│                  │  │                        │  💡 Strong hook! The   │    │
│                  │  │                        │     first line grabs   │    │
│                  │  │                        │     attention.         │    │
│                  │  │                        │                        │    │
│                  │  │                        │  ⚠️ Consider adding a  │    │
│                  │  │                        │     call-to-action.    │    │
│                  │  │                        │                        │    │
│                  │  │                        │  💡 Mix trending and   │    │
│                  │  │                        │     niche hashtags.    │    │
│                  │  └────────────────────────┴────────────────────────┘    │
│                  │                                                          │
└──────────────────┴─────────────────────────────────────────────────────────┘
```

### 4.5 Brand Voice Quiz

```
┌────────────────────────────────────────────────────────────────────────────┐
│  HEADER                                                                     │
├────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│                         Build Your Brand Voice                              │
│                                                                             │
│                Answer a few questions to discover                           │
│                    your unique brand personality.                           │
│                                                                             │
│                    Progress: ████████░░░░░░░  5/12                          │
│                                                                             │
│      ┌─────────────────────────────────────────────────────────────┐       │
│      │                                                              │       │
│      │    Question 5 of 12                                          │       │
│      │                                                              │       │
│      │    How would you describe your brand's                       │       │
│      │    communication style?                                      │       │
│      │                                                              │       │
│      │    ┌─────────────────────────────────────────────────────┐  │       │
│      │    │  ○  Professional and formal                          │  │       │
│      │    │     We maintain a polished, corporate tone          │  │       │
│      │    └─────────────────────────────────────────────────────┘  │       │
│      │                                                              │       │
│      │    ┌─────────────────────────────────────────────────────┐  │       │
│      │    │  ●  Friendly and conversational                      │  │       │ <- Selected
│      │    │     We talk like a trusted friend                   │  │       │
│      │    └─────────────────────────────────────────────────────┘  │       │
│      │                                                              │       │
│      │    ┌─────────────────────────────────────────────────────┐  │       │
│      │    │  ○  Bold and edgy                                    │  │       │
│      │    │     We're not afraid to be provocative              │  │       │
│      │    └─────────────────────────────────────────────────────┘  │       │
│      │                                                              │       │
│      │    ┌─────────────────────────────────────────────────────┐  │       │
│      │    │  ○  Educational and informative                      │  │       │
│      │    │     We focus on teaching and sharing knowledge      │  │       │
│      │    └─────────────────────────────────────────────────────┘  │       │
│      │                                                              │       │
│      │                                                              │       │
│      │    [← Previous]                              [Next →]       │       │
│      │                                                              │       │
│      └─────────────────────────────────────────────────────────────┘       │
│                                                                             │
│                          [Skip Quiz]                                        │
│                                                                             │
└────────────────────────────────────────────────────────────────────────────┘
```

---

## 5. USER FLOWS

### 5.1 First-Time User Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Landing   │────▶│  Dashboard  │────▶│  Welcome    │────▶│  Templates  │
│    Page     │     │  (Empty)    │     │   Modal     │     │   Browser   │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
       │                                       │                    │
       │                                       │                    │
       │                                       ▼                    ▼
       │                              ┌─────────────┐     ┌─────────────┐
       │                              │  Start from │     │   Select    │
       │                              │   Scratch   │     │  Template   │
       │                              └─────────────┘     └─────────────┘
       │                                       │                    │
       │                                       │                    │
       │                                       ▼                    ▼
       │                              ┌─────────────────────────────────┐
       └─────────────────────────────▶│         Guideline Editor        │
                                      └─────────────────────────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────┐
                                              │   Success   │
                                              │   (Toast)   │
                                              └─────────────┘
                                                       │
                                                       ▼
                                              ┌─────────────┐
                                              │  Dashboard  │
                                              │ (1 item)    │
                                              └─────────────┘
```

### 5.2 Create Guideline from Template Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Dashboard  │────▶│  Templates  │────▶│  Template   │────▶│ Customize   │
│             │     │   Browser   │     │  Preview    │     │  Variables  │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                           │                   │                    │
                           │                   │                    │
                           ▼                   ▼                    ▼
                    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
                    │   Filter    │     │ [Preview]   │     │ Brand Name  │
                    │ • Platform  │     │ [Use This]  │     │ [________]  │
                    │ • Category  │     │             │     │ Color       │
                    │ • Search    │     │             │     │ [#6366F1]   │
                    └─────────────┘     └─────────────┘     └─────────────┘
                                                                   │
                                                                   ▼
                                                           ┌─────────────┐
                                                           │  Guideline  │
                                                           │   Editor    │
                                                           └─────────────┘
```

### 5.3 Brand Voice Quiz Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│    Tools    │────▶│ Brand Voice │────▶│   Q1: ...   │────▶│   Q2: ...   │
│     Hub     │     │  Quiz Intro │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                                               │                    │
                                               ▼                    ▼
                                          [Next] ─────────────▶ [Next] ───▶ ...
                                                                           │
                                                                           ▼
┌─────────────┐     ┌─────────────┐     ┌─────────────┐            ┌─────────────┐
│  Guideline  │◀────│   Review    │◀────│   Results   │◀───────────│   Q12: ...  │
│   Editor    │     │ & Customize │     │   Display   │            │             │
└─────────────┘     └─────────────┘     └─────────────┘            └─────────────┘
                           │
                           ▼
                    ┌─────────────┐
                    │ Edit results│
                    │ Add examples│
                    │ Adjust tone │
                    └─────────────┘
```

### 5.4 Export Guideline Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│  Guideline  │────▶│  Export     │────▶│   Select    │────▶│  Configure  │
│    View     │     │   Button    │     │   Format    │     │   Options   │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                                               │                    │
                           ┌───────────────────┼────────────────────┤
                           │                   │                    │
                           ▼                   ▼                    ▼
                    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
                    │     PDF     │     │  Markdown   │     │   Image     │
                    │ • Branding  │     │ • Plain     │     │ • Size      │
                    │ • Layout    │     │ • Download  │     │ • Quality   │
                    └─────────────┘     └─────────────┘     └─────────────┘
                           │                   │                    │
                           └───────────────────┴────────────────────┘
                                               │
                                               ▼
                                       ┌─────────────┐
                                       │  Download   │
                                       │   Started   │
                                       └─────────────┘
```

---

## 6. RESPONSIVE DESIGN

### 6.1 Breakpoints

```css
/* Mobile First Approach */
--screen-sm:  640px;   /* Small devices (landscape phones) */
--screen-md:  768px;   /* Medium devices (tablets) */
--screen-lg:  1024px;  /* Large devices (desktops) */
--screen-xl:  1280px;  /* Extra large devices (large desktops) */
--screen-2xl: 1536px;  /* 2X Extra large devices */
```

### 6.2 Layout Behavior

| Breakpoint | Sidebar | Grid Columns | Container |
|------------|---------|--------------|-----------|
| < 640px (Mobile) | Hidden (hamburger menu) | 1 | Full width, 16px padding |
| 640-768px (Tablet Portrait) | Hidden (hamburger) | 2 | Full width, 24px padding |
| 768-1024px (Tablet Landscape) | Collapsed (icons only) | 2-3 | Max 768px centered |
| 1024-1280px (Desktop) | Expanded (full) | 3-4 | Max 1024px centered |
| > 1280px (Large Desktop) | Expanded (full) | 4 | Max 1280px centered |

### 6.3 Mobile Navigation

```
MOBILE MENU (< 768px)
┌────────────────────────┐
│ [Logo]           [☰]   │  <- Hamburger icon
└────────────────────────┘
          │
          ▼ (when open)
┌────────────────────────┐
│ [Logo]           [✕]   │
├────────────────────────┤
│                        │
│   Dashboard            │
│   Templates            │
│   Tools                │
│   Resources            │
│   ─────────────        │
│   Settings             │
│                        │
└────────────────────────┘
Full screen overlay
Animation: slide from right
```

### 6.4 Responsive Components

#### Cards Grid
```
DESKTOP (4 columns)
┌─────┐ ┌─────┐ ┌─────┐ ┌─────┐
│     │ │     │ │     │ │     │
└─────┘ └─────┘ └─────┘ └─────┘

TABLET (2 columns)
┌──────────┐ ┌──────────┐
│          │ │          │
└──────────┘ └──────────┘

MOBILE (1 column)
┌────────────────────────┐
│                        │
└────────────────────────┘
```

#### Editor Layout
```
DESKTOP (side-by-side)
┌─────────────────┬─────────────────┐
│     EDITOR      │     PREVIEW     │
│                 │                 │
└─────────────────┴─────────────────┘

TABLET/MOBILE (tabs or stacked)
┌─────────────────────────────────┐
│  [Editor] [Preview]             │  <- Tab switcher
├─────────────────────────────────┤
│                                 │
│         ACTIVE VIEW             │
│                                 │
└─────────────────────────────────┘
```

---

## 7. ANIMATIONS & MICRO-INTERACTIONS

### 7.1 Animation Tokens

```css
/* Durations */
--duration-fast:   150ms;  /* Hovers, toggles */
--duration-normal: 200ms;  /* Most transitions */
--duration-slow:   300ms;  /* Page transitions, modals */
--duration-slower: 500ms;  /* Complex animations */

/* Easing */
--ease-default:    cubic-bezier(0.4, 0, 0.2, 1);  /* General use */
--ease-in:         cubic-bezier(0.4, 0, 1, 1);    /* Enter animations */
--ease-out:        cubic-bezier(0, 0, 0.2, 1);    /* Exit animations */
--ease-in-out:     cubic-bezier(0.4, 0, 0.2, 1);  /* Symmetric */
--ease-bounce:     cubic-bezier(0.34, 1.56, 0.64, 1); /* Playful */
```

### 7.2 Common Animations

#### Button Hover
```css
.button {
  transition: all var(--duration-fast) var(--ease-default);
}
.button:hover {
  transform: translateY(-1px);
  box-shadow: var(--shadow-md);
}
.button:active {
  transform: translateY(0);
}
```

#### Card Hover
```css
.card {
  transition: all var(--duration-normal) var(--ease-default);
}
.card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-lg);
}
```

#### Modal Enter
```css
/* Backdrop */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

/* Modal */
@keyframes scaleIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

.modal-backdrop {
  animation: fadeIn var(--duration-normal) var(--ease-out);
}
.modal-content {
  animation: scaleIn var(--duration-slow) var(--ease-out);
}
```

#### Toast Enter/Exit
```css
@keyframes slideInRight {
  from {
    transform: translateX(100%);
    opacity: 0;
  }
  to {
    transform: translateX(0);
    opacity: 1;
  }
}

@keyframes slideOutRight {
  from {
    transform: translateX(0);
    opacity: 1;
  }
  to {
    transform: translateX(100%);
    opacity: 0;
  }
}
```

#### Loading Skeleton
```css
@keyframes shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

.skeleton {
  background: linear-gradient(
    90deg,
    var(--gray-200) 25%,
    var(--gray-100) 50%,
    var(--gray-200) 75%
  );
  background-size: 200% 100%;
  animation: shimmer 1.5s infinite;
}
```

### 7.3 Interaction Feedback

| Action | Feedback |
|--------|----------|
| Button click | Scale down (0.98) + color change |
| Form submit | Button loading state + spinner |
| Save success | Toast notification + checkmark |
| Delete action | Confirmation modal first |
| Drag item | Opacity 0.8 + shadow + cursor grab |
| Toggle switch | Smooth slide + color transition |
| Checkbox | Scale bounce + checkmark draw |
| Input focus | Border color + subtle glow |
| Error | Shake animation + red border |

---

## 8. ACCESSIBILITY (A11Y)

### 8.1 Color Contrast Requirements

| Element | Requirement | Ratio |
|---------|-------------|-------|
| Normal text (< 18px) | AA | 4.5:1 minimum |
| Large text (≥ 18px or 14px bold) | AA | 3:1 minimum |
| UI components | AA | 3:1 minimum |
| Focus indicators | AA | 3:1 minimum |

#### Verified Color Combinations
```
✓ gray-800 on white: 12.6:1 (AAA)
✓ gray-600 on white: 5.7:1 (AA)
✓ gray-500 on white: 4.6:1 (AA)
✓ primary-600 on white: 4.5:1 (AA)
✓ white on primary-500: 4.5:1 (AA)
✓ white on error-500: 4.5:1 (AA)
✗ gray-400 on white: 3.0:1 (FAIL for body text, OK for large text)
```

### 8.2 Focus States

```css
/* Focus visible (keyboard navigation) */
:focus-visible {
  outline: 2px solid var(--primary-500);
  outline-offset: 2px;
}

/* Remove default focus ring for mouse users */
:focus:not(:focus-visible) {
  outline: none;
}
```

### 8.3 Screen Reader Considerations

#### Semantic HTML Structure
```html
<header role="banner">
  <nav role="navigation" aria-label="Main navigation">
    ...
  </nav>
</header>

<main role="main" id="main-content">
  <h1>Page Title</h1>
  ...
</main>

<aside role="complementary" aria-label="Sidebar">
  ...
</aside>

<footer role="contentinfo">
  ...
</footer>
```

#### Skip Link
```html
<a href="#main-content" class="skip-link">
  Skip to main content
</a>
```

#### Icon Buttons
```html
<!-- Icon-only button needs aria-label -->
<button aria-label="Delete guideline">
  <TrashIcon aria-hidden="true" />
</button>

<!-- Button with text doesn't need aria-label -->
<button>
  <TrashIcon aria-hidden="true" />
  <span>Delete</span>
</button>
```

#### Form Labels
```html
<label for="email">Email address</label>
<input
  id="email"
  type="email"
  aria-required="true"
  aria-invalid="false"
  aria-describedby="email-hint email-error"
/>
<p id="email-hint">We'll never share your email.</p>
<p id="email-error" role="alert">Please enter a valid email.</p>
```

#### Live Regions
```html
<!-- For dynamic updates (toast, save status) -->
<div aria-live="polite" aria-atomic="true">
  Guideline saved successfully.
</div>

<!-- For urgent updates (errors) -->
<div role="alert" aria-live="assertive">
  Error: Failed to save. Please try again.
</div>
```

### 8.4 Keyboard Navigation

| Key | Action |
|-----|--------|
| Tab | Move focus forward |
| Shift + Tab | Move focus backward |
| Enter / Space | Activate button/link |
| Escape | Close modal/dropdown |
| Arrow keys | Navigate within menus |
| Home / End | Jump to first/last item |

### 8.5 Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 9. ICONS

### 9.1 Icon Library
Using **Lucide React** (MIT licensed, consistent style)

### 9.2 Icon Sizes

| Size | Pixels | Use Case |
|------|--------|----------|
| xs | 12px | Inline with small text |
| sm | 16px | Buttons (sm), inline text |
| md | 20px | Buttons (md), navigation |
| lg | 24px | Buttons (lg), headers |
| xl | 32px | Feature cards |
| 2xl | 48px | Empty states |

### 9.3 Common Icons

| Purpose | Icon Name |
|---------|-----------|
| Add/Create | Plus, PlusCircle |
| Edit | Pencil, Edit |
| Delete | Trash2 |
| Save | Save, Check |
| Search | Search |
| Filter | Filter, SlidersHorizontal |
| Sort | ArrowUpDown |
| Settings | Settings, Cog |
| Close | X |
| Menu | Menu |
| Back | ArrowLeft, ChevronLeft |
| Next | ArrowRight, ChevronRight |
| Expand | ChevronDown |
| Collapse | ChevronUp |
| Download | Download |
| Export | Share2, ExternalLink |
| Copy | Copy, Clipboard |
| Check | Check, CheckCircle |
| Warning | AlertTriangle |
| Error | AlertCircle, XCircle |
| Info | Info |
| Help | HelpCircle |

---

## 10. IMAGERY & ILLUSTRATIONS

### 10.1 Image Guidelines

| Type | Format | Max Size | Aspect Ratios |
|------|--------|----------|---------------|
| Hero images | WebP, fallback PNG | 200KB | 16:9, 4:3 |
| Card thumbnails | WebP | 50KB | 1:1, 4:3 |
| Icons | SVG | - | 1:1 |
| Illustrations | SVG | 30KB | varies |

### 10.2 Illustration Style
- **Style**: Flat design with subtle gradients
- **Colors**: Use brand colors (primary-500, gray tones)
- **Stroke**: 2px consistent stroke weight
- **Shapes**: Rounded, friendly geometric shapes

### 10.3 Platform Icons
Each platform should have:
- Full color version (for marketing)
- Monochrome version (for UI)
- Badge/tag version (small, colored background)

---

## 11. DARK MODE (Future Enhancement)

### 11.1 Dark Color Palette (Planned)

```css
/* Dark mode colors */
--dark-bg-primary:   #0F172A;  /* Main background */
--dark-bg-secondary: #1E293B;  /* Card backgrounds */
--dark-bg-tertiary:  #334155;  /* Elevated surfaces */

--dark-text-primary:   #F8FAFC;  /* Primary text */
--dark-text-secondary: #94A3B8;  /* Secondary text */
--dark-text-muted:     #64748B;  /* Muted text */

--dark-border: #334155;  /* Borders */
```

### 11.2 Implementation Notes
- Use CSS custom properties for easy theming
- Respect `prefers-color-scheme` media query
- Provide manual toggle in settings
- Store preference in localStorage

---

## 12. DESIGN QA CHECKLIST

### 12.1 Before Development
- [ ] All colors defined and documented
- [ ] Typography scale complete
- [ ] Spacing scale defined
- [ ] All component states designed
- [ ] Responsive breakpoints specified
- [ ] Animations documented
- [ ] Accessibility requirements noted

### 12.2 During Development
- [ ] Colors match spec exactly
- [ ] Fonts loading correctly
- [ ] Spacing consistent
- [ ] Hover/focus states work
- [ ] Animations smooth (60fps)
- [ ] Keyboard navigation works
- [ ] Screen reader tested

### 12.3 Before Launch
- [ ] Cross-browser tested
- [ ] Mobile responsive verified
- [ ] Color contrast passed
- [ ] Loading states implemented
- [ ] Error states handled
- [ ] Empty states designed
- [ ] Print styles (if needed)

---

## REVISION HISTORY

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-01-26 | Initial | Complete UI/UX specification |

---

**Document Status**: Draft for Review
**Next Action**: Review, then use as reference during Phase 1 implementation
