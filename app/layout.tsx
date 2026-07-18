import type { Metadata } from "next";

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
        {children}
      </body>
    </html>
  );
}
