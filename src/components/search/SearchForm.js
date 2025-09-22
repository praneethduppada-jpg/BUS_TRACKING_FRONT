import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Search, ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Calendar as CalendarComponent } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { VoiceSearch } from '@/components/common/VoiceSearch';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';
export const SearchForm = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        from: '',
        to: '',
        date: new Date(),
    });
    const [isDateOpen, setIsDateOpen] = useState(false);
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.from || !formData.to) {
            return;
        }
        // Navigate to search results with query parameters
        const searchParams = new URLSearchParams({
            from: formData.from,
            to: formData.to,
            date: formData.date.toISOString(),
        });
        navigate(`/search?${searchParams.toString()}`);
    };
    const handleSwapCities = () => {
        setFormData(prev => ({
            ...prev,
            from: prev.to,
            to: prev.from,
        }));
    };
    const handleVoiceResult = (field) => (text) => {
        setFormData(prev => ({
            ...prev,
            [field]: text,
        }));
    };
    return (_jsx("div", { className: "w-full max-w-4xl mx-auto", children: _jsxs("form", { onSubmit: handleSubmit, className: "card-bus space-y-6 animate-scale-in", children: [_jsxs("div", { className: "text-center mb-6", children: [_jsx("h2", { className: "text-2xl font-bold text-gradient mb-2", children: "Find Your Perfect Bus" }), _jsx("p", { className: "text-muted-foreground", children: "Search and book bus tickets with ease" })] }), _jsxs("div", { className: "grid grid-cols-1 md:grid-cols-3 gap-6", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs(Label, { htmlFor: "from", className: "text-sm font-medium flex items-center gap-2", children: [_jsx(MapPin, { className: "h-4 w-4 text-primary" }), "From"] }), _jsxs("div", { className: "relative flex items-center gap-2", children: [_jsx(Input, { id: "from", type: "text", placeholder: "Enter departure city", value: formData.from, onChange: (e) => setFormData(prev => ({ ...prev, from: e.target.value })), className: "flex-1 h-12 text-base rounded-xl border-2 focus:border-primary transition-all duration-300", required: true }), _jsx(VoiceSearch, { onResult: handleVoiceResult('from'), placeholder: "Say departure city", size: "sm" })] })] }), _jsx("div", { className: "flex items-end justify-center", children: _jsx(Button, { type: "button", variant: "outline", size: "icon", onClick: handleSwapCities, className: "h-12 w-12 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110", children: _jsx(ArrowUpDown, { className: "h-5 w-5" }) }) }), _jsxs("div", { className: "space-y-2", children: [_jsxs(Label, { htmlFor: "to", className: "text-sm font-medium flex items-center gap-2", children: [_jsx(MapPin, { className: "h-4 w-4 text-secondary" }), "To"] }), _jsxs("div", { className: "relative flex items-center gap-2", children: [_jsx(Input, { id: "to", type: "text", placeholder: "Enter destination city", value: formData.to, onChange: (e) => setFormData(prev => ({ ...prev, to: e.target.value })), className: "flex-1 h-12 text-base rounded-xl border-2 focus:border-primary transition-all duration-300", required: true }), _jsx(VoiceSearch, { onResult: handleVoiceResult('to'), placeholder: "Say destination city", size: "sm" })] })] }), _jsxs("div", { className: "space-y-2 md:col-span-2", children: [_jsxs(Label, { className: "text-sm font-medium flex items-center gap-2", children: [_jsx(Calendar, { className: "h-4 w-4 text-accent" }), "Journey Date"] }), _jsxs(Popover, { open: isDateOpen, onOpenChange: setIsDateOpen, children: [_jsx(PopoverTrigger, { asChild: true, children: _jsxs(Button, { variant: "outline", className: cn("w-full h-12 text-base rounded-xl border-2 justify-start text-left font-normal transition-all duration-300", !formData.date && "text-muted-foreground", "hover:border-primary focus:border-primary"), children: [_jsx(Calendar, { className: "mr-2 h-5 w-5" }), formData.date ? format(formData.date, "PPP") : "Pick a date"] }) }), _jsx(PopoverContent, { className: "w-auto p-0 mr-4", align: "start", children: _jsx(CalendarComponent, { mode: "single", selected: formData.date, onSelect: (date) => {
                                                    if (date) {
                                                        setFormData(prev => ({ ...prev, date }));
                                                        setIsDateOpen(false);
                                                    }
                                                }, disabled: (date) => date < new Date(), initialFocus: true, className: "rounded-md border-0" }) })] })] }), _jsx("div", { className: "flex items-end", children: _jsxs(Button, { type: "submit", className: "w-full h-12 text-base font-semibold rounded-xl btn-hero transform hover:scale-105 transition-all duration-300", children: [_jsx(Search, { className: "mr-2 h-5 w-5" }), "Search Buses"] }) })] })] }) }));
};
