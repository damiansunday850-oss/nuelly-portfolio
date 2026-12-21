
import type { Metadata } from "next";
import type { ReactNode } from "react";
import Navbar from "@/components/Navbar";
import { ThemeProvider } from "@/components/ThemeProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://nuelly-portfolio-wmeb.vercel.app"),

  title: "NUELLY | Junior Web Developer",

  description:
    "Sunday Emmanuel Emmanuel is a Junior Web Developer working with React, Next.js and TypeScript to build modern, responsive web experiences.",

  openGraph: {
    title: "NUELLY | Junior Web Developer",
    description:
      "Explore the web development projects, technical skills and work of Sunday Emmanuel Emmanuel.",
    url: "https://nuelly-portfolio-wmeb.vercel.app",
    siteName: "NUELLY",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "NUELLY | Junior Web Developer",
    description:
      "Building modern and responsive web experiences with React, Next.js and TypeScript.",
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
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem("nuelly-theme");
                if (savedTheme === "light" || savedTheme === "dark") {
                  document.documentElement.dataset.theme = savedTheme;
                }
              } catch (error) {}
            `,
          }}
        />
      </head>

      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <Navbar />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
