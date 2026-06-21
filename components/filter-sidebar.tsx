'use client';

import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface FilterSidebarProps {
  brands: string[];
  categories: string[];
  selectedBrands: string[];
  selectedCategories: string[];
  onBrandChange: (brands: string[]) => void;
  onCategoryChange: (categories: string[]) => void;
  onReset: () => void;
}

export default function FilterSidebar({
  brands,
  categories,
  selectedBrands,
  selectedCategories,
  onBrandChange,
  onCategoryChange,
  onReset,
}: FilterSidebarProps) {
  const [expandedSections, setExpandedSections] = useState({
    brands: true,
    categories: true,
  });

  const toggleSection = (section: 'brands' | 'categories') => {
    setExpandedSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  const handleBrandToggle = (brand: string) => {
    const updated = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    onBrandChange(updated);
  };

  const handleCategoryToggle = (category: string) => {
    const updated = selectedCategories.includes(category)
      ? selectedCategories.filter((c) => c !== category)
      : [...selectedCategories, category];
    onCategoryChange(updated);
  };

  const hasActiveFilters = selectedBrands.length > 0 || selectedCategories.length > 0;

  return (
    <div className="w-full lg:w-64 flex-shrink-0">
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-tertiary">Filters</h2>
          {hasActiveFilters && (
            <button
              onClick={onReset}
              className="text-xs font-semibold text-primary hover:text-secondary transition"
            >
              Reset
            </button>
          )}
        </div>

        {/* Brands Filter */}
        <div className="mb-6">
          <button
            onClick={() => toggleSection('brands')}
            className="w-full flex items-center justify-between py-3 border-b border-gray-200 text-left"
          >
            <span className="font-semibold text-tertiary">Brands</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${
                expandedSections.brands ? '' : '-rotate-90'
              }`}
            />
          </button>
          {expandedSections.brands && (
            <div className="py-3 space-y-2">
              {brands.map((brand) => (
                <label key={brand} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => handleBrandToggle(brand)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{brand}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Categories Filter */}
        <div>
          <button
            onClick={() => toggleSection('categories')}
            className="w-full flex items-center justify-between py-3 border-b border-gray-200 text-left"
          >
            <span className="font-semibold text-tertiary">Categories</span>
            <ChevronDown
              className={`w-4 h-4 text-gray-400 transition-transform ${
                expandedSections.categories ? '' : '-rotate-90'
              }`}
            />
          </button>
          {expandedSections.categories && (
            <div className="py-3 space-y-2">
              {categories.map((category) => (
                <label key={category} className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedCategories.includes(category)}
                    onChange={() => handleCategoryToggle(category)}
                    className="w-4 h-4 rounded border-gray-300 text-primary focus:ring-primary cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">{category}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
