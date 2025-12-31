
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface JourneyMapProps {
  onComplete: () => void;
}

const JourneyMap: React.FC<JourneyMapProps> = ({ onComplete }) => {
  const [isAnimatingSLtoUG, setIsAnimatingSLtoUG] = useState(false);
  const [isAnimatingUGtoSL, setIsAnimatingUGtoSL] = useState(false);
  const [hasArrivalTriggered, setHasArrivalTriggered] = useState(false);

  // Sri Lanka coordinates
  const sriLanka = { x: 742, y: 295 };
  // Uganda coordinates
  const uganda = { x: 585, y: 275 };

  // Path 1: Sri Lanka -> Uganda (Curves upwards)
  const curve1X = (sriLanka.x + uganda.x) / 2;
  const curve1Y = Math.min(sriLanka.y, uganda.y) - 60;
  const pathSLtoUG = `M ${sriLanka.x} ${sriLanka.y} Q ${curve1X} ${curve1Y} ${uganda.x} ${uganda.y}`;

  // Path 2: Uganda -> Sri Lanka (Curves downwards)
  const curve2X = (sriLanka.x + uganda.x) / 2;
  const curve2Y = Math.max(sriLanka.y, uganda.y) + 60;
  const pathUGtoSL = `M ${uganda.x} ${uganda.y} Q ${curve2X} ${curve2Y} ${sriLanka.x} ${sriLanka.y}`;

  const startJourneySL = () => {
    if (isAnimatingSLtoUG || hasArrivalTriggered) return;
    setIsAnimatingSLtoUG(true);
  };

  const startJourneyUG = () => {
    if (isAnimatingUGtoSL || hasArrivalTriggered) return;
    setIsAnimatingUGtoSL(true);
  };

  const handleArrival = () => {
    if (hasArrivalTriggered) return;
    setHasArrivalTriggered(true);
    // Transition to the celebration after a short pause for the "together" moment
    setTimeout(onComplete, 1500);
  };

  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background Map Image - Bright and Girly Tone */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000"
        style={{ 
          backgroundImage: "url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?q=80&w=2066&auto=format&fit=crop')",
          filter: "brightness(1.1) contrast(0.9) saturate(0.8)"
        }}
      />
      
      {/* Girly Overlay for Map Tone */}
      <div className="absolute inset-0 z-1 bg-gradient-to-br from-pink-200/40 via-purple-100/20 to-white/30 pointer-events-none" />

      {/* Header Overlay */}
      <div className="absolute top-4 md:top-6 left-0 w-full text-center z-30 px-4">
        <motion.h1 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-pink-900 font-romantic text-4xl md:text-7xl tracking-tight mb-1 drop-shadow-[0_4px_10px_rgba(255,255,255,1)]"
        >
          Two hearts, one journey...
        </motion.h1>
        <p className="text-pink-800 font-black uppercase tracking-[0.4em] text-xs md:text-base drop-shadow-[0_2px_5px_rgba(255,255,255,1)] mb-1">
          Click the hearts to start the journey
        </p>
        <motion.p
          animate={{ opacity: [0.5, 1, 0.5], scale: [0.98, 1, 0.98] }}
          transition={{ repeat: Infinity, duration: 2.5 }}
          className="text-pink-600 font-romantic text-2xl md:text-4xl drop-shadow-[0_2px_4px_rgba(255,255,255,1)]"
        >
          Let's Go ❤️
        </motion.p>
      </div>

      <svg
        viewBox="0 0 1000 500"
        className="relative w-full h-auto max-h-screen select-none z-20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="strongShadow">
            <feDropShadow dx="0" dy="4" stdDeviation="4" floodColor="#000000" floodOpacity="0.5"/>
          </filter>
          
          <filter id="superWhiteOutline">
            <feMorphology in="SourceAlpha" result="DILATED" operator="dilate" radius="4"/>
            <feFlood floodColor="white" floodOpacity="1" result="WHITE_FLOOD"/>
            <feComposite in="WHITE_FLOOD" in2="DILATED" operator="in" result="OUTLINE"/>
            <feMerge>
              <feMergeNode in="OUTLINE"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <radialGradient id="markerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ff1493" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff1493" stopOpacity="0" />
          </radialGradient>
          
          <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ff1493" />
            <stop offset="100%" stopColor="#9c27b0" />
          </linearGradient>
        </defs>

        {/* Path 1: Sri Lanka -> Uganda */}
        <motion.path
          d={pathSLtoUG}
          fill="transparent"
          stroke="url(#pathGradient)"
          strokeWidth="6"
          strokeDasharray="12 12"
          filter="url(#superWhiteOutline)"
          initial={{ pathLength: 0, opacity: 0.9 }}
          animate={isAnimatingSLtoUG ? { pathLength: 1, opacity: 1 } : { opacity: 0.9 }}
          transition={{ duration: 4, ease: "easeInOut" }}
        />

        {/* Path 2: Uganda -> Sri Lanka */}
        <motion.path
          d={pathUGtoSL}
          fill="transparent"
          stroke="url(#pathGradient)"
          strokeWidth="6"
          strokeDasharray="12 12"
          filter="url(#superWhiteOutline)"
          initial={{ pathLength: 0, opacity: 0.9 }}
          animate={isAnimatingUGtoSL ? { pathLength: 1, opacity: 1 } : { opacity: 0.9 }}
          transition={{ duration: 4, ease: "easeInOut" }}
        />

        {/* Location Pins */}
        <g filter="url(#strongShadow)">
          <circle cx={sriLanka.x} cy={sriLanka.y} r="30" fill="url(#markerGlow)" className="animate-pulse" />
          <circle cx={sriLanka.x} cy={sriLanka.y} r="10" fill="#ff1493" stroke="white" strokeWidth="3" />
          <text 
            x={sriLanka.x} y={sriLanka.y + 45} 
            textAnchor="middle" 
            fill="#880e4f" 
            fontSize="20" 
            fontWeight="1000"
            className="tracking-widest"
            filter="url(#superWhiteOutline)"
          >Sri Lanka</text>
        </g>

        <g filter="url(#strongShadow)">
          <circle cx={uganda.x} cy={uganda.y} r="30" fill="url(#markerGlow)" className="animate-pulse" />
          <circle cx={uganda.x} cy={uganda.y} r="10" fill="#ff1493" stroke="white" strokeWidth="3" />
          <text 
            x={uganda.x} y={uganda.y + 45} 
            textAnchor="middle" 
            fill="#880e4f" 
            fontSize="20" 
            fontWeight="1000"
            className="tracking-widest"
            filter="url(#superWhiteOutline)"
          >Uganda</text>
        </g>

        {/* Heart 1: Sri Lanka -> Uganda */}
        <motion.g
          initial={{ x: sriLanka.x, y: sriLanka.y }}
          style={{ cursor: (isAnimatingSLtoUG || hasArrivalTriggered) ? 'default' : 'pointer' }}
          onClick={startJourneySL}
          animate={isAnimatingSLtoUG ? {
            offsetPath: `path("${pathSLtoUG}")`,
            offsetDistance: "100%",
          } : {}}
          transition={{ duration: 4, ease: "easeInOut" }}
          onAnimationComplete={() => { if(isAnimatingSLtoUG) handleArrival(); }}
        >
          <motion.path
            d="M-15,-11 C-15,-25 0,-25 0,-11 C0,-25 15,-25 15,-11 C15,2 0,20 0,20 C0,20 -15,2 -15,-11"
            fill="#ff1493"
            stroke="white"
            strokeWidth="4"
            filter="url(#strongShadow)"
            className={(!isAnimatingSLtoUG && !hasArrivalTriggered) ? "animate-glow" : ""}
            animate={isAnimatingSLtoUG ? { scale: [1, 1.3, 1], rotate: [0, 15, -15, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.8 }}
          />
        </motion.g>

        {/* Heart 2: Uganda -> Sri Lanka */}
        <motion.g
          initial={{ x: uganda.x, y: uganda.y }}
          style={{ cursor: (isAnimatingUGtoSL || hasArrivalTriggered) ? 'default' : 'pointer' }}
          onClick={startJourneyUG}
          animate={isAnimatingUGtoSL ? {
            offsetPath: `path("${pathUGtoSL}")`,
            offsetDistance: "100%",
          } : {}}
          transition={{ duration: 4, ease: "easeInOut" }}
          onAnimationComplete={() => { if(isAnimatingUGtoSL) handleArrival(); }}
        >
          <motion.path
            d="M-15,-11 C-15,-25 0,-25 0,-11 C0,-25 15,-25 15,-11 C15,2 0,20 0,20 C0,20 -15,2 -15,-11"
            fill="#c2185b"
            stroke="white"
            strokeWidth="4"
            filter="url(#strongShadow)"
            className={(!isAnimatingUGtoSL && !hasArrivalTriggered) ? "animate-glow" : ""}
            animate={isAnimatingUGtoSL ? { scale: [1, 1.4, 1], rotate: [0, -15, 15, 0] } : {}}
            transition={{ repeat: Infinity, duration: 0.6 }}
          />
        </motion.g>
      </svg>

      {/* Bottom Text */}
      <div className="absolute bottom-10 text-center w-full px-4 z-30">
        <p className="text-pink-900 font-romantic text-3xl md:text-5xl drop-shadow-[0_2px_8px_rgba(255,255,255,1)]">
          {hasArrivalTriggered ? "Together at last..." : "Help the hearts find each other"}
        </p>
      </div>
    </div>
  );
};

export default JourneyMap;
