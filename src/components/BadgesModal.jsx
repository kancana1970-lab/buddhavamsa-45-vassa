import { useState, useEffect } from 'react';
import vassaData from '../data/vassaData.json';

const BadgesModal = ({ 
  isOpen, 
  setIsOpen, 
  unlockedVassaIds, 
  completedVassaIds,
  totalVassas 
}) => {
  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('buddhavamsa_progress');
    if (saved) {
      const progress = JSON.parse(saved);
      if (progress.unlockedVassaIds) unlockedVassaIds.current = progress.unlockedVassaIds;
      if (progress.completedVassaIds) completedVassaIds.current = progress.completedVassaIds;
    }
  }, [unlockedVassaIds, completedVassaIds]);

  useEffect(() => {
    // Save progress to localStorage on changes
    const saved = {
      unlockedVassaIds: Array.from(unlockedVassaIds.current),
      completedVassaIds: Array.from(completedVassaIds.current)
    };
    localStorage.setItem('buddhavamsa_progress', JSON.stringify(saved));
  }, [unlockedVassaIds, completedVassaIds]);

  const vassa = vassaData.find(v => unlockedVassaIds.current.includes(v.vassa_number) || completedVassaIds.current.includes(v.vassa_number));

  if (!vassa) {
    return (
      <div className="p-6 text-center">
        <p className="text-marron">No badges earned yet.</p>
      </div>
    );
  }

  const badgeName = vassa.badge_name;
  const isCompleted = completedVassaIds.current.includes(vassa.vassa_number);
  const isUnlocked = unlockedVassaIds.current.includes(vassa.vassa_number) && !isCompleted;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-parchment maroon w-full max-w-md rounded-lg border border-gold/20 p-8 transform scale-105">
        <h2 className="text-2xl font-bold maroon text-center mb-6">
          {isCompleted ? 'Badge Unlocked!' : 'Earn Your Badge'}
        </h2>
        
        {isUnlocked && (
          <div className="mb-6 p-4 bg-gold/10 maroon/5 rounded border border-gold/20">
            <p className="text-gold text-lg font-medium mb-2">
              {vassa.title}: {badge_name}
            </p>
            <p className="text-marron text-sm">
              {vassa.story_scenes?.[0]?.narrative || 'Complete the story to earn this badge.'}
            </p>
          </div>
        )}

        {!isCompleted && (
          <div>
            <p className="text-marron text-sm mb-4">
              Complete the Vassa story and quiz to unlock the badge.
            </p>
            <button
              onClick={() => setIsOpen(false)}
              className="w-full py-3 bg-gold text-maroon font-medium rounded hover:bg-gold/90 transition-colors mb-4"
            >
              Close
            </button>
          </div>
        )}

        {isCompleted && (
          <div className="mt-6 p-4 bg-gold/20 maroon/5 rounded border border-gold">
            <p className="text-gold text-semibold mb-2">
              ✓ {badge_name} - Earned!
            </p>
            <p className="text-marron text-xs">
              {vassa.title} - {vassa.location_mm}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BadgesModal;
