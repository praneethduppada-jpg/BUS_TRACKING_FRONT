import React, { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Clock, MapPin, Star, Users, Wifi, SnowflakeIcon, Zap, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { setSelectedBus, setTrackingBus } from '@/store/slices/busSlice';
import { Bus } from '@/store/slices/busSlice';

// Mock data for demonstration
const mockBusData: Bus[] = [
  {
    id: '1',
    busNumber: 'AP39Z9999',
    serviceName: 'Hyderabad - Vijayawada Express',
    serviceType: 'AC',
    route: {
      from: 'HYDERABAD',
      to: 'Vijayawada',
      stops: []
    },
    departureTime: '06:00',
    arrivalTime: '10:30',
    duration: '4h 30m',
    totalSeats: 45,
    availableSeats: 32,
    price: 450,
    amenities: ['WiFi', 'AC', 'Charging Point', 'Entertainment'],
    status: 'scheduled',
    rating: 4.5,
    currentLocation: [17.3850, 78.4867]
  },
  {
    id: '2',
    busNumber: 'AP40A1234',
    serviceName: 'Luxury Sleeper Service',
    serviceType: 'Sleeper',
    route: {
      from: 'HYDERABAD',
      to: 'Vijayawada',
      stops: []
    },
    departureTime: '08:15',
    arrivalTime: '12:45',
    duration: '4h 30m',
    totalSeats: 36,
    availableSeats: 28,
    price: 650,
    amenities: ['AC', 'WiFi', 'Blanket', 'Water Bottle'],
    status: 'scheduled',
    rating: 4.8,
    currentLocation: [17.3850, 78.4867]
  }
];

const SearchResults: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [buses, setBuses] = useState<Bus[]>([]);
  const [loading, setLoading] = useState(true);

  const from = searchParams.get('from') || '';
  const to = searchParams.get('to') || '';
  const date = searchParams.get('date') || '';

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setBuses(mockBusData);
      setLoading(false);
    }, 1000);
  }, [from, to, date]);

  const handleTrackBus = (bus: Bus) => {
    dispatch(setTrackingBus(bus));
    navigate('/track');
  };

  const handleSelectSeats = (bus: Bus) => {
    dispatch(setSelectedBus(bus));
    navigate(`/seat-selection/${bus.id}`);
  };

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi':
        return <Wifi className="h-4 w-4" />;
      case 'ac':
        return <SnowflakeIcon className="h-4 w-4" />;
      case 'charging point':
        return <Zap className="h-4 w-4" />;
      case 'entertainment':
        return <Music className="h-4 w-4" />;
      default:
        return <div className="h-4 w-4 rounded-full bg-primary" />;
    }
  };

  if (loading) {
    return (
      <div className="container py-20">
        <div className="grid grid-cols-1 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="card-bus animate-pulse">
              <div className="h-8 bg-muted rounded mb-4" />
              <div className="h-4 bg-muted rounded mb-2" />
              <div className="h-4 bg-muted rounded w-3/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      {/* Search Summary */}
      <div className="mb-8 animate-slide-in-up">
        <h1 className="text-3xl font-bold text-gradient mb-4">
          Available Buses
        </h1>
        <div className="flex items-center gap-4 text-muted-foreground">
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-primary" />
            <span>{from}</span>
          </div>
          <div className="text-primary">→</div>
          <div className="flex items-center gap-2">
            <MapPin className="h-5 w-5 text-secondary" />
            <span>{to}</span>
          </div>
          <div className="ml-4 text-sm">
            {new Date(date).toLocaleDateString()}
          </div>
        </div>
      </div>

      {/* Bus Results */}
      <div className="grid grid-cols-1 gap-6">
        {buses.map((bus, index) => (
          <div 
            key={bus.id} 
            className="card-bus group animate-slide-in-up"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-center">
              {/* Bus Info */}
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {bus.serviceName}
                  </h3>
                  <Badge variant="secondary" className="font-semibold">
                    {bus.serviceType}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <span className="font-medium text-foreground">{bus.busNumber}</span>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-warning text-warning" />
                    <span>{bus.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{bus.departureTime}</div>
                    <div className="text-sm text-muted-foreground">{from}</div>
                  </div>
                  
                  <div className="flex-1 text-center">
                    <div className="flex items-center justify-center gap-2 mb-1">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">{bus.duration}</span>
                    </div>
                    <div className="w-full h-1 bg-muted rounded-full">
                      <div className="w-1/3 h-full bg-gradient-primary rounded-full" />
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <div className="text-2xl font-bold text-secondary">{bus.arrivalTime}</div>
                    <div className="text-sm text-muted-foreground">{to}</div>
                  </div>
                </div>

                {/* Amenities */}
                <div className="flex items-center gap-3">
                  {bus.amenities.slice(0, 4).map((amenity) => (
                    <div key={amenity} className="flex items-center gap-1 text-xs text-muted-foreground">
                      {getAmenityIcon(amenity)}
                      <span>{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability & Price */}
              <div className="text-center space-y-2">
                <div className="text-2xl font-bold text-foreground">₹{bus.price}</div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <Users className="h-4 w-4 text-success" />
                  <span className="text-success font-medium">{bus.availableSeats} available</span>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  onClick={() => handleTrackBus(bus)}
                  variant="outline"
                  className="w-full hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                >
                  Track Bus
                </Button>
                <Button
                  onClick={() => handleSelectSeats(bus)}
                  className="w-full btn-hero"
                >
                  Select Seats
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {buses.length === 0 && !loading && (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🚌</div>
          <h3 className="text-2xl font-bold mb-2">No buses found</h3>
          <p className="text-muted-foreground">
            No buses available for this route on the selected date.
          </p>
        </div>
      )}
    </div>
  );
};

export default SearchResults;