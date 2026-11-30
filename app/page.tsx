
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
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
