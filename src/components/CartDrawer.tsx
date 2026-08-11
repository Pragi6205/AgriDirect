import React from 'react';
import { CartItem } from '../types';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Truck, 
  ArrowRight, 
  ShieldCheck, 
  Tag 
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout
}) => {
  if (!isOpen) return null;

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 999 || subtotal === 0 ? 0 : 75;
  const total = subtotal + deliveryFee;

  const freeShippingThreshold = 999;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-[#101C17]/80 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-md bg-white h-full shadow-2xl flex flex-col justify-between border-l border-[#E2E8F0] animate-in slide-in-from-right duration-300">
        
        {/* Cart Header */}
        <div className="p-5 bg-[#101C17] text-white flex items-center justify-between border-b border-[#23352C]">
          <div className="flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-lg bg-[#16A05D] text-white flex items-center justify-center font-bold">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-heading font-black text-lg text-white uppercase tracking-tight">
                YOUR CART
              </h2>
              <span className="text-[10px] font-mono text-[#94A3B8]">
                {cartItems.length} PRODUCE BATCHES SELECTED
              </span>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-[#17251E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Bar */}
        {subtotal > 0 && (
          <div className="bg-[#F7F8F5] border-b border-[#E2E8F0] px-5 py-3">
            <div className="flex items-center justify-between text-xs font-mono mb-1">
              {remainingForFreeShipping > 0 ? (
                <span className="text-[#101C17]">
                  Add <strong className="text-[#F28C28]">₹{remainingForFreeShipping}</strong> more for Free Delivery
                </span>
              ) : (
                <span className="text-[#16A05D] font-bold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>YOU UNLOCKED FREE LOGISTICS DISPATCH!</span>
                </span>
              )}
              <span className="font-bold text-[#68716C]">{Math.round(freeShippingProgress)}%</span>
            </div>
            <div className="w-full h-1.5 bg-[#E2E8F0] rounded-full overflow-hidden">
              <div 
                className="h-full bg-[#16A05D] transition-all duration-300"
                style={{ width: `${freeShippingProgress}%` }}
              ></div>
            </div>
          </div>
        )}

        {/* Cart Items List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length > 0 ? (
            cartItems.map((item) => (
              <div
                key={item.product.id}
                className="bg-[#F7F8F5] border border-[#E2E8F0] rounded-xl p-3.5 flex gap-3 relative group"
              >
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 rounded-lg object-cover bg-white border border-[#E2E8F0] shrink-0"
                />

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-[#16A05D] uppercase">
                        {item.product.category}
                      </span>
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="text-[#68716C] hover:text-[#EF4444] transition-colors p-1"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <h4 className="font-heading font-bold text-sm text-[#101C17] leading-snug truncate">
                      {item.product.name}
                    </h4>

                    <p className="text-[11px] text-[#68716C] truncate mt-0.5">
                      Farm: <span className="text-[#101C17] font-medium">{item.product.farmName}</span>
                    </p>

                    <div className="text-[10px] font-mono text-[#356AE6] mt-0.5">
                      🚚 Delivery: {item.product.deliveryHours}h Express
                    </div>
                  </div>

                  {/* Quantity & Item Subtotal */}
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-[#E2E8F0]">
                    <div className="flex items-center border border-[#E2E8F0] bg-white rounded-md overflow-hidden">
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                        className="p-1 hover:bg-[#F7F8F5] text-[#101C17]"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-3 text-xs font-bold text-[#101C17]">
                        {item.quantity} {item.product.unit}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                        className="p-1 hover:bg-[#F7F8F5] text-[#101C17]"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="font-heading font-black text-sm text-[#101C17]">
                      ₹{item.product.price * item.quantity}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-16 space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#F7F8F5] text-[#68716C] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-heading font-bold text-base text-[#101C17]">
                YOUR CART IS EMPTY
              </h3>
              <p className="text-xs text-[#68716C] max-w-xs mx-auto">
                Discover verified fresh produce directly from regional farm clusters.
              </p>
            </div>
          )}
        </div>

        {/* Footer Breakdown & Checkout CTA */}
        {cartItems.length > 0 && (
          <div className="p-5 bg-[#F7F8F5] border-t border-[#E2E8F0] space-y-3">
            <div className="space-y-1.5 text-xs font-mono text-[#68716C]">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-[#101C17]">₹{subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Cold Chain Delivery</span>
                <span className="font-bold text-[#101C17]">
                  {deliveryFee === 0 ? <strong className="text-[#16A05D]">FREE</strong> : `₹${deliveryFee}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#E2E8F0] pt-2 text-sm">
                <span className="font-bold text-[#101C17]">Total Amount</span>
                <span className="font-heading font-black text-xl text-[#101C17]">
                  ₹{total}
                </span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onProceedToCheckout();
              }}
              className="w-full bg-[#16A05D] hover:bg-[#12824B] text-white font-heading font-bold text-xs py-3.5 rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-lg"
            >
              <span>CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
