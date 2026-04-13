import React from 'react';
import { User } from 'lucide-react';

interface CharacterProps {
  position: { x: number; y: number };
  direction: 'up' | 'down' | 'left' | 'right' | 'nw' | 'ne' | 'sw' | 'se';
  hasFlashlight: boolean; // 후레쉬 보유 여부 추가
}

const Character: React.FC<CharacterProps> = ({ position, direction, hasFlashlight }) => {
  // 8방향 지시계 위치 매핑
  const indicatorStyles: Record<string, string> = {
    up: '-top-1.5 left-1/2 -translate-x-1/2',
    down: '-bottom-1.5 left-1/2 -translate-x-1/2',
    left: '-left-1.5 top-1/2 -translate-y-1/2',
    right: '-right-1.5 top-1/2 -translate-y-1/2',
    nw: '-top-0.5 -left-0.5',
    ne: '-top-0.5 -right-0.5',
    sw: '-bottom-0.5 -left-0.5',
    se: '-bottom-0.5 -right-0.5',
  };

  return (
    <div
      className="absolute w-12 h-12 flex items-center justify-center bg-blue-700 rounded-sm border-[3px] border-blue-400/30 pixel-art shadow-[0_5px_30px_rgba(0,0,0,0.8)] z-20"
      style={{ 
        left: position.x, 
        top: position.y,
      }}
    >
      <User className="text-white drop-shadow-lg" size={28} />
      
      {/* Direction Indicator - Only show when player has flashlight */}
      {hasFlashlight && (
        <div className={`absolute w-3 h-3 bg-yellow-400 rounded-full shadow-[0_0_10px_rgba(250,204,21,1)] border border-yellow-600 ${
          indicatorStyles[direction] || indicatorStyles.right
        }`} />
      )}
    </div>
  );
};

export default Character;
