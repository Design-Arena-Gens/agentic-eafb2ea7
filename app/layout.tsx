import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter"
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair"
});

export const metadata: Metadata = {
  title: "Launch Your Fashion Brand | Agentic Playbook",
  description:
    "Step-by-step digital launch playbook to go from idea to first collection for an independent fashion brand.",
  openGraph: {
    title: "Launch Your Fashion Brand | Agentic Playbook",
    description:
      "Follow this structured roadmap to name, design, produce, and market your independent fashion label.",
    url: "https://agentic-eafb2ea7.vercel.app",
    siteName: "Agentic Fashion Launch",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Launch Your Fashion Brand | Agentic Playbook",
    description:
      "Use this curated checklist to move from concept to first drop for your fashion brand."
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${playfair.variable} bg-stone-50 text-stone-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
