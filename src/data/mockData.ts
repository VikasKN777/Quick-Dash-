import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: '1', name: 'Fruits & Vegetables', icon: '🍎' },
  { id: '2', name: 'Dairy, Bread & Eggs', icon: '🥛' },
  { id: '3', name: 'Snacks & Drinks', icon: '🥤' },
  { id: '4', name: 'Meat & Seafood', icon: '🥩' },
  { id: '5', name: 'Breakfast & Instant Food', icon: '🥣' },
  { id: '6', name: 'Bakery & Biscuits', icon: '🥐' },
  { id: '7', name: 'Sweet Tooth', icon: '🍦' },
  { id: '8', name: 'Atta, Rice & Dal', icon: '🌾' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Fresh Banana',
    price: 45,
    originalPrice: 60,
    unit: '6 units',
    image: 'https://picsum.photos/seed/banana/400/400',
    categoryId: '1',
    discount: '25% OFF'
  },
  {
    id: 'p2',
    name: 'Amul Taaza Milk',
    price: 27,
    unit: '500 ml',
    image: 'https://picsum.photos/seed/milk/400/400',
    categoryId: '2'
  },
  {
    id: 'p3',
    name: 'Lay\'s Classic Salted',
    price: 20,
    unit: '50 g',
    image: 'https://picsum.photos/seed/chips/400/400',
    categoryId: '3'
  },
  {
    id: 'p4',
    name: 'Farm Fresh Eggs',
    price: 84,
    originalPrice: 95,
    unit: '6 units',
    image: 'https://picsum.photos/seed/eggs/400/400',
    categoryId: '2',
    discount: '11% OFF'
  },
  {
    id: 'p5',
    name: 'Red Onion',
    price: 32,
    unit: '1 kg',
    image: 'https://picsum.photos/seed/onion/400/400',
    categoryId: '1'
  },
  {
    id: 'p6',
    name: 'Coca-Cola Zero Sugar',
    price: 40,
    unit: '300 ml',
    image: 'https://picsum.photos/seed/coke/400/400',
    categoryId: '3'
  },
  {
    id: 'p7',
    name: 'Chicken Breast',
    price: 240,
    originalPrice: 280,
    unit: '500 g',
    image: 'https://picsum.photos/seed/chicken/400/400',
    categoryId: '4',
    discount: '14% OFF'
  },
  {
    id: 'p8',
    name: 'Maggi Instant Noodles',
    price: 14,
    unit: '70 g',
    image: 'https://picsum.photos/seed/maggi/400/400',
    categoryId: '5'
  }
];
