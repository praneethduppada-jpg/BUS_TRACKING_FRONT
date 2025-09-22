import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { MapPin, Navigation, Clock, AlertCircle, Phone, User } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { setTrackingBus, updateBusLocation } from '@/store/slices/busSlice';
import { VoiceSearch } from '@/components/common/VoiceSearch';
import { toast } from 'sonner';
const BusTracking = () => {
    const dispatch = useDispatch();
    const { trackingBus } = useSelector((state) => state.bus);
    const [busNumber, setBusNumber] = useState('');
    const [loading, setLoading] = useState(false);
    const mapRef = useRef(null);
    // Mock bus tracking data
    const mockBusData = {
        id: '1',
        busNumber: 'AP39Z9999',
        serviceName: 'Hyderabad - Vijayawada Express',
        serviceType: 'AC',
        route: {
            from: 'HYDERABAD',
            to: 'Vijayawada',
            stops: [
                { id: '1', name: 'HYDERABAD', coordinates: [17.3850, 78.4867], arrivalTime: '06:00', departureTime: '06:00' },
                { id: '2', name: 'Bhongir', coordinates: [17.5173, 78.8903], arrivalTime: '07:15', departureTime: '07:20' },
                { id: '3', name: 'Suryapet', coordinates: [17.1404, 79.6190], arrivalTime: '08:30', departureTime: '08:35' },
                { id: '4', name: 'Vijayawada', coordinates: [16.5062, 80.6480], arrivalTime: '10:30', departureTime: '10:30' },
            ]
        },
        departureTime: '06:00',
        arrivalTime: '10:30',
        duration: '4h 30m',
        totalSeats: 45,
        availableSeats: 32,
        price: 450,
        amenities: ['WiFi', 'AC', 'Charging Point', 'Entertainment'],
        currentLocation: [17.4400, 79.1000], // Somewhere between Hyderabad and Vijayawada
        status: 'in_transit',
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
        if (!trackingBus)
            return;
        const interval = setInterval(() => {
            // Simulate bus movement
            const newLat = trackingBus.currentLocation[0] + (Math.random() - 0.5) * 0.01;
            const newLng = trackingBus.currentLocation[1] + (Math.random() - 0.5) * 0.01;
            dispatch(updateBusLocation({
                busId: trackingBus.id,
                location: [newLat, newLng]
            }));
        }, 5000);
        return () => clearInterval(interval);
    }, [trackingBus, dispatch]);
    const calculateETA = () => {
        if (!trackingBus)
            return 'N/A';
        // Mock ETA calculation
        return '45 minutes';
    };
    const getCurrentProgress = () => {
        if (!trackingBus)
            return 0;
        // Mock progress calculation
        return 65; // 65% of journey completed
    };
    return (_jsx("div", { className: "container py-8", children: _jsxs("div", { className: "max-w-6xl mx-auto", children: [_jsxs("div", { className: "text-center mb-8 animate-slide-in-up", children: [_jsx("h1", { className: "text-3xl font-bold text-gradient mb-4", children: "Live Bus Tracking" }), _jsx("p", { className: "text-muted-foreground", children: "Track your bus in real-time with live location updates" })] }), !trackingBus && (_jsxs(Card, { className: "card-bus mb-8 animate-scale-in", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Navigation, { className: "h-6 w-6 text-primary" }), "Track Bus"] }) }), _jsx(CardContent, { children: _jsxs("div", { className: "flex flex-col sm:flex-row gap-4 items-end", children: [_jsxs("div", { className: "flex-1 space-y-2", children: [_jsx(Label, { htmlFor: "busNumber", children: "Bus Number" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(Input, { id: "busNumber", placeholder: "Enter bus number (e.g., AP39Z9999)", value: busNumber, onChange: (e) => setBusNumber(e.target.value), className: "h-12 text-base", onKeyPress: (e) => e.key === 'Enter' && handleTrackBus() }), _jsx(VoiceSearch, { onResult: (text) => setBusNumber(text), placeholder: "Say bus number" })] })] }), _jsx(Button, { onClick: handleTrackBus, className: "btn-hero h-12 px-8", disabled: loading, children: loading ? (_jsxs("div", { className: "loading-dots", children: [_jsx("div", {}), _jsx("div", {}), _jsx("div", {})] })) : (_jsxs(_Fragment, { children: [_jsx(Navigation, { className: "mr-2 h-5 w-5" }), "Track Bus"] })) })] }) })] })), trackingBus && (_jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-in-up", children: [_jsx("div", { className: "lg:col-span-2", children: _jsxs(Card, { className: "card-bus h-96", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(MapPin, { className: "h-5 w-5 text-primary" }), "Live Location"] }) }), _jsx(CardContent, { className: "p-0", children: _jsx("div", { ref: mapRef, className: "map-container h-80 relative", children: _jsx("div", { className: "absolute inset-0 bg-gradient-to-br from-blue-50 to-green-50 dark:from-blue-950 dark:to-green-950 rounded-lg", children: _jsx("div", { className: "absolute inset-4 border-2 border-dashed border-border rounded-lg flex items-center justify-center", children: _jsxs("div", { className: "text-center space-y-4", children: [_jsx("div", { className: "text-4xl animate-bounce", children: "\uD83D\uDE8C" }), _jsxs("div", { className: "space-y-2", children: [_jsx("p", { className: "font-semibold", children: "Google Maps Integration" }), _jsxs("p", { className: "text-sm text-muted-foreground", children: ["Bus Location: ", trackingBus.currentLocation?.[0].toFixed(4), ", ", trackingBus.currentLocation?.[1].toFixed(4)] }), _jsx("div", { className: "animate-pulse", children: _jsx(Badge, { variant: "secondary", className: "bg-success/20 text-success", children: "Live Tracking Active" }) })] })] }) }) }) }) })] }) }), _jsxs("div", { className: "space-y-6", children: [_jsxs(Card, { className: "card-bus", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { className: "text-lg", children: trackingBus.serviceName }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Bus Number:" }), _jsx(Badge, { variant: "outline", className: "font-mono", children: trackingBus.busNumber })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Status:" }), _jsx(Badge, { className: "bg-success text-success-foreground", children: trackingBus.status === 'in_transit' ? 'In Transit' : trackingBus.status })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Driver:" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(User, { className: "h-4 w-4" }), _jsx("span", { children: trackingBus.driverName })] })] }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "Service Type:" }), _jsx(Badge, { variant: "secondary", children: trackingBus.serviceType })] })] })] }), _jsxs(Card, { className: "card-bus", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Clock, { className: "h-5 w-5 text-accent" }), "Journey Progress"] }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Progress" }), _jsxs("span", { children: [getCurrentProgress(), "%"] })] }), _jsx("div", { className: "w-full bg-muted rounded-full h-3", children: _jsx("div", { className: "bg-gradient-primary h-3 rounded-full transition-all duration-500 ease-out", style: { width: `${getCurrentProgress()}%` } }) })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4 text-sm", children: [_jsxs("div", { children: [_jsx("div", { className: "text-muted-foreground", children: "Departure" }), _jsx("div", { className: "font-semibold", children: trackingBus.departureTime }), _jsx("div", { className: "text-primary", children: trackingBus.route.from })] }), _jsxs("div", { children: [_jsx("div", { className: "text-muted-foreground", children: "Arrival" }), _jsx("div", { className: "font-semibold", children: trackingBus.arrivalTime }), _jsx("div", { className: "text-secondary", children: trackingBus.route.to })] })] }), _jsx("div", { className: "pt-4 border-t border-border", children: _jsxs("div", { className: "flex items-center justify-between", children: [_jsx("span", { className: "text-muted-foreground", children: "ETA:" }), _jsxs("div", { className: "flex items-center gap-2 text-accent font-semibold", children: [_jsx(AlertCircle, { className: "h-4 w-4" }), calculateETA()] })] }) })] })] }), _jsxs(Card, { className: "card-bus", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Phone, { className: "h-5 w-5 text-destructive" }), "Emergency Contact"] }) }), _jsx(CardContent, { children: _jsxs(Button, { variant: "outline", className: "w-full hover:bg-destructive hover:text-destructive-foreground", children: [_jsx(Phone, { className: "mr-2 h-4 w-4" }), "Call Driver: +91 98765 43210"] }) })] }), _jsx(Button, { onClick: () => dispatch(setTrackingBus(null)), variant: "outline", className: "w-full", children: "Stop Tracking" })] })] }))] }) }));
};
export default BusTracking;
