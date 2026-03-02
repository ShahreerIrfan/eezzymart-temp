"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";

interface Blog {
  _id: string;
  title: string;
  slug: string;
  excerpt: string;
  image: string;
  createdAt: string;
}

export default function LatestBlogs() {
  const [blogs, setBlogs] = useState<Blog[]>([]);

  useEffect(() => {
    fetch("/api/blogs?limit=3")
      .then((res) => res.json())
      .then((data) => setBlogs(data.blogs || []))
      .catch(() => setBlogs([]));
  }, []);

  if (blogs.length === 0) return null;

  return (
    <section className="py-12 bg-gray-light">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold">Latest from Blog</h2>
            <p className="text-gray-dark mt-1">Stay updated with our latest news</p>
          </div>
          <Link href="/blog" className="text-primary font-semibold text-sm hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <Link key={blog._id} href={`/blog/${blog.slug}`} className="group bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative aspect-[16/10] overflow-hidden bg-gray">
                {blog.image ? (
                  <Image src={blog.image} alt={blog.title} fill className="object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20" />
                )}
              </div>
              <div className="p-5">
                <p className="text-xs text-gray-dark mb-2">{new Date(blog.createdAt).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition line-clamp-2">{blog.title}</h3>
                <p className="text-sm text-gray-dark line-clamp-2">{blog.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
