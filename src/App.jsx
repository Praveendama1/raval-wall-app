import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WallComparisonSlider from './components/WallComparisonSlider';
import RavalWallMap from './components/RavalWallMap';
import WallProposalPlanner from './components/WallProposalPlanner';
import ProposalGrid from './components/ProposalGrid';
import Footer from './components/Footer';
import { INITIAL_PROPOSALS } from './data/ravalData';

export default function App() {
  const [selectedZone, setSelectedZone] = useState('macba-mural');
  const [proposals, setProposals] = useState(INITIAL_PROPOSALS);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) setReducedMotion(true);
  }, []);

  const handleAddProposal = (newProp) => {
    setProposals([newProp, ...proposals]);
  };

  const handleUpvote = (id) => {
    setProposals(proposals.map(p => {
      if (p.id === id) {
        return { ...p, votes: p.votes + 1 };
      }
      return p;
    }));
  };

  return (
    <div className={`min-h-screen bg-[#0f1217] text-gray-100 ${reducedMotion ? 'reduced-motion' : ''}`}>
      
      {/* Translucent Glass Header */}
      <Navbar
        proposalsCount={proposals.length}
        onOpenPlanner={() => setIsPlannerOpen(true)}
        reducedMotion={reducedMotion}
        onToggleReducedMotion={() => setReducedMotion(!reducedMotion)}
      />

      <main>
        {/* 1. Hero Section */}
        <Hero
          onExploreMap={() => {
            const mapElem = document.getElementById('map');
            if (mapElem) mapElem.scrollIntoView({ behavior: 'smooth' });
          }}
          onOpenPlanner={() => setIsPlannerOpen(true)}
        />

        {/* 2. Interactive Draggable Before / After Wall Split Slider */}
        <WallComparisonSlider />

        {/* 3. Interactive El Raval Wall Friction Map */}
        <RavalWallMap
          selectedZone={selectedZone}
          onSelectZone={setSelectedZone}
        />

        {/* 4. Active Citizen Proposals Grid with Upvoting */}
        <ProposalGrid
          proposals={proposals}
          onUpvoteProposal={handleUpvote}
        />
      </main>

      <Footer />

      {/* Citizen Proposal Wizard Modal */}
      {isPlannerOpen && (
        <div className="modal-overlay" onClick={() => setIsPlannerOpen(false)}>
          <div className="max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <WallProposalPlanner
              onSubmitProposal={handleAddProposal}
              onClose={() => setIsPlannerOpen(false)}
            />
          </div>
        </div>
      )}

    </div>
  );
}
