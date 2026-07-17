
import React, { useState } from 'react';
import { MapPin, Phone, Clock, Send, Facebook, ExternalLink, Navigation } from 'lucide-react';

const Contact: React.FC = () => {
  const [locating, setLocating] = useState(false);

  const findNearest = () => {
    setLocating(true);
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        // Constructing the search URL with user's coordinates for "near me" effect
        const searchUrl = `https://www.google.com.bd/maps/search/chillox/@${latitude},${longitude},15z`;
        window.open(searchUrl, '_blank');
        setLocating(false);
      }, (error) => {
        console.error("Error getting location", error);
        // Fallback to general search if geolocation fails or is denied
        window.open("https://www.google.com.bd/maps/search/chillox", '_blank');
        setLocating(false);
      });
    } else {
      window.open("https://www.google.com.bd/maps/search/chillox", '_blank');
      setLocating(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* Header */}
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif font-extrabold text-white">Get in Touch</h1>
        <p className="text-gray-400">Have questions about our menu, private events, or want to find a branch? We're here to help.</p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div className="space-y-12">
          {/* Quick Find Nearby Section */}
          <div className="bg-red-600 rounded-[2.5rem] p-8 text-white space-y-6 shadow-2xl shadow-red-600/20 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform duration-500">
              <Navigation size={120} />
            </div>
            <div className="relative z-10 space-y-4">
              <h3 className="text-2xl font-bold">Find a Chillox Near You</h3>
              <p className="text-red-100 text-sm leading-relaxed">
                With many branches across the city, the legendary taste is never far away. Use our locator to find your closest branch instantly.
              </p>
              <button 
                onClick={findNearest}
                disabled={locating}
                className="bg-white text-red-600 px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-gray-100 transition-all shadow-xl disabled:opacity-50"
              >
                {locating ? 'Locating...' : 'Find Nearest Branch'} <Navigation size={18} fill="currentColor" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="bg-[#111] p-8 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/30 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <MapPin size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Main Branch</h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                Big Boss, 2nd Floor, Ka-11, Bashundhara Road (Opposite of Jamuna Future Park pocket gate), Dhaka 1229
              </p>
            </div>
            <div className="bg-[#111] p-8 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/30 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Phone size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Call Us</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Hotline: 09678-361361<br/>Support: Ext 402</p>
            </div>
            <div className="bg-[#111] p-8 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/30 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Clock size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Opening Hours</h3>
              <p className="text-sm text-gray-500 leading-relaxed">Daily: 11 AM – 12 AM<br/>All Branches</p>
            </div>
            <div className="bg-[#111] p-8 rounded-3xl border border-white/5 space-y-4 hover:border-red-600/30 transition-colors group">
              <div className="w-12 h-12 rounded-2xl bg-red-600/10 flex items-center justify-center text-red-600 group-hover:bg-red-600 group-hover:text-white transition-all">
                <Facebook size={24} />
              </div>
              <h3 className="text-lg font-bold text-white">Socials</h3>
              <a 
                href="https://www.facebook.com/chillox.burgers" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-sm text-gray-500 hover:text-red-500 transition-colors flex items-center gap-1"
              >
                facebook.com/chillox.burgers <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="bg-[#161616] p-10 rounded-[3rem] border border-white/10 space-y-8">
           <div className="space-y-2">
             <h2 className="text-3xl font-serif font-bold text-white">Send a Message</h2>
             <p className="text-sm text-gray-500">Feedback or inquiry? We usually respond within 24 hours.</p>
           </div>

           <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Full Name</label>
                 <input type="text" className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white" placeholder="John Doe" />
               </div>
               <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Email Address</label>
                 <input type="email" className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white" placeholder="john@email.com" />
               </div>
             </div>
             <div className="space-y-2">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Subject</label>
               <select className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white appearance-none">
                 <option>General Inquiry</option>
                 <option>Feedback / Suggestion</option>
                 <option>Private Events</option>
                 <option>Catering</option>
               </select>
             </div>
             <div className="space-y-2">
               <label className="text-xs font-bold text-gray-400 uppercase tracking-widest ml-1">Message</label>
               <textarea rows={5} className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-red-600 text-white" placeholder="How can we help?"></textarea>
             </div>
             <button className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-xl shadow-red-600/20 transition-all flex items-center justify-center gap-2">
               Send Message <Send size={20} />
             </button>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
