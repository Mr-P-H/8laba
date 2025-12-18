// feedbackActions.js
import axios from 'axios';

const API_URL = 'http://localhost:3001';

export const FETCH_FEEDBACKS_REQUEST = 'FETCH_FEEDBACKS_REQUEST';
export const FETCH_FEEDBACKS_SUCCESS = 'FETCH_FEEDBACKS_SUCCESS';
export const FETCH_FEEDBACKS_FAILURE = 'FETCH_FEEDBACKS_FAILURE';
export const ADD_FEEDBACK = 'ADD_FEEDBACK';
export const DELETE_FEEDBACK = 'DELETE_FEEDBACK';
export const UPDATE_FEEDBACK = 'UPDATE_FEEDBACK';

// Получить все отзывы
export const fetchFeedbacks = () => async (dispatch) => {
  dispatch({ type: FETCH_FEEDBACKS_REQUEST });
  
  try {
    const response = await axios.get(`${API_URL}/feedbacks`);
    
    dispatch({
      type: FETCH_FEEDBACKS_SUCCESS,
      payload: response.data
    });
  } catch (error) {
    dispatch({
      type: FETCH_FEEDBACKS_FAILURE,
      payload: error.message
    });
  }
};

// Добавить отзыв
export const addFeedback = (feedback, user) => async (dispatch) => {
  try {
    const newFeedback = {
      ...feedback,
      id: Date.now(),
      userId: user.id,
      userName: user.name,
      date: new Date().toISOString(),
      status: 'published'
    };
    
    const response = await axios.post(`${API_URL}/feedbacks`, newFeedback);
    
    dispatch({
      type: ADD_FEEDBACK,
      payload: newFeedback
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Удалить отзыв
export const deleteFeedback = (id) => async (dispatch) => {
  try {
    await axios.delete(`${API_URL}/feedbacks/${id}`);
    
    dispatch({
      type: DELETE_FEEDBACK,
      payload: id
    });
    
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};