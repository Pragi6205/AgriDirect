import React, { useState } from 'react';
import { 
  Plus, 
  Check, 
  MapPin, 
  Star, 
  ShieldCheck, 
  Clock, 
  Heart, 
  Eye, 
  Sparkles,
  Info
} from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
  onViewProduct: (product: Product) => void;
  isSaved?: boolean;
  onToggleSave?: (productId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onViewProduct,
  isSaved = false,
  onToggleSave
}) => {
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    onAddToCart(product, product.minOrderKg || 1);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const isStockAvailable = product.stockKg > 0;

  return (
    <div 
      onClick={() => onViewProduct(product)}
      className="bg-white border border-[#E2E8F0] hover:border-[#16A05D] rounded-lg p-3.5 transition-all hover:shadow-lg flex flex-col justify-between group cursor-pointer relative"
    >
      <div>
        {/* Top Image Container */}
        <div className="relative w-full h-44 bg-[#F7F8F5] rounded-md overflow-hidden mb-3">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />

          {/* Top Status Indicators & Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1 items-start">
            {/* Status Indicator */}
            {isStockAvailable ? (
              <span className="bg-[#101C17]/90 backdrop-blur-md text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#23352C] flex items-center space-x-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#16A05D]"></span>
                <span>IN STOCK ({product.stockKg} kg)</span>
              </span>
            ) : (
              <span className="bg-[#101C17]/90 text-[#F28C28] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                ● HARVESTING SOON
              </span>
            )}

            {/* Organic Badge */}
            {product.organic && (
              <span className="bg-[#DDEFE4] text-[#16A05D] text-[10px] font-mono font-bold px-2 py-0.5 rounded border border-[#16A05D]/20">
                ORGANIC
              </span>
            )}
          </div>

          {/* Favorite & Quick View Buttons */}
          <div className="absolute top-2 right-2 flex flex-col gap-1 opacity-90 sm:opacity-0 group-hover:opacity-100 transition-opacity">
            <button
              onClick={(e) => {
                e.stopPropagation();
                if (onToggleSave) onToggleSave(product.id);
              }}
              className={`w-7 h-7 rounded-md flex items-center justify-center transition-colors ${
                isSaved ? 'bg-[#F28C28] text-white' : 'bg-white/90 text-[#17201C] hover:bg-white'
              }`}
              title={isSaved ? 'Saved to Favorites' : 'Save Item'}
            >
              <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            </button>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewProduct(product);
              }}
              className="w-7 h-7 rounded-md bg-white/90 text-[#17201C] hover:bg-white flex items-center justify-center shadow-xs"
              title="Quick View Details"
            >
              <Eye className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Fresh Today Banner */}
          {product.isFreshToday && (
            <div className="absolute bottom-0 inset-x-0 bg-[#16A05D]/95 text-white text-[10px] font-mono font-bold px-2 py-1 flex items-center justify-between">
              <span>⚡ FRESH HARVEST TODAY</span>
              <span>{product.deliveryHours}h Delivery</span>
            </div>
          )}
        </div>

        {/* Product Details Header */}
        <div className="space-y-1">
          {/* Category & Farm Origin */}
          <div className="flex items-center justify-between text-[11px] text-[#68716C] font-mono">
            <span className="uppercase font-semibold tracking-wider text-[#16A05D]">
              {product.category}
            </span>
            <span className="flex items-center space-x-1 truncate max-w-[130px]">
              <MapPin className="w-3 h-3 text-[#356AE6] shrink-0" />
              <span className="truncate">{product.region}</span>
            </span>
          </div>

          {/* Product Name */}
          <h3 className="font-heading font-bold text-base text-[#17201C] group-hover:text-[#16A05D] transition-colors leading-snug line-clamp-1">
            {product.name}
          </h3>

          {/* Farm Name & Quality Grade */}
          <p className="text-xs text-[#68716C] truncate">
            {product.farmName} • <span className="text-[#101C17] font-medium">{product.qualityGrade}</span>
          </p>

          {/* Micro Metadata: Rating & Delivery */}
          <div className="flex items-center space-x-2 pt-1 text-xs text-[#68716C]">
            <div className="flex items-center text-[#F28C28] font-bold">
              <Star className="w-3.5 h-3.5 fill-current mr-0.5" />
              <span>{product.rating.toFixed(1)}</span>
              <span className="text-[#94A3B8] font-normal ml-0.5">({product.reviewsCount})</span>
            </div>
            <span>•</span>
            <span className="flex items-center text-[#356AE6] font-medium text-[11px]">
              <Clock className="w-3 h-3 mr-0.5" />
              <span>{product.deliveryHours}h Express</span>
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Footer: Price & Quick Add Button */}
      <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
        <div>
          <span className="text-[10px] uppercase font-mono text-[#68716C] block leading-none">Co-op Price</span>
          <div className="flex items-baseline space-x-1">
            <span className="font-heading font-black text-xl text-[#101C17]">
              ₹{product.price}
            </span>
            <span className="text-xs text-[#68716C] font-medium">/ {product.unit}</span>
          </div>
        </div>

        {/* Quick Add Button */}
        <button
          onClick={handleQuickAdd}
          disabled={!isStockAvailable}
          className={`px-3 py-2 rounded-lg font-heading font-bold text-xs flex items-center space-x-1.5 transition-all shadow-xs ${
            added 
              ? 'bg-[#101C17] text-[#16A05D]' 
              : isStockAvailable
                ? 'bg-[#16A05D] text-white hover:bg-[#12824B]'
                : 'bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed'
          }`}
        >
          {added ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>ADDED</span>
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5" />
              <span>ADD</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
