import React from 'react';
import { SearchForm } from '@/components/search/SearchForm';
import { Shield, Clock, MapPin, Smartphone } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full animate-float" />
        <div className="absolute top-40 right-20 w-24 h-24 bg-secondary/10 rounded-full animate-float" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-40 left-40 w-20 h-20 bg-accent/10 rounded-full animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-20 right-40 w-28 h-28 bg-primary/5 rounded-full animate-float" style={{ animationDelay: '0.5s' }} />
      </div>

      <div className="container relative z-10 py-20">
        <div className="text-center mb-12 animate-slide-in-up">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-gradient">Smart Bus</span>
            <br />
            <span className="text-foreground">Tracking System</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
            Experience the future of public transportation with real-time tracking, 
            smart bookings, and seamless journey management
          </p>
          
          {/* Feature Pills */}
          <div className="flex flex-wrap items-center justify-center gap-4 mb-12">
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 animate-scale-in">
              <Shield className="h-5 w-5 text-success" />
              <span className="text-sm font-medium">Safe & Secure</span>
            </div>
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 animate-scale-in" style={{ animationDelay: '0.1s' }}>
              <Clock className="h-5 w-5 text-primary" />
              <span className="text-sm font-medium">Real-time Tracking</span>
            </div>
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 animate-scale-in" style={{ animationDelay: '0.2s' }}>
              <MapPin className="h-5 w-5 text-secondary" />
              <span className="text-sm font-medium">Live Location</span>
            </div>
            <div className="flex items-center gap-2 bg-card/80 backdrop-blur-sm border border-border/50 rounded-full px-4 py-2 animate-scale-in" style={{ animationDelay: '0.3s' }}>
              <Smartphone className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">Mobile Friendly</span>
            </div>
          </div>
        </div>

        {/* Search Form */}
        <div className="animate-slide-in-up" style={{ animationDelay: '0.4s' }}>
          <SearchForm />
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 animate-slide-in-up" style={{ animationDelay: '0.6s' }}>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary mb-2">50K+</div>
            <div className="text-muted-foreground">Daily Passengers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">200+</div>
            <div className="text-muted-foreground">Active Buses</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-accent mb-2">100+</div>
            <div className="text-muted-foreground">Routes Covered</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-warning mb-2">99.9%</div>
            <div className="text-muted-foreground">Uptime</div>
          </div>
        </div>
      </div>

      {/* Moving Bus Animation */}
      <div className="absolute bottom-10 left-0 w-full overflow-hidden opacity-20">
        <div className="animate-bus-move">
          <div className="w-20 h-12 bg-gradient-primary rounded-lg flex items-center justify-center">
            <div className="text-white font-bold text-xs">BUS</div>
          </div>
        </div>
      </div>
    </section>
  );
};