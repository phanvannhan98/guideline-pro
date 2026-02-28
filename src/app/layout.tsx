import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { SkipToContent } from "@/components/shared/skip-to-content";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Content Creator Hub - Professional Content Guidelines",
    template: "%s | Content Creator Hub",
  },
  description:
    "Create professional content guidelines for TikTok, Instagram, YouTube, and LinkedIn. Build brand voice, checklists, and strategies in minutes.",
  keywords: [
    "content creation",
    "social media",
    "guidelines",
    "brand voice",
    "content strategy",
    "TikTok",
    "Instagram",
    "YouTube",
    "LinkedIn",
  ],
  authors: [{ name: "Content Creator Hub" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Content Creator Hub",
    description: "Professional content guidelines for creators",
    siteName: "Content Creator Hub",
  },
  twitter: {
    card: "summary_large_image",
    title: "Content Creator Hub",
    description: "Professional content guidelines for creators",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme');
                  var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
                  if (theme === 'dark' || (!theme && prefersDark)) {
                    document.documentElement.classList.add('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
      </head>
      <body className="min-h-screen bg-background antialiased">
        <SkipToContent />
        <div id="main-content" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Toaster />
      </body>
    </html>
  );
}
