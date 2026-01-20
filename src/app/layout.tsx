import type { Metadata } from "next";
import { Outfit, Space_Mono } from "next/font/google";
import "./globals.css";
import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { NoiseOverlay } from "@/components/ui/NoiseOverlay";
import { Vignette } from "@/components/ui/Vignette";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SoundManager } from "@/components/ui/SoundManager";
import { Navbar } from "@/components/ui/Navbar";
import { Preloader } from "@/components/ui/Preloader";
import { Background3D } from "@/components/ui/Background3D";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  variable: "--font-space-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Refractive Precision | Dental Interface",
  description: "Clinical Luxury meets Liquid Art. High-end dentistry interface.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="antialiased">
      <body
        className={`${outfit.variable} ${spaceMono.variable} bg-dental-white text-deep-charcoal overscroll-none`}
      >
        <SmoothScroll>
          {/* Logic & Overlays */}
          <Preloader />
          <SoundManager />
          <CustomCursor />
          <NoiseOverlay />
          <Vignette />

          {/* Global UI */}
          <Navbar />
          <Background3D />

          {/* Page Content */}
          <main className="relative z-10 w-full min-h-screen flex flex-col">
            {children}
          </main>
        </SmoothScroll>
      </body>
    </html>
  );
}
