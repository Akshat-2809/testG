import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/LandingPage/navbar";

export const metadata: Metadata = {
  title: "GlossiGo Detailing™ | Premium Car Care Studio",
  description:
    "GlossiGo Detailing is a premium car care studio offering exterior wash, paint correction, ceramic coating, PPF, and interior detailing services.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}