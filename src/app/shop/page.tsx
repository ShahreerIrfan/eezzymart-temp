"use client";

import { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import { FiFilter, FiX } from "react-icons/fi";

interface Product {
  _id: string;
  name: string;
  slug: string;
  price: number;
  comparePrice: number;
  images: string[];
  stock: number;
}

interface Category {
  _id: string;
  name: string;
  slug: string;
}

function ShopContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get("category") || "");
  const [sort, setSort] = useState("-createdAt");
  const [filterOpen, setFilterOpen] = useState(false);
  const search = searchParams.get("search") || "";

  useEffect(() => {
    fetch("/api/categories")
      .then((r) => r.json())
      .then((d) => setCategories(Array.isArray(d) ? d : []))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    params.set("page", page.toString());
    params.set("limit", "12");
    params.set("sort", sort);
    if (selectedCategory) params.set("category", selectedCategory);
    if (search) params.set("search", search);
    if (searchParams.get("featured")) params.set("featured", "true");

    fetch(`/api/products?${params.toString()}`)
      .then((r) => r.json())
      .then((d) => {
        setProducts(d.products || []);
        setTotalPages(d.pages || 1);
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, [page, sort, selectedCategory, search, searchParams]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl md:text-3xl font-bold">
          {search ? `Search: "${search}"` : "Shop"}
        </h1>
        <button className="md:hidden flex items-center gap-2 text-sm border border-gray px-3 py-2 rounded" onClick={() => setFilterOpen(true)}>
          <FiFilter /> Filters
        </button>
      </div>

      <div className="flex gap-6">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-60 flex-shrink-0">
          <div className="sticky top-32">
            <div className="mb-6">
              <h3 className="font-semibold mb-3">Categories</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    onClick={() => { setSelectedCategory(""); setPage(1); }}
                    className={`hover:text-primary transition ${!selectedCategory ? "text-primary font-semibold" : "text-gray-dark"}`}
                  >
                    All Categories
                  </button>
                </li>
                {categories.map((cat) => (
                  <li key={cat._id}>
                    <button
                      onClick={() => { setSelectedCategory(cat._id); setPage(1); }}
                      className={`hover:text-primary transition ${selectedCategory === cat._id ? "text-primary font-semibold" : "text-gray-dark"}`}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Sort By</h3>
              <select
                value={sort}
                onChange={(e) => { setSort(e.target.value); setPage(1); }}
                className="w-full border border-gray rounded px-3 py-2 text-sm focus:outline-none focus:border-primary"
              >
                <option value="-createdAt">Newest First</option>
                <option value="createdAt">Oldest First</option>
                <option value="price">Price: Low to High</option>
                <option value="-price">Price: High to Low</option>
                <option value="name">Name: A-Z</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Mobile Filter Drawer */}
        {filterOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setFilterOpen(false)} />
            <div className="absolute right-0 top-0 bottom-0 w-72 bg-white p-6 overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-bold text-lg">Filters</h3>
                <button onClick={() => setFilterOpen(false)}><FiX size={20} /></button>
              </div>
              <div className="mb-6">
                <h4 className="font-semibold mb-3 text-sm">Categories</h4>
                <ul className="space-y-2 text-sm">
                  <li><button onClick={() => { setSelectedCategory(""); setPage(1); setFilterOpen(false); }} className={!selectedCategory ? "text-primary font-semibold" : "text-gray-dark"}>All Categories</button></li>
                  {categories.map((cat) => (
                    <li key={cat._id}><button onClick={() => { setSelectedCategory(cat._id); setPage(1); setFilterOpen(false); }} className={selectedCategory === cat._id ? "text-primary font-semibold" : "text-gray-dark"}>{cat.name}</button></li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3 text-sm">Sort By</h4>
                <select value={sort} onChange={(e) => { setSort(e.target.value); setPage(1); }} className="w-full border border-gray rounded px-3 py-2 text-sm">
                  <option value="-createdAt">Newest First</option>
                  <option value="price">Price: Low to High</option>
                  <option value="-price">Price: High to Low</option>
                  <option value="name">Name: A-Z</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Products Grid */}
        <div className="flex-1">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-gray-light rounded-lg animate-pulse aspect-[3/4]" />
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-dark text-lg">No products found</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {products.map((p) => (
                  <ProductCard key={p._id} product={p} />
                ))}
              </div>
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                    <button
                      key={p}
                      onClick={() => setPage(p)}
                      className={`w-10 h-10 rounded-lg font-semibold text-sm transition ${p === page ? "bg-primary text-white" : "bg-gray-light hover:bg-gray"}`}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-8"><div className="animate-pulse h-96 bg-gray-light rounded-lg" /></div>}>
      <ShopContent />
    </Suspense>
  );
}
