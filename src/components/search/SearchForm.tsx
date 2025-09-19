import React, { useState } from 'react';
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

interface SearchFormData {
  from: string;
  to: string;
  date: Date;
}

export const SearchForm: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState<SearchFormData>({
    from: '',
    to: '',
    date: new Date(),
  });
  const [isDateOpen, setIsDateOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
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

  const handleVoiceResult = (field: 'from' | 'to') => (text: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: text,
    }));
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="card-bus space-y-6 animate-scale-in">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold text-gradient mb-2">Find Your Perfect Bus</h2>
          <p className="text-muted-foreground">Search and book bus tickets with ease</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* From Location */}
          <div className="space-y-2">
            <Label htmlFor="from" className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" />
              From
            </Label>
            <div className="relative flex items-center gap-2">
              <Input
                id="from"
                type="text"
                placeholder="Enter departure city"
                value={formData.from}
                onChange={(e) => setFormData(prev => ({ ...prev, from: e.target.value }))}
                className="flex-1 h-12 text-base rounded-xl border-2 focus:border-primary transition-all duration-300"
                required
              />
              <VoiceSearch 
                onResult={handleVoiceResult('from')} 
                placeholder="Say departure city"
                size="sm"
              />
            </div>
          </div>

          {/* Swap Button */}
          <div className="flex items-end justify-center">
            <Button
              type="button"
              variant="outline"
              size="icon"
              onClick={handleSwapCities}
              className="h-12 w-12 rounded-full hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110"
            >
              <ArrowUpDown className="h-5 w-5" />
            </Button>
          </div>

          {/* To Location */}
          <div className="space-y-2">
            <Label htmlFor="to" className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4 text-secondary" />
              To
            </Label>
            <div className="relative flex items-center gap-2">
              <Input
                id="to"
                type="text"
                placeholder="Enter destination city"
                value={formData.to}
                onChange={(e) => setFormData(prev => ({ ...prev, to: e.target.value }))}
                className="flex-1 h-12 text-base rounded-xl border-2 focus:border-primary transition-all duration-300"
                required
              />
              <VoiceSearch 
                onResult={handleVoiceResult('to')} 
                placeholder="Say destination city"
                size="sm"
              />
            </div>
          </div>

          {/* Journey Date */}
          <div className="space-y-2 md:col-span-2">
            <Label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4 text-accent" />
              Journey Date
            </Label>
            <Popover open={isDateOpen} onOpenChange={setIsDateOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant="outline"
                  className={cn(
                    "w-full h-12 text-base rounded-xl border-2 justify-start text-left font-normal transition-all duration-300",
                    !formData.date && "text-muted-foreground",
                    "hover:border-primary focus:border-primary"
                  )}
                >
                  <Calendar className="mr-2 h-5 w-5" />
                  {formData.date ? format(formData.date, "PPP") : "Pick a date"}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 mr-4" align="start">
                <CalendarComponent
                  mode="single"
                  selected={formData.date}
                  onSelect={(date) => {
                    if (date) {
                      setFormData(prev => ({ ...prev, date }));
                      setIsDateOpen(false);
                    }
                  }}
                  disabled={(date) => date < new Date()}
                  initialFocus
                  className="rounded-md border-0"
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Search Button */}
          <div className="flex items-end">
            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold rounded-xl btn-hero transform hover:scale-105 transition-all duration-300"
            >
              <Search className="mr-2 h-5 w-5" />
              Search Buses
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
};