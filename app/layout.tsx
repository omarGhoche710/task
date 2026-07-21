import type { Metadata } from "next";
import { League_Spartan } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const spartan = League_Spartan({
  variable: "--font-spartan",
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Learning Platform",
    template: "%s | Learning Platform",
  },
  description:
    "Explore courses, lessons, and learning materials.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
    >
      <body className={cn("font-spartan antialiased", spartan.variable)}>
        {children}
      </body>
    </html>
  );
}
