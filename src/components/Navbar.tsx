import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  MapPin, 
  User, 
  Menu, 
  X, 
  Leaf, 
  ChevronDown,
  TrendingUp,
  ShieldCheck,
  Tag,
  Truck
} from 'lucide-react';
import { CategoryType, RegionType } from '../types';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onOpenFarmerPortal: () => void;
  selectedRegion: RegionType;
  onSelectRegion: (region: RegionType) => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenLocationModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  onOpenCart,
  onOpenAccount,
  onOpenFarmerPortal,
  selectedRegion,
  searchQuery,
  onSearchChange,
  activeTab,
  setActiveTab,
  onOpenLocationModal
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  const navItems = [
    { id: 'marketplace', label: 'Marketplace' },
    { id: 'fresh-today', label: 'Fresh Today', badge: 'LIVE' },
    { id: 'farm-network', label: 'Farmers' },
    { id: 'traceability', label: 'Traceability' },
    { id: 'offers', label: 'Offers', accent: 'orange' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#101C17] text-[#F7F8F5] border-b border-[#23352C] transition-all">
      {/* Top Telemetry Bar */}
      <div className="hidden lg:flex items-center justify-between px-6 py-1.5 bg-[#0A120F] text-xs text-[#94A3B8] border-b border-[#1A2C23]">
        <div className="flex items-center space-x-6">
          <span className="flex items-center space-x-1.5 text-[#16A05D] font-medium">
            <span className="w-2 h-2 rounded-full bg-[#16A05D] animate-pulse"></span>
            <span>REAL-TIME AGRICULTURAL COMMERCE PLATFORM</span>
          </span>
          <span className="text-[#68716C]">|</span>
          <span className="flex items-center space-x-1">
            <ShieldCheck className="w-3.5 h-3.5 text-[#16A05D]" />
            <span>100% Certified Residue Tested & Traceable</span>
          </span>
        </div>
        <div className="flex items-center space-x-5">
          <button 
            onClick={onOpenFarmerPortal}
            className="flex items-center space-x-1 text-[#356AE6] hover:text-[#5889FF] font-medium transition-colors"
          >
            <span>Seller & Farmer Portal</span>
            <span className="bg-[#356AE6]/20 text-[#356AE6] text-[10px] px-1.5 py-0.5 rounded font-mono">SUPPLY NETWORK</span>
          </button>
          <span className="text-[#68716C]">|</span>
          <span className="flex items-center space-x-1 text-[#F28C28]">
            <Tag className="w-3.5 h-3.5" />
            <span>Direct Co-op Prices (Zero Middleman)</span>
          </span>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Left: Brand Logo */}
          <div className="flex items-center space-x-3 shrink-0">
            <button 
              onClick={() => setActiveTab('marketplace')}
              className="flex items-center space-x-2.5 text-left group focus:outline-none"
            >
              <div className="w-9 h-9 rounded-lg bg-[#16A05D] flex items-center justify-center text-white font-bold text-xl shadow-xs group-hover:bg-[#12824B] transition-colors">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="flex items-center space-x-1.5">
                  <span className="font-heading font-extrabold text-xl tracking-tight text-white group-hover:text-[#16A05D] transition-colors">
                    AGRIDIRECT
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#16A05D]"></span>
                </div>
                <p className="text-[10px] uppercase font-mono tracking-widest text-[#94A3B8] -mt-1">
                  AGRICULTURE MARKETPLACE
                </p>
              </div>
            </button>
          </div>

          {/* Center Nav Links (Desktop) */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`px-3.5 py-2 rounded-md text-sm font-medium transition-all relative flex items-center space-x-1.5 whitespace-nowrap shrink-0 ${
                    isActive 
                      ? 'text-white bg-[#1A2C23]' 
                      : 'text-[#94A3B8] hover:text-white hover:bg-[#17251E]'
                  }`}
                >
                  <span className="whitespace-nowrap">{item.label}</span>
                  {item.badge && (
                    <span className="bg-[#16A05D] text-white text-[9px] font-bold px-1.5 py-0.2 rounded uppercase tracking-wider whitespace-nowrap shrink-0">
                      {item.badge}
                    </span>
                  )}
                  {item.accent === 'orange' && (
                    <span className="bg-[#F28C28]/20 text-[#F28C28] text-[10px] font-bold px-1.5 py-0.2 rounded whitespace-nowrap shrink-0">
                      DEALS
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-[#16A05D] rounded-full"></span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Search & Location Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-xs lg:max-w-sm mx-2">
            <div className={`relative w-full transition-all ${searchFocused ? 'ring-2 ring-[#16A05D]' : ''} rounded-lg`}>
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
              <input
                type="text"
                placeholder="Search turmeric, rice, region, farm..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setSearchFocused(false)}
                className="w-full bg-[#1A2C23] text-white text-sm pl-9 pr-4 py-2 rounded-lg border border-[#2B4236] focus:outline-none placeholder-[#68716C]"
              />
              {searchQuery && (
                <button 
                  onClick={() => onSearchChange('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94A3B8] hover:text-white"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0">
            {/* Location Selector Button */}
            <button
              onClick={onOpenLocationModal}
              className="hidden sm:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#1A2C23] border border-[#2B4236] text-xs text-[#E2E8F0] hover:border-[#16A05D] transition-colors"
            >
              <MapPin className="w-3.5 h-3.5 text-[#16A05D]" />
              <span className="font-medium max-w-[100px] truncate">{selectedRegion === 'ALL' ? 'All Regions' : selectedRegion}</span>
              <ChevronDown className="w-3 h-3 text-[#94A3B8]" />
            </button>

            {/* Farmer Portal Button */}
            <button
              onClick={onOpenFarmerPortal}
              className="hidden lg:flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-[#356AE6]/10 border border-[#356AE6]/30 text-xs font-semibold text-[#5889FF] hover:bg-[#356AE6]/20 transition-colors"
            >
              <span>FOR FARMERS</span>
            </button>

            {/* My Account Button */}
            <button
              onClick={onOpenAccount}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-[#E2E8F0] hover:bg-[#1A2C23] border border-transparent hover:border-[#2B4236] transition-colors"
            >
              <User className="w-4 h-4 text-[#94A3B8]" />
              <span className="hidden sm:inline">My Market</span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative flex items-center space-x-2 px-3.5 py-2 rounded-lg bg-[#16A05D] text-white hover:bg-[#12824B] transition-all font-semibold text-xs shadow-xs"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>CART</span>
              {cartCount > 0 && (
                <span className="bg-white text-[#101C17] text-[11px] font-bold px-1.5 py-0.2 rounded-full ml-1">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#1A2C23]"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0A120F] border-b border-[#23352C] px-4 pt-3 pb-6 space-y-3">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#94A3B8]" />
            <input
              type="text"
              placeholder="Search produce, farms, spices..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full bg-[#1A2C23] text-white text-sm pl-9 pr-4 py-2 rounded-lg border border-[#2B4236] focus:outline-none placeholder-[#68716C]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`px-3 py-2.5 rounded-lg text-left text-sm font-medium flex items-center justify-between whitespace-nowrap ${
                  activeTab === item.id 
                    ? 'bg-[#16A05D] text-white' 
                    : 'bg-[#17251E] text-[#E2E8F0] hover:bg-[#23352C]'
                }`}
              >
                <span className="whitespace-nowrap">{item.label}</span>
                {item.badge && (
                  <span className="bg-white/20 text-white text-[10px] px-1.5 py-0.5 rounded font-bold whitespace-nowrap ml-1 shrink-0">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between border-t border-[#1A2C23]">
            <button
              onClick={() => {
                onOpenLocationModal();
                setMobileMenuOpen(false);
              }}
              className="flex items-center space-x-2 text-xs text-[#E2E8F0] bg-[#1A2C23] px-3 py-2 rounded-lg border border-[#2B4236]"
            >
              <MapPin className="w-3.5 h-3.5 text-[#16A05D]" />
              <span>Region: {selectedRegion}</span>
            </button>

            <button
              onClick={() => {
                onOpenFarmerPortal();
                setMobileMenuOpen(false);
              }}
              className="text-xs font-bold text-[#5889FF] bg-[#356AE6]/10 px-3 py-2 rounded-lg border border-[#356AE6]/30"
            >
              Seller & Farmer Portal
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
