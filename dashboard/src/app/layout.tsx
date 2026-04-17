import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { AIChatBot } from "@/components/AIChatBot";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tessila Operational Intelligence",
  description: "Advanced manufacturing analytics and control interface",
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
      <body className="min-h-full flex bg-slate-950 text-slate-200 overflow-hidden font-sans selection:bg-emerald-500/30 selection:text-emerald-200">
        <Sidebar />
        <main className="flex-1 relative h-screen overflow-y-auto custom-scrollbar">
          {children}
        </main>
        <AIChatBot />
      </body>
    </html>
  );
}
