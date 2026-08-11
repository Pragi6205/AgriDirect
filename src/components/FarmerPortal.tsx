import React, { useState } from 'react';
import { 
  X, 
  Plus, 
  TrendingUp, 
  Box, 
  DollarSign, 
  CheckCircle2, 
  Building2, 
  Layers, 
  Upload, 
  Calendar, 
  ShieldCheck,
  BarChart3,
  ListFilter
} from 'lucide-react';
import { Product } from '../types';

interface FarmerPortalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddNewProduct: (newProd: Partial<Product>) => void;
}

export const FarmerPortal: React.FC<FarmerPortalProps> = ({
  isOpen,
  onClose,
  onAddNewProduct
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'list-product' | 'harvest' | 'earnings'>('overview');
  
  // New Product Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'VEGETABLES',
    region: 'ERODE',
    farmName: '',
    price: '',
    unit: 'kg',
    stockKg: '',
    deliveryHours: '24',
    organic: true,
    description: '',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=800'
  });

  const [formSubmitted, setFormSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.price) return;

    onAddNewProduct({
      name: formData.name,
      category: formData.category as any,
      region: formData.region as any,
      farmName: formData.farmName || 'Verified Regional Co-op Farm',
      price: Number(formData.price),
      unit: formData.unit,
      stockKg: Number(formData.stockKg) || 100,
      deliveryHours: Number(formData.deliveryHours) || 24,
      organic: formData.organic,
      description: formData.description || 'Direct harvest from verified regional collective.',
      image: formData.image,
      rating: 5.0,
      reviewsCount: 1,
      isFreshToday: true,
      harvestTime: 'Harvested Today',
      qualityGrade: 'Grade A+',
      traceabilityCode: `AG-NEW-${Math.floor(1000 + Math.random() * 9000)}`,
      minOrderKg: 1
    });

    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setActiveTab('harvest');
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#101C17]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-[#101C17] text-white border border-[#2B4236] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        
        {/* Header Bar */}
        <div className="p-6 border-b border-[#23352C] flex items-center justify-between sticky top-0 bg-[#101C17] z-10">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#356AE6] text-white flex items-center justify-center font-bold text-lg">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-heading font-black text-xl text-white">FOR FARMERS</span>
                <span className="bg-[#356AE6]/20 text-[#5889FF] text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase">
                  SELLER PORTAL
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Sell directly to a growing market. Zero middleman commission. Guaranteed 24h payout.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#17251E] transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="px-6 border-b border-[#23352C] bg-[#0A120F] flex items-center space-x-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'Dashboard Overview', icon: BarChart3 },
            { id: 'list-product', label: '+ List Harvest Produce', icon: Plus, highlight: true },
            { id: 'harvest', label: 'Manage Active Harvests', icon: Layers },
            { id: 'earnings', label: 'Track Earnings & Payouts', icon: DollarSign }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs font-mono font-bold transition-all flex items-center space-x-2 border-b-2 whitespace-nowrap ${
                  isActive
                    ? 'border-[#356AE6] text-[#5889FF] bg-[#17251E]'
                    : tab.highlight
                      ? 'border-transparent text-[#16A05D] hover:bg-[#17251E]'
                      : 'border-transparent text-[#94A3B8] hover:text-white hover:bg-[#17251E]'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              
              {/* Telemetry Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
                <div className="bg-[#17251E] border border-[#2B4236] p-4 rounded-xl">
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase block">TOTAL SALES (THIS MONTH)</span>
                  <span className="text-2xl font-heading font-black text-white mt-1 block">₹2,48,500</span>
                  <span className="text-[10px] text-[#16A05D] font-mono font-bold">↑ +18% vs Last Month</span>
                </div>

                <div className="bg-[#17251E] border border-[#2B4236] p-4 rounded-xl">
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase block">ACTIVE DISPATCH BATCHES</span>
                  <span className="text-2xl font-heading font-black text-[#5889FF] mt-1 block">14 Batches</span>
                  <span className="text-[10px] text-[#94A3B8] font-mono">1,850 kg In Stock</span>
                </div>

                <div className="bg-[#17251E] border border-[#2B4236] p-4 rounded-xl">
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase block">AVG PRICE REALIZATION</span>
                  <span className="text-2xl font-heading font-black text-[#F28C28] mt-1 block">+15% Above APMC</span>
                  <span className="text-[10px] text-[#F28C28] font-mono font-bold">Direct Co-op Margin</span>
                </div>

                <div className="bg-[#17251E] border border-[#2B4236] p-4 rounded-xl">
                  <span className="text-[10px] font-mono text-[#94A3B8] uppercase block">QUALITY TRUST RATING</span>
                  <span className="text-2xl font-heading font-black text-[#16A05D] mt-1 block">4.92 / 5.0</span>
                  <span className="text-[10px] text-[#16A05D] font-mono">Residue Free Certified</span>
                </div>
              </div>

              {/* Quick Actions & Banner */}
              <div className="bg-gradient-to-r from-[#356AE6]/20 to-[#16A05D]/20 border border-[#356AE6]/40 rounded-xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h3 className="font-heading font-bold text-lg text-white">
                    Ready to list today's fresh harvest?
                  </h3>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Upload batch details, set your farm-gate price, and get notified on instant orders from regional buyers.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('list-product')}
                  className="bg-[#356AE6] hover:bg-[#2853C4] text-white font-heading font-bold text-xs px-6 py-3 rounded-lg transition-colors shrink-0 shadow-lg"
                >
                  + LIST PRODUCE BATCH
                </button>
              </div>

            </div>
          )}

          {/* TAB 2: LIST NEW PRODUCT FORM */}
          {activeTab === 'list-product' && (
            <div className="space-y-6">
              {formSubmitted ? (
                <div className="bg-[#17251E] border border-[#16A05D] rounded-xl p-8 text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#16A05D] mx-auto" />
                  <h3 className="font-heading font-bold text-xl text-white">
                    HARVEST PRODUCE LISTED SUCCESSFULLY!
                  </h3>
                  <p className="text-xs text-[#94A3B8]">
                    Your produce batch is now live on the AgriDirect Marketplace. Quality verification tags and batch QR code have been auto-generated.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Produce / Crop Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Organic Erode Salem Ginger"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Category *
                      </label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      >
                        <option value="VEGETABLES">VEGETABLES</option>
                        <option value="FRUITS">FRUITS</option>
                        <option value="GRAINS">GRAINS</option>
                        <option value="SPICES">SPICES</option>
                        <option value="PULSES">PULSES</option>
                        <option value="ORGANIC">ORGANIC</option>
                        <option value="FARM INPUTS">FARM INPUTS</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Farm / Co-Op Name *
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Kongu Farmers Co-operative"
                        value={formData.farmName}
                        onChange={(e) => setFormData({ ...formData, farmName: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Region Node *
                      </label>
                      <select
                        value={formData.region}
                        onChange={(e) => setFormData({ ...formData, region: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      >
                        <option value="ERODE">ERODE</option>
                        <option value="COIMBATORE">COIMBATORE</option>
                        <option value="SALEM">SALEM</option>
                        <option value="THANJAVUR">THANJAVUR</option>
                        <option value="MADURAI">MADURAI</option>
                        <option value="NILGIRIS">NILGIRIS</option>
                        <option value="THENI">THENI</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Farm Gate Price (₹ / Unit) *
                      </label>
                      <input
                        type="number"
                        required
                        placeholder="e.g. 180"
                        value={formData.price}
                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Unit Type *
                      </label>
                      <select
                        value={formData.unit}
                        onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      >
                        <option value="kg">kg</option>
                        <option value="quintal">quintal (100kg)</option>
                        <option value="piece">piece</option>
                        <option value="pack">pack</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Available Harvest Quantity (kg / units) *
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 500"
                        value={formData.stockKg}
                        onChange={(e) => setFormData({ ...formData, stockKg: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                        Dispatch Window
                      </label>
                      <select
                        value={formData.deliveryHours}
                        onChange={(e) => setFormData({ ...formData, deliveryHours: e.target.value })}
                        className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                      >
                        <option value="24">24 Hours Express</option>
                        <option value="48">48 Hours Standard</option>
                      </select>
                    </div>

                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#94A3B8] uppercase mb-1">
                      Crop Description & Quality Notes
                    </label>
                    <textarea
                      rows={3}
                      placeholder="Specify curcumin %, moisture level, organic certification details..."
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="w-full bg-[#17251E] text-white text-xs px-3 py-2.5 rounded-lg border border-[#2B4236] focus:outline-none focus:border-[#356AE6]"
                    />
                  </div>

                  <div className="pt-3 border-t border-[#23352C] flex items-center justify-between">
                    <label className="flex items-center space-x-2 text-xs font-mono text-[#16A05D] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={formData.organic}
                        onChange={(e) => setFormData({ ...formData, organic: e.target.checked })}
                        className="rounded accent-[#16A05D]"
                      />
                      <span>Certify 100% Organic / Residue Free Production</span>
                    </label>

                    <button
                      type="submit"
                      className="bg-[#356AE6] hover:bg-[#2853C4] text-white font-heading font-bold text-xs px-6 py-3 rounded-lg transition-colors flex items-center space-x-2"
                    >
                      <Upload className="w-4 h-4" />
                      <span>PUBLISH TO MARKETPLACE</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: MANAGE HARVEST */}
          {activeTab === 'harvest' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-heading font-bold text-base text-white">
                  ACTIVE MARKETPLACE BATCHES
                </h3>
                <span className="text-xs font-mono text-[#16A05D] font-bold">
                  ● 3 BATCHES DISPATCH READY
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { name: 'Erode Salem Finger Turmeric', batch: 'AG-ERD-8821', stock: '450 kg', price: '₹180/kg', status: 'Active Listing' },
                  { name: 'Organic Ponni Raw Rice', batch: 'AG-TNJ-4102', stock: '1200 kg', price: '₹75/kg', status: 'Active Listing' },
                  { name: 'Hydroponic Vine Tomatoes', batch: 'AG-CBE-1102', stock: '620 kg', price: '₹45/kg', status: 'High Demand' }
                ].map((b, i) => (
                  <div key={i} className="bg-[#17251E] border border-[#2B4236] rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <span className="text-[10px] font-mono text-[#356AE6] font-bold block">{b.batch}</span>
                      <h4 className="font-heading font-bold text-sm text-white">{b.name}</h4>
                      <p className="text-xs text-[#94A3B8] font-mono">In Stock: {b.stock} • Price: {b.price}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="bg-[#16A05D]/20 text-[#16A05D] text-xs font-mono font-bold px-2.5 py-1 rounded">
                        {b.status}
                      </span>
                      <button className="bg-[#101C17] border border-[#2B4236] text-xs font-mono text-white px-3 py-1.5 rounded hover:border-[#356AE6]">
                        Update Yield
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: EARNINGS */}
          {activeTab === 'earnings' && (
            <div className="space-y-4">
              <div className="bg-[#17251E] border border-[#2B4236] rounded-xl p-6 text-center space-y-2">
                <DollarSign className="w-8 h-8 text-[#16A05D] mx-auto" />
                <h3 className="font-heading font-black text-2xl text-white">₹2,48,500 TOTAL SETTLED</h3>
                <p className="text-xs text-[#94A3B8]">Direct credit to Bank Account ending in **9012 (State Bank of India)</p>
                <div className="pt-3">
                  <span className="bg-[#16A05D] text-white text-xs font-mono font-bold px-3 py-1 rounded">
                    NEXT PAYOUT: TOMORROW 10:00 AM (₹32,400)
                  </span>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
