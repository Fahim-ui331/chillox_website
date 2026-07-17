
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, LogIn, UserPlus, Mail, Lock, ChevronRight, Facebook } from 'lucide-react';
import { User as UserType } from '../types';

interface AuthProps {
  onLogin: (user: UserType) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      const userData: UserType = {
        id: Math.random().toString(36).substr(2, 9),
        name: isLogin ? 'Demo User' : formData.name,
        email: formData.email,
      };
      
      localStorage.setItem('chillox_user', JSON.stringify(userData));
      onLogin(userData);
      setLoading(false);
      navigate('/menu');
    }, 1500);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-8 bg-[#111] p-10 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden">
        {/* Background Accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-[60px] rounded-full -mr-16 -mt-16"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-red-600/5 blur-[60px] rounded-full -ml-16 -mb-16"></div>

        <div className="text-center relative z-10">
          <h2 className="text-4xl font-serif font-bold text-white mb-2">
            {isLogin ? 'Welcome Back' : 'Create Account'}
          </h2>
          <p className="text-gray-500 text-sm">Join the Chillox flavor movement today.</p>
        </div>

        <div className="flex p-1 bg-black rounded-2xl border border-white/5 relative z-10">
          <button 
            onClick={() => setIsLogin(true)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl transition-all ${isLogin ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            <LogIn size={18} /> Login
          </button>
          <button 
            onClick={() => setIsLogin(false)}
            className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-bold rounded-xl transition-all ${!isLogin ? 'bg-red-600 text-white shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
            <UserPlus size={18} /> Sign Up
          </button>
        </div>

        <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white transition-all" 
                  placeholder="Ariful Islam" 
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="email" 
                required
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-black/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white transition-all" 
                placeholder="name@email.com" 
              />
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between items-center ml-1">
               <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Password</label>
               {isLogin && <button type="button" className="text-[10px] font-bold text-red-500 hover:text-red-400 uppercase tracking-widest">Forgot?</button>}
            </div>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
              <input 
                type="password" 
                required
                value={formData.password}
                onChange={(e) => setFormData({...formData, password: e.target.value})}
                className="w-full bg-black/50 border border-white/10 rounded-2xl pl-12 pr-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white transition-all" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-red-600 hover:bg-red-700 disabled:opacity-50 text-white font-bold rounded-2xl shadow-xl shadow-red-600/20 transition-all flex items-center justify-center gap-2 group"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            {!loading && <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />}
          </button>
        </form>

        <div className="relative z-10 pt-4 space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex-grow h-px bg-white/10"></div>
            <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">Or continue with</span>
            <div className="flex-grow h-px bg-white/10"></div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button type="button" className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <img src="https://www.google.com/favicon.ico" className="w-4 h-4 grayscale" alt="Google" />
              <span className="text-xs font-bold text-white">Google</span>
            </button>
            <button type="button" className="flex items-center justify-center gap-2 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <Facebook size={18} className="text-[#1877F2]" fill="#1877F2" />
              <span className="text-xs font-bold text-white">Facebook</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Auth;
