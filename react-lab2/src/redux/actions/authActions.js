// authActions.js
import axios from 'axios';

const API_URL = 'http://localhost:3001';

// Экшены для авторизации
export const LOGIN_REQUEST = 'LOGIN_REQUEST';
export const LOGIN_SUCCESS = 'LOGIN_SUCCESS';
export const LOGIN_FAILURE = 'LOGIN_FAILURE';
export const LOGOUT = 'LOGOUT';
export const REGISTER_SUCCESS = 'REGISTER_SUCCESS';
export const UPDATE_PROFILE_SUCCESS = 'UPDATE_PROFILE_SUCCESS';
export { loginUser, logoutUser, updateProfile } from '../slices/authSlice';
// Вход пользователя
export const loginUser = (email, password) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  
  try {
    const response = await axios.get(`${API_URL}/users?email=${email}&password=${password}`);
    
    if (response.data.length > 0) {
      const user = response.data[0];
      localStorage.setItem('auth_user', JSON.stringify(user));
      
      dispatch({
        type: LOGIN_SUCCESS,
        payload: user
      });
      
      return { success: true, user };
    } else {
      dispatch({
        type: LOGIN_FAILURE,
        payload: 'Неверный email или пароль'
      });
      
      return { success: false, error: 'Неверный email или пароль' };
    }
  } catch (error) {
    dispatch({
      type: LOGIN_FAILURE,
      payload: 'Ошибка сервера'
    });
    
    return { success: false, error: 'Ошибка сервера' };
  }
};

// Регистрация пользователя
export const registerUser = (userData) => async (dispatch) => {
  dispatch({ type: LOGIN_REQUEST });
  
  try {
    // Проверяем, существует ли пользователь
    const checkResponse = await axios.get(`${API_URL}/users?email=${userData.email}`);
    
    if (checkResponse.data.length > 0) {
      return { success: false, error: 'Пользователь с таким email уже существует' };
    }
    
    // Создаем нового пользователя
    const newUser = {
      ...userData,
      id: Date.now(),
      role: 'user',
      avatar: `https://i.pravatar.cc/150?img=${Math.floor(Math.random() * 70)}`,
      bio: ''
    };
    
    const response = await axios.post(`${API_URL}/users`, newUser);
    
    localStorage.setItem('auth_user', JSON.stringify(newUser));
    
    dispatch({
      type: REGISTER_SUCCESS,
      payload: newUser
    });
    
    return { success: true, user: newUser };
  } catch (error) {
    return { success: false, error: 'Ошибка при регистрации' };
  }
};

// Выход
export const logoutUser = () => {
  localStorage.removeItem('auth_user');
  return { type: LOGOUT };
};

// Проверка сохраненной сессии
export const checkAuth = () => (dispatch) => {
  const savedUser = localStorage.getItem('auth_user');
  
  if (savedUser) {
    const user = JSON.parse(savedUser);
    dispatch({
      type: LOGIN_SUCCESS,
      payload: user
    });
  }
};

// Обновить профиль пользователя
export const updateProfile = (userId, userData) => async (dispatch) => {
  try {
    const response = await axios.get(`${API_URL}/users/${userId}`);
    const currentUser = response.data;
    
    const updatedUser = {
      ...currentUser,
      ...userData
    };
    
    await axios.put(`${API_URL}/users/${userId}`, updatedUser);
    
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    
    dispatch({
      type: UPDATE_PROFILE_SUCCESS,
      payload: updatedUser
    });
    
    return { success: true, user: updatedUser };
  } catch (error) {
    return { success: false, error: error.message };
  }
};