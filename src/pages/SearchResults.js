import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Clock, MapPin, Star, Users, Wifi, SnowflakeIcon, Zap, Music } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { setSelectedBus, setTrackingBus } from '@/store/slices/busSlice';
// Mock data for demonstration
const mockBusData = [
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
const SearchResults = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [buses, setBuses] = useState([]);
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
    const handleTrackBus = (bus) => {
        dispatch(setTrackingBus(bus));
        navigate('/track');
    };
    const handleSelectSeats = (bus) => {
        dispatch(setSelectedBus(bus));
        navigate(`/seat-selection/${bus.id}`);
    };
    const getAmenityIcon = (amenity) => {
        switch (amenity.toLowerCase()) {
            case 'wifi':
                return _jsx(Wifi, { className: "h-4 w-4" });
            case 'ac':
                return _jsx(SnowflakeIcon, { className: "h-4 w-4" });
            case 'charging point':
                return _jsx(Zap, { className: "h-4 w-4" });
            case 'entertainment':
                return _jsx(Music, { className: "h-4 w-4" });
            default:
                return _jsx("div", { className: "h-4 w-4 rounded-full bg-primary" });
        }
    };
    if (loading) {
        return (_jsx("div", { className: "container py-20", children: _jsx("div", { className: "grid grid-cols-1 gap-6", children: [1, 2, 3].map((i) => (_jsxs("div", { className: "card-bus animate-pulse", children: [_jsx("div", { className: "h-8 bg-muted rounded mb-4" }), _jsx("div", { className: "h-4 bg-muted rounded mb-2" }), _jsx("div", { className: "h-4 bg-muted rounded w-3/4" })] }, i))) }) }));
    }
    return (_jsxs("div", { className: "container py-8", children: [_jsxs("div", { className: "mb-8 animate-slide-in-up", children: [_jsx("h1", { className: "text-3xl font-bold text-gradient mb-4", children: "Available Buses" }), _jsxs("div", { className: "flex items-center gap-4 text-muted-foreground", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(MapPin, { className: "h-5 w-5 text-primary" }), _jsx("span", { children: from })] }), _jsx("div", { className: "text-primary", children: "\u2192" }), _jsxs("div", { className: "flex items-center gap-2", children: [_jsx(MapPin, { className: "h-5 w-5 text-secondary" }), _jsx("span", { children: to })] }), _jsx("div", { className: "ml-4 text-sm", children: new Date(date).toLocaleDateString() })] })] }), _jsx("div", { className: "grid grid-cols-1 gap-6", children: buses.map((bus, index) => (_jsx("div", { className: "card-bus group animate-slide-in-up", style: { animationDelay: `${index * 100}ms` }, children: _jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-4 gap-6 items-center", children: [_jsxs("div", { className: "lg:col-span-2 space-y-4", children: [_jsxs("div", { className: "flex items-center justify-between", children: [_jsx("h3", { className: "text-xl font-bold text-foreground group-hover:text-primary transition-colors", children: bus.serviceName }), _jsx(Badge, { variant: "secondary", className: "font-semibold", children: bus.serviceType })] }), _jsxs("div", { className: "flex items-center gap-2 text-sm text-muted-foreground", children: [_jsx("span", { className: "font-medium text-foreground", children: bus.busNumber }), _jsxs("div", { className: "flex items-center gap-1", children: [_jsx(Star, { className: "h-4 w-4 fill-warning text-warning" }), _jsx("span", { children: bus.rating })] })] }), _jsxs("div", { className: "flex items-center gap-6", children: [_jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-2xl font-bold text-primary", children: bus.departureTime }), _jsx("div", { className: "text-sm text-muted-foreground", children: from })] }), _jsxs("div", { className: "flex-1 text-center", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-1", children: [_jsx(Clock, { className: "h-4 w-4 text-muted-foreground" }), _jsx("span", { className: "text-sm text-muted-foreground", children: bus.duration })] }), _jsx("div", { className: "w-full h-1 bg-muted rounded-full", children: _jsx("div", { className: "w-1/3 h-full bg-gradient-primary rounded-full" }) })] }), _jsxs("div", { className: "text-center", children: [_jsx("div", { className: "text-2xl font-bold text-secondary", children: bus.arrivalTime }), _jsx("div", { className: "text-sm text-muted-foreground", children: to })] })] }), _jsx("div", { className: "flex items-center gap-3", children: bus.amenities.slice(0, 4).map((amenity) => (_jsxs("div", { className: "flex items-center gap-1 text-xs text-muted-foreground", children: [getAmenityIcon(amenity), _jsx("span", { children: amenity })] }, amenity))) })] }), _jsxs("div", { className: "text-center space-y-2", children: [_jsxs("div", { className: "text-2xl font-bold text-foreground", children: ["\u20B9", bus.price] }), _jsxs("div", { className: "flex items-center justify-center gap-2 text-sm", children: [_jsx(Users, { className: "h-4 w-4 text-success" }), _jsxs("span", { className: "text-success font-medium", children: [bus.availableSeats, " available"] })] })] }), _jsxs("div", { className: "space-y-3", children: [_jsx(Button, { onClick: () => handleTrackBus(bus), variant: "outline", className: "w-full hover:bg-primary hover:text-primary-foreground transition-all duration-300", children: "Track Bus" }), _jsx(Button, { onClick: () => handleSelectSeats(bus), className: "w-full btn-hero", children: "Select Seats" })] })] }) }, bus.id))) }), buses.length === 0 && !loading && (_jsxs("div", { className: "text-center py-20", children: [_jsx("div", { className: "text-6xl mb-4", children: "\uD83D\uDE8C" }), _jsx("h3", { className: "text-2xl font-bold mb-2", children: "No buses found" }), _jsx("p", { className: "text-muted-foreground", children: "No buses available for this route on the selected date." })] }))] }));
};
export default SearchResults;
