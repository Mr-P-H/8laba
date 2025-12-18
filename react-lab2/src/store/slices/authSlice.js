import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api } from '../../api/apiClient';
import { API_ENDPOINTS } from '../../api/endpoints';

// Async Thunks для аутентификации
export const loginUser = createAsyncThunk(
  'auth/loginUser',
  async ({ email, password }, { rejectWithValue }) => {
    try {
      // GET запрос для поиска пользователя
      const response = await api.get(`${API_ENDPOINTS.USERS}?email=${email}&password=${password}`);
      
      if (response.length === 0) {
        throw new Error('Неверный email или пароль');
      }
      
      const user = response[0];
      localStorage.setItem('auth_user', JSON.stringify(user));
      localStorage.setItem('auth_token', 'mock-jwt-token-' + user.id);
      
      return user;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const registerUser = createAsyncThunk(
  'auth/registerUser',
  async (userData, { rejectWithValue }) => {
    try {
      // Проверяем, существует ли пользователь
      const existing = await api.get(`${API_ENDPOINTS.USERS}?email=${userData.email}`);
      
      if (existing.length > 0) {
        throw new Error('Пользователь с таким email уже существует');
      }
      
      // POST запрос для создания пользователя
      const newUser = {
        ...userData,
        id: Date.now(),
        role: 'user',
        avatar: '👤',
        createdAt: new Date().toISOString()
      };
      
      const createdUser = await api.post(API_ENDPOINTS.USERS, newUser);
      
      localStorage.setItem('auth_user', JSON.stringify(createdUser));
      localStorage.setItem('auth_token', 'mock-jwt-token-' + createdUser.id);
      
      return createdUser;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: JSON.parse(localStorage.getItem('auth_user')) || null,
    token: localStorage.getItem('auth_token') || null,
    loading: false,
    error: null
  },
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
      localStorage.removeItem('auth_user');
      localStorage.removeItem('auth_token');
    },
    clearAuthError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = 'mock-jwt-token-' + action.payload.id;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.token = 'mock-jwt-token-' + action.payload.id;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;