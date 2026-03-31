export interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  unit: string;
  image: string;
  categoryId: string;
  discount?: string;
}

export interface Category {
  id: string;
  name: string;
  icon: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export type OrderStatus = 'placed' | 'packing' | 'out-for-delivery' | 'arrived';
