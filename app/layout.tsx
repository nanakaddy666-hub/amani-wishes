import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Amani Wishes — Luxury Perfume & Beauty",
  description:
    "Discover feminine scents, beauty essentials, and timeless luxury crafted with softness, elegance, and confidence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}