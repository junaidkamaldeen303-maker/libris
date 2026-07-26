import React from 'react';
import { FiBook, FiCompass, FiHeart, FiSearch, FiSun } from 'react-icons/fi';

const categories = [
  { id: 'all', label: 'All', icon: FiBook },
  { id: 'fantasy', label: 'Fantasy', icon: FiCompass },
  { id: 'drama', label: 'Drama', icon: FiHeart },
  { id: 'detective', label: 'Detective', icon: FiSearch },
  { id: 'education', label: 'Education', icon: FiSun },
];

const CategoryFilter = ({ activeCategory, onCategoryChange }) => {
  return (
    <div className="flex gap-2 pb-6 overflow-x-auto scrollbar-hide border-b border-warm-border">
      {categories.map((cat) => {
        const Icon = cat.icon;
        const isActive = activeCategory === cat.id;
        
        return (
          <button
            key={cat.id}
            onClick={() => onCategoryChange(cat.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full transition-all duration-200 whitespace-nowrap ${
              isActive
                ? 'bg-[#E8DDD0] text-primary shadow-sm'
                : 'text-text-secondary hover:bg-[#EDE3D4] hover:text-text-primary'
            }`}
          >
            <Icon className="text-base" />
            <span className="text-sm font-medium">{cat.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default CategoryFilter;