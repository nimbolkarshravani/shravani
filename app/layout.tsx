import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Shravani Nimbolkar — AI/Data Scientist",
  description: "AI engineer who draws, writes, and thinks out loud.",
  openGraph: {
    title: "Shravani Nimbolkar",
    description: "AI engineer who draws, writes, and thinks out loud.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <CustomCursor />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
