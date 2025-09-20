import React, { useState, useEffect } from 'react';

interface SplashScreenProps {
  onComplete: () => void;
}

export const SplashScreen: React.FC<SplashScreenProps> = ({ onComplete }) => {
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    // Show text after 8 seconds
    const textTimer = setTimeout(() => {
      setShowText(true);
    }, 8000);

    // Complete splash after 10 seconds
    const completeTimer = setTimeout(() => {
      onComplete();
    }, 10000);

    return () => {
      clearTimeout(textTimer);
      clearTimeout(completeTimer);
    };
  }, [onComplete]);

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-primary via-primary-foreground to-secondary flex items-center justify-center z-50 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-32 h-32 bg-white/10 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-white/5 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-40 w-20 h-20 bg-white/15 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-40 w-28 h-28 bg-white/8 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      {/* Road Animation */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-gray-700 to-transparent">
        <div className="absolute bottom-16 left-0 w-full h-1 bg-yellow-400 animate-pulse" />
        <div className="absolute bottom-8 left-0 w-full h-2 bg-white/20" />
      </div>

      {/* Bus Animation */}
      <div className="relative z-10">
        <div className="animate-bus-entrance">
          <div className="w-40 h-24 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg shadow-2xl relative transform">
            {/* Bus Body */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-blue-700 rounded-lg">
              {/* Windows */}
              <div className="absolute top-2 left-4 right-4 h-8 bg-gradient-to-b from-cyan-200 to-cyan-400 rounded opacity-80" />
              
              {/* Door */}
              <div className="absolute top-10 right-2 w-3 h-8 bg-gray-800 rounded-sm" />
              
              {/* Headlights */}
              <div className="absolute top-6 left-1 w-2 h-2 bg-yellow-300 rounded-full animate-pulse" />
              <div className="absolute bottom-6 left-1 w-2 h-2 bg-red-400 rounded-full animate-pulse" />
            </div>
            
            {/* Wheels */}
            <div className="absolute -bottom-3 left-6 w-6 h-6 bg-gray-900 rounded-full animate-spin-slow">
              <div className="absolute inset-1 bg-gray-600 rounded-full" />
            </div>
            <div className="absolute -bottom-3 right-6 w-6 h-6 bg-gray-900 rounded-full animate-spin-slow">
              <div className="absolute inset-1 bg-gray-600 rounded-full" />
            </div>
            
            {/* Smoke Animation */}
            <div className="absolute -right-8 top-2 animate-smoke">
              <div className="w-2 h-2 bg-gray-400 rounded-full opacity-60 animate-bounce" />
              <div className="w-1 h-1 bg-gray-300 rounded-full opacity-40 animate-bounce ml-2 mt-1" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>
      </div>

      {/* Text Animation */}
      {showText && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center animate-fade-in">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 animate-slide-in-up">
              Smart Bus
            </h1>
            <h2 className="text-2xl md:text-4xl font-semibold text-white/90 animate-slide-in-up" style={{ animationDelay: '0.3s' }}>
              Tracking System
            </h2>
            <div className="mt-8 animate-pulse">
              <div className="w-16 h-1 bg-white/60 mx-auto rounded-full" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};