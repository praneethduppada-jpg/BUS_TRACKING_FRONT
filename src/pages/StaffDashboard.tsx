import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Play, Square, AlertTriangle, MapPin, Clock } from 'lucide-react';

const StaffDashboard: React.FC = () => {
  const [tripStatus, setTripStatus] = useState<'not_started' | 'in_progress' | 'completed'>('not_started');

  return (
    <div className="container py-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-gradient mb-8 text-center">Driver Dashboard</h1>
        
        <Card className="card-bus mb-6">
          <CardHeader>
            <CardTitle>Today's Trip</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Route:</span>
              <span className="font-semibold">HYDERABAD → Vijayawada</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Bus Number:</span>
              <span className="font-mono">AP39Z9999</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Departure:</span>
              <span>06:00 AM</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Status:</span>
              <Badge className={tripStatus === 'in_progress' ? 'bg-success' : 'bg-warning'}>
                {tripStatus === 'not_started' ? 'Ready to Start' : 
                 tripStatus === 'in_progress' ? 'In Progress' : 'Completed'}
              </Badge>
            </div>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {tripStatus === 'not_started' && (
            <Button
              onClick={() => setTripStatus('in_progress')}
              className="w-full h-16 text-lg btn-hero"
            >
              <Play className="mr-2 h-6 w-6" />
              Start Trip
            </Button>
          )}
          
          {tripStatus === 'in_progress' && (
            <Button
              onClick={() => setTripStatus('completed')}
              className="w-full h-16 text-lg bg-destructive hover:bg-destructive/90"
            >
              <Square className="mr-2 h-6 w-6" />
              End Trip
            </Button>
          )}

          <Button variant="outline" className="w-full h-12 text-base">
            <AlertTriangle className="mr-2 h-5 w-5" />
            Report Issue
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StaffDashboard;