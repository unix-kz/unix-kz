import type { Metadata } from "next";
import { AppProvider } from "@/components/providers/AppProvider";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AiAssistantWidget } from "@/components/AiAssistantWidget";
import "./globals.css";

export const metadata: Metadata = {
  title: "Unix.kz — Digital Agency | Web Apps, AI & Automation",
  description:
    "Цифровое агентство Unix.kz: создание веб-приложений, решения на основе искусственного интеллекта и автоматизация рутинных задач.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-white font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <AppProvider>
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <AiAssistantWidget />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
