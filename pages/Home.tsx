
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ChevronRight, ArrowRight, Star, Clock, MapPin, Phone, ExternalLink } from 'lucide-react';
import { MENU_DATA } from '../data/menu';
import { MenuItem, User } from '../types';

interface HomeProps {
  onAddToCart: (item: MenuItem) => void;
  user: User | null;
}

const Home: React.FC<HomeProps> = ({ onAddToCart, user }) => {
  const navigate = useNavigate();
  const featured = MENU_DATA.filter(i => i.isPopular).slice(0, 3);

  const handleAction = () => {
    if (!user) {
      navigate('/auth');
    } else {
      navigate('/menu');
    }
  };

  return (
    <div className="space-y-24 pb-24">
      {/* Hero Section */}
      <section className="relative h-[85vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1965" 
            className="w-full h-full object-cover brightness-[0.4]" 
            alt="Hero Burger" 
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl space-y-8">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 border border-red-600/30 text-red-500 text-xs font-bold uppercase tracking-widest animate-pulse">
              DHAKA'S BEST SMASHED BURGERS
            </div>
            <h1 className="text-6xl md:text-8xl font-serif font-extrabold text-white leading-tight tracking-tighter">
              BITE INTO <span className="text-red-600">BLISS.</span>
            </h1>
            <p className="text-lg text-gray-300 font-light leading-relaxed">
              Experience the legendary smashed burgers of Dhaka. Fresh ingredients, signature sauces, and a taste that keeps you coming back for more.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button onClick={handleAction} className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-full transition-all flex items-center justify-center gap-2 group">
                Order Online <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <a href="https://www.foodpanda.com.bd" target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-full transition-all border border-white/10 flex items-center justify-center gap-2">
                Order on Foodpanda <ExternalLink size={18} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Choices with High Quality Graphics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="space-y-2">
            <h2 className="text-4xl font-serif font-bold text-white">Popular Choices</h2>
            <div className="h-1 w-20 bg-red-600 rounded-full"></div>
          </div>
          <button onClick={handleAction} className="text-red-500 hover:text-red-400 font-semibold flex items-center gap-1 transition-colors">
            See everything <ChevronRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featured.map((item) => (
            <div key={item.id} className="group bg-[#161616] rounded-3xl overflow-hidden border border-white/5 hover:border-red-600/30 transition-all duration-500 hover:-translate-y-2 shadow-2xl">
              <div className="relative h-64 overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 right-4 bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-tighter">
                  Most Ordered
                </div>
              </div>
              <div className="p-8 space-y-4">
                <div className="flex justify-between items-start">
                  <h3 className="text-xl font-bold text-white group-hover:text-red-500 transition-colors">{item.name}</h3>
                  <span className="text-lg font-bold text-white whitespace-nowrap">{item.price} TK</span>
                </div>
                <p className="text-sm text-gray-400 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
                <button onClick={handleAction} className="w-full py-3 bg-white/5 group-hover:bg-red-600 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2">
                  Select Options
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Dramatic Promo Image Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[3rem] overflow-hidden h-[500px] border border-white/10 group">
          <img 
            src="https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&q=80&w=1965" 
            className="w-full h-full object-cover grayscale-0 group-hover:scale-105 transition-transform duration-1000" 
            alt="Promotion"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent flex items-end p-12">
            <div className="max-w-xl space-y-6">
              <h3 className="text-4xl md:text-5xl font-serif font-bold text-white">Feel the Heat of Dhaka's Finest Grills</h3>
              <p className="text-gray-300">Our signature smashers are cooked to perfection with a crispy edge and a juicy center. Try it once, hooked forever.</p>
              <button onClick={handleAction} className="inline-flex px-8 py-4 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-colors">Browse Menu</button>
            </div>
          </div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="bg-gradient-to-b from-transparent to-[#111] py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-red-600/10 flex items-center justify-center text-red-600 border border-red-600/20">
                  <MapPin size={32} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Find Us</h4>
                  <p className="text-gray-400 text-sm">2nd Floor, Ka-11, Bashundhara Road, Dhaka</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-red-600/10 flex items-center justify-center text-red-600 border border-red-600/20">
                  <Clock size={32} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Opening Hours</h4>
                  <p className="text-gray-400 text-sm">Open Daily: 11:00 AM – 12:00 AM</p>
                </div>
              </div>
              <div className="flex flex-col items-center text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-red-600/10 flex items-center justify-center text-red-600 border border-red-600/20">
                  <Phone size={32} />
                </div>
                <div className="space-y-2">
                  <h4 className="text-xl font-bold text-white">Call Us</h4>
                  <p className="text-gray-400 text-sm">Direct: 09678-361361</p>
                </div>
              </div>
           </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
