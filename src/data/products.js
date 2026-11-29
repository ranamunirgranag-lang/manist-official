// src/data/products.js

// 🕯️ CANDLES - Purane products waise hi rahenge
export const candlesData = [
  {
    id: 1,
    name: "Ruby Bloom Candle",
    tagline: "A Little Glow of Elegance",
    price: "Rs. 499",
    description: "A beautifully sculpted candle with a unique floral-inspired shape and rich ruby-red finish. Perfect for birthdays, romantic surprises, festive celebrations and special occasions. Its artistic design adds a charming touch to any décor.",
    image: "/candel1.jpeg",
    fallbackImage: "/candel1.jpeg"
  },
  {
    id: 2,
    name: "Rosé Heart Candle",
    tagline: "Made to Celebrate Love",
    price: "Rs. 499",
    description: "A delicate heart-shaped candle decorated with beautiful rose details. Its romantic design makes it a lovely choice for birthdays, anniversaries, Valentine's celebrations, bridal showers and thoughtful gifting.",
    image: "/candel5.jpeg",
    fallbackImage: "/candel5.jpeg"
  },
  {
    id: 3,
    name: "Twisted Grace Candle",
    tagline: "Elegance in Every Curve",
    price: "Rs. 499",
    description: "A stunning twisted sculptural candle featuring a graceful hourglass-inspired design. Its warm earthy tone and artistic curves make it perfect for birthday décor, dinner parties, festive events and elegant home styling.",
    image: "/candel6.jpeg",
    fallbackImage: "/candel6.jpeg"
  }
];

// 🌿 OILS - Purane products waise hi rahenge
export const oilsData = [
  {
    id: 1,
    name: "Manist Hair Oil",
    tagline: "100% Organic Root Nourishment",
    price: "Rs. 2499",
    description: "Our signature home-pressed cold blend combines raw organic Moroccan argan, sweet almond, and pure rosemary extracts. Formulated meticulously to deeply penetrate roots, trigger robust hair growth, control extreme frizz, and intensely hydrate dry scalps. Benefits include 100% reduction in split ends, active dandruff control, and a majestic, long-lasting botanical shine.",
    image: "/candle.png",
    fallbackImage: "/candle.png"
  }
];

// 🧴 CREAMS - Purane products waise hi rahenge
export const creamsData = [
  {
    id: 1,
    name: "Madicatid cream",
    tagline: "Beauty Begins with Self-Care.",
    price: "Rs. 2599",
    description: "Give your skin a touch of luxury with Tyba Madicatid Cream. A special addition to your daily beauty and skincare routine.",
    image: "/medical.new.jpeg",
    fallbackImage: "/medical-new.jpeg"
  },
  {
    id: 2,
    name: "Beauty cream",
    tagline: "Let Your Natural Beauty Shine.",
    price: "Rs. 1499",
    description: "Make your everyday skincare routine special with Tyba Beauty Cream. Enjoy a simple and refreshing beauty-care experience.",
    image: "/beauty.new.jpeg",
    fallbackImage: "/beauty-new.jpeg"
  },
  {
    id: 3,
    name: "Freckles cream ",
    tagline: "Love Your Skin, Embrace Your Beauty.",
    price: "Rs. 2199",
    description: "Specially presented for your skincare collection, Tyba Freckles Cream adds a dedicated touch to your daily beauty-care routine.",
    image: "/dark.new.jpeg",
    fallbackImage: "/dark.new.jpeg"
  },
  {
    id: 4,
    name: "Bridal cream",
    tagline: "Every Bride Deserves a Special Glow.",
    price: "Rs. 1499",
    description: "Make your pre-bridal beauty routine more special with Tyba Bridal Cream. A lovely choice for your bridal skincare collection.",
    image: "/bridal.new.jpeg",
    fallbackImage: "/bridal-new.jpeg"
  },
  {
    id: 5,
    name: "Hand foot cream jaar",
    tagline: "Beautiful Care from Head to Toe.",
    price: "Rs. 2599",
    description: "Give your hands and feet the care they deserve. Tyba Hand & Foot Cream is a lovely addition to your everyday self-care routine.",
    image: "/rice.new.jpeg",
    fallbackImage: "/rice.new.jpeg"
  },
  {
    id: 7,
    name: "Face wash",
    tagline: "Freshness Begins with Every Wash.",
    price: "Rs. 799",
    description: "Start your skincare routine with Tyba Face Wash. Make daily cleansing a refreshing part of your beauty care.",
    image: "/facewash.new.jpeg",
    fallbackImage: "/facewash-new.jpeg"
  }
];

// ===== NAYA HISSA - Database se naye products lana =====

// Database wale product ko website wali shape me badalna
function mapProduct(p) {
  return {
    id: p._id,
    name: p.name,
    tagline: p.tagline || "",
    price: p.price ? `Rs. ${p.price}` : "Rs. 0",
    description: p.description || "",
    image: p.image,
    fallbackImage: p.image,
    category: p.category
  };
}

// Purane + Naye dono ek saath layega
export async function fetchProductsByCategory(category) {
  try {
    const res = await fetch("/api/products");
    const all = await res.json();
    const filtered = all.filter(p => p.category && p.category.toLowerCase().includes(category.toLowerCase().slice(0, 4)));
    const dbProducts = filtered.map(mapProduct);

    if (category === "Candles") return [...candlesData, ...dbProducts];
    if (category === "Oils") return [...oilsData, ...dbProducts];
    return [...creamsData, ...dbProducts];
  } catch (e) {
    console.log("API failed, sirf purane dikha rahe hain", e);
    if (category === "Candles") return candlesData;
    if (category === "Oils") return oilsData;
    return creamsData;
  }
}