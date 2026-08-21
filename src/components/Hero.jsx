import React from 'react';
import { Layers, MapPin, Sparkles, ArrowRight, ShieldCheck, TreePine } from 'lucide-react';

export default function Hero({ onExploreMap, onOpenPlanner }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      
      {/* Background Photography Banner */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=2000&q=85"
          alt="El Raval Barcelona Architecture"
          className="w-full h-full object-cover filter brightness-50 contrast-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f1217] via-[#0f1217]/70 to-[#0f1217]/40" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8">
        
        {/* Stencil Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-mono tracking-widest uppercase shadow-lg">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>El Raval Urban Renewal • Barcelona Community Project</span>
        </div>

        {/* Headlines */}
        <div className="space-y-4">
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-extrabold text-white leading-tight">
            Transforming Wall Division <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-amber-200 to-emerald-400">
              Into Community Sanctuaries
            </span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-300 font-sans max-w-2xl mx-auto leading-relaxed">
            Addressing historic urban friction in Ciutat Vella, Barcelona — turning dead industrial brick boundaries into vertical hydroponic forests, solar art, and youth gathering spaces.
          </p>
        </div>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href="#map"
            onClick={onExploreMap}
            className="btn-terracotta text-base w-full sm:w-auto"
          >
            <MapPin className="w-5 h-5" />
            <span>Explore 4 Wall Zones</span>
          </a>

          <button
            onClick={onOpenPlanner}
            className="btn-botanical text-base w-full sm:w-auto"
          >
            <TreePine className="w-5 h-5 text-emerald-300" />
            <span>Submit Citizen Proposal</span>
          </button>
        </div>

        {/* Metric Counter Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto pt-10 border-t border-white/10">
          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl sm:text-3xl font-display font-bold text-amber-400">4</div>
            <div className="text-xs text-gray-300 font-medium mt-1">Key Wall Zones</div>
          </div>

          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl sm:text-3xl font-display font-bold text-emerald-400">1,200 m²</div>
            <div className="text-xs text-gray-300 font-medium mt-1">Vertical Greenery</div>
          </div>

          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl sm:text-3xl font-display font-bold text-cyan-300">4,500+</div>
            <div className="text-xs text-gray-300 font-medium mt-1">Citizen Votes</div>
          </div>

          <div className="p-4 rounded-2xl glass-panel text-center">
            <div className="text-2xl sm:text-3xl font-display font-bold text-amber-200">100%</div>
            <div className="text-xs text-gray-300 font-medium mt-1">Community Driven</div>
          </div>
        </div>

      </div>
    </section>
  );
}
