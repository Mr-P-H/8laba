const API_BASE_URL = 'http://localhost:3001';

export const API_ENDPOINTS = {
  // Пользователи
  USERS: `${API_BASE_URL}/users`,
  USER_BY_ID: (id) => `${API_BASE_URL}/users/${id}`,
  USER_LOGIN: `${API_BASE_URL}/users?email=:email&password=:password`,
  
  // Отзывы
  FEEDBACKS: `${API_BASE_URL}/feedbacks`,
  FEEDBACK_BY_ID: (id) => `${API_BASE_URL}/feedbacks/${id}`,
  USER_FEEDBACKS: (userId) => `${API_BASE_URL}/feedbacks?userId=${userId}`,
  
  // Продукты (для демо GET запросов)
  PRODUCTS: `${API_BASE_URL}/products`,
  PRODUCT_BY_ID: (id) => `${API_BASE_URL}/products/${id}`,
  
  // Посты (для демо PUT запросов)
  POSTS: `${API_BASE_URL}/posts`,
  POST_BY_ID: (id) => `${API_BASE_URL}/posts/${id}`,
  
  // Статистика
  STATS: `${API_BASE_URL}/stats`,
};