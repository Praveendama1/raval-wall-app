import React, { useState, useRef } from 'react';
import { Sliders, Sparkles, Layers, CheckCircle2 } from 'lucide-react';

export default function WallComparisonSlider() {
  const [sliderPos, setSliderPos] = useState(50);
  const isDragging = useRef(false);
  const containerRef = useRef(null);

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 0) percentage = 0;
    if (percentage > 100) percentage = 100;
    setSliderPos(percentage);
  };

  const handleMouseDown = (e) => {
    isDragging.current = true;
    handleMove(e.clientX);
  };

  const handleMouseMove = (e) => {
    if (isDragging.current) {
      handleMove(e.clientX);
    }
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  const handleTouchMove = (e) => {
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  return (
    <section id="comparison" className="py-20 relative bg-[#0f1217] border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/40 text-amber-300 text-xs font-mono uppercase tracking-widest">
            <Sliders className="w-3.5 h-3.5 text-cyan-400" />
            <span>Interactive Before / After Split View</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Visual Wall Transformation
          </h2>
          <p className="text-gray-400 font-serif max-w-xl mx-auto text-sm sm:text-base">
            Drag the cyan slider handles horizontally to compare the raw brick friction wall against the green vertical sanctuary concept.
          </p>
        </div>

        {/* Interactive Split Image Slider Container */}
        <div 
          ref={containerRef}
          className="slider-container relative select-none cursor-ew-resize"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchMove={handleTouchMove}
        >
          {/* AFTER Image (Background) */}
          <img
            src="https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=1600&q=85"
            alt="Transformed Raval Vertical Forest"
            className="slider-after-img"
          />
          <div className="absolute top-4 right-4 z-20 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-300 font-mono text-xs font-bold">
            AFTER: Vertical Botanical Sanctuary
          </div>

          {/* BEFORE Image (Clipped Overlay) */}
          <div 
            className="slider-before-container"
            style={{ width: `${sliderPos}%` }}
          >
            <img
              src="https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1600&q=85"
              alt="Raw Brick Wall Division"
              className="slider-before-img w-full h-full"
              style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
            />
            <div className="absolute top-4 left-4 z-20 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-500/50 text-amber-300 font-mono text-xs font-bold">
              BEFORE: Cracked Industrial Brick Wall
            </div>
          </div>

          {/* Divider Line & Draggable Handle */}
          <div 
            className="slider-divider"
            style={{ left: `${sliderPos}%` }}
          >
            <div className="slider-handle">
              <Sliders className="w-5 h-5" />
            </div>
          </div>

        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-5 rounded-2xl glass-panel space-y-2">
            <div className="flex items-center gap-2 text-amber-400 font-mono text-xs font-bold uppercase">
              <CheckCircle2 className="w-4 h-4" />
              <span>Acoustic Damping</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Hydroponic soil layers absorb street traffic echoes by up to 14 decibels.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-2">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase">
              <CheckCircle2 className="w-4 h-4" />
              <span>Micro-Climate Cooling</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Plant transpiration lowers ambient brick surface temperatures by 6°C during Barcelona summer heatwaves.
            </p>
          </div>

          <div className="p-5 rounded-2xl glass-panel space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 font-mono text-xs font-bold uppercase">
              <CheckCircle2 className="w-4 h-4" />
              <span>Solar Illumination</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">
              Integrated photo-luminescent ceramic tiles glow for 8 hours after sunset, enhancing pedestrian alley safety.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
