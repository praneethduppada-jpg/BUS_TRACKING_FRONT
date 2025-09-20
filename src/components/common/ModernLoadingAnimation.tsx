import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bus, MapPin, Sun, Cloud, TreePine } from 'lucide-react';

interface ModernLoadingAnimationProps {
  onComplete: () => void;
}

export const ModernLoadingAnimation: React.FC<ModernLoadingAnimationProps> = ({ onComplete }) => {
  const [animationPhase, setAnimationPhase] = useState<'loading' | 'journey' | 'arriving' | 'complete'>('loading');
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const timer1 = setTimeout(() => setAnimationPhase('journey'), 1000);
    const timer2 = setTimeout(() => setAnimationPhase('arriving'), 7000);
    const timer3 = setTimeout(() => setAnimationPhase('complete'), 9000);
    const timer4 = setTimeout(() => {
      setShowContent(true);
      setTimeout(onComplete, 1000);
    }, 10000);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, [onComplete]);

  // SVG path for curved road
  const roadPath = "M 50 400 Q 200 300 350 250 Q 500 200 650 180 Q 800 160 950 150";
  const pathLength = 1000; // Approximate path length for animation

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-sky-400 via-blue-500 to-indigo-600 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Sun */}
        <motion.div
          className="absolute top-10 right-20"
          initial={{ scale: 0, rotate: -90 }}
          animate={{ 
            scale: 1, 
            rotate: 0,
            y: [0, -10, 0]
          }}
          transition={{ 
            scale: { duration: 2, ease: "easeOut" },
            rotate: { duration: 2, ease: "easeOut" },
            y: { duration: 4, repeat: Infinity, ease: "easeInOut" }
          }}
        >
          <Sun className="w-16 h-16 text-yellow-300" />
          <div className="absolute inset-0 w-16 h-16 bg-yellow-300/20 rounded-full animate-ping" />
        </motion.div>

        {/* Moving Clouds */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              top: `${20 + i * 15}%`,
              left: `-10%`,
            }}
            animate={{
              x: ['0vw', '110vw'],
            }}
            transition={{
              duration: 15 + i * 3,
              repeat: Infinity,
              ease: "linear",
              delay: i * 2,
            }}
          >
            <Cloud className={`w-${8 + i * 2} h-${6 + i} text-white/60`} />
          </motion.div>
        ))}

        {/* Ground Elements */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-green-400/30 to-transparent">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute bottom-0"
              style={{
                left: `${10 + i * 12}%`,
              }}
              initial={{ scale: 0, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              transition={{
                delay: 0.5 + i * 0.2,
                duration: 0.8,
                ease: "easeOut"
              }}
            >
              <TreePine className="w-6 h-8 text-green-600/60" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Road Container */}
      <div className="absolute inset-0 flex items-center justify-center">
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-full max-w-6xl"
          style={{ filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.2))' }}
        >
          {/* Road Base */}
          <motion.path
            d={roadPath}
            stroke="rgba(75, 85, 99, 0.8)"
            strokeWidth="60"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: animationPhase === 'loading' ? 0 : 1 }}
            transition={{ duration: 6, ease: "easeInOut" }}
          />
          
          {/* Road Markings */}
          <motion.path
            d={roadPath}
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="20 15"
            initial={{ pathLength: 0, strokeDashoffset: 100 }}
            animate={{ 
              pathLength: animationPhase === 'loading' ? 0 : 1,
              strokeDashoffset: animationPhase === 'journey' ? -200 : 100
            }}
            transition={{ 
              pathLength: { duration: 6, ease: "easeInOut" },
              strokeDashoffset: { duration: 8, ease: "linear", repeat: Infinity }
            }}
          />

          {/* Starting Point */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1, duration: 0.5 }}
          >
            <circle cx="50" cy="400" r="15" fill="hsl(var(--success))" />
            <foreignObject x="20" y="380" width="60" height="40">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </foreignObject>
          </motion.g>

          {/* Destination Point */}
          <motion.g
            initial={{ scale: 0 }}
            animate={{ scale: animationPhase === 'arriving' || animationPhase === 'complete' ? 1.2 : 1 }}
            transition={{ 
              scale: { duration: 0.5, ease: "easeOut" },
              delay: animationPhase === 'arriving' ? 0 : 1.5
            }}
          >
            <circle cx="950" cy="150" r="15" fill="hsl(var(--destructive))" />
            <foreignObject x="920" y="130" width="60" height="40">
              <div className="flex items-center justify-center">
                <MapPin className="w-6 h-6 text-white" />
              </div>
            </foreignObject>
          </motion.g>

          {/* Animated Bus */}
          <motion.g
            initial={{ offsetDistance: "0%" }}
            animate={{
              offsetDistance: animationPhase === 'loading' ? "0%" : 
                           animationPhase === 'journey' ? "95%" :
                           animationPhase === 'arriving' ? "100%" : "100%"
            }}
            transition={{
              duration: animationPhase === 'arriving' ? 1.5 : 6,
              ease: animationPhase === 'arriving' ? [0.25, 0.46, 0.45, 0.94] : "easeInOut",
            }}
            style={{
              offsetPath: `path('${roadPath}')`,
              offsetRotate: "auto",
            }}
          >
            <motion.g
              animate={{
                scale: animationPhase === 'arriving' ? [1, 1.1, 0.95, 1.05, 1] : 1,
                rotate: animationPhase === 'arriving' ? [0, -2, 2, -1, 0] : 0,
              }}
              transition={{
                duration: animationPhase === 'arriving' ? 1 : 0,
                ease: "easeOut"
              }}
            >
              {/* Bus Shadow */}
              <ellipse cx="0" cy="25" rx="25" ry="8" fill="rgba(0,0,0,0.3)" />
              
              {/* Bus Body */}
              <rect x="-20" y="-10" width="40" height="20" rx="8" fill="hsl(var(--primary))" />
              
              {/* Bus Windows */}
              <rect x="-15" y="-8" width="30" height="8" rx="2" fill="rgba(255,255,255,0.8)" />
              
              {/* Bus Door */}
              <rect x="12" y="-2" width="6" height="12" rx="1" fill="hsl(var(--primary-dark))" />
              
              {/* Bus Wheels */}
              <motion.circle 
                cx="-10" 
                cy="12" 
                r="4" 
                fill="hsl(var(--muted-foreground))"
                animate={{ rotate: animationPhase === 'journey' ? 360 : 0 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              <motion.circle 
                cx="10" 
                cy="12" 
                r="4" 
                fill="hsl(var(--muted-foreground))"
                animate={{ rotate: animationPhase === 'journey' ? 360 : 0 }}
                transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              />
              
              {/* Bus Icon */}
              <foreignObject x="-8" y="-6" width="16" height="12">
                <div className="flex items-center justify-center text-white">
                  <Bus className="w-3 h-3" />
                </div>
              </foreignObject>
            </motion.g>
          </motion.g>
        </svg>
      </div>

      {/* Progress Indicator */}
      <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
        <motion.div
          className="bg-white/20 backdrop-blur-sm rounded-full px-6 py-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2 }}
        >
          <div className="flex items-center gap-3">
            <motion.div
              className="w-2 h-2 bg-white rounded-full"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-white font-medium">
              {animationPhase === 'loading' && 'Preparing journey...'}
              {animationPhase === 'journey' && 'Bus en route...'}
              {animationPhase === 'arriving' && 'Arriving at destination...'}
              {animationPhase === 'complete' && 'Journey complete!'}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Loading Text Animation */}
      <motion.div
        className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: showContent ? 0 : 1, scale: showContent ? 0.8 : 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.h1
          className="text-4xl md:text-6xl font-bold text-white mb-4"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          Smart Bus
        </motion.h1>
        <motion.h2
          className="text-2xl md:text-4xl font-semibold text-white/90"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
        >
          Tracking System
        </motion.h2>
      </motion.div>

      {/* Particle Effects */}
      {animationPhase === 'complete' && (
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{
                scale: [0, 1, 0],
                opacity: [0, 1, 0],
                y: [0, -50, -100],
              }}
              transition={{
                duration: 2,
                delay: Math.random() * 1,
                ease: "easeOut"
              }}
            />
          ))}
        </div>
      )}

      {/* Transition Overlay */}
      <AnimatePresence>
        {showContent && (
          <motion.div
            className="absolute inset-0 bg-background"
            initial={{ clipPath: 'circle(0% at 50% 50%)' }}
            animate={{ clipPath: 'circle(150% at 50% 50%)' }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};