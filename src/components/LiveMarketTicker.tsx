import React from 'react';
import { Activity, ShieldCheck, Truck, Layers, Clock, ArrowUpRight } from 'lucide-react';

export const LiveMarketTicker: React.FC = () => {
  const metrics = [
    {
      label: 'AVAILABLE TODAY',
      value: '1,240+ Products',
      subtext: 'Direct Harvest Inventory',
      icon: Layers,
      color: 'text-[#16A05D]',
      bg: 'bg-[#DDEFE4]',
      badge: '● REAL-TIME'
    },
    {
      label: 'FARM NETWORK',
      value: '86 Verified Farms',
      subtext: 'Across 7 Agri-Clusters',
      icon: ShieldCheck,
      color: 'text-[#356AE6]',
      bg: 'bg-[#E7ECFA]',
      badge: 'GPS CERTIFIED'
    },
    {
      label: 'EXPRESS LOGISTICS',
      value: '24–48 Hr Delivery',
      subtext: 'Temperature Monitored',
      icon: Truck,
      color: 'text-[#F28C28]',
      bg: 'bg-[#FFF3E6]',
      badge: 'COLD CHAIN'
    },
    {
      label: 'AVG DISPATCH TIME',
      value: '3.2 Hours',
      subtext: 'From Farm Gate',
      icon: Clock,
      color: 'text-[#101C17]',
      bg: 'bg-[#E2E8F0]',
      badge: 'FAST DISPATCH'
    }
  ];

  return (
    <div className="bg-white border-b border-[#E2E8F0] py-3.5 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
          <div className="flex items-center space-x-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#16A05D] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#16A05D]"></span>
            </span>
            <span className="font-heading font-extrabold text-xs uppercase tracking-wider text-[#101C17]">
              LIVE MARKET DISPATCH TELEMETRY
            </span>
          </div>
          <span className="text-[11px] font-mono text-[#68716C] flex items-center gap-1">
            <Activity className="w-3 h-3 text-[#16A05D]" />
            <span>Node Latency: 12ms • Last Index Update: Just Now</span>
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {metrics.map((m, idx) => {
            const IconComponent = m.icon;
            return (
              <div 
                key={idx}
                className="bg-[#F7F8F5] border border-[#E2E8F0] hover:border-[#16A05D] rounded-lg p-3 transition-all flex items-center justify-between group"
              >
                <div>
                  <div className="flex items-center space-x-1.5 mb-0.5">
                    <span className="text-[10px] font-mono font-bold tracking-wider text-[#68716C] uppercase">
                      {m.label}
                    </span>
                    <span className={`text-[9px] font-bold px-1 rounded ${m.bg} ${m.color}`}>
                      {m.badge}
                    </span>
                  </div>
                  <div className="font-heading font-extrabold text-base sm:text-lg text-[#17201C] leading-tight">
                    {m.value}
                  </div>
                  <p className="text-[11px] text-[#68716C] mt-0.5 font-sans">
                    {m.subtext}
                  </p>
                </div>

                <div className={`w-9 h-9 rounded-lg ${m.bg} ${m.color} flex items-center justify-center shrink-0 ml-2 group-hover:scale-105 transition-transform`}>
                  <IconComponent className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
