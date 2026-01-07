
import React, { useState } from 'react';
import { MOCK_PARCELS } from './constants';
import { LandParcel } from './types';
import MapMock from './components/MapMock';
import ExplainabilityPanel from './components/ExplainabilityPanel';

const App: React.FC = () => {
  const [selectedParcelId, setSelectedParcelId] = useState<string | null>(null);
  const [showExplainability, setShowExplainability] = useState(false);

  const selectedParcel = MOCK_PARCELS.find(p => p.id === selectedParcelId) || null;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-slate-50">
      {/* Navigation Header */}
      <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0 z-30">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg shadow-indigo-200">
            <i className="fas fa-layer-group text-lg"></i>
          </div>
          <h1 className="text-xl font-bold text-slate-800 tracking-tight">
            Plan-AI<span className="text-indigo-600 italic"> Governance Lab</span>
          </h1>
        </div>
        
        <div className="flex items-center gap-6">
          <nav className="hidden md:flex items-center gap-6 text-sm font-semibold text-slate-600">
            <a href="#" className="text-indigo-600">Discover</a>
            <a href="#" className="hover:text-indigo-600">Portfolio</a>
            <a href="#" className="hover:text-indigo-600">Planning</a>
            <a href="#" className="hover:text-indigo-600">Reporting</a>
          </nav>
          <div className="w-px h-6 bg-slate-200"></div>
          <button className="flex items-center gap-2 bg-slate-800 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-700 transition-colors">
            <i className="fas fa-plus"></i>
            New Search
          </button>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden relative">
        {/* Sidebar Site List */}
        <aside className="w-80 bg-white border-r border-slate-200 flex flex-col shrink-0">
          <div className="p-4 border-b border-slate-100">
            <div className="relative">
              <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm"></i>
              <input 
                type="text" 
                placeholder="Search parcels..." 
                className="w-full bg-slate-100 rounded-lg py-2 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {MOCK_PARCELS.map((p) => (
              <button
                key={p.id}
                onClick={() => setSelectedParcelId(p.id)}
                className={`w-full p-4 border-b border-slate-50 flex flex-col gap-2 text-left transition-colors ${
                  selectedParcelId === p.id ? 'bg-indigo-50/50 border-l-4 border-l-indigo-600' : 'hover:bg-slate-50'
                }`}
              >
                <div className="flex justify-between items-start">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest">{p.status}</span>
                  <div className="flex items-center gap-1 text-slate-400 text-[10px]">
                    <i className="fas fa-expand"></i>
                    {p.size}
                  </div>
                </div>
                <h3 className="font-bold text-slate-800 line-clamp-1">{p.name}</h3>
                <div className="flex items-center justify-between mt-2">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-2 bg-slate-200 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${p.aiScore > 75 ? 'bg-emerald-500' : p.aiScore > 50 ? 'bg-amber-500' : 'bg-rose-500'}`} 
                        style={{ width: `${p.aiScore}%` }}
                      ></div>
                    </div>
                    <span className="text-xs font-bold text-slate-600">{p.aiScore}%</span>
                  </div>
                  <i className="fas fa-chevron-right text-slate-300 text-xs"></i>
                </div>
              </button>
            ))}
          </div>
        </aside>

        {/* Map Area */}
        <div className="flex-1 p-6 relative">
          <MapMock 
            parcels={MOCK_PARCELS} 
            selectedId={selectedParcelId} 
            onSelect={setSelectedParcelId} 
          />

          {/* Overlay Info Card */}
          {selectedParcel && (
            <div className="absolute bottom-10 left-10 w-[340px] bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
              <div className="p-5">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-800">{selectedParcel.name}</h2>
                    <p className="text-sm text-slate-500 flex items-center gap-1">
                      <i className="fas fa-map-marker-alt text-indigo-400"></i>
                      {selectedParcel.location}
                    </p>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-black text-indigo-600">{selectedParcel.aiScore}%</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter leading-none">AI Score</span>
                  </div>
                </div>
                <p className="text-xs text-slate-600 line-clamp-2 mb-6">
                  {selectedParcel.description}
                </p>
                <div className="flex gap-3">
                  <button className="flex-1 bg-indigo-600 text-white font-bold text-sm py-2.5 rounded-xl shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all flex items-center justify-center gap-2">
                    <i className="fas fa-file-invoice"></i>
                    Appraise
                  </button>
                  <button 
                    onClick={() => setShowExplainability(true)}
                    className="flex-1 bg-white border-2 border-slate-100 text-slate-700 font-bold text-sm py-2.5 rounded-xl hover:border-indigo-200 hover:text-indigo-600 transition-all flex items-center justify-center gap-2"
                  >
                    <i className="fas fa-eye"></i>
                    How?
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Explainability Panel Backdrop & Overlay */}
        {showExplainability && selectedParcel && (
          <>
            <div 
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-40 animate-in fade-in duration-300" 
              onClick={() => setShowExplainability(false)}
            />
            <ExplainabilityPanel 
              parcel={selectedParcel} 
              onClose={() => setShowExplainability(false)} 
            />
          </>
        )}
      </main>

      {/* Persistent Call to Action Footer (Mobile/Quick Access) */}
      <footer className="h-12 bg-white border-t border-slate-200 flex items-center justify-between px-6 shrink-0 z-30 md:hidden">
        <button className="text-indigo-600 flex flex-col items-center gap-0.5">
          <i className="fas fa-search text-lg"></i>
          <span className="text-[10px] font-bold">Search</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-0.5">
          <i className="fas fa-heart text-lg"></i>
          <span className="text-[10px] font-bold">Saved</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-0.5">
          <i className="fas fa-chart-line text-lg"></i>
          <span className="text-[10px] font-bold">Insights</span>
        </button>
        <button className="text-slate-400 flex flex-col items-center gap-0.5">
          <i className="fas fa-cog text-lg"></i>
          <span className="text-[10px] font-bold">Settings</span>
        </button>
      </footer>
    </div>
  );
};

export default App;
