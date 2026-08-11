import React from 'react';
import { Product } from '../types';
import { Clock, MapPin, ShieldCheck, ArrowRight, Sparkles, Plus } from 'lucide-react';

interface FreshTodayProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  onViewProduct: (product: Product) => void;
}

export const FreshTodaySection: React.FC<FreshTodayProps> = ({
  products,
  onAddToCart,
  onViewProduct
}) => {
  const freshProducts = products.filter(p => p.isFreshToday);

  return (
    <section className="bg-[#101C17] text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-b border-[#23352C]">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center space-x-2 bg-[#16A05D]/20 text-[#16A05D] px-3 py-1 rounded font-mono text-xs font-bold mb-2">
              <span className="w-2 h-2 rounded-full bg-[#16A05D] animate-ping"></span>
              <span>LIVE HARVEST DISPATCH • TODAY's YIELD</span>
            </div>
            <h2 className="font-heading font-black text-3xl sm:text-4xl text-white tracking-tight">
              FRESH TODAY
            </h2>
            <p className="text-sm text-[#94A3B8] max-w-xl mt-1">
              Produce harvested in the last 6 hours from regional farm clusters. Dispatched within 24–48 hours in temperature-controlled logistics.
            </p>
          </div>

          <div className="flex items-center space-x-3 text-xs text-[#94A3B8] font-mono">
            <span className="flex items-center space-x-1.5 bg-[#1A2C23] px-3 py-1.5 rounded-lg border border-[#2B4236]">
              <Clock className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>Next Dispatch Node: 11:30 AM</span>
            </span>
          </div>
        </div>

        {/* Fresh Today Cards Horizontal Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {freshProducts.map((p) => (
            <div
              key={p.id}
              onClick={() => onViewProduct(p)}
              className="bg-[#17251E] border border-[#2B4236] hover:border-[#16A05D] rounded-xl p-4 transition-all hover:shadow-xl cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Image & Live Indicator */}
                <div className="relative h-48 rounded-lg overflow-hidden mb-4 bg-[#101C17]">
                  <img 
                    src={p.image} 
                    alt={p.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  
                  {/* Status Overlay */}
                  <div className="absolute top-2.5 left-2.5 bg-[#101C17]/90 backdrop-blur-md px-2.5 py-1 rounded text-[10px] font-mono font-bold text-[#16A05D] border border-[#23352C] flex items-center space-x-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#16A05D] animate-pulse"></span>
                    <span>● HARVESTED TODAY</span>
                  </div>

                  <div className="absolute top-2.5 right-2.5 bg-[#356AE6] text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                    {p.deliveryHours}h EXPRESS
                  </div>

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 bg-[#101C17]/90 backdrop-blur-md p-2 rounded border border-[#23352C] flex items-center justify-between text-[11px] font-mono text-[#E2E8F0]">
                    <span className="truncate">📍 {p.origin}</span>
                    <span className="text-[#16A05D] font-bold shrink-0">{p.stockKg} kg Available</span>
                  </div>
                </div>

                {/* Info */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-[#94A3B8]">
                    <span className="text-[#16A05D] font-bold">{p.category}</span>
                    <span>{p.harvestTime}</span>
                  </div>

                  <h3 className="font-heading font-extrabold text-lg text-white group-hover:text-[#16A05D] transition-colors leading-snug">
                    {p.name}
                  </h3>

                  <p className="text-xs text-[#94A3B8] truncate">
                    {p.farmName} • Grade: <span className="text-white font-medium">{p.qualityGrade}</span>
                  </p>
                </div>
              </div>

              {/* Price & Add */}
              <div className="mt-5 pt-3 border-t border-[#23352C] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase block leading-none">Co-op Price</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-heading font-black text-2xl text-white">
                      ₹{p.price}
                    </span>
                    <span className="text-xs text-[#94A3B8]">/ {p.unit}</span>
                  </div>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(p);
                  }}
                  className="bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-xs px-4 py-2.5 rounded-lg transition-colors flex items-center space-x-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>DIRECT ORDER</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
