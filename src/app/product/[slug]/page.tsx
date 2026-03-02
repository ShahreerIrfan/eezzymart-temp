"use client";

import { useEffect, useState, use } from "react";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { FiMinus, FiPlus, FiShoppingCart } from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  comparePrice: number;
  sku: string;
  stock: number;
  images: string[];
  category: { name: string; slug: string };
  tags: string[];
  ratings: number;
  numReviews: number;
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useCart();

  useEffect(() => {
    fetch(`/api/products/${slug}`)
      .then((r) => r.json())
      .then((d) => setProduct(d.error ? null : d))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 animate-pulse">
          <div className="aspect-square bg-gray-light rounded-xl" />
          <div className="space-y-4">
            <div className="h-8 bg-gray-light rounded w-3/4" />
            <div className="h-6 bg-gray-light rounded w-1/4" />
            <div className="h-20 bg-gray-light rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Product Not Found</h1>
        <p className="text-gray-dark">The product you are looking for does not exist.</p>
      </div>
    );
  }

  const discount = product.comparePrice > product.price
    ? Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)
    : 0;

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid md:grid-cols-2 gap-8">
        {/* Images */}
        <div>
          <div className="relative aspect-square rounded-xl overflow-hidden bg-gray-light mb-4">
            {product.images?.[selectedImage] ? (
              <Image src={product.images[selectedImage]} alt={product.name} fill className="object-cover" priority />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-dark">No Image</div>
            )}
            {discount > 0 && (
              <span className="absolute top-4 left-4 bg-primary text-white text-sm font-bold px-3 py-1 rounded">
                -{discount}%
              </span>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition ${i === selectedImage ? "border-primary" : "border-gray"}`}
                >
                  <Image src={img} alt="" fill className="object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details */}
        <div>
          {product.category && (
            <p className="text-sm text-primary font-medium mb-2">{product.category.name}</p>
          )}
          <h1 className="text-2xl md:text-3xl font-bold mb-3">{product.name}</h1>

          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-primary">${product.price.toFixed(2)}</span>
            {product.comparePrice > product.price && (
              <span className="text-xl text-gray-dark line-through">${product.comparePrice.toFixed(2)}</span>
            )}
          </div>

          {product.shortDescription && (
            <p className="text-gray-dark mb-4 leading-relaxed">{product.shortDescription}</p>
          )}

          <div className="flex items-center gap-4 mb-4 text-sm">
            <span className={`font-semibold ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}>
              {product.stock > 0 ? `In Stock (${product.stock})` : "Out of Stock"}
            </span>
            {product.sku && <span className="text-gray-dark">SKU: {product.sku}</span>}
          </div>

          {product.stock > 0 && (
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center border border-gray rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-light transition"
                >
                  <FiMinus />
                </button>
                <span className="px-4 py-2 font-semibold min-w-[40px] text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 hover:bg-gray-light transition"
                >
                  <FiPlus />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart({
                    _id: product._id,
                    name: product.name,
                    price: product.price,
                    image: product.images?.[0] || "",
                    quantity,
                    stock: product.stock,
                  });
                }}
                className="flex-1 bg-primary text-white font-semibold py-3 px-6 rounded-lg hover:bg-primary-dark transition flex items-center justify-center gap-2"
              >
                <FiShoppingCart /> Add to Cart
              </button>
            </div>
          )}

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag, i) => (
                <span key={i} className="text-xs bg-gray-light px-3 py-1 rounded-full text-gray-dark">{tag}</span>
              ))}
            </div>
          )}

          {product.description && (
            <div className="border-t border-gray pt-6">
              <h3 className="font-semibold text-lg mb-3">Description</h3>
              <div className="text-gray-dark leading-relaxed text-sm whitespace-pre-line">{product.description}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
