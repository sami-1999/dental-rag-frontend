import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ToothIcon } from "@/components/Icons";
import NavLinks from "@/components/NavLinks";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SmileCare Dental Q&A",
  description: "Ask questions about dental clinic documents. Answers come only from the uploaded docs.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="min-h-screen font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <header className="sticky top-0 z-10 border-b border-slate-200/70 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/80">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3">
            <div className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-gradient-to-br from-teal-500 to-sky-500 text-white shadow-sm">
                <ToothIcon className="size-5" />
              </span>
              <div className="leading-tight">
                <p className="font-bold">SmileCare</p>
                <p className="text-xs text-slate-500">Dental Hospital Assistant</p>
              </div>
            </div>
            <NavLinks />
          </div>
        </header>
        <main className="mx-auto max-w-4xl px-4 py-10">{children}</main>
        <footer className="mx-auto max-w-4xl px-4 pb-10 text-center text-xs text-slate-500">
          Demo project: answers come only from uploaded documents. Not medical advice.
        </footer>
      </body>
    </html>
  );
}
