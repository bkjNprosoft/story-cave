import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Zap } from 'lucide-react';

const Header: React.FC = () => {
  const inventory = useGameStore((state) => state.inventory);

  return (
    <header className="pt-6 pb-2 text-center w-full max-w-4xl flex flex-col items-center">
      <h1 className="text-4xl font-black text-amber-700 tracking-[0.2em] mb-4 drop-shadow-[0_0_20px_rgba(180,83,9,0.2)] italic uppercase">
        Cave Discovery
      </h1>
      
      <div className="flex flex-wrap gap-4 justify-center items-center">
        {/* Controls Guide */}
        <div className="flex gap-3 justify-center text-[9px] font-black text-slate-600 tracking-[0.2em]">
          <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1 rounded-full border border-slate-800/50">
            <span className="flex gap-1"> 
              {['W','A','S','D'].map(k => <kbd key={k} className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400">{k}</kbd>)} 
            </span>
            <span>EXPLORE</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1 rounded-full border border-slate-800/50">
            <kbd className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400">SPACE</kbd>
            <span>INTERACT</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-1 rounded-full border border-slate-800/50">
            <kbd className="bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700 text-slate-400">ESC</kbd>
            <span>BACK</span>
          </div>
        </div>

        {/* Inventory Display */}
        <div className="flex items-center gap-2 bg-black/20 px-4 py-1 rounded-xl border border-white/5 min-h-[36px]">
          <span className="text-[8px] font-black text-slate-700 tracking-[0.2em] uppercase mr-2 border-r border-white/10 pr-2">Items</span>
          {inventory.length === 0 ? (
            <span className="text-[9px] text-slate-800 italic">None</span>
          ) : (
            <div className="flex gap-2">
              {inventory.map((item) => (
                <div key={item} className="group relative">
                  {item === 'flashlight' && (
                    <div className="bg-amber-900/20 p-1.5 rounded-lg border border-amber-700/30 text-amber-600 shadow-[0_0_15px_rgba(180,83,9,0.1)]">
                      <Zap size={14} fill="currentColor" />
                    </div>
                  )}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-black text-amber-500 text-[8px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-tighter pointer-events-none border border-amber-900/50 z-[110]">
                    {item}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
