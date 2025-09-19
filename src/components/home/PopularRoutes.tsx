import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, TrendingUp } from 'lucide-react';

const popularRoutes = [
  { from: 'HYDERABAD', to: 'Vijayawada', bookings: 2450 },
  { from: 'HYDERABAD', to: 'Visakhapatnam', bookings: 2180 },
  { from: 'Tirupati', to: 'Chennai', bookings: 1950 },
  { from: 'HYDERABAD', to: 'Tirupati', bookings: 1850 },
  { from: 'BENGALURU', to: 'Tirupati', bookings: 1720 },
  { from: 'HYDERABAD', to: 'Nellore', bookings: 1680 },
  { from: 'HYDERABAD', to: 'Ongole', bookings: 1520 },
  { from: 'Vijayawada', to: 'Tirupati', bookings: 1450 },
  { from: 'Vijayawada', to: 'HYDERABAD', bookings: 1380 },
  { from: 'Vijayawada', to: 'BENGALURU', bookings: 1320 },
  { from: 'Vishakapatnam', to: 'HYDERABAD', bookings: 1280 },
  { from: 'Nellore', to: 'BENGALURU', bookings: 1150 },
  { from: 'Chennai', to: 'Tirupati', bookings: 1100 },
  { from: 'BENGALURU', to: 'Vijayawada', bookings: 1050 },
  { from: 'Tirupati', to: 'HYDERABAD', bookings: 980 },
  { from: 'Tirupati', to: 'BENGALURU', bookings: 920 },
  { from: 'Vijayawada', to: 'Vishakapatnam', bookings: 850 },
  { from: 'Vishakapatnam', to: 'Vijayawada', bookings: 820 },
  { from: 'Vishakapatnam', to: 'Kakinada', bookings: 750 },
  { from: 'Vishakapatnam', to: 'Srikakulam', bookings: 680 },
  { from: 'Vishakapatnam', to: 'Rajamahendravaram', bookings: 620 },
];

export const PopularRoutes: React.FC = () => {
  return (
    <section className="py-16 bg-gradient-to-br from-background to-muted/20">
      <div className="container">
        <div className="text-center mb-12 animate-slide-in-up">
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="h-8 w-8 text-primary" />
            <h2 className="text-3xl md:text-4xl font-bold text-gradient">Popular Routes</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover the most traveled routes and book your journey with confidence
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {popularRoutes.map((route, index) => (
            <Link
              key={`${route.from}-${route.to}`}
              to={`/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${new Date().toISOString()}`}
              className="group"
            >
              <div 
                className="card-bus hover:shadow-xl transform hover:scale-[1.02] transition-all duration-500 ease-spring animate-slide-in-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary group-hover:text-primary-light transition-colors" />
                    <span className="text-sm font-medium text-muted-foreground">
                      Route #{index + 1}
                    </span>
                  </div>
                  <div className="text-xs text-accent font-semibold bg-accent/10 px-2 py-1 rounded-full">
                    {route.bookings.toLocaleString()} bookings
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                    <span className="font-semibold text-foreground group-hover:text-primary transition-colors">
                      {route.from}
                    </span>
                  </div>
                  
                  <div className="ml-6 border-l-2 border-dashed border-muted-foreground/30 h-6" />
                  
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-secondary" />
                    <span className="font-semibold text-foreground group-hover:text-secondary transition-colors">
                      {route.to}
                    </span>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-border/50">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">Click to search</span>
                    <div className="flex items-center gap-1 text-primary group-hover:text-primary-light transition-colors">
                      <span>Book now</span>
                      <div className="w-2 h-2 rounded-full bg-current animate-bounce" />
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link 
            to="/routes"
            className="inline-flex items-center gap-2 btn-hero animate-scale-in"
          >
            <MapPin className="h-5 w-5" />
            View All Routes
          </Link>
        </div>
      </div>
    </section>
  );
};