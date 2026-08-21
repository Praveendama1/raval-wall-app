import React from 'react';
import { ThumbsUp, MapPin, Tag, Euro, Sparkles } from 'lucide-react';

export default function ProposalGrid({ proposals, onUpvoteProposal }) {
  return (
    <section id="proposals" className="py-20 relative bg-[#0f1217] border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-mono uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Community Voice & Voting</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
            Active Citizen Wall Proposals
          </h2>
          <p className="text-gray-400 font-serif max-w-xl mx-auto text-sm sm:text-base">
            Review community ideas and cast your vote to fund vertical forest walls and neighborhood art space installations.
          </p>
        </div>

        {/* Proposals Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proposals.map((prop) => (
            <div
              key={prop.id}
              className="glass-panel rounded-3xl border border-white/10 p-6 space-y-4 flex flex-col justify-between hover:border-amber-500/40 transition-all duration-300 shadow-xl"
            >
              
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="stencil-badge text-[10px]">{prop.tag}</span>
                  <span className={`px-2.5 py-0.5 rounded-full font-mono text-[10px] ${
                    prop.status === 'Approved' ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40' :
                    prop.status === 'Community Funded' ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' :
                    'bg-amber-950 text-amber-300 border border-amber-500/40'
                  }`}>
                    {prop.status}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold text-white leading-snug">{prop.title}</h3>
                
                <div className="text-xs text-amber-400 font-mono flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{prop.location}</span>
                </div>

                <p className="text-xs text-gray-300 leading-relaxed font-sans line-clamp-3">
                  {prop.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-gray-400 font-mono">By: {prop.author}</div>
                  <div className="text-xs font-bold text-amber-300 font-mono">Budget: {prop.budget}</div>
                </div>

                {/* Upvote Button */}
                <button
                  onClick={() => onUpvoteProposal(prop.id)}
                  className="btn-terracotta py-2 px-3 text-xs"
                >
                  <ThumbsUp className="w-3.5 h-3.5 fill-white" />
                  <span>{prop.votes} Votes</span>
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
