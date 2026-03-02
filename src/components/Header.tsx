"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { FiShoppingCart, FiSearch, FiMenu, FiX, FiChevronDown } from "react-icons/fi";
import { useCart } from "@/context/CartContext";

interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
  parent: string | null;
}

export default function Header() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaMenuOpen, setMegaMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { totalItems } = useCart();
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then((data) => setCategories(Array.isArray(data) ? data : []))
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (megaMenuRef.current && !megaMenuRef.current.contains(e.target as Node)) {
        setMegaMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const parentCategories = categories.filter((c) => !c.parent);
  const getChildren = (parentId: string) => categories.filter((c) => c.parent === parentId);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      window.location.href = `/shop?search=${encodeURIComponent(searchTerm.trim())}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm">
      {/* Top Bar */}
      <div className="bg-dark text-white text-xs py-2">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <span>Free shipping on orders over $50</span>
          <div className="flex gap-4">
            <Link href="/order-tracking" className="hover:text-secondary transition">Track Order</Link>
            <Link href="/contact" className="hover:text-secondary transition">Help</Link>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-2xl text-gray-dark"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FiX /> : <FiMenu />}
        </button>

        {/* Logo */}
        <Link href="/" className="flex-shrink-0">
          <Image src="/Vector-white.png" alt="EezzyMart" width={160} height={40} className="h-10 w-auto invert" priority />
        </Link>

        {/* Search Bar - Desktop */}
        <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-xl">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-primary transition"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-dark hover:text-primary transition">
              <FiSearch size={20} />
            </button>
          </div>
        </form>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button className="md:hidden text-xl text-gray-dark" onClick={() => setSearchOpen(!searchOpen)}>
            <FiSearch />
          </button>
          <Link href="/cart" className="relative text-xl text-gray-dark hover:text-primary transition">
            <FiShoppingCart />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-primary text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>

      {/* Mobile Search */}
      {searchOpen && (
        <div className="md:hidden px-4 pb-3">
          <form onSubmit={handleSearch} className="relative">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full border border-gray rounded-full py-2.5 px-5 pr-12 focus:outline-none focus:border-primary"
            />
            <button type="submit" className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-dark">
              <FiSearch size={20} />
            </button>
          </form>
        </div>
      )}

      {/* Navigation Bar */}
      <nav className="bg-dark text-white">
        <div className="container mx-auto px-4 flex items-center">
          {/* Category Mega Menu */}
          <div className="relative" ref={megaMenuRef}>
            <button
              onClick={() => setMegaMenuOpen(!megaMenuOpen)}
              className="flex items-center gap-2 bg-primary px-5 py-3 font-semibold hover:bg-primary-dark transition text-sm"
            >
              <FiMenu />
              All Categories
              <FiChevronDown className={`transition-transform ${megaMenuOpen ? "rotate-180" : ""}`} />
            </button>

            {megaMenuOpen && (
              <div className="absolute top-full left-0 bg-white text-foreground shadow-xl rounded-b-lg min-w-[280px] z-50 border border-gray">
                {parentCategories.length > 0 ? (
                  parentCategories.map((cat) => {
                    const children = getChildren(cat._id);
                    return (
                      <div key={cat._id} className="group relative">
                        <Link
                          href={`/shop?category=${cat.slug}`}
                          className="flex items-center gap-3 px-4 py-3 hover:bg-gray-light hover:text-primary transition border-b border-gray"
                          onClick={() => setMegaMenuOpen(false)}
                        >
                          {cat.image && (
                            <Image src={cat.image} alt={cat.name} width={28} height={28} className="rounded" />
                          )}
                          <span className="flex-1 text-sm">{cat.name}</span>
                          {children.length > 0 && <FiChevronDown className="-rotate-90 text-xs" />}
                        </Link>
                        {children.length > 0 && (
                          <div className="hidden group-hover:block absolute left-full top-0 bg-white shadow-xl rounded-r-lg min-w-[220px] border border-gray">
                            {children.map((child) => (
                              <Link
                                key={child._id}
                                href={`/shop?category=${child.slug}`}
                                className="block px-4 py-2.5 text-sm hover:bg-gray-light hover:text-primary transition border-b border-gray"
                                onClick={() => setMegaMenuOpen(false)}
                              >
                                {child.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <div className="px-4 py-6 text-center text-gray-dark text-sm">No categories yet</div>
                )}
              </div>
            )}
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-6 ml-8 text-sm">
            <Link href="/" className="py-3 hover:text-secondary transition">Home</Link>
            <Link href="/shop" className="py-3 hover:text-secondary transition">Shop</Link>
            <Link href="/new-arrivals" className="py-3 hover:text-secondary transition">New Arrivals</Link>
            <Link href="/blog" className="py-3 hover:text-secondary transition">Blog</Link>
            <Link href="/about" className="py-3 hover:text-secondary transition">About</Link>
            <Link href="/contact" className="py-3 hover:text-secondary transition">Contact</Link>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray shadow-lg">
          <div className="container mx-auto px-4 py-4 flex flex-col gap-2">
            <Link href="/" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>Home</Link>
            <Link href="/shop" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>Shop</Link>
            <Link href="/new-arrivals" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>New Arrivals</Link>
            <Link href="/blog" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>Blog</Link>
            <Link href="/about" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>About</Link>
            <Link href="/contact" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href="/order-tracking" className="py-2 border-b border-gray text-sm" onClick={() => setMenuOpen(false)}>Track Order</Link>

            {parentCategories.length > 0 && (
              <div className="mt-2">
                <p className="font-semibold text-sm text-primary mb-2">Categories</p>
                {parentCategories.map((cat) => (
                  <Link
                    key={cat._id}
                    href={`/shop?category=${cat.slug}`}
                    className="block py-1.5 text-sm text-gray-dark hover:text-primary"
                    onClick={() => setMenuOpen(false)}
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
