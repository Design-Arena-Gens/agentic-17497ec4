import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic Capabilities",
  description:
    "Explore the range of things this autonomous AI developer can design, build, and ship end-to-end.",
  metadataBase: new URL("https://agentic-17497ec4.vercel.app"),
  openGraph: {
    title: "Agentic Capabilities",
    description:
      "Discover what this AI agent can create across design, development, optimization, and deployment.",
    url: "https://agentic-17497ec4.vercel.app",
    siteName: "Agentic Capabilities",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Capabilities",
    description:
      "Discover what this AI agent can create across design, development, optimization, and deployment.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
