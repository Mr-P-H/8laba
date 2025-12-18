import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: {
    name: 'Иван Иванов',
    email: 'test@example.com',
    role: 'user'
  },
  isAuthenticated: true,
  loading: false,
  error: null
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.user = action.payload;
      state.isAuthenticated = true;
    },
    logoutUser: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
    updateProfile: (state, action) => {
      state.user = { ...state.user, ...action.payload };
    }
  }
});

export const { loginUser, logoutUser, updateProfile } = authSlice.actions;
export default authSlice.reducer;