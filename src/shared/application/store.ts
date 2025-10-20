import { configureStore } from '@reduxjs/toolkit';
import authSlice from '../presentation/slices/authSlice';
import themeSlice from '../presentation/slices/themeSlice';
import favoritesSlice from '../presentation/slices/favoritesSlice';

export const store = configureStore({
  reducer: {
    auth: authSlice,
    theme: themeSlice,
    favorites: favoritesSlice,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST'],
      },
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
