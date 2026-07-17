
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Loader2, Plus, X, Minus, Flame, Check, UserIcon } from 'lucide-react';
import { MENU_DATA } from '../data/menu';
import { Category, MenuItem, Customizations, User } from '../types';
import { getFoodRecommendation } from '../services/geminiService';

interface FullMenuProps {
  onAddToCart: (item: MenuItem, customizations?: Customizations, quantity?: number) => void;
  user: User | null;
}

const CustomizationModal = ({ item, onClose, onAdd }: { item: MenuItem, onClose: () => void, onAdd: (cust: Customizations, qty: number) => void }) => {
  const [spiceLevel, setSpiceLevel] = useState('Mild');
  const [sauceAmount, setSauceAmount] = useState('Regular');
  const [bunType, setBunType] = useState('Brioche Bun');
  const [qty, setQty] = useState(1);
  const [instructions, setInstructions] = useState('');

  const spiceOptions = [
    { name: 'Mild', badge: 'Popular' },
    { name: 'Spicy' },
    { name: 'Very Spicy' },
    { name: 'Extreme Naga' }
  ];

  const sauceOptions = ['Less Sauce', 'More Sauce', 'Regular', 'No Sauce'];
  const bunOptions = [
    { name: 'Sesame Seed Bun' },
    { name: 'Brioche Bun', badge: 'Popular' }
  ];

  const handleAdd = () => {
    onAdd({
      spiceLevel,
      sauceAmount,
      bunType,
      specialInstructions: instructions
    }, qty);
  };

  const OptionGroup = ({ title, options, current, onChange, required = true }: any) => (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-6">
        <h3 className="text-lg font-bold text-white">{title}</h3>
        {required && <span className="text-[10px] font-bold text-gray-400 bg-white/5 px-2 py-1 rounded uppercase tracking-widest">Required</span>}
      </div>
      <div className="bg-[#1a1a1a] border-y border-white/5">
        {options.map((opt: any) => {
          const name = typeof opt === 'string' ? opt : opt.name;
          const isSelected = current === name;
          return (
            <button 
              key={name}
              onClick={() => onChange(name)}
              className="w-full flex items-center justify-between px-6 py-4 border-b border-white/5 last:border-0 hover:bg-white/5 transition-colors text-left"
            >
              <div className="flex flex-col">
                <span className={`text-sm font-medium ${isSelected ? 'text-red-500' : 'text-gray-300'}`}>{name}</span>
                {opt.badge && (
                  <span className="flex items-center gap-1 text-[10px] text-orange-500 font-bold mt-1">
                    <Flame size={10} fill="currentColor" /> {opt.badge}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-4">
                <span className="text-xs text-gray-500">Free</span>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${isSelected ? 'border-red-600 bg-red-600' : 'border-white/20'}`}>
                  {isSelected && <Check size={12} className="text-white" />}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4">
      <div className="bg-[#0c0c0c] w-full max-w-lg h-[90vh] sm:h-auto sm:max-h-[90vh] sm:rounded-[2.5rem] overflow-hidden flex flex-col shadow-2xl animate-in slide-in-from-bottom duration-300">
        <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#0c0c0c] sticky top-0 z-20">
          <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X size={24} />
          </button>
          <h2 className="text-xl font-bold text-white">Customize</h2>
          <div className="w-10"></div>
        </div>

        <div className="flex-grow overflow-y-auto pb-32 space-y-8 scroll-smooth">
          <div className="px-6 py-6 space-y-2">
            <h2 className="text-2xl font-bold text-white">{item.name}</h2>
            <div className="text-xl font-bold text-red-500">{item.price} TK</div>
            <p className="text-sm text-gray-500">{item.description}</p>
          </div>

          <OptionGroup title="Spice Level" options={spiceOptions} current={spiceLevel} onChange={setSpiceLevel} />
          <OptionGroup title="Amount of Sauce" options={sauceOptions} current={sauceAmount} onChange={setSauceAmount} />
          <OptionGroup title="Choice of Bun" options={bunOptions} current={bunType} onChange={setBunType} />

          <div className="px-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Special instructions</h3>
            <div className="relative">
              <textarea 
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="e.g. no mayo"
                className="w-full bg-[#1a1a1a] border border-white/10 rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white min-h-[100px]"
                maxLength={500}
              ></textarea>
              <div className="text-[10px] text-gray-600 absolute bottom-4 right-4">{instructions.length}/500</div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-white/10 bg-[#0c0c0c] absolute bottom-0 w-full z-20">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 bg-white/5 rounded-full p-1 border border-white/10">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"><Minus size={20} /></button>
              <span className="w-4 text-center font-bold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-10 h-10 flex items-center justify-center hover:bg-white/5 rounded-full transition-colors"><Plus size={20} /></button>
            </div>
            <button onClick={handleAdd} className="flex-grow py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl transition-all shadow-xl shadow-red-600/20">
              Add to cart - {item.price * qty} TK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const FullMenu: React.FC<FullMenuProps> = ({ onAddToCart, user }) => {
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<string>(Category.COMBOS);
  const [aiPreference, setAiPreference] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<{ itemName: string, reason: string }[]>([]);
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const handleAiAsk = async () => {
    if (!aiPreference.trim()) return;
    setAiLoading(true);
    const recs = await getFoodRecommendation(aiPreference);
    setRecommendations(recs);
    setAiLoading(false);
  };

  const categories = Object.values(Category);
  const filteredItems = MENU_DATA.filter(item => item.category === activeCategory);

  const handleAddToCartClick = (item: MenuItem) => {
    if (!user) {
      // User is redirected to login/signup page as requested
      navigate('/auth');
    } else {
      setSelectedItem(item);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Auth Callout for Guest Users */}
      {!user && (
        <div className="bg-red-600/10 border border-red-600/20 p-6 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 animate-in fade-in duration-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center text-white">
              <UserIcon size={24} />
            </div>
            <div>
              <h3 className="font-bold text-white">Guest Mode</h3>
              <p className="text-sm text-gray-400">Please <span className="text-red-500 font-bold">Sign Up</span> to add items to your cart and place an order.</p>
            </div>
          </div>
          <button onClick={() => navigate('/auth')} className="px-8 py-3 bg-red-600 text-white font-bold rounded-xl hover:bg-red-700 transition-colors">
            Get Started
          </button>
        </div>
      )}

      {/* Page Title */}
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-serif font-extrabold text-white">Our Menu</h1>
        <p className="text-gray-400 max-w-xl mx-auto">Handcrafted smashed burgers, crispy sides, and heavenly desserts.</p>
      </div>

      {/* AI Assistant */}
      <section className="bg-gradient-to-br from-red-600/20 to-black border border-red-600/30 p-8 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 text-red-600/20 group-hover:text-red-600/30 transition-colors">
          <Sparkles size={120} />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1 space-y-4">
            <h2 className="text-2xl font-bold text-white flex items-center gap-2"><Sparkles className="text-red-500" /> Chillox Taste Assistant</h2>
            <p className="text-gray-300 text-sm">Tell us what you're craving and our AI will pick the perfect meal.</p>
            <div className="flex gap-2">
              <input type="text" value={aiPreference} onChange={(e) => setAiPreference(e.target.value)} placeholder="What are you craving?" className="flex-grow bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-red-600 text-white outline-none" />
              <button onClick={handleAiAsk} disabled={aiLoading} className="bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold px-6 py-3 rounded-xl flex items-center gap-2">
                {aiLoading ? <Loader2 className="animate-spin" size={20} /> : 'Ask'}
              </button>
            </div>
          </div>
          {recommendations.length > 0 && (
            <div className="w-full md:w-80 space-y-4">
              {recommendations.map((rec, idx) => (
                <div key={idx} className="bg-black/60 p-4 rounded-2xl border border-red-600/20 space-y-1">
                  <div className="text-red-500 text-[10px] font-extrabold uppercase tracking-widest">AI Pick</div>
                  <div className="text-white font-bold text-sm">{rec.itemName}</div>
                  <div className="text-gray-400 text-[11px] leading-tight italic">{rec.reason}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Category Tabs */}
      <div className="flex flex-wrap justify-center gap-3">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-3 rounded-full text-sm font-bold transition-all ${
              activeCategory === cat ? 'bg-red-600 text-white' : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div key={item.id} className="group bg-[#111] rounded-3xl border border-white/5 overflow-hidden hover:border-red-600/30 transition-all flex flex-col h-full hover:-translate-y-1">
            <div className="h-56 relative overflow-hidden">
              <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              {item.isPopular && (
                <div className="absolute top-4 left-4 bg-yellow-500 text-black text-[10px] font-bold px-3 py-1 rounded-full uppercase">Popular</div>
              )}
            </div>
            <div className="p-6 flex flex-col flex-grow space-y-4">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-white group-hover:text-red-500 transition-colors">{item.name}</h3>
                <span className="text-red-500 font-bold">{item.price} TK</span>
              </div>
              <p className="text-sm text-gray-500 flex-grow line-clamp-2">{item.description}</p>
              <button 
                onClick={() => handleAddToCartClick(item)}
                className="w-full py-4 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white border border-red-600/20 rounded-2xl font-bold transition-all flex items-center justify-center gap-2"
              >
                <Plus size={18} /> {user ? 'Add to Cart' : 'Signup to Order'}
              </button>
            </div>
          </div>
        ))}
      </div>

      {selectedItem && (
        <CustomizationModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
          onAdd={(cust, qty) => {
            onAddToCart(selectedItem, cust, qty);
            setSelectedItem(null);
          }}
        />
      )}
    </div>
  );
};

export default FullMenu;
