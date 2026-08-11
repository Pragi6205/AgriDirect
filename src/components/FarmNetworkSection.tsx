import React, { useState } from 'react';
import { MOCK_FARMS, MOCK_PRODUCTS } from '../data/mockData';
import { RegionType, Farm, Product } from '../types';
import { MapPin, ShieldCheck, Truck, ChevronRight, Layers, Phone, CheckCircle2 } from 'lucide-react';

interface FarmNetworkProps {
  onSelectRegionFilter: (region: RegionType) => void;
  onViewProduct: (product: Product) => void;
}

export const FarmNetworkSection: React.FC<FarmNetworkProps> = ({
  onSelectRegionFilter,
  onViewProduct
}) => {
  const [selectedRegionTab, setSelectedRegionTab] = useState<RegionType>('ERODE');

  const REGION_NODES: { name: RegionType; label: string; coords: string; produceCount: number; activeHub: string }[] = [
    { name: 'ERODE', label: 'Erode Spice & Root Hub', coords: '11.3410° N, 77.7172° E', produceCount: 450, activeHub: 'Perundurai Logistics Node' },
    { name: 'COIMBATORE', label: 'Coimbatore Precision Pod', coords: '11.0168° N, 76.9558° E', produceCount: 620, activeHub: 'Pollachi Climate Cluster' },
    { name: 'SALEM', label: 'Salem Orchard & Produce Belt', coords: '11.6643° N, 78.1460° E', produceCount: 380, activeHub: 'Yercaud Hilltop Terminal' },
    { name: 'THANJAVUR', label: 'Thanjavur Delta Paddy Basin', coords: '10.7870° N, 79.1378° E', produceCount: 1200, activeHub: 'Cauvery River Co-op' },
    { name: 'MADURAI', label: 'Madurai Dryland Grain Cluster', coords: '9.9252° N, 78.1198° E', produceCount: 890, activeHub: 'Usilampatti Park' }
  ];

  const currentRegionFarms = MOCK_FARMS.filter(f => f.region === selectedRegionTab);
  const currentRegionProducts = MOCK_PRODUCTS.filter(p => p.region === selectedRegionTab);
  const currentRegionMeta = REGION_NODES.find(r => r.name === selectedRegionTab) || REGION_NODES[0];

  return (
    <section id="farm-network" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title & Introduction */}
      <div className="mb-8">
        <div className="flex items-center space-x-2 text-[#356AE6] font-mono text-xs font-bold uppercase tracking-wider mb-1">
          <MapPin className="w-4 h-4" />
          <span>GEOGRAPHIC SUPPLY NETWORK • REGIONAL CLUSTERS</span>
        </div>
        <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#101C17] uppercase tracking-tight">
          FARM NETWORK
        </h2>
        <p className="text-sm text-[#68716C] max-w-2xl mt-1">
          Direct sourcing from GPS-mapped farm collectives across major agricultural clusters. Verified quality controls, direct farm-gate pricing and real-time yield monitoring.
        </p>
      </div>

      {/* Region Selector Tab Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
        {REGION_NODES.map((r) => {
          const isSelected = selectedRegionTab === r.name;
          return (
            <button
              key={r.name}
              onClick={() => setSelectedRegionTab(r.name)}
              className={`p-3.5 rounded-xl border text-left transition-all relative ${
                isSelected
                  ? 'bg-[#101C17] border-[#101C17] text-white shadow-lg'
                  : 'bg-white border-[#E2E8F0] text-[#17201C] hover:border-[#16A05D]'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className={`text-[10px] font-mono font-bold uppercase ${isSelected ? 'text-[#16A05D]' : 'text-[#68716C]'}`}>
                  {r.name} NODE
                </span>
                {isSelected && (
                  <span className="w-2 h-2 rounded-full bg-[#16A05D] animate-ping"></span>
                )}
              </div>

              <div className="font-heading font-extrabold text-base tracking-tight truncate">
                {r.name}
              </div>

              <p className={`text-[11px] mt-1 font-mono truncate ${isSelected ? 'text-[#94A3B8]' : 'text-[#68716C]'}`}>
                {r.produceCount} kg Live Stock
              </p>
            </button>
          );
        })}
      </div>

      {/* Regional Cluster Detailed View */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-6 shadow-sm space-y-6">
        
        {/* Node Banner Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-[#E2E8F0]">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-[#E7ECFA] text-[#356AE6] font-mono text-xs font-bold px-2.5 py-0.5 rounded">
                GPS: {currentRegionMeta.coords}
              </span>
              <span className="bg-[#DDEFE4] text-[#16A05D] font-mono text-xs font-bold px-2.5 py-0.5 rounded flex items-center space-x-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>100% VERIFIED REGION</span>
              </span>
            </div>
            <h3 className="font-heading font-extrabold text-2xl text-[#101C17] mt-2">
              {currentRegionMeta.label}
            </h3>
            <p className="text-xs text-[#68716C]">
              Primary Dispatch Center: <span className="text-[#101C17] font-semibold">{currentRegionMeta.activeHub}</span>
            </p>
          </div>

          <button
            onClick={() => onSelectRegionFilter(selectedRegionTab)}
            className="bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-xs px-5 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2 self-start md:self-auto"
          >
            <span>VIEW ALL {selectedRegionTab} PRODUCE</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Verified Farms List in Region */}
        <div>
          <h4 className="font-heading font-bold text-sm text-[#101C17] uppercase tracking-wider mb-4 flex items-center space-x-2">
            <CheckCircle2 className="w-4 h-4 text-[#16A05D]" />
            <span>VERIFIED FARMS IN {selectedRegionTab}</span>
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentRegionFarms.map((farm) => (
              <div 
                key={farm.id}
                className="bg-[#F7F8F5] border border-[#E2E8F0] hover:border-[#356AE6] rounded-lg p-4 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="relative h-32 rounded-md overflow-hidden mb-3 bg-[#E2E8F0]">
                    <img src={farm.image} alt={farm.name} className="w-full h-full object-cover" />
                    <div className="absolute top-2 left-2 bg-[#101C17]/90 text-white text-[10px] font-mono px-2 py-0.5 rounded flex items-center space-x-1">
                      <ShieldCheck className="w-3 h-3 text-[#16A05D]" />
                      <span>VERIFIED CO-OP</span>
                    </div>
                  </div>

                  <h5 className="font-heading font-bold text-base text-[#101C17]">
                    {farm.name}
                  </h5>
                  <p className="text-xs text-[#68716C] mt-0.5 flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-[#356AE6] shrink-0" />
                    <span className="truncate">{farm.location}</span>
                  </p>

                  {/* Crops Badges */}
                  <div className="flex flex-wrap gap-1 mt-2.5">
                    {farm.crops.map((c, i) => (
                      <span key={i} className="bg-white border border-[#E2E8F0] text-[10px] font-mono text-[#101C17] px-2 py-0.5 rounded font-medium">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-xs font-mono text-[#68716C] flex items-center justify-between">
                  <span>Manager: <strong className="text-[#101C17]">{farm.manager}</strong></span>
                  <span className="text-[#16A05D] font-bold">{farm.deliverySpeed}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active Produce Batches From Selected Region */}
        {currentRegionProducts.length > 0 && (
          <div className="pt-4 border-t border-[#E2E8F0]">
            <h4 className="font-heading font-bold text-sm text-[#101C17] uppercase tracking-wider mb-4 flex items-center space-x-2">
              <Layers className="w-4 h-4 text-[#356AE6]" />
              <span>ACTIVE HARVEST BATCHES ({currentRegionProducts.length})</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {currentRegionProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => onViewProduct(p)}
                  className="bg-[#F7F8F5] border border-[#E2E8F0] hover:border-[#16A05D] rounded-lg p-3 cursor-pointer flex items-center space-x-3 transition-colors"
                >
                  <img src={p.image} alt={p.name} className="w-16 h-16 rounded-md object-cover shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase block">
                      {p.category}
                    </span>
                    <h6 className="font-heading font-bold text-xs text-[#101C17] truncate">
                      {p.name}
                    </h6>
                    <div className="flex items-center justify-between mt-1 text-xs">
                      <span className="font-heading font-black text-[#101C17]">₹{p.price}/{p.unit}</span>
                      <span className="text-[10px] font-mono text-[#68716C]">{p.stockKg} kg left</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
