import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-3">
        <div>
          <Link
            href="/"
            className="text-xl font-bold tracking-tight text-white hover:text-blue-300"
          >
            EzyShop
          </Link>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-400">
            Find your next favorite piece with EzyShop.
          </p>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Explore
          </h2>
          <ul className="mt-4 space-y-1.5 text-sm">
            <li>
              <Link href="/" className="transition-colors hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link
                href="/products"
                className="transition-colors hover:text-white"
              >
                Products
              </Link>
               </li>
               <li>
              <Link
                href="/contact"
                className="transition-colors hover:text-white"
              >
                Contacts
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">
            Get in touch
          </h2>
          <p className="mt-4 text-sm leading-6">
            Questions?{" "}
            <Link
              href="/contact"
              className="text-white underline decoration-slate-500 underline-offset-4 transition-colors hover:text-blue-300"
            >
              Contact our team.
            </Link>
          </p>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <p className="mx-auto max-w-7xl px-5 py-5 text-xs text-slate-500 sm:px-8">
          &copy; 2026 EzyShop. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
