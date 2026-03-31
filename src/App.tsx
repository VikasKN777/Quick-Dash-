/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { Header } from './components/Header';
import { CategoryList } from './components/CategoryList';
import { ProductCard } from './components/ProductCard';
import { Cart } from './components/Cart';
import { OrderTracking } from './components/OrderTracking';
import { PRODUCTS } from './data/mockData';
import { Product, CartItem } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTracking, setIsTracking] = useState(false);
  const [location] = useState("123, Sunshine Apartments, Sector 45, Gurgaon");

  const filteredProducts = useMemo(() => {
    if (!selectedCategoryId) return PRODUCTS;
    return PRODUCTS.filter(p => p.categoryId === selectedCategoryId);
  }, [selectedCategoryId]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === productId);
      if (existing?.quantity === 1) {
        return prev.filter(item => item.id !== productId);
      }
      return prev.map(item => 
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      );
    });
  };

  const handleCheckout = () => {
    setIsCartOpen(false);
    setIsTracking(true);
    setCart([]); // Clear cart after order
  };

  return (
    <div className="min-h-screen pb-24 max-w-md mx-auto bg-white shadow-2xl relative">
      <Header location={location} />
      
      <main>
        <CategoryList 
          selectedId={selectedCategoryId} 
          onSelect={setSelectedCategoryId} 
        />
        
        <div className="px-4 py-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-display font-bold text-gray-900">
              {selectedCategoryId ? "Category Items" : "Recommended for You"}
            </h2>
            <span className="text-xs font-bold text-brand uppercase tracking-wider">See All</span>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  cartItem={cart.find(item => item.id === product.id)}
                  onAdd={addToCart}
                  onRemove={removeFromCart}
                />
              ))}
            </AnimatePresence>
          </div>
        </div>

        {/* Promotional Banner */}
        <div className="px-4 py-8">
          <div className="bg-brand rounded-[24px] p-6 text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-2xl font-display font-black mb-1">GET 50% OFF</h3>
              <p className="text-sm opacity-90 mb-4">On your first 3 orders</p>
              <button className="bg-white text-brand px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider">
                Use Code: WELCOME50
              </button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute -left-4 -top-4 w-24 h-24 bg-white/10 rounded-full blur-xl" />
          </div>
        </div>
      </main>

      <Cart 
        items={cart}
        isOpen={isCartOpen}
        onToggle={() => setIsCartOpen(!isCartOpen)}
        onAdd={addToCart}
        onRemove={removeFromCart}
        onCheckout={handleCheckout}
      />

      <AnimatePresence>
        {isTracking && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <OrderTracking onClose={() => setIsTracking(false)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
