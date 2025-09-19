import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { 
  Car, 
  User, 
  UserCheck, 
  UserX, 
  MapPin, 
  Clock, 
  Star,
  ArrowRight,
  Users
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { RootState } from '@/store';
import { 
  selectSeat, 
  deselectSeat, 
  setPassengerDetails,
  updatePassengerDetail,
  setTotalAmount,
  confirmBooking
} from '@/store/slices/bookingSlice';
import { SeatLayout } from '@/store/slices/busSlice';
import { toast } from 'sonner';

const SeatSelection: React.FC = () => {
  const { busId } = useParams<{ busId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { selectedBus } = useSelector((state: RootState) => state.bus);
  const { selectedSeats, passengerDetails, totalAmount } = useSelector((state: RootState) => state.booking);
  const { user } = useSelector((state: RootState) => state.auth);

  const [currentStep, setCurrentStep] = useState<'seats' | 'passenger' | 'payment'>('seats');
  
  // Mock seat layout (45 seats for AC bus)
  const [seatLayout, setSeatLayout] = useState<SeatLayout[]>([]);

  useEffect(() => {
    if (!selectedBus) {
      navigate('/');
      return;
    }

    // Generate seat layout
    const seats: SeatLayout[] = [];
    const totalSeats = selectedBus.totalSeats;
    const seatsPerRow = 4; // 2 + 2 configuration
    const rows = Math.ceil(totalSeats / seatsPerRow);

    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < seatsPerRow; col++) {
        if (seats.length >= totalSeats) break;
        
        const seatNumber = `${String.fromCharCode(65 + Math.floor(seats.length / seatsPerRow))}${(seats.length % seatsPerRow) + 1}`;
        const isBooked = Math.random() < 0.3; // 30% seats pre-booked
        
        seats.push({
          id: `seat-${row}-${col}`,
          number: seatNumber,
          type: selectedBus.serviceType === 'Sleeper' ? 
                (row < 2 ? 'sleeper_lower' : 'sleeper_upper') : 'seater',
          status: isBooked ? 'booked' : 'available',
          price: selectedBus.price,
          position: { row, column: col }
        });
      }
    }
    
    setSeatLayout(seats);
  }, [selectedBus, navigate]);

  const handleSeatClick = (seat: SeatLayout) => {
    if (seat.status === 'booked') return;
    
    if (selectedSeats.includes(seat.number)) {
      dispatch(deselectSeat(seat.number));
      setSeatLayout(prev => prev.map(s => 
        s.number === seat.number ? { ...s, status: 'available' } : s
      ));
    } else if (selectedSeats.length < 6) {
      dispatch(selectSeat(seat.number));
      setSeatLayout(prev => prev.map(s => 
        s.number === seat.number ? { ...s, status: 'selected' } : s
      ));
    } else {
      toast.error('Maximum 6 seats can be selected');
    }
  };

  const handleContinueToPassenger = () => {
    if (selectedSeats.length === 0) {
      toast.error('Please select at least one seat');
      return;
    }
    
    const amount = selectedSeats.length * selectedBus!.price;
    dispatch(setTotalAmount(amount));
    
    // Initialize passenger details
    const passengers = selectedSeats.map((seatNumber, index) => ({
      id: `passenger-${index}`,
      name: '',
      age: 18,
      gender: 'male' as const,
      seatNumber
    }));
    
    dispatch(setPassengerDetails(passengers));
    setCurrentStep('passenger');
  };

  const handlePassengerDetailChange = (index: number, field: string, value: any) => {
    dispatch(updatePassengerDetail({ index, details: { [field]: value } }));
  };

  const handleBooking = () => {
    // Validate passenger details
    const isValid = passengerDetails.every(p => p.name.trim() && p.age >= 1 && p.age <= 100);
    
    if (!isValid) {
      toast.error('Please fill all passenger details');
      return;
    }

    const booking = {
      id: `booking-${Date.now()}`,
      busId: selectedBus!.id,
      userId: user?.id || 'guest',
      bookingDate: new Date().toISOString(),
      journeyDate: new Date().toISOString(),
      passengers: passengerDetails,
      totalAmount,
      status: 'confirmed' as const,
      paymentStatus: 'paid' as const,
      busDetails: {
        busNumber: selectedBus!.busNumber,
        serviceName: selectedBus!.serviceName,
        route: selectedBus!.route,
        departureTime: selectedBus!.departureTime,
        arrivalTime: selectedBus!.arrivalTime,
      },
      seatNumbers: selectedSeats,
      pnr: `PNR${Date.now().toString().slice(-8)}`
    };

    dispatch(confirmBooking(booking));
    toast.success('Booking confirmed successfully!');
    navigate('/my-bookings');
  };

  const getSeatIcon = (seat: SeatLayout) => {
    switch (seat.status) {
      case 'available':
        return <User className="h-6 w-6 text-success" />;
      case 'selected':
        return <UserCheck className="h-6 w-6 text-primary" />;
      case 'booked':
        return <UserX className="h-6 w-6 text-muted-foreground" />;
      default:
        return <User className="h-6 w-6" />;
    }
  };

  const getSeatClass = (seat: SeatLayout) => {
    switch (seat.status) {
      case 'available':
        return 'btn-seat-available';
      case 'selected':
        return 'btn-seat-selected';
      case 'booked':
        return 'btn-seat-booked';
      default:
        return 'btn-seat-available';
    }
  };

  if (!selectedBus) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-slide-in-up">
          <h1 className="text-3xl font-bold text-gradient mb-4">
            {currentStep === 'seats' ? 'Select Your Seats' : 
             currentStep === 'passenger' ? 'Passenger Details' : 'Payment'}
          </h1>
          
          {/* Bus Info */}
          <Card className="card-bus">
            <CardContent className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                <div>
                  <h3 className="font-semibold">{selectedBus.serviceName}</h3>
                  <p className="text-sm text-muted-foreground">{selectedBus.busNumber}</p>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-primary" />
                  <span>{selectedBus.route.from}</span>
                  <ArrowRight className="h-4 w-4" />
                  <span>{selectedBus.route.to}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-accent" />
                  <span>{selectedBus.departureTime} - {selectedBus.arrivalTime}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="h-4 w-4 fill-warning text-warning" />
                  <span>{selectedBus.rating}</span>
                  <Badge variant="secondary">{selectedBus.serviceType}</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {currentStep === 'seats' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Seat Layout */}
            <div className="lg:col-span-2">
              <Card className="card-bus">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Select Seats (Max 6)</span>
                    <div className="flex items-center gap-2">
                      <Users className="h-5 w-5 text-muted-foreground" />
                      <span className="text-sm">{selectedSeats.length} selected</span>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Driver Section */}
                  <div className="mb-6 p-4 bg-muted/30 rounded-lg">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <Car className="h-8 w-8 text-primary animate-spin-slow" />
                      <span className="font-semibold">Driver</span>
                    </div>
                    <div className="w-full h-1 bg-border rounded" />
                  </div>

                  {/* Seat Grid */}
                  <div className="space-y-4">
                    {Array.from({ length: Math.ceil(seatLayout.length / 4) }).map((_, rowIndex) => (
                      <div key={rowIndex} className="flex justify-center items-center gap-4">
                        {/* Left side seats (2 seats) */}
                        <div className="flex gap-2">
                          {seatLayout
                            .slice(rowIndex * 4, rowIndex * 4 + 2)
                            .map(seat => (
                              <button
                                key={seat.id}
                                onClick={() => handleSeatClick(seat)}
                                className={`${getSeatClass(seat)} transform transition-all duration-200 hover:scale-110 relative group`}
                                disabled={seat.status === 'booked'}
                                title={`Seat ${seat.number} - ₹${seat.price}`}
                              >
                                {getSeatIcon(seat)}
                                <span className="absolute -top-6 text-xs font-mono">
                                  {seat.number}
                                </span>
                                {seat.status === 'selected' && (
                                  <div className="absolute -inset-1 bg-primary/20 rounded-lg animate-pulse" />
                                )}
                              </button>
                            ))}
                        </div>
                        
                        {/* Aisle */}
                        <div className="w-8 flex justify-center">
                          <div className="w-px h-8 bg-border" />
                        </div>
                        
                        {/* Right side seats (2 seats) */}
                        <div className="flex gap-2">
                          {seatLayout
                            .slice(rowIndex * 4 + 2, rowIndex * 4 + 4)
                            .map(seat => (
                              <button
                                key={seat.id}
                                onClick={() => handleSeatClick(seat)}
                                className={`${getSeatClass(seat)} transform transition-all duration-200 hover:scale-110 relative group`}
                                disabled={seat.status === 'booked'}
                                title={`Seat ${seat.number} - ₹${seat.price}`}
                              >
                                {getSeatIcon(seat)}
                                <span className="absolute -top-6 text-xs font-mono">
                                  {seat.number}
                                </span>
                                {seat.status === 'selected' && (
                                  <div className="absolute -inset-1 bg-primary/20 rounded-lg animate-pulse" />
                                )}
                              </button>
                            ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Legend */}
                  <div className="mt-8 pt-6 border-t border-border">
                    <div className="flex flex-wrap justify-center gap-6 text-sm">
                      <div className="flex items-center gap-2">
                        <User className="h-5 w-5 text-success" />
                        <span>Available</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserCheck className="h-5 w-5 text-primary" />
                        <span>Selected</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <UserX className="h-5 w-5 text-muted-foreground" />
                        <span>Booked</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div>
              <Card className="card-bus sticky top-8">
                <CardHeader>
                  <CardTitle>Booking Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {selectedSeats.length > 0 ? (
                    <>
                      <div className="space-y-2">
                        <div className="flex justify-between">
                          <span>Selected Seats:</span>
                          <span className="font-mono">{selectedSeats.join(', ')}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Seat Price:</span>
                          <span>₹{selectedBus.price} × {selectedSeats.length}</span>
                        </div>
                        <div className="border-t pt-2">
                          <div className="flex justify-between font-semibold text-lg">
                            <span>Total Amount:</span>
                            <span className="text-primary">₹{selectedSeats.length * selectedBus.price}</span>
                          </div>
                        </div>
                      </div>
                      
                      <Button
                        onClick={handleContinueToPassenger}
                        className="w-full btn-hero"
                      >
                        Continue to Passenger Details
                      </Button>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <Users className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Select seats to see pricing</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {currentStep === 'passenger' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Passenger Details Form */}
            <div className="lg:col-span-2">
              <Card className="card-bus">
                <CardHeader>
                  <CardTitle>Passenger Details</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {passengerDetails.map((passenger, index) => (
                    <div key={passenger.id} className="p-4 border border-border rounded-lg space-y-4">
                      <h4 className="font-semibold flex items-center gap-2">
                        <User className="h-4 w-4" />
                        Passenger {index + 1} (Seat {passenger.seatNumber})
                      </h4>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor={`name-${index}`}>Full Name *</Label>
                          <Input
                            id={`name-${index}`}
                            placeholder="Enter full name"
                            value={passenger.name}
                            onChange={(e) => handlePassengerDetailChange(index, 'name', e.target.value)}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`age-${index}`}>Age *</Label>
                          <Input
                            id={`age-${index}`}
                            type="number"
                            min="1"
                            max="100"
                            placeholder="Age"
                            value={passenger.age}
                            onChange={(e) => handlePassengerDetailChange(index, 'age', parseInt(e.target.value) || 18)}
                            required
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor={`gender-${index}`}>Gender *</Label>
                          <Select
                            value={passenger.gender}
                            onValueChange={(value) => handlePassengerDetailChange(index, 'gender', value)}
                          >
                            <SelectTrigger>
                              <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  <div className="flex gap-4">
                    <Button
                      variant="outline"
                      onClick={() => setCurrentStep('seats')}
                      className="flex-1"
                    >
                      Back to Seats
                    </Button>
                    <Button
                      onClick={handleBooking}
                      className="flex-1 btn-hero"
                    >
                      Confirm Booking
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Summary */}
            <div>
              <Card className="card-bus sticky top-8">
                <CardHeader>
                  <CardTitle>Final Summary</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Bus:</span>
                      <span>{selectedBus.busNumber}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Route:</span>
                      <span>{selectedBus.route.from} → {selectedBus.route.to}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span>{selectedBus.departureTime}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Seats:</span>
                      <span className="font-mono">{selectedSeats.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Passengers:</span>
                      <span>{selectedSeats.length}</span>
                    </div>
                  </div>
                  
                  <div className="border-t pt-4">
                    <div className="flex justify-between font-semibold text-lg">
                      <span>Total Amount:</span>
                      <span className="text-primary">₹{totalAmount}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default SeatSelection;