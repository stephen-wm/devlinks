import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";
import { cn } from "@/lib/utils";
import { Toaster } from 'sonner';
import "./globals.css";

const interTight = Inter_Tight({subsets:['latin'],variable:'--font-sans-tight'});

export const metadata: Metadata = {
  title: "DevLinks",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("h-full", "antialiased", "font-sans", interTight.className)}
    >
      <body className="min-h-full flex flex-col">
				{children}
				<Toaster />
			</body>
    </html>
  );
}
