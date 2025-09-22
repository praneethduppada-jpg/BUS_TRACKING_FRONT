import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Ticket, Download, Share2, MapPin, Clock, User, Calendar, ArrowRight, Copy, Mail, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, } from '@/components/ui/dropdown-menu';
import { setBookingHistory } from '@/store/slices/bookingSlice';
import { toast } from 'sonner';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
const MyBookings = () => {
    const dispatch = useDispatch();
    const { bookingHistory } = useSelector((state) => state.booking);
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!isAuthenticated)
            return;
        // Mock booking data
        const mockBookings = [
            {
                id: 'booking-1',
                busId: '1',
                userId: user?.id || '1',
                bookingDate: new Date().toISOString(),
                journeyDate: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
                passengers: [
                    { id: '1', name: 'John Doe', age: 30, gender: 'male', seatNumber: 'A1' },
                    { id: '2', name: 'Jane Doe', age: 28, gender: 'female', seatNumber: 'A2' }
                ],
                totalAmount: 900,
                status: 'confirmed',
                paymentStatus: 'paid',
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
    const generatePDF = async (booking) => {
        const ticketElement = document.getElementById(`ticket-${booking.id}`);
        if (!ticketElement)
            return;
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
        }
        catch (error) {
            toast.error('Failed to generate PDF');
        }
    };
    const shareTicket = (booking, method) => {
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
        return (_jsx("div", { className: "container py-20 text-center", children: _jsxs("div", { className: "max-w-md mx-auto", children: [_jsx(Ticket, { className: "h-16 w-16 mx-auto mb-4 text-muted-foreground" }), _jsx("h2", { className: "text-2xl font-bold mb-2", children: "Login Required" }), _jsx("p", { className: "text-muted-foreground mb-6", children: "Please login to view your booking history" }), _jsx(Link, { to: "/login", children: _jsx(Button, { className: "btn-hero", children: "Login Now" }) })] }) }));
    }
    if (loading) {
        return (_jsx("div", { className: "container py-8", children: _jsx("div", { className: "space-y-6", children: [1, 2].map((i) => (_jsx(Card, { className: "card-bus animate-pulse", children: _jsxs(CardContent, { className: "p-6", children: [_jsx("div", { className: "h-6 bg-muted rounded mb-4" }), _jsx("div", { className: "h-4 bg-muted rounded mb-2" }), _jsx("div", { className: "h-4 bg-muted rounded w-3/4" })] }) }, i))) }) }));
    }
    return (_jsx("div", { className: "container py-8", children: _jsxs("div", { className: "max-w-4xl mx-auto", children: [_jsxs("div", { className: "mb-8 animate-slide-in-up", children: [_jsx("h1", { className: "text-3xl font-bold text-gradient mb-4", children: "My Bookings" }), _jsx("p", { className: "text-muted-foreground", children: "Manage and track your bus bookings" })] }), bookingHistory.length === 0 ? (_jsxs("div", { className: "text-center py-20", children: [_jsx(Ticket, { className: "h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-50" }), _jsx("h3", { className: "text-2xl font-bold mb-2", children: "No Bookings Found" }), _jsx("p", { className: "text-muted-foreground mb-6", children: "You haven't made any bookings yet. Start planning your journey!" }), _jsx(Link, { to: "/", children: _jsx(Button, { className: "btn-hero", children: "Book Your First Trip" }) })] })) : (_jsx("div", { className: "space-y-6", children: bookingHistory.map((booking, index) => (_jsx(Card, { className: "card-bus animate-slide-in-up", style: { animationDelay: `${index * 100}ms` }, children: _jsx(CardContent, { className: "p-0", children: _jsx("div", { id: `ticket-${booking.id}`, className: "bg-gradient-card p-6", children: _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-6", children: [_jsxs("div", { className: "lg:col-span-2 space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("h3", { className: "text-xl font-bold text-foreground", children: booking.busDetails.serviceName }), _jsx("p", { className: "text-sm text-muted-foreground", children: booking.busDetails.busNumber })] }), _jsx(Badge, { className: booking.status === 'confirmed'
                                                                ? 'bg-success text-success-foreground'
                                                                : 'bg-warning text-warning-foreground', children: booking.status })] }), _jsxs("div", { className: "flex items-center gap-6", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-2xl font-bold text-primary", children: booking.busDetails.departureTime }), _jsx("div", { className: "text-sm text-muted-foreground", children: booking.busDetails.route.from })] }), _jsxs("div", { className: "flex-1 text-center", children: [_jsx(ArrowRight, { className: "h-6 w-6 mx-auto text-muted-foreground" }), _jsx("div", { className: "text-xs text-muted-foreground mt-1", children: new Date(booking.journeyDate).toLocaleDateString() })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-2xl font-bold text-secondary", children: booking.busDetails.arrivalTime }), _jsx("div", { className: "text-sm text-muted-foreground", children: booking.busDetails.route.to })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsxs("h4", { className: "font-semibold flex items-center gap-2", children: [_jsx(User, { className: "h-4 w-4" }), "Passengers (", booking.passengers.length, ")"] }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2", children: booking.passengers.map((passenger) => (_jsxs("div", { className: "flex items-center justify-between p-2 bg-background/50 rounded", children: [_jsx("span", { className: "text-sm", children: passenger.name }), _jsxs(Badge, { variant: "outline", className: "text-xs", children: ["Seat ", passenger.seatNumber] })] }, passenger.id))) })] }), _jsxs("div", { className: "flex items-center justify-between pt-4 border-t border-border/50", children: [_jsxs("div", { children: [_jsx("span", { className: "text-sm text-muted-foreground", children: "PNR: " }), _jsx("span", { className: "font-mono font-semibold", children: booking.pnr })] }), _jsxs("div", { className: "text-right", children: [_jsxs("div", { className: "text-2xl font-bold text-primary", children: ["\u20B9", booking.totalAmount] }), _jsx("div", { className: "text-xs text-success", children: "Paid" })] })] })] }), _jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Calendar, { className: "h-4 w-4" }), _jsxs("span", { children: ["Booked on ", new Date(booking.bookingDate).toLocaleDateString()] })] }), _jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx(Clock, { className: "h-4 w-4" }), _jsxs("span", { children: ["Journey on ", new Date(booking.journeyDate).toLocaleDateString()] })] })] }), _jsxs("div", { className: "space-y-2", children: [_jsxs(Button, { onClick: () => generatePDF(booking), variant: "outline", className: "w-full", children: [_jsx(Download, { className: "mr-2 h-4 w-4" }), "Download Ticket"] }), _jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", className: "w-full", children: [_jsx(Share2, { className: "mr-2 h-4 w-4" }), "Share Ticket"] }) }), _jsxs(DropdownMenuContent, { className: "w-48", children: [_jsxs(DropdownMenuItem, { onClick: () => shareTicket(booking, 'copy'), children: [_jsx(Copy, { className: "mr-2 h-4 w-4" }), "Copy Link"] }), _jsxs(DropdownMenuItem, { onClick: () => shareTicket(booking, 'email'), children: [_jsx(Mail, { className: "mr-2 h-4 w-4" }), "Email"] }), _jsxs(DropdownMenuItem, { onClick: () => shareTicket(booking, 'whatsapp'), children: [_jsx(MessageSquare, { className: "mr-2 h-4 w-4" }), "WhatsApp"] })] })] }), _jsx(Link, { to: "/track", className: "block", children: _jsxs(Button, { className: "w-full btn-bus", children: [_jsx(MapPin, { className: "mr-2 h-4 w-4" }), "Track Bus"] }) })] })] })] }) }) }) }, booking.id))) }))] }) }));
};
export default MyBookings;
