import { createSlice } from '@reduxjs/toolkit';
const initialState = {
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
        startBooking: (state, action) => {
            state.currentBooking = {
                busId: action.payload.busId,
                journeyDate: action.payload.journeyDate,
                bookingDate: new Date().toISOString(),
                status: 'confirmed',
                paymentStatus: 'pending',
            };
        },
        selectSeat: (state, action) => {
            if (state.selectedSeats.length < 6 && !state.selectedSeats.includes(action.payload)) {
                state.selectedSeats.push(action.payload);
            }
        },
        deselectSeat: (state, action) => {
            state.selectedSeats = state.selectedSeats.filter(seat => seat !== action.payload);
        },
        clearSelectedSeats: (state) => {
            state.selectedSeats = [];
        },
        setPassengerDetails: (state, action) => {
            state.passengerDetails = action.payload;
        },
        updatePassengerDetail: (state, action) => {
            const { index, details } = action.payload;
            if (state.passengerDetails[index]) {
                state.passengerDetails[index] = { ...state.passengerDetails[index], ...details };
            }
        },
        setTotalAmount: (state, action) => {
            state.totalAmount = action.payload;
        },
        confirmBooking: (state, action) => {
            state.bookingHistory.push(action.payload);
            state.currentBooking = null;
            state.selectedSeats = [];
            state.passengerDetails = [];
            state.totalAmount = 0;
        },
        setBookingHistory: (state, action) => {
            state.bookingHistory = action.payload;
        },
        setSelectedBus: (state, action) => {
            state.selectedBus = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
});
export const { startBooking, selectSeat, deselectSeat, clearSelectedSeats, setPassengerDetails, updatePassengerDetail, setTotalAmount, setSelectedBus, confirmBooking, setBookingHistory, setLoading, } = bookingSlice.actions;
export default bookingSlice.reducer;
