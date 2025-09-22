import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { CreditCard, Smartphone, Building2, Wallet, Lock, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { toast } from 'sonner';
const PaymentMethod = () => {
    const navigate = useNavigate();
    const { selectedSeats, selectedBus, passengerDetails } = useSelector((state) => state.booking);
    const [paymentMethod, setPaymentMethod] = useState('upi');
    const [upiId, setUpiId] = useState('');
    const [cardNumber, setCardNumber] = useState('');
    const [expiryDate, setExpiryDate] = useState('');
    const [cvv, setCvv] = useState('');
    const [isProcessing, setIsProcessing] = useState(false);
    const totalAmount = selectedSeats.length * (selectedBus?.price || 0);
    const handlePayment = async () => {
        setIsProcessing(true);
        // Simulate payment processing
        await new Promise(resolve => setTimeout(resolve, 3000));
        toast.success('Payment successful! Your tickets have been booked.');
        setIsProcessing(false);
        navigate('/my-bookings');
    };
    const paymentMethods = [
        {
            id: 'upi',
            name: 'UPI',
            icon: Smartphone,
            description: 'Pay using UPI apps like PhonePe, GPay, Paytm'
        },
        {
            id: 'card',
            name: 'Credit/Debit Card',
            icon: CreditCard,
            description: 'Visa, MasterCard, RuPay accepted'
        },
        {
            id: 'netbanking',
            name: 'Net Banking',
            icon: Building2,
            description: 'All major banks supported'
        },
        {
            id: 'wallet',
            name: 'Digital Wallet',
            icon: Wallet,
            description: 'Paytm, PhonePe, Amazon Pay'
        }
    ];
    return (_jsx("div", { className: "min-h-screen bg-gradient-to-br from-background via-background to-primary/5 py-8", children: _jsxs("div", { className: "container max-w-4xl mx-auto px-4", children: [_jsxs(Button, { variant: "ghost", onClick: () => navigate(-1), className: "mb-6 hover:bg-card", children: [_jsx(ArrowLeft, { className: "w-4 h-4 mr-2" }), "Back"] }), _jsxs("div", { className: "grid lg:grid-cols-3 gap-8", children: [_jsx("div", { className: "lg:col-span-2", children: _jsxs(Card, { className: "shadow-lg border-border/50", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-2", children: [_jsx(Lock, { className: "w-5 h-5 text-success" }), "Select Payment Method"] }) }), _jsx(CardContent, { className: "space-y-6", children: _jsx(RadioGroup, { value: paymentMethod, onValueChange: setPaymentMethod, children: paymentMethods.map((method) => {
                                                const Icon = method.icon;
                                                return (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { className: "flex items-start space-x-3 p-4 rounded-lg border border-border hover:bg-card/50 transition-colors", children: [_jsx(RadioGroupItem, { value: method.id, id: method.id, className: "mt-1" }), _jsx("div", { className: "flex-1", children: _jsxs(Label, { htmlFor: method.id, className: "flex items-center gap-3 cursor-pointer", children: [_jsx(Icon, { className: "w-5 h-5 text-primary" }), _jsxs("div", { children: [_jsx("div", { className: "font-semibold", children: method.name }), _jsx("div", { className: "text-sm text-muted-foreground", children: method.description })] })] }) })] }), paymentMethod === method.id && (_jsxs("div", { className: "ml-6 p-4 bg-card/30 rounded-lg border border-border/30 animate-fade-in", children: [method.id === 'upi' && (_jsx("div", { className: "space-y-4", children: _jsxs("div", { children: [_jsx(Label, { htmlFor: "upi-id", children: "UPI ID" }), _jsx(Input, { id: "upi-id", placeholder: "yourname@upi", value: upiId, onChange: (e) => setUpiId(e.target.value), className: "mt-1" })] }) })), method.id === 'card' && (_jsxs("div", { className: "space-y-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "card-number", children: "Card Number" }), _jsx(Input, { id: "card-number", placeholder: "1234 5678 9012 3456", value: cardNumber, onChange: (e) => setCardNumber(e.target.value), className: "mt-1" })] }), _jsxs("div", { className: "grid grid-cols-2 gap-4", children: [_jsxs("div", { children: [_jsx(Label, { htmlFor: "expiry", children: "Expiry Date" }), _jsx(Input, { id: "expiry", placeholder: "MM/YY", value: expiryDate, onChange: (e) => setExpiryDate(e.target.value), className: "mt-1" })] }), _jsxs("div", { children: [_jsx(Label, { htmlFor: "cvv", children: "CVV" }), _jsx(Input, { id: "cvv", placeholder: "123", value: cvv, onChange: (e) => setCvv(e.target.value), className: "mt-1" })] })] })] })), (method.id === 'netbanking' || method.id === 'wallet') && (_jsx("div", { className: "text-center py-4", children: _jsx("p", { className: "text-muted-foreground", children: "You will be redirected to complete the payment" }) }))] }))] }, method.id));
                                            }) }) })] }) }), _jsx("div", { children: _jsxs(Card, { className: "shadow-lg border-border/50 sticky top-8", children: [_jsx(CardHeader, { children: _jsx(CardTitle, { children: "Booking Summary" }) }), _jsxs(CardContent, { className: "space-y-4", children: [_jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Bus Service:" }), _jsx("span", { className: "font-medium", children: selectedBus?.name })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Route:" }), _jsxs("span", { className: "font-medium", children: [selectedBus?.from, " \u2192 ", selectedBus?.to] })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Seats:" }), _jsx("span", { className: "font-medium", children: selectedSeats.join(', ') })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Passengers:" }), _jsx("span", { className: "font-medium", children: passengerDetails.length })] })] }), _jsx(Separator, {}), _jsxs("div", { className: "space-y-2", children: [_jsxs("div", { className: "flex justify-between text-sm", children: [_jsxs("span", { children: ["Base Fare (", selectedSeats.length, " \u00D7 \u20B9", selectedBus?.price, "):"] }), _jsxs("span", { children: ["\u20B9", totalAmount] })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "Service Fee:" }), _jsx("span", { children: "\u20B950" })] }), _jsxs("div", { className: "flex justify-between text-sm", children: [_jsx("span", { children: "GST (5%):" }), _jsxs("span", { children: ["\u20B9", Math.round((totalAmount + 50) * 0.05)] })] })] }), _jsx(Separator, {}), _jsxs("div", { className: "flex justify-between font-semibold text-lg", children: [_jsx("span", { children: "Total Amount:" }), _jsxs("span", { className: "text-primary", children: ["\u20B9", Math.round((totalAmount + 50) * 1.05)] })] }), _jsx(Button, { onClick: handlePayment, disabled: isProcessing, className: "w-full bg-gradient-primary hover:opacity-90 text-white font-semibold py-6 text-lg", children: isProcessing ? (_jsxs("div", { className: "flex items-center gap-2", children: [_jsx("div", { className: "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" }), "Processing Payment..."] })) : (`Pay ₹${Math.round((totalAmount + 50) * 1.05)}`) }), _jsxs("div", { className: "flex items-center justify-center gap-2 text-xs text-muted-foreground", children: [_jsx(Lock, { className: "w-3 h-3" }), "Secured by 256-bit SSL encryption"] })] })] }) })] })] }) }));
};
export default PaymentMethod;
