import React, { useEffect, useRef } from 'react';
import { VIEWPORT_WIDTH, VIEWPORT_HEIGHT, TORCH_POSITIONS } from '../../utils/constants';

interface FogOfWarProps {
  playerPosition: { x: number; y: number };
  direction: 'up' | 'down' | 'left' | 'right' | 'nw' | 'ne' | 'sw' | 'se';
  cameraX: number;
  cameraY: number;
  hasFlashlight: boolean;
}

const FogOfWar: React.FC<FogOfWarProps> = ({ 
  direction, 
  cameraX, 
  cameraY, 
  hasFlashlight 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const stateRef = useRef({ direction, cameraX, cameraY, hasFlashlight });
  
  useEffect(() => {
    stateRef.current = { direction, cameraX, cameraY, hasFlashlight };
  }, [direction, cameraX, cameraY, hasFlashlight]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;

    const draw = (time: number) => {
      const { direction: currentDir, cameraX: curCamX, cameraY: curCamY, hasFlashlight: hasLight } = stateRef.current;

      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.95)';
      ctx.fillRect(0, 0, VIEWPORT_WIDTH, VIEWPORT_HEIGHT);

      ctx.globalCompositeOperation = 'destination-out';

      const pX = 424; 
      const pY = 324;
      
      const pGradient = ctx.createRadialGradient(pX, pY, 0, pX, pY, 80);
      pGradient.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      pGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = pGradient;
      ctx.beginPath();
      ctx.arc(pX, pY, 80, 0, Math.PI * 2);
      ctx.fill();

      if (hasLight) {
        ctx.save();
        ctx.translate(pX, pY);
        
        const angles = { 
          right: 0, 
          se: Math.PI / 4,
          down: Math.PI / 2, 
          sw: (Math.PI * 3) / 4,
          left: Math.PI, 
          nw: -(Math.PI * 3) / 4,
          up: -Math.PI / 2,
          ne: -Math.PI / 4
        };
        ctx.rotate(angles[currentDir]);

        const beamGradient = ctx.createRadialGradient(0, 0, 0, 0, 0, 220);
        beamGradient.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
        beamGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = beamGradient;

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, 220, -Math.PI / 8, Math.PI / 8);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // --- 횃불 조명 (일렁이는 효과 추가) ---
      // 0.7 + 0.3 * sin(...) -> 0.95 (95%) ~ 1.0 (100%) 범위
      const pulseFactor = 0.95 + Math.sin(time / 600) * 0.05;
      const torchRadius = 120 * pulseFactor;

      TORCH_POSITIONS.forEach(pos => {
        const screenX = pos.x + curCamX + 12;
        const screenY = pos.y + curCamY + 12;
        
        const tGradient = ctx.createRadialGradient(screenX, screenY, 0, screenX, screenY, torchRadius);
        tGradient.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
        tGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = tGradient;
        ctx.beginPath();
        ctx.arc(screenX, screenY, torchRadius, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    animationFrameId = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={VIEWPORT_WIDTH}
      height={VIEWPORT_HEIGHT}
      className="absolute inset-0 z-50 pointer-events-none mix-blend-multiply"
    />
  );
};

export default FogOfWar;
