import { jsx as _jsx, jsxs as _jsxs, Fragment as _Fragment } from "react/jsx-runtime";
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Bus, User, Shield, Building2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { loginSuccess } from '@/store/slices/authSlice';
import { toast } from 'sonner';
const Login = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const handleLogin = async (role, email, password) => {
        setLoading(true);
        // Simulate API call
        setTimeout(() => {
            const mockUser = {
                id: '1',
                name: role === 'passenger' ? 'John Doe' :
                    role === 'conductor_driver' ? 'Driver Smith' :
                        role === 'admin' ? 'Admin Kumar' : 'Municipal Officer',
                email,
                role,
                phoneNumber: '+91 9876543210'
            };
            dispatch(loginSuccess(mockUser));
            toast.success(`Welcome back, ${mockUser.name}!`);
            // Check if coming from payment flow
            const urlParams = new URLSearchParams(window.location.search);
            const redirectTo = urlParams.get('redirect');
            if (redirectTo === 'payment') {
                navigate('/payment');
            }
            else {
                // Navigate based on role
                switch (role) {
                    case 'passenger':
                        navigate('/');
                        break;
                    case 'conductor_driver':
                        navigate('/staff');
                        break;
                    case 'admin':
                        navigate('/admin');
                        break;
                    case 'municipal':
                        navigate('/municipal');
                        break;
                }
            }
            setLoading(false);
        }, 1000);
    };
    const LoginForm = ({ role, title, icon }) => {
        const [email, setEmail] = useState('');
        const [password, setPassword] = useState('');
        const onSubmit = (e) => {
            e.preventDefault();
            handleLogin(role, email, password);
        };
        return (_jsxs("form", { onSubmit: onSubmit, className: "space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsx(Label, { htmlFor: `${role}-email`, children: "Email" }), _jsx(Input, { id: `${role}-email`, type: "email", placeholder: "Enter your email", value: email, onChange: (e) => setEmail(e.target.value), required: true, className: "h-12" })] }), _jsxs("div", { className: "space-y-2", children: [_jsx(Label, { htmlFor: `${role}-password`, children: "Password" }), _jsx(Input, { id: `${role}-password`, type: "password", placeholder: "Enter your password", value: password, onChange: (e) => setPassword(e.target.value), required: true, className: "h-12" })] }), _jsx(Button, { type: "submit", className: "w-full h-12 btn-hero", disabled: loading, children: loading ? (_jsxs("div", { className: "loading-dots", children: [_jsx("div", {}), _jsx("div", {}), _jsx("div", {})] })) : (_jsxs(_Fragment, { children: [icon, _jsxs("span", { className: "ml-2", children: ["Login as ", title] })] })) })] }));
    };
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-background to-muted/20 flex items-center justify-center p-4", children: _jsxs("div", { className: "w-full max-w-md animate-scale-in", children: [_jsxs("div", { className: "text-center mb-8", children: [_jsxs("div", { className: "flex items-center justify-center gap-2 mb-4", children: [_jsx(Bus, { className: "h-8 w-8 text-primary" }), _jsx("span", { className: "text-2xl font-bold text-gradient", children: "BusTracker Pro" })] }), _jsx("h1", { className: "text-3xl font-bold mb-2", children: "Welcome Back" }), _jsx("p", { className: "text-muted-foreground", children: "Choose your login type to continue" })] }), _jsxs(Card, { className: "card-bus", children: [_jsxs(CardHeader, { className: "text-center pb-4", children: [_jsx(CardTitle, { className: "text-xl", children: "Login Portal" }), _jsx(CardDescription, { children: "Access your dashboard with secure login" })] }), _jsx(CardContent, { children: _jsxs(Tabs, { defaultValue: "passenger", className: "w-full", children: [_jsxs(TabsList, { className: "grid w-full grid-cols-2 mb-6", children: [_jsxs(TabsTrigger, { value: "passenger", className: "flex items-center gap-2", children: [_jsx(User, { className: "h-4 w-4" }), "User"] }), _jsxs(TabsTrigger, { value: "staff", className: "flex items-center gap-2", children: [_jsx(Shield, { className: "h-4 w-4" }), "Staff"] })] }), _jsx(TabsContent, { value: "passenger", children: _jsx(LoginForm, { role: "passenger", title: "Passenger", icon: _jsx(User, { className: "h-5 w-5" }) }) }), _jsx(TabsContent, { value: "staff", children: _jsxs(Tabs, { defaultValue: "conductor_driver", className: "w-full", children: [_jsxs(TabsList, { className: "grid w-full grid-cols-3 mb-4", children: [_jsx(TabsTrigger, { value: "conductor_driver", className: "text-xs", children: "Driver" }), _jsx(TabsTrigger, { value: "admin", className: "text-xs", children: "Admin" }), _jsx(TabsTrigger, { value: "municipal", className: "text-xs", children: "Municipal" })] }), _jsx(TabsContent, { value: "conductor_driver", children: _jsx(LoginForm, { role: "conductor_driver", title: "Driver/Conductor", icon: _jsx(Users, { className: "h-5 w-5" }) }) }), _jsx(TabsContent, { value: "admin", children: _jsx(LoginForm, { role: "admin", title: "Admin", icon: _jsx(Shield, { className: "h-5 w-5" }) }) }), _jsx(TabsContent, { value: "municipal", children: _jsx(LoginForm, { role: "municipal", title: "Municipal Officer", icon: _jsx(Building2, { className: "h-5 w-5" }) }) })] }) })] }) })] }), _jsx("div", { className: "text-center mt-6 text-sm text-muted-foreground", children: _jsx("p", { children: "Demo credentials work with any email/password combination" }) })] }) }));
};
export default Login;
