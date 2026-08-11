import React from 'react';
import { Tag, Truck, Users, Percent, ShieldAlert, ArrowRight, Zap } from 'lucide-react';
import { Product } from '../types';

interface MarketPicksProps {
  products: Product[];
  onAddToCart: (product: Product, quantity?: number) => void;
  onViewProduct: (product: Product) => void;
}

export const MarketPicksSection: React.FC<MarketPicksProps> = ({
  products,
  onAddToCart,
  onViewProduct
}) => {
  const deals = [
    {
      badge: '10% OFF BULK PURCHASES',
      title: 'Commercial & Wholesale Co-op Incentive',
      description: 'Order 100kg+ of any single grain, pulse or spice batch and receive instant 10% co-op discount at checkout.',
      code: 'BULK10',
      icon: Percent,
      bgColor: 'bg-[#FFF3E6]',
      borderColor: 'border-[#F28C28]',
      textColor: 'text-[#F28C28]'
    },
    {
      badge: 'FREE EXPRESS DELIVERY',
      title: 'Zero Freight On Orders Over ₹999',
      description: 'Applicable across all regional logistics hubs. Temperature-controlled refrigerated transit included at no additional fee.',
      code: 'FREESHIP999',
      icon: Truck,
      bgColor: 'bg-[#E7ECFA]',
      borderColor: 'border-[#356AE6]',
      textColor: 'text-[#356AE6]'
    },
    {
      badge: 'DIRECT FARM-GATE PRICE',
      title: 'Zero Middleman Commission Guarantee',
      description: '100% of the listed produce value goes directly to the verified farmer co-operative account upon dispatch.',
      code: 'DIRECTCOOP',
      icon: Users,
      bgColor: 'bg-[#DDEFE4]',
      borderColor: 'border-[#16A05D]',
      textColor: 'text-[#16A05D]'
    }
  ];

  return (
    <section id="offers" className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center space-x-2 text-[#F28C28] font-mono text-xs font-bold uppercase tracking-wider mb-1">
            <Tag className="w-4 h-4" />
            <span>COMMERCIAL OFFERS & WHOLESALE RATES</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#101C17] uppercase tracking-tight">
            MARKET PICKS
          </h2>
          <p className="text-sm text-[#68716C] mt-1">
            Structured commercial incentives designed for institutional buyers, bulk food processors and direct consumer savings.
          </p>
        </div>
      </div>

      {/* Structured Offers Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {deals.map((d, i) => {
          const IconComponent = d.icon;
          return (
            <div
              key={i}
              className={`bg-white border-2 ${d.borderColor} rounded-xl p-6 shadow-sm flex flex-col justify-between space-y-4`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-[10px] font-mono font-bold px-2.5 py-1 rounded ${d.bgColor} ${d.textColor} uppercase tracking-wider`}>
                    {d.badge}
                  </span>
                  <div className={`w-8 h-8 rounded-lg ${d.bgColor} ${d.textColor} flex items-center justify-center font-bold`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                <h3 className="font-heading font-extrabold text-lg text-[#101C17] leading-tight">
                  {d.title}
                </h3>

                <p className="text-xs text-[#68716C] mt-2 leading-relaxed">
                  {d.description}
                </p>
              </div>

              <div className="pt-3 border-t border-[#E2E8F0] flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono text-[#68716C] uppercase block">APPLY CODE</span>
                  <span className="font-mono font-bold text-xs text-[#101C17] bg-[#F7F8F5] px-2 py-0.5 rounded border border-[#E2E8F0]">
                    {d.code}
                  </span>
                </div>
                <span className={`text-xs font-bold ${d.textColor} flex items-center space-x-1`}>
                  <span>AUTOMATIC AT CHECKOUT</span>
                </span>
              </div>
            </div>
          );
        })}
      </div>

    </section>
  );
};
