export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  price: number;
  category: string;
  stock: number;
  rating: number;
}

export interface ProductsResponse {
  products: {
    products: Product[];
    totalProducts: number;
    totalPages: number;
    currentPage: number;
  };
}