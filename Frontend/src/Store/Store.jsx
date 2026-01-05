import { configureStore } from '@reduxjs/toolkit';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    //'user' is the key in the store state, connected to userReducer
    user: userReducer,
  },
});
