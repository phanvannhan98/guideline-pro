"use client";

import { useState, useMemo, useEffect } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GuidelineCard } from "@/components/features/guideline/guideline-card";
import Link from "next/link";
import {
  Plus,
  FileText,
  Search,
  Loader2,
  Trash2,
  CheckSquare,
  Square,
  X,
  ArrowUpDown,
  RefreshCw,
} from "lucide-react";
import type { GuidelineCategory, GuidelineSummary } from "@/types/guideline";

type SortOption = "updated-desc" | "updated-asc" | "title-asc" | "title-desc";

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "updated-desc", label: "Mới cập nhật" },
  { value: "updated-asc", label: "Cũ nhất" },
  { value: "title-asc", label: "Tên A-Z" },
  { value: "title-desc", label: "Tên Z-A" },
];

const CATEGORIES: { value: GuidelineCategory | ""; label: string }[] = [
  { value: "", label: "Tất cả" },
  { value: "tech", label: "Tech" },
  { value: "ops", label: "Ops" },
  { value: "content", label: "Content" },
  { value: "onboarding", label: "Onboarding" },
  { value: "marketing", label: "Marketing" },
  { value: "development", label: "Development" },
  { value: "design", label: "Design" },
  { value: "other", label: "Khác" },
];

export default function GuidelinesPage() {
  const [guidelines, setGuidelines] = useState<GuidelineSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<GuidelineCategory | "">("");
  const [sortBy, setSortBy] = useState<SortOption>("updated-desc");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Load guidelines via API
  const loadGuidelines = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (categoryFilter) params.set("category", categoryFilter);
      if (search) params.set("search", search);

      const response = await fetch(`/api/guidelines?${params.toString()}`);
      if (!response.ok) throw new Error("Failed to fetch");

      const data = await response.json();
      setGuidelines(data.guidelines);
    } catch (error) {
      console.error("Failed to load guidelines:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGuidelines();
  }, [categoryFilter, search]);

  const filteredGuidelines = useMemo(() => {
    let result = guidelines;

    // Sort
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case "updated-desc":
          return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
        case "updated-asc":
          return new Date(a.updatedAt).getTime() - new Date(b.updatedAt).getTime();
        case "title-asc":
          return a.title.localeCompare(b.title);
        case "title-desc":
          return b.title.localeCompare(a.title);
        default:
          return 0;
      }
    });

    return result;
  }, [guidelines, sortBy]);

  const handleDelete = async (id: string) => {
    if (confirm("Bạn có chắc muốn xóa guideline này?")) {
      await fetch(`/api/guidelines/${id}`, { method: "DELETE" });
      await loadGuidelines();
    }
  };

  const handleToggleFavorite = async (id: string) => {
    await fetch(`/api/guidelines/${id}/favorite`, { method: "POST" });
    await loadGuidelines();
  };

  const handleToggleSelect = (id: string) => {
    setSelectedIds((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleSelectAll = () => {
    if (selectedIds.size === filteredGuidelines.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredGuidelines.map((g) => g.id)));
    }
  };

  const handleBatchDelete = async () => {
    if (selectedIds.size === 0) return;
    if (
      !confirm(
        `Bạn có chắc muốn xóa ${selectedIds.size} guideline(s)? Không thể hoàn tác.`
      )
    ) {
      return;
    }

    setDeleting(true);
    try {
      await fetch(`/api/guidelines`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ids: Array.from(selectedIds) }),
      });
      setSelectedIds(new Set());
      setIsSelectionMode(false);
      await loadGuidelines();
    } catch (error) {
      console.error("Failed to delete:", error);
      alert("Không thể xóa một số guidelines");
    } finally {
      setDeleting(false);
    }
  };

  const exitSelectionMode = () => {
    setIsSelectionMode(false);
    setSelectedIds(new Set());
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Guidelines
              </h1>
              <p className="mt-1 text-muted-foreground">
                Các hướng dẫn từng bước để đạt được mục tiêu cụ thể.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={loadGuidelines}>
                <RefreshCw className="h-4 w-4" />
              </Button>
              {guidelines.length > 0 && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    isSelectionMode ? exitSelectionMode() : setIsSelectionMode(true)
                  }
                  className="gap-2"
                >
                  {isSelectionMode ? (
                    <>
                      <X className="h-4 w-4" />
                      Hủy
                    </>
                  ) : (
                    <>
                      <CheckSquare className="h-4 w-4" />
                      Chọn
                    </>
                  )}
                </Button>
              )}
              <Button asChild>
                <Link href="/guidelines/new" className="gap-2">
                  <Plus className="h-4 w-4" />
                  Tạo mới
                </Link>
              </Button>
            </div>
          </div>

          {/* Selection Actions Bar */}
          {isSelectionMode && (
            <Card className="mb-6 border-primary-200 dark:border-primary-800 bg-primary-50 dark:bg-primary-950/30">
              <CardContent className="flex items-center justify-between p-4">
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" onClick={handleSelectAll}>
                    {selectedIds.size === filteredGuidelines.length ? (
                      <>
                        <CheckSquare className="mr-2 h-4 w-4" />
                        Bỏ chọn tất cả
                      </>
                    ) : (
                      <>
                        <Square className="mr-2 h-4 w-4" />
                        Chọn tất cả ({filteredGuidelines.length})
                      </>
                    )}
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Đã chọn {selectedIds.size}
                  </span>
                </div>
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={handleBatchDelete}
                  disabled={selectedIds.size === 0 || deleting}
                  className="gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  {deleting ? "Đang xóa…" : `Xóa (${selectedIds.size})`}
                </Button>
              </CardContent>
            </Card>
          )}

          {/* Filters */}
          <Card className="mb-6 border-border dark:border-gray-800">
            <CardContent className="flex flex-col gap-4 p-4">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                  <input
                    type="text"
                    placeholder="Tìm kiếm guidelines…"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    aria-label="Search guidelines"
                    autoComplete="off"
                    className="w-full rounded-md border border-border bg-background py-2 pl-10 pr-4 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  <select
                    value={categoryFilter}
                    onChange={(e) =>
                      setCategoryFilter(e.target.value as GuidelineCategory | "")
                    }
                    aria-label="Filter by category"
                    className="rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.value} value={c.value}>
                        {c.label}
                      </option>
                    ))}
                  </select>
                  <div className="flex items-center gap-1 rounded-md border border-border bg-background px-3 py-2">
                    <ArrowUpDown className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort by"
                      className="border-0 bg-transparent text-sm text-foreground focus:outline-none focus:ring-0"
                    >
                      {SORT_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Guidelines List */}
          {loading ? (
            <Card className="border-border dark:border-gray-800">
              <CardContent className="flex items-center justify-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </CardContent>
            </Card>
          ) : filteredGuidelines.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredGuidelines.map((guideline) => (
                <div key={guideline.id} className="relative">
                  {isSelectionMode && (
                    <button
                      onClick={() => handleToggleSelect(guideline.id)}
                      className="absolute left-2 top-2 z-10 rounded bg-card p-1 shadow-sm border border-border"
                    >
                      {selectedIds.has(guideline.id) ? (
                        <CheckSquare className="h-5 w-5 text-primary-600 dark:text-primary-400" />
                      ) : (
                        <Square className="h-5 w-5 text-muted-foreground" />
                      )}
                    </button>
                  )}
                  <div
                    className={
                      selectedIds.has(guideline.id)
                        ? "ring-2 ring-primary-500 rounded-lg"
                        : ""
                    }
                  >
                    <GuidelineCard
                      guideline={guideline}
                      onToggleFavorite={handleToggleFavorite}
                      onDelete={handleDelete}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : guidelines.length > 0 ? (
            /* No results from filter */
            <Card className="border-border dark:border-gray-800">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted dark:bg-gray-800">
                  <Search className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="mb-1 font-medium text-foreground">
                  Không tìm thấy kết quả
                </h3>
                <p className="mb-4 text-sm text-muted-foreground text-center max-w-xs">
                  Thử điều chỉnh tìm kiếm hoặc bộ lọc.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSearch("");
                    setCategoryFilter("");
                  }}
                >
                  Xóa bộ lọc
                </Button>
              </CardContent>
            </Card>
          ) : (
            /* Empty State */
            <Card className="border-dashed border-border dark:border-gray-800">
              <CardContent className="flex flex-col items-center justify-center py-16">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted dark:bg-gray-800">
                  <FileText className="h-6 w-6 text-muted-foreground" />
                </div>
                <h3 className="mb-1 font-medium text-foreground">
                  Chưa có guideline nào
                </h3>
                <p className="mb-4 text-sm text-muted-foreground text-center max-w-xs">
                  Tạo guideline đầu tiên của bạn để bắt đầu.
                </p>
                <Button asChild>
                  <Link href="/guidelines/new" className="gap-2">
                    <Plus className="h-4 w-4" />
                    Tạo Guideline
                  </Link>
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
