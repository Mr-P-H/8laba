import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  fetchUsers,
  fetchFeedbacks,
  fetchProducts,
  fetchPosts,
  createFeedback,
  deleteFeedback,
  updatePost,
  clearError
} from '../../store/slices/apiSlice';
import { updateUser } from '../../store/slices/apiSlice';
import './ApiDemo.css';

const ApiDemo = () => {
  const dispatch = useDispatch();
  const {
    users,
    feedbacks,
    products,
    posts,
    loading,
    error,
    stats
  } = useSelector(state => state.api);
  
  const { user: currentUser } = useSelector(state => state.auth);
  
  const [newFeedback, setNewFeedback] = useState({
    message: '',
    rating: 5
  });
  
  const [editUser, setEditUser] = useState({
    name: currentUser?.name || '',
    email: currentUser?.email || ''
  });
  
  const [editPost, setEditPost] = useState({});
  
  // Загружаем данные при монтировании
  useEffect(() => {
    dispatch(fetchFeedbacks());
    dispatch(fetchProducts());
    dispatch(fetchPosts());
  }, [dispatch]);
  
  // Очистка ошибок при размонтировании
  useEffect(() => {
    return () => {
      dispatch(clearError());
    };
  }, [dispatch]);
  
  const handleFetchUsers = () => {
    dispatch(fetchUsers());
  };
  
  const handleSubmitFeedback = async (e) => {
    e.preventDefault();
    
    if (!newFeedback.message.trim()) {
      alert('Введите сообщение');
      return;
    }
    
    const feedbackData = {
      userId: currentUser.id,
      userName: currentUser.name,
      email: currentUser.email,
      message: newFeedback.message,
      rating: newFeedback.rating,
      createdAt: new Date().toISOString(),
      likes: 0
    };
    
    try {
      await dispatch(createFeedback(feedbackData)).unwrap();
      setNewFeedback({ message: '', rating: 5 });
      alert('✅ Отзыв успешно отправлен!');
    } catch (error) {
      alert('❌ Ошибка при отправке отзыва');
    }
  };
  
  const handleDeleteFeedback = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      try {
        await dispatch(deleteFeedback(id)).unwrap();
        alert('✅ Отзыв удален!');
      } catch (error) {
        alert('❌ Ошибка при удалении отзыва');
      }
    }
  };
  
  const handleUpdateUser = async (e) => {
    e.preventDefault();
    
    if (!editUser.name.trim() || !editUser.email.trim()) {
      alert('Заполните все поля');
      return;
    }
    
    try {
      await dispatch(updateUser({
        id: currentUser.id,
        userData: { ...currentUser, ...editUser }
      })).unwrap();
      
      // Обновляем данные в localStorage
      const updatedUser = { ...currentUser, ...editUser };
      localStorage.setItem('auth_user', JSON.stringify(updatedUser));
      
      alert('✅ Профиль успешно обновлен!');
      window.location.reload(); // Перезагружаем для обновления данных
    } catch (error) {
      alert('❌ Ошибка при обновлении профиля');
    }
  };
  
  const handleUpdatePost = async (postId) => {
    const postData = editPost[postId] || {};
    
    if (!postData.title?.trim() || !postData.content?.trim()) {
      alert('Заполните поля для редактирования');
      return;
    }
    
    try {
      await dispatch(updatePost({
        id: postId,
        postData: {
          ...posts.find(p => p.id === postId),
          ...postData,
          views: (posts.find(p => p.id === postId)?.views || 0) + 1
        }
      })).unwrap();
      
      setEditPost(prev => ({ ...prev, [postId]: {} }));
      alert('✅ Пост успешно обновлен!');
    } catch (error) {
      alert('❌ Ошибка при обновлении поста');
    }
  };
  
  return (
    <div className="api-demo">
      <div className="api-header">
        <h2>🚀 Лабораторная работа 6: REST API</h2>
        <p>Демонстрация GET, POST, PUT, DELETE запросов к JSON Server</p>
      </div>
      
      {error && (
        <div className="api-error">
          <strong>Ошибка:</strong> {error}
          <button onClick={() => dispatch(clearError())}>✖</button>
        </div>
      )}
      
      <div className="api-stats">
        <div className="stat-card">
          <h3>📊 Статистика API</h3>
          <div className="stats-grid">
            <div className="stat-item">
              <span className="stat-label">Пользователей:</span>
              <span className="stat-value">{stats.totalUsers}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Отзывов:</span>
              <span className="stat-value">{stats.totalFeedbacks}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Товаров:</span>
              <span className="stat-value">{stats.totalProducts}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Постов:</span>
              <span className="stat-value">{stats.totalPosts}</span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="api-sections">
        {/* Секция 1: Пользователи (GET) */}
        <section className="api-section">
          <div className="section-header">
            <h3>👥 Пользователи (GET/PUT)</h3>
            <button 
              onClick={handleFetchUsers}
              disabled={loading}
              className="fetch-btn"
            >
              {loading ? 'Загрузка...' : 'Загрузить пользователей'}
            </button>
          </div>
          
          {currentUser && (
            <div className="edit-profile">
              <h4>✏️ Редактирование профиля (PUT запрос)</h4>
              <form onSubmit={handleUpdateUser}>
                <div className="form-group">
                  <label>Имя:</label>
                  <input
                    type="text"
                    value={editUser.name}
                    onChange={(e) => setEditUser({...editUser, name: e.target.value})}
                    placeholder="Введите имя"
                  />
                </div>
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={editUser.email}
                    onChange={(e) => setEditUser({...editUser, email: e.target.value})}
                    placeholder="Введите email"
                  />
                </div>
                <button type="submit" className="submit-btn">
                  Обновить профиль
                </button>
              </form>
            </div>
          )}
          
          {users.length > 0 && (
            <div className="users-list">
              <h4>Список пользователей:</h4>
              <div className="users-grid">
                {users.map(user => (
                  <div key={user.id} className="user-card">
                    <div className="user-avatar">{user.avatar}</div>
                    <div className="user-info">
                      <h5>{user.name}</h5>
                      <p>{user.email}</p>
                      <span className="user-role">{user.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
        
        {/* Секция 2: Отзывы (GET/POST/DELETE) */}
        <section className="api-section">
          <div className="section-header">
            <h3>💬 Отзывы (GET/POST/DELETE)</h3>
          </div>
          
          <div className="feedback-form-section">
            <h4>Добавить отзыв (POST запрос)</h4>
            <form onSubmit={handleSubmitFeedback}>
              <div className="form-group">
                <label>Оценка: {newFeedback.rating} ⭐</label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={newFeedback.rating}
                  onChange={(e) => setNewFeedback({...newFeedback, rating: parseInt(e.target.value)})}
                />
              </div>
              <div className="form-group">
                <label>Сообщение:</label>
                <textarea
                  value={newFeedback.message}
                  onChange={(e) => setNewFeedback({...newFeedback, message: e.target.value})}
                  placeholder="Ваш отзыв..."
                  rows="3"
                />
              </div>
              <button type="submit" className="submit-btn" disabled={loading}>
                {loading ? 'Отправка...' : 'Отправить отзыв'}
              </button>
            </form>
          </div>
          
          <div className="feedbacks-section">
            <h4>Все отзывы ({feedbacks.length}):</h4>
            <div className="feedbacks-list">
              {feedbacks.map(feedback => (
                <div key={feedback.id} className="feedback-card">
                  <div className="feedback-header">
                    <div className="feedback-user">
                      <span className="user-avatar-small">👤</span>
                      <div>
                        <strong>{feedback.userName}</strong>
                        <div className="feedback-rating">
                          {'⭐'.repeat(feedback.rating)}
                        </div>
                      </div>
                    </div>
                    <div className="feedback-actions">
                      <span className="likes">👍 {feedback.likes || 0}</span>
                      {currentUser?.role === 'admin' && (
                        <button
                          onClick={() => handleDeleteFeedback(feedback.id)}
                          className="delete-btn"
                          title="Удалить"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  </div>
                  <p className="feedback-message">{feedback.message}</p>
                  <div className="feedback-footer">
                    <span className="feedback-date">
                      {new Date(feedback.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Секция 3: Товары (GET с fetch) */}
        <section className="api-section">
          <div className="section-header">
            <h3>🛒 Товары (GET с fetch)</h3>
          </div>
          
          <div className="products-section">
            <div className="products-grid">
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <p className="product-category">{product.category}</p>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">${product.price}</span>
                      <span className={`product-stock ${product.inStock ? 'in-stock' : 'out-stock'}`}>
                        {product.inStock ? '✓ В наличии' : '✗ Нет в наличии'}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Секция 4: Посты (PUT) */}
        <section className="api-section">
          <div className="section-header">
            <h3>📝 Посты (GET/PUT)</h3>
          </div>
          
          <div className="posts-section">
            {posts.map(post => (
              <div key={post.id} className="post-card">
                <div className="post-header">
                  <h4>{post.title}</h4>
                  <span className="post-views">👁 {post.views}</span>
                </div>
                <p className="post-content">{post.content}</p>
                <div className="post-footer">
                  <span className="post-author">Автор: {post.author}</span>
                  <span className="post-date">
                    {new Date(post.date).toLocaleDateString()}
                  </span>
                </div>
                
                <div className="post-edit">
                  <h5>Редактировать пост (PUT запрос):</h5>
                  <div className="edit-form">
                    <input
                      type="text"
                      placeholder="Новый заголовок"
                      value={editPost[post.id]?.title || ''}
                      onChange={(e) => setEditPost({
                        ...editPost,
                        [post.id]: { ...editPost[post.id], title: e.target.value }
                      })}
                    />
                    <textarea
                      placeholder="Новое содержание"
                      value={editPost[post.id]?.content || ''}
                      onChange={(e) => setEditPost({
                        ...editPost,
                        [post.id]: { ...editPost[post.id], content: e.target.value }
                      })}
                      rows="2"
                    />
                    <button
                      onClick={() => handleUpdatePost(post.id)}
                                            className="update-btn"
                      disabled={loading}
                    >
                      {loading ? 'Обновление...' : 'Обновить пост'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
        
        {/* Секция 5: Демонстрация HTTP методов */}
        <section className="api-section">
          <div className="section-header">
            <h3>🌐 HTTP Методы в действии</h3>
          </div>
          
          <div className="http-methods-demo">
            <div className="method-card get">
              <div className="method-header">
                <span className="method-badge">GET</span>
                <h4>Получение данных</h4>
              </div>
              <div className="method-content">
                <p>Чтение данных с сервера</p>
                <code>GET /users</code>
                <code>GET /feedbacks</code>
                <code>GET /products</code>
              </div>
              <div className="method-stats">
                <span>Выполнено: {stats.totalUsers + stats.totalFeedbacks + stats.totalProducts}</span>
              </div>
            </div>
            
            <div className="method-card post">
              <div className="method-header">
                <span className="method-badge">POST</span>
                <h4>Создание данных</h4>
              </div>
              <div className="method-content">
                <p>Добавление новых записей</p>
                <code>POST /feedbacks</code>
                <code>POST /users (регистрация)</code>
              </div>
            </div>
            
            <div className="method-card put">
              <div className="method-header">
                <span className="method-badge">PUT</span>
                <h4>Обновление данных</h4>
              </div>
              <div className="method-content">
                <p>Полное обновление записи</p>
                <code>PUT /users/:id</code>
                <code>PUT /posts/:id</code>
              </div>
            </div>
            
            <div className="method-card delete">
              <div className="method-header">
                <span className="method-badge">DELETE</span>
                <h4>Удаление данных</h4>
              </div>
              <div className="method-content">
                <p>Удаление записей с сервера</p>
                <code>DELETE /feedbacks/:id</code>
              </div>
            </div>
          </div>
        </section>
        
        {/* Секция 6: Информация о сервере */}
        <section className="api-section server-info">
          <div className="section-header">
            <h3>🔧 Информация о сервере</h3>
          </div>
          
          <div className="server-details">
            <div className="server-card">
              <h4>JSON Server</h4>
              <ul>
                <li><strong>Адрес:</strong> http://localhost:3001</li>
                <li><strong>База данных:</strong> db.json</li>
                <li><strong>Задержка ответа:</strong> 100ms</li>
                <li><strong>CORS:</strong> Разрешены все домены</li>
              </ul>
            </div>
            
            <div className="server-card">
              <h4>Доступные endpoints</h4>
              <div className="endpoints-list">
                <div className="endpoint">
                  <span className="method get">GET</span>
                  <code>/users</code>
                </div>
                <div className="endpoint">
                  <span className="method post">POST</span>
                  <code>/users</code>
                </div>
                <div className="endpoint">
                  <span className="method put">PUT</span>
                  <code>/users/:id</code>
                </div>
                <div className="endpoint">
                  <span className="method delete">DELETE</span>
                  <code>/feedbacks/:id</code>
                </div>
                <div className="endpoint">
                  <span className="method get">GET</span>
                  <code>/products</code>
                </div>
                <div className="endpoint">
                  <span className="method get">GET</span>
                  <code>/posts</code>
                </div>
              </div>
            </div>
            
            <div className="server-card">
              <h4>Технологии</h4>
              <ul>
                <li>✅ Axios для HTTP запросов</li>
                <li>✅ Fetch API для альтернативы</li>
                <li>✅ Redux Toolkit для управления состоянием</li>
                <li>✅ Async Thunks для асинхронных операций</li>
                <li>✅ JSON Server для мокового API</li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ApiDemo;