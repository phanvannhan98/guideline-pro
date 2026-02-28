"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  ArrowLeft,
  FileText,
  Loader2,
  Copy,
  Star,
} from "lucide-react";
import Link from "next/link";
import { useTemplate, useSettings } from "@/hooks";

export default function TemplateDetailPage() {
  const params = useParams();
  const router = useRouter();
  const id = params.id as string;
  const { template, loading, error } = useTemplate(id);
  const { addRecentTemplate, toggleFavoriteTemplate, settings } = useSettings();

  const [creating, setCreating] = useState(false);

  const isFavorite = settings?.favoriteTemplates.includes(id) || false;

  const handleUseTemplate = async () => {
    if (!template) return;

    setCreating(true);
    try {
      // Add to recent templates
      await addRecentTemplate(template.id);

      // For now, just redirect to guidelines list
      // TODO: Create guideline from template with new step-based format
      alert("Tính năng tạo guideline từ template đang được phát triển.");
      router.push("/guidelines");
    } catch (error) {
      console.error("Failed to create guideline:", error);
      alert("Failed to create guideline from template");
    } finally {
      setCreating(false);
    }
  };

  const handleToggleFavorite = async () => {
    await toggleFavoriteTemplate(id);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !template) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex flex-1 flex-col items-center justify-center">
          <h1 className="mb-2 text-xl font-bold text-gray-900">
            Template not found
          </h1>
          <p className="mb-4 text-gray-500">
            The template you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild>
            <Link href="/templates">Browse Templates</Link>
          </Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1 bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/templates" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Templates
              </Link>
            </Button>
            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={handleToggleFavorite}
                className="gap-1"
              >
                <Star
                  className={`h-4 w-4 ${
                    isFavorite ? "fill-warning-500 text-warning-500" : ""
                  }`}
                />
                {isFavorite ? "Saved" : "Save"}
              </Button>
              <Button
                onClick={handleUseTemplate}
                disabled={creating}
                className="gap-2"
              >
                <Copy className="h-4 w-4" />
                {creating ? "Creating..." : "Use This Template"}
              </Button>
            </div>
          </div>

          {/* Template Info */}
          <Card className="mb-6">
            <CardContent className="p-6 sm:p-8">
              <div className="mb-6 flex items-start gap-4">
                <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-primary-100">
                  <FileText className="h-8 w-8 text-primary-600" />
                </div>
                <div className="flex-1">
                  <h1 className="mb-2 text-2xl font-bold text-gray-900">
                    {template.name}
                  </h1>
                  <p className="text-gray-600">{template.description}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {template.platform &&
                  template.platform.map((p) => (
                    <span
                      key={p}
                      className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-700"
                    >
                      {p}
                    </span>
                  ))}
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-600">
                  {template.category}
                </span>
                {template.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-gray-50 px-3 py-1 text-sm text-gray-500"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Template Preview */}
          <Card>
            <CardContent className="p-6 sm:p-8">
              <h2 className="mb-6 text-lg font-semibold text-gray-900">
                Template Preview
              </h2>

              <div className="space-y-6">
                {[...template.content.sections]
                  .sort((a, b) => a.order - b.order)
                  .map((section) => (
                    <div key={section.id} className="rounded-lg border border-gray-200 p-4">
                      <div className="mb-2 flex items-center gap-2">
                        <span className="rounded bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                          {section.type}
                        </span>
                        <h3 className="font-medium text-gray-900">
                          {section.title}
                        </h3>
                      </div>
                      <div
                        className={`text-gray-700 ${
                          section.type === "code"
                            ? "rounded bg-gray-900 p-3 font-mono text-sm text-gray-100"
                            : section.type === "checklist"
                            ? "space-y-1"
                            : section.type === "dos-donts"
                            ? "space-y-1"
                            : "whitespace-pre-wrap"
                        }`}
                      >
                        {section.type === "checklist" ? (
                          section.content.split("\n").map((line, i) => (
                            <div key={i} className="flex items-start gap-2">
                              <span className="text-gray-400">☐</span>
                              <span>{line.replace(/^-\s*/, "")}</span>
                            </div>
                          ))
                        ) : section.type === "dos-donts" ? (
                          section.content.split("\n").map((line, i) => {
                            const isDo = line.toUpperCase().startsWith("DO:");
                            const isDont = line.toUpperCase().startsWith("DON'T:");
                            return (
                              <div
                                key={i}
                                className={`rounded px-3 py-2 ${
                                  isDo
                                    ? "bg-success-50 text-success-700"
                                    : isDont
                                    ? "bg-error-50 text-error-700"
                                    : "bg-gray-50"
                                }`}
                              >
                                {line}
                              </div>
                            );
                          })
                        ) : section.type === "list" ? (
                          <ul className="list-inside list-disc space-y-1">
                            {section.content.split("\n").map((line, i) => (
                              <li key={i}>{line.replace(/^-\s*/, "")}</li>
                            ))}
                          </ul>
                        ) : (
                          section.content
                        )}
                      </div>
                    </div>
                  ))}
              </div>

              {/* Variables */}
              {template.variables.length > 0 && (
                <div className="mt-8">
                  <h3 className="mb-4 text-sm font-semibold text-gray-900">
                    Customizable Variables
                  </h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {template.variables.map((variable) => (
                      <div
                        key={variable.key}
                        className="rounded-lg border border-dashed border-gray-300 p-3"
                      >
                        <p className="font-medium text-gray-700">
                          {variable.label}
                        </p>
                        <p className="text-sm text-gray-500">
                          {variable.type === "select"
                            ? `Options: ${variable.options?.join(", ")}`
                            : `Type: ${variable.type}`}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {/* CTA */}
          <div className="mt-8 text-center">
            <Button
              size="lg"
              onClick={handleUseTemplate}
              disabled={creating}
              className="gap-2"
            >
              <Copy className="h-5 w-5" />
              {creating ? "Creating..." : "Use This Template"}
            </Button>
            <p className="mt-2 text-sm text-gray-500">
              Create a new guideline based on this template
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
