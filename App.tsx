
import React, { useState } from 'react';
import { AppState } from './types';
import JourneyMap from './components/JourneyMap';
import Celebration from './components/Celebration';
import { AnimatePresence, motion } from 'framer-motion';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>(AppState.JOURNEY);

  const handleJourneyComplete = () => {
    setState(AppState.TRANSITION);
    setTimeout(() => {
      setState(AppState.CELEBRATION);
    }, 1500);
  };

  return (
    <main className="relative w-screen h-screen bg-[#0a0a0c] overflow-hidden">
      <AnimatePresence mode="wait">
        {state === AppState.JOURNEY && (
          <motion.div
            key="journey"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.1 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="w-full h-full"
          >
            <JourneyMap onComplete={handleJourneyComplete} />
          </motion.div>
        )}

        {state === AppState.CELEBRATION && (
          <motion.div
            key="celebration"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full"
          >
            <Celebration />
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Background ambient light */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-radial-gradient from-pink-500/10 to-transparent"></div>
    </main>
  );
};

export default App;
