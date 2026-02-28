import Link from "next/link";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  FileText,
  Target,
  CheckSquare,
  BarChart3,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: FileText,
    title: "Template Library",
    description:
      "50+ ready-to-use templates for every platform. Start creating in seconds.",
  },
  {
    icon: Target,
    title: "Brand Voice Builder",
    description:
      "Define your unique voice with our interactive quiz. Stand out from the crowd.",
  },
  {
    icon: CheckSquare,
    title: "Checklists Generator",
    description:
      "Never miss a step. Create custom checklists for consistent content.",
  },
  {
    icon: BarChart3,
    title: "Analytics Tools",
    description:
      "Caption analyzer, hashtag builder, and scheduling optimizer.",
  },
];

const platforms = [
  { name: "TikTok", color: "bg-black" },
  { name: "Instagram", color: "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500" },
  { name: "YouTube", color: "bg-red-600" },
  { name: "LinkedIn", color: "bg-[#0A66C2]" },
];

export default function LandingPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-indigo-50/50 dark:from-gray-950 dark:via-gray-900 dark:to-indigo-950/30 py-24 sm:py-32 lg:py-40">
          {/* Animated background blobs */}
          <div className="absolute top-0 -left-40 w-80 h-80 bg-purple-300/30 dark:bg-purple-900/20 blob blob-animate" />
          <div className="absolute bottom-0 -right-40 w-96 h-96 bg-indigo-300/30 dark:bg-indigo-900/20 blob blob-animate" style={{ animationDelay: '-4s' }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-200/20 dark:bg-primary-900/10 rounded-full blur-3xl" />

          <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-[0.02] dark:opacity-[0.05]" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              {/* Badge */}
              <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-primary-200/50 dark:border-primary-800/50 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm px-5 py-2.5 text-sm font-medium text-primary-700 dark:text-primary-400 shadow-lg shadow-primary-500/10">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Free Forever • No Account Required</span>
              </div>

              {/* Main heading */}
              <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                <span className="text-foreground">Create Professional</span>
                <br />
                <span className="gradient-text">Content Guidelines</span>
                <br />
                <span className="text-foreground">in Minutes</span>
              </h1>

              {/* Subheading */}
              <p className="mx-auto mt-8 max-w-2xl text-lg text-muted-foreground sm:text-xl leading-relaxed">
                Build brand voice, checklists, and strategies for TikTok,
                Instagram, YouTube & more. Everything you need to create
                consistent, engaging content.
              </p>

              {/* CTA Buttons */}
              <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Button size="xl" className="group shadow-xl shadow-primary-500/25 hover:shadow-2xl hover:shadow-primary-500/30 transition-all duration-300" asChild>
                  <Link href="/dashboard" className="gap-2">
                    Start Free
                    <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>
                </Button>
                <Button variant="outline" size="xl" className="bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm border-2 hover:bg-white dark:hover:bg-gray-800 transition-all duration-300" asChild>
                  <Link href="/templates">View Templates</Link>
                </Button>
              </div>

              {/* Stats */}
              <div className="mt-16 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">50+</span>
                  <span>Templates</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">6</span>
                  <span>Platforms</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-foreground">100%</span>
                  <span>Free</span>
                </div>
              </div>
            </div>

            {/* Hero Image/Preview */}
            <div className="mx-auto mt-20 max-w-5xl">
              <div className="relative">
                {/* Glow effect behind card */}
                <div className="absolute inset-0 bg-gradient-to-r from-primary-500/20 via-purple-500/20 to-indigo-500/20 blur-3xl scale-110" />

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-border/50 bg-card shadow-2xl">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 via-white to-purple-50 dark:from-gray-800 dark:via-gray-900 dark:to-indigo-950/50" />
                  <div className="relative flex h-full items-center justify-center p-8">
                    <div className="text-center">
                      <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-purple-600 shadow-lg shadow-primary-500/30">
                        <FileText className="h-10 w-10 text-white" />
                      </div>
                      <p className="text-lg font-medium text-foreground">Dashboard Preview</p>
                      <p className="text-sm text-muted-foreground mt-1">Your content hub awaits</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-24 sm:py-32 bg-background relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                Everything you need to create
                <br />
                <span className="gradient-text">consistent, engaging content</span>
              </h2>
              <p className="mx-auto mt-6 text-lg text-muted-foreground leading-relaxed">
                Professional tools designed for content creators, social media
                managers, and marketing teams.
              </p>
            </div>

            <div className="mt-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card
                  key={feature.title}
                  className="group relative overflow-hidden border-border/50 bg-gradient-to-br from-card to-muted/30 hover:border-primary-300 dark:hover:border-primary-700 hover:shadow-xl hover:shadow-primary-500/10 transition-all duration-500 hover:-translate-y-2"
                >
                  <CardContent className="p-8">
                    {/* Icon */}
                    <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-purple-600 text-white shadow-lg shadow-primary-500/30 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3">
                      <feature.icon className="h-7 w-7" />
                    </div>

                    <h3 className="mb-3 text-xl font-semibold text-foreground">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                    {/* Decorative corner */}
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-primary-500/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Platforms Section */}
        <section className="bg-gradient-to-b from-muted/30 to-background dark:from-gray-900/50 dark:to-gray-950 py-24 sm:py-32">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Works with your favorite platforms
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Create guidelines optimized for each platform&apos;s unique
                requirements and best practices.
              </p>
            </div>

            <div className="mt-16 flex flex-wrap items-center justify-center gap-4">
              {platforms.map((platform) => (
                <div
                  key={platform.name}
                  className="group flex items-center gap-3 rounded-full bg-card hover:bg-white dark:hover:bg-gray-800 px-8 py-4 shadow-md hover:shadow-xl border border-border/50 hover:border-primary-300 dark:hover:border-primary-700 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                >
                  <div className={`h-5 w-5 rounded-full ${platform.color} shadow-lg`} />
                  <span className="font-semibold text-foreground">
                    {platform.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 sm:py-32 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="relative overflow-hidden rounded-3xl">
              {/* Animated gradient background */}
              <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-purple-600 to-indigo-600" />
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

              {/* Floating orbs */}
              <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-purple-300/20 rounded-full blur-2xl" />

              <div className="relative px-8 py-20 sm:px-16 sm:py-28">
                <div className="mx-auto max-w-2xl text-center">
                  <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                    Ready to create better content?
                  </h2>
                  <p className="mx-auto mt-6 max-w-xl text-lg text-white/80">
                    Start building your guidelines today. No sign-up required.
                    100% free, forever.
                  </p>
                  <div className="mt-10">
                    <Button
                      size="xl"
                      className="bg-white text-primary-600 hover:bg-gray-100 dark:bg-white dark:text-primary-600 dark:hover:bg-gray-100 shadow-2xl shadow-black/20 hover:shadow-black/30 transition-all duration-300 hover:scale-105"
                      asChild
                    >
                      <Link href="/dashboard" className="gap-2">
                        Get Started Free
                        <ArrowRight className="h-5 w-5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
