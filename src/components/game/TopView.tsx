import React, { useEffect, useRef } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { MapPin, Package } from 'lucide-react';
import { CollisionManager } from '../../utils/CollisionManager';
import { useControls } from '../../hooks/useControls';
import { 
  WORLD_WIDTH, 
  WORLD_HEIGHT, 
  FINAL_OBJ_POS, 
  SPAWN_BOX_POS, 
  TORCH_POSITIONS,
  VIEWPORT_WIDTH, 
  VIEWPORT_HEIGHT,
  INTERACTION_DISTANCE
} from '../../utils/constants';
import Character from './Character';
import InteractiveObject from './InteractiveObject';
import Torch from './Torch';
import MiniMap from '../ui/MiniMap';
import FogOfWar from './FogOfWar';

const TopView: React.FC = () => {
  const { position, direction, setViewMode, inventory } = useGameStore();
  const containerRef = useRef<HTMLDivElement>(null);

  const hasFlashlight = inventory.includes('flashlight');

  // 카메라 오프셋
  const cameraX = -position.x + VIEWPORT_WIDTH / 2;
  const cameraY = -position.y + VIEWPORT_HEIGHT / 2;

  // 상호작용 거리 계산
  const distToFinal = Math.hypot(position.x - (FINAL_OBJ_POS.x - 24), position.y - (FINAL_OBJ_POS.y - 12));
  const distToBox = Math.hypot(position.x - (SPAWN_BOX_POS.x - 24), position.y - (SPAWN_BOX_POS.y - 12));
  
  const isNearFinal = distToFinal < INTERACTION_DISTANCE;
  const isNearBox = distToBox < INTERACTION_DISTANCE;

  useControls({ 
    containerRef, 
    cameraX, 
    cameraY, 
    isNearFinal, 
    isNearBox 
  });

  useEffect(() => {
    CollisionManager.init('/map-mask.png', WORLD_WIDTH, WORLD_HEIGHT);
  }, []);

  return (
    <div 
      ref={containerRef} 
      className="relative w-[800px] h-[600px] mx-auto mt-2 shadow-[0_0_120px_rgba(0,0,0,1)] overflow-hidden cursor-crosshair border border-slate-800 rounded-lg"
      style={{ backgroundColor: '#050505' }}
    >
      {/* World Map Layer */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translate(${cameraX}px, ${cameraY}px)` }}
      >
        <div 
          className="absolute w-[8000px] h-[4000px]"
          style={{
            backgroundImage: `url('/cave-map.png')`,
            backgroundSize: '100% 100%',
            backgroundRepeat: 'no-repeat',
            backgroundColor: '#d6c8b1',
          }}
        />

        <div 
          className="absolute w-[8000px] h-[4000px] pointer-events-none"
          style={{ backgroundColor: 'rgba(0,0,0,0.3)', mixBlendMode: 'multiply' }}
        />

        <InteractiveObject 
          position={FINAL_OBJ_POS}
          icon={MapPin}
          isNearby={isNearFinal}
          onClick={() => setViewMode('first-person', 'ancient-chamber')}
          activeColor="text-amber-500"
          inactiveColor="text-amber-900/40"
          glowColor="drop-shadow-[0_0_20px_rgba(245,158,11,0.8)]"
        />

        <InteractiveObject 
          position={SPAWN_BOX_POS}
          icon={Package}
          isNearby={isNearBox}
          onClick={() => setViewMode('first-person', 'wooden-crate')}
          activeColor="text-amber-700"
          inactiveColor="text-amber-900/30"
          glowColor="drop-shadow-[0_0_15px_rgba(120,53,15,0.6)]"
        />

        {TORCH_POSITIONS.map((pos, idx) => (
          <Torch key={`torch-${idx}`} position={pos} />
        ))}

        <Character position={position} direction={direction} hasFlashlight={hasFlashlight} />
      </div>

      {/* --- New Canvas Fog of War Layer --- */}
      <FogOfWar 
        playerPosition={position}
        direction={direction}
        cameraX={cameraX}
        cameraY={cameraY}
        hasFlashlight={hasFlashlight}
      />

      <MiniMap playerPosition={position} />

      <div className="absolute top-6 right-6 flex flex-col items-end gap-1 z-50">
        <div className="text-[10px] font-mono text-amber-500/80 bg-black/60 px-2 py-1 rounded border border-amber-500/20 backdrop-blur-sm shadow-xl">
          X: {Math.round(position.x)} Y: {Math.round(position.y)}
        </div>
      </div>
    </div>
  );
};

export default TopView;
