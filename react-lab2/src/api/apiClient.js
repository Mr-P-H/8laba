import axios from 'axios';

// Создаем экземпляр axios с настройками
const apiClient = axios.create({
  baseURL: 'http://localhost:3001',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Перехватчики запросов
apiClient.interceptors.request.use(
  (config) => {
    // Можно добавить токен авторизации
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    
    console.log(`📤 Отправка запроса: ${config.method.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Ошибка в запросе:', error);
    return Promise.reject(error);
  }
);

// Перехватчики ответов
apiClient.interceptors.response.use(
  (response) => {
    console.log(`📥 Получен ответ: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error('❌ Ошибка API:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message
    });
    
    // Обработка ошибок
    if (error.response) {
      switch (error.response.status) {
        case 401:
          console.error('Ошибка авторизации');
          break;
        case 404:
          console.error('Ресурс не найден');
          break;
        case 500:
          console.error('Ошибка сервера');
          break;
      }
    }
    
    return Promise.reject(error);
  }
);

// Функции для HTTP методов с использованием Promise
export const api = {
  // GET запросы
  get: (url, config = {}) => 
    apiClient.get(url, config)
      .then(response => response.data)
      .catch(error => {
        throw error;
      }),
  
  // POST запросы
  post: (url, data, config = {}) => 
    apiClient.post(url, data, config)
      .then(response => response.data)
      .catch(error => {
        throw error;
      }),
  
  // PUT запросы
  put: (url, data, config = {}) => 
    apiClient.put(url, data, config)
      .then(response => response.data)
      .catch(error => {
        throw error;
      }),
  
  // PATCH запросы
  patch: (url, data, config = {}) => 
    apiClient.patch(url, data, config)
      .then(response => response.data)
      .catch(error => {
        throw error;
      }),
  
  // DELETE запросы
  delete: (url, config = {}) => 
    apiClient.delete(url, config)
      .then(response => response.data)
      .catch(error => {
        throw error;
      }),
  
  // Множественные GET запросы (Promise.all)
  getAll: (urls) => 
    Promise.all(urls.map(url => apiClient.get(url)))
      .then(responses => responses.map(response => response.data))
      .catch(error => {
        throw error;
      }),
};

// Функции для работы с fetch (альтернатива axios)
export const fetchAPI = {
  get: async (url) => {
    try {
      const response = await fetch(url);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Fetch GET error:', error);
      throw error;
    }
  },
  
  post: async (url, data) => {
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Fetch POST error:', error);
      throw error;
    }
  },
  
  put: async (url, data) => {
    try {
      const response = await fetch(url, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Fetch PUT error:', error);
      throw error;
    }
  },
  
  delete: async (url) => {
    try {
      const response = await fetch(url, { method: 'DELETE' });
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      return await response.json();
    } catch (error) {
      console.error('Fetch DELETE error:', error);
      throw error;
    }
  }
};

export default apiClient;