import React from 'react';
import { Leaf, ShieldCheck, Truck, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';
import { RegionType } from '../types';

interface FooterProps {
  onOpenFarmerPortal: () => void;
  onSelectRegion: (region: RegionType) => void;
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenFarmerPortal,
  onSelectRegion,
  setActiveTab
}) => {
  return (
    <footer className="bg-[#101C17] text-[#94A3B8] border-t border-[#23352C] pt-12 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Top 4 Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-9 h-9 rounded-lg bg-[#16A05D] flex items-center justify-center text-white font-bold">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-heading font-black text-2xl text-white tracking-tight">
                AGRIDIRECT
              </span>
            </div>

            <p className="text-xs leading-relaxed max-w-sm">
              Next-generation agricultural commerce platform connecting buyers, processors, and institutional buyers directly with verified regional farm collectives.
            </p>

            <div className="pt-2 flex items-center space-x-4 text-xs font-mono text-[#E2E8F0]">
              <span className="flex items-center space-x-1">
                <ShieldCheck className="w-4 h-4 text-[#16A05D]" />
                <span>100% Traceable</span>
              </span>
              <span>•</span>
              <span className="flex items-center space-x-1">
                <Truck className="w-4 h-4 text-[#356AE6]" />
                <span>24–48h Cold Chain</span>
              </span>
            </div>
          </div>

          {/* Col 2: Marketplace Links */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              MARKETPLACE
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button onClick={() => setActiveTab('marketplace')} className="hover:text-white transition-colors">
                  All Produce Batches
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('fresh-today')} className="hover:text-white transition-colors">
                  Fresh Today (Live Yield)
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('farm-network')} className="hover:text-white transition-colors">
                  Regional Farm Clusters
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('traceability')} className="hover:text-white transition-colors">
                  Traceability Verification
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('offers')} className="hover:text-white transition-colors">
                  Market Picks & Deals
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: For Farmers */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              FOR FARMERS
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li>
                <button onClick={onOpenFarmerPortal} className="text-[#356AE6] hover:text-[#5889FF] font-bold transition-colors">
                  Seller Portal Login
                </button>
              </li>
              <li>
                <button onClick={onOpenFarmerPortal} className="hover:text-white transition-colors">
                  List Harvest Produce
                </button>
              </li>
              <li>
                <button onClick={onOpenFarmerPortal} className="hover:text-white transition-colors">
                  Co-op Direct Pricing
                </button>
              </li>
              <li>
                <button onClick={onOpenFarmerPortal} className="hover:text-white transition-colors">
                  24h Payout Guarantee
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Support & Legal */}
          <div className="space-y-3">
            <h4 className="font-heading font-bold text-xs uppercase tracking-wider text-white">
              SUPPORT & LEGAL
            </h4>
            <ul className="space-y-2 text-xs font-mono">
              <li className="flex items-center space-x-1.5 text-white">
                <Phone className="w-3.5 h-3.5 text-[#16A05D]" />
                <span>1800-425-AGRI (Co-op Helpline)</span>
              </li>
              <li className="flex items-center space-x-1.5">
                <Mail className="w-3.5 h-3.5 text-[#356AE6]" />
                <span>support@agridirect.market</span>
              </li>
              <li><a href="#" className="hover:text-white transition-colors">Quality Control Standards</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Privacy & Escrow Policies</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Compliance Line */}
        <div className="pt-6 border-t border-[#1A2C23] flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#68716C] gap-3">
          <div>
            © 2026 AgriDirect Digital Agriculture Network Inc. All rights reserved.
          </div>
          <div className="flex items-center space-x-4">
            <span>ISO 9001:2026 Certified</span>
            <span>•</span>
            <span>APMC Direct Connect Compliant</span>
            <span>•</span>
            <span className="text-[#16A05D] font-bold">100% Direct Farmer Margin</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
