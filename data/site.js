// ─────────────────────────────────────────────────────────────
//  Saara content yahin se aata hai. Text / phone / links yahin badlo.
// ─────────────────────────────────────────────────────────────

const PRODUCT_IMG = "/images/products";

export const SITE = {
  name: "RMI Machines International",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.rmisew.com",
  founded: 1988,
  logo: "/images/logo.png",
  whatsapp: "918968650006", // country code + number, bina "+"
  phones: [
    { label: "Mr. Sandeep Singh", number: "+91 89686 50006", tel: "+918968650006" },
  ],
  emails: ["info@rmisew.com", "rmisew@gmail.com"],
  address: "# 2306/2, Main Market, Abdullapur Basti, Ludhiana – 141003 (Punjab), India",
};

// Apne asli profile links yahan daalo
export const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/" },
  { name: "Facebook", url: "https://www.facebook.com/rmisew" },
  { name: "Twitter", url: "https://x.com/" },
];

export const NAV = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Collection", href: "/products" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export const waLink = (text = "Hello RMI Machines International, I would like to know more about your sewing machines.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const PRODUCTS = [
  { id: "tailor-super", name: "Tailor Super", category: "Domestic", image: `${PRODUCT_IMG}/g1.jpg`,
    blurb: "A dependable all-round machine for tailoring shops and busy households.",
    points: ["Smooth, consistent stitching", "Built for daily workloads", "Easy to maintain"] },
  { id: "super-deluxe", name: "Super Deluxe", category: "Domestic", image: `${PRODUCT_IMG}/g2.jpg`,
    blurb: "The refined step-up model: more finish, more control, more confidence.",
    points: ["Premium finish", "Precise stitch control", "Quiet, steady operation"] },
  { id: "dezire", name: "Dezire", category: "Domestic", image: `${PRODUCT_IMG}/g3.jpg`,
    blurb: "Designed for those who want elegant looks and everyday reliability.",
    points: ["Elegant design", "Home & boutique friendly", "Reliable performance"] },
  { id: "ta-1103-k", name: "TA-1103 K", category: "Industrial", image: `${PRODUCT_IMG}/g4.jpg`,
    blurb: "Industrial-grade stitching engineered for continuous production lines.",
    points: ["Industrial build quality", "Production-ready speed", "Long service life"] },
  { id: "zig-zag-130-k", name: "Zig-Zag 130 K", category: "Industrial", image: `${PRODUCT_IMG}/g5.jpg`,
    blurb: "Versatile zig-zag stitching for finishing, edging and decorative work.",
    points: ["Zig-zag & straight stitch", "Clean edge finishing", "Workshop-tough"] },
  { id: "bag-closer", name: "Bag Closer Machine", category: "Industrial", image: `${PRODUCT_IMG}/g6.jpg`,
    blurb: "Fast, secure bag closing for packaging, grain and bulk-goods operations.",
    points: ["Secure, even closure", "High-throughput packing", "Rugged construction"] },
];

export const CATEGORIES = ["All", "Domestic", "Industrial"];

// Home page "Product Range" cards
export const RANGE = [
  { title: "Domestic & Tailor", text: "Tailor Super, Super Deluxe, Dezire and more — for homes, boutiques and tailoring shops.", image: PRODUCTS[0].image },
  { title: "Industrial & Specialty", text: "Zig-zag, overlock, bag closer and heavy-duty machines for factories and production lines.", image: PRODUCTS[3].image },
  { title: "Parts, Tables & Tools", text: "Genuine spare parts, tables, hand tools and lubrication equipment — all from one source.", image: PRODUCTS[5].image },
];

export const GALLERY = PRODUCTS.map((product) => ({
  src: product.image,
  title: product.name,
  tag: product.category,
}));

export const FEATURES = [
  { icon: "factory", label: "Own Manufacturing" },
  { icon: "diamond", label: "Trusted Quality" },
  { icon: "users", label: "Pan-India Dealer Network" },
  { icon: "globe", label: "Global Export Reach" },
];

export const PILLARS = [
  { title: "Infrastructure", text: "A state-of-the-art facility with technically advanced machinery, built for precise production in bulk quantities." },
  { title: "Team", text: "A proficient, well-coordinated team across production, packaging and distribution, serving the best in quality." },
  { title: "Network", text: "A deep dealer and supply network in every corner of India keeps demand, supply and raw-material quality in balance." },
  { title: "Mission", text: "To combine specialised inventing capability with long experience, offering complete machine and tool solutions at competitive prices." },
];

export const WHY = [
  ["Heritage since 1988", "Over three decades of manufacturing experience from the industrial heart of Punjab."],
  ["Domestic to Industrial", "One trusted source for home, tailoring and heavy industrial stitching machines."],
  ["Spare parts & tools", "Components, tables, hand tools and lubrication equipment — all in one place."],
  ["Competitive pricing", "Complete machine and tool solutions at honest, competitive prices."],
  ["Pan-India network", "Dealers and distribution reaching every corner of the country."],
  ["Export capable", "Controlled-condition manufacturing that meets overseas buyers' expectations."],
];

export const SUPPORT_TOPICS = [
  { label: "Product enquiry", text: "Hello RMI, I want to enquire about a sewing machine." },
  { label: "Price / quotation", text: "Hello RMI, please share the price list / quotation." },
  { label: "Dealer / bulk order", text: "Hello RMI, I am interested in becoming a dealer / placing a bulk order." },
  { label: "Spare parts", text: "Hello RMI, I need spare parts for my sewing machine." },
  { label: "Service & repair help", text: "Hello RMI, I need help with service / repair of my machine." },
  { label: "Export enquiry", text: "Hello RMI, I have an export enquiry." },
];
