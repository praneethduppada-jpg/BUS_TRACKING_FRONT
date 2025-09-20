import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface PassengerDetails {
  id: string;
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  seatNumber: string;
}

export interface Booking {
  id: string;
  busId: string;
  userId: string;
  bookingDate: string;
  journeyDate: string;
  passengers: PassengerDetails[];
  totalAmount: number;
  status: 'confirmed' | 'cancelled' | 'completed';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  busDetails: {
    busNumber: string;
    serviceName: string;
    route: {
      from: string;
      to: string;
    };
    departureTime: string;
    arrivalTime: string;
  };
  seatNumbers: string[];
  pnr: string;
}

interface BookingState {
  currentBooking: Partial<Booking> | null;
  bookingHistory: Booking[];
  selectedSeats: string[];
  passengerDetails: PassengerDetails[];
  selectedBus: any | null;
  totalAmount: number;
  loading: boolean;
}

const initialState: BookingState = {
  currentBooking: null,
  bookingHistory: [],
  selectedSeats: [],
  passengerDetails: [],
  selectedBus: null,
  totalAmount: 0,
  loading: false,
};

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    startBooking: (state, action: PayloadAction<{ busId: string; journeyDate: string }>) => {
      state.currentBooking = {
        busId: action.payload.busId,
        journeyDate: action.payload.journeyDate,
        bookingDate: new Date().toISOString(),
        status: 'confirmed',
        paymentStatus: 'pending',
      };
    },
    selectSeat: (state, action: PayloadAction<string>) => {
      if (state.selectedSeats.length < 6 && !state.selectedSeats.includes(action.payload)) {
        state.selectedSeats.push(action.payload);
      }
    },
    deselectSeat: (state, action: PayloadAction<string>) => {
      state.selectedSeats = state.selectedSeats.filter(seat => seat !== action.payload);
    },
    clearSelectedSeats: (state) => {
      state.selectedSeats = [];
    },
    setPassengerDetails: (state, action: PayloadAction<PassengerDetails[]>) => {
      state.passengerDetails = action.payload;
    },
    updatePassengerDetail: (state, action: PayloadAction<{ index: number; details: Partial<PassengerDetails> }>) => {
      const { index, details } = action.payload;
      if (state.passengerDetails[index]) {
        state.passengerDetails[index] = { ...state.passengerDetails[index], ...details };
      }
    },
    setTotalAmount: (state, action: PayloadAction<number>) => {
      state.totalAmount = action.payload;
    },
    confirmBooking: (state, action: PayloadAction<Booking>) => {
      state.bookingHistory.push(action.payload);
      state.currentBooking = null;
      state.selectedSeats = [];
      state.passengerDetails = [];
      state.totalAmount = 0;
    },
    setBookingHistory: (state, action: PayloadAction<Booking[]>) => {
      state.bookingHistory = action.payload;
    },
    setSelectedBus: (state, action: PayloadAction<any>) => {
      state.selectedBus = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const {
  startBooking,
  selectSeat,
  deselectSeat,
  clearSelectedSeats,
  setPassengerDetails,
  updatePassengerDetail,
  setTotalAmount,
  setSelectedBus,
  confirmBooking,
  setBookingHistory,
  setLoading,
} = bookingSlice.actions;

export default bookingSlice.reducer;