import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { api, fetchAPI } from '../../api/apiClient';
import { API_ENDPOINTS } from '../../api/endpoints';

// Async Thunks для работы с API
export const fetchUsers = createAsyncThunk(
  'api/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.get(API_ENDPOINTS.USERS);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchFeedbacks = createAsyncThunk(
  'api/fetchFeedbacks',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.get(API_ENDPOINTS.FEEDBACKS);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchProducts = createAsyncThunk(
  'api/fetchProducts',
  async (_, { rejectWithValue }) => {
    try {
      // Используем fetch для демонстрации
      const data = await fetchAPI.get(API_ENDPOINTS.PRODUCTS);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const fetchPosts = createAsyncThunk(
  'api/fetchPosts',
  async (_, { rejectWithValue }) => {
    try {
      const data = await api.get(API_ENDPOINTS.POSTS);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const createFeedback = createAsyncThunk(
  'api/createFeedback',
  async (feedbackData, { rejectWithValue }) => {
    try {
      const data = await api.post(API_ENDPOINTS.FEEDBACKS, feedbackData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updateUser = createAsyncThunk(
  'api/updateUser',
  async ({ id, userData }, { rejectWithValue }) => {
    try {
      const data = await api.put(API_ENDPOINTS.USER_BY_ID(id), userData);
      return data;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const deleteFeedback = createAsyncThunk(
  'api/deleteFeedback',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(API_ENDPOINTS.FEEDBACK_BY_ID(id));
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

export const updatePost = createAsyncThunk(
  'api/updatePost',
  async ({ id, postData }, { rejectWithValue }) => {
    try {
      const data = await api.put(API_ENDPOINTS.POST_BY_ID(id), postData);
      return { id, data };
    } catch (error) {
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const apiSlice = createSlice({
  name: 'api',
  initialState: {
    users: [],
    feedbacks: [],
    products: [],
    posts: [],
    loading: false,
    error: null,
    stats: {
      totalUsers: 0,
      totalFeedbacks: 0,
      totalProducts: 0,
      totalPosts: 0
    }
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    }
  },
  extraReducers: (builder) => {
    // Обработка всех pending состояний
    builder.addMatcher(
      (action) => action.type.endsWith('/pending'),
      (state) => {
        state.loading = true;
        state.error = null;
      }
    );
    
    // Обработка всех rejected состояний
    builder.addMatcher(
      (action) => action.type.endsWith('/rejected'),
      (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      }
    );
    
    // Обработка конкретных успешных действий
    builder
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
        state.stats.totalUsers = action.payload.length;
      })
      .addCase(fetchFeedbacks.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = action.payload;
        state.stats.totalFeedbacks = action.payload.length;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload;
        state.stats.totalProducts = action.payload.length;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.posts = action.payload;
        state.stats.totalPosts = action.payload.length;
      })
      .addCase(createFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks.push(action.payload);
        state.stats.totalFeedbacks++;
      })
      .addCase(updateUser.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.users.findIndex(user => user.id === action.payload.id);
        if (index !== -1) {
          state.users[index] = action.payload;
        }
      })
      .addCase(deleteFeedback.fulfilled, (state, action) => {
        state.loading = false;
        state.feedbacks = state.feedbacks.filter(feedback => feedback.id !== action.payload);
        state.stats.totalFeedbacks--;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.posts.findIndex(post => post.id === action.payload.id);
        if (index !== -1) {
          state.posts[index] = action.payload.data;
        }
      });
  }
});

export const { clearError, setLoading } = apiSlice.actions;
export default apiSlice.reducer;