import type { Metadata, Viewport } from "next";
import { assetUrl } from "@/lib/assets";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://codigdex.vercel.app"),
  title: "Codigdex",
  description:
    "Pixel-art coding education game with a Pokédex-style collection mechanic.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Codigdex · Learn to code, collect bug monsters",
    description: "문제를 풀고 몬스터를 포획하는 웹 코딩 교육 게임. Play in Korean or English and collect your Codigdex.",
    url: "/",
    type: "website",
    images: [{ url: assetUrl("icons/codigdex-main-icon.png"), alt: "Codigdex" }],
  },
  icons: {
    icon: assetUrl("icons/codigdex-main-icon.png"),
    apple: assetUrl("icons/codigdex-main-icon.png"),
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#f1e4cb",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="ko" suppressHydrationWarning className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
