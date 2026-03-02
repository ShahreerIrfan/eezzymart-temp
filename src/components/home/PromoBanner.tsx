import Link from "next/link";

export default function PromoBanner() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-4">
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-primary to-primary-dark p-8 md:p-10 text-white">
            <div className="relative z-10">
              <span className="text-secondary font-semibold text-sm uppercase tracking-wider">Limited Offer</span>
              <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-2">Up to 50% Off</h3>
              <p className="opacity-90 mb-4 text-sm">On selected electronics & gadgets</p>
              <Link href="/shop" className="inline-block bg-white text-primary font-semibold px-6 py-2.5 rounded-full text-sm hover:shadow-lg transition">
                Shop Now
              </Link>
            </div>
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <circle cx="100" cy="100" r="80" fill="white" />
              </svg>
            </div>
          </div>
          <div className="relative rounded-xl overflow-hidden bg-gradient-to-r from-secondary to-secondary-dark p-8 md:p-10 text-white">
            <div className="relative z-10">
              <span className="text-white/80 font-semibold text-sm uppercase tracking-wider">New Collection</span>
              <h3 className="text-2xl md:text-3xl font-bold mt-2 mb-2">Trending Now</h3>
              <p className="opacity-90 mb-4 text-sm">Discover the latest fashion trends</p>
              <Link href="/new-arrivals" className="inline-block bg-white text-secondary font-semibold px-6 py-2.5 rounded-full text-sm hover:shadow-lg transition">
                Explore
              </Link>
            </div>
            <div className="absolute right-0 top-0 w-1/2 h-full opacity-10">
              <svg viewBox="0 0 200 200" className="w-full h-full">
                <rect x="20" y="20" width="160" height="160" rx="20" fill="white" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
