import React from 'react';
import { Link } from 'react-router-dom';
import { Bus, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border/40 mt-auto">
      <div className="container py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center space-x-2">
              <Bus className="h-6 w-6 text-primary" />
              <span className="text-lg font-bold text-gradient">BusTracker Pro</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              Advanced real-time bus tracking and management system for efficient public transportation.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Home
              </Link>
              <Link to="/track" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Track Bus
              </Link>
              <Link to="/routes" className="block text-sm text-muted-foreground hover:text-foreground transition-colors">
                Routes
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Services</h3>
            <div className="space-y-2">
              <p className="text-sm text-muted-foreground">Online Booking</p>
              <p className="text-sm text-muted-foreground">Live Tracking</p>
              <p className="text-sm text-muted-foreground">Route Planning</p>
              <p className="text-sm text-muted-foreground">Fleet Management</p>
            </div>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="font-semibold text-foreground">Contact</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+91 12345 67890</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>support@bustracker.gov.in</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Government Transport Office</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border/40 mt-8 pt-6 text-center">
          <p className="text-sm text-muted-foreground">
            © 2024 Government Bus Tracking System. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};