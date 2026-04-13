import { AnimatePresence } from 'motion/react';
import { useGameStore } from './store/useGameStore';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';
import TopView from './components/game/TopView';
import FirstPersonView from './components/game/FirstPersonView';

function App() {
  const viewMode = useGameStore((state) => state.viewMode);

  return (
    <div className="min-h-screen bg-[#020202] flex flex-col items-center">
      <Header />

      <main className="relative w-full max-w-6xl px-4">
        <TopView />
        
        <AnimatePresence> 
          {viewMode === 'first-person' && <FirstPersonView />} 
        </AnimatePresence>
      </main>

      <Footer />
    </div>
  );
}

export default App;
