"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface SliderItem {
  _id: string;
  title: string;
  subtitle: string;
  image: string;
  buttonText: string;
  buttonLink: string;
}

export default function HeroSlider() {
  const [sliders, setSliders] = useState<SliderItem[]>([]);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    fetch("/api/sliders")
      .then((res) => res.json())
      .then((data) => setSliders(Array.isArray(data) ? data : []))
      .catch(() => setSliders([]));
  }, []);

  useEffect(() => {
    if (sliders.length <= 1) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % sliders.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [sliders.length]);

  if (sliders.length === 0) {
    return (
      <div className="relative h-[400px] md:h-[500px] bg-gradient-to-r from-primary to-secondary flex items-center">
        <div className="container mx-auto px-4">
          <div className="max-w-lg text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to EezzyMart</h1>
            <p className="text-lg mb-6 opacity-90">Discover amazing products at unbeatable prices</p>
            <Link href="/shop" className="inline-block bg-white text-primary font-semibold px-8 py-3 rounded-full hover:shadow-lg transition">
              Shop Now
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden">
      {sliders.map((slide, index) => (
        <div
          key={slide._id}
          className={`absolute inset-0 transition-opacity duration-700 ${index === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image src={slide.image} alt={slide.title} fill className="object-cover" priority={index === 0} />
          <div className="absolute inset-0 bg-black/40" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <div className="max-w-lg text-white">
                <h2 className="text-3xl md:text-5xl font-bold mb-3">{slide.title}</h2>
                <p className="text-lg mb-6 opacity-90">{slide.subtitle}</p>
                <Link href={slide.buttonLink} className="inline-block bg-primary text-white font-semibold px-8 py-3 rounded-full hover:bg-primary-dark transition">
                  {slide.buttonText}
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      {/* Dots */}
      {sliders.length > 1 && (
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {sliders.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-3 h-3 rounded-full transition ${i === current ? "bg-primary scale-110" : "bg-white/60"}`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
