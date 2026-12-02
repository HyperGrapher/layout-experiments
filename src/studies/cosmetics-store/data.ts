import img01 from '#/images/image-01.webp'
import img02 from '#/images/image-02.webp'
import img03 from '#/images/image-03.webp'
import img04 from '#/images/image-04.webp'
import img05 from '#/images/image-05.webp'
import img06 from '#/images/image-06.webp'
import img07 from '#/images/image-07.webp'

/**
 * All imagery for the store goes through this map, so swapping the stock
 * photos for real packshots / campaign images only means editing these lines.
 */
export const media = {
  hero: img01,
  heroAlt: img06,
  ritual: img04,
  ingredient: img02,
  refill: img07,
  consult: img03,
  aboutHero: img05,
  aboutA: img06,
  aboutB: img04,
  journal: [img03, img05, img07],
  editorialTile: img05,
}

const pool = [img01, img02, img03, img04, img05, img06, img07]
const gallery = (i: number) => [pool[i % 7], pool[(i + 3) % 7], pool[(i + 5) % 7]]

export type CategoryKey = 'cleanse' | 'treat' | 'hydrate' | 'protect' | 'body' | 'sets'

export const categories: { key: CategoryKey; label: string; blurb: string }[] = [
  { key: 'cleanse', label: 'Cleanse', blurb: 'Gentle, low-foam cleansers that leave the barrier where it was.' },
  { key: 'treat', label: 'Treat', blurb: 'Targeted serums at concentrations that actually do something.' },
  { key: 'hydrate', label: 'Hydrate', blurb: 'Moisturisers built around ceramides, squalane and patience.' },
  { key: 'protect', label: 'Protect', blurb: 'Daily mineral protection you will want to wear.' },
  { key: 'body', label: 'Body', blurb: 'The same thinking, from the neck down.' },
  { key: 'sets', label: 'Sets', blurb: 'Complete routines, priced as if you bought them one by one, minus a bit.' },
]

export type Size = { label: string; price: number }

export type Product = {
  slug: string
  name: string
  category: CategoryKey
  tagline: string
  description: string
  sizes: Size[]
  images: string[]
  badge?: 'New' | 'Bestseller' | 'Limited'
  rating: number
  reviews: number
  skin: string
  texture: string
  keyIngredients: { name: string; note: string }[]
  howTo: string
  inci: string
  results?: { value: string; text: string }[]
  featured: number
  addedAt: number
}

export const products: Product[] = [
  {
    slug: 'niacinamide-10-serum',
    name: 'Niacinamide 10% Serum',
    category: 'treat',
    tagline: 'For visible pores and uneven tone',
    description:
      'A weightless water serum that refines the look of pores and evens tone over four weeks. Ten percent niacinamide, buffered with zinc and panthenol so it stays comfortable on sensitive skin.',
    sizes: [
      { label: '30 ml', price: 38 },
      { label: '60 ml', price: 62 },
    ],
    images: gallery(0),
    badge: 'Bestseller',
    rating: 4.8,
    reviews: 1243,
    skin: 'All skin types, especially oily and combination',
    texture: 'Watery serum',
    keyIngredients: [
      { name: 'Niacinamide 10%', note: 'Refines the look of pores, evens tone' },
      { name: 'Zinc PCA 1%', note: 'Balances visible oil through the day' },
      { name: 'Panthenol', note: 'Keeps the formula comfortable' },
    ],
    howTo: 'Morning and evening, press 3–4 drops into clean skin before moisturiser. Introduce once a day for the first week.',
    inci: 'Aqua, Niacinamide, Propanediol, Zinc PCA, Panthenol, Glycerin, Tamarindus Indica Seed Gum, Xanthan Gum, Phenoxyethanol, Ethylhexylglycerin.',
    results: [
      { value: '94%', text: 'saw more refined pores after four weeks' },
      { value: '89%', text: 'said their tone looked more even' },
      { value: '0', text: 'added fragrance, essential oils or alcohol' },
    ],
    featured: 1,
    addedAt: 3,
  },
  {
    slug: 'barrier-cream',
    name: 'Barrier Cream',
    category: 'hydrate',
    tagline: 'Rich, ceramide-dense moisturiser',
    description:
      'A cushioned cream with a ceramide, cholesterol and fatty-acid complex in the ratio skin uses itself. Melts in, never sits on top, and keeps dry or compromised skin comfortable all day.',
    sizes: [
      { label: '50 ml', price: 42 },
      { label: '100 ml refill', price: 64 },
    ],
    images: gallery(1),
    badge: 'Bestseller',
    rating: 4.9,
    reviews: 2088,
    skin: 'Dry, sensitive or compromised skin',
    texture: 'Cushioned cream',
    keyIngredients: [
      { name: 'Ceramide complex 3%', note: 'Replenishes the barrier' },
      { name: 'Squalane', note: 'Softens without heaviness' },
      { name: 'Oat beta-glucan', note: 'Soothes the look of redness' },
    ],
    howTo: 'Warm a pea-sized amount between fingertips and press into face and neck, morning and evening, as the last step.',
    inci: 'Aqua, Squalane, Glycerin, Caprylic/Capric Triglyceride, Cetearyl Alcohol, Ceramide NP, Ceramide AP, Ceramide EOP, Cholesterol, Phytosphingosine, Beta-Glucan, Sodium Lauroyl Lactylate, Carbomer, Xanthan Gum, Phenoxyethanol.',
    results: [
      { value: '+71%', text: 'skin hydration after a single application' },
      { value: '24h', text: 'of measured moisture' },
      { value: '97%', text: 'said skin felt calmer within a week' },
    ],
    featured: 2,
    addedAt: 2,
  },
  {
    slug: 'morning-cleansing-gel',
    name: 'Morning Cleansing Gel',
    category: 'cleanse',
    tagline: 'Low-foam gel with oat amino acids',
    description:
      'A clear gel that lifts sweat, sunscreen and the night before without stripping. Rinses clean, leaves nothing tight.',
    sizes: [
      { label: '150 ml', price: 28 },
      { label: '300 ml refill', price: 44 },
    ],
    images: gallery(2),
    rating: 4.7,
    reviews: 864,
    skin: 'All skin types',
    texture: 'Clear gel, low foam',
    keyIngredients: [
      { name: 'Oat amino acids', note: 'Cleanse gently, pH 5.5' },
      { name: 'Glycerin', note: 'Holds water in the skin' },
      { name: 'Allantoin', note: 'Calms after cleansing' },
    ],
    howTo: 'Massage a small amount onto damp skin for 30 seconds. Rinse with lukewarm water.',
    inci: 'Aqua, Sodium Cocoyl Oat Amino Acids, Coco-Glucoside, Glycerin, Allantoin, Sodium Chloride, Citric Acid, Sodium Benzoate, Potassium Sorbate.',
    featured: 3,
    addedAt: 1,
  },
  {
    slug: 'retinal-night-serum',
    name: 'Retinal 0.1% Night Serum',
    category: 'treat',
    tagline: 'Encapsulated retinal for texture and lines',
    description:
      'Retinaldehyde works one step faster than retinol. We encapsulate it for a slower, steadier release overnight, so you get the results without the weeks of flaking.',
    sizes: [{ label: '30 ml', price: 52 }],
    images: gallery(3),
    badge: 'New',
    rating: 4.6,
    reviews: 312,
    skin: 'Normal, combination and oily skin. Not for use during pregnancy.',
    texture: 'Silky lotion-serum',
    keyIngredients: [
      { name: 'Retinal 0.1%', note: 'Smooths texture and fine lines' },
      { name: 'Bisabolol', note: 'Offsets irritation' },
      { name: 'Squalane', note: 'Cushions the formula' },
    ],
    howTo: 'Evenings only. Start twice a week, building to nightly. Always wear SPF the following morning.',
    inci: 'Aqua, Squalane, Propanediol, Glycerin, Retinal, Bisabolol, Tocopherol, Hydroxyethyl Acrylate/Sodium Acryloyldimethyl Taurate Copolymer, Phenoxyethanol.',
    featured: 4,
    addedAt: 12,
  },
  {
    slug: 'vitamin-c-drops',
    name: 'Vitamin C 15% Drops',
    category: 'treat',
    tagline: 'Stable ascorbic acid for brightness',
    description:
      'Fifteen percent L-ascorbic acid with vitamin E and ferulic acid, in an airless amber bottle so the last drop works as well as the first.',
    sizes: [{ label: '20 ml', price: 46 }],
    images: gallery(4),
    rating: 4.6,
    reviews: 540,
    skin: 'Dull or uneven skin',
    texture: 'Light serum',
    keyIngredients: [
      { name: 'L-ascorbic acid 15%', note: 'Brightens, defends against pollution' },
      { name: 'Ferulic acid', note: 'Stabilises vitamin C' },
      { name: 'Vitamin E', note: 'Works alongside C' },
    ],
    howTo: 'Mornings, 3 drops onto clean dry skin before moisturiser and SPF. A slight tingle is normal.',
    inci: 'Aqua, Ascorbic Acid, Ethoxydiglycol, Propylene Glycol, Tocopherol, Ferulic Acid, Sodium Hyaluronate, Phenoxyethanol.',
    featured: 7,
    addedAt: 6,
  },
  {
    slug: 'daily-moisture-lotion',
    name: 'Daily Moisture Lotion',
    category: 'hydrate',
    tagline: 'Featherweight lotion, oil-free finish',
    description: 'For skin that wants hydration and nothing else. Sinks in under makeup and SPF in seconds.',
    sizes: [{ label: '50 ml', price: 36 }],
    images: gallery(5),
    rating: 4.7,
    reviews: 701,
    skin: 'Oily and combination skin',
    texture: 'Fluid lotion',
    keyIngredients: [
      { name: 'Hyaluronic acid, 3 weights', note: 'Hydrates at different depths' },
      { name: 'Betaine', note: 'Keeps water where it belongs' },
      { name: 'Green tea', note: 'Antioxidant' },
    ],
    howTo: 'Morning and evening, after serums.',
    inci: 'Aqua, Glycerin, Betaine, Squalane, Sodium Hyaluronate, Hydrolyzed Hyaluronic Acid, Camellia Sinensis Leaf Extract, Carbomer, Phenoxyethanol.',
    featured: 6,
    addedAt: 5,
  },
  {
    slug: 'mineral-spf-50',
    name: 'Mineral SPF 50 Fluid',
    category: 'protect',
    tagline: 'Sheer zinc, no white cast',
    description:
      'Non-nano zinc oxide in a fluid that disappears on every skin tone we tested it on. Wears like a primer.',
    sizes: [{ label: '50 ml', price: 32 }],
    images: gallery(6),
    badge: 'New',
    rating: 4.5,
    reviews: 428,
    skin: 'All skin types, including sensitive',
    texture: 'Sheer fluid',
    keyIngredients: [
      { name: 'Zinc oxide 20%', note: 'Broad-spectrum mineral filter' },
      { name: 'Niacinamide 2%', note: 'Evens tone while you wear it' },
      { name: 'Iron oxides', note: 'Neutralise cast, protect from visible light' },
    ],
    howTo: 'Last step of your morning routine. Two finger-lengths for face and neck. Reapply every two hours outdoors.',
    inci: 'Zinc Oxide, Aqua, Caprylic/Capric Triglyceride, Niacinamide, Polyglyceryl-4 Isostearate, Iron Oxides, Tocopherol, Phenoxyethanol.',
    featured: 5,
    addedAt: 11,
  },
  {
    slug: 'cream-cleansing-balm',
    name: 'Cream Cleansing Balm',
    category: 'cleanse',
    tagline: 'Melts makeup and SPF',
    description: 'A balm that turns to oil, then to milk. The first step of an evening double cleanse.',
    sizes: [{ label: '100 ml', price: 34 }],
    images: gallery(7),
    rating: 4.8,
    reviews: 655,
    skin: 'All skin types',
    texture: 'Balm to milk',
    keyIngredients: [
      { name: 'Sunflower seed oil', note: 'Dissolves makeup and sunscreen' },
      { name: 'Polyglyceryl-6 laurate', note: 'Rinses clean' },
      { name: 'Vitamin E', note: 'Protects the oils' },
    ],
    howTo: 'Massage onto dry skin, add water to emulsify, rinse.',
    inci: 'Helianthus Annuus Seed Oil, Polyglyceryl-6 Laurate, Caprylic/Capric Triglyceride, Cera Alba, Tocopherol.',
    featured: 8,
    addedAt: 4,
  },
  {
    slug: 'dry-body-oil',
    name: 'Dry Body Oil',
    category: 'body',
    tagline: 'Fast-absorbing, satin finish',
    description: 'Squalane and camellia oil in a fine mist. Dry to the touch in a minute, soft until evening.',
    sizes: [{ label: '100 ml', price: 40 }],
    images: gallery(8),
    rating: 4.8,
    reviews: 390,
    skin: 'All skin types',
    texture: 'Dry oil mist',
    keyIngredients: [
      { name: 'Squalane', note: 'Weightless softness' },
      { name: 'Camellia oil', note: 'Rich in oleic acid' },
      { name: 'Vitamin E', note: 'Antioxidant' },
    ],
    howTo: 'Mist onto damp skin after bathing and smooth in.',
    inci: 'Squalane, Caprylic/Capric Triglyceride, Camellia Japonica Seed Oil, Tocopherol.',
    featured: 9,
    addedAt: 7,
  },
  {
    slug: 'hand-cream',
    name: 'Hand Cream',
    category: 'body',
    tagline: 'Non-greasy, glycerin rich',
    description: 'The one you keep by the sink. Absorbs before you reach for your phone.',
    sizes: [{ label: '75 ml', price: 22 }],
    images: gallery(9),
    rating: 4.7,
    reviews: 512,
    skin: 'Hands and cuticles',
    texture: 'Light cream',
    keyIngredients: [
      { name: 'Glycerin 10%', note: 'Draws in moisture' },
      { name: 'Shea butter', note: 'Softens' },
      { name: 'Urea 5%', note: 'Smooths rough patches' },
    ],
    howTo: 'As often as you like.',
    inci: 'Aqua, Glycerin, Butyrospermum Parkii Butter, Urea, Cetearyl Alcohol, Squalane, Phenoxyethanol.',
    featured: 10,
    addedAt: 8,
  },
  {
    slug: 'lip-cuticle-balm',
    name: 'Lip & Cuticle Balm',
    category: 'body',
    tagline: 'One tin, two jobs',
    description: 'A dense balm for lips, cuticles and dry patches. Lives in a pocket, lasts for months.',
    sizes: [{ label: '15 ml', price: 16 }],
    images: gallery(10),
    badge: 'Limited',
    rating: 4.9,
    reviews: 978,
    skin: 'Lips, cuticles, dry patches',
    texture: 'Dense balm',
    keyIngredients: [
      { name: 'Lanolin-free wax blend', note: 'Seals in moisture' },
      { name: 'Shea butter', note: 'Softens' },
      { name: 'Vitamin E', note: 'Protects' },
    ],
    howTo: 'Apply whenever needed.',
    inci: 'Butyrospermum Parkii Butter, Ricinus Communis Seed Oil, Euphorbia Cerifera Wax, Tocopherol.',
    featured: 11,
    addedAt: 9,
  },
  {
    slug: 'daily-ritual-set',
    name: 'The Daily Ritual Set',
    category: 'sets',
    tagline: 'Cleanse, treat, hydrate, full sizes',
    description:
      'Morning Cleansing Gel, Niacinamide 10% Serum and Barrier Cream in full sizes, in a recycled paper box. Everything you need for the first three months.',
    sizes: [{ label: 'Set of 3', price: 96 }],
    images: gallery(11),
    rating: 4.9,
    reviews: 246,
    skin: 'All skin types',
    texture: 'Gel, serum, cream',
    keyIngredients: [
      { name: 'Oat amino acids', note: 'Cleanse' },
      { name: 'Niacinamide 10%', note: 'Treat' },
      { name: 'Ceramides', note: 'Hydrate' },
    ],
    howTo: 'Cleanse, then serum, then cream. Morning and evening.',
    inci: 'See individual products.',
    featured: 12,
    addedAt: 10,
  },
]

export const getProduct = (slug: string) => products.find((p) => p.slug === slug)

export const priceFrom = (p: Product) => Math.min(...p.sizes.map((s) => s.price))

export const formatPrice = (n: number) =>
  new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: 'EUR',
    minimumFractionDigits: Number.isInteger(n) ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(n)

export const FREE_SHIPPING = 60

export const ritual = [
  {
    step: '01',
    title: 'Cleanse',
    text: 'Thirty seconds, lukewarm water, no tightness after. If your skin squeaks, the cleanser was too strong.',
    slug: 'morning-cleansing-gel',
  },
  {
    step: '02',
    title: 'Treat',
    text: 'One active at a time, at a dose that works. Give it four weeks before you judge it.',
    slug: 'niacinamide-10-serum',
  },
  {
    step: '03',
    title: 'Hydrate',
    text: 'Seal it in. Ceramides rebuild what cleansing and actives take away.',
    slug: 'barrier-cream',
  },
]

export const reviews = [
  {
    quote: 'The first routine I haven’t felt the need to edit. Three bottles, and my skin finally stopped arguing.',
    name: 'Mira K.',
    detail: 'Combination skin · Verified buyer',
  },
  {
    quote: 'No fragrance, no fuss, no forty-step routine. Just the barrier cream, every night, for a year now.',
    name: 'Jonas L.',
    detail: 'Dry, sensitive skin · Verified buyer',
  },
  {
    quote: 'Pores are visibly smaller after a month. I bought the refill before I’d finished the first bottle.',
    name: 'Ana R.',
    detail: 'Oily skin · Verified buyer',
  },
]
