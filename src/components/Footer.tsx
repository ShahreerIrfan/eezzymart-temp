import Link from "next/link";
import Image from "next/image";
import { FiFacebook, FiInstagram, FiTwitter, FiYoutube, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Image src="/Vector-white.png" alt="EezzyMart" width={160} height={40} className="h-10 w-auto mb-4" />
            <p className="text-gray text-sm leading-relaxed mb-4">
              Your one-stop destination for quality products at unbeatable prices.
              Shop with confidence and enjoy fast delivery.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition">
                <FiFacebook size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition">
                <FiInstagram size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition">
                <FiTwitter size={16} />
              </a>
              <a href="#" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition">
                <FiYoutube size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-gray">
              <li><Link href="/shop" className="hover:text-secondary transition">Shop</Link></li>
              <li><Link href="/new-arrivals" className="hover:text-secondary transition">New Arrivals</Link></li>
              <li><Link href="/about" className="hover:text-secondary transition">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-secondary transition">Contact</Link></li>
              <li><Link href="/blog" className="hover:text-secondary transition">Blog</Link></li>
              <li><Link href="/order-tracking" className="hover:text-secondary transition">Track Order</Link></li>
            </ul>
          </div>

          {/* Policies */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Customer Service</h3>
            <ul className="space-y-2.5 text-sm text-gray">
              <li><Link href="/privacy-policy" className="hover:text-secondary transition">Privacy Policy</Link></li>
              <li><Link href="/terms-conditions" className="hover:text-secondary transition">Terms & Conditions</Link></li>
              <li><Link href="/return-policy" className="hover:text-secondary transition">Return Policy</Link></li>
              <li><Link href="/shipping-policy" className="hover:text-secondary transition">Shipping Policy</Link></li>
              <li><Link href="/faq" className="hover:text-secondary transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray">
              <li className="flex items-start gap-3">
                <FiMapPin size={16} className="mt-0.5 flex-shrink-0 text-primary" />
                <span>123 Commerce Street, Business District, BD 1000</span>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone size={16} className="flex-shrink-0 text-primary" />
                <span>+1 (234) 567-890</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail size={16} className="flex-shrink-0 text-primary" />
                <span>support@eezzymart.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10">
        <div className="container mx-auto px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-gray">
          <p>&copy; {new Date().getFullYear()} EezzyMart. All rights reserved.</p>
          <p>Designed with care for an amazing shopping experience.</p>
        </div>
      </div>
    </footer>
  );
}
