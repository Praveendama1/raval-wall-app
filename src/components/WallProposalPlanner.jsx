import React, { useState } from 'react';
import { PlusCircle, Sparkles, CheckCircle2, TreePine } from 'lucide-react';
import { RAVAL_WALL_ZONES, TRANSFORMATION_TYPES } from '../data/ravalData';

export default function WallProposalPlanner({ onSubmitProposal, onClose }) {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [targetLocation, setTargetLocation] = useState(RAVAL_WALL_ZONES[0].name);
  const [typeId, setTypeId] = useState(TRANSFORMATION_TYPES[0].id);
  const [budget, setBudget] = useState('€15,000');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !author || !desc) return;

    const selectedType = TRANSFORMATION_TYPES.find(t => t.id === typeId) || TRANSFORMATION_TYPES[0];

    const newProp = {
      id: 'prop-' + Date.now(),
      title,
      author: `${author} (Citizen Creator)`,
      location: targetLocation,
      votes: 1,
      tag: selectedType.name,
      status: 'In Review',
      budget,
      desc
    };

    onSubmitProposal(newProp);
    if (onClose) onClose();
  };

  return (
    <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-amber-500/30 space-y-6 shadow-2xl">
      
      <div className="flex items-center justify-between border-b border-white/10 pb-4">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-terracotta/20 border border-terracotta text-terracotta">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-2xl font-display font-bold text-white">Submit El Raval Wall Proposal</h3>
            <p className="text-xs text-gray-400 font-mono">Citizen-led Urban Regeneration</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5 text-sm">
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-mono uppercase text-gray-300">Proposal Title:</label>
            <input
              type="text"
              placeholder="e.g. Hydroponic Jasmine Wall..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-terracotta"
              required
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-mono uppercase text-gray-300">Your Name / Organization:</label>
            <input
              type="text"
              placeholder="e.g. Maria Soler..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-terracotta"
              required
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label className="block text-xs font-mono uppercase text-gray-300">Target Wall Location:</label>
            <select
              value={targetLocation}
              onChange={(e) => setTargetLocation(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slateBg border border-white/10 text-white focus:outline-none focus:border-terracotta"
            >
              {RAVAL_WALL_ZONES.map(z => (
                <option key={z.id} value={z.name}>{z.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-mono uppercase text-gray-300">Estimated Budget Goal:</label>
            <input
              type="text"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-terracotta"
              required
            />
          </div>
        </div>

        {/* Transformation Type Picker */}
        <div className="space-y-2">
          <label className="block text-xs font-mono uppercase text-gray-300">Transformation Type:</label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {TRANSFORMATION_TYPES.map(t => (
              <div
                key={t.id}
                onClick={() => setTypeId(t.id)}
                className={`p-3 rounded-xl border cursor-pointer transition-all ${
                  typeId === t.id
                    ? 'bg-emerald-950/60 border-emerald-500 text-white shadow-md'
                    : 'bg-white/5 border-white/10 text-gray-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-xs">
                  <span>{t.icon}</span>
                  <span>{t.name}</span>
                </div>
                <div className="text-[11px] text-gray-400 mt-0.5">{t.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-xs font-mono uppercase text-gray-300">Proposal Description & Impact:</label>
          <textarea
            rows="3"
            placeholder="Explain how this wall renewal improves neighborhood green space, acoustics, or community safety..."
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-terracotta"
            required
          />
        </div>

        <button type="submit" className="w-full btn-terracotta py-3 font-bold text-sm">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span>Publish Citizen Proposal</span>
        </button>

      </form>

    </div>
  );
}
