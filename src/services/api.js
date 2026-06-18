// src/services/api.js
//
// Mock e-commerce data service for The Tapasya Co.
// In a production app this file would call a real backend (e.g. FakeStoreAPI,
// or a Tapasya-hosted REST/GraphQL endpoint). Every export here returns a
// Promise so the rest of the app (hooks, pages) already codes against an
// async contract — swapping in a real fetch() later requires no changes
// outside this file.

const PRODUCTS = [
  {
    id: 1,
    name: 'Kumkumadi Serum',
    sub: 'Brightening face oil · 30ml',
    description:
      'A luminous facial oil infused with saffron, sandalwood, and lotus — inspired by a 5,000-year-old Ayurvedic formula traditionally reserved for royal skin rituals. Apply 2-3 drops nightly to fade pigmentation and restore natural radiance.',
    price: 1290,
    original: 1850,
    cat: 'skincare',
    badge: 'bestseller',
    img: '/images/kumkadi.png',
    rating: 5,
    stock: 24,
  },
  {
    id: 2,
    name: 'Ashwagandha Elixir',
    sub: 'Adaptogen blend · 30ml drops',
    description:
      'A concentrated adaptogen tincture made from sustainably sourced ashwagandha root, supporting the body\u2019s natural response to stress and promoting restful sleep. Add to warm water or milk each evening.',
    price: 890,
    original: null,
    cat: 'wellness',
    badge: 'new',
    img: '/images/ashwsgandha.png',
    rating: 4,
    stock: 41,
  },
  {
    id: 3,
    name: 'Sandalwood Attar',
    sub: 'Pure essential oil · 10ml',
    description:
      'Hand-distilled sandalwood attar from heritage groves, captured in small batches using traditional deg-bhapka extraction. A warm, woody fragrance for daily anointing or meditation.',
    price: 2490,
    original: 2990,
    cat: 'aromatherapy',
    badge: null,
    img: '/images/sandalwood.png',
    rating: 5,
    stock: 12,
  },
  {
    id: 4,
    name: 'Triphala Blend',
    sub: 'Digestive wellness · 250g',
    description:
      'A classical three-fruit Ayurvedic powder combining amla, haritaki, and bibhitaki to gently support digestion and detoxification. Mix one teaspoon into warm water before bed.',
    price: 650,
    original: null,
    cat: 'nutrition',
    badge: 'new',
    img: '/images/triphala.png',
    rating: 4,
    stock: 38,
  },
  {
    id: 5,
    name: 'Rose Clay Mask',
    sub: 'Deep cleanse · 100ml',
    description:
      'A gentle pink clay mask blended with rose petal extract to draw out impurities while soothing sensitive skin. Apply a thin layer twice weekly and rinse after 10 minutes.',
    price: 795,
    original: 995,
    cat: 'skincare',
    badge: null,
    img: '/images/rose_clay_mask.png',
    rating: 5,
    stock: 19,
  },
  {
    id: 6,
    name: 'Meditation Mat',
    sub: 'Natural jute · 4mm',
    description:
      'A handwoven jute meditation mat with a firm, grounding texture — designed for seated practice rather than asana. Finished with a leather tie for easy rolling and storage.',
    price: 3200,
    original: null,
    cat: 'yoga',
    badge: null,
    img: '/images/yoga_mat.png',
    rating: 5,
    stock: 8,
  },
  {
    id: 7,
    name: 'Brahmi Hair Oil',
    sub: 'Growth & strength · 50ml',
    description:
      'A nourishing scalp oil infused with brahmi (gotu kola) and amla, traditionally used to strengthen hair from root to tip and calm an overactive mind. Massage into the scalp twice weekly.',
    price: 545,
    original: 695,
    cat: 'wellness',
    badge: 'bestseller',
    img: '/images/brahmi_hair_oil.png',
    rating: 4,
    stock: 33,
  },
  {
    id: 8,
    name: 'Tulsi Green Tea',
    sub: 'Antioxidant blend · 50 bags',
    description:
      'A bright, antioxidant-rich blend of holy basil (tulsi) and green tea leaves, hand-picked from small estates in Assam. Steep for 3 minutes in water just off the boil.',
    price: 420,
    original: null,
    cat: 'nutrition',
    badge: 'new',
    img: '/images/tea.png',
    rating: 5,
    stock: 52,
  },
];

const TESTIMONIALS = [
  {
    text: 'The Kumkumadi Serum has completely transformed my skin. My hyperpigmentation has faded by at least 60% in just two months. Worth every rupee.',
    name: 'Priya Sharma',
    loc: 'Mumbai, Maharashtra',
    rating: 5,
    initial: 'P',
  },
  {
    text: 'I was skeptical about Ayurvedic supplements, but the Ashwagandha Elixir genuinely changed my sleep and stress levels. I feel grounded again.',
    name: 'Arjun Menon',
    loc: 'Bengaluru, Karnataka',
    rating: 5,
    initial: 'A',
  },
  {
    text: 'The packaging is as beautiful as the products. Sustainable, thoughtful, and the sandalwood attar smells like a temple in the best possible way.',
    name: 'Kavita Nair',
    loc: 'Kochi, Kerala',
    rating: 5,
    initial: 'K',
  },
  {
    text: 'Brahmi oil has brought my hairfall completely under control. My mother introduced me to this brand and now my whole family uses Tapasya.',
    name: 'Deepika Verma',
    loc: 'Delhi, NCR',
    rating: 5,
    initial: 'D',
  },
  {
    text: 'Absolutely love the Triphala blend. Been using it for 3 months, my digestion is so much better. Tastes good too — earthy and slightly sweet.',
    name: 'Rohit Agarwal',
    loc: 'Jaipur, Rajasthan',
    rating: 4,
    initial: 'R',
  },
  {
    text: 'The meditation mat is perfect — firm grip, natural smell, exactly the right thickness. It feels like a proper ritual every time I roll it out.',
    name: 'Sneha Iyer',
    loc: 'Chennai, Tamil Nadu',
    rating: 5,
    initial: 'S',
  },
];

// Simulates real network latency so loading states are visible/testable.
const delay = (ms = 350) => new Promise((resolve) => setTimeout(resolve, ms));

/** Fetch the full product catalog. */
export async function getProducts() {
  await delay();
  return [...PRODUCTS];
}

/** Fetch a single product by id. Returns null if not found. */
export async function getProduct(id) {
  await delay(250);
  const product = PRODUCTS.find((p) => p.id === Number(id));
  return product ? { ...product } : null;
}

/** Fetch products filtered by category. Pass 'all' for the full catalog. */
export async function getProductsByCategory(category) {
  await delay();
  if (!category || category === 'all') return [...PRODUCTS];
  return PRODUCTS.filter((p) => p.cat === category);
}

/** Fetch customer testimonials shown on the homepage. */
export async function getTestimonials() {
  await delay(200);
  return [...TESTIMONIALS];
}

/**
 * Simulates placing an order. A real implementation would POST to a
 * payments/orders backend and return a server-generated order id.
 */
export async function placeOrder(orderPayload) {
  await delay(600);
  return {
    success: true,
    orderId: `TAP-${Date.now().toString().slice(-8)}`,
    ...orderPayload,
  };
}
