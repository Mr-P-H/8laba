// feedbackReducer.js
import {
  FETCH_FEEDBACKS_REQUEST,
  FETCH_FEEDBACKS_SUCCESS,
  FETCH_FEEDBACKS_FAILURE,
  ADD_FEEDBACK,
  DELETE_FEEDBACK,
  UPDATE_FEEDBACK
} from '../actions/feedbackActions';

const initialState = {
  feedbacks: [],
  loading: false,
  error: null
};

const feedbackReducer = (state = initialState, action) => {
  switch (action.type) {
    case FETCH_FEEDBACKS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null
      };
      
    case FETCH_FEEDBACKS_SUCCESS:
      return {
        ...state,
        feedbacks: action.payload,
        loading: false
      };
      
    case FETCH_FEEDBACKS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload
      };
      
    case ADD_FEEDBACK:
      return {
        ...state,
        feedbacks: [...state.feedbacks, action.payload]
      };
      
    case DELETE_FEEDBACK:
      return {
        ...state,
        feedbacks: state.feedbacks.filter(feedback => feedback.id !== action.payload)
      };
      
    default:
      return state;
  }
};

export default feedbackReducer;