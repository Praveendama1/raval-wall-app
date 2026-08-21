import React, { useState, useEffect } from 'react';
import { Layers, MapPin, Eye, Clock, Sparkles, PlusCircle } from 'lucide-react';

export default function Navbar({ 
  proposalsCount, 
  onOpenPlanner, 
  reducedMotion, 
  onToggleReducedMotion 
}) {
  const [bcnTime, setBcnTime] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      const options = { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false };
      setBcnTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);

    return () => {
      clearInterval(interval);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-600 to-emerald-700 flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <Layers className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-xl text-white tracking-wider">EL RAVAL</span>
              <span className="text-emerald-400 font-mono text-xs font-semibold">URBAN CANVAS</span>
            </div>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase">Barcelona Wall Reformation</p>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center space-x-2 text-sm font-medium text-gray-300">
          <a href="#comparison" className="px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors">Before/After Slider</a>
          <a href="#map" className="px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors">Interactive Wall Map</a>
          <a href="#proposals" className="px-3 py-1.5 rounded-full hover:bg-white/10 hover:text-white transition-colors">Citizen Proposals ({proposalsCount})</a>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          
          {/* Barcelona CET Time */}
          <div className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono text-gray-300">
            <Clock className="w-3.5 h-3.5 text-amber-400" />
            <span>CET (BCN): {bcnTime || '12:00:00'}</span>
          </div>

          <button
            onClick={onToggleReducedMotion}
            title={reducedMotion ? 'Enable Animations' : 'Reduce Motion'}
            className={`p-2 rounded-full border text-xs transition-colors ${
              reducedMotion ? 'bg-amber-950/60 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
            }`}
          >
            <Eye className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenPlanner}
            className="btn-terracotta text-xs py-2 px-4"
          >
            <PlusCircle className="w-4 h-4" />
            <span>New Wall Proposal</span>
          </button>
        </div>

      </div>
    </header>
  );
}
