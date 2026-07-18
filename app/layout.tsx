import type { Metadata } from "next";

import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { fontVariables } from "@/styles/fonts";

import "./globals.css";

export const metadata: Metadata = {
  title: "Storyhouse",
  description: "The Decision Happens Before They Arrive.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${fontVariables} bg-bg-void text-warm-white antialiased`}>
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
