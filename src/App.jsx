import { useState, useEffect } from 'react';
import vassaData from './data/vassaData.json';
import Header from './components/Header';
import MapView from './components/MapView';
import StoryView from './components/StoryView';
import BadgesModal from './components/BadgesModal';
import './index.css';

const App = () => {
  // State: current view
  const [currentView, setCurrentView] = useState('map');
  const [currentVassa, setCurrentVassa] = useState(1);
  const [listView, setListView] = useState(false);

  // State: progress - which Vassa are unlocked/completed
  const [unlockedVassaIds, setUnlockedVassaIds] = useState(() => {
    const saved = localStorage.getItem('buddhavamsa_unlocked');
    return saved ? JSON.parse(saved) : [1]; // Vassa 1 starts unlocked
  });
  const [completedVassaIds, setCompletedVassaIds] = useState(() => {
    const saved = localStorage.getItem('buddhavamsa_completed');
    return saved ? JSON.parse(saved) : [];
  });
  const totalVassas = vassaData.length;

  // Save progress to localStorage
  useEffect(() => {
    localStorage.setItem('buddhavamsa_unlocked', JSON.stringify(unlockedVassaIds));
    localStorage.setItem('buddhavamsa_completed', JSON.stringify(completedVassaIds));
  }, [unlockedVassaIds, completedVassaIds]);

  // Handle Vassa pin click from Map View
  const handleVassaClick = (vassaNumber) => {
    // Only allow clicking unlocked or completed Vassa
    const isUnlocked = unlockedVassaIds.includes(vassaNumber);
    const isCompleted = completedVassaIds.includes(vassaNumber);

    if (isUnlocked || isCompleted) {
      setCurrentVassa(vassaNumber);
      setCurrentView('story');
    }
  };

  // Progress calculation
  const progress = completedVassaIds.length;

  // Badges button click
  const handleBadgesClick = () => {
    setCurrentView('badges');
  };

  // Close badges modal
  const handleCloseBadges = () => {
    setCurrentView('map');
  };

  return (
    <div className="min-h-screen bg-parchment">
      <Header
        currentVassa={currentVassa}
        setCurrentVassa={setCurrentVassa}
        progress={progress}
        totalVassas={totalVassas}
        badgesClicked={handleBadgesClick}
      />

      {currentView === 'map' && (
        <MapView
          currentVassa={currentVassa}
          setCurrentVassa={setCurrentVassa}
          unlockedVassaIds={unlockedVassaIds}
          setUnlockedVassaIds={setUnlockedVassaIds}
          completedVassaIds={completedVassaIds}
          setCompletedVassaIds={setCompletedVassaIds}
          listView={listView}
          setListView={setListView}
        />
      )}

      {currentView === 'story' && (
        <StoryView
          currentVassa={currentVassa}
          setCurrentView={setCurrentView}
          unlockedVassaIds={unlockedVassaIds}
          setUnlockedVassaIds={setUnlockedVassaIds}
          completedVassaIds={completedVassaIds}
          setCompletedVassaIds={setCompletedVassaIds}
        />
      )}

      {currentView === 'badges' && (
        <BadgesModal
          isOpen={currentView === 'badges'}
          setIsOpen={handleCloseBadges}
          unlockedVassaIds={unlockedVassaIds}
          setUnlockedVassaIds={setUnlockedVassaIds}
          completedVassaIds={completedVassaIds}
          setCompletedVassaIds={setCompletedVassaIds}
          totalVassas={totalVassas}
        />
      )}
    </div>
  );
};

export default App;
