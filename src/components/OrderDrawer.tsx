import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, MessageCircle, Truck, MapPin, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { businessInfo } from '../data/businessData';

interface OrderDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQty: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const OrderDrawer: React.FC<OrderDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQty,
  onRemoveItem,
  onClearCart
}) => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [deliveryLocation, setDeliveryLocation] = useState('Central Kampala / Nakasero');
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderSent, setOrderSent] = useState(false);

  if (!isOpen) return null;

  const subtotalUGX = cartItems.reduce(
    (acc, item) => acc + item.product.priceUGX * item.quantity,
    0
  );

  const deliveryFeeUGX = orderType === 'delivery' && subtotalUGX > 0 ? 5000 : 0;
  const grandTotalUGX = subtotalUGX + deliveryFeeUGX;

  const handleSendWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (cartItems.length === 0) return;

    // Trigger celebratory confetti
    confetti({
      particleCount: 70,
      spread: 60,
      origin: { y: 0.6 }
    });

    const itemListText = cartItems
      .map(
        (i, idx) =>
          `${idx + 1}. ${i.product.name} (x${i.quantity}) - UGX ${(i.product.priceUGX * i.quantity).toLocaleString()}`
      )
      .join('\n');

    const message = `*NEW FOOD SUPPLY ORDER / INQUIRY*
*Customer:* ${customerName || 'Valued Customer'}
*Phone:* ${customerPhone || 'Not specified'}
*Fulfillment:* ${orderType === 'delivery' ? `Doorstep Delivery to: ${deliveryLocation}` : 'Self Pickup at Godwin Cooking School Kampala'}

*Order Items:*
${itemListText}

*Subtotal:* UGX ${subtotalUGX.toLocaleString()}
*Estimated Delivery:* UGX ${deliveryFeeUGX.toLocaleString()}
*Estimated Total:* UGX ${grandTotalUGX.toLocaleString()}

*Special Notes:* ${orderNotes || 'None'}

Please confirm item availability and dispatch time. Thank you Chef Godwin!`;

    const whatsappUrl = `https://wa.me/${businessInfo.whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(whatsappUrl, '_blank');
    setOrderSent(true);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="order-drawer-modal">
      <div 
        className="absolute inset-0 bg-[#1A1A1A]/70 backdrop-blur-sm transition-opacity"
        onClick={onClose} 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-6 sm:pl-10">
        <div className="w-screen max-w-md bg-[#F7F3EE] shadow-2xl flex flex-col justify-between border-l border-[#1A1A1A]/15 text-[#1A1A1A]">
          
          {/* Header */}
          <div className="p-6 border-b border-[#1A1A1A]/10 flex items-center justify-between bg-[#1A1A1A] text-[#F7F3EE]">
            <div>
              <span className="text-[9px] uppercase font-sans tracking-[0.25em] text-[#C5A059] block">Order Slip</span>
              <h3 className="font-serif text-lg font-light">Supply & Provision Cart</h3>
            </div>
            <button
              id="close-order-drawer-btn"
              onClick={onClose}
              className="p-1.5 text-[#F7F3EE]/70 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {orderSent ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-12 h-12 bg-[#2E4A31] text-[#F7F3EE] flex items-center justify-center mx-auto">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <h4 className="text-2xl font-light font-serif text-[#1A1A1A]">Order Transmitted!</h4>
                <p className="text-xs font-sans text-[#1A1A1A]/70 max-w-xs mx-auto leading-relaxed">
                  Your itemized quotation has been forwarded to <strong>0754 845995</strong>. Chef Godwin's dispatch desk will confirm your order immediately.
                </p>
                <div className="pt-4 flex flex-col gap-2">
                  <button
                    onClick={() => {
                      onClearCart();
                      setOrderSent(false);
                      onClose();
                    }}
                    className="px-6 py-3 bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-sans font-medium"
                  >
                    Close & Start New Order
                  </button>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="text-center py-16 text-[#1A1A1A]/40 space-y-3">
                <ShoppingBag className="w-10 h-10 mx-auto stroke-1 text-[#1A1A1A]/30" />
                <p className="font-serif text-base text-[#1A1A1A]/80">Your cart is currently empty</p>
                <p className="text-xs font-sans text-[#1A1A1A]/50 max-w-xs mx-auto">
                  Explore our heritage spices, pure Ankole ghee, G-nut paste, and kitchen essentials in the catalog.
                </p>
              </div>
            ) : (
              <>
                {/* Item List */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-sans text-[#1A1A1A]/60 border-b border-[#1A1A1A]/10 pb-2">
                    <span className="text-[10px] uppercase tracking-widest">Selected Items ({cartItems.length})</span>
                    <button
                      onClick={onClearCart}
                      className="text-[#1A1A1A]/50 hover:text-red-700 text-[10px] uppercase tracking-widest"
                    >
                      Clear
                    </button>
                  </div>

                  {cartItems.map((item) => (
                    <div
                      key={item.product.id}
                      className="flex items-center gap-3 p-3.5 bg-[#EBE7E0] border border-[#1A1A1A]/10"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-12 h-12 object-cover bg-stone-200 shrink-0 border border-[#1A1A1A]/10"
                      />

                      <div className="flex-1 min-w-0">
                        <h5 className="font-serif text-xs text-[#1A1A1A] truncate">
                          {item.product.name}
                        </h5>
                        <p className="text-[11px] font-mono text-[#2E4A31] font-medium">
                          UGX {item.product.priceUGX.toLocaleString()} / {item.product.unit}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 bg-[#F7F3EE] border border-[#1A1A1A]/15 px-1.5 py-0.5">
                        <button
                          onClick={() => onUpdateQty(item.product.id, -1)}
                          className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-mono font-bold px-1">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateQty(item.product.id, 1)}
                          className="p-1 text-[#1A1A1A]/60 hover:text-[#1A1A1A]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="p-1 text-[#1A1A1A]/40 hover:text-red-700"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                {/* Checkout & Inquiry Form */}
                <form onSubmit={handleSendWhatsAppOrder} className="space-y-4 pt-4 border-t border-[#1A1A1A]/10 font-sans text-xs">
                  <span className="text-[9px] uppercase tracking-[0.2em] opacity-50 block font-semibold">
                    Recipient & Dispatch Specifications
                  </span>

                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1">Your Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sarah Namugga"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full text-xs p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1">WhatsApp / Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 0772 123456"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full text-xs p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none font-mono"
                    />
                  </div>

                  {/* Delivery vs Pickup */}
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() => setOrderType('delivery')}
                      className={`p-3 text-[10px] uppercase tracking-widest font-medium flex items-center justify-center gap-1.5 border transition-all ${
                        orderType === 'delivery'
                          ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                          : 'bg-transparent border-[#1A1A1A]/15 text-[#1A1A1A]/70 hover:border-[#1A1A1A]'
                      }`}
                    >
                      <Truck className="w-3.5 h-3.5" />
                      <span>Kampala Delivery</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('pickup')}
                      className={`p-3 text-[10px] uppercase tracking-widest font-medium flex items-center justify-center gap-1.5 border transition-all ${
                        orderType === 'pickup'
                          ? 'bg-[#1A1A1A] border-[#1A1A1A] text-white'
                          : 'bg-transparent border-[#1A1A1A]/15 text-[#1A1A1A]/70 hover:border-[#1A1A1A]'
                      }`}
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>School Pickup</span>
                    </button>
                  </div>

                  {orderType === 'delivery' && (
                    <div>
                      <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1">Delivery Address / Area</label>
                      <input
                        type="text"
                        placeholder="e.g. Bugolobi, Plot 42 or Ntinda Complex"
                        value={deliveryLocation}
                        onChange={(e) => setDeliveryLocation(e.target.value)}
                        className="w-full text-xs p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="text-[10px] uppercase font-sans tracking-widest opacity-60 block mb-1">Order Notes (Optional)</label>
                    <textarea
                      rows={2}
                      placeholder="Special packaging requests or bulk queries..."
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      className="w-full text-xs p-3 bg-[#EBE7E0] border border-[#1A1A1A]/15 text-[#1A1A1A] focus:border-[#1A1A1A] focus:outline-none"
                    />
                  </div>

                  {/* Summary */}
                  <div className="bg-[#EBE7E0] p-4 border border-[#1A1A1A]/10 space-y-2 text-xs font-sans">
                    <div className="flex justify-between text-[#1A1A1A]/70">
                      <span>Items Subtotal:</span>
                      <span className="font-mono text-[#1A1A1A]">UGX {subtotalUGX.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-[#1A1A1A]/70">
                      <span>Estimated Kampala Delivery:</span>
                      <span className="font-mono text-[#1A1A1A]">UGX {deliveryFeeUGX.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-serif text-base text-[#1A1A1A] pt-2 border-t border-[#1A1A1A]/10">
                      <span>Total Estimated:</span>
                      <span className="font-mono text-[#2E4A31] font-bold">UGX {grandTotalUGX.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    id="submit-whatsapp-order-btn"
                    className="w-full py-4 bg-[#2E4A31] hover:bg-[#1A1A1A] text-white text-[10px] uppercase tracking-widest font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Send Order via WhatsApp to 0754 845995</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Footer note */}
          <div className="p-4 bg-[#EBE7E0] border-t border-[#1A1A1A]/10 text-center text-[10px] uppercase tracking-widest text-[#1A1A1A]/50 font-sans">
            Chef Godwin Foods & Kitchen Uganda · Tel: 0754 845995
          </div>
        </div>
      </div>
    </div>
  );
};
