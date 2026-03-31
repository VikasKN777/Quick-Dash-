import React from 'react';
import { Product, CartItem } from '../types';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProductCardProps {
  product: Product;
  cartItem?: CartItem;
  onAdd: (product: Product) => void;
  onRemove: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, cartItem, onAdd, onRemove }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-3 border border-gray-100 shadow-sm flex flex-col relative"
    >
      {product.discount && (
        <div className="absolute top-0 left-0 bg-brand text-white text-[10px] font-bold px-2 py-1 rounded-tl-2xl rounded-br-lg z-10">
          {product.discount}
        </div>
      )}
      
      <div className="aspect-square mb-3 overflow-hidden rounded-xl bg-gray-50">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="text-sm font-medium text-gray-800 line-clamp-2 leading-tight mb-1 h-9">
          {product.name}
        </h3>
        <span className="text-xs text-gray-500 mb-2">{product.unit}</span>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex flex-col">
            <span className="text-sm font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-[10px] text-gray-400 line-through">₹{product.originalPrice}</span>
            )}
          </div>
          
          <div className="relative h-9 w-20">
            <AnimatePresence mode="wait">
              {!cartItem ? (
                <motion.button
                  key="add-btn"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  onClick={() => onAdd(product)}
                  className="absolute inset-0 bg-white border border-brand text-brand font-bold text-xs rounded-lg flex items-center justify-center hover:bg-brand-light transition-colors"
                >
                  ADD
                </motion.button>
              ) : (
                <motion.div
                  key="qty-ctrl"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  className="absolute inset-0 bg-brand text-white rounded-lg flex items-center justify-between px-2"
                >
                  <button onClick={() => onRemove(product.id)} className="p-1">
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-bold">{cartItem.quantity}</span>
                  <button onClick={() => onAdd(product)} className="p-1">
                    <Plus className="w-3 h-3" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
