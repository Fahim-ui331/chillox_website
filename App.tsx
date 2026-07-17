
import React, { useState, useEffect, useCallback } from 'react';
import { MemoryRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu as MenuIcon, X, User as UserIcon, LogOut, ChevronRight, Phone, MapPin, Clock, Facebook, Instagram, Twitter } from 'lucide-react';
import Home from './pages/Home';
import FullMenu from './pages/FullMenu';
import Order from './pages/Order';
import Contact from './pages/Contact';
import Auth from './pages/Auth';
import { CartItem, User, MenuItem, Customizations } from './types';

const Navbar = ({ cartCount, user, onLogout }: { cartCount: number, user: User | null, onLogout: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-2">
            <Link to="/" className="text-2xl font-serif font-extrabold text-red-600 tracking-tighter">
              CHILLOX
            </Link>
          </div>

          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`${
                    location.pathname === link.path ? 'text-red-500' : 'text-gray-300 hover:text-white'
                  } px-3 py-2 text-sm font-medium transition-colors`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link to="/order" className="relative p-2 text-gray-300 hover:text-white transition-colors">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-black">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <span className="hidden sm:inline text-sm text-gray-400">Hey, {user.name}</span>
                <button onClick={onLogout} className="p-2 text-gray-300 hover:text-red-500 transition-colors">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 hover:bg-white/5 transition-colors">
                <UserIcon size={18} />
                <span className="text-sm">Sign In</span>
              </Link>
            )}

            <div className="md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="text-gray-300 hover:text-white focus:outline-none"
              >
                {isOpen ? <X size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-black border-b border-white/10 animate-in slide-in-from-top duration-300">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-gray-300 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {link.name}
              </Link>
            ))}
            {!user && (
              <Link
                to="/auth"
                onClick={() => setIsOpen(false)}
                className="block px-3 py-4 text-base font-medium text-red-500 border-t border-white/10"
              >
                Login / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-black border-t border-white/10 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="text-3xl font-serif font-bold text-red-600 mb-4">CHILLOX</h2>
          <p className="text-gray-400 max-w-sm mb-6">
            Smashed burgers, crispy chicken, and creamy desserts. Located in the heart of Dhaka, Bashundhara.
          </p>
          <div className="flex space-x-4">
            <a href="https://www.facebook.com/chillox.burgers" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors" aria-label="Facebook">
              <Facebook size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors" aria-label="Instagram">
              <Instagram size={18} />
            </a>
            <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-red-600 transition-colors" aria-label="Twitter">
              <Twitter size={18} />
            </a>
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Contact Us</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-red-500 mt-1 flex-shrink-0" /> 
              <span>2nd Floor, Ka-11, Bashundhara Road, Dhaka 1229</span>
            </li>
            <li className="flex items-center gap-2"><Phone size={16} className="text-red-500" /> 09678-361361</li>
            <li className="flex items-center gap-2"><Clock size={16} className="text-red-500" /> 11 AM – 12 AM (Daily)</li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4 uppercase text-sm tracking-widest">Quick Links</h3>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li><Link to="/menu" className="hover:text-red-500 transition-colors">Our Menu</Link></li>
            <li><Link to="/contact" className="hover:text-red-500 transition-colors">Find Us</Link></li>
            <li><Link to="/order" className="hover:text-red-500 transition-colors">My Cart</Link></li>
            <li><Link to="/auth" className="hover:text-red-500 transition-colors">Account</Link></li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-white/10 text-center text-gray-500 text-xs">
        &copy; {new Date().getFullYear()} Chillox. All Rights Reserved. Not a real restaurant site.
      </div>
    </div>
  </footer>
);

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [user, setUser] = useState<User | null>(null);

  const addToCart = useCallback((item: MenuItem, customizations?: Customizations, quantity: number = 1) => {
    setCart(prev => {
      const newItem: CartItem = { ...item, quantity, customizations };
      return [...prev, newItem];
    });
  }, []);

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const clearCart = () => setCart([]);

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('chillox_user');
  };

  useEffect(() => {
    const savedUser = localStorage.getItem('chillox_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  return (
    <MemoryRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar cartCount={cart.reduce((acc, i) => acc + i.quantity, 0)} user={user} onLogout={handleLogout} />
        
        <main className="flex-grow pt-20">
          <Routes>
            <Route path="/" element={<Home onAddToCart={(item) => addToCart(item)} user={user} />} />
            <Route path="/menu" element={<FullMenu onAddToCart={addToCart} user={user} />} />
            <Route path="/order" element={<Order cart={cart} updateQuantity={updateQuantity} onClear={clearCart} user={user} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/auth" element={<Auth onLogin={(u) => setUser(u)} />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </MemoryRouter>
  );
}
