import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BusStop {
  id: string;
  name: string;
  coordinates: [number, number];
  arrivalTime: string;
  departureTime: string;
}

export interface Bus {
  id: string;
  busNumber: string;
  serviceName: string;
  serviceType: 'AC' | 'Non-AC' | 'Sleeper' | 'Seater';
  route: {
    from: string;
    to: string;
    stops: BusStop[];
  };
  departureTime: string;
  arrivalTime: string;
  duration: string;
  totalSeats: number;
  availableSeats: number;
  price: number;
  amenities: string[];
  currentLocation?: [number, number];
  status: 'scheduled' | 'in_transit' | 'completed' | 'cancelled';
  driverName?: string;
  conductorName?: string;
  rating: number;
}

export interface SeatLayout {
  id: string;
  number: string;
  type: 'seater' | 'sleeper_lower' | 'sleeper_upper';
  status: 'available' | 'booked' | 'selected';
  price: number;
  position: {
    row: number;
    column: number;
  };
}

interface BusState {
  buses: Bus[];
  selectedBus: Bus | null;
  seatLayout: SeatLayout[];
  searchResults: Bus[];
  loading: boolean;
  trackingBus: Bus | null;
}

const initialState: BusState = {
  buses: [],
  selectedBus: null,
  seatLayout: [],
  searchResults: [],
  loading: false,
  trackingBus: null,
};

const busSlice = createSlice({
  name: 'bus',
  initialState,
  reducers: {
    setBuses: (state, action: PayloadAction<Bus[]>) => {
      state.buses = action.payload;
    },
    setSelectedBus: (state, action: PayloadAction<Bus | null>) => {
      state.selectedBus = action.payload;
    },
    setSeatLayout: (state, action: PayloadAction<SeatLayout[]>) => {
      state.seatLayout = action.payload;
    },
    updateSeatStatus: (state, action: PayloadAction<{ seatId: string; status: SeatLayout['status'] }>) => {
      const seat = state.seatLayout.find(s => s.id === action.payload.seatId);
      if (seat) {
        seat.status = action.payload.status;
      }
    },
    setSearchResults: (state, action: PayloadAction<Bus[]>) => {
      state.searchResults = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setTrackingBus: (state, action: PayloadAction<Bus | null>) => {
      state.trackingBus = action.payload;
    },
    updateBusLocation: (state, action: PayloadAction<{ busId: string; location: [number, number] }>) => {
      const bus = state.buses.find(b => b.id === action.payload.busId);
      if (bus) {
        bus.currentLocation = action.payload.location;
      }
      if (state.trackingBus?.id === action.payload.busId) {
        state.trackingBus.currentLocation = action.payload.location;
      }
    },
  },
});

export const {
  setBuses,
  setSelectedBus,
  setSeatLayout,
  updateSeatStatus,
  setSearchResults,
  setLoading,
  setTrackingBus,
  updateBusLocation,
} = busSlice.actions;

export default busSlice.reducer;