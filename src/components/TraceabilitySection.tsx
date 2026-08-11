import React, { useState } from 'react';
import { MOCK_TRACEABILITY_BATCHES } from '../data/mockData';
import { TraceabilityData } from '../types';
import { 
  ShieldCheck, 
  MapPin, 
  CheckCircle, 
  Truck, 
  Home, 
  Search, 
  QrCode, 
  Thermometer, 
  FileCheck, 
  Droplet, 
  Clock,
  ArrowRight
} from 'lucide-react';

export const TraceabilitySection: React.FC = () => {
  const [selectedBatchCode, setSelectedBatchCode] = useState<string>('AG-ERD-8821');
  const [customInputCode, setCustomInputCode] = useState<string>('');

  const currentBatch: TraceabilityData = MOCK_TRACEABILITY_BATCHES[selectedBatchCode] || {
    batchCode: selectedBatchCode || 'AG-CUSTOM-8821',
    productName: 'Erode Salem Finger Turmeric',
    farmName: 'Erode Agro Spices Collective',
    location: 'Perundurai Agro Plot #14, Erode',
    harvestTime: '2026-08-11 05:30 IST',
    moistureContent: '8.2% (Grade A+ Certified)',
    pesticideTest: '0.00 ppm - Zero Chemical Residue Passed',
    qualityScore: '99.1 / 100',
    inspectorName: 'Er. M. Karthik (Agri-Q MS)',
    transitTemperature: '21°C Monitored Cold Chain',
    packagingTime: '2026-08-11 07:15 IST',
    expectedArrival: 'Within 24 Hours'
  };

  const journeySteps = [
    {
      step: '01',
      title: 'FARM HARVEST',
      subtitle: currentBatch.farmName,
      location: currentBatch.location,
      time: currentBatch.harvestTime,
      icon: MapPin,
      status: 'VERIFIED',
      accent: 'border-[#16A05D] text-[#16A05D]'
    },
    {
      step: '02',
      title: 'QUALITY CHECK',
      subtitle: `Score: ${currentBatch.qualityScore}`,
      location: `Inspector: ${currentBatch.inspectorName}`,
      time: currentBatch.pesticideTest,
      icon: FileCheck,
      status: 'RESIDUE FREE',
      accent: 'border-[#16A05D] text-[#16A05D]'
    },
    {
      step: '03',
      title: 'HYGIENIC PACKING',
      subtitle: 'Vacuum Sealed Batch',
      location: `Moisture: ${currentBatch.moistureContent}`,
      time: currentBatch.packagingTime,
      icon: CheckCircle,
      status: 'SEALED',
      accent: 'border-[#356AE6] text-[#356AE6]'
    },
    {
      step: '04',
      title: 'LOGISTICS EN ROUTE',
      subtitle: 'GPS Monitored Fleet',
      location: `Temp: ${currentBatch.transitTemperature}`,
      time: 'In Transit Node #4',
      icon: Truck,
      status: 'ACTIVE',
      accent: 'border-[#356AE6] text-[#356AE6]'
    },
    {
      step: '05',
      title: 'YOUR DOOR',
      subtitle: 'Direct Delivery',
      location: 'Final Mile Express',
      time: currentBatch.expectedArrival,
      icon: Home,
      status: 'SCHEDULED',
      accent: 'border-[#16A05D] text-[#16A05D]'
    }
  ];

  const handleSearchBatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (customInputCode.trim()) {
      setSelectedBatchCode(customInputCode.trim().toUpperCase());
    }
  };

  return (
    <section id="traceability" className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Title */}
      <div className="mb-8 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#E7ECFA] text-[#356AE6] px-3.5 py-1 rounded-full text-xs font-mono font-bold mb-2">
          <QrCode className="w-3.5 h-3.5" />
          <span>SUPPLY CHAIN BLOCKCHAIN & TELEMETRY</span>
        </div>
        <h2 className="font-heading font-black text-3xl sm:text-4xl text-[#101C17] uppercase tracking-tight">
          KNOW YOUR SOURCE
        </h2>
        <p className="text-sm text-[#68716C] mt-2">
          Every produce batch on AgriDirect is tagged with a unique batch code. Verify exact farm location, moisture analysis, pesticide lab reports and temperature during transport.
        </p>
      </div>

      {/* Batch Code Quick Simulator Search Bar */}
      <div className="bg-white border border-[#E2E8F0] rounded-xl p-4 sm:p-6 shadow-sm mb-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center space-x-3 w-full md:w-auto">
            <div className="w-10 h-10 rounded-lg bg-[#E7ECFA] text-[#356AE6] flex items-center justify-center shrink-0 font-mono font-bold">
              QR
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-[#68716C] uppercase">
                ENTER BATCH CODE OR PICK A SAMPLE:
              </span>
              <div className="flex flex-wrap gap-2 mt-1">
                <button
                  onClick={() => setSelectedBatchCode('AG-ERD-8821')}
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                    selectedBatchCode === 'AG-ERD-8821'
                      ? 'bg-[#16A05D] text-white'
                      : 'bg-[#F7F8F5] border border-[#E2E8F0] text-[#101C17] hover:bg-[#E2E8F0]'
                  }`}
                >
                  AG-ERD-8821 (Turmeric)
                </button>
                <button
                  onClick={() => setSelectedBatchCode('AG-TNJ-4102')}
                  className={`text-xs font-mono font-bold px-2.5 py-1 rounded transition-colors ${
                    selectedBatchCode === 'AG-TNJ-4102'
                      ? 'bg-[#356AE6] text-white'
                      : 'bg-[#F7F8F5] border border-[#E2E8F0] text-[#101C17] hover:bg-[#E2E8F0]'
                  }`}
                >
                  AG-TNJ-4102 (Ponni Rice)
                </button>
              </div>
            </div>
          </div>

          <form onSubmit={handleSearchBatch} className="flex items-center space-x-2 w-full md:w-80">
            <input
              type="text"
              placeholder="e.g. AG-SLM-9031"
              value={customInputCode}
              onChange={(e) => setCustomInputCode(e.target.value)}
              className="w-full bg-[#F7F8F5] text-xs font-mono font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
            />
            <button
              type="submit"
              className="bg-[#101C17] hover:bg-[#16A05D] text-white font-heading font-bold text-xs px-4 py-2.5 rounded-lg transition-colors shrink-0"
            >
              VERIFY
            </button>
          </form>
        </div>
      </div>

      {/* Product Journey Flow Stepper */}
      <div className="bg-[#101C17] text-white rounded-xl p-6 sm:p-8 shadow-xl space-y-8">
        
        {/* Active Batch Summary Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#23352C]">
          <div>
            <div className="flex items-center space-x-2">
              <span className="bg-[#16A05D] text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                LIVE TELEMETRY ACTIVE
              </span>
              <span className="text-xs font-mono text-[#94A3B8]">
                BATCH CODE: <strong className="text-white">{currentBatch.batchCode}</strong>
              </span>
            </div>
            <h3 className="font-heading font-black text-2xl text-white mt-1">
              {currentBatch.productName}
            </h3>
            <p className="text-xs text-[#94A3B8]">
              Source Farm: <span className="text-[#16A05D] font-bold">{currentBatch.farmName}</span>
            </p>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs font-mono bg-[#17251E] p-3 rounded-lg border border-[#2B4236]">
            <div>
              <span className="text-[#94A3B8] block text-[10px]">PESTICIDE TEST</span>
              <span className="text-[#16A05D] font-bold text-xs truncate">0.00 ppm Passed</span>
            </div>
            <div>
              <span className="text-[#94A3B8] block text-[10px]">MOISTURE CONTENT</span>
              <span className="text-[#356AE6] font-bold text-xs">{currentBatch.moistureContent}</span>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <span className="text-[#94A3B8] block text-[10px]">QUALITY SCORE</span>
              <span className="text-white font-bold text-xs">{currentBatch.qualityScore}</span>
            </div>
          </div>
        </div>

        {/* 5-Step Visual Journey Line */}
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 relative">
          {journeySteps.map((stepItem, idx) => {
            const IconComp = stepItem.icon;
            return (
              <div 
                key={idx}
                className="bg-[#17251E] border border-[#2B4236] hover:border-[#16A05D] rounded-xl p-4 transition-all relative flex flex-col justify-between group"
              >
                <div>
                  {/* Step Number & Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-mono font-extrabold text-[#94A3B8] bg-[#101C17] px-2 py-0.5 rounded border border-[#23352C]">
                      STEP {stepItem.step}
                    </span>
                    <span className="text-[9px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#16A05D]/20 text-[#16A05D]">
                      {stepItem.status}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-lg bg-[#101C17] border border-[#2B4236] text-[#16A05D] flex items-center justify-center mb-3 group-hover:bg-[#16A05D] group-hover:text-white transition-colors">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <h4 className="font-heading font-extrabold text-sm text-white leading-tight">
                    {stepItem.title}
                  </h4>
                  <p className="text-xs font-semibold text-[#16A05D] mt-1 truncate">
                    {stepItem.subtitle}
                  </p>
                  <p className="text-[11px] text-[#94A3B8] mt-1 leading-snug">
                    {stepItem.location}
                  </p>
                </div>

                <div className="mt-4 pt-2 border-t border-[#23352C] text-[10px] font-mono text-[#94A3B8] flex items-center justify-between">
                  <span className="truncate">{stepItem.time}</span>
                  <ShieldCheck className="w-3.5 h-3.5 text-[#16A05D] shrink-0" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
