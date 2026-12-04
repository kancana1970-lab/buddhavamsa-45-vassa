import { useState, useEffect } from 'react';
import vassaData from '../data/vassaData.json';

const MapView = ({ currentVassa, setCurrentVassa, unlockedVassaIds, setUnlockedVassaIds, completedVassaIds, setCompletedVassaIds }) => {
  const totalVassas = vassaData.length;

  // Determine which pins are unlocked/completed
  const pinStates = vassaData.map((vassa, index) => {
    const vassaNum = vassa.vassa_number;
    let state = 'locked';
    if (completedVassaIds.includes(vassaNum)) state = 'completed';
    else if (unlockedVassaIds.includes(vassaNum)) state = 'unlocked';
    return { ...vassa, state };
  });

  return (
    <section className="py-6 sm:py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="relative h-64 sm:h-80 rounded-lg bg-gold/5 maroon/5 border border-gold/20 overflow-hidden mb-6">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <rect width="100" height="100" fill="none" />
            
            <g className="Kingdom">
              <path
                d="M 20 80 Q 30 70 40 75 Q 50 70 60 80 Q 70 85 75 70 Q 80 60 70 50 Q 60 45 50 55 Q 35 55 25 60 Q 15 65 20 80 Z"
                fill="#5B1A18"
                className="group-hover:opacity-80 cursor-pointer"
                onClick={() => handleVassaClick(1)}
              />
              <path
                d="M 50 80 Q 60 70 75 80 Q 85 85 85 65 Q 80 50 70 45 Q 65 40 55 45 Q 45 50 50 65 Z"
                fill="#5B1A18"
                className="group-hover:opacity-80 cursor-pointer"
                onClick={() => handleVassaClick(2)}
              />
              <path
                d="M 75 55 Q 80 45 85 50 Q 90 55 88 65 Q 85 70 80 75 Q 75 80 70 70 Z"
                fill="#5B1A18"
                className="group-hover:opacity-80 cursor-pointer"
                onClick={() => handleVassaClick(3)}
              />
              <path
                d="M 70 40 Q 80 30 85 40 Q 88 50 82 55 Q 78 60 72 55 Q 68 50 70 45 Z"
                fill="#5B1A18"
                className="group-hover:opacity-80 cursor-pointer"
                onClick={() => handleVassaClick(4)}
              />
              <path
                d="M 25 20 Q 35 15 45 22 Q 55 28 52 38 Q 50 45 45 48 Q 40 50 35 45 Z"
                fill="#5B1A18"
                className="group-hover:opacity-80 cursor-pointer"
                onClick={() => handleVassaClick(5)}
              />
            </g>
            
            {/* Vassa Pins */}
            {pinStates.map((vassa, idx) => {
              const { vassa_number, map_coords, title, state, badge_name } = vassa;
              const x = map_coords.x;
              const y = map_coords.y;
              
              const pinColor = state === 'completed' ? 'bg-green-600' : state === 'unlocked' ? 'bg-gold' : 'bg-slate-400';
              const pinRadius = state === 'completed' ? 12 : state === 'unlocked' ? 10 : 8;
              
              return (
                <g key={vassa_number} className="pin-group cursor-pointer">
                  <circle
                    cx={x}
                    cy={y}
                    r={pinRadius}
                    fill={pinColor}
                    className={`
                      ${state === 'unlocked' ? 'opacity-100 transition-transform hover:scale-110' : ''}
                      ${state === 'completed' ? 'opacity-100' : ''}
                      ${state === 'locked' ? 'opacity-50' : ''}
                      transition-all duration-300
                    `}
                    onClick={() => handleVassaClick(vassa_number)}
                  />
                  {state !== 'locked' && (
                    <text
                      x={x}
                      y={y + 18}
                      textAnchor="middle"
                      className="text-xs font-medium maroon"
                    >
                      {vassa_number}
                    </text>
                  )}
                  {state === 'completed' && (
                    <text
                      x={x}
                      y={y - 12}
                      textAnchor="middle"
                      className="text-gold font-bold"
                    >
                      ✓
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="flex flex-col sm:flex-row gap-2 mb-4">
          <button
            onClick={() => setListView(!listView)}
            className={`px-4 py-2 rounded text-sm font-medium ${
              listView ? 'bg-gold text-maroon' : 'text-maroon bg-parchment border border-gold/20'
            } transition-colors`}
          >
            { listView ? 'List View' : 'Map View' }
          </button>
          <span className="text-sm maroon">Toggle view</span>
        </div>

        {listView && (
          <div className="space-y-3">
            {pinStates.map((vassa) => {
              const { vassa_number, title, location_mm, kingdom_mm, state, badge_name } = vassa;
              const isCompleted = completedVassaIds.includes(vassa_number);
              const isUnlocked = unlockedVassaIds.includes(vassa_number);
              
              const itemState = isCompleted ? 'completed' : isUnlocked ? 'unlocked' : 'locked';
              
              return (
                <div
                  key={vassa_number}
                  className={`p-3 rounded-lg transition-colors hover:bg-gold/20 cursor-pointer ${itemState === 'completed' ? 'border-t-2 border-gold' : ''}`}
                  onClick={() => handleVassaClick(vassa_number)}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-marron font-medium">{title}</span>
                    <span className="text-xs gold">{vassa_number}ဝါ</span>
                  </div>
                  <p className="text-xs maroon truncate">
                    {location_mm} - {kingdom_mm}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

export default MapView;
