"use client";

import { useState, useEffect, ReactNode } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  FiHome, FiPackage, FiGrid, FiImage, FiShoppingCart,
  FiFileText, FiMail, FiLogOut, FiMenu, FiX
} from "react-icons/fi";

const sidebarLinks = [
  { href: "/dashboard", label: "Dashboard", icon: FiHome },
  { href: "/dashboard/products", label: "Products", icon: FiPackage },
  { href: "/dashboard/categories", label: "Categories", icon: FiGrid },
  { href: "/dashboard/orders", label: "Orders", icon: FiShoppingCart },
  { href: "/dashboard/sliders", label: "Sliders", icon: FiImage },
  { href: "/dashboard/blogs", label: "Blog Posts", icon: FiFileText },
  { href: "/dashboard/newsletters", label: "Newsletters", icon: FiMail },
];

export default function DashboardLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);

  useEffect(() => {
    if (pathname === "/dashboard/login") {
      setAuthenticated(true);
      return;
    }
    // Check auth by calling a simple admin endpoint
    fetch("/api/admin/dashboard", { credentials: "include" })
      .then((r) => {
        if (!r.ok) router.push("/dashboard/login");
        else setAuthenticated(true);
      })
      .catch(() => router.push("/dashboard/login"));
  }, [pathname, router]);

  const handleLogout = async () => {
    document.cookie = "admin_token=; path=/; max-age=0";
    router.push("/dashboard/login");
  };

  if (pathname === "/dashboard/login") {
    return <>{children}</>;
  }

  if (!authenticated) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-light">
      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-dark text-white transform transition-transform lg:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <Link href="/dashboard" className="flex items-center gap-2">
            <Image src="/Vector-white.png" alt="EezzyMart" width={120} height={32} className="h-8 w-auto" />
          </Link>
          <button className="lg:hidden" onClick={() => setSidebarOpen(false)}>
            <FiX size={20} />
          </button>
        </div>

        <nav className="p-4 space-y-1">
          {sidebarLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition ${
                pathname === link.href
                  ? "bg-primary text-white"
                  : "text-gray hover:bg-white/10 hover:text-white"
              }`}
            >
              <link.icon size={18} />
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-white/10">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray hover:bg-white/10 hover:text-white transition w-full"
          >
            <FiLogOut size={18} />
            Logout
          </button>
          <Link href="/" className="flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-gray hover:bg-white/10 hover:text-white transition mt-1">
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <header className="bg-white shadow-sm px-4 py-3 flex items-center gap-4 lg:px-6">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}>
            <FiMenu size={22} />
          </button>
          <h1 className="font-semibold text-lg">Admin Dashboard</h1>
        </header>
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
