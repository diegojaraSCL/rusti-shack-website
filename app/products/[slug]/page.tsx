"use client";

import { useParams, notFound } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { getProductBySlug, getCategoryBySlug, CATEGORIES, formatPrice } from "@/lib/products";
import { useCart } from "@/lib/cart-context";

export default function ProductPage() {
  const { slug } = useParams<{ slug: string }>();
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
    return null;
  }

  const cat = CATEGORIES.find((c) => c.label === product.category);
  return <ProductDetail product={product} cat={cat} />;
}

function ProductDetail({
  product,
  cat,
}: {
  product: ReturnType<typeof getProductBySlug> & object;
  cat: (typeof CATEGORIES)[number] | undefined;
}) {
  const { addItem } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(product!.sizes[0] ?? "");
  const [selectedColor, setSelectedColor] = useState<string>(product!.colors[0] ?? "");
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const categoryEmojis: Record<string, string> = {
    "Snorkel & Dive": "🤿",
    Surfing: "🏄",
    "Beach Essentials": "🏖️",
    Fishing: "🎣",
    Apparel: "👕",
  };

  function handleAddToCart() {
    addItem({
      sku: product!.sku,
      name: product!.name,
      price: product!.price,
      size: selectedSize || undefined,
      color: selectedColor || undefined,
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6 flex flex-wrap gap-1 items-center">
        <Link href="/" className="hover:text-teal-600 transition-colors">Home</Link>
        <span>/</span>
        {cat && (
          <>
            <Link href={`/${cat.slug}`} className="hover:text-teal-600 transition-colors">
              {cat.label}
            </Link>
            <span>/</span>
          </>
        )}
        <span className="text-navy-800 font-medium truncate">{product.name}</span>
      </nav>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        {/* Placeholder image */}
        <div className="bg-gradient-to-br from-sand-100 to-teal-400/30 rounded-2xl flex items-center justify-center h-72 md:h-96 text-8xl">
          {categoryEmojis[product.category] ?? "📦"}
        </div>

        {/* Product info */}
        <div className="flex flex-col">
          <p className="text-xs font-semibold text-teal-600 uppercase tracking-widest mb-1">
            {product.subcategory}
          </p>
          <h1 className="text-2xl md:text-3xl font-bold text-navy-800 mb-3 leading-snug">
            {product.name}
          </h1>

          {/* Price */}
          <div className="flex flex-wrap items-baseline gap-3 mb-4">
            <span className="text-3xl font-bold text-navy-800">
              {formatPrice(product.price)}
            </span>
          </div>

          {/* Rental note */}
          {product.rentable && product.dailyRental && (
            <div className="bg-teal-50 border border-teal-200 rounded-xl px-4 py-3 mb-5 text-sm text-teal-700">
              🏝️ Also available to rent on the island —{" "}
              <strong>{formatPrice(product.dailyRental)}/day</strong>
            </div>
          )}

          <p className="text-gray-600 text-sm leading-relaxed mb-6">{product.description}</p>

          {/* Size selector */}
          {product.sizes.length > 0 && (
            <div className="mb-4">
              <label className="block text-sm font-semibold text-navy-800 mb-2">
                Size
              </label>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                      selectedSize === size
                        ? "bg-navy-800 text-white border-navy-800"
                        : "bg-white text-gray-700 border-sand-200 hover:border-navy-800"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color selector */}
          {product.colors.length > 0 && (
            <div className="mb-6">
              <label className="block text-sm font-semibold text-navy-800 mb-2">
                Color / Style
              </label>
              <div className="flex flex-wrap gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                      selectedColor === color
                        ? "bg-navy-800 text-white border-navy-800"
                        : "bg-white text-gray-700 border-sand-200 hover:border-navy-800"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Add to cart */}
          <button
            onClick={handleAddToCart}
            className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-200 ${
              added
                ? "bg-teal-500 text-white scale-95"
                : "bg-coral-500 hover:bg-coral-600 text-white hover:shadow-lg"
            }`}
          >
            {added ? "✓ Added to Cart!" : "Add to Cart"}
          </button>

          {/* Meta info */}
          <div className="mt-6 pt-6 border-t border-sand-200 grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-gray-500">SKU</p>
              <p className="font-medium text-navy-800">{product.sku}</p>
            </div>
            <div>
              <p className="text-gray-500">Weight</p>
              <p className="font-medium text-navy-800">{product.weight} kg</p>
            </div>
            <div>
              <p className="text-gray-500">Category</p>
              <p className="font-medium text-navy-800">{product.category}</p>
            </div>
            <div>
              <p className="text-gray-500">In stock</p>
              <p className={`font-medium ${product.onHand > 5 ? "text-teal-600" : "text-coral-500"}`}>
                {product.onHand > 0 ? `${product.onHand} units` : "Out of stock"}
              </p>
            </div>
          </div>

          {/* Shipping note */}
          <div className="mt-4 text-xs text-gray-500 flex items-center gap-2">
            <span>🌍</span>
            <span>We ship worldwide — Australia, USA, Germany, Japan, and more.</span>
          </div>
        </div>
      </div>
    </div>
  );
}
