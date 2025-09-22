import { createSlice } from '@reduxjs/toolkit';
const initialState = {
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
        setBuses: (state, action) => {
            state.buses = action.payload;
        },
        setSelectedBus: (state, action) => {
            state.selectedBus = action.payload;
        },
        setSeatLayout: (state, action) => {
            state.seatLayout = action.payload;
        },
        updateSeatStatus: (state, action) => {
            const seat = state.seatLayout.find(s => s.id === action.payload.seatId);
            if (seat) {
                seat.status = action.payload.status;
            }
        },
        setSearchResults: (state, action) => {
            state.searchResults = action.payload;
        },
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
        setTrackingBus: (state, action) => {
            state.trackingBus = action.payload;
        },
        updateBusLocation: (state, action) => {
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
export const { setBuses, setSelectedBus, setSeatLayout, updateSeatStatus, setSearchResults, setLoading, setTrackingBus, updateBusLocation, } = busSlice.actions;
export default busSlice.reducer;
