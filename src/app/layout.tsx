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
  icons: {
    icon: "data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚖️</text></svg>",
  },
};

function SidebarLink({
  href,
  icon,
  label,
}: {
  href: string;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 transition-all hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
    >
      <span className="flex h-5 w-5 items-center justify-center text-zinc-400 transition-colors group-hover:text-zinc-600 dark:text-zinc-500 dark:group-hover:text-zinc-300">
        {icon}
      </span>
      {label}
    </Link>
  );
}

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
      <body className="flex min-h-full bg-zinc-50 dark:bg-zinc-950">
        {/* Sidebar */}
        <aside className="sticky top-0 hidden h-screen w-64 flex-shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 lg:flex lg:flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center gap-2.5 border-b border-zinc-200 px-5 dark:border-zinc-800">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-zinc-900 text-sm dark:bg-white">
              <span className="text-white dark:text-zinc-900">⚖</span>
            </div>
            <div>
              <span className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                terms-ai
              </span>
              <p className="text-[10px] font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
                Contract Review
              </p>
            </div>
          </div>

          {/* Nav */}
          <nav className="flex flex-1 flex-col gap-1 p-3">
            <SidebarLink
              href="/"
              label="New Review"
              icon={
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
              }
            />
            <SidebarLink
              href="/reviews"
              label="Past Reviews"
              icon={
                <svg fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-5 w-5">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 9.776c.112-.017.227-.026.344-.026h15.812c.117 0 .232.009.344.026m-16.5 0a2.25 2.25 0 00-1.883 2.542l.857 6a2.25 2.25 0 002.227 1.932H19.05a2.25 2.25 0 002.227-1.932l.857-6a2.25 2.25 0 00-1.883-2.542m-16.5 0V6A2.25 2.25 0 016 3.75h3.879a1.5 1.5 0 011.06.44l2.122 2.12a1.5 1.5 0 001.06.44H18A2.25 2.25 0 0120.25 9v.776" />
                </svg>
              }
            />

            <div className="my-3 border-t border-zinc-100 dark:border-zinc-800" />

            <p className="px-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-400 dark:text-zinc-500">
              Review Modes
            </p>
            <div className="mt-1 space-y-0.5 px-3">
              <p className="flex items-center gap-2 py-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span>📋</span> Full Review
              </p>
              <p className="flex items-center gap-2 py-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span>🔍</span> Clause-by-Clause
              </p>
              <p className="flex items-center gap-2 py-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span>✏️</span> Redline
              </p>
              <p className="flex items-center gap-2 py-1 text-xs text-zinc-500 dark:text-zinc-400">
                <span>📝</span> Provision Drafter
              </p>
            </div>
          </nav>

          {/* Footer */}
          <div className="border-t border-zinc-200 p-4 dark:border-zinc-800">
            <p className="text-[10px] text-zinc-400 dark:text-zinc-500">
              AI-assisted analysis only.
              <br />
              Always verify with qualified counsel.
            </p>
          </div>
        </aside>

        {/* Mobile header */}
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-50 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/80 px-4 backdrop-blur-lg lg:hidden dark:border-zinc-800 dark:bg-zinc-950/80">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-zinc-900 text-xs dark:bg-white">
                <span className="text-white dark:text-zinc-900">⚖</span>
              </div>
              <span className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                terms-ai
              </span>
            </Link>
            <nav className="flex items-center gap-3">
              <Link
                href="/"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                New
              </Link>
              <Link
                href="/reviews"
                className="text-sm font-medium text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              >
                History
              </Link>
            </nav>
          </header>

          {/* Main content */}
          <main className="flex-1">{children}</main>
        </div>
      </body>
    </html>
  );
}
