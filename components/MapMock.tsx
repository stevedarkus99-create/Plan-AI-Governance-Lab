
import React from 'react';
import { LandParcel } from '../types';

interface MapMockProps {
  parcels: LandParcel[];
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const MapMock: React.FC<MapMockProps> = ({ parcels, selectedId, onSelect }) => {
  return (
    <div className="relative w-full h-full bg-slate-200 overflow-hidden rounded-xl border border-slate-300">
      {/* Abstract Map UI */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute border-slate-400 border-t w-full" style={{ top: `${i * 10}%` }}></div>
        ))}
        {[...Array(20)].map((_, i) => (
          <div key={i} className="absolute border-slate-400 border-l h-full" style={{ left: `${i * 5}%` }}></div>
        ))}
      </div>

      {/* Markers */}
      {parcels.map((p) => {
        // Pseudo coordinates for visual mockup
        const top = (p.coordinates.lat % 1) * 2000 - 400; 
        const left = (p.coordinates.lng % 1) * 3000 + 400; 
        
        const isSelected = selectedId === p.id;
        
        return (
          <button
            key={p.id}
            onClick={() => onSelect(p.id)}
            className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ${
              isSelected ? 'z-20 scale-125' : 'z-10 hover:scale-110'
            }`}
            style={{ top: `${Math.abs(top) % 80 + 10}%`, left: `${Math.abs(left) % 80 + 10}%` }}
          >
            <div className={`relative flex items-center justify-center w-10 h-10 rounded-full border-2 ${
              isSelected ? 'bg-indigo-600 border-white shadow-xl' : 'bg-white border-indigo-600 shadow-md'
            }`}>
              <i className={`fas fa-location-dot ${isSelected ? 'text-white' : 'text-indigo-600'}`}></i>
              <div className={`absolute -bottom-10 whitespace-nowrap px-2 py-1 rounded bg-slate-800 text-white text-[10px] font-bold shadow-sm ${isSelected ? 'block' : 'hidden md:group-hover:block'}`}>
                {p.name}
              </div>
            </div>
          </button>
        );
      })}

      <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-lg shadow-sm border border-slate-200">
        <div className="flex flex-col gap-2 text-[10px] font-semibold text-slate-600">
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-indigo-600 rounded-sm"></div> High Potential</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-amber-500 rounded-sm"></div> Med Potential</div>
          <div className="flex items-center gap-2"><div className="w-3 h-3 bg-rose-500 rounded-sm"></div> Low Potential</div>
        </div>
      </div>
    </div>
  );
};

export default MapMock;
