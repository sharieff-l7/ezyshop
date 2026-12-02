
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "EzyShop - Shop Quality Products",
  description: "Discover products, compare prices, and shop with confidence at EzyShop.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "EzyShop - Shop Quality Products",
    description: "Discover products, compare prices, and shop with confidence at EzyShop.",
  },
};

export default function Home() {
  return (
    <main>
      <h1 className="sr-only">Shop quality products at EzyShop</h1>
      <div className="relative h-[450px] w-full">
        <Link href="/products" className="absolute inset-0 z-10 flex items-center justify-center bg-black bg-opacity-50 text-white text-2xl font-bold hover:bg-opacity-70 transition-colors duration-300">
        <Image
          src="/home-main.jpg"
          alt="Main banner image"
          fill
          className="object-cover"
        />
        </Link>
      </div>
    </main>
  );
}
