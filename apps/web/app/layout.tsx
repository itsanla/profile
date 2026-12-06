import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import "./splash.css";
import Splash, { SPLASH_BOOT } from "@/components/ui/Splash";

const display = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
});

const body = Plus_Jakarta_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://anla.harpanda.com"),
  title: {
    template: "%s | Anla Harpanda",
    default: "Anla Harpanda, Full Stack Developer & UI/UX Designer",
  },
  description:
    "Full Stack Web Developer & UI/UX Designer specializing in Next.js, Express.js, Laravel, Vue.js, and React. Based in Padang, Indonesia.",
  keywords: [
    "Anla Harpanda",
    "Full Stack Developer",
    "UI/UX Designer",
    "Next.js",
    "Express.js",
    "Laravel",
    "Vue.js",
    "React",
    "TypeScript",
    "Web Developer Indonesia",
    "Padang",
    "Politeknik Negeri Padang",
    "AWS",
    "Docker",
    "Kubernetes",
  ],
  authors: [{ name: "Anla Harpanda", url: "https://anla.harpanda.com" }],
  creator: "Anla Harpanda",
  alternates: { canonical: "https://anla.harpanda.com" },
  openGraph: {
    type: "website",
    url: "https://anla.harpanda.com",
    siteName: "Anla Harpanda",
    locale: "en_US",
    title: "Anla Harpanda, Full Stack Developer & UI/UX Designer",
    description:
      "Building scalable web applications and user-centered experiences, from infrastructure to interface.",
    images: [
      {
        url: "https://anla.harpanda.com/profile.webp",
        width: 1200,
        height: 630,
        alt: "Anla Harpanda, Full Stack Developer & UI/UX Designer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Anla Harpanda, Full Stack Developer & UI/UX Designer",
    description:
      "Building scalable web applications and user-centered experiences, from infrastructure to interface.",
    images: ["https://anla.harpanda.com/profile.webp"],
    creator: "@itsanla",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: [{ url: "/icon-192.png", sizes: "192x192", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SPLASH_BOOT }} />
        <noscript>
          <style>{"#splash{display:none!important}"}</style>
        </noscript>
      </head>
      <body>
        <Splash />
        {children}
      </body>
    </html>
  );
}
