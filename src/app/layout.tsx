
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nuelly-portfolio-wmeb.vercel.app"),

  title: "NUELLY | Full-Stack Web Developer",

  description:
    "Sunday Emmanuel Emmanuel — Full-Stack Web Developer creating thoughtful digital experiences through modern web technologies and purposeful design.",

  alternates: {
    canonical: "/",
  },

  openGraph: {
    title: "NUELLY | Full-Stack Web Developer",
    description:
      "Explore NUELLY's portfolio, projects, services and expertise in modern web development.",
    url: "https://nuelly-portfolio-wmeb.vercel.app",
    siteName: "NUELLY",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NUELLY | Full-Stack Web Developer",
    description:
      "Building thoughtful digital experiences through modern web technologies and purposeful design.",
    creator: "@Nuelly6rr",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
