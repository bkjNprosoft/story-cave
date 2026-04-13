import React from 'react';
import { WORLD_WIDTH, WORLD_HEIGHT, FINAL_OBJ_POS, SPAWN_BOX_POS } from '../../utils/constants';

interface MiniMapProps {
  playerPosition: { x: number; y: number };
}

const MiniMap: React.FC<MiniMapProps> = ({ playerPosition }) => {
  return (
    <div className="absolute bottom-6 right-6 w-48 h-24 bg-slate-900/90 border border-slate-700 rounded-lg p-1.5 z-50 backdrop-blur-md shadow-2xl">
      <div className="relative w-full h-full bg-black/60 overflow-hidden rounded border border-slate-800">
        {/* Player Dot */}
        <div 
          className="absolute w-2 h-2 bg-blue-500 rounded-full shadow-[0_0_8px_blue]" 
          style={{ 
            left: (playerPosition.x / WORLD_WIDTH) * 100 + '%', 
            top: (playerPosition.y / WORLD_HEIGHT) * 100 + '%' 
          }} 
        />
        {/* Objective Dot */}
        <div 
          className="absolute w-2 h-2 bg-amber-500 animate-pulse" 
          style={{ 
            left: (FINAL_OBJ_POS.x / WORLD_WIDTH) * 100 + '%', 
            top: (FINAL_OBJ_POS.y / WORLD_HEIGHT) * 100 + '%' 
          }} 
        />
        {/* Box Dot */}
        <div 
          className="absolute w-1.5 h-1.5 bg-amber-800" 
          style={{ 
            left: (SPAWN_BOX_POS.x / WORLD_WIDTH) * 100 + '%', 
            top: (SPAWN_BOX_POS.y / WORLD_HEIGHT) * 100 + '%' 
          }} 
        />
      </div>
      <div className="text-[9px] text-slate-400 text-center mt-1.5 uppercase tracking-[0.2em] font-black italic">
        Cave Map 8K
      </div>
    </div>
  );
};

export default MiniMap;
