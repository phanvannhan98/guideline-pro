# Refactoring Changelog - Guideline Platform

**Ngày thực hiện:** 2026-01-31
**Mục tiêu:** Chuyển đổi từ Content Creator Hub sang Guideline Platform theo requirements mới

---

## Tổng quan thay đổi

Codebase đã được refactor từ một platform tập trung vào content creators (TikTok, Instagram, YouTube) sang một **Guideline Platform** đa năng cho mọi lĩnh vực (tech, ops, content, onboarding, marketing...).

### Thay đổi chính:
1. Data schema từ `sections[]` sang `steps[]`
2. Thêm video generation với Remotion
3. UI step-based với timeline và progress tracking
4. Category-based thay vì platform-based

---

## 1. Data Schema (`src/types/guideline.ts`)

### Trước (Old)
```typescript
interface Guideline {
  id: string;
  title: string;
  type: GuidelineType; // brand-voice, content-checklist, etc.
  platform?: Platform[]; // tiktok, instagram, youtube...
  content: {
    sections: Section[];
  };
  // ...
}

interface Section {
  id: string;
  type: SectionType; // text, list, code, etc.
  title: string;
  content: string;
}
```

### Sau (New)
```typescript
interface Guideline {
  id: string;
  title: string;
  description: string;
  category: GuidelineCategory; // tech, ops, content, onboarding, marketing...
  estimated_time: string; // "10 phút", "30 phút"
  steps: GuidelineStep[];
  metadata: GuidelineMetadata;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

interface GuidelineStep {
  id: string;
  title: string;
  goal: string;
  content: string;
  code: string | null;
  common_mistake: string | null;
  duration_frames: number; // For video generation
  order: number;
}

interface GuidelineMetadata {
  isFavorite: boolean;
  viewCount: number;
  lastViewedAt?: Date;
  hasVideo: boolean;
  videoUrl?: string;
}
```

### Types mới được thêm:
- `GuidelineCategory`: tech | ops | content | onboarding | marketing | development | design | other
- `StepStatus`: pending | in_progress | completed
- `StepWithProgress`: Step với runtime progress state
- `GuidelineProgress`: Track tiến độ người dùng qua các steps
- `GuidelineSummary`: Lightweight version cho card display
- `CreateGuidelineInput`, `UpdateGuidelineInput`: Input types

---

## 2. Database Schema (`src/lib/db/`)

### `index.ts`
- Đổi tên database từ `ContentCreatorHub` sang `GuidelinePlatform`
- Version 4 với schema mới
- Thêm table `guidelineProgress` để track tiến độ

```typescript
db.version(4).stores({
  guidelines: "id, title, category, estimated_time, createdAt, updatedAt, *tags, metadata.isFavorite, metadata.hasVideo",
  guidelineProgress: "guidelineId, currentStepId, startedAt, completedAt",
  // ... other tables
});
```

### `guidelines.ts`
Methods mới/cập nhật:
- `create()`: Tự động generate step IDs
- `getAllSummaries()`: Trả về lightweight summaries cho list view
- `getByCategory()`: Filter theo category
- `update()`: Hỗ trợ partial metadata update
- `setHasVideo()`: Set video status
- `getCountByCategory()`: Stats theo category

### `progressRepository` (mới)
```typescript
progressRepository = {
  getProgress(guidelineId): Promise<GuidelineProgress>
  startGuideline(guidelineId, firstStepId): Promise<GuidelineProgress>
  updateStepStatus(guidelineId, stepId, status): Promise<GuidelineProgress>
  completeStep(guidelineId, stepId, nextStepId): Promise<GuidelineProgress>
  resetProgress(guidelineId): Promise<void>
  isCompleted(guidelineId): Promise<boolean>
}
```

### `seed-guidelines.ts` (mới)
- 3 sample guidelines được tạo sẵn
- Auto-seed khi database trống
- Hàm `resetAndSeedGuidelines()` để reset data

---

## 3. UI Components mới

### `StepCard` (`src/components/features/guideline/step-card.tsx`)
Component hiển thị một step trong guideline.

**Props:**
```typescript
interface StepCardProps {
  step: GuidelineStep;
  stepNumber: number;
  status: StepStatus;
  onComplete: (stepId: string) => void;
  isCompact?: boolean;
}
```

**Features:**
- Step number badge với màu theo status
- Goal section (highlighted)
- Content section
- Code block với copy button
- Common mistake warning
- Completion checkbox
- Compact mode (ẩn content và common_mistake)

### `Timeline` (`src/components/features/guideline/timeline.tsx`)
Component hiển thị tiến độ và danh sách steps.

**Props:**
```typescript
interface TimelineProps {
  steps: GuidelineStep[];
  stepsProgress: Record<string, StepStatus>;
  currentStepId: string | null;
  onStepClick: (stepId: string) => void;
}
```

**Features:**
- Progress bar (% hoàn thành)
- Step count (completed/total)
- Step list với status icons
- Click để scroll đến step
- Current step indicator

### `GuidelineCard` (updated - `src/components/features/guideline/guideline-card.tsx`)
**Thay đổi:**
- Props từ `Guideline` sang `GuidelineSummary`
- Hiển thị `estimated_time` và `stepCount`
- Badge cho `category` thay vì `platform`
- Video indicator icon

---

## 4. Video Generation (Remotion)

### Packages installed
```json
{
  "remotion": "^4.x",
  "@remotion/player": "^4.x",
  "@remotion/cli": "^4.x"
}
```

### `GuidelineVideo` (`src/components/video/guideline-video.tsx`)
React component cho Remotion composition.

**Structure:**
1. **IntroScene** (90 frames / 1.5s)
   - Title animation
   - Description fade in

2. **StepScene** (duration_frames mỗi step)
   - Step number badge
   - Goal highlight
   - Content
   - Code block
   - Common mistake warning (sau 60 frames)
   - Progress bar

3. **OutroScene** (60 frames / 1s)
   - Completion checkmark
   - "Hoàn thành!" message

**Animations:**
- Spring animations cho titles
- Fade in/out transitions
- Progress bar animation

### `VideoPlayer` (`src/components/video/video-player.tsx`)
Wrapper component sử dụng `@remotion/player`.

**Features:**
- Auto-calculate duration từ steps
- 1920x1080 resolution, 60fps
- Controls, click to play, double-click fullscreen
- Dynamic import để tránh SSR issues

---

## 5. Pages cập nhật

### `/guidelines` (`src/app/guidelines/page.tsx`)
**Thay đổi:**
- Filter theo `category` thay vì `platform` và `type`
- Sử dụng `GuidelineSummary` và `GuidelineCard` mới
- Auto-seed sample guidelines
- Labels tiếng Việt

### `/guidelines/[id]` (`src/app/guidelines/[id]/client.tsx`)
**Redesign hoàn toàn:**

**Above the fold:**
- Category badge
- Completion badge (nếu hoàn thành)
- Title, description
- Stats: estimated_time, step count, video indicator
- Action buttons: Xem video, Bắt đầu làm, Chế độ xem

**Video section:**
- Toggle hiển thị
- Remotion VideoPlayer

**Main content:**
- 2-column layout (timeline sidebar + steps)
- Sticky timeline
- Step cards với progress tracking
- View mode toggle (full/compact)
- Completion message

### `/guidelines/new` (`src/app/guidelines/new/page.tsx`)
**Tạm thời:** Placeholder page thông báo tính năng đang phát triển.

### `/guidelines/[id]/edit` (`src/app/guidelines/[id]/edit/client.tsx`)
**Tạm thời:** Placeholder page thông báo tính năng đang phát triển.

### `/dashboard` (`src/app/dashboard/page.tsx`)
**Thay đổi:**
- Stats theo `category` thay vì `platform`
- Hiển thị category trong recent guidelines

---

## 6. Hooks cập nhật

### `use-guidelines.ts`
- Xóa `useGuidelinesByType`, `useGuidelinesByPlatform`
- Thêm `useGuidelinesByCategory`
- `update()` sử dụng `UpdateGuidelineInput`

### `index.ts`
- Export `useGuidelinesByCategory` thay vì old hooks

---

## 7. Utilities cập nhật

### `export.ts`
- PDF export với steps thay vì sections
- Markdown export với step format
- Shareable link với new data structure

---

## 8. Sample Data

### Guidelines (`public/data/guidelines/`)

**cliproxyapi-vps.json**
- Category: tech
- 10 steps
- Hướng dẫn cài CLIProxyAPI trên VPS

**docker-production-setup.json**
- Category: ops
- 10 steps
- Setup Docker production server

### Seeded Data (`src/lib/db/seed-guidelines.ts`)
3 guidelines được seed vào database:
1. Cài CLIProxyAPI trên VPS (tech)
2. Tạo kênh YouTube từ 0 (content)
3. Onboard nhân sự Dev mới (onboarding)

---

## 9. Files đã xóa/thay thế

Không có files bị xóa. Các files sau được thay thế nội dung hoàn toàn:
- `src/app/guidelines/new/page.tsx`
- `src/app/guidelines/[id]/edit/client.tsx`
- `src/app/guidelines/[id]/client.tsx`

---

## 10. Breaking Changes

1. **Guideline structure**: `content.sections` không còn tồn tại, thay bằng `steps`
2. **Type field**: Không còn `type` field, thay bằng `category`
3. **Platform field**: Không còn `platform` field
4. **Old guidelines**: Guidelines cũ với format sections sẽ không hiển thị đúng

---

## 11. Migration Notes

Nếu có data cũ trong IndexedDB:
1. Clear browser IndexedDB cho domain này
2. Hoặc sử dụng `resetAndSeedGuidelines()` để reset

---

## 12. TODO / Phase tiếp theo

- [ ] Step-based editor cho tạo/sửa guidelines
- [ ] Video rendering và export (không chỉ preview)
- [ ] AI integration để convert text thành structured steps
- [ ] Import guideline từ JSON
- [ ] Duplicate guideline
- [ ] Share guideline qua URL

---

## 13. Testing

```bash
# Development
npm run dev

# Build
npm run build

# Type check
npx tsc --noEmit
```

**URLs để test:**
- http://localhost:3000/guidelines - Danh sách với 3 mẫu
- http://localhost:3000/guidelines/cliproxyapi-vps - Chi tiết với video
- http://localhost:3000/dashboard - Dashboard

---

*Document này được tạo tự động sau quá trình refactoring.*
