import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { store } from "./store";
import { ThemeProvider } from "./components/providers/ThemeProvider";
import { Header } from "./components/common/Header";
import { Footer } from "./components/common/Footer";
import { ModernLoadingAnimation } from "./components/common/ModernLoadingAnimation";

// Pages
import Index from "./pages/Index";
import SearchResults from "./pages/SearchResults";
import SeatSelection from "./pages/SeatSelection";
import BusTracking from "./pages/BusTracking";
import Login from "./pages/Login";
import MyBookings from "./pages/MyBookings";
import PaymentMethod from "./pages/PaymentMethod";
import StaffDashboard from "./pages/StaffDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import MunicipalDashboard from "./pages/MunicipalDashboard";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = () => {
    setShowSplash(false);
  };

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider defaultTheme="system" storageKey="bus-tracker-theme">
          <TooltipProvider>
            <Toaster />
            <Sonner />
            {showSplash ? (
              <ModernLoadingAnimation onComplete={handleSplashComplete} />
            ) : (
              <BrowserRouter>
                <div className="min-h-screen flex flex-col bg-background text-foreground">
                  <Header />
                  <main className="flex-1">
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/search" element={<SearchResults />} />
                      <Route path="/seat-selection/:busId" element={<SeatSelection />} />
                      <Route path="/track" element={<BusTracking />} />
                      <Route path="/login" element={<Login />} />
                      <Route path="/payment" element={<PaymentMethod />} />
                      <Route path="/my-bookings" element={<MyBookings />} />
                      <Route path="/staff" element={<StaffDashboard />} />
                      <Route path="/admin" element={<AdminDashboard />} />
                      <Route path="/municipal" element={<MunicipalDashboard />} />
                      {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </main>
                  <Footer />
                </div>
              </BrowserRouter>
            )}
          </TooltipProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
};

export default App;
