import { configureStore } from '@reduxjs/toolkit';
import RecipeSlice from './RecipeSlice';

const store = configureStore({
  reducer: {
    RMS: RecipeSlice,
  },
});

export default store;
