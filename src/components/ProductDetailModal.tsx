import React, { useState } from 'react';
import { Product } from '../types';
import { 
  X, 
  Star, 
  MapPin, 
  ShieldCheck, 
  Clock, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Check, 
  Truck, 
  FileText, 
  Thermometer, 
  Droplet,
  ChevronRight,
  Share2
} from 'lucide-react';

interface ProductDetailModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
  onBuyNow: (product: Product, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  onClose,
  onAddToCart,
  onBuyNow
}) => {
  if (!product) return null;

  const [quantity, setQuantity] = useState<number>(product.minOrderKg || 1);
  const [activeTab, setActiveTab] = useState<'source' | 'quality' | 'harvest' | 'delivery'>('source');
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const handleBuy = () => {
    onBuyNow(product, quantity);
  };

  const subtotal = product.price * quantity;

  return (
    <div className="fixed inset-0 z-50 bg-[#101C17]/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl relative flex flex-col">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#101C17]/80 text-white hover:bg-[#101C17] flex items-center justify-center transition-colors shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 lg:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* LEFT: Large Image Gallery View */}
          <div className="md:col-span-6 space-y-4">
            <div className="relative h-72 sm:h-80 lg:h-96 bg-[#F7F8F5] rounded-xl overflow-hidden border border-[#E2E8F0]">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />

              <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                <span className="bg-[#101C17] text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded">
                  BATCH #{product.traceabilityCode}
                </span>
                {product.organic && (
                  <span className="bg-[#DDEFE4] text-[#16A05D] font-mono text-[10px] font-bold px-2.5 py-1 rounded border border-[#16A05D]/20">
                    ORGANIC CERTIFIED
                  </span>
                )}
              </div>

              {product.isFreshToday && (
                <div className="absolute bottom-3 left-3 right-3 bg-[#16A05D] text-white text-xs font-mono font-bold px-3 py-1.5 rounded flex items-center justify-between shadow-md">
                  <span>⚡ FRESH HARVEST TODAY</span>
                  <span>{product.deliveryHours}h EXPRESS DISPATCH</span>
                </div>
              )}
            </div>

            {/* Farm Verification Card */}
            <div className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-lg bg-[#E7ECFA] text-[#356AE6] flex items-center justify-center font-bold">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#68716C] uppercase font-bold block">VERIFIED FARM SOURCE</span>
                  <h4 className="font-heading font-bold text-sm text-[#101C17]">{product.farmName}</h4>
                  <p className="text-xs text-[#68716C]">{product.origin}</p>
                </div>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#16A05D]" />
            </div>
          </div>

          {/* RIGHT: Product Name, Price, Quantity & CTAs */}
          <div className="md:col-span-6 space-y-5 flex flex-col justify-between">
            <div>
              {/* Category & Rating */}
              <div className="flex items-center justify-between text-xs font-mono mb-2">
                <span className="bg-[#DDEFE4] text-[#16A05D] font-bold px-2.5 py-0.5 rounded">
                  {product.category}
                </span>
                <div className="flex items-center text-[#F28C28] font-bold">
                  <Star className="w-4 h-4 fill-current mr-1" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-[#68716C] font-normal ml-1">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              {/* Title */}
              <h2 className="font-heading font-black text-2xl lg:text-3xl text-[#101C17] leading-tight">
                {product.name}
              </h2>

              <p className="text-xs text-[#68716C] mt-2 leading-relaxed">
                {product.description}
              </p>

              {/* Price Banner */}
              <div className="mt-4 p-4 rounded-xl bg-[#F7F8F5] border border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#68716C] uppercase block">DIRECT CO-OP PRICE</span>
                  <div className="flex items-baseline space-x-1">
                    <span className="font-heading font-black text-3xl text-[#101C17]">
                      ₹{product.price}
                    </span>
                    <span className="text-xs text-[#68716C]">/ {product.unit}</span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#16A05D] font-bold block uppercase">AVAILABILITY</span>
                  <span className="text-sm font-bold text-[#101C17]">{product.stockKg} {product.unit} In Stock</span>
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="mt-4 space-y-2">
                <label className="block text-xs font-mono font-bold text-[#68716C] uppercase">
                  QUANTITY ({product.unit}):
                </label>
                <div className="flex items-center space-x-3">
                  <div className="flex items-center border border-[#E2E8F0] rounded-lg bg-white overflow-hidden shadow-xs">
                    <button
                      onClick={() => setQuantity(Math.max(product.minOrderKg || 1, quantity - 1))}
                      className="p-2.5 text-[#101C17] hover:bg-[#F7F8F5] transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="px-5 font-heading font-extrabold text-base text-[#101C17]">
                      {quantity}
                    </span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-2.5 text-[#101C17] hover:bg-[#F7F8F5] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-xs font-mono text-[#68716C]">
                    Subtotal: <strong className="text-[#101C17] font-bold text-base">₹{subtotal}</strong>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <button
                  onClick={handleAdd}
                  className={`py-3.5 px-4 rounded-xl font-heading font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md ${
                    added
                      ? 'bg-[#101C17] text-[#16A05D]'
                      : 'bg-[#16A05D] hover:bg-[#12824B] text-white'
                  }`}
                >
                  {added ? <Check className="w-4 h-4 text-[#16A05D]" /> : <ShoppingBag className="w-4 h-4" />}
                  <span>{added ? 'ADDED TO CART' : 'ADD TO CART'}</span>
                </button>

                <button
                  onClick={handleBuy}
                  className="bg-[#101C17] hover:bg-[#17251E] text-white py-3.5 px-4 rounded-xl font-heading font-bold text-xs flex items-center justify-center space-x-2 transition-all shadow-md"
                >
                  <span>BUY NOW</span>
                  <ChevronRight className="w-4 h-4 text-[#16A05D]" />
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* BELOW: Structured Information Blocks */}
        <div className="border-t border-[#E2E8F0] bg-[#F7F8F5] p-6 lg:p-8">
          
          {/* Structured Navigation Tabs */}
          <div className="flex items-center space-x-2 border-b border-[#E2E8F0] pb-3 mb-6 overflow-x-auto">
            {[
              { id: 'source', label: '1. SOURCE & FARM GATE' },
              { id: 'quality', label: '2. QUALITY & LAB TEST' },
              { id: 'harvest', label: '3. HARVEST TIMELINE' },
              { id: 'delivery', label: '4. LOGISTICS & DELIVERY' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-lg text-xs font-mono font-bold transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-[#101C17] text-white shadow-xs'
                    : 'bg-white border border-[#E2E8F0] text-[#68716C] hover:text-[#17201C]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Structured Tab Content */}
          {activeTab === 'source' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">PRODUCE ORIGIN</span>
                <span className="text-[#101C17] font-bold text-sm">{product.origin}</span>
                <p className="text-[11px] text-[#68716C] mt-1">Geographic Region Node: {product.region}</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">FARM COLLECTIVE</span>
                <span className="text-[#356AE6] font-bold text-sm">{product.farmName}</span>
                <p className="text-[11px] text-[#68716C] mt-1">GPS Verified Farm Gate #14</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">TRACEABILITY CODE</span>
                <span className="text-[#16A05D] font-bold text-sm">{product.traceabilityCode}</span>
                <p className="text-[11px] text-[#68716C] mt-1">Blockchain Verification Tag</p>
              </div>
            </div>
          )}

          {activeTab === 'quality' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs font-mono">
              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">GRADE CERTIFICATION</span>
                <span className="text-[#16A05D] font-bold text-sm">{product.qualityGrade}</span>
                <p className="text-[11px] text-[#68716C] mt-1">Export standard size & color sorting</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">PESTICIDE ANALYSIS</span>
                <span className="text-[#101C17] font-bold text-sm">0.00 ppm (Residue Free)</span>
                <p className="text-[11px] text-[#68716C] mt-1">Lab tested via NABL accredited facility</p>
              </div>

              <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg">
                <span className="text-[#68716C] uppercase block mb-1">MOISTURE & ACTIVE COMPOUND</span>
                <span className="text-[#F28C28] font-bold text-sm">Optimal Balance</span>
                <p className="text-[11px] text-[#68716C] mt-1">Preserved in climate packaging</p>
              </div>
            </div>
          )}

          {activeTab === 'harvest' && (
            <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg text-xs font-mono space-y-2">
              <div className="flex justify-between border-b border-[#E2E8F0] pb-2">
                <span className="text-[#68716C]">Harvest Timestamp:</span>
                <span className="font-bold text-[#101C17]">{product.harvestTime}</span>
              </div>
              <div className="flex justify-between border-b border-[#E2E8F0] pb-2">
                <span className="text-[#68716C]">Dispatch Status:</span>
                <span className="font-bold text-[#16A05D]">Ready at Farm Hub</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68716C]">Shelf Life:</span>
                <span className="font-bold text-[#101C17]">Optimal for 14-30 Days</span>
              </div>
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="bg-white border border-[#E2E8F0] p-4 rounded-lg text-xs font-mono space-y-2">
              <div className="flex justify-between border-b border-[#E2E8F0] pb-2">
                <span className="text-[#68716C]">Expected Arrival:</span>
                <span className="font-bold text-[#356AE6]">Within {product.deliveryHours} Hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68716C]">Freight Mode:</span>
                <span className="font-bold text-[#101C17]">Cold Chain Refrigerated Vehicle</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
