import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AgentOS Lite | AI Research Assistant",
  description: "A powerful multi-agent AI system for educational notes, research, and intelligent chatting.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} antialiased h-full`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-[#FAFAFF] text-[#111827] selection:bg-purple-500/20">
        {children}
      </body>
    </html>
  );
}
