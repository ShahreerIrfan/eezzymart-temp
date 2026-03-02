import { FiTruck, FiShield, FiRefreshCw, FiHeadphones } from "react-icons/fi";

const features = [
  { icon: FiTruck, title: "Free Shipping", desc: "On orders over $50" },
  { icon: FiShield, title: "Secure Payment", desc: "100% secure checkout" },
  { icon: FiRefreshCw, title: "Easy Returns", desc: "30-day return policy" },
  { icon: FiHeadphones, title: "24/7 Support", desc: "Dedicated support team" },
];

export default function FeatureBanner() {
  return (
    <section className="py-8 bg-gray-light">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((item, i) => (
            <div key={i} className="flex items-center gap-3 justify-center">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                <item.icon size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-xs text-gray-dark">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
