# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Required Skills

When working on this project, ALWAYS read and apply these skills from `.claude/skills/skills/`:

### UI/UX Work
- **ui-ux-pro-max**: Apply when designing or modifying any UI component. Follow the Pre-Delivery Checklist.
- **frontend-design**: Apply when creating new pages or major UI changes. Use DFII scoring.
- **tailwind-patterns**: Apply when writing Tailwind CSS classes.

### Code Quality
- **react-patterns**: Apply when writing React components.
- **typescript-expert**: Apply when working with TypeScript.
- **clean-code**: Apply to all code changes.

### Workflow
- **systematic-debugging**: Apply when fixing bugs.
- **test-driven-development**: Apply when adding new features.
- **verification-before-completion**: Apply before claiming work is done.

### How to Apply Skills
1. Read the relevant SKILL.md file from `.claude/skills/skills/<skill-name>/SKILL.md`
2. Follow the guidelines and checklists in the skill
3. Run any provided scripts if available
4. Verify against the skill's quality checklist

## Project Overview

Content Creator Hub is a client-side Next.js 14 application for content creators to build guidelines, templates, and checklists for social media platforms. All data is stored locally in IndexedDB (via Dexie.js) - there is no backend.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
npm start        # Start production server
```

**Docker deployment:**
```bash
docker-compose up    # Runs app + nginx reverse proxy
```

## Architecture

### Stack
- Next.js 14 with App Router, React 18, TypeScript 5
- Tailwind CSS + shadcn/ui (Radix primitives)
- Dexie.js 4 for IndexedDB storage
- Remotion for video generation
- jsPDF + html2canvas for exports

### Directory Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── api/generate-guideline/  # Groq AI API route
│   ├── dashboard/          # User dashboard
│   ├── guidelines/         # Guideline management
│   └── templates/          # Template browser
├── components/
│   ├── features/           # Feature components (brand-voice/, checklist/, editor/, guideline/, template/, tools/)
│   ├── layout/             # Header, footer
│   ├── shared/             # Reusable components
│   ├── ui/                 # shadcn/ui primitives
│   └── video/              # Remotion video components
├── lib/
│   ├── constants/          # Platform definitions
│   ├── db/                 # Dexie schemas and seed data
│   ├── hooks/              # Custom React hooks
│   ├── storage/            # Storage utilities
│   └── utils/              # Export, text analysis utilities
└── types/                  # TypeScript type definitions
```

### Data Layer

IndexedDB tables (defined in `src/lib/db/`):
- `guidelines` - Step-based journey guidelines with progress tracking
- `guidelineProgress` - User progress per guideline
- `templates` - Reusable content templates
- `brandVoices` - Brand voice configurations
- `checklists` - Platform-specific content checklists
- `settings` - User preferences

### Key Patterns

- **Client-side only**: All data persists in browser IndexedDB
- **Path alias**: Use `@/*` for imports from `src/`
- **Component organization**: Feature components in `components/features/[feature-name]/`
- **Custom hooks**: Database operations wrapped in hooks at `lib/hooks/`

## Technical Constraints

- **No server-side features**: Static/standalone output configured
- **Groq API**: AI generation requires `GROQ_API_KEY` environment variable
- **Storage limits**: IndexedDB ~50MB browser limit
- **Text analysis**: Flesch-Kincaid readability only works for English text

## Supported Platforms

TikTok, Instagram, YouTube, LinkedIn, Twitter, Facebook - with platform-specific specs for video, image, and text content defined in `src/lib/constants/platforms.ts`.
