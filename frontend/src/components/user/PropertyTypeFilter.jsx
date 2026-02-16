import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { categoryService } from '../../services/categoryService';

const PropertyTypeFilter = ({ selectedType, onSelectType }) => {
  const STATIC_TYPES = [];

  const [allTypes, setAllTypes] = useState(STATIC_TYPES);

  useEffect(() => {
    const fetchDynamicCategories = async () => {
      try {
        const categories = await categoryService.getActiveCategories();

        const dynamicTypes = categories
          .map(cat => ({
            id: cat._id,
            label: cat.displayName,
            icon: LucideIcons[cat.icon] || LucideIcons.HelpCircle,
            isDynamic: true
          }));

        setAllTypes([...STATIC_TYPES, ...dynamicTypes]);
      } catch (error) {
        console.error("Error loading categories:", error);
        setAllTypes(STATIC_TYPES);
      }
    };

    fetchDynamicCategories();
  }, []);

  return (
    <motion.div
      className="relative w-full border-b border-white/10 bg-transparent"
    >
      <div className="flex gap-3 overflow-x-auto px-5 py-4 no-scrollbar relative max-w-7xl mx-auto items-center">
        {allTypes.map((type) => {
          const Icon = type.icon;
          const isSelected = selectedType === type.id;

          return (
            <button
              key={type.id}
              onClick={() => onSelectType(type.id, type.label)}
              className="relative flex flex-col items-center gap-1.5 min-w-[68px] group outline-none z-10"
            >
              {/* Highlight Pill Animation */}
              {isSelected && (
                <motion.div
                  layoutId="activeTabPill"
                  className="absolute -inset-x-2 -inset-y-2 bg-gradient-to-br from-white to-amber-50 backdrop-blur-sm rounded-2xl shadow-lg shadow-amber-500/15 border border-amber-200/40 z-[-1]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}

              <div className={`
                w-11 h-11 rounded-xl flex items-center justify-center
                transition-all duration-300 group-active:scale-90
                ${isSelected
                  ? 'text-amber-600'
                  : 'text-white/70 group-hover:text-white'
                }
              `}>
                <Icon size={22} strokeWidth={isSelected ? 2.5 : 1.8} />
              </div>

              <span className={`
                text-[10px] font-bold tracking-tight transition-colors whitespace-nowrap
                ${isSelected ? 'text-amber-700' : 'text-white/80 group-hover:text-white'}
              `}>
                {type.label}
              </span>
            </button>
          );
        })}
      </div>
    </motion.div>
  );
};

export default PropertyTypeFilter;
