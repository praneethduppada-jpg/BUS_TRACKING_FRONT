import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { PopularRoutes } from '@/components/home/PopularRoutes';

const Index = () => {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <PopularRoutes />
    </div>
  );
};

export default Index;
