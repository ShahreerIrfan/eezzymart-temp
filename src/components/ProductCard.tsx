"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice: number;
  images: string[];
  stock: number;
}

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart } = useCart();
  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="group bg-white rounded-lg border border-gray hover:shadow-lg transition-all duration-300 overflow-hidden">
      <Link href={`/product/${product.slug}`} className="block relative aspect-square overflow-hidden bg-gray-light">
        {product.images?.[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-dark text-sm">No Image</div>
        )}
        {discount > 0 && (
          <span className="absolute top-2 left-2 bg-primary text-white text-xs font-bold px-2 py-1 rounded">
            -{discount}%
          </span>
        )}
      </Link>
      <div className="p-3">
        <Link href={`/product/${product.slug}`}>
          <h3 className="text-sm font-medium text-foreground line-clamp-2 hover:text-primary transition mb-2">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center gap-2 mb-3">
          <span className="text-primary font-bold">${product.price.toFixed(2)}</span>
          {product.comparePrice > product.price && (
            <span className="text-gray-dark text-sm line-through">${product.comparePrice.toFixed(2)}</span>
          )}
        </div>
        <button
          onClick={() =>
            addToCart({
              _id: product._id,
              name: product.name,
              price: product.price,
              image: product.images?.[0] || "",
              quantity: 1,
              stock: product.stock,
            })
          }
          className="w-full bg-primary text-white text-sm font-semibold py-2 rounded-lg hover:bg-primary-dark transition"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}
