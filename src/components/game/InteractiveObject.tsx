import React from 'react';
import { motion } from 'motion/react';
import { LucideIcon } from 'lucide-react';

interface InteractiveObjectProps {
  position: { x: number; y: number };
  icon: LucideIcon;
  isNearby: boolean;
  onClick: () => void;
  activeColor: string;
  inactiveColor: string;
  glowColor: string;
}

const InteractiveObject: React.FC<InteractiveObjectProps> = ({ 
  position, 
  icon: Icon, 
  isNearby, 
  onClick, 
  activeColor, 
  inactiveColor,
  glowColor 
}) => {
  return (
    <motion.div
      className="absolute z-10"
      style={{ left: position.x - 24, top: position.y - 24 }}
      animate={{
        scale: isNearby ? 1.05 : 1,
        filter: isNearby ? 'brightness(1.5)' : 'brightness(1)'
      }}
      transition={{ duration: 0.2 }}
    >
      <Icon 
        className={`w-12 h-12 cursor-pointer transition-all duration-300 ${
          isNearby 
            ? `${activeColor} ${glowColor}` 
            : `${inactiveColor}`
        }`} 
        onClick={() => isNearby && onClick()}
      />
    </motion.div>
  );
};

export default InteractiveObject;
