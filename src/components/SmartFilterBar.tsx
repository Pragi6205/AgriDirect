import React, { useState } from 'react';
import { 
  Filter, 
  MapPin, 
  DollarSign, 
  CheckCircle, 
  Clock, 
  Leaf, 
  RotateCcw, 
  ChevronDown,
  X,
  SlidersHorizontal
} from 'lucide-react';
import { CategoryType, RegionType, FilterState } from '../types';

interface SmartFilterBarProps {
  filterState: FilterState;
  onFilterChange: (updated: Partial<FilterState>) => void;
  onResetFilters: () => void;
  totalProductsCount: number;
}

const CATEGORIES: CategoryType[] = [
  'ALL',
  'VEGETABLES',
  'FRUITS',
  'GRAINS',
  'SPICES',
  'PULSES',
  'ORGANIC',
  'FARM INPUTS'
];

const REGIONS: RegionType[] = [
  'ALL',
  'ERODE',
  'COIMBATORE',
  'SALEM',
  'THANJAVUR',
  'MADURAI',
  'NILGIRIS',
  'THENI'
];

export const SmartFilterBar: React.FC<SmartFilterBarProps> = ({
  filterState,
  onFilterChange,
  onResetFilters,
  totalProductsCount
}) => {
  const [activePopover, setActivePopover] = useState<string | null>(null);

  const togglePopover = (popoverName: string) => {
    setActivePopover(activePopover === popoverName ? null : popoverName);
  };

  const isFiltered = 
    filterState.category !== 'ALL' ||
    filterState.region !== 'ALL' ||
    filterState.organicOnly ||
    filterState.inStockOnly ||
    filterState.deliveryMaxHours < 48 ||
    filterState.maxPrice < 3000 ||
    filterState.searchQuery !== '';

  return (
    <div className="bg-white border-b border-[#E2E8F0] sticky top-16 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        
        {/* Category Navigation Pills Bar */}
        <div className="flex items-center space-x-1.5 overflow-x-auto pb-2 scrollbar-none scroll-smooth">
          {CATEGORIES.map((cat) => {
            const isSelected = filterState.category === cat;
            return (
              <button
                key={cat}
                onClick={() => onFilterChange({ category: cat })}
                className={`whitespace-nowrap px-3.5 py-1.5 rounded-lg text-xs font-heading font-bold transition-all ${
                  isSelected
                    ? 'bg-[#101C17] text-white shadow-xs'
                    : 'bg-[#F7F8F5] text-[#68716C] hover:bg-[#E2E8F0] hover:text-[#17201C]'
                }`}
              >
                {cat === 'ALL' ? 'ALL PRODUCTS' : cat}
              </button>
            );
          })}
        </div>

        {/* Filter Controls Row (Horizontal Smart Filters) */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-[#E2E8F0]">
          
          <div className="flex items-center flex-wrap gap-2">
            
            {/* Filter Label */}
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#68716C] flex items-center space-x-1 mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>FILTER BY:</span>
            </span>

            {/* Region Filter Dropdown / Popover */}
            <div className="relative">
              <button
                onClick={() => togglePopover('region')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
                  filterState.region !== 'ALL'
                    ? 'bg-[#E7ECFA] border-[#356AE6] text-[#356AE6] font-bold'
                    : 'bg-[#F7F8F5] border-[#E2E8F0] text-[#17201C] hover:border-[#CBD5E1]'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 text-[#356AE6]" />
                <span>Region: {filterState.region}</span>
                <ChevronDown className="w-3 h-3 text-[#68716C]" />
              </button>

              {activePopover === 'region' && (
                <div className="absolute top-full left-0 mt-1.5 w-48 bg-white border border-[#E2E8F0] rounded-lg shadow-xl z-50 p-2">
                  <div className="text-[10px] font-mono font-bold text-[#68716C] px-2 py-1 uppercase">
                    SELECT REGION
                  </div>
                  <div className="space-y-1 max-h-48 overflow-y-auto">
                    {REGIONS.map((reg) => (
                      <button
                        key={reg}
                        onClick={() => {
                          onFilterChange({ region: reg });
                          setActivePopover(null);
                        }}
                        className={`w-full text-left px-2.5 py-1.5 rounded text-xs font-medium transition-colors ${
                          filterState.region === reg
                            ? 'bg-[#356AE6] text-white font-bold'
                            : 'hover:bg-[#F7F8F5] text-[#17201C]'
                        }`}
                      >
                        {reg === 'ALL' ? 'All Regions' : reg}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Price Popover */}
            <div className="relative">
              <button
                onClick={() => togglePopover('price')}
                className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
                  filterState.maxPrice < 3000
                    ? 'bg-[#FFF3E6] border-[#F28C28] text-[#F28C28] font-bold'
                    : 'bg-[#F7F8F5] border-[#E2E8F0] text-[#17201C] hover:border-[#CBD5E1]'
                }`}
              >
                <DollarSign className="w-3.5 h-3.5 text-[#F28C28]" />
                <span>Max: ₹{filterState.maxPrice}</span>
                <ChevronDown className="w-3 h-3 text-[#68716C]" />
              </button>

              {activePopover === 'price' && (
                <div className="absolute top-full left-0 mt-1.5 w-60 bg-white border border-[#E2E8F0] rounded-lg shadow-xl z-50 p-3 space-y-3">
                  <div className="flex justify-between items-center text-xs font-bold text-[#101C17]">
                    <span>MAX PRICE PER KG</span>
                    <span className="text-[#F28C28]">₹{filterState.maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="30"
                    max="3000"
                    step="50"
                    value={filterState.maxPrice}
                    onChange={(e) => onFilterChange({ maxPrice: Number(e.target.value) })}
                    className="w-full accent-[#F28C28]"
                  />
                  <div className="flex justify-between text-[10px] text-[#68716C] font-mono">
                    <span>₹30</span>
                    <span>₹1,500</span>
                    <span>₹3,000+</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Toggle Buttons */}
            
            {/* Organic Toggle */}
            <button
              onClick={() => onFilterChange({ organicOnly: !filterState.organicOnly })}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
                filterState.organicOnly
                  ? 'bg-[#DDEFE4] border-[#16A05D] text-[#16A05D] font-bold'
                  : 'bg-[#F7F8F5] border-[#E2E8F0] text-[#17201C] hover:border-[#CBD5E1]'
              }`}
            >
              <Leaf className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>Organic Certified</span>
            </button>

            {/* In Stock Toggle */}
            <button
              onClick={() => onFilterChange({ inStockOnly: !filterState.inStockOnly })}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
                filterState.inStockOnly
                  ? 'bg-[#101C17] border-[#101C17] text-white font-bold'
                  : 'bg-[#F7F8F5] border-[#E2E8F0] text-[#17201C] hover:border-[#CBD5E1]'
              }`}
            >
              <CheckCircle className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>In Stock Only</span>
            </button>

            {/* 24h Express Toggle */}
            <button
              onClick={() => onFilterChange({ deliveryMaxHours: filterState.deliveryMaxHours === 24 ? 48 : 24 })}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium flex items-center space-x-1.5 transition-colors ${
                filterState.deliveryMaxHours === 24
                  ? 'bg-[#E7ECFA] border-[#356AE6] text-[#356AE6] font-bold'
                  : 'bg-[#F7F8F5] border-[#E2E8F0] text-[#17201C] hover:border-[#CBD5E1]'
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-[#356AE6]" />
              <span>24h Express Delivery</span>
            </button>

            {/* Reset Filters */}
            {isFiltered && (
              <button
                onClick={onResetFilters}
                className="px-2.5 py-1.5 rounded-lg bg-[#F7F8F5] text-xs font-mono text-[#68716C] hover:text-[#17201C] hover:bg-[#E2E8F0] transition-colors flex items-center space-x-1"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset All</span>
              </button>
            )}

          </div>

          {/* Active Results Count */}
          <div className="text-xs font-mono text-[#68716C]">
            <span className="font-bold text-[#101C17]">{totalProductsCount}</span> BATCHES FOUND
          </div>

        </div>

      </div>
    </div>
  );
};
