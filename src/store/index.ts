import { configureStore } from '@reduxjs/toolkit';
import authSlice from './slices/authSlice';
import busSlice from './slices/busSlice';
import bookingSlice from './slices/bookingSlice';
import themeSlice from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    bus: busSlice,
    booking: bookingSlice,
    theme: themeSlice,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;