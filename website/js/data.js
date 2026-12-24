/* Catalogue and shop settings. Every bag is named after a cherry variety. */
const COLOURS = {
  purple:     { name: "Purple",           hex: "#7a1f7d" },
  pink:       { name: "Fuchsia pink",     hex: "#a8005a" },
  green:      { name: "Green",            hex: "#6f8127" },
  teal:       { name: "Teal",             hex: "#0c7a62" },
  brown:      { name: "Leopard brown",    hex: "#9c5a24" },
  silver:     { name: "Pearl silver",     hex: "linear-gradient(135deg, #f1eee9, #8b9097)" },
  zebra:      { name: "Black and white",  hex: "linear-gradient(135deg, #15110f 50%, #f7f1e6 50%)" },
  multicolour:{ name: "Multicolour",      hex: "conic-gradient(#a42f39, #d98a7c, #d3b51c, #4d7a3a, #9d86cf, #a42f39)" }
};

const CATEGORIES = {
  clutch: "Clutches",
  mini: "Little handle bags",
  shoulder: "Shoulder bags",
  tote: "Big bags"
};

const PRODUCTS = [
  { id: "morello", name: "Morello", kind: "Leather flower bag", category: "tote", price: 149, colours: ["purple"], material: "Washed leather", size: [42, 30, 18], weight: 980, fits: "Tablet, wallet, scarf, make-up pouch", stock: 9, added: "2026-09-04", favourite: true, tone: "pink", text: "One huge leather flower, petal over petal, on a soft plum bag. The braided handles knot at the ends and a leather heart hangs from the side." },
  { id: "griotte", name: "Griotte", kind: "Beaded tiger wrist bag", category: "mini", price: 89, colours: ["green"], material: "Woven chenille, glass-look beads", size: [22, 34, 4], weight: 320, fits: "Phone, cards, lipstick, keys", stock: 4, added: "2026-12-08", favourite: true, tone: "peach", text: "Olive tiger stripes with a fringe of pink beads that clicks when you walk. Slip your hand through the loop and go. The lining is pink too." },
  { id: "burlat", name: "Burlat", kind: "Beaded suede hobo", category: "shoulder", price: 135, colours: ["pink"], material: "Soft suede", size: [45, 34, 18], weight: 760, fits: "13-inch laptop, book, water bottle", stock: 12, added: "2026-10-15", favourite: true, tone: "lavender", text: "A big, soft fuchsia bag that folds around whatever you put in it. Thin suede strings hang from the braided handle, threaded with metal beads." },
  { id: "stella", name: "Stella", kind: "Zebra fringe clutch", category: "clutch", price: 79, colours: ["zebra"], material: "Printed canvas, cord fringe", size: [30, 20, 3], weight: 310, fits: "Phone, cards, sunglasses", stock: 15, added: "2026-08-21", favourite: true, tone: "pink", text: "A fold-over zebra clutch with long turquoise fringe on three sides. Zips shut, so nothing falls out while you dance." },
  { id: "rainier", name: "Rainier", kind: "Round velvet bag", category: "mini", price: 95, colours: ["multicolour"], material: "Woven velvet, leather trim", size: [30, 32, 6], weight: 430, fits: "Phone, wallet, sunglasses, keys", stock: 7, added: "2026-11-02", tone: "lavender", text: "A full circle of mustard velvet with big pink and black rings. The leather grip at the top sits neatly in your hand or on your wrist." },
  { id: "lapins", name: "Lapins", kind: "Silk tassel clutch", category: "clutch", price: 99, colours: ["green"], material: "Leather, silky tassels", size: [28, 16, 4], weight: 350, fits: "Phone, cards, lipstick", stock: 3, added: "2026-12-15", tone: "peach", text: "A row of long moss-green tassels hides a slim leather clutch. It moves with you, so keep the rest of the outfit simple." },
  { id: "bing", name: "Bing", kind: "Leopard frame clutch", category: "clutch", price: 69, colours: ["brown"], material: "Printed fabric, suede fringe", size: [24, 13, 5], weight: 290, fits: "Phone, cards, lipstick", stock: 10, added: "2026-11-20", tone: "lavender", text: "A leopard purse with a gold-tone frame that snaps shut with a kiss clasp. Purple suede fringe falls from both sides." },
  { id: "regina", name: "Regina", kind: "Embroidered tote", category: "tote", price: 159, colours: ["multicolour"], material: "Woven cotton, leather handles", size: [50, 28, 16], weight: 820, fits: "15-inch laptop, notebook, a change of shoes", stock: 5, added: "2026-10-01", tone: "cream", text: "Striped and embroidered cloth with a patterned green flap and metal charms along the edge. The long leather handles go over your shoulder." },
  { id: "vega", name: "Vega", kind: "Suede fringe hobo", category: "shoulder", price: 119, colours: ["teal"], material: "Soft suede", size: [38, 30, 10], weight: 640, fits: "Tablet, wallet, small umbrella", stock: 22, added: "2026-07-10", tone: "pink", text: "Layers of teal suede fringe from top to bottom, and a braided strap that sits close under your arm." },
  { id: "celeste", name: "Celeste", kind: "Pearl disc pouch", category: "mini", price: 109, colours: ["silver"], material: "Satin, shell-look discs", size: [20, 26, 12], weight: 480, fits: "Phone, cards, lipstick, keys", stock: 18, added: "2026-12-01", tone: "peach", text: "Covered in round discs that catch the light like the inside of a shell. A silver chain pulls it closed and goes over your shoulder." },
  { id: "montmorency", name: "Montmorency", kind: "Tassel envelope clutch", category: "clutch", price: 125, colours: ["multicolour"], material: "Jacquard, braid, silky tassels", size: [32, 16, 3], weight: 420, fits: "Phone, cards, passport", stock: 6, added: "2026-09-25", tone: "cream", text: "An envelope clutch in olive and lilac jacquard, covered in braid and tassels in every size. No two sides look the same." },
  { id: "lambert", name: "Lambert", kind: "Studded fringe hobo", category: "shoulder", price: 145, colours: ["purple"], material: "Smooth leather", size: [36, 30, 12], weight: 850, fits: "Tablet, wallet, book, water bottle", stock: 8, added: "2026-10-28", tone: "peach", text: "Purple leather with a curved zip pocket across the front, long fringe under it and small gold-tone studs on the ties." }
];

const SHOP = {
  freeDeliveryFrom: 120,
  monogramPrice: 12,
  giftWrapPrice: 5,
  codes: { CHERRY10: 0.10 },
  delivery: {
    XK: { name: "Kosovo", price: 3, days: 2 },
    AL: { name: "Albania", price: 7, days: 4 },
    MK: { name: "North Macedonia", price: 7, days: 4 },
    CH: { name: "Switzerland", price: 14, days: 7 },
    DE: { name: "Germany", price: 14, days: 7 },
    AT: { name: "Austria", price: 14, days: 7 }
  },
  /* Weekly restocks, 0 = Sunday. Monday has none. */
  restocks: {
    2: { id: "griotte", hour: 18, icon: "bow" },
    3: { id: "lapins", hour: 12, icon: "lipstick" },
    4: { id: "morello", hour: 18, icon: "key" },
    5: { id: "stella", hour: 10, icon: "sunglasses" },
    6: { id: "burlat", hour: 11, icon: "cherry" },
    0: { id: "rainier", hour: 12, icon: "perfume" }
  },
  /* Opening hours, 0 = Sunday. null = closed. */
  hours: { 1: [10, 20], 2: [10, 20], 3: [10, 20], 4: [10, 20], 5: [10, 20], 6: [10, 18], 0: null }
};
