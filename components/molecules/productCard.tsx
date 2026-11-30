import Link from "next/link";
import { Product } from "@/lib/types";

export default function ProductCard({ product }: { product: Product }) {
   return (
    <div className="group overflow-hidden rounded-2xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
        <Link href={`/products/${product.id}`}>
        <div className="relative flex h-60 items-center justify-center overflow-hidden bg-gray-50 p-5">
            <img src={product.thumbnail} alt={product.title} className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-110" />
            <span className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${product.stock > 0 ? 'bg-green-500 text-white' : 'bg-red-500 text-white'}`}>
                {product.stock > 0 ? "In Stock" : "Out of Stock"}
            </span>
            <span className="absolute right-3 top-3 rounded-lg bg-white px-2 py-1 text-sm font-semibold shadow">{product.rating.toFixed(1)}</span>
        </div>
        </Link>
        <div className="space-y-3 p-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">{product.brand || 'Featured Brand'}</p>
            <h3 className="line-clamp-1 text-base font-bold text-gray-800">{product.title}</h3>
            <p  className="line-clamp-2 text-sm text-gray-500">{product.description}</p>
            <div className="flex items-center justify-between border-t border-gray-100 pt-3">
                   <span className="text-2xl font-bold text-gray-900">${product.price.toFixed(2)}</span>
                   <span className="text-xs text-gray-500">{product.stock} left</span>
            </div>
        </div>
    </div>
   )
}