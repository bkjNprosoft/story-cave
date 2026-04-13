import { create } from 'zustand';
import { CollisionManager } from '../utils/CollisionManager';

interface GameState {
  position: { x: number; y: number };
  direction: 'up' | 'down' | 'left' | 'right' | 'nw' | 'ne' | 'sw' | 'se';
  viewMode: 'topview' | 'first-person';
  selectedObject: string | null;
  inventory: string[];
  move: (dx: number, dy: number, dir: 'up' | 'down' | 'left' | 'right' | 'nw' | 'ne' | 'sw' | 'se') => void;
  setViewMode: (mode: 'topview' | 'first-person', objectId?: string) => void;
  resetView: () => void;
  addItem: (item: string) => void; // 아이템 추가 액션
}

export const useGameStore = create<GameState>((set) => ({
  position: { x: 1000, y: 2000 },
  direction: 'right',
  viewMode: 'topview',
  selectedObject: null,
  inventory: [], // 초기 상태는 비어있음

  move: (dx, dy, dir) => set((state) => {
    const speed = Math.sqrt(dx * dx + dy * dy);
    if (speed === 0) return { direction: dir };

    const padding = 12;
    let curX = state.position.x;
    let curY = state.position.y;

    const checkCollision = (tx: number, ty: number) => {
      const centerX = tx + 24;
      const centerY = ty + 24;
      return (
        !CollisionManager.isWalkable(centerX - padding, centerY - padding) ||
        !CollisionManager.isWalkable(centerX + padding, centerY - padding) ||
        !CollisionManager.isWalkable(centerX - padding, centerY + padding) ||
        !CollisionManager.isWalkable(centerX + padding, centerY + padding)
      );
    };

    let nextX = curX + dx;
    nextX = Math.max(0, Math.min(7952, nextX));
    if (checkCollision(nextX, curY)) {
      nextX = curX;
    }

    let nextY = curY + dy;
    nextY = Math.max(0, Math.min(3952, nextY));
    if (checkCollision(curX, nextY)) {
      nextY = curY;
    }

    if (nextX !== curX && nextY !== curY) {
      if (checkCollision(nextX, nextY)) {
        if (Math.abs(dx) > Math.abs(dy)) {
          nextY = curY;
        } else {
          nextX = curX;
        }
      }
    }

    return {
      position: { x: nextX, y: nextY },
      direction: dir,
    };
  }),

  setViewMode: (mode, objectId) => set({ 
    viewMode: mode, 
    selectedObject: objectId || null 
  }),

  resetView: () => set({ 
    viewMode: 'topview', 
    selectedObject: null 
  }),

  addItem: (item) => set((state) => ({
    inventory: state.inventory.includes(item) ? state.inventory : [...state.inventory, item]
  })),
}));
