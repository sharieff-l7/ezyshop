import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Footer from "@/features/footer/footer";
import Header from "@/features/header/header";
import Providers from "./providers"
import { siteUrl } from "@/lib/site";
import AppJsonLd from "@/components/AppJsonLd";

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
  applicationName: "EzyShop",
  title: {
    default: "EzyShop",
    template: "%s | EzyShop",
  },
  description: "EzyShop - Your one-stop destination for all your shopping needs",
  metadataBase: new URL(siteUrl),
  keywords: ["online shopping", "EzyShop", "products", "deals", "ecommerce"],
  authors: [{ name: "EzyShop" }],
  creator: "EzyShop",
  publisher: "EzyShop",
  category: "shopping",
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "EzyShop",
    title: "EzyShop",
    description: "Shop quality products at EzyShop.",
    images: [
      {
        url: "/ezy-shop-logo.png",
        width: 512,
        height: 512,
        alt: "EzyShop",
      },
    ],
  },
  twitter: {
    card: "summary",
    title: "EzyShop",
    description: "Shop quality products at EzyShop.",
    images: ["/ezy-shop-logo.png"],
  },
  icons: {
    icon: "/ezy-shop-logo.png",
    apple: "/ezy-shop-logo.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-screen flex-col">
       <AppJsonLd />
       <Providers>
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
       </Providers>
      </body>
    </html>
  );
}
