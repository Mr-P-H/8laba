import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const UPDATE_PROFILE_REQUEST = 'UPDATE_PROFILE_REQUEST';
export const UPDATE_PROFILE_SUCCESS = 'UPDATE_PROFILE_SUCCESS';
export const UPDATE_PROFILE_FAILURE = 'UPDATE_PROFILE_FAILURE';
export const FETCH_USERS_SUCCESS = 'FETCH_USERS_SUCCESS';

// Обновить профиль пользователя
export const updateProfile = (userId, userData) => async (dispatch) => {
  dispatch({ type: UPDATE_PROFILE_REQUEST });
  
  try {
    // Получаем текущие данные пользователя
    const currentResponse = await axios.get(`${API_URL}/users/${userId}`);
    const currentUser = currentResponse.data;
    
    // Обновляем данные
    const updatedUser = {
      ...currentUser,
      ...userData
    };
    
    const response = await axios.put(`${API_URL}/users/${userId}`, updatedUser);
    
    // Обновляем в localStorage
    localStorage.setItem('auth_user', JSON.stringify(updatedUser));
    
    dispatch({
      type: UPDATE_PROFILE_SUCCESS,
      payload: updatedUser
    });
    
    return { success: true, user: updatedUser };
  } catch (error) {
    dispatch({
      type: UPDATE_PROFILE_FAILURE,
      payload: error.message
    });
    
    return { success: false, error: error.message };
  }
};

// Получить всех пользователей (для администратора)
export const fetchUsers = () => async (dispatch) => {
  try {
    const response = await axios.get(`${API_URL}/users`);
    
    dispatch({
      type: FETCH_USERS_SUCCESS,
      payload: response.data
    });
  } catch (error) {
    console.error('Error fetching users:', error);
  }
};