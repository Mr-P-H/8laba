import { configureStore } from '@reduxjs/toolkit';
import { setupListeners } from '@reduxjs/toolkit/query';
import { api } from '../services/api'; // Импортируем RTK Query API

// Начальное состояние
const initialState = {
  auth: {
    user: {
      id: 1,
      name: 'Администратор',
      email: 'admin@test.com',
      role: 'admin',  // admin или user
      status: 'active'
    },
    isAuthenticated: true
  },
  users: [
    { id: 1, name: 'Администратор', email: 'admin@test.com', role: 'admin', status: 'active', createdAt: '2024-01-15' },
    { id: 2, name: 'Иван Иванов', email: 'ivan@test.com', role: 'user', status: 'active', createdAt: '2024-02-20' },
    { id: 3, name: 'Мария Петрова', email: 'maria@test.com', role: 'user', status: 'blocked', createdAt: '2024-03-10' },
    { id: 4, name: 'Сергей Сидоров', email: 'sergey@test.com', role: 'user', status: 'active', createdAt: '2024-03-25' },
    { id: 5, name: 'Анна Смирнова', email: 'anna@test.com', role: 'user', status: 'active', createdAt: '2024-04-01' }
  ],
  feedbacks: [
    { id: 1, userId: 2, userName: 'Иван Иванов', text: 'Отличный проект!', rating: 5, date: '2024-03-15', status: 'active' },
    { id: 2, userId: 3, userName: 'Мария Петрова', text: 'Есть небольшие замечания', rating: 3, date: '2024-03-18', status: 'active' },
    { id: 3, userId: 4, userName: 'Сергей Сидоров', text: 'Все работает отлично', rating: 4, date: '2024-03-20', status: 'blocked' },
    { id: 4, userId: 5, userName: 'Анна Смирнова', text: 'Спасибо за работу', rating: 5, date: '2024-03-22', status: 'active' }
  ]
};

// Редьюсеры
const authReducer = (state = initialState.auth, action) => {
  switch (action.type) {
    case 'LOGOUT_USER':
      return { ...state, isAuthenticated: false };
    case 'SWITCH_ROLE':
      return {
        ...state,
        user: {
          ...state.user,
          role: state.user.role === 'admin' ? 'user' : 'admin'
        }
      };
    default:
      return state;
  }
};

const usersReducer = (state = initialState.users, action) => {
  switch (action.type) {
    case 'DELETE_USER':
      return state.filter(user => user.id !== action.payload);
    case 'TOGGLE_USER_STATUS':
      return state.map(user =>
        user.id === action.payload
          ? { ...user, status: user.status === 'active' ? 'blocked' : 'active' }
          : user
      );
    default:
      return state;
  }
};

const feedbacksReducer = (state = initialState.feedbacks, action) => {
  switch (action.type) {
    case 'DELETE_FEEDBACK':
      return state.filter(feedback => feedback.id !== action.payload);
    case 'TOGGLE_FEEDBACK_STATUS':
      return state.map(feedback =>
        feedback.id === action.payload
          ? { ...feedback, status: feedback.status === 'active' ? 'blocked' : 'active' }
          : feedback
      );
    default:
      return state;
  }
};

// Создаём store с RTK Query middleware
const store = configureStore({
  reducer: {
    auth: authReducer,
    users: usersReducer,
    feedbacks: feedbacksReducer,
    [api.reducerPath]: api.reducer, // Добавляем редьюсер RTK Query
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware), // Добавляем middleware RTK Query
});

// Настраиваем listeners для refetchOnFocus/refetchOnReconnect
setupListeners(store.dispatch);

export default store;