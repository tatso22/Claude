import { Product } from "./types";

export const products: Product[] = [
  {
    id: "1",
    slug: "ac-milan-home-1993-94",
    club: "AC Milan",
    country: "Italy",
    season: "1993/94",
    brand: "Lotto",
    type: "Home",
    size: "L",
    condition: "Excellent",
    price: 185,
    currency: "EUR",
    colors: { primary: "#c8102e", secondary: "#0a0a0a", accent: "#ffffff" },
    description:
      "Iconic red-and-black stripes from the Invincibles season, when Milan went unbeaten to win Serie A. Classic crew neck, embroidered crest.",
    details: ["Lotto manufacturer tag intact", "Embroidered club crest", "No sponsor rip or damage", "Original buttons"],
    stock: 1,
    featured: true,
  },
  {
    id: "2",
    slug: "brazil-home-1994",
    club: "Brazil",
    country: "Brazil",
    season: "1994",
    brand: "Umbro",
    type: "Home",
    size: "M",
    condition: "Very Good",
    price: 220,
    currency: "EUR",
    colors: { primary: "#f4d03f", secondary: "#009c3b", accent: "#012169" },
    description:
      "The famous canary yellow from the USA '94 World Cup winning squad. A holy grail piece for any vintage collector.",
    details: ["CBF crest embroidered", "Minor bobbling on cuffs", "Tagged size fits true to size"],
    stock: 1,
    featured: true,
  },
  {
    id: "3",
    slug: "arsenal-away-1991-93",
    club: "Arsenal",
    country: "England",
    season: "1991/93",
    brand: "adidas",
    type: "Away",
    size: "L",
    condition: "Good",
    price: 120,
    currency: "EUR",
    colors: { primary: "#f2d024", secondary: "#0a0a0a", accent: "#132257" },
    description:
      "The bold 'bruised banana' away shirt worn during the 1991 title-winning season. Bold geometric adidas trefoil pattern.",
    details: ["adidas Originals reissue trim", "Light fading consistent with age", "Crest stitching secure"],
    stock: 2,
  },
  {
    id: "4",
    slug: "juventus-home-1996-97",
    club: "Juventus",
    country: "Italy",
    season: "1996/97",
    brand: "Kappa",
    type: "Home",
    size: "XL",
    condition: "Mint",
    price: 210,
    currency: "EUR",
    colors: { primary: "#ffffff", secondary: "#0a0a0a", accent: "#c8102e" },
    description:
      "Champions League winning season shirt with the iconic Kappa Kombat fit and Sony sponsor across the chest.",
    details: ["Deadstock, never worn", "Original hang tags attached", "Kappa Kombat cut"],
    stock: 1,
    featured: true,
  },
  {
    id: "5",
    slug: "manchester-united-home-1998-99",
    club: "Manchester United",
    country: "England",
    season: "1998/99",
    brand: "Umbro",
    type: "Home",
    size: "M",
    condition: "Very Good",
    price: 160,
    currency: "EUR",
    colors: { primary: "#c8102e", secondary: "#000000", accent: "#ffe500" },
    description:
      "Treble-winning season jersey, Sharp sponsor on the chest. A centrepiece for any Premier League collection.",
    details: ["Umbro diamond woven into collar", "Sponsor print fully intact", "Small mark on left sleeve"],
    stock: 1,
  },
  {
    id: "6",
    slug: "argentina-home-1986",
    club: "Argentina",
    country: "Argentina",
    season: "1986",
    brand: "Le Coq Sportif",
    type: "Home",
    size: "S",
    condition: "Fair",
    price: 260,
    currency: "EUR",
    colors: { primary: "#75aadb", secondary: "#ffffff", accent: "#000000" },
    description:
      "Replica of the shirt worn during the 1986 World Cup triumph in Mexico. Genuinely rare in any condition.",
    details: ["Some fading and thinning of fabric", "Collector's piece - graded for age", "AFA crest present"],
    stock: 1,
  },
  {
    id: "7",
    slug: "newcastle-united-home-1995-96",
    club: "Newcastle United",
    country: "England",
    season: "1995/96",
    brand: "adidas",
    type: "Home",
    size: "L",
    condition: "Excellent",
    price: 130,
    currency: "EUR",
    colors: { primary: "#000000", secondary: "#ffffff", accent: "#241f60" },
    description:
      "Black and white stripes from the 'Entertainers' era under Kevin Keegan, Newcastle Brown Ale sponsor.",
    details: ["Sponsor print crisp with no cracking", "adidas trefoil embroidered", "Great vintage stretch left"],
    stock: 1,
  },
  {
    id: "8",
    slug: "germany-away-1990",
    club: "West Germany",
    country: "Germany",
    season: "1990",
    brand: "adidas",
    type: "Away",
    size: "M",
    condition: "Good",
    price: 175,
    currency: "EUR",
    colors: { primary: "#00a651", secondary: "#000000", accent: "#ffffff" },
    description:
      "Green away shirt from the 1990 World Cup winning campaign in Italy. Understated adidas trefoil design.",
    details: ["DFB crest embroidered", "Light pilling throughout", "Ribbed collar intact"],
    stock: 1,
  },
  {
    id: "9",
    slug: "fc-barcelona-home-1992",
    club: "FC Barcelona",
    country: "Spain",
    season: "1991/92",
    brand: "Meyba",
    type: "Home",
    size: "L",
    condition: "Very Good",
    price: 195,
    currency: "EUR",
    colors: { primary: "#a50044", secondary: "#004d98", accent: "#edbb00" },
    description:
      "Meyba-made shirt from the Dream Team's European Cup winning season at Wembley in 1992.",
    details: ["Meyba script logo on chest", "Club crest woven", "Minor colour softening"],
    stock: 1,
    featured: true,
  },
  {
    id: "10",
    slug: "liverpool-home-1989-91",
    club: "Liverpool",
    country: "England",
    season: "1989/91",
    brand: "adidas",
    type: "Home",
    size: "M",
    condition: "Good",
    price: 145,
    currency: "EUR",
    colors: { primary: "#c8102e", secondary: "#ffffff", accent: "#00b2a9" },
    description:
      "Candy sponsor era shirt with adidas three stripes down the sleeves. A terrace favourite.",
    details: ["Candy sponsor intact", "Some sun fading to shoulders", "Original crest"],
    stock: 1,
  },
  {
    id: "11",
    slug: "france-home-1998",
    club: "France",
    country: "France",
    season: "1998",
    brand: "adidas",
    type: "Home",
    size: "L",
    condition: "Excellent",
    price: 165,
    currency: "EUR",
    colors: { primary: "#001e50", secondary: "#ffffff", accent: "#c8102e" },
    description:
      "World Cup winning home shirt from the 1998 tournament hosted and won by France on home soil.",
    details: ["FFF crest embroidered", "adidas Equipment trefoil", "Excellent overall shape retention"],
    stock: 2,
  },
  {
    id: "12",
    slug: "juventus-goalkeeper-1995-96",
    club: "Juventus",
    country: "Italy",
    season: "1995/96",
    brand: "Kappa",
    type: "Goalkeeper",
    size: "L",
    condition: "Very Good",
    price: 150,
    currency: "EUR",
    colors: { primary: "#f5a623", secondary: "#0a0a0a", accent: "#ffffff" },
    description:
      "Rare goalkeeper jersey from Juventus's Champions League run, as worn by the club's number one.",
    details: ["Padded elbow inserts", "Kappa logo tonal print", "Great condition for a keeper shirt"],
    stock: 1,
  },
  {
    id: "13",
    slug: "netherlands-home-1988",
    club: "Netherlands",
    country: "Netherlands",
    season: "1988",
    brand: "adidas",
    type: "Home",
    size: "M",
    condition: "Fair",
    price: 230,
    currency: "EUR",
    colors: { primary: "#f36c21", secondary: "#154284", accent: "#ffffff" },
    description:
      "Euro '88 winning shirt worn by the Van Basten generation. A true collector's grail in any condition.",
    details: ["Some honest wear and thinning", "KNVB crest present", "Graded and priced for condition"],
    stock: 1,
  },
  {
    id: "14",
    slug: "as-roma-home-2000-01",
    club: "AS Roma",
    country: "Italy",
    season: "2000/01",
    brand: "Diadora",
    type: "Home",
    size: "XL",
    condition: "Mint",
    price: 140,
    currency: "EUR",
    colors: { primary: "#8b0000", secondary: "#f5a623", accent: "#ffffff" },
    description:
      "Scudetto-winning season shirt from Roma's historic 2000/01 title, Ina Assitalia sponsor.",
    details: ["Deadstock condition", "Original swing tags", "Diadora logo embroidered"],
    stock: 1,
  },
  {
    id: "15",
    slug: "manchester-city-away-1999-01",
    club: "Manchester City",
    country: "England",
    season: "1999/01",
    brand: "Le Coq Sportif",
    type: "Away",
    size: "S",
    condition: "Good",
    price: 95,
    currency: "EUR",
    colors: { primary: "#6cace4", secondary: "#ffd200", accent: "#0a0a0a" },
    description:
      "Playful late-90s away kit from City's lower-league years, now a cult favourite among collectors.",
    details: ["Cockerel crest embroidered", "Light bobbling", "Great colour retention"],
    stock: 1,
  },
  {
    id: "16",
    slug: "portugal-home-1996",
    club: "Portugal",
    country: "Portugal",
    season: "1996",
    brand: "adidas",
    type: "Home",
    size: "M",
    condition: "Excellent",
    price: 155,
    currency: "EUR",
    colors: { primary: "#c8102e", secondary: "#00693e", accent: "#ffe500" },
    description:
      "Euro '96 shirt from the 'Golden Generation' era of Portuguese football, sharp and understated adidas design.",
    details: ["FPF crest embroidered", "adidas Equipment trefoil", "Crisp collar shape"],
    stock: 1,
  },
];

export function getAllProducts(): Product[] {
  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getClubs(): string[] {
  return Array.from(new Set(products.map((p) => p.club))).sort();
}

export function getEras(): string[] {
  return Array.from(new Set(products.map((p) => p.season))).sort();
}

export function getSizes(): string[] {
  return Array.from(new Set(products.map((p) => p.size)));
}

export function getTypes(): string[] {
  return Array.from(new Set(products.map((p) => p.type)));
}
