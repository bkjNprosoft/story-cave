import React from 'react';
import { motion } from 'motion/react';
import { Flame } from 'lucide-react';

interface TorchProps {
  position: { x: number; y: number };
}

const Torch: React.FC<TorchProps> = ({ position }) => {
  return (
    <div 
      className="absolute z-10 flex items-center justify-center pointer-events-none"
      style={{ left: position.x, top: position.y }}
    >
      {/* Dynamic Light Source (The "Light" hitting the walls) */}
      <motion.div
        animate={{ 
          scale: [1, 1.15, 0.95, 1.1, 1],
          opacity: [0.4, 0.6, 0.45, 0.7, 0.4]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute w-[768px] h-[768px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(251, 146, 60, 0.4) 0%, rgba(251, 146, 60, 0.1) 50%, transparent 80%)',
          filter: 'blur(40px)',
          mixBlendMode: 'screen'
        }}
      />

      {/* Core Glow (Right at the torch) */}
      <motion.div
        animate={{ 
          scale: [1, 1.3, 1],
          opacity: [0.6, 1, 0.6]
        }}
        transition={{ 
          duration: 0.2, 
          repeat: Infinity, 
          ease: "steps(3)" // Rapid flicker
        }}
        className="absolute w-12 h-12 rounded-full"
        style={{
          background: 'radial-gradient(circle, #fb923c 0%, transparent 80%)',
          filter: 'blur(5px)'
        }}
      />

      {/* Torch Icon / Flame */}
      <div className="relative flex items-center justify-center">
        {/* Shadow of the flame */}
        <Flame className="text-orange-950 absolute top-1 left-0.5 scale-110 blur-[1px]" size={24} />
        
        {/* Animated Flame */}
        <motion.div
          animate={{ 
            y: [0, -3, 0],
            scaleY: [1, 1.2, 1],
            scaleX: [1, 0.9, 1.1, 1],
            color: ['#fdba74', '#fb923c', '#f97316', '#fdba74']
          }}
          transition={{ 
            duration: 0.6, 
            repeat: Infinity, 
            ease: "linear" 
          }}
        >
          <Flame size={24} fill="currentColor" className="drop-shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
        </motion.div>
      </div>
    </div>
  );
};

export default Torch;
