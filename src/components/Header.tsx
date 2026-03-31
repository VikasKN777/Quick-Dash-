import React from 'react';
import { Search, MapPin, ChevronDown, User } from 'lucide-react';

interface HeaderProps {
  location: string;
}

export const Header: React.FC<HeaderProps> = ({ location }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 pt-4 pb-3 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="bg-brand p-1.5 rounded-lg">
            <MapPin className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-1">
              <span className="font-display font-bold text-sm tracking-tight uppercase">Delivery in 10 mins</span>
              <ChevronDown className="w-4 h-4 text-brand" />
            </div>
            <span className="text-xs text-gray-500 truncate max-w-[200px]">{location}</span>
          </div>
        </div>
        <button className="p-2 rounded-full hover:bg-gray-100 transition-colors">
          <User className="w-6 h-6 text-gray-700" />
        </button>
      </div>
      
      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
          <Search className="w-5 h-5 text-gray-400" />
        </div>
        <input
          type="text"
          placeholder="Search for 'milk', 'bread' or 'chips'"
          className="w-full bg-gray-100 border-none rounded-xl py-3 pl-10 pr-4 text-sm focus:ring-2 focus:ring-brand/20 transition-all outline-none"
        />
      </div>
    </header>
  );
};
