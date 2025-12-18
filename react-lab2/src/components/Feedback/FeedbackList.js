import React, { useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deleteFeedback, updateFeedback } from '../../store/slices/authSlice';
import './Feedback.css';

const FeedbackList = () => {
  const dispatch = useDispatch();
  const { feedbacks, user } = useSelector(state => state.auth);
  
  // useCallback для удаления отзыва
  const handleDelete = useCallback((id) => {
    if (window.confirm('Вы уверены, что хотите удалить этот отзыв?')) {
      dispatch(deleteFeedback(id));
    }
  }, [dispatch]);
  
  // useCallback для лайка отзыва
  const handleLike = useCallback((id) => {
    const feedback = feedbacks.find(f => f.id === id);
    if (feedback) {
      const updates = {
        likes: (feedback.likes || 0) + 1,
        likedBy: [...(feedback.likedBy || []), user?.id].filter(Boolean)
      };
      dispatch(updateFeedback({ id, updates }));
    }
  }, [dispatch, feedbacks, user]);
  
  // Форматирование даты
  const formatDate = useCallback((dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }, []);
  
  // Рейтинг в звездах
  const renderStars = useCallback((rating) => {
    return '★'.repeat(rating) + '☆'.repeat(5 - rating);
  }, []);
  
  if (feedbacks.length === 0) {
    return (
      <div className="feedback-list-empty">
        <div className="empty-icon">💬</div>
        <h3>Отзывов пока нет</h3>
        <p>Будьте первым, кто оставит отзыв о нашем приложении!</p>
      </div>
    );
  }
  
  return (
    <div className="feedback-list-container">
      <div className="feedback-list-header">
        <h2>📋 Отзывы пользователей ({feedbacks.length})</h2>
        <div className="feedback-stats">
          <span className="stat-item">
            ⭐ Средняя оценка:{' '}
            <strong>
              {(feedbacks.reduce((sum, f) => sum + f.rating, 0) / feedbacks.length).toFixed(1)}
            </strong>
          </span>
          <span className="stat-item">
            👍 Всего лайков:{' '}
            <strong>
              {feedbacks.reduce((sum, f) => sum + (f.likes || 0), 0)}
            </strong>
          </span>
        </div>
      </div>
      
      <div className="feedback-list">
        {feedbacks.map((feedback) => {
          const isLiked = user && feedback.likedBy?.includes(user.id);
          const canDelete = user && (user.role === 'admin' || user.id === feedback.userId);
          
          return (
            <div key={feedback.id} className="feedback-item">
              <div className="feedback-header">
                <div className="user-info">
                  <div className="user-avatar">
                    {feedback.userName?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="user-details">
                    <h4 className="user-name">{feedback.userName || 'Аноним'}</h4>
                    <span className="feedback-date">
                      {formatDate(feedback.date)}
                    </span>
                  </div>
                </div>
                
                <div className="feedback-rating">
                  <span className="stars">{renderStars(feedback.rating)}</span>
                  <span className="rating-number">{feedback.rating}/5</span>
                </div>
              </div>
              
              <div className="feedback-content">
                <p className="feedback-message">{feedback.message}</p>
                
                {feedback.allowContact && (
                  <div className="contact-info">
                    <span className="contact-icon">📧</span>
                    <span>Готов к обратной связи</span>
                  </div>
                )}
              </div>
              
              <div className="feedback-footer">
                <div className="feedback-actions">
                  <button
                    className={`like-btn ${isLiked ? 'liked' : ''}`}
                    onClick={() => handleLike(feedback.id)}
                    disabled={!user || isLiked}
                  >
                    <span className="like-icon">👍</span>
                    <span className="like-count">{feedback.likes || 0}</span>
                  </button>
                  
                  {canDelete && (
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(feedback.id)}
                    >
                      <span className="delete-icon">🗑️</span>
                      Удалить
                    </button>
                  )}
                </div>
                
                {feedback.edited && (
                  <span className="edited-badge">(изменено)</span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default FeedbackList;