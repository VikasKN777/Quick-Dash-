import React from 'react';
import { CATEGORIES } from '../data/mockData';
import { motion } from 'motion/react';

interface CategoryListProps {
  selectedId: string | null;
  onSelect: (id: string | null) => void;
}

export const CategoryList: React.FC<CategoryListProps> = ({ selectedId, onSelect }) => {
  return (
    <div className="flex overflow-x-auto no-scrollbar gap-4 px-4 py-6 bg-white">
      <button
        onClick={() => onSelect(null)}
        className={`flex flex-col items-center gap-2 min-w-[70px] transition-all ${
          selectedId === null ? 'scale-105' : 'opacity-70'
        }`}
      >
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border ${
          selectedId === null ? 'bg-brand-light border-brand' : 'bg-gray-50 border-gray-100'
        }`}>
          🏠
        </div>
        <span className={`text-[10px] font-semibold uppercase tracking-wider ${
          selectedId === null ? 'text-brand' : 'text-gray-500'
        }`}>All</span>
      </button>
      
      {CATEGORIES.map((cat) => (
        <button
          key={cat.id}
          onClick={() => onSelect(cat.id)}
          className={`flex flex-col items-center gap-2 min-w-[70px] transition-all ${
            selectedId === cat.id ? 'scale-105' : 'opacity-70'
          }`}
        >
          <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-sm border ${
            selectedId === cat.id ? 'bg-brand-light border-brand' : 'bg-gray-50 border-gray-100'
          }`}>
            {cat.icon}
          </div>
          <span className={`text-[10px] font-semibold uppercase tracking-wider text-center leading-tight ${
            selectedId === cat.id ? 'text-brand' : 'text-gray-500'
          }`}>{cat.name}</span>
        </button>
      ))}
    </div>
  );
};
