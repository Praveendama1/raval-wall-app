import React from 'react';
import { Layers, MapPin, Mail, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#0b0d11] border-t border-white/10 pt-16 pb-12 text-gray-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-terracotta" />
              <span className="font-display font-bold text-white text-base">EL RAVAL URBAN CANVAS</span>
            </div>
            <p className="text-gray-400 leading-relaxed font-sans">
              Ajuntament de Barcelona & Community District Initiative for spatial wall regeneration in Ciutat Vella.
            </p>
          </div>

          <div className="space-y-2 font-mono">
            <div className="text-white font-bold uppercase">District Contacts:</div>
            <div>• Raval Urban Planning Office: Carrer del Carme 84</div>
            <div>• Email: urbanisme.raval@bcn.cat</div>
            <div>• Citizen Hotline: 010 (Barcelona)</div>
          </div>

          <div className="space-y-2">
            <div className="text-white font-bold uppercase font-mono">Framework Notice:</div>
            <p className="text-gray-400 leading-relaxed">
              Built as Showcase 3 using **Gen 7 — Algorithmic Prompting**. Reusable open specification for urban regeneration platforms.
            </p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-[11px]">
          <div>© {new Date().getFullYear()} El Raval Urban Canvas. All rights reserved.</div>
          <div className="flex gap-4">
            <a href="#comparison" className="hover:text-white">Slider</a>
            <a href="#map" className="hover:text-white">Map</a>
            <a href="#proposals" className="hover:text-white">Proposals</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
