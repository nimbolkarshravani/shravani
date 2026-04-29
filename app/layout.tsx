import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll    from "@/components/SmoothScroll";
import CustomCursor    from "@/components/CustomCursor";
import AmbientBackground from "@/components/AmbientBackground";

export const metadata: Metadata = {
  title: "Shravani Nimbolkar — AI/Data Scientist",
  description: "AI engineer who draws, writes, and thinks out loud.",
  openGraph: {
    title: "Shravani Nimbolkar",
    description: "AI engineer who draws, writes, and thinks out loud.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Cursor — always on top */}
        <CustomCursor />

        {/* Ambient blobs sit behind everything, fixed to viewport */}
        <AmbientBackground />

        {/* Page content — above the blobs */}
        <SmoothScroll>
          <div className="relative" style={{ zIndex: 1 }}>
            {children}
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
