// Seed script - Run with: npx tsx scripts/seed.ts
import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const MONGODB_URI =
  "mongodb://mdshahreerirfan_db_user:wR9PclMjZlSDPN6e@ac-1yzrc9j-shard-00-00.yxn3crb.mongodb.net:27017,ac-1yzrc9j-shard-00-01.yxn3crb.mongodb.net:27017,ac-1yzrc9j-shard-00-02.yxn3crb.mongodb.net:27017/eezzymart?authSource=admin&replicaSet=atlas-z3uwz2-shard-0&ssl=true";

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log("Connected to MongoDB");

  const db = mongoose.connection.db!;

  // Clear existing data
  const collections = ["admins", "categories", "products", "sliders", "blogs", "newsletters"];
  for (const col of collections) {
    try {
      await db.collection(col).deleteMany({});
    } catch {}
  }
  console.log("Cleared existing data");

  // 1. Create Admin
  const hashedPassword = await bcrypt.hash("eezzy@2025", 12);
  await db.collection("admins").insertOne({
    name: "EezzyMart Admin",
    email: "admin@eezzymart.com",
    password: hashedPassword,
    role: "superadmin",
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  console.log("Admin created: admin@eezzymart.com / eezzy@2025");

  // 2. Create Categories
  const categoriesData = [
    { name: "Electronics", slug: "electronics", description: "Latest gadgets and electronics", image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&q=80", order: 1 },
    { name: "Fashion", slug: "fashion", description: "Trendy clothing and accessories", image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400&q=80", order: 2 },
    { name: "Home & Living", slug: "home-living", description: "Furniture and home decor", image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&q=80", order: 3 },
    { name: "Beauty & Health", slug: "beauty-health", description: "Skincare, makeup and wellness", image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&q=80", order: 4 },
    { name: "Sports & Outdoors", slug: "sports-outdoors", description: "Athletic gear and outdoor equipment", image: "https://images.unsplash.com/photo-1461896836934-bd45ba24e308?w=400&q=80", order: 5 },
    { name: "Books & Stationery", slug: "books-stationery", description: "Books, notebooks and office supplies", image: "https://images.unsplash.com/photo-1524578271613-d550eacf6090?w=400&q=80", order: 6 },
  ];

  const catResult = await db.collection("categories").insertMany(
    categoriesData.map((c) => ({ ...c, parent: null, isActive: true, createdAt: new Date(), updatedAt: new Date() }))
  );
  const catIds = Object.values(catResult.insertedIds);
  console.log(`Created ${catIds.length} categories`);

  // 2b. Subcategories
  const subCategories = [
    { name: "Smartphones", slug: "smartphones", parent: catIds[0], order: 1 },
    { name: "Laptops", slug: "laptops", parent: catIds[0], order: 2 },
    { name: "Headphones", slug: "headphones", parent: catIds[0], order: 3 },
    { name: "Smartwatches", slug: "smartwatches", parent: catIds[0], order: 4 },
    { name: "Men's Clothing", slug: "mens-clothing", parent: catIds[1], order: 1 },
    { name: "Women's Clothing", slug: "womens-clothing", parent: catIds[1], order: 2 },
    { name: "Shoes", slug: "shoes", parent: catIds[1], order: 3 },
    { name: "Accessories", slug: "accessories", parent: catIds[1], order: 4 },
    { name: "Furniture", slug: "furniture", parent: catIds[2], order: 1 },
    { name: "Kitchen", slug: "kitchen", parent: catIds[2], order: 2 },
    { name: "Decor", slug: "decor", parent: catIds[2], order: 3 },
    { name: "Skincare", slug: "skincare", parent: catIds[3], order: 1 },
    { name: "Makeup", slug: "makeup", parent: catIds[3], order: 2 },
  ];

  await db.collection("categories").insertMany(
    subCategories.map((c) => ({ ...c, description: "", image: "", isActive: true, createdAt: new Date(), updatedAt: new Date() }))
  );
  console.log(`Created ${subCategories.length} subcategories`);

  // 3. Create Products
  const products = [
    // Electronics
    { name: "iPhone 15 Pro Max", slug: "iphone-15-pro-max", description: "The most powerful iPhone ever with A17 Pro chip, titanium design, and advanced camera system. Features a 6.7-inch Super Retina XDR display with ProMotion technology.", shortDescription: "Latest flagship iPhone with pro camera", price: 1199, comparePrice: 1399, sku: "ELEC-001", stock: 25, images: ["https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600&q=80"], category: catIds[0], tags: ["iphone", "apple", "smartphone"], isFeatured: true, isNewArrival: true, ratings: 4.8, numReviews: 124 },
    { name: "MacBook Air M3", slug: "macbook-air-m3", description: "Supercharged by the M3 chip, MacBook Air is a strikingly thin laptop that delivers incredible performance. 15.3-inch Liquid Retina display, 18-hour battery life.", shortDescription: "Thin, light, and blazing fast", price: 1299, comparePrice: 1499, sku: "ELEC-002", stock: 18, images: ["https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600&q=80"], category: catIds[0], tags: ["macbook", "apple", "laptop"], isFeatured: true, isNewArrival: false, ratings: 4.9, numReviews: 89 },
    { name: "Sony WH-1000XM5 Headphones", slug: "sony-wh1000xm5", description: "Industry-leading noise cancellation. Exquisite sound quality with crystal clear calls. 30-hour battery life and ultra-comfortable design.", shortDescription: "Premium noise-cancelling headphones", price: 349, comparePrice: 399, sku: "ELEC-003", stock: 40, images: ["https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=600&q=80"], category: catIds[0], tags: ["sony", "headphones", "audio"], isFeatured: true, isNewArrival: false, ratings: 4.7, numReviews: 256 },
    { name: "Samsung Galaxy Watch 6", slug: "samsung-galaxy-watch-6", description: "Advanced health monitoring with heart rate, sleep tracking, and body composition analysis. Beautiful Super AMOLED display.", shortDescription: "Smart fitness tracking watch", price: 299, comparePrice: 349, sku: "ELEC-004", stock: 35, images: ["https://images.unsplash.com/photo-1546868871-af0de0ae72be?w=600&q=80"], category: catIds[0], tags: ["samsung", "smartwatch", "wearable"], isFeatured: false, isNewArrival: true, ratings: 4.5, numReviews: 67 },
    { name: "iPad Pro 12.9\" M2", slug: "ipad-pro-129-m2", description: "The ultimate iPad experience with M2 chip, Liquid Retina XDR display, pro cameras, and Thunderbolt connectivity.", shortDescription: "Pro tablet for creators", price: 1099, comparePrice: 1199, sku: "ELEC-005", stock: 15, images: ["https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=600&q=80"], category: catIds[0], tags: ["ipad", "apple", "tablet"], isFeatured: false, isNewArrival: true, ratings: 4.8, numReviews: 43 },

    // Fashion
    { name: "Premium Cotton Hoodie", slug: "premium-cotton-hoodie", description: "Ultra-soft premium cotton hoodie with brushed fleece interior. Relaxed fit with adjustable drawstring hood and kangaroo pocket. Perfect for casual wear.", shortDescription: "Cozy everyday hoodie", price: 59, comparePrice: 89, sku: "FASH-001", stock: 100, images: ["https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=600&q=80"], category: catIds[1], tags: ["hoodie", "cotton", "casual"], isFeatured: true, isNewArrival: false, ratings: 4.6, numReviews: 312 },
    { name: "Classic Leather Sneakers", slug: "classic-leather-sneakers", description: "Handcrafted genuine leather sneakers with memory foam insole. Minimalist design that pairs perfectly with any outfit.", shortDescription: "Versatile leather sneakers", price: 129, comparePrice: 179, sku: "FASH-002", stock: 60, images: ["https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&q=80"], category: catIds[1], tags: ["sneakers", "leather", "shoes"], isFeatured: true, isNewArrival: true, ratings: 4.7, numReviews: 198 },
    { name: "Elegant Silk Scarf", slug: "elegant-silk-scarf", description: "100% pure mulberry silk scarf with hand-rolled edges. Vibrant colors that don't fade. A timeless accessory for any occasion.", shortDescription: "Luxurious silk accessory", price: 45, comparePrice: 69, sku: "FASH-003", stock: 80, images: ["https://images.unsplash.com/photo-1601924638867-3a6de6b7a500?w=600&q=80"], category: catIds[1], tags: ["scarf", "silk", "accessories"], isFeatured: false, isNewArrival: true, ratings: 4.4, numReviews: 87 },
    { name: "Denim Jacket - Vintage Wash", slug: "denim-jacket-vintage", description: "Classic denim jacket with vintage wash finish. Features button closure, chest pockets, and adjustable waist tabs. Timeless American style.", shortDescription: "Classic vintage denim jacket", price: 89, comparePrice: 129, sku: "FASH-004", stock: 45, images: ["https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=600&q=80"], category: catIds[1], tags: ["denim", "jacket", "vintage"], isFeatured: false, isNewArrival: false, ratings: 4.5, numReviews: 156 },

    // Home & Living
    { name: "Modern Minimalist Desk Lamp", slug: "modern-desk-lamp", description: "LED desk lamp with wireless charging base. 5 brightness levels, 3 color temperatures. Touch control with USB port. Perfect for home office.", shortDescription: "Smart LED desk lamp with charger", price: 79, comparePrice: 99, sku: "HOME-001", stock: 50, images: ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80"], category: catIds[2], tags: ["lamp", "desk", "led"], isFeatured: true, isNewArrival: true, ratings: 4.6, numReviews: 134 },
    { name: "Handwoven Throw Blanket", slug: "handwoven-throw-blanket", description: "Luxurious handwoven cotton throw blanket. Breathable, soft, and perfect for all seasons. Adds warmth and texture to any room.", shortDescription: "Cozy handwoven cotton blanket", price: 49, comparePrice: 79, sku: "HOME-002", stock: 70, images: ["https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80"], category: catIds[2], tags: ["blanket", "cotton", "home"], isFeatured: false, isNewArrival: false, ratings: 4.8, numReviews: 245 },
    { name: "Ceramic Dinner Set (16 Pieces)", slug: "ceramic-dinner-set", description: "Elegant ceramic dinner set including 4 dinner plates, 4 salad plates, 4 bowls, and 4 mugs. Microwave and dishwasher safe.", shortDescription: "Complete ceramic dinnerware set", price: 119, comparePrice: 159, sku: "HOME-003", stock: 30, images: ["https://images.unsplash.com/photo-1603199506016-5f36e6d40b28?w=600&q=80"], category: catIds[2], tags: ["ceramic", "dinner set", "kitchen"], isFeatured: false, isNewArrival: true, ratings: 4.5, numReviews: 78 },

    // Beauty & Health
    { name: "Vitamin C Brightening Serum", slug: "vitamin-c-serum", description: "Professional-grade Vitamin C serum with hyaluronic acid. Brightens skin, reduces dark spots, and boosts collagen production. Suitable for all skin types.", shortDescription: "Brightening face serum", price: 34, comparePrice: 49, sku: "BEAU-001", stock: 120, images: ["https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80"], category: catIds[3], tags: ["serum", "skincare", "vitamin c"], isFeatured: true, isNewArrival: true, ratings: 4.7, numReviews: 432 },
    { name: "Natural Rose Face Mist", slug: "natural-rose-face-mist", description: "100% natural rose water face mist. Hydrates, tones, and refreshes skin throughout the day. No artificial fragrance or chemicals.", shortDescription: "Refreshing natural face mist", price: 22, comparePrice: 29, sku: "BEAU-002", stock: 95, images: ["https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=600&q=80"], category: catIds[3], tags: ["rose water", "face mist", "natural"], isFeatured: false, isNewArrival: false, ratings: 4.3, numReviews: 167 },

    // Sports & Outdoors
    { name: "Premium Yoga Mat", slug: "premium-yoga-mat", description: "Extra thick 6mm TPE yoga mat with alignment lines. Non-slip surface, eco-friendly material. Includes carrying strap.", shortDescription: "Eco-friendly non-slip yoga mat", price: 39, comparePrice: 59, sku: "SPRT-001", stock: 80, images: ["https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=600&q=80"], category: catIds[4], tags: ["yoga", "mat", "fitness"], isFeatured: false, isNewArrival: true, ratings: 4.6, numReviews: 289 },
    { name: "Stainless Steel Water Bottle", slug: "steel-water-bottle", description: "Double-wall vacuum insulated water bottle. Keeps drinks cold 24hrs or hot 12hrs. BPA-free, leak-proof cap. 750ml capacity.", shortDescription: "Insulated water bottle 750ml", price: 29, comparePrice: 39, sku: "SPRT-002", stock: 150, images: ["https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&q=80"], category: catIds[4], tags: ["water bottle", "steel", "sports"], isFeatured: true, isNewArrival: false, ratings: 4.8, numReviews: 567 },

    // Books & Stationery
    { name: "Leather-Bound Journal", slug: "leather-bound-journal", description: "Handmade genuine leather journal with 200 pages of thick cream paper. Perfect for writing, sketching, or bullet journaling.", shortDescription: "Premium handmade leather journal", price: 25, comparePrice: 35, sku: "BOOK-001", stock: 60, images: ["https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=600&q=80"], category: catIds[5], tags: ["journal", "leather", "notebook"], isFeatured: false, isNewArrival: true, ratings: 4.7, numReviews: 178 },
    { name: "Premium Pen Set (5 Pack)", slug: "premium-pen-set", description: "Set of 5 premium gel pens with smooth 0.5mm tip. Quick-drying ink, ergonomic grip. Perfect for writing and note-taking.", shortDescription: "Smooth gel pen set", price: 15, comparePrice: 22, sku: "BOOK-002", stock: 200, images: ["https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80"], category: catIds[5], tags: ["pens", "stationery", "writing"], isFeatured: false, isNewArrival: false, ratings: 4.4, numReviews: 345 },
  ];

  await db.collection("products").insertMany(
    products.map((p) => ({ ...p, isActive: true, createdAt: new Date(), updatedAt: new Date() }))
  );
  console.log(`Created ${products.length} products`);

  // 4. Create Sliders
  const sliders = [
    {
      title: "New Season Collection",
      subtitle: "Discover the latest trends in fashion, electronics & more",
      image: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1200&q=80",
      buttonText: "Shop Now",
      buttonLink: "/shop",
      order: 1,
      isActive: true,
    },
    {
      title: "Up to 50% Off Electronics",
      subtitle: "Premium gadgets at unbeatable prices. Limited time offer!",
      image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=1200&q=80",
      buttonText: "Explore Deals",
      buttonLink: "/shop?category=electronics",
      order: 2,
      isActive: true,
    },
    {
      title: "Free Shipping Worldwide",
      subtitle: "On all orders over $50. Shop with confidence and save",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&q=80",
      buttonText: "Start Shopping",
      buttonLink: "/shop",
      order: 3,
      isActive: true,
    },
  ];

  await db.collection("sliders").insertMany(
    sliders.map((s) => ({ ...s, createdAt: new Date(), updatedAt: new Date() }))
  );
  console.log(`Created ${sliders.length} sliders`);

  // 5. Create Blog Posts
  const blogs = [
    {
      title: "10 Must-Have Gadgets for 2025",
      slug: "must-have-gadgets-2025",
      content: "Technology is evolving faster than ever. Here are the top 10 gadgets you need in your life this year.\n\n## 1. Smart Home Hub\nControl all your devices from one central hub.\n\n## 2. AI-Powered Earbuds\nNoise cancellation that adapts to your environment.\n\n## 3. Foldable Smartphone\nThe future of mobile is here with new foldable designs.\n\n## 4. Portable Projector\nTurn any wall into a cinema screen.\n\n## 5. Smart Water Bottle\nTrack your hydration throughout the day.\n\n## 6. Wireless Charging Pad\nCharge multiple devices simultaneously.\n\n## 7. Robot Vacuum\nLet technology handle the cleaning.\n\n## 8. E-ink Tablet\nPerfect for reading and note-taking.\n\n## 9. Fitness Ring\nHealth tracking in a sleek ring form factor.\n\n## 10. Smart Glasses\nAR-powered glasses for everyday use.",
      excerpt: "Discover the most innovative tech products that are defining 2025. From AI earbuds to foldable phones.",
      image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=800&q=80",
      author: "Admin",
      tags: ["technology", "gadgets", "2025"],
      isPublished: true,
    },
    {
      title: "The Ultimate Guide to Sustainable Fashion",
      slug: "guide-sustainable-fashion",
      content: "Sustainable fashion is no longer just a trend — it's becoming a necessity. Here's how you can make more eco-friendly choices.\n\n## Why Sustainable Fashion Matters\nThe fashion industry is one of the largest polluters globally.\n\n## Tips for Sustainable Shopping\n1. **Buy quality over quantity** — Invest in well-made pieces that last.\n2. **Choose natural fabrics** — Opt for organic cotton, linen, and hemp.\n3. **Support ethical brands** — Research brands that prioritize fair labor.\n4. **Thrift and vintage** — Give pre-loved clothing a second life.\n5. **Care for your clothes** — Proper washing extends garment life.\n\n## Our Commitment\nAt EezzyMart, we partner with sustainable brands and are committed to reducing our environmental footprint.",
      excerpt: "Learn how to build a wardrobe that's good for you and the planet with our comprehensive sustainability guide.",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&q=80",
      author: "Admin",
      tags: ["fashion", "sustainability", "eco-friendly"],
      isPublished: true,
    },
    {
      title: "How to Create the Perfect Home Office",
      slug: "perfect-home-office",
      content: "Working from home? Here's how to set up an ergonomic and productive workspace.\n\n## Essential Elements\n\n### 1. The Right Desk\nChoose a desk that fits your space and work style. Standing desks are great for variety.\n\n### 2. Ergonomic Chair\nDon't skimp on seating — your back will thank you.\n\n### 3. Good Lighting\nNatural light is best, supplemented by a quality desk lamp.\n\n### 4. Cable Management\nKeep your workspace tidy with proper cable organization.\n\n### 5. Plants\nAdd some greenery to improve air quality and mood.\n\n## Productivity Tips\n- Set regular working hours\n- Take breaks every 90 minutes\n- Use noise-cancelling headphones\n- Keep your workspace decluttered",
      excerpt: "Transform your work-from-home setup with these expert tips on creating an ergonomic and inspiring home office.",
      image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
      author: "Admin",
      tags: ["home office", "productivity", "workspace"],
      isPublished: true,
    },
  ];

  await db.collection("blogs").insertMany(
    blogs.map((b) => ({ ...b, createdAt: new Date(), updatedAt: new Date() }))
  );
  console.log(`Created ${blogs.length} blog posts`);

  console.log("\n✅ Seed complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Admin Email:    admin@eezzymart.com");
  console.log("Admin Password: eezzy@2025");
  console.log("Dashboard URL:  /dashboard");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
