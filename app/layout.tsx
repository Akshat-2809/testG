import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/LandingPage/navbar";

export const metadata: Metadata = {
  title: "GlossiGo Detailing™ | Premium Car Care Studio",
  description:
    "GlossiGo Detailing is a premium car care studio offering exterior wash, paint correction, ceramic coating, PPF, and interior detailing services",
  manifest: "/manifest.json",
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <div className="noise" aria-hidden="true" />
        <Navbar />
        {children}
      </body>
    </html>
  );
}