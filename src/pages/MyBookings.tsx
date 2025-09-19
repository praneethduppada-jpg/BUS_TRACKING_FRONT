import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  Ticket, 
  Download, 
  Share2, 
  MapPin, 
  Clock, 
  User, 
  Calendar,
  Star,
  ArrowRight,
  Copy,
  Mail,
  MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { RootState } from '@/store';
import { setBookingHistory } from '@/store/slices/bookingSlice';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const MyBookings: React.FC = () => {
  const dispatch = useDispatch();
  const { bookingHistory } = useSelector((state: RootState) => state.booking);
  const { user, isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) return;

    // Mock booking data
    const mockBookings = [
      {
        id: 'booking-1',
        busId: '1',
        userId: user?.id || '1',
        bookingDate: new Date().toISOString(),
        journeyDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        passengers: [
          { id: '1', name: 'John Doe', age: 30, gender: 'male' as const, seatNumber: 'A1' },
          { id: '2', name: 'Jane Doe', age: 28, gender: 'female' as const, seatNumber: 'A2' }
        ],
        totalAmount: 900,
        status: 'confirmed' as const,
        paymentStatus: 'paid' as const,
        busDetails: {
          busNumber: 'AP39Z9999',
          serviceName: 'Hyderabad - Vijayawada Express',
          route: { from: 'HYDERABAD', to: 'Vijayawada' },
          departureTime: '06:00',
          arrivalTime: '10:30'
        },
        seatNumbers: ['A1', 'A2'],
        pnr: 'PNR12345678'
      }
    ];

    setTimeout(() => {
      dispatch(setBookingHistory(mockBookings));
      setLoading(false);
    }, 1000);
  }, [dispatch, isAuthenticated, user?.id]);

  const generatePDF = async (booking: any) => {
    const ticketElement = document.getElementById(`ticket-${booking.id}`);
    if (!ticketElement) return;

    try {
      const canvas = await html2canvas(ticketElement, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`ticket-${booking.pnr}.pdf`);
      toast.success('Ticket downloaded successfully!');
    } catch (error) {
      toast.error('Failed to generate PDF');
    }
  };

  const shareTicket = (booking: any, method: 'copy' | 'email' | 'whatsapp') => {
    const ticketUrl = `${window.location.origin}/ticket/${booking.id}`;
    const message = `My Bus Ticket - PNR: ${booking.pnr}\n${booking.busDetails.serviceName}\n${booking.busDetails.route.from} → ${booking.busDetails.route.to}\nDate: ${new Date(booking.journeyDate).toLocaleDateString()}\nSeats: ${booking.seatNumbers.join(', ')}\n\nView ticket: ${ticketUrl}`;

    switch (method) {
      case 'copy':
        navigator.clipboard.writeText(ticketUrl);
        toast.success('Ticket link copied to clipboard!');
        break;
      case 'email':
        window.open(`mailto:?subject=Bus Ticket - ${booking.pnr}&body=${encodeURIComponent(message)}`);
        break;
      case 'whatsapp':
        window.open(`https://wa.me/?text=${encodeURIComponent(message)}`);
        break;
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="container py-20 text-center">
        <div className="max-w-md mx-auto">
          <Ticket className="h-16 w-16 mx-auto mb-4 text-muted-foreground" />
          <h2 className="text-2xl font-bold mb-2">Login Required</h2>
          <p className="text-muted-foreground mb-6">
            Please login to view your booking history
          </p>
          <Link to="/login">
            <Button className="btn-hero">Login Now</Button>
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container py-8">
        <div className="space-y-6">
          {[1, 2].map((i) => (
            <Card key={i} className="card-bus animate-pulse">
              <CardContent className="p-6">
                <div className="h-6 bg-muted rounded mb-4" />
                <div className="h-4 bg-muted rounded mb-2" />
                <div className="h-4 bg-muted rounded w-3/4" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8 animate-slide-in-up">
          <h1 className="text-3xl font-bold text-gradient mb-4">My Bookings</h1>
          <p className="text-muted-foreground">Manage and track your bus bookings</p>
        </div>

        {bookingHistory.length === 0 ? (
          <div className="text-center py-20">
            <Ticket className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" />
            <h3 className="text-2xl font-bold mb-2">No Bookings Found</h3>
            <p className="text-muted-foreground mb-6">
              You haven't made any bookings yet. Start planning your journey!
            </p>
            <Link to="/">
              <Button className="btn-hero">Book Your First Trip</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {bookingHistory.map((booking, index) => (
              <Card 
                key={booking.id} 
                className="card-bus animate-slide-in-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-0">
                  {/* Ticket Display */}
                  <div id={`ticket-${booking.id}`} className="bg-gradient-card p-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Booking Info */}
                      <div className="lg:col-span-2 space-y-4">
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xl font-bold text-foreground">
                              {booking.busDetails.serviceName}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                              {booking.busDetails.busNumber}
                            </p>
                          </div>
                          <Badge 
                            className={
                              booking.status === 'confirmed' 
                                ? 'bg-success text-success-foreground' 
                                : 'bg-warning text-warning-foreground'
                            }
                          >
                            {booking.status}
                          </Badge>
                        </div>

                        {/* Route & Time */}
                        <div className="flex items-center gap-6">
                          <div className="text-center">
                            <div className="text-2xl font-bold text-primary">
                              {booking.busDetails.departureTime}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {booking.busDetails.route.from}
                            </div>
                          </div>
                          
                          <div className="flex-1 text-center">
                            <ArrowRight className="h-6 w-6 mx-auto text-muted-foreground" />
                            <div className="text-xs text-muted-foreground mt-1">
                              {new Date(booking.journeyDate).toLocaleDateString()}
                            </div>
                          </div>
                          
                          <div className="text-center">
                            <div className="text-2xl font-bold text-secondary">
                              {booking.busDetails.arrivalTime}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {booking.busDetails.route.to}
                            </div>
                          </div>
                        </div>

                        {/* Passenger Details */}
                        <div className="space-y-2">
                          <h4 className="font-semibold flex items-center gap-2">
                            <User className="h-4 w-4" />
                            Passengers ({booking.passengers.length})
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {booking.passengers.map((passenger) => (
                              <div 
                                key={passenger.id}
                                className="flex items-center justify-between p-2 bg-background/50 rounded"
                              >
                                <span className="text-sm">{passenger.name}</span>
                                <Badge variant="outline" className="text-xs">
                                  Seat {passenger.seatNumber}
                                </Badge>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* PNR & Amount */}
                        <div className="flex items-center justify-between pt-4 border-t border-border/50">
                          <div>
                            <span className="text-sm text-muted-foreground">PNR: </span>
                            <span className="font-mono font-semibold">{booking.pnr}</span>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold text-primary">
                              ₹{booking.totalAmount}
                            </div>
                            <div className="text-xs text-success">Paid</div>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="h-4 w-4" />
                            <span>Booked on {new Date(booking.bookingDate).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Clock className="h-4 w-4" />
                            <span>Journey on {new Date(booking.journeyDate).toLocaleDateString()}</span>
                          </div>
                        </div>

                        <div className="space-y-2">
                          <Button
                            onClick={() => generatePDF(booking)}
                            variant="outline"
                            className="w-full"
                          >
                            <Download className="mr-2 h-4 w-4" />
                            Download Ticket
                          </Button>

                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="outline" className="w-full">
                                <Share2 className="mr-2 h-4 w-4" />
                                Share Ticket
                              </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent className="w-48">
                              <DropdownMenuItem onClick={() => shareTicket(booking, 'copy')}>
                                <Copy className="mr-2 h-4 w-4" />
                                Copy Link
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => shareTicket(booking, 'email')}>
                                <Mail className="mr-2 h-4 w-4" />
                                Email
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => shareTicket(booking, 'whatsapp')}>
                                <MessageSquare className="mr-2 h-4 w-4" />
                                WhatsApp
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>

                          <Link to="/track" className="block">
                            <Button className="w-full btn-bus">
                              <MapPin className="mr-2 h-4 w-4" />
                              Track Bus
                            </Button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBookings;