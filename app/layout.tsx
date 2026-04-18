import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SortScape | Learn DSA with Motion",
  description: "Interactive Next.js + Tailwind sorting visualizations for learning data structures and algorithms."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
