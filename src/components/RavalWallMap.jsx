import React, { useState } from 'react';
import { RAVAL_WALL_ZONES } from '../data/ravalData';
import { MapPin, Navigation, Sparkles, CheckCircle2, ArrowRight } from 'lucide-react';

export default function RavalWallMap({ selectedZone, onSelectZone }) {
  const activeZone = RAVAL_WALL_ZONES.find(z => z.id === selectedZone) || RAVAL_WALL_ZONES[0];

  return (
    <section id="map" className="py-20 relative bg-[#0f1217] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
            <Navigation className="w-3.5 h-3.5 text-amber-400" />
            <span>Ciutat Vella Interactive Map</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            El Raval Wall Friction Zones
          </h2>
          <p className="text-gray-400 font-serif max-w-xl mx-auto text-sm sm:text-base">
            Click on any wall zone on the interactive map to view urban challenges, citizen vote counts, and transformation plans.
          </p>
        </div>

        {/* Map & Detail Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* SVG Map Canvas */}
          <div className="lg:col-span-7 p-6 rounded-3xl glass-panel border border-white/10 relative flex flex-col items-center justify-center min-h-[440px]">
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 text-xs font-mono text-gray-400">
              <MapPin className="w-4 h-4 text-terracotta animate-pulse" />
              <span>Interactive El Raval Grid • Click Marker</span>
            </div>

            {/* Stylized SVG Map of El Raval Barcelona */}
            <svg
              viewBox="0 0 700 500"
              className="w-full max-w-lg h-auto select-none"
            >
              <defs>
                <pattern id="ravalGrid" width="30" height="30" patternUnits="userSpaceOnUse">
                  <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="1" />
                </pattern>
              </defs>
              <rect width="700" height="500" fill="url(#ravalGrid)" />

              {/* El Raval Street Block Outlines */}
              <path d="M 100,50 L 600,80 L 550,420 L 80,380 Z" fill="#141820" stroke="#252d3a" strokeWidth="2" />
              
              {/* Main Streets: La Rambla & Ronda Sant Pau */}
              <line x1="600" y1="80" x2="550" y2="420" stroke="#3a4556" strokeWidth="6" />
              <text x="590" y="250" fill="#8d99ae" fontSize="10" fontFamily="monospace" transform="rotate(80 590,250)">LA RAMBLA</text>

              {/* Zone 1: MACBA North Wall */}
              <g 
                onClick={() => onSelectZone('macba-mural')} 
                className="cursor-pointer group"
              >
                <circle 
                  cx="220" cy="140" r={selectedZone === 'macba-mural' ? '18' : '14'} 
                  fill={selectedZone === 'macba-mural' ? '#c85a32' : '#2a3242'} 
                  stroke="#fff" strokeWidth="2" 
                  className="transition-all"
                />
                <circle cx="220" cy="140" r="6" fill="#fff" />
                <text x="220" y="115" fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle" className="pointer-events-none">
                  MACBA Wall
                </text>
              </g>

              {/* Zone 2: Rambla del Raval Boundary */}
              <g 
                onClick={() => onSelectZone('rambla-raval-border')} 
                className="cursor-pointer group"
              >
                <circle 
                  cx="360" cy="240" r={selectedZone === 'rambla-raval-border' ? '18' : '14'} 
                  fill={selectedZone === 'rambla-raval-border' ? '#2e7d32' : '#2a3242'} 
                  stroke="#fff" strokeWidth="2" 
                  className="transition-all"
                />
                <circle cx="360" cy="240" r="6" fill="#fff" />
                <text x="360" y="215" fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle" className="pointer-events-none">
                  Rambla Boundary Wall
                </text>
              </g>

              {/* Zone 3: Jardins de les Voltes */}
              <g 
                onClick={() => onSelectZone('voltes-cires')} 
                className="cursor-pointer group"
              >
                <circle 
                  cx="440" cy="340" r={selectedZone === 'voltes-cires' ? '18' : '14'} 
                  fill={selectedZone === 'voltes-cires' ? '#00e5ff' : '#2a3242'} 
                  stroke="#fff" strokeWidth="2" 
                  className="transition-all"
                />
                <circle cx="440" cy="340" r="6" fill="#fff" />
                <text x="440" y="375" fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle" className="pointer-events-none">
                  Jardins de les Voltes
                </text>
              </g>

              {/* Zone 4: Riera Baixa Market Wall */}
              <g 
                onClick={() => onSelectZone('riera-baixa-market')} 
                className="cursor-pointer group"
              >
                <circle 
                  cx="280" cy="300" r={selectedZone === 'riera-baixa-market' ? '18' : '14'} 
                  fill={selectedZone === 'riera-baixa-market' ? '#e2c08d' : '#2a3242'} 
                  stroke="#fff" strokeWidth="2" 
                  className="transition-all"
                />
                <circle cx="280" cy="300" r="6" fill="#fff" />
                <text x="280" y="325" fill="#fff" fontSize="11" fontWeight="bold" textAnchor="middle" className="pointer-events-none">
                  Riera Baixa Market
                </text>
              </g>
            </svg>

            {/* Zone Pills */}
            <div className="flex flex-wrap justify-center gap-2 pt-4">
              {RAVAL_WALL_ZONES.map((z) => (
                <button
                  key={z.id}
                  onClick={() => onSelectZone(z.id)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                    selectedZone === z.id
                      ? 'bg-terracotta text-white font-bold shadow-md'
                      : 'bg-white/5 hover:bg-white/10 text-gray-300 border border-white/10'
                  }`}
                >
                  {z.name}
                </button>
              ))}
            </div>

          </div>

          {/* Active Zone Detail Card */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl glass-panel border border-white/10 space-y-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="stencil-badge mb-1">{activeZone.status}</span>
                <h3 className="text-2xl font-display font-bold text-white mt-1">{activeZone.name}</h3>
                <div className="text-xs text-amber-400 font-mono">{activeZone.location} • Area: {activeZone.area}</div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="p-3 rounded-xl bg-amber-950/40 border border-amber-500/30 text-xs space-y-1">
                <span className="font-bold text-amber-400 block uppercase">Urban Problem:</span>
                <p className="text-gray-300 font-sans">{activeZone.problemDesc}</p>
              </div>

              <div className="p-3 rounded-xl bg-emerald-950/40 border border-emerald-500/30 text-xs space-y-1">
                <span className="font-bold text-emerald-400 block uppercase">Proposed Solution:</span>
                <p className="text-gray-300 font-sans">{activeZone.solutionDesc}</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-mono text-gray-400 uppercase">Nearby Landmarks:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeZone.keyLandmarks.map((lm, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs text-gray-200">
                    📍 {lm}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-white/10">
              <div className="text-xs text-gray-400">
                Community Upvotes: <span className="text-amber-400 font-bold">{activeZone.votes} Votes</span>
              </div>
              <a href="#proposals" className="btn-terracotta py-2 px-4 text-xs">
                <span>View Proposals</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
