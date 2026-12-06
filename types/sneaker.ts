export interface Size {
  size: string;
  quantity: number;
}
export interface SneackerQueryParams {
  page?: number;
  perPage?: number;
  category?: string;
  brand?: string;
  model?: string;
  search?: string;
  minPrice?: number;
  maxPrice?: number;
  size?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}
export interface Sneaker {
  id: string;
  groupId: string;
  title: string;
  name: string;
  category: string;
  brand?: string;
  price: number;
  image: string;
  images?: string[];
  description: string;
  characteristics?: { name: string; value: string }[];
  sizes: Size[];
  sizeChart?: { size: string; cm: number }[];
  barcode: string;
  updatedAt?: string;
}
export interface FilterOption { value: string; count: number; }
export interface CatalogFiltersData {
  categoryBrand: string;
  brand: string;
  brands: FilterOption[];
  models: FilterOption[];
  sizes: FilterOption[];
}
export interface SneackerHttpResponse {
  filters?: CatalogFiltersData;
  page: number;
  perPage: number;
  totalItems: number;
  totalPages: number;
  products: Sneaker[];
}
export type CartItem = {
  sneaker: Sneaker;
  size: string;
  quantity: number;
};
export type Category = string;
export type CategoriesResponse = Category[];
