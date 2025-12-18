import { createSlice } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: {
    value: 0,
    history: [],
    isLoading: false,
  },
  reducers: {
    increment: (state) => {
      state.value += 1;
      state.history.push({
        type: 'INCREMENT',
        timestamp: new Date().toISOString(),
        value: state.value
      });
    },
    decrement: (state) => {
      state.value -= 1;
      state.history.push({
        type: 'DECREMENT',
        timestamp: new Date().toISOString(),
        value: state.value
      });
    },
    incrementByAmount: (state, action) => {
      state.value += action.payload;
      state.history.push({
        type: 'INCREMENT_BY_AMOUNT',
        timestamp: new Date().toISOString(),
        amount: action.payload,
        value: state.value
      });
    },
    reset: (state) => {
      state.value = 0;
      state.history.push({
        type: 'RESET',
        timestamp: new Date().toISOString(),
        value: state.value
      });
    },
    setLoading: (state, action) => {
      state.isLoading = action.payload;
    },
  },
});

export const { 
  increment, 
  decrement, 
  incrementByAmount, 
  reset,
  setLoading 
} = counterSlice.actions;

export default counterSlice.reducer;