
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import FireworkEffect from './FireworkEffect';

const Celebration: React.FC = () => {
  const [showSubText, setShowSubText] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setShowSubText(true), 2500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative w-full h-full flex flex-col items-center justify-center bg-[#fafafa] text-slate-800 overflow-hidden">
      {/* Background Atmosphere - Soft White/Pink Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-rose-50 via-white to-pink-50 opacity-80"></div>
      
      {/* Dynamic Fireworks Component - Configured for light background in its own file */}
      <FireworkEffect isLightMode={true} />

      <motion.div
        initial={{ opacity: 0, scale: 0.8, y: 50 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="z-20 text-center px-4"
      >
        <motion.h1 
          className="text-6xl md:text-9xl font-elegant text-transparent bg-clip-text bg-gradient-to-r from-pink-600 via-rose-500 to-purple-700 mb-2 tracking-tighter"
          style={{ filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.1))' }}
          animate={{ 
            filter: [
              "drop-shadow(0 4px 6px rgba(219,39,119,0.2))", 
              "drop-shadow(0 10px 15px rgba(219,39,119,0.4))", 
              "drop-shadow(0 4px 6px rgba(219,39,119,0.2))"
            ] 
          }}
          transition={{ duration: 3, repeat: Infinity }}
        >
          Happy New Year
        </motion.h1>

        {/* The word Victoria - Deepened for contrast */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.5 }}
          className="mb-8"
        >
          <span className="text-4xl md:text-6xl font-romantic text-pink-600 drop-shadow-[0_2px_4px_rgba(255,255,255,0.8)]">
            Victoria
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={showSubText ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 1.5 }}
          className="space-y-4"
        >
          <p className="text-2xl md:text-4xl font-romantic text-rose-800 italic">
            "May your year be bright and happy"
          </p>
          <div className="flex justify-center items-center space-x-4">
            <motion.span 
              animate={{ scale: [1, 1.3, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="text-pink-500 text-3xl"
            >
              ❤️
            </motion.span>
            <motion.span 
              animate={{ scale: [1, 1.3, 1] }} 
              transition={{ repeat: Infinity, duration: 1.5, delay: 0.75 }}
              className="text-pink-500 text-3xl"
            >
              ❤️
            </motion.span>
          </div>
        </motion.div>
      </motion.div>

      {/* Floating sparkles - Darker/more colored for light mode */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(25)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-pink-400 rounded-full opacity-40"
            initial={{ 
              x: Math.random() * window.innerWidth, 
              y: Math.random() * (window.innerHeight + 200),
              scale: Math.random() 
            }}
            animate={{ 
              y: [null, -200], 
              opacity: [0.4, 0],
              scale: [Math.random(), 0]
            }}
            transition={{ 
              duration: 3 + Math.random() * 5, 
              repeat: Infinity, 
              delay: Math.random() * 5 
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Celebration;
