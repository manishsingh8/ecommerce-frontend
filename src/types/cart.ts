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

export interface CartItem {
  product: Product;
  quantity: number;
  selected: boolean;
}

export interface Cart {
  id: string;
  items: CartItem[];
}

export interface CartResponse {
  cart: Cart;
}

export interface CartMutationResponse {
  addToCart: Cart;
}

export interface UpdateCartResponse {
  updateCartQuantity: Cart;
}

export interface RemoveCartResponse {
  removeFromCart: Cart;
}

export interface ToggleCartResponse {
  toggleCartItem: Cart;
}

export interface ClearCartResponse {
  clearCart: Cart;
}