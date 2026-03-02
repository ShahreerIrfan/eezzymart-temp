"use client";

import { useState } from "react";
import { FiMail, FiSend } from "react-icons/fi";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      setMessage(data.message || "Subscribed!");
      setEmail("");
    } catch {
      setMessage("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(""), 4000);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-r from-primary to-secondary">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-xl mx-auto">
          <FiMail className="mx-auto text-white/80 mb-4" size={40} />
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Subscribe to Our Newsletter</h2>
          <p className="text-white/80 mb-6">Get the latest updates on new products and upcoming sales</p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <input
              type="email"
              placeholder="Enter your email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="flex-1 px-5 py-3 rounded-full text-foreground focus:outline-none focus:ring-2 focus:ring-white"
            />
            <button
              type="submit"
              disabled={loading}
              className="bg-dark text-white px-6 py-3 rounded-full font-semibold hover:bg-foreground transition flex items-center gap-2 disabled:opacity-50"
            >
              <FiSend />
              {loading ? "..." : "Subscribe"}
            </button>
          </form>
          {message && (
            <p className="mt-3 text-white font-medium text-sm">{message}</p>
          )}
        </div>
      </div>
    </section>
  );
}
