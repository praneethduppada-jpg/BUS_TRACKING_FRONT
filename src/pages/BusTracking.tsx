import React, { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin, Navigation, Clock, AlertCircle, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RootState } from '@/store';
import { setTrackingBus, updateBusLocation } from '@/store/slices/busSlice';
import { VoiceSearch } from '@/components/common/VoiceSearch';
import { toast } from 'sonner';

const BusTracking: React.FC = () => {
  const dispatch = useDispatch();
  const { trackingBus } = useSelector((state: RootState) => state.bus);
  const [busNumber, setBusNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const mapRef = useRef<HTMLDivElement>(null);

  // Mock bus tracking data
  const mockBusData = {
    id: '1',
    busNumber: 'AP39Z9999',
    serviceName: 'Hyderabad - Vijayawada Express',
    serviceType: 'AC' as const,
    route: {
      from: 'HYDERABAD',
      to: 'Vijayawada',
      stops: [
        { id: '1', name: 'HYDERABAD', coordinates: [17.3850, 78.4867] as [number, number], arrivalTime: '06:00', departureTime: '06:00' },
        { id: '2', name: 'Bhongir', coordinates: [17.5173, 78.8903] as [number, number], arrivalTime: '07:15', departureTime: '07:20' },
        { id: '3', name: 'Suryapet', coordinates: [17.1404, 79.6190] as [number, number], arrivalTime: '08:30', departureTime: '08:35' },
        { id: '4', name: 'Vijayawada', coordinates: [16.5062, 80.6480] as [number, number], arrivalTime: '10:30', departureTime: '10:30' },
      ]
    },
    departureTime: '06:00',
    arrivalTime: '10:30',
    duration: '4h 30m',
    totalSeats: 45,
    availableSeats: 32,
    price: 450,
    amenities: ['WiFi', 'AC', 'Charging Point', 'Entertainment'],
    currentLocation: [17.4400, 79.1000] as [number, number], // Somewhere between Hyderabad and Vijayawada
    status: 'in_transit' as const,
    driverName: 'Ravi Kumar',
    rating: 4.5,
  };

  const handleTrackBus = async () => {
    if (!busNumber.trim()) {
      toast.error('Please enter a bus number');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      dispatch(setTrackingBus(mockBusData));
      toast.success(`Tracking bus ${busNumber}`);
      setLoading(false);
    }, 1500);
  };

  // Simulate real-time location updates
  useEffect(() => {
    if (!trackingBus) return;

    const interval = setInterval(() => {
      // Simulate bus movement
      const newLat = trackingBus.currentLocation![0] + (Math.random() - 0.5) * 0.01;
      const newLng = trackingBus.currentLocation![1] + (Math.random() - 0.5) * 0.01;
      
      dispatch(updateBusLocation({
        busId: trackingBus.id,
        location: [newLat, newLng]
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, [trackingBus, dispatch]);

  const calculateETA = () => {
    if (!trackingBus) return 'N/A';
    // Mock ETA calculation
    return '45 minutes';
  };

  const getCurrentProgress = () => {
    if (!trackingBus) return 0;
    // Mock progress calculation
    return 65; // 65% of journey completed
  };

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8 animate-slide-in-up">
          <h1 className="text-3xl font-bold text-gradient mb-4">Live Bus Tracking</h1>
          <p className="text-muted-foreground">Track your bus in real-time with live location updates</p>
        </div>

        {/* Search Section */}
        {!trackingBus && (
          <Card className="card-bus mb-8 animate-scale-in">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Navigation className="h-6 w-6 text-primary" />
                Track Bus
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 space-y-2">
                  <Label htmlFor="busNumber">Bus Number</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      id="busNumber"
                      placeholder="Enter bus number (e.g., AP39Z9999)"
                      value={busNumber}
                      onChange={(e) => setBusNumber(e.target.value)}
                      className="h-12 text-base"
                      onKeyPress={(e) => e.key === 'Enter' && handleTrackBus()}
                    />
                    <VoiceSearch
                      onResult={(text) => setBusNumber(text)}
                      placeholder="Say bus number"
                    />
                  </div>
                </div>
                <Button
                  onClick={handleTrackBus}
                  className="btn-hero h-12 px-8"
                  disabled={loading}
                >
                  {loading ? (
                    <div className="loading-dots">
                      <div></div>
                      <div></div>
                      <div></div>
                    </div>
                  ) : (
                    <>
                      <Navigation className="mr-2 h-5 w-5" />
                      Track Bus
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Tracking Results */}
        {trackingBus && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-in-up">
            {/* Map Section */}
            <div className="lg:col-span-2">
              <Card className="card-bus h-96">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MapPin className="h-5 w-5 text-primary" />
                    Live Location
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div ref={mapRef} className="map-container h-80 relative">
                    {/* Mock Google Maps Interface */}
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg">
                      <div className="absolute inset-4 border-2 border-dashed border-border rounded-lg flex items-center justify-center">
                        <div className="text-center space-y-4">
                          <div className="text-4xl animate-bounce">🚌</div>
                          <div className="space-y-2">
                            <p className="font-semibold">Google Maps Integration</p>
                            <p className="text-sm text-muted-foreground">
                              Bus Location: {trackingBus.currentLocation?.[0].toFixed(4)}, {trackingBus.currentLocation?.[1].toFixed(4)}
                            </p>
                            <div className="animate-pulse">
                              <Badge variant="secondary" className="bg-success/20 text-success">
                                Live Tracking Active
                              </Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Bus Details */}
            <div className="space-y-6">
              {/* Bus Info */}
              <Card className="card-bus">
                <CardHeader>
                  <CardTitle className="text-lg">{trackingBus.serviceName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Bus Number:</span>
                    <Badge variant="outline" className="font-mono">
                      {trackingBus.busNumber}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Status:</span>
                    <Badge className="bg-success text-success-foreground">
                      {trackingBus.status === 'in_transit' ? 'In Transit' : trackingBus.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Driver:</span>
                    <div className="flex items-center gap-2">
                      <User className="h-4 w-4" />
                      <span>{trackingBus.driverName}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Service Type:</span>
                    <Badge variant="secondary">{trackingBus.serviceType}</Badge>
                  </div>
                </CardContent>
              </Card>

              {/* Journey Progress */}
              <Card className="card-bus">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5 text-accent" />
                    Journey Progress
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{getCurrentProgress()}%</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className="bg-gradient-primary h-3 rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${getCurrentProgress()}%` }}
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <div className="text-muted-foreground">Departure</div>
                      <div className="font-semibold">{trackingBus.departureTime}</div>
                      <div className="text-primary">{trackingBus.route.from}</div>
                    </div>
                    <div>
                      <div className="text-muted-foreground">Arrival</div>
                      <div className="font-semibold">{trackingBus.arrivalTime}</div>
                      <div className="text-secondary">{trackingBus.route.to}</div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-border">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">ETA:</span>
                      <div className="flex items-center gap-2 text-accent font-semibold">
                        <AlertCircle className="h-4 w-4" />
                        {calculateETA()}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Emergency Contact */}
              <Card className="card-bus">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Phone className="h-5 w-5 text-destructive" />
                    Emergency Contact
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button 
                    variant="outline" 
                    className="w-full hover:bg-destructive hover:text-destructive-foreground"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call Driver: +91 98765 43210
                  </Button>
                </CardContent>
              </Card>

              {/* Stop Tracking */}
              <Button
                onClick={() => dispatch(setTrackingBus(null))}
                variant="outline"
                className="w-full"
              >
                Stop Tracking
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BusTracking;