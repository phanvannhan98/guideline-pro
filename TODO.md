# TODO - Feature Roadmap

## 🟢 COMPLETED

### 0. Edit Guideline ✅
- [x] Implement step-based editor cho `/guidelines/[id]/edit`
- [x] Load guideline data từ IndexedDB
- [x] Edit title, description, category, estimated_time
- [x] Add/Edit/Delete steps
- [x] Reorder steps (move up/down buttons)
- [x] Save changes về IndexedDB
- [x] "Chưa lưu" indicator khi có thay đổi
- [x] Validation trước khi save
- [x] Drag-drop reorder steps (enhancement)
- [x] Auto-save draft khi đang edit ✅ (feature #7)
- [x] Preview mode trong editor (enhancement)

---

## MVP Features

### 1. Guideline từ URL ✅
- [x] Paste link bài viết/video → AI extract thành guideline step-by-step
- [x] Tích hợp vào textarea trong trang tạo guideline bằng AI (`/guidelines/new`)
- [x] Detect URL trong input → hiện option "Extract from URL"
- [ ] Support: blog posts, YouTube videos, articles (depends on AI capability)

### 2. Fork Guideline ✅
- [x] Thêm nút "Fork" trên guideline detail page
- [x] Fork về → tạo bản copy có thể edit
- [x] Hiển thị "Forked" badge
- [ ] Tích hợp vào textarea trang tạo guideline: paste guideline ID/link → import

### 3. Share Link (Public Guideline) ✅
- [x] Tạo public link cho guideline
- [x] Ai cũng xem được không cần đăng nhập
- [x] Route: `/g/[shortId]`
- [x] Copy link button trên guideline detail

### 4. Export PDF đẹp ✅
- [x] Export guideline thành PDF
- [x] Design sẵn sàng in
- [x] Include: title, steps, code, notes
- [x] Dùng jsPDF

### 5. Embed Media trong Step ✅
- [x] Mỗi step có thể chứa ảnh minh họa
- [x] Support paste URL ảnh
- [x] Embed YouTube video
- [x] Preview media trong editor
- [x] Responsive display khi xem guideline

### 6. Step Attachments ✅
- [x] Đính kèm file vào step (via URL)
- [x] Link external
- [x] Hiển thị attachment khi xem
- [ ] Upload file (requires backend/storage)

### 7. Auto-save Draft ✅
- [x] Tự động save draft khi đang viết
- [x] Tắt browser → vào lại vẫn còn
- [x] Hiển thị "Draft saved" indicator
- [x] Option restore từ draft

### 8. AI Q&A về Guideline ✅
- [x] Chat với AI về guideline đang xem
- [x] Hỏi "Step 3 nghĩa là sao?" → AI giải thích
- [x] Context-aware: AI hiểu nội dung guideline
- [x] Floating chat button trên guideline detail

### 9. AI Suggest Missing Steps ✅
- [x] AI analyze guideline đang tạo/edit
- [x] Detect "Có vẻ thiếu step giữa step 2 và 3"
- [x] Suggest thêm step cụ thể
- [x] 1-click insert suggested step

### 10. AI Rewrite Step ✅
- [x] Step viết chưa rõ → AI rewrite cho dễ hiểu
- [x] Giữ nguyên ý nghĩa, cải thiện diễn đạt
- [x] Button "Improve this step" (magic wand icon) trên mỗi step
- [x] Preview trước khi apply (enhancement)

### 11. AI Generate Title ✅
- [x] Viết xong steps → AI suggest title phù hợp
- [x] Multiple suggestions để chọn
- [x] "How to...", "Guide to...", "Step-by-step..."

### 12. AI Explain Terms ✅
- [x] Highlight từ khó trong step → AI giải thích
- [x] Hover = tooltip definition
- [x] Auto-detect technical terms
- [x] Glossary tự động cho guideline

---

## Implementation Notes

**Features 1 & 2** sẽ được tích hợp vào trang `/guidelines/new`:
- Textarea hiện tại cho phép nhập prompt
- Thêm detection: nếu user paste URL → offer "Extract guideline from this URL"
- Thêm detection: nếu user paste guideline link → offer "Fork this guideline"

**Feature 3** cần:
- Thêm field `isPublic` và `shareId` vào guideline schema
- Tạo public route không cần auth

**Feature 4** đã có sẵn jsPDF trong project, cần improve design
