import React from 'react';
import { ShoppingBag, ChevronRight, X, Trash2 } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartProps {
  items: CartItem[];
  isOpen: boolean;
  onToggle: () => void;
  onAdd: (item: CartItem) => void;
  onRemove: (id: string) => void;
  onCheckout: () => void;
}

export const Cart: React.FC<CartProps> = ({ items, isOpen, onToggle, onAdd, onRemove, onCheckout }) => {
  const totalItems = items.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (totalItems === 0 && !isOpen) return null;

  return (
    <>
      {/* Floating Bar */}
      <AnimatePresence>
        {!isOpen && totalItems > 0 && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-6 left-4 right-4 z-40"
          >
            <button
              onClick={onToggle}
              className="w-full bg-brand text-white p-4 rounded-2xl flex items-center justify-between shadow-xl shadow-brand/30"
            >
              <div className="flex items-center gap-3">
                <div className="bg-white/20 p-2 rounded-lg">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div className="flex flex-col items-start">
                  <span className="text-xs font-medium opacity-80">{totalItems} items</span>
                  <span className="text-sm font-bold">₹{totalPrice}</span>
                </div>
              </div>
              <div className="flex items-center gap-1 font-bold text-sm">
                View Cart <ChevronRight className="w-4 h-4" />
              </div>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Drawer Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onToggle}
              className="fixed inset-0 bg-black/50 z-50 backdrop-blur-sm"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed bottom-0 left-0 right-0 bg-white z-50 rounded-t-[32px] max-h-[90vh] flex flex-col"
            >
              <div className="p-6 flex items-center justify-between border-b border-gray-100">
                <h2 className="text-xl font-display font-bold">My Cart</h2>
                <button onClick={onToggle} className="p-2 bg-gray-100 rounded-full">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="flex-grow overflow-y-auto p-6 space-y-6">
                {items.length === 0 ? (
                  <div className="flex flex-col items-center justify-center py-12 text-center">
                    <div className="w-24 h-24 bg-gray-50 rounded-full flex items-center justify-center mb-4">
                      <ShoppingBag className="w-10 h-10 text-gray-300" />
                    </div>
                    <p className="text-gray-500 font-medium">Your cart is empty</p>
                    <button 
                      onClick={onToggle}
                      className="mt-4 text-brand font-bold text-sm"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  items.map((item) => (
                    <div key={item.id} className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-xl bg-gray-50 overflow-hidden border border-gray-100">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-sm font-semibold text-gray-800">{item.name}</h3>
                        <p className="text-xs text-gray-500">{item.unit}</p>
                        <p className="text-sm font-bold mt-1">₹{item.price * item.quantity}</p>
                      </div>
                      <div className="flex items-center gap-3 bg-brand-light rounded-lg p-1">
                        <button onClick={() => onRemove(item.id)} className="p-1 text-brand">
                          <Trash2 className="w-4 h-4" />
                        </button>
                        <span className="text-sm font-bold text-brand">{item.quantity}</span>
                        <button onClick={() => onAdd(item)} className="p-1 text-brand">
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {items.length > 0 && (
                <div className="p-6 bg-gray-50 border-t border-gray-100 space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Item Total</span>
                      <span>₹{totalPrice}</span>
                    </div>
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>Delivery Fee</span>
                      <span className="text-green-600 font-medium">FREE</span>
                    </div>
                    <div className="flex justify-between text-base font-bold text-gray-900 pt-2 border-t border-gray-200">
                      <span>Grand Total</span>
                      <span>₹{totalPrice}</span>
                    </div>
                  </div>
                  
                  <button
                    onClick={onCheckout}
                    className="w-full bg-brand text-white py-4 rounded-2xl font-bold text-lg shadow-lg shadow-brand/20 active:scale-[0.98] transition-transform"
                  >
                    Place Order
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
