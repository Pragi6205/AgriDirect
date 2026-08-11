import React, { useState } from 'react';
import { CartItem, Order } from '../types';
import { 
  X, 
  MapPin, 
  Truck, 
  CreditCard, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Building2,
  Clock,
  ArrowLeft
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderPlaced: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderPlaced
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [address, setAddress] = useState({
    fullName: 'Ramesh Kumar',
    phone: '+91 98412 34567',
    street: 'Plot #42, Industrial Estate Road',
    city: 'Erode',
    pincode: '638001',
    state: 'Tamil Nadu'
  });

  const [deliverySlot, setDeliverySlot] = useState<'morning' | 'express'>('morning');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'cod'>('upi');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState<Order | null>(null);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 999 ? 0 : 75;
  const total = subtotal + deliveryFee;

  const handleFinalizeOrder = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      const newOrder: Order = {
        id: `ORD-${Math.floor(100000 + Math.random() * 900000)}`,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        items: [...cartItems],
        subtotal,
        deliveryFee,
        total,
        status: 'Processing',
        trackingId: `TRK-AG-${Math.floor(1000 + Math.random() * 9000)}`,
        address: `${address.street}, ${address.city}, ${address.pincode}`,
        paymentMethod: paymentMethod === 'upi' ? 'UPI / Google Pay' : paymentMethod === 'card' ? 'Credit/Debit Card' : 'Cash on Delivery',
        estimatedDelivery: deliverySlot === 'express' ? 'Within 24 Hours' : 'Tomorrow Morning (7 AM - 10 AM)'
      };

      setIsSubmitting(false);
      setOrderComplete(newOrder);
      onOrderPlaced(newOrder);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#101C17]/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
      <div className="bg-white border border-[#E2E8F0] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl relative flex flex-col">
        
        {/* Header */}
        <div className="p-6 bg-[#101C17] text-white flex items-center justify-between sticky top-0 z-10 border-b border-[#23352C]">
          <div>
            <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase">
              AGRIDIRECT CHECKOUT DISPATCH
            </span>
            <h2 className="font-heading font-black text-xl text-white">
              COMMERCIAL CHECKOUT
            </h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#17251E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Order Success State */}
        {orderComplete ? (
          <div className="p-8 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#DDEFE4] text-[#16A05D] flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <span className="bg-[#16A05D] text-white text-xs font-mono font-bold px-3 py-1 rounded">
              ORDER CONFIRMED • {orderComplete.id}
            </span>
            <h3 className="font-heading font-black text-2xl text-[#101C17]">
              YOUR PRODUCE ORDER HAS BEEN DISPATCHED!
            </h3>
            <p className="text-xs text-[#68716C] max-w-md mx-auto">
              Tracking Code: <strong className="text-[#101C17] font-mono">{orderComplete.trackingId}</strong>. Real-time temperature & GPS transport telemetry is active.
            </p>

            <div className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 text-left max-w-md mx-auto text-xs font-mono space-y-2">
              <div className="flex justify-between">
                <span className="text-[#68716C]">Delivery Target:</span>
                <span className="font-bold text-[#356AE6]">{orderComplete.estimatedDelivery}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68716C]">Total Paid:</span>
                <span className="font-bold text-[#101C17]">₹{orderComplete.total}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#68716C]">Shipping Address:</span>
                <span className="font-bold text-[#101C17] truncate">{orderComplete.address}</span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="bg-[#101C17] text-white font-heading font-bold text-xs px-8 py-3.5 rounded-xl hover:bg-[#16A05D] transition-colors"
            >
              RETURN TO MARKETPLACE
            </button>
          </div>
        ) : (
          <>
            {/* Step Progress Stepper Bar */}
            <div className="bg-[#F7F8F5] border-b border-[#E2E8F0] px-6 py-3 flex items-center justify-between text-xs font-mono">
              {[
                { num: 1, label: '1. ADDRESS' },
                { num: 2, label: '2. DELIVERY' },
                { num: 3, label: '3. PAYMENT' },
                { num: 4, label: '4. REVIEW' }
              ].map((s) => (
                <div
                  key={s.num}
                  className={`flex items-center space-x-1 font-bold ${
                    step === s.num
                      ? 'text-[#16A05D]'
                      : step > s.num
                        ? 'text-[#101C17]'
                        : 'text-[#94A3B8]'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                    step === s.num ? 'bg-[#16A05D] text-white' : step > s.num ? 'bg-[#101C17] text-white' : 'bg-[#E2E8F0] text-[#68716C]'
                  }`}>
                    {s.num}
                  </span>
                  <span className="hidden sm:inline">{s.label}</span>
                </div>
              ))}
            </div>

            {/* Step Body Forms */}
            <div className="p-6 space-y-6 flex-1">
              
              {/* STEP 1: ADDRESS */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-extrabold text-base text-[#101C17] flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#16A05D]" />
                    <span>DELIVERY & RECEIVING ADDRESS</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#68716C] mb-1">Full Name / Commercial Buyer</label>
                      <input
                        type="text"
                        value={address.fullName}
                        onChange={(e) => setAddress({ ...address, fullName: e.target.value })}
                        className="w-full bg-[#F7F8F5] text-xs font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#68716C] mb-1">Phone Number</label>
                      <input
                        type="text"
                        value={address.phone}
                        onChange={(e) => setAddress({ ...address, phone: e.target.value })}
                        className="w-full bg-[#F7F8F5] text-xs font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-xs font-mono text-[#68716C] mb-1">Street Address / Facility Location</label>
                      <input
                        type="text"
                        value={address.street}
                        onChange={(e) => setAddress({ ...address, street: e.target.value })}
                        className="w-full bg-[#F7F8F5] text-xs font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#68716C] mb-1">City / Hub</label>
                      <input
                        type="text"
                        value={address.city}
                        onChange={(e) => setAddress({ ...address, city: e.target.value })}
                        className="w-full bg-[#F7F8F5] text-xs font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#68716C] mb-1">Pincode</label>
                      <input
                        type="text"
                        value={address.pincode}
                        onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                        className="w-full bg-[#F7F8F5] text-xs font-bold text-[#101C17] px-3 py-2.5 rounded-lg border border-[#E2E8F0] focus:outline-none focus:border-[#16A05D]"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: DELIVERY SLOT */}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-extrabold text-base text-[#101C17] flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-[#356AE6]" />
                    <span>SELECT COLD CHAIN DELIVERY SLOT</span>
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div
                      onClick={() => setDeliverySlot('morning')}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        deliverySlot === 'morning'
                          ? 'border-[#16A05D] bg-[#DDEFE4]/30'
                          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase block">RECOMMENDED</span>
                      <h4 className="font-heading font-extrabold text-sm text-[#101C17] mt-1">Tomorrow Morning Slot</h4>
                      <p className="text-xs text-[#68716C] mt-1">7:00 AM – 10:00 AM • Direct Farm Gate Dispatch</p>
                    </div>

                    <div
                      onClick={() => setDeliverySlot('express')}
                      className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        deliverySlot === 'express'
                          ? 'border-[#356AE6] bg-[#E7ECFA]/30'
                          : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                      }`}
                    >
                      <span className="text-[10px] font-mono font-bold text-[#356AE6] uppercase block">EXPRESS NODE</span>
                      <h4 className="font-heading font-extrabold text-sm text-[#101C17] mt-1">24 Hours Guaranteed Express</h4>
                      <p className="text-xs text-[#68716C] mt-1">Priority temperature-controlled transport</p>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: PAYMENT METHOD */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-extrabold text-base text-[#101C17] flex items-center space-x-2">
                    <CreditCard className="w-4 h-4 text-[#F28C28]" />
                    <span>SELECT PAYMENT METHOD</span>
                  </h3>

                  <div className="space-y-3">
                    {[
                      { id: 'upi', name: 'UPI / Google Pay / PhonePe', detail: 'Instant Co-Op Escrow Settlement' },
                      { id: 'card', name: 'Credit / Debit Card / NetBanking', detail: 'All major banks supported' },
                      { id: 'cod', name: 'Cash on Farm Delivery (Co-Op Direct)', detail: 'Pay upon physical residue inspection' }
                    ].map((m) => (
                      <div
                        key={m.id}
                        onClick={() => setPaymentMethod(m.id as any)}
                        className={`p-4 rounded-xl border-2 cursor-pointer transition-all flex items-center justify-between ${
                          paymentMethod === m.id
                            ? 'border-[#101C17] bg-[#F7F8F5]'
                            : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                        }`}
                      >
                        <div>
                          <h4 className="font-heading font-bold text-sm text-[#101C17]">{m.name}</h4>
                          <p className="text-xs text-[#68716C] font-mono">{m.detail}</p>
                        </div>
                        <input
                          type="radio"
                          checked={paymentMethod === m.id}
                          onChange={() => {}}
                          className="accent-[#101C17]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* STEP 4: REVIEW & CONFIRM */}
              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-heading font-extrabold text-base text-[#101C17]">
                    REVIEW & CONFIRM DISPATCH
                  </h3>

                  <div className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-4 text-xs font-mono space-y-2">
                    <div className="flex justify-between border-b border-[#E2E8F0] pb-2">
                      <span className="text-[#68716C]">Deliver to:</span>
                      <span className="font-bold text-[#101C17]">{address.fullName}, {address.city}</span>
                    </div>
                    <div className="flex justify-between border-b border-[#E2E8F0] pb-2">
                      <span className="text-[#68716C]">Delivery Slot:</span>
                      <span className="font-bold text-[#356AE6]">{deliverySlot === 'express' ? '24h Express' : 'Morning 7am-10am'}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#68716C]">Payment:</span>
                      <span className="font-bold text-[#101C17] uppercase">{paymentMethod}</span>
                    </div>
                  </div>

                  <div className="border border-[#E2E8F0] rounded-xl p-4 space-y-2">
                    <span className="text-[10px] font-mono text-[#68716C] uppercase font-bold block">ORDER ITEMS ({cartItems.length})</span>
                    {cartItems.map((item) => (
                      <div key={item.product.id} className="flex justify-between text-xs">
                        <span className="text-[#101C17] truncate font-medium">{item.product.name} (x{item.quantity})</span>
                        <span className="font-mono font-bold text-[#101C17]">₹{item.product.price * item.quantity}</span>
                      </div>
                    ))}
                    <div className="border-t border-[#E2E8F0] pt-2 flex justify-between font-bold text-sm">
                      <span>Total Payable:</span>
                      <span className="font-heading font-black text-[#101C17]">₹{total}</span>
                    </div>
                  </div>
                </div>
              )}

            </div>

            {/* Stepper Control Footer */}
            <div className="p-6 bg-[#F7F8F5] border-t border-[#E2E8F0] flex items-center justify-between">
              {step > 1 ? (
                <button
                  onClick={() => setStep((step - 1) as any)}
                  className="px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-xs font-mono font-bold text-[#101C17] hover:bg-white transition-colors flex items-center space-x-1"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>BACK</span>
                </button>
              ) : (
                <div></div>
              )}

              {step < 4 ? (
                <button
                  onClick={() => setStep((step + 1) as any)}
                  className="bg-[#101C17] hover:bg-[#16A05D] text-white font-heading font-bold text-xs px-6 py-3 rounded-xl transition-colors flex items-center space-x-2"
                >
                  <span>CONTINUE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  onClick={handleFinalizeOrder}
                  disabled={isSubmitting}
                  className="bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-xs px-8 py-3.5 rounded-xl transition-colors flex items-center space-x-2 shadow-lg"
                >
                  {isSubmitting ? <span>PROCESSING...</span> : <span>PLACE ORDER NOW (₹{total})</span>}
                </button>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  );
};
