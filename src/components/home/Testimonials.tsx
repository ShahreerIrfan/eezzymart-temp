import { FiStar} from "react-icons/fi";

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "Verified Buyer",
    text: "Amazing shopping experience! The products arrived quickly and the quality exceeded my expectations. Will definitely shop here again.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Verified Buyer",
    text: "Great prices and excellent customer service. I had a question about my order and the support team responded within minutes.",
    rating: 5,
  },
  {
    name: "Emily Davis",
    role: "Verified Buyer",
    text: "I love the variety of products available. The website is easy to navigate and checkout was a breeze. Highly recommended!",
    rating: 4,
  },
];

export default function Testimonials() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold">What Our Customers Say</h2>
          <p className="text-gray-dark mt-2">Real feedback from real shoppers</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="bg-white border border-gray rounded-xl p-6 hover:shadow-md transition">
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, j) => (
                  <FiStar
                    key={j}
                    size={16}
                    className={j < t.rating ? "text-secondary fill-secondary" : "text-gray"}
                  />
                ))}
              </div>
              <p className="text-sm text-gray-dark leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
              <div>
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-gray-dark">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
