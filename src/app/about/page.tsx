import Image from "next/image";
import { FiAward, FiUsers, FiGlobe, FiHeart } from "react-icons/fi";

export const metadata = { title: "About Us - EezzyMart" };

export default function AboutPage() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gradient-to-r from-primary to-secondary py-20 text-white text-center">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-5xl font-bold mb-4">About EezzyMart</h1>
          <p className="text-lg opacity-90 max-w-2xl mx-auto">We are passionate about bringing you the best products at the best prices, with a seamless shopping experience.</p>
        </div>
      </section>

      {/* Story */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Story</h2>
              <p className="text-gray-dark leading-relaxed mb-4">
                EezzyMart was founded with a simple mission: to make online shopping easy, affordable, and enjoyable for everyone. What started as a small idea has grown into a thriving e-commerce platform serving thousands of happy customers.
              </p>
              <p className="text-gray-dark leading-relaxed mb-4">
                We carefully curate our product catalog to ensure every item meets our quality standards. From electronics and fashion to home essentials and more, we offer an extensive range of products to suit every need and budget.
              </p>
              <p className="text-gray-dark leading-relaxed">
                Our team works tirelessly to provide exceptional customer service, fast shipping, and hassle-free returns. We believe that shopping should be stress-free, and we are committed to making that a reality for every customer.
              </p>
            </div>
            <div className="relative h-80 rounded-xl overflow-hidden bg-gray-light">
              <Image src="/Vector-white.png" alt="EezzyMart" fill className="object-contain p-12 invert" />
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-light">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { icon: FiUsers, value: "10K+", label: "Happy Customers" },
              { icon: FiGlobe, value: "50+", label: "Countries Served" },
              { icon: FiAward, value: "5K+", label: "Products" },
              { icon: FiHeart, value: "99%", label: "Satisfaction Rate" },
            ].map((stat, i) => (
              <div key={i}>
                <stat.icon size={32} className="mx-auto text-primary mb-3" />
                <p className="text-3xl font-bold text-primary">{stat.value}</p>
                <p className="text-gray-dark text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Our Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Quality First", desc: "We never compromise on quality. Every product is carefully vetted before being listed on our platform." },
              { title: "Customer Centric", desc: "Our customers are at the heart of everything we do. We listen, adapt, and continuously improve." },
              { title: "Innovation", desc: "We embrace technology and innovation to provide a modern, seamless shopping experience." },
            ].map((v, i) => (
              <div key={i} className="text-center p-6 border border-gray rounded-xl hover:shadow-md transition">
                <h3 className="text-xl font-bold mb-3">{v.title}</h3>
                <p className="text-gray-dark text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
