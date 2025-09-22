import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { Car, User, UserCheck, UserX, MapPin, Clock, Star, ArrowRight, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { selectSeat, deselectSeat, setPassengerDetails, updatePassengerDetail, setTotalAmount } from '@/store/slices/bookingSlice';
import { toast } from 'sonner';
const SeatSelection = () => {
    const { busId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { selectedBus } = useSelector((state) => state.bus);
    const { selectedSeats, passengerDetails, totalAmount, selectedBus: bookingSelectedBus } = useSelector((state) => state.booking);
    const { user } = useSelector((state) => state.auth);
    const [currentStep, setCurrentStep] = useState('seats');
    // Mock seat layout (45 seats for AC bus)
    const [seatLayout, setSeatLayout] = useState([]);
    useEffect(() => {
        if (!selectedBus) {
            navigate('/');
            return;
        }
        // Generate seat layout
        const seats = [];
        const totalSeats = selectedBus.totalSeats;
        const seatsPerRow = 4; // 2 + 2 configuration
        const rows = Math.ceil(totalSeats / seatsPerRow);
        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < seatsPerRow; col++) {
                if (seats.length >= totalSeats)
                    break;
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
    const handleSeatClick = (seat) => {
        if (seat.status === 'booked')
            return;
        if (selectedSeats.includes(seat.number)) {
            dispatch(deselectSeat(seat.number));
            setSeatLayout(prev => prev.map(s => s.number === seat.number ? { ...s, status: 'available' } : s));
        }
        else if (selectedSeats.length < 6) {
            dispatch(selectSeat(seat.number));
            setSeatLayout(prev => prev.map(s => s.number === seat.number ? { ...s, status: 'selected' } : s));
        }
        else {
            toast.error('Maximum 6 seats can be selected');
        }
    };
    const handleContinueToPassenger = () => {
        if (selectedSeats.length === 0) {
            toast.error('Please select at least one seat');
            return;
        }
        const amount = selectedSeats.length * selectedBus.price;
        dispatch(setTotalAmount(amount));
        // Initialize passenger details
        const passengers = selectedSeats.map((seatNumber, index) => ({
            id: `passenger-${index}`,
            name: '',
            age: 18,
            gender: 'male',
            seatNumber
        }));
        dispatch(setPassengerDetails(passengers));
        setCurrentStep('passenger');
    };
    const handlePassengerDetailChange = (index, field, value) => {
        dispatch(updatePassengerDetail({ index, details: { [field]: value } }));
    };
    const handleContinueToPayment = () => {
        if (selectedSeats.length === 0) {
            toast.error('Please select at least one seat');
            return;
        }
        if (passengerDetails.length !== selectedSeats.length) {
            toast.error('Please fill passenger details for all selected seats');
            return;
        }
        if (!user) {
            toast.error('Please login to continue');
            navigate('/login?redirect=payment');
            return;
        }
        navigate('/payment');
    };
    const getSeatIcon = (seat) => {
        switch (seat.status) {
            case 'available':
                return _jsx(User, { className: "h-6 w-6 text-success" });
            case 'selected':
                return _jsx(UserCheck, { className: "h-6 w-6 text-primary" });
            case 'booked':
                return _jsx(UserX, { className: "h-6 w-6 text-muted-foreground" });
            default:
                return _jsx(User, { className: "h-6 w-6" });
        }
    };
    const getSeatClass = (seat) => {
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
        return _jsx("div", { children: "Loading..." });
    }
    return (_jsx("div", { className: "container py-8", children: _jsxs("div", { className: "max-w-6xl mx-auto", children: [_jsxs("div", { className: "mb-8 animate-slide-in-up", children: [_jsx("h1", { className: "text-3xl font-bold text-gradient mb-4", children: currentStep === 'seats' ? 'Select Your Seats' :
                                currentStep === 'passenger' ? 'Passenger Details' : 'Payment' }), _jsx(Card, { className: "card-bus", children: _jsx(CardContent, { className: "p-4", children: _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-4 gap-4 items-center", children: [_jsxs("div", { children: [_jsx("h3", { className: "font-semibold", children: selectedBus.serviceName }), _jsx("p", { className: "text-sm text-muted-foreground", children: selectedBus.busNumber })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(MapPin, { className: "h-4 w-4 text-primary" }), _jsx("span", { children: selectedBus.route.from }), _jsx(ArrowRight, { className: "h-4 w-4" }), _jsx("span", { children: selectedBus.route.to })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Clock, { className: "h-4 w-4 text-accent" }), _jsxs("span", { children: [selectedBus.departureTime, " - ", selectedBus.arrivalTime] })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Star, { className: "h-4 w-4 fill-warning text-warning" }), _jsx("span", { children: selectedBus.rating }), _jsx(Badge, { variant: "secondary", children: selectedBus.serviceType })] })] }) }) })] }), currentStep === 'seats' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsx("div", { className: "lg:col-span-2", children: _jsxs(Card, { className: "card-bus", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center justify-between", children: [_jsx("span", { children: "Select Seats (Max 6)" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Users, { className: "h-5 w-5 text-muted-foreground" }), _jsxs("span", { className: "text-sm", children: [selectedSeats.length, " selected"] })] })] }) }), _jsxs(CardContent, { children: [_jsxs("div", { className: "mb-6 p-4 bg-muted/30 rounded-lg", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-2", children: [_jsx(Car, { className: "h-8 w-8 text-primary animate-spin-slow" }), _jsx("span", { className: "font-semibold", children: "Driver" })] }), _jsx("div", { className: "w-full h-1 bg-border rounded" })] }), _jsx("div", { className: "space-y-4", children: Array.from({ length: Math.ceil(seatLayout.length / 4) }).map((_, rowIndex) => (_jsxs("div", { className: "flex justify-center items-center gap-4", children: [_jsx("div", { className: "flex gap-2", children: seatLayout
                                                                .slice(rowIndex * 4, rowIndex * 4 + 2)
                                                                .map(seat => (_jsxs("button", { onClick: () => handleSeatClick(seat), className: `${getSeatClass(seat)} transform transition-all duration-200 hover:scale-110 relative group`, disabled: seat.status === 'booked', title: `Seat ${seat.number} - ₹${seat.price}`, children: [getSeatIcon(seat), _jsx("span", { className: "absolute -top-6 text-xs font-mono", children: seat.number }), seat.status === 'selected' && (_jsx("div", { className: "absolute -inset-1 bg-primary/20 rounded-lg animate-pulse" }))] }, seat.id))) }), _jsx("div", { className: "w-8 flex justify-center", children: _jsx("div", { className: "w-px h-8 bg-border" }) }), _jsx("div", { className: "flex gap-2", children: seatLayout
                                                                .slice(rowIndex * 4 + 2, rowIndex * 4 + 4)
                                                                .map(seat => (_jsxs("button", { onClick: () => handleSeatClick(seat), className: `${getSeatClass(seat)} transform transition-all duration-200 hover:scale-110 relative group`, disabled: seat.status === 'booked', title: `Seat ${seat.number} - ₹${seat.price}`, children: [getSeatIcon(seat), _jsx("span", { className: "absolute -top-6 text-xs font-mono", children: seat.number }), seat.status === 'selected' && (_jsx("div", { className: "absolute -inset-1 bg-primary/20 rounded-lg animate-pulse" }))] }, seat.id))) })] }, rowIndex))) }), _jsx("div", { className: "mt-8 pt-6 border-t border-border", children: _jsxs("div", { className: "flex flex-wrap justify-center gap-6 text-sm", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(User, { className: "h-5 w-5 text-success" }), _jsx("span", { children: "Available" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(UserCheck, { className: "h-5 w-5 text-primary" }), _jsx("span", { children: "Selected" })] }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(UserX, { className: "h-5 w-5 text-muted-foreground" }), _jsx("span", { children: "Booked" })] })] }) })] })] }) }), _jsx("div", { children: _jsxs(Card, { className: "card-bus sticky top-8", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Booking Summary" }) }), _jsx(CardContent, { className: "space-y-4", children: selectedSeats.length > 0 ? (_jsxs(_Fragment, { children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Selected Seats:" }), _jsx("span", { className: "font-mono", children: selectedSeats.join(', ') })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Seat Price:" }), _jsxs("span", { children: ["\u20B9", selectedBus.price, " \u00D7 ", selectedSeats.length] })] }), _jsx("div", { className: "border-t pt-2", children: _jsxs("div", { className: "flex justify-between font-semibold text-lg", children: [_jsx("span", { children: "Total Amount:" }), _jsxs("span", { className: "text-primary", children: ["\u20B9", selectedSeats.length * selectedBus.price] })] }) })] }), _jsx(Button, { onClick: handleContinueToPassenger, className: "w-full btn-hero", children: "Continue to Passenger Details" })] })) : (_jsxs("div", { className: "text-center py-8 text-muted-foreground", children: [_jsx(Users, { className: "h-12 w-12 mx-auto mb-2 opacity-50" }), _jsx("p", { children: "Select seats to see pricing" })] })) })] }) })] })), currentStep === 'passenger' && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [_jsx("div", { className: "lg:col-span-2", children: _jsxs(Card, { className: "card-bus", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Passenger Details" }) }), _jsxs(CardContent, { className: "space-y-6", children: [passengerDetails.map((passenger, index) => (_jsxs("div", { className: "p-4 border border-border rounded-lg space-y-4", children: [_jsxs("h4", { className: "font-semibold flex items-center gap-2", children: [_jsx(User, { className: "h-4 w-4" }), "Passenger ", index + 1, " (Seat ", passenger.seatNumber, ")"] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsx(Label, { htmlFor: `name-${index}`, children: "Full Name *" }), _jsx(Input, { id: `name-${index}`, placeholder: "Enter full name", value: passenger.name, onChange: (e) => handlePassengerDetailChange(index, 'name', e.target.value), required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx(Label, { htmlFor: `age-${index}`, children: "Age *" }), _jsx(Input, { id: `age-${index}`, type: "number", min: "1", max: "100", placeholder: "Age", value: passenger.age, onChange: (e) => handlePassengerDetailChange(index, 'age', parseInt(e.target.value) || 18), required: true })] }), _jsxs("div", { className: "space-y-2", children: [_jsx(Label, { htmlFor: `gender-${index}`, children: "Gender *" }), _jsxs(Select, { value: passenger.gender, onValueChange: (value) => handlePassengerDetailChange(index, 'gender', value), children: [_jsx(SelectTrigger, { children: _jsx(SelectValue, {}) }), _jsxs(SelectContent, { children: [_jsx(SelectItem, { value: "male", children: "Male" }), _jsx(SelectItem, { value: "female", children: "Female" }), _jsx(SelectItem, { value: "other", children: "Other" })] })] })] })] })] }, passenger.id))), _jsxs("div", { className: "flex gap-4", children: [_jsx(Button, { variant: "outline", onClick: () => setCurrentStep('seats'), className: "flex-1", children: "Back to Seats" }), _jsx(Button, { onClick: handleContinueToPayment, className: "flex-1 btn-hero", children: "Continue to Payment" })] })] })] }) }), _jsx("div", { children: _jsxs(Card, { className: "card-bus sticky top-8", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Final Summary" }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "space-y-2 text-sm", children: [_jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Bus:" }), _jsx("span", { children: selectedBus.busNumber })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Route:" }), _jsxs("span", { children: [selectedBus.route.from, " \u2192 ", selectedBus.route.to] })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Time:" }), _jsx("span", { children: selectedBus.departureTime })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Seats:" }), _jsx("span", { className: "font-mono", children: selectedSeats.join(', ') })] }), _jsxs("div", { className: "flex justify-between", children: [_jsx("span", { children: "Passengers:" }), _jsx("span", { children: selectedSeats.length })] })] }), _jsx("div", { className: "border-t pt-4", children: _jsxs("div", { className: "flex justify-between font-semibold text-lg", children: [_jsx("span", { children: "Total Amount:" }), _jsxs("span", { className: "text-primary", children: ["\u20B9", totalAmount] })] }) })] })] }) })] }))] }) }));
};
export default SeatSelection;
