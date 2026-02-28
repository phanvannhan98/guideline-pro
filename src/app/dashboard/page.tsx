"use client";

import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Link from "next/link";
import {
  Plus,
  FileText,
  Target,
  CheckSquare,
  Clock,
  Star,
  FolderOpen,
  Loader2,
  ArrowRight,
} from "lucide-react";
import { useGuidelines } from "@/hooks";

const quickActions = [
  {
    icon: FileText,
    title: "New Guideline",
    description: "Create from scratch",
    href: "/guidelines/new",
    color: "bg-blue-500",
  },
  {
    icon: Target,
    title: "Brand Voice",
    description: "Define your voice",
    href: "/brand-voice/new",
    color: "bg-purple-500",
  },
  {
    icon: CheckSquare,
    title: "Checklist",
    description: "Content checklist",
    href: "/checklists/new",
    color: "bg-green-500",
  },
  {
    icon: FolderOpen,
    title: "Templates",
    description: "Browse templates",
    href: "/templates",
    color: "bg-orange-500",
  },
];

export default function DashboardPage() {
  const { guidelines, loading } = useGuidelines();

  const stats = {
    total: guidelines.length,
    favorites: guidelines.filter((g) => g.metadata.isFavorite).length,
    recent: guidelines.filter((g) => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(g.updatedAt) > weekAgo;
    }).length,
  };

  const categoryStats = guidelines.reduce((acc, g) => {
    acc[g.category] = (acc[g.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const recentGuidelines = guidelines.slice(0, 5);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-muted/30 dark:bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Welcome */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
              Welcome back
            </h1>
            <p className="mt-1 text-muted-foreground">
              Create and manage your content guidelines.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="mb-4 text-lg font-semibold text-foreground">
              Quick Actions
            </h2>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {quickActions.map((action) => (
                <Link key={action.title} href={action.href}>
                  <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                    <CardContent className="flex items-center gap-4 p-4">
                      <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${action.color}`}>
                        <action.icon className="h-5 w-5 text-white" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {action.title}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {action.description}
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mb-8 grid gap-4 sm:grid-cols-3">
            <Card className="border-border dark:border-gray-800">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    {loading ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    ) : (
                      <p className="text-3xl font-bold text-foreground">{stats.total}</p>
                    )}
                    <p className="text-sm text-muted-foreground">Total Guidelines</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-900/30">
                    <FileText className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border dark:border-gray-800">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    {loading ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    ) : (
                      <p className="text-3xl font-bold text-foreground">{stats.favorites}</p>
                    )}
                    <p className="text-sm text-muted-foreground">Favorites</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-100 dark:bg-amber-900/30">
                    <Star className="h-5 w-5 text-amber-600 dark:text-amber-400" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border dark:border-gray-800">
              <CardContent className="p-5">
                <div className="flex items-center justify-between">
                  <div>
                    {loading ? (
                      <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                    ) : (
                      <p className="text-3xl font-bold text-foreground">{stats.recent}</p>
                    )}
                    <p className="text-sm text-muted-foreground">This Week</p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-100 dark:bg-green-900/30">
                    <Clock className="h-5 w-5 text-green-600 dark:text-green-400" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Categories */}
          {!loading && Object.keys(categoryStats).length > 0 && (
            <div className="mb-8">
              <h2 className="mb-4 text-lg font-semibold text-foreground">
                By Category
              </h2>
              <div className="flex flex-wrap gap-2">
                {Object.entries(categoryStats)
                  .sort((a, b) => (b[1] as number) - (a[1] as number))
                  .map(([category, count]) => (
                    <div
                      key={category}
                      className="flex items-center gap-2 rounded-full bg-card dark:bg-gray-900 px-4 py-2 text-sm border border-border dark:border-gray-800"
                    >
                      <span className="font-medium text-foreground capitalize">
                        {category}
                      </span>
                      <span className="rounded-full bg-primary-100 dark:bg-primary-900/30 px-2 py-0.5 text-xs font-medium text-primary-700 dark:text-primary-400">
                        {count as number}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* Recent Guidelines */}
          <div>
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-foreground">
                Recent Guidelines
              </h2>
              <Button variant="ghost" size="sm" asChild>
                <Link href="/guidelines" className="gap-1">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </div>

            {loading ? (
              <Card className="border-border dark:border-gray-800">
                <CardContent className="flex items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
                </CardContent>
              </Card>
            ) : recentGuidelines.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {recentGuidelines.map((guideline) => (
                  <Link key={guideline.id} href={`/guidelines/${guideline.id}`}>
                    <Card className="h-full hover:shadow-md transition-shadow cursor-pointer border-border dark:border-gray-800">
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-center gap-2">
                          <span className="rounded-full bg-muted dark:bg-gray-800 px-2.5 py-0.5 text-xs font-medium text-muted-foreground capitalize">
                            {guideline.category}
                          </span>
                          {guideline.metadata.isFavorite && (
                            <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
                          )}
                        </div>
                        <h3 className="font-medium text-foreground line-clamp-1">
                          {guideline.title}
                        </h3>
                        {guideline.description && (
                          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                            {guideline.description}
                          </p>
                        )}
                        <p className="mt-3 text-xs text-muted-foreground">
                          {new Date(guideline.updatedAt).toLocaleDateString()}
                        </p>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            ) : (
              <Card className="border-dashed border-border dark:border-gray-800">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted dark:bg-gray-800">
                    <FileText className="h-6 w-6 text-muted-foreground" />
                  </div>
                  <h3 className="mb-1 font-medium text-foreground">
                    No guidelines yet
                  </h3>
                  <p className="mb-4 text-sm text-muted-foreground text-center max-w-xs">
                    Create your first guideline to get started.
                  </p>
                  <Button asChild>
                    <Link href="/guidelines/new" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Create Guideline
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
