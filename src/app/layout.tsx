import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "terms-ai — AI-Powered Contract Review",
  description:
    "Review, analyze, and improve contracts using AI. Get clause-by-clause analysis, redline suggestions, and risk assessments in seconds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-zinc-50 dark:bg-zinc-950">
        {/* Header */}
        <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/80 backdrop-blur-lg dark:border-zinc-800 dark:bg-zinc-950/80">
          <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
            <Link href="/" className="flex items-baseline gap-2">
              <span className="text-lg font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                terms-ai
              </span>
              <span className="hidden text-xs text-zinc-400 sm:inline dark:text-zinc-500">
                AI-Powered Contract Review
              </span>
            </Link>
            <nav className="flex items-center gap-4">
              <Link
                href="/reviews"
                className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                Past Reviews
              </Link>
            </nav>
          </div>
        </header>

        {/* Main content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="border-t border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
            <p className="text-center text-xs text-zinc-400 dark:text-zinc-500">
              terms-ai is an assistive tool. All output should be reviewed by
              qualified legal counsel before use.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
