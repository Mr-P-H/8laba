import React, { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { addFeedback, setError, setLoading } from '../../store/slices/authSlice';
import { feedbackSchema } from '../../validation/schemas';
import './Feedback.css';

const FeedbackForm = () => {
  const dispatch = useDispatch();
  const { user, isLoading } = useSelector(state => state.auth);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset,
    watch
  } = useForm({
    resolver: yupResolver(feedbackSchema),
    mode: 'onChange',
    defaultValues: user ? {
      name: user.name,
      email: user.email
    } : {}
  });

  const rating = watch('rating', 3);

  // useCallback для обработки submit
  const onSubmit = useCallback(async (data) => {
    dispatch(setLoading(true));
    
    try {
      // Имитация задержки сети
      await new Promise(resolve => setTimeout(resolve, 800));
      
      const feedbackData = {
        ...data,
        userName: data.name,
        userEmail: data.email,
        rating: Number(data.rating)
      };
      
      dispatch(addFeedback(feedbackData));
      reset();
      
      // Показать уведомление об успехе
      alert('✅ Спасибо за ваш отзыв! Он был успешно отправлен.');
      
    } catch (err) {
      dispatch(setError('Ошибка при отправке отзыва'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, reset]);

  return (
    <div className="feedback-form-container">
      <div className="feedback-header">
        <h2>💬 Обратная связь</h2>
        <p>Поделитесь вашим мнением о нашем приложении</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="feedback-form">
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="name">Ваше имя *</label>
            <input
              id="name"
              type="text"
              {...register('name')}
              className={`form-input ${errors.name ? 'error' : ''}`}
              placeholder="Иван Иванов"
              disabled={isLoading || !!user}
              readOnly={!!user}
            />
            {errors.name && (
              <span className="error-message">📌 {errors.name.message}</span>
            )}
          </div>
          
          <div className="form-group">
            <label htmlFor="email">Email *</label>
            <input
              id="email"
              type="email"
              {...register('email')}
              className={`form-input ${errors.email ? 'error' : ''}`}
              placeholder="example@mail.com"
              disabled={isLoading || !!user}
              readOnly={!!user}
            />
            {errors.email && (
              <span className="error-message">📌 {errors.email.message}</span>
            )}
          </div>
        </div>
        
        <div className="form-group">
          <label>Оценка *</label>
          <div className="rating-container">
            <div className="rating-stars">
              {[1, 2, 3, 4, 5].map((star) => (
                <label key={star} className="star-label">
                  <input
                    type="radio"
                    value={star}
                    {...register('rating')}
                    className="star-input"
                    disabled={isLoading}
                  />
                  <span className={`star ${star <= rating ? 'filled' : ''}`}>
                    {star <= rating ? '★' : '☆'}
                  </span>
                </label>
              ))}
            </div>
            <div className="rating-text">
              <span className="current-rating">{rating}</span> из 5
            </div>
          </div>
          {errors.rating && (
            <span className="error-message">📌 {errors.rating.message}</span>
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="message">Ваш отзыв *</label>
          <textarea
            id="message"
            rows={5}
            {...register('message')}
            className={`form-textarea ${errors.message ? 'error' : ''}`}
            placeholder="Расскажите, что вам понравилось или что можно улучшить..."
            disabled={isLoading}
          />
          <div className="textarea-info">
            <span className="char-count">
              {watch('message', '').length} / 500 символов
            </span>
            {errors.message && (
              <span className="error-message">📌 {errors.message.message}</span>
            )}
          </div>
        </div>
        
        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              {...register('allowContact')}
              disabled={isLoading}
            />
            <span>Разрешить связаться со мной для уточнения деталей</span>
          </label>
        </div>
        
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={isLoading || isSubmitting}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Отправка...
            </>
          ) : (
            'Отправить отзыв'
          )}
        </button>
      </form>
    </div>
  );
};

export default FeedbackForm;