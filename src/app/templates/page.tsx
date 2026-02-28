"use client";

import { useState, useMemo } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import {
  FileText,
  Target,
  CheckSquare,
  Hash,
  ArrowRight,
  Search,
  LayoutGrid,
  List,
  Loader2,
  Calendar,
} from "lucide-react";
import { useTemplates, useFeaturedTemplates, useTemplateCategories } from "@/hooks";
import type { TemplateCategory } from "@/types/template";
import type { Platform } from "@/types/guideline";

const CATEGORY_INFO: Record<TemplateCategory, { icon: React.ElementType; color: string }> = {
  "brand-voice": { icon: Target, color: "bg-purple-100 text-purple-600" },
  "content-calendar": { icon: Calendar, color: "bg-blue-100 text-blue-600" },
  "platform-guide": { icon: Hash, color: "bg-pink-100 text-pink-600" },
  "strategy": { icon: CheckSquare, color: "bg-green-100 text-green-600" },
};

const CATEGORY_LABELS: Record<TemplateCategory, string> = {
  "brand-voice": "Brand Voice",
  "content-calendar": "Content Calendar",
  "platform-guide": "Platform Guides",
  "strategy": "Content Strategy",
};

const PLATFORM_COLORS: Record<Platform, string> = {
  tiktok: "bg-black",
  instagram: "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500",
  youtube: "bg-red-600",
  linkedin: "bg-[#0A66C2]",
  twitter: "bg-[#1DA1F2]",
  facebook: "bg-[#1877F2]",
};

export default function TemplatesPage() {
  const { templates, loading } = useTemplates();
  const { templates: featuredTemplates, loading: loadingFeatured } = useFeaturedTemplates(4);
  const { categories, loading: loadingCategories } = useTemplateCategories();

  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<TemplateCategory | null>(null);
  const [selectedPlatform, setSelectedPlatform] = useState<Platform | null>(null);
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const filteredTemplates = useMemo(() => {
    return templates.filter((t) => {
      const matchesSearch =
        !search ||
        t.name.toLowerCase().includes(search.toLowerCase()) ||
        t.description.toLowerCase().includes(search.toLowerCase()) ||
        t.tags.some((tag) => tag.toLowerCase().includes(search.toLowerCase()));

      const matchesCategory = !selectedCategory || t.category === selectedCategory;

      const matchesPlatform =
        !selectedPlatform ||
        (t.platform && t.platform.includes(selectedPlatform));

      return matchesSearch && matchesCategory && matchesPlatform;
    });
  }, [templates, search, selectedCategory, selectedPlatform]);

  const showFiltered = search || selectedCategory || selectedPlatform;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-muted/30 dark:bg-gray-950 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Template Library
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                {templates.length}+ ready-to-use templates for every platform.
              </p>
            </div>

            {/* Search */}
            <div className="mx-auto mt-8 max-w-xl">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
                <input
                  type="text"
                  placeholder="Search templates…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  aria-label="Search templates"
                  autoComplete="off"
                  className="w-full rounded-full border border-border bg-background py-3 pl-12 pr-4 text-sm text-foreground shadow-sm focus:border-primary-500 focus:outline-none focus:ring-1 focus:ring-primary-500"
                />
              </div>
            </div>
          </div>
        </section>

        {!showFiltered && (
          <>
            {/* Categories */}
            <section className="py-10 bg-background">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <h2 className="mb-6 text-lg font-semibold text-foreground">
                  Browse by Category
                </h2>
                {loadingCategories ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {categories.map(({ category, count }) => {
                      const info = CATEGORY_INFO[category];
                      const Icon = info?.icon || FileText;
                      return (
                        <button
                          key={category}
                          onClick={() => setSelectedCategory(category)}
                          className="text-left"
                        >
                          <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                            <CardContent className="p-5">
                              <div
                                className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg ${
                                  info?.color || "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400"
                                }`}
                              >
                                <Icon className="h-5 w-5" />
                              </div>
                              <h3 className="mb-1 font-medium text-foreground">
                                {CATEGORY_LABELS[category] || category}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {count} templates
                              </p>
                            </CardContent>
                          </Card>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            </section>

            {/* Featured Templates */}
            <section className="bg-muted/30 dark:bg-gray-950 py-10">
              <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-foreground">
                    Featured Templates
                  </h2>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setSearch(" ")}
                    className="gap-1"
                  >
                    View All
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>

                {loadingFeatured ? (
                  <div className="flex justify-center py-8">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {featuredTemplates.map((template) => (
                      <Link
                        key={template.id}
                        href={`/templates/${template.id}`}
                      >
                        <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                          <div className="aspect-video bg-muted dark:bg-gray-800 flex items-center justify-center">
                            <FileText className="h-10 w-10 text-muted-foreground" />
                          </div>
                          <CardContent className="p-4">
                            <div className="mb-2 flex items-center gap-2">
                              {template.platform && template.platform[0] && (
                                <>
                                  <div
                                    className={`h-2.5 w-2.5 rounded-full ${
                                      PLATFORM_COLORS[template.platform[0]] || "bg-gray-400"
                                    }`}
                                  />
                                  <span className="text-xs text-muted-foreground capitalize">
                                    {template.platform[0]}
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="font-medium text-foreground line-clamp-1">
                              {template.name}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {CATEGORY_LABELS[template.category] || template.category}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </section>
          </>
        )}

        {/* Filtered Results */}
        {showFiltered && (
          <section className="py-10 bg-background">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm text-muted-foreground">
                    {filteredTemplates.length} templates found
                  </span>
                  {selectedCategory && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-primary-100 dark:bg-primary-900/30 px-3 py-1 text-sm text-primary-700 dark:text-primary-400">
                      {CATEGORY_LABELS[selectedCategory]}
                      <button onClick={() => setSelectedCategory(null)} className="ml-1">×</button>
                    </span>
                  )}
                  {selectedPlatform && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-muted px-3 py-1 text-sm text-foreground">
                      {selectedPlatform}
                      <button onClick={() => setSelectedPlatform(null)} className="ml-1">×</button>
                    </span>
                  )}
                  {(search || selectedCategory || selectedPlatform) && (
                    <button
                      onClick={() => {
                        setSearch("");
                        setSelectedCategory(null);
                        setSelectedPlatform(null);
                      }}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline"
                    >
                      Clear all
                    </button>
                  )}
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant={viewMode === "grid" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("grid")}
                  >
                    <LayoutGrid className="h-4 w-4" />
                  </Button>
                  <Button
                    variant={viewMode === "list" ? "secondary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode("list")}
                  >
                    <List className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Platform Filter */}
              <div className="mb-6 flex flex-wrap gap-2">
                {(["tiktok", "instagram", "youtube", "linkedin", "twitter", "facebook"] as Platform[]).map(
                  (platform) => (
                    <button
                      key={platform}
                      onClick={() =>
                        setSelectedPlatform(
                          selectedPlatform === platform ? null : platform
                        )
                      }
                      className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                        selectedPlatform === platform
                          ? "bg-primary-600 text-white"
                          : "bg-muted text-foreground hover:bg-muted/80"
                      }`}
                    >
                      {platform}
                    </button>
                  )
                )}
              </div>

              {loading ? (
                <div className="flex justify-center py-12">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </div>
              ) : filteredTemplates.length > 0 ? (
                viewMode === "grid" ? (
                  <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {filteredTemplates.map((template) => (
                      <Link key={template.id} href={`/templates/${template.id}`}>
                        <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                          <div className="aspect-video bg-muted dark:bg-gray-800 flex items-center justify-center">
                            <FileText className="h-10 w-10 text-muted-foreground" />
                          </div>
                          <CardContent className="p-4">
                            <div className="mb-2 flex items-center gap-2">
                              {template.platform && template.platform[0] && (
                                <>
                                  <div
                                    className={`h-2.5 w-2.5 rounded-full ${
                                      PLATFORM_COLORS[template.platform[0]] || "bg-gray-400"
                                    }`}
                                  />
                                  <span className="text-xs text-muted-foreground capitalize">
                                    {template.platform[0]}
                                  </span>
                                </>
                              )}
                            </div>
                            <h3 className="font-medium text-foreground line-clamp-1">
                              {template.name}
                            </h3>
                            <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                              {template.description}
                            </p>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredTemplates.map((template) => (
                      <Link key={template.id} href={`/templates/${template.id}`}>
                        <Card className="hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                          <CardContent className="flex items-center gap-4 p-4">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted dark:bg-gray-800">
                              <FileText className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-medium text-foreground">
                                {template.name}
                              </h3>
                              <p className="text-sm text-muted-foreground">
                                {template.description}
                              </p>
                            </div>
                            <div className="flex items-center gap-2">
                              {template.platform && template.platform[0] && (
                                <span className="rounded-full bg-muted px-3 py-1 text-xs text-muted-foreground capitalize">
                                  {template.platform[0]}
                                </span>
                              )}
                              <span className="rounded-full bg-primary-100 dark:bg-primary-900/30 px-3 py-1 text-xs text-primary-600 dark:text-primary-400">
                                {CATEGORY_LABELS[template.category]}
                              </span>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    ))}
                  </div>
                )
              ) : (
                <Card className="border-border dark:border-gray-800">
                  <CardContent className="py-12 text-center">
                    <div className="mb-4 flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-muted dark:bg-gray-800">
                      <Search className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <h3 className="mb-1 font-medium text-foreground">
                      No templates found
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Try adjusting your search or filters.
                    </p>
                  </CardContent>
                </Card>
              )}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-10 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Card className="bg-primary-600 border-0">
              <CardContent className="py-10 text-center">
                <h2 className="mb-3 text-xl font-bold text-white">
                  Can&apos;t find what you need?
                </h2>
                <p className="mb-6 text-primary-100">
                  Create a custom guideline from scratch.
                </p>
                <Button
                  variant="secondary"
                  className="bg-white text-primary-600 hover:bg-gray-100"
                  asChild
                >
                  <Link href="/guidelines/new">Create Custom Guideline</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
