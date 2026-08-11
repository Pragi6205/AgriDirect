import React, { useState } from 'react';
import { Order, Product, Farm } from '../types';
import { 
  X, 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  User, 
  ShieldCheck, 
  Truck, 
  CheckCircle2, 
  ArrowRight,
  Clock,
  Building2
} from 'lucide-react';

interface AccountDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  orders: Order[];
  savedProducts: Product[];
  favoriteFarms: Farm[];
  onOpenFarmerPortal: () => void;
  onViewProduct: (product: Product) => void;
}

export const AccountDashboard: React.FC<AccountDashboardProps> = ({
  isOpen,
  onClose,
  orders,
  savedProducts,
  favoriteFarms,
  onOpenFarmerPortal,
  onViewProduct
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'orders' | 'saved' | 'farms' | 'addresses' | 'payments'>('orders');

  return (
    <div className="fixed inset-0 z-50 bg-[#101C17]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-[#101C17] text-white flex items-center justify-between sticky top-0 z-10 border-b border-[#23352C]">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#16A05D] text-white flex items-center justify-center font-bold text-lg">
              <User className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="font-heading font-black text-xl text-white uppercase tracking-tight">
                  MY MARKET
                </h2>
                <span className="bg-[#DDEFE4] text-[#16A05D] text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                  VERIFIED BUYER
                </span>
              </div>
              <p className="text-xs text-[#94A3B8]">
                Ramesh Kumar • Commercial Account #AG-77192
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#17251E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="bg-[#F7F8F5] border-b border-[#E2E8F0] px-6 flex items-center space-x-2 overflow-x-auto">
          {[
            { id: 'orders', label: `Orders (${orders.length})`, icon: Package },
            { id: 'saved', label: `Saved Items (${savedProducts.length})`, icon: Heart },
            { id: 'farms', label: `Favorite Farms (${favoriteFarms.length})`, icon: MapPin },
            { id: 'addresses', label: 'Addresses', icon: Building2 },
            { id: 'payments', label: 'Payments', icon: CreditCard }
          ].map((tab) => {
            const IconComp = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-3 text-xs font-mono font-bold transition-all flex items-center space-x-2 border-b-2 whitespace-nowrap ${
                  isActive
                    ? 'border-[#101C17] text-[#101C17] bg-white'
                    : 'border-transparent text-[#68716C] hover:text-[#101C17]'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Body Content */}
        <div className="p-6 space-y-6 flex-1">
          
          {/* ORDERS TAB */}
          {activeTab === 'orders' && (
            <div className="space-y-4">
              {orders.length > 0 ? (
                orders.map((order) => (
                  <div key={order.id} className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 text-xs font-mono">
                      <div>
                        <span className="font-bold text-[#101C17]">{order.id}</span>
                        <span className="text-[#68716C] ml-2">• Date: {order.date}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="bg-[#DDEFE4] text-[#16A05D] font-bold px-2.5 py-0.5 rounded">
                          {order.status}
                        </span>
                        <span className="text-[#356AE6] font-bold">Tracking: {order.trackingId}</span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex items-center justify-between text-xs">
                          <span className="text-[#101C17] font-medium">{item.product.name} (x{item.quantity} {item.product.unit})</span>
                          <span className="font-mono font-bold text-[#101C17]">₹{item.product.price * item.quantity}</span>
                        </div>
                      ))}
                    </div>

                    <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-xs font-mono">
                      <span className="text-[#68716C]">Estimated Delivery: <strong className="text-[#356AE6]">{order.estimatedDelivery}</strong></span>
                      <span className="font-heading font-black text-base text-[#101C17]">Total: ₹{order.total}</span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 space-y-2">
                  <Package className="w-10 h-10 text-[#94A3B8] mx-auto" />
                  <h4 className="font-heading font-bold text-base text-[#101C17]">NO RECENT ORDERS</h4>
                  <p className="text-xs text-[#68716C]">When you place orders on the marketplace, they will appear here with live telemetry.</p>
                </div>
              )}
            </div>
          )}

          {/* SAVED PRODUCTS TAB */}
          {activeTab === 'saved' && (
            <div className="space-y-4">
              {savedProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {savedProducts.map((p) => (
                    <div 
                      key={p.id}
                      onClick={() => onViewProduct(p)}
                      className="bg-[#F7F8F5] border border-[#E2E8F0] hover:border-[#16A05D] rounded-xl p-3 cursor-pointer flex items-center space-x-3 transition-colors"
                    >
                      <img src={p.image} alt={p.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div>
                        <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase">{p.category}</span>
                        <h5 className="font-heading font-bold text-xs text-[#101C17] leading-snug">{p.name}</h5>
                        <span className="font-heading font-black text-sm text-[#101C17]">₹{p.price}/{p.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 space-y-2">
                  <Heart className="w-10 h-10 text-[#94A3B8] mx-auto" />
                  <h4 className="font-heading font-bold text-base text-[#101C17]">NO SAVED ITEMS</h4>
                  <p className="text-xs text-[#68716C]">Save produce items by clicking the heart icon on any product card.</p>
                </div>
              )}
            </div>
          )}

          {/* FAVORITE FARMS TAB */}
          {activeTab === 'farms' && (
            <div className="space-y-4">
              {favoriteFarms.length > 0 ? (
                <div className="space-y-3">
                  {favoriteFarms.map((f) => (
                    <div key={f.id} className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 flex items-center justify-between">
                      <div>
                        <h5 className="font-heading font-bold text-sm text-[#101C17]">{f.name}</h5>
                        <p className="text-xs text-[#68716C] font-mono">{f.location} • Manager: {f.manager}</p>
                      </div>
                      <span className="bg-[#DDEFE4] text-[#16A05D] text-xs font-mono font-bold px-2.5 py-1 rounded">
                        GPS VERIFIED
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 space-y-2">
                  <MapPin className="w-10 h-10 text-[#94A3B8] mx-auto" />
                  <h4 className="font-heading font-bold text-base text-[#101C17]">NO FAVORITE FARMS SAVED</h4>
                  <p className="text-xs text-[#68716C]">Bookmark regional farm collectives from the Farm Network section.</p>
                </div>
              )}
            </div>
          )}

          {/* ADDRESSES TAB */}
          {activeTab === 'addresses' && (
            <div className="space-y-3">
              <div className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase">PRIMARY DISPATCH ADDRESS</span>
                  <h5 className="font-heading font-bold text-sm text-[#101C17] mt-0.5">Plot #42, Industrial Estate Road, Erode, TN 638001</h5>
                  <p className="text-xs text-[#68716C] font-mono">Recipient: Ramesh Kumar (+91 98412 34567)</p>
                </div>
                <button className="text-xs font-mono font-bold text-[#356AE6] hover:underline">Edit</button>
              </div>
            </div>
          )}

          {/* PAYMENTS TAB */}
          {activeTab === 'payments' && (
            <div className="space-y-3">
              <div className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 flex items-center justify-between">
                <div>
                  <span className="text-[10px] font-mono font-bold text-[#356AE6] uppercase">SAVED PAYMENT METHOD</span>
                  <h5 className="font-heading font-bold text-sm text-[#101C17] mt-0.5">UPI ID: ramesh.kumar@okicici</h5>
                  <p className="text-xs text-[#68716C] font-mono">Direct Escrow Co-Op Settlement</p>
                </div>
                <span className="bg-[#E7ECFA] text-[#356AE6] text-xs font-mono font-bold px-2 py-0.5 rounded">DEFAULT</span>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
};
