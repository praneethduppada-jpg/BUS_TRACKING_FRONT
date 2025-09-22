import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Link } from 'react-router-dom';
import { MapPin, TrendingUp } from 'lucide-react';
const popularRoutes = [
    { from: 'HYDERABAD', to: 'Vijayawada', bookings: 2450 },
    { from: 'HYDERABAD', to: 'Visakhapatnam', bookings: 2180 },
    { from: 'Tirupati', to: 'Chennai', bookings: 1950 },
    { from: 'HYDERABAD', to: 'Tirupati', bookings: 1850 },
    { from: 'BENGALURU', to: 'Tirupati', bookings: 1720 },
    { from: 'HYDERABAD', to: 'Nellore', bookings: 1680 },
    { from: 'HYDERABAD', to: 'Ongole', bookings: 1520 },
    { from: 'Vijayawada', to: 'Tirupati', bookings: 1450 },
    { from: 'Vijayawada', to: 'HYDERABAD', bookings: 1380 },
    { from: 'Vijayawada', to: 'BENGALURU', bookings: 1320 },
    { from: 'Vishakapatnam', to: 'HYDERABAD', bookings: 1280 },
    { from: 'Nellore', to: 'BENGALURU', bookings: 1150 },
    { from: 'Chennai', to: 'Tirupati', bookings: 1100 },
    { from: 'BENGALURU', to: 'Vijayawada', bookings: 1050 },
    { from: 'Tirupati', to: 'HYDERABAD', bookings: 980 },
    { from: 'Tirupati', to: 'BENGALURU', bookings: 920 },
    { from: 'Vijayawada', to: 'Vishakapatnam', bookings: 850 },
    { from: 'Vishakapatnam', to: 'Vijayawada', bookings: 820 },
    { from: 'Vishakapatnam', to: 'Kakinada', bookings: 750 },
    { from: 'Vishakapatnam', to: 'Srikakulam', bookings: 680 },
    { from: 'Vishakapatnam', to: 'Rajamahendravaram', bookings: 620 },
];
export const PopularRoutes = () => {
    return (_jsx("section", { className: "py-16 bg-gradient-to-br from-background to-muted/20", children: _jsxs("div", { className: "container", children: [_jsxs("div", { className: "text-center mb-12 animate-slide-in-up", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [_jsx(TrendingUp, { className: "h-8 w-8 text-primary" }), _jsx("h2", { className: "text-3xl md:text-4xl font-bold text-gradient", children: "Popular Routes" })] }), _jsx("p", { className: "text-lg text-muted-foreground max-w-2xl mx-auto", children: "Discover the most traveled routes and book your journey with confidence" })] }), _jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4", children: popularRoutes.map((route, index) => (_jsx(Link, { to: `/search?from=${encodeURIComponent(route.from)}&to=${encodeURIComponent(route.to)}&date=${new Date().toISOString()}`, className: "group", children: _jsxs("div", { className: "card-bus hover:shadow-xl transform hover:scale-[1.02] transition-all duration-500 ease-spring animate-slide-in-up", style: { animationDelay: `${index * 50}ms` }, children: [_jsxs("div", { className: "flex items-center justify-between mb-3", children: [_jsxs("div", { className: "flex items-center gap-2", children: [_jsx(MapPin, { className: "h-5 w-5 text-primary group-hover:text-primary-light transition-colors" }), _jsxs("span", { className: "text-sm font-medium text-muted-foreground", children: ["Route #", index + 1] })] }), _jsxs("div", { className: "text-xs text-accent font-semibold bg-accent/10 px-2 py-1 rounded-full", children: [route.bookings.toLocaleString(), " bookings"] })] }), _jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-3 h-3 rounded-full bg-primary animate-pulse" }), _jsx("span", { className: "font-semibold text-foreground group-hover:text-primary transition-colors", children: route.from })] }), _jsx("div", { className: "ml-6 border-l-2 border-dashed border-muted-foreground/30 h-6" }), _jsxs("div", { className: "flex items-center gap-3", children: [_jsx("div", { className: "w-3 h-3 rounded-full bg-secondary" }), _jsx("span", { className: "font-semibold text-foreground group-hover:text-secondary transition-colors", children: route.to })] })] }), _jsx("div", { className: "mt-4 pt-3 border-t border-border/50", children: _jsxs("div", { className: "flex items-center justify-between text-sm", children: [_jsx("span", { className: "text-muted-foreground", children: "Click to search" }), _jsxs("div", { className: "flex items-center gap-1 text-primary group-hover:text-primary-light transition-colors", children: [_jsx("span", { children: "Book now" }), _jsx("div", { className: "w-2 h-2 rounded-full bg-current animate-bounce" })] })] }) })] }) }, `${route.from}-${route.to}`))) }), _jsx("div", { className: "text-center mt-12", children: _jsxs(Link, { to: "/routes", className: "inline-flex items-center gap-2 btn-hero animate-scale-in", children: [_jsx(MapPin, { className: "h-5 w-5" }), "View All Routes"] }) })] }) }));
};
