import Link from "next/link";
import { Product, formatPrice } from "@/lib/products";

export default function ProductCard({ product }: { product: Product }) {
  const categoryEmojis: Record<string, string> = {
    "Snorkel & Dive": "🤿",
    Surfing: "🏄",
    "Beach Essentials": "🏖️",
    Fishing: "🎣",
    Apparel: "👕",
  };

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl shadow-sm hover:shadow-lg border border-sand-200 overflow-hidden transition-all duration-200 flex flex-col"
    >
      {/* Placeholder image */}
      <div className="bg-gradient-to-br from-sand-100 to-teal-400/20 h-44 flex items-center justify-center text-5xl group-hover:scale-105 transition-transform duration-200">
        {categoryEmojis[product.category] ?? "📦"}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <p className="text-xs font-medium text-teal-600 uppercase tracking-wide mb-1">
          {product.subcategory}
        </p>
        <h3 className="font-semibold text-navy-800 text-sm leading-snug mb-auto group-hover:text-teal-600 transition-colors">
          {product.name}
        </h3>
        <div className="mt-3 flex items-end justify-between">
          <span className="text-lg font-bold text-navy-800">{formatPrice(product.price)}</span>
          {product.rentable && product.dailyRental && (
            <span className="text-xs text-teal-600 font-medium">
              Rent {formatPrice(product.dailyRental)}/day
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
