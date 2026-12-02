import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The page you requested could not be found on EzyShop.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound(){
    return(
        <main className="flex min-h-screen flex-col items-center justify-center">
            <h1 className="text-8xl font-bold text-gray-800">404</h1>
            <h2 className="mt-4 text-3xl font-semibold">Oops! Page Not Found</h2>
            <p className="mt-3 text-gray-500">The page you are lokking for doesn't exist.</p>
            <Link href="/" className="mt-6 mb-6 rounded-lg bg-blue-600 px-6 py-3 text-white">Back to Home</Link>
        </main>
    )
}