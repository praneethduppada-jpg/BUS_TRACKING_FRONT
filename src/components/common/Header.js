import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { Bus, Moon, Sun, User, LogOut, Menu } from 'lucide-react';
import { logout } from '@/store/slices/authSlice';
import { useTheme } from '@/components/providers/ThemeProvider';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger, } from '@/components/ui/dropdown-menu';
export const Header = () => {
    const { user, isAuthenticated } = useSelector((state) => state.auth);
    const { theme, setTheme } = useTheme();
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const handleLogout = () => {
        dispatch(logout());
        navigate('/');
    };
    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };
    return (_jsx("header", { className: "sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60", children: _jsxs("div", { className: "container flex h-16 items-center justify-between", children: [_jsxs(Link, { to: "/", className: "flex items-center space-x-2 group", children: [_jsxs("div", { className: "relative", children: [_jsx(Bus, { className: "h-8 w-8 text-primary group-hover:text-primary-light transition-colors duration-300" }), _jsx("div", { className: "absolute -inset-1 bg-gradient-primary rounded-full opacity-20 group-hover:opacity-30 transition-opacity duration-300 -z-10" })] }), _jsx("span", { className: "text-xl font-bold text-gradient", children: "BusTracker Pro" })] }), _jsxs("nav", { className: "hidden md:flex items-center space-x-6", children: [_jsx(Link, { to: "/", className: "text-foreground/80 hover:text-foreground transition-colors duration-200 hover:scale-105 transform", children: "Home" }), _jsx(Link, { to: "/track", className: "text-foreground/80 hover:text-foreground transition-colors duration-200 hover:scale-105 transform", children: "Track Bus" }), isAuthenticated && user?.role === 'passenger' && (_jsx(Link, { to: "/my-bookings", className: "text-foreground/80 hover:text-foreground transition-colors duration-200 hover:scale-105 transform", children: "My Bookings" }))] }), _jsxs("div", { className: "flex items-center space-x-4", children: [_jsxs(Button, { variant: "ghost", size: "icon", onClick: toggleTheme, className: "h-10 w-10 hover:bg-accent/20 hover:scale-110 transition-all duration-200", children: [_jsx(Sun, { className: "h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" }), _jsx(Moon, { className: "absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" }), _jsx("span", { className: "sr-only", children: "Toggle theme" })] }), isAuthenticated ? (_jsxs(DropdownMenu, { children: [_jsx(DropdownMenuTrigger, { asChild: true, children: _jsx(Button, { variant: "ghost", className: "relative h-10 w-10 rounded-full hover:bg-accent/20 hover:scale-110 transition-all duration-200", children: _jsx(User, { className: "h-5 w-5" }) }) }), _jsxs(DropdownMenuContent, { className: "w-56 mr-4", align: "end", children: [_jsx("div", { className: "flex items-center justify-start gap-2 p-2", children: _jsxs("div", { className: "flex flex-col space-y-1 leading-none", children: [_jsx("p", { className: "font-medium", children: user?.name }), _jsx("p", { className: "w-[200px] truncate text-sm text-muted-foreground", children: user?.email })] }) }), _jsx(DropdownMenuSeparator, {}), user?.role === 'passenger' && (_jsxs(_Fragment, { children: [_jsx(DropdownMenuItem, { asChild: true, children: _jsx(Link, { to: "/my-bookings", className: "cursor-pointer", children: "My Bookings" }) }), _jsx(DropdownMenuSeparator, {})] })), _jsxs(DropdownMenuItem, { onClick: handleLogout, className: "cursor-pointer text-destructive", children: [_jsx(LogOut, { className: "mr-2 h-4 w-4" }), "Logout"] })] })] })) : (_jsx(Button, { onClick: () => navigate('/login'), className: "btn-hero animate-scale-in", children: "Login" })), _jsx(Button, { variant: "ghost", size: "icon", className: "md:hidden h-10 w-10 hover:bg-accent/20", children: _jsx(Menu, { className: "h-5 w-5" }) })] })] }) }));
};
