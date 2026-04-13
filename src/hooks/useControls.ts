import { useEffect, useRef } from 'react';
import { useGameStore } from '../store/useGameStore';
import { BASE_SPEED } from '../utils/constants';

interface UseControlsProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  cameraX: number;
  cameraY: number;
  isNearFinal: boolean;
  isNearBox: boolean;
}

export const useControls = ({ containerRef, cameraX, cameraY, isNearFinal, isNearBox }: UseControlsProps) => {
  const { position, direction, move, setViewMode } = useGameStore();
  
  const positionRef = useRef(position);
  positionRef.current = position;
  const directionRef = useRef(direction);
  directionRef.current = direction;
  const targetPosRef = useRef<{ x: number, y: number } | null>(null);
  
  // Camera refs to avoid useEffect re-run
  const cameraXRef = useRef(cameraX);
  cameraXRef.current = cameraX;
  const cameraYRef = useRef(cameraY);
  cameraYRef.current = cameraY;

  // Interaction refs
  const isNearFinalRef = useRef(isNearFinal);
  isNearFinalRef.current = isNearFinal;
  const isNearBoxRef = useRef(isNearBox);
  isNearBoxRef.current = isNearBox;

  useEffect(() => {
    const keysPressed = new Set<string>();
    let animationFrameId: number;

    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.add(e.key.toLowerCase());
      
      if (e.key === ' ') {
        if (isNearFinalRef.current) setViewMode('first-person', 'ancient-chamber');
        else if (isNearBoxRef.current) setViewMode('first-person', 'wooden-crate');
      }

      if (['w','a','s','d','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase())) {
        targetPosRef.current = null;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => keysPressed.delete(e.key.toLowerCase());

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 2 && containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        targetPosRef.current = {
          x: e.clientX - rect.left - cameraXRef.current - 24,
          y: e.clientY - rect.top - cameraYRef.current - 24,
        };
      }
    };

    const handleContextMenu = (e: MouseEvent) => e.preventDefault();

    const update = () => {
      let dx = 0, dy = 0;
      let newDir = directionRef.current;

      const up = keysPressed.has('w') || keysPressed.has('arrowup');
      const down = keysPressed.has('s') || keysPressed.has('arrowdown');
      const left = keysPressed.has('a') || keysPressed.has('arrowleft');
      const right = keysPressed.has('d') || keysPressed.has('arrowright');

      if (up || down || left || right) {
        if (up) dy -= 1;
        if (down) dy += 1;
        if (left) dx -= 1;
        if (right) dx += 1;

        // 8방향 판단
        if (up && left) newDir = 'nw';
        else if (up && right) newDir = 'ne';
        else if (down && left) newDir = 'sw';
        else if (down && right) newDir = 'se';
        else if (up) newDir = 'up';
        else if (down) newDir = 'down';
        else if (left) newDir = 'left';
        else if (right) newDir = 'right';
      } else if (targetPosRef.current) {
        const diffX = targetPosRef.current.x - positionRef.current.x;
        const diffY = targetPosRef.current.y - positionRef.current.y;
        const dist = Math.sqrt(diffX * diffX + diffY * diffY);
        
        if (dist > BASE_SPEED) {
          dx = diffX / dist; dy = diffY / dist;
          newDir = Math.abs(diffX) > Math.abs(diffY) ? (diffX > 0 ? 'right' : 'left') : (diffY > 0 ? 'down' : 'up');
        } else {
          move(diffX, diffY, newDir);
          targetPosRef.current = null;
          animationFrameId = requestAnimationFrame(update);
          return;
        }
      }

      if (dx !== 0 || dy !== 0) {
        const length = Math.sqrt(dx * dx + dy * dy);
        move((dx / length) * BASE_SPEED, (dy / length) * BASE_SPEED, newDir);
      }
      animationFrameId = requestAnimationFrame(update);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('contextmenu', handleContextMenu);
    animationFrameId = requestAnimationFrame(update);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('contextmenu', handleContextMenu);
      cancelAnimationFrame(animationFrameId);
    };
  }, [move, setViewMode, containerRef]); 
};
