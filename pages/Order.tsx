
import React, { useState } from 'react';
import { ShoppingBag, Trash2, Minus, Plus, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CartItem, User } from '../types';

interface OrderProps {
  cart: CartItem[];
  updateQuantity: (index: number, delta: number) => void;
  onClear: () => void;
  user: User | null;
}

const Order: React.FC<OrderProps> = ({ cart, updateQuantity, onClear, user }) => {
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderId, setOrderId] = useState('');

  const subtotal = cart.reduce((acc, i) => acc + (i.price * i.quantity), 0);
  const delivery = subtotal > 0 ? 50 : 0;
  const total = subtotal + delivery;

  const handleCheckout = () => {
    if (!user) {
      alert("Please login to place an order!");
      return;
    }
    setIsOrdered(true);
    setOrderId(Math.random().toString(36).substr(2, 9).toUpperCase());
    onClear();
  };

  if (isOrdered) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-8">
        <div className="flex justify-center">
          <div className="w-24 h-24 rounded-full bg-green-500/10 flex items-center justify-center text-green-500 border border-green-500/20">
            <CheckCircle2 size={48} />
          </div>
        </div>
        <div className="space-y-4">
          <h2 className="text-4xl font-serif font-bold text-white">Order Confirmed!</h2>
          <p className="text-gray-400">Thank you for choosing Chillox. Your order <span className="text-white font-mono font-bold">#{orderId}</span> is being prepared.</p>
        </div>
        <div className="bg-[#111] p-6 rounded-2xl border border-white/5 text-sm text-left space-y-4">
          <div className="flex justify-between">
            <span className="text-gray-500">Estimated Delivery Time</span>
            <span className="text-white font-bold">35-45 mins</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Delivery Address</span>
            <span className="text-white font-bold">{user?.name}'s Home</span>
          </div>
        </div>
        <Link to="/" className="inline-block px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center gap-4 mb-12">
        <ShoppingBag className="text-red-500" size={32} />
        <h1 className="text-4xl font-serif font-bold text-white">Your Cart</h1>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-24 bg-[#111] rounded-3xl border border-dashed border-white/10 space-y-6">
          <ShoppingBag size={64} className="mx-auto text-gray-700" />
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-white">Your cart is empty</h3>
            <p className="text-gray-500">Looks like you haven't added any burgers yet.</p>
          </div>
          <Link to="/menu" className="inline-block px-8 py-3 bg-red-600 text-white font-bold rounded-full transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-6">
            {cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex flex-col sm:flex-row items-start sm:items-center gap-6 bg-[#111] p-6 rounded-3xl border border-white/5 hover:border-white/10 transition-colors">
                <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-grow space-y-2 w-full">
                  <div className="flex justify-between items-start">
                    <h4 className="text-lg font-bold text-white">{item.name}</h4>
                    <span className="text-red-500 font-bold">{item.price} TK</span>
                  </div>
                  
                  {item.customizations && (
                    <div className="text-[11px] text-gray-500 bg-white/5 p-3 rounded-xl space-y-1">
                      <div>Spice: <span className="text-white">{item.customizations.spiceLevel}</span></div>
                      <div>Sauce: <span className="text-white">{item.customizations.sauceAmount}</span></div>
                      <div>Bun: <span className="text-white">{item.customizations.bunType}</span></div>
                      {item.customizations.specialInstructions && (
                        <div className="italic mt-2 border-t border-white/5 pt-1">Notes: "{item.customizations.specialInstructions}"</div>
                      )}
                    </div>
                  )}
                </div>
                
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 mt-4 sm:mt-0">
                  <div className="flex items-center gap-3 bg-black/50 border border-white/10 rounded-xl p-1">
                    <button onClick={() => updateQuantity(index, -1)} className="p-1 hover:text-red-500 transition-colors">
                      <Minus size={16} />
                    </button>
                    <span className="w-8 text-center font-bold text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(index, 1)} className="p-1 hover:text-red-500 transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                  <button onClick={() => updateQuantity(index, -item.quantity)} className="text-gray-500 hover:text-red-500 transition-colors p-2">
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
            
            <button onClick={onClear} className="text-gray-500 hover:text-white text-sm flex items-center gap-2 transition-colors ml-2">
              <Trash2 size={16} /> Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#161616] p-8 rounded-3xl border border-white/10 sticky top-28 space-y-8">
              <h3 className="text-xl font-bold text-white pb-4 border-b border-white/5">Order Summary</h3>
              
              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white font-medium">{subtotal} TK</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Delivery Fee</span>
                  <span className="text-white font-medium">{delivery} TK</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Taxes & Fees</span>
                  <span className="text-white font-medium">Included</span>
                </div>
                <div className="pt-4 border-t border-white/5 flex justify-between items-end">
                  <span className="text-lg font-bold text-white">Total</span>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold text-red-600">{total} TK</div>
                  </div>
                </div>
              </div>

              {!user && (
                <div className="p-4 bg-red-600/10 border border-red-600/20 rounded-2xl">
                  <p className="text-xs text-red-500 leading-relaxed font-medium">Please login to complete your order and receive loyalty points.</p>
                </div>
              )}

              <button 
                onClick={handleCheckout}
                disabled={!user || cart.length === 0}
                className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 disabled:grayscale text-white font-bold rounded-2xl shadow-xl shadow-red-600/20 transition-all flex items-center justify-center gap-2 group"
              >
                Place Order <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>

              <div className="flex items-center justify-center gap-4 text-gray-600 grayscale opacity-50">
                <CreditCard size={24} />
                <span className="text-[10px] uppercase font-bold tracking-widest">Secure Checkout</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Order;
