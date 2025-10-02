
export interface Dessert {
  id: number;
  name: string;
  tagline: string;
  description: string;
  price: number;
  oldPrice?: number;
  imageUrl: string;
  ingredients: string[];
}
