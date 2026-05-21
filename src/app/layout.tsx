import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Public_Sans } from "next/font/google";
import { Inter_Tight } from "next/font/google";
import { Figtree } from "next/font/google";



export const metadata: Metadata = {
  title: 'Elite Gym Saudi Arabia | Premium Fitness Clubs',
  description: 'Experience world-class fitness at Elite Gym Saudi. Modern facilities, expert coaches, and a thriving community. Join today!',
  openGraph: {
    "title": "Elite Gym Saudi Arabia",
    "description": "Premium fitness clubs across Saudi Arabia.",
    "siteName": "Elite Gym Saudi"
  },
};



const figtree = Figtree({
  variable: "--font-figtree",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${figtree.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
