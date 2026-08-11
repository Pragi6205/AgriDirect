import React from 'react';
import { RegionType } from '../types';
import { X, MapPin, Check, ShieldCheck, ChevronRight } from 'lucide-react';

interface LocationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedRegion: RegionType;
  onSelectRegion: (region: RegionType) => void;
}

export const LocationModal: React.FC<LocationModalProps> = ({
  isOpen,
  onClose,
  selectedRegion,
  onSelectRegion
}) => {
  if (!isOpen) return null;

  const REGIONS: { name: RegionType; label: string; hubs: string }[] = [
    { name: 'ALL', label: 'All Regional Supply Nodes', hubs: 'Combined Marketplace' },
    { name: 'ERODE', label: 'Erode Spice & Turmeric Cluster', hubs: 'Perundurai & Bhavani Nodes' },
    { name: 'COIMBATORE', label: 'Coimbatore Precision Produce', hubs: 'Pollachi & Mettupalayam' },
    { name: 'SALEM', label: 'Salem Mango & Red Shallot Belt', hubs: 'Yercaud & Attur' },
    { name: 'THANJAVUR', label: 'Thanjavur Delta Paddy Basin', hubs: 'Kumbakonam & Papanasam' },
    { name: 'MADURAI', label: 'Madurai Dryland Grain Cluster', hubs: 'Usilampatti & Melur' },
    { name: 'NILGIRIS', label: 'Nilgiris High Altitude Tea & Spices', hubs: 'Coonoor & Ooty' },
    { name: 'THENI', label: 'Theni Valley Coconut & Fruits', hubs: 'Cumbum & Periyakulam' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#101C17]/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl w-full max-w-lg shadow-2xl p-6 relative space-y-4">
        
        <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#356AE6]" />
            <h3 className="font-heading font-black text-lg text-[#101C17]">
              SELECT REGIONAL DISPATCH NODE
            </h3>
          </div>
          <button onClick={onClose} className="text-[#68716C] hover:text-[#101C17]">
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-xs text-[#68716C]">
          Filter available produce by proximity to major regional agricultural centers for faster 24h cold chain dispatch.
        </p>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {REGIONS.map((r) => {
            const isSelected = selectedRegion === r.name;
            return (
              <div
                key={r.name}
                onClick={() => {
                  onSelectRegion(r.name);
                  onClose();
                }}
                className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between ${
                  isSelected
                    ? 'border-[#16A05D] bg-[#DDEFE4]/30'
                    : 'border-[#E2E8F0] hover:border-[#356AE6] hover:bg-[#F7F8F5]'
                }`}
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-heading font-extrabold text-sm text-[#101C17]">
                      {r.name === 'ALL' ? 'ALL REGIONS' : r.name}
                    </span>
                    {isSelected && (
                      <span className="bg-[#16A05D] text-white text-[9px] font-mono font-bold px-1.5 py-0.2 rounded">
                        ACTIVE
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-[#68716C]">{r.label}</p>
                </div>

                {isSelected ? (
                  <Check className="w-4 h-4 text-[#16A05D]" />
                ) : (
                  <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                )}
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
