import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { useGameStore } from '../../store/useGameStore';
import { ChevronLeft, MessageSquare, Package, MapPin, Zap } from 'lucide-react';

const FirstPersonView: React.FC = () => {
  const { selectedObject, resetView, inventory, addItem } = useGameStore();
  
  const isBox = selectedObject === 'wooden-crate';
  const hasFlashlight = inventory.includes('flashlight');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => { 
      if (e.key === 'Escape') resetView(); 
      if (e.key === ' ' && isBox && !hasFlashlight) {
        addItem('flashlight');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [resetView, addItem, isBox, hasFlashlight]);

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }} 
      className="fixed inset-0 bg-black z-[100] flex flex-col items-center justify-center p-8"
    >
      <button onClick={resetView} className="absolute top-8 left-8 flex items-center text-slate-400 hover:text-white transition-colors gap-2 font-mono uppercase tracking-widest text-xs">
        <ChevronLeft size={20} /> exit investigation
      </button>
      
      <div className="relative group">
        <div className="w-80 h-80 bg-slate-900 border-4 border-amber-900/50 rounded-full flex items-center justify-center mb-10 shadow-[0_0_100px_rgba(146,64,14,0.2)]">
          {isBox ? (
            <Package className="text-amber-800 w-40 h-40 drop-shadow-[0_0_30px_rgba(146,64,14,0.4)]" />
          ) : (
            <MapPin className="text-amber-600 w-40 h-40 drop-shadow-[0_0_30px_rgba(217,119,6,0.4)]" />
          )}
        </div>

        {/* Item inside the box */}
        {isBox && !hasFlashlight && (
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            className="absolute -bottom-4 -right-4 bg-amber-600 p-4 rounded-full cursor-pointer hover:bg-amber-500 transition-colors shadow-2xl border-4 border-black"
            onClick={() => addItem('flashlight')}
          >
            <Zap className="text-white w-8 h-8" />
            <div className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap text-[10px] font-black bg-black text-amber-500 px-2 py-1 rounded">GET FLASHLIGHT [SPACE]</div>
          </motion.div>
        )}
      </div>

      <div className="max-w-2xl w-full bg-slate-950 border border-slate-800 p-10 rounded-2xl shadow-2xl text-center">
        <h2 className="text-4xl font-black text-amber-600 mb-6 tracking-tighter uppercase italic">
          {isBox ? 'Wooden Crate' : 'Ancient Discovery'}
        </h2>
        <p className="text-slate-400 leading-relaxed mb-10 font-serif text-lg">
          {isBox ? (
            "낡은 나무 상자입니다. 탐험에 필요한 기본적인 물품들이 들어있었던 것 같지만, 지금은 대부분 비어있습니다. 바닥에 낡은 일기장 한 권이 놓여 있습니다."
          ) : (
            "이곳은 수천 년 동안 봉인되어 있던 동굴의 심층부입니다. 벽면을 가득 채운 고대 문자들이 은은한 빛을 내뿜으며 당신의 존재에 반응하고 있습니다. 이곳에 발을 들인 탐험가는 당신이 처음이 아닐지도 모릅니다."
          )}
        </p>
        
        <div className="border-t border-slate-900 pt-8">
          <div className="flex items-center justify-center gap-3 text-slate-500 mb-6 uppercase tracking-widest text-[10px] font-bold">
            <MessageSquare size={16} /> {isBox ? 'Records in the box' : 'echo of past explorers'}
          </div>
          <div className="bg-slate-900/30 p-4 rounded-xl mb-4 text-sm text-slate-400 italic font-serif">
            {isBox ? '"동굴 안쪽에서 이상한 소리가 들린다. 더 이상 나아가는 건 위험할지도 모른다."' : '"드디어 끝에 도달했다. 하지만 이곳은 시작에 불과했다..."'}
          </div>
          <div className="flex gap-3">
            <input type="text" placeholder="LEAVE YOUR ECHO..." className="flex-1 bg-black border border-slate-800 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-amber-600 transition-all font-mono" />
            <button className="bg-amber-700 hover:bg-amber-600 text-white px-6 py-3 rounded-lg text-xs font-black uppercase tracking-widest transition-all">Etch</button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default FirstPersonView;
