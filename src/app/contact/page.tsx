"use client";

import { useState } from "react";
import { FiMapPin, FiPhone, FiMail, FiClock, FiSend } from "react-icons/fi";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary py-16 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Contact Us</h1>
          <p className="opacity-90">We&apos;d love to hear from you. Get in touch with our team.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              {[
                { icon: FiMapPin, title: "Address", info: "3/A 3/B, House - Prantik, Road-29, Mohakhali DOHS, Dhaka" },
                { icon: FiPhone, title: "Phone", info: "+880 1234-567890" },
                { icon: FiMail, title: "Email", info: "support@eezzymart.com" },
                { icon: FiClock, title: "Business Hours", info: "Mon - Fri: 9AM - 6PM\nSat - Sun: 10AM - 4PM" },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 border border-gray rounded-xl">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <item.icon className="text-primary" size={20} />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-dark whitespace-pre-line">{item.info}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact Form */}
            <div className="md:col-span-2">
              <div className="border border-gray rounded-xl p-6">
                <h2 className="text-xl font-bold mb-4">Send us a Message</h2>
                {submitted && (
                  <div className="bg-green-50 text-green-700 px-4 py-3 rounded-lg mb-4 text-sm">
                    Thank you! Your message has been sent successfully.
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1">Name *</label>
                      <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required className="w-full border border-gray rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1">Email *</label>
                      <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required className="w-full border border-gray rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Subject *</label>
                    <input type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} required className="w-full border border-gray rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1">Message *</label>
                    <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} required rows={5} className="w-full border border-gray rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary" />
                  </div>
                  <button type="submit" className="bg-primary text-white font-semibold px-8 py-3 rounded-lg hover:bg-primary-dark transition flex items-center gap-2">
                    <FiSend /> Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
