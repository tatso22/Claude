export type ShirtCondition = "Mint" | "Excellent" | "Very Good" | "Good" | "Fair";

export type ShirtType = "Home" | "Away" | "Third" | "Goalkeeper" | "Special Edition";

export type ShirtSize = "XS" | "S" | "M" | "L" | "XL" | "XXL";

export interface Product {
  id: string;
  slug: string;
  club: string;
  country: string;
  season: string;
  brand: string;
  type: ShirtType;
  size: ShirtSize;
  condition: ShirtCondition;
  price: number;
  currency: "EUR";
  colors: {
    primary: string;
    secondary: string;
    accent: string;
  };
  description: string;
  details: string[];
  stock: number;
  featured?: boolean;
}
