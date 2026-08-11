import React from 'react';
import { 
  ArrowRight, 
  CheckCircle2, 
  MapPin, 
  ShieldCheck, 
  Truck, 
  Sparkles,
  Search,
  ChevronRight,
  TrendingUp,
  Box
} from 'lucide-react';

interface HeroSectionProps {
  onShopProducts: () => void;
  onExploreFarms: () => void;
  onOpenTraceability: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopProducts,
  onExploreFarms,
  onOpenTraceability
}) => {
  return (
    <section className="bg-[#101C17] text-white py-12 lg:py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden border-b border-[#23352C]">
      {/* Background Subtle Tech Grid Graphic */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#16A05D_1px,transparent_1px)] [background-size:24px_24px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* LEFT: Heading, Pitch & CTA */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center space-x-2 bg-[#1A2C23] border border-[#2B4236] px-3.5 py-1.5 rounded-full text-xs font-mono text-[#16A05D]">
              <span className="w-2 h-2 rounded-full bg-[#16A05D] animate-pulse"></span>
              <span className="font-semibold uppercase tracking-wider">NEXT-GEN AGRICULTURAL SUPPLY NETWORK</span>
            </div>

            <div className="space-y-2">
              <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl tracking-tight text-white leading-[1.08]">
                AGRICULTURE, <br />
                <span className="text-[#16A05D]">DELIVERED SMARTER.</span>
              </h1>
              <p className="text-base sm:text-lg text-[#94A3B8] font-normal max-w-xl leading-relaxed pt-2">
                Fresh produce, trusted farms and transparent sourcing — all in one marketplace.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
              <button
                onClick={onShopProducts}
                className="bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-sm px-7 py-3.5 rounded-lg transition-all flex items-center justify-center space-x-2 shadow-lg shadow-[#16A05D]/20 group"
              >
                <span>SHOP PRODUCTS</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onExploreFarms}
                className="bg-[#1A2C23] hover:bg-[#23352C] text-white border border-[#2B4236] font-heading font-bold text-sm px-6 py-3.5 rounded-lg transition-all flex items-center justify-center space-x-2"
              >
                <span>EXPLORE FARMS</span>
                <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
              </button>
            </div>

            {/* Micro Feature Bullet Grid */}
            <div className="grid grid-cols-3 gap-3 pt-4 border-t border-[#1A2C23] text-xs text-[#94A3B8]">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-[#16A05D] shrink-0" />
                <span className="font-medium">Direct Co-op Sourcing</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="w-4 h-4 text-[#356AE6] shrink-0" />
                <span className="font-medium">Residue Tested</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck className="w-4 h-4 text-[#F28C28] shrink-0" />
                <span className="font-medium">24–48 Hr Delivery</span>
              </div>
            </div>
          </div>

          {/* RIGHT: Structured Platform Telemetry Module Visual */}
          <div className="lg:col-span-5">
            <div className="relative bg-[#17251E] border border-[#2B4236] rounded-xl p-5 shadow-2xl space-y-4">
              
              {/* Header Bar of Card */}
              <div className="flex items-center justify-between border-b border-[#23352C] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="w-3 h-3 rounded-full bg-[#16A05D]"></span>
                  <span className="font-mono text-xs text-[#E2E8F0] font-bold tracking-wide">
                    DISPATCH NODE: ERODE AGRO HUB
                  </span>
                </div>
                <span className="bg-[#356AE6]/20 text-[#5889FF] text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                  VERIFIED BATCH #8821
                </span>
              </div>

              {/* Produce Main Telemetry Display */}
              <div className="relative rounded-lg overflow-hidden border border-[#2B4236] group">
                <img 
                  src="https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&q=80&w=800" 
                  alt="Erode Salem Turmeric" 
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#101C17] via-transparent to-transparent"></div>
                
                {/* Overlay Floating Tags */}
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <span className="bg-[#16A05D] text-white text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                    ● IN STOCK • 450 KG
                  </span>
                  <span className="bg-[#101C17]/80 backdrop-blur-md text-white text-[10px] font-semibold px-2 py-0.5 rounded border border-[#2B4236]">
                    5.2% CURCUMIN
                  </span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-[#16A05D] uppercase tracking-wider block font-bold">
                      SPICES • ERODE CLUSTER
                    </span>
                    <h3 className="text-lg font-heading font-extrabold text-white">
                      Erode Salem Finger Turmeric
                    </h3>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-[#94A3B8] block">Co-op Price</span>
                    <span className="text-xl font-heading font-black text-[#16A05D]">
                      ₹180 <span className="text-xs text-white font-normal">/ kg</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Structured Telemetry Modules */}
              <div className="grid grid-cols-2 gap-2.5">
                
                {/* Module 1: Quality Check */}
                <div className="bg-[#101C17] border border-[#23352C] rounded-lg p-2.5 flex items-start space-x-2.5">
                  <div className="p-1.5 rounded bg-[#16A05D]/20 text-[#16A05D] shrink-0 mt-0.5">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#94A3B8] block uppercase">QUALITY AUDIT</span>
                    <span className="text-xs font-bold text-white block">100% Residue Free</span>
                    <span className="text-[10px] text-[#16A05D]">Grade A+ Certified</span>
                  </div>
                </div>

                {/* Module 2: Farm Location */}
                <div className="bg-[#101C17] border border-[#23352C] rounded-lg p-2.5 flex items-start space-x-2.5">
                  <div className="p-1.5 rounded bg-[#356AE6]/20 text-[#5889FF] shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-[#94A3B8] block uppercase">FARM SOURCE</span>
                    <span className="text-xs font-bold text-white block truncate">Perundurai Plot #14</span>
                    <span className="text-[10px] text-[#356AE6]">GPS Verified Gate</span>
                  </div>
                </div>

              </div>

              {/* Delivery Telemetry Bar */}
              <div className="bg-[#101C17] border border-[#23352C] rounded-lg p-3 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <Truck className="w-4 h-4 text-[#F28C28]" />
                  <div>
                    <span className="text-[11px] text-white font-medium block leading-none">
                      Express Logistics En Route
                    </span>
                    <span className="text-[10px] text-[#94A3B8] font-mono">
                      Estimated Delivery: Within 24 Hours
                    </span>
                  </div>
                </div>
                <button 
                  onClick={onOpenTraceability}
                  className="bg-[#1A2C23] hover:bg-[#23352C] text-[#16A05D] text-[11px] font-mono font-bold px-2.5 py-1 rounded border border-[#2B4236] transition-colors"
                >
                  TRACK BATCH
                </button>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
