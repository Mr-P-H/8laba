import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { loginSchema } from '../../validation/schemas';
import { setError, setLoading, setUser } from '../../store/slices/authSlice';
import './Auth.css';

const LoginForm = ({ onSuccess, onSwitchToRegister }) => {
  const dispatch = useDispatch();
  const { isLoading, error, users } = useSelector(state => state.auth);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting },
    reset,
    setError: setFormError
  } = useForm({
    resolver: yupResolver(loginSchema),
    mode: 'onChange'
  });

  // useCallback для обработки submit
  const onSubmit = useCallback(async (data) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    
    try {
      // Имитация задержки сети
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Поиск пользователя
      const user = users.find(u => 
        u.email === data.email && u.password === data.password
      );
      
      if (user) {
        const userData = {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role
        };
        
        dispatch(setUser(userData));
        reset();
        
        if (onSuccess) {
          onSuccess(userData);
        }
      } else {
        setFormError('root', {
          type: 'manual',
          message: 'Неверный email или пароль'
        });
        dispatch(setError('Неверный email или пароль'));
      }
    } catch (err) {
      setFormError('root', {
        type: 'manual',
        message: 'Ошибка сервера. Попробуйте позже.'
      });
      dispatch(setError('Ошибка сервера'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, users, reset, onSuccess, setFormError]);

  return (
    <div className="auth-form-container">
      <div className="auth-header">
        <h2>🔐 Вход в систему</h2>
        <p>Введите свои учетные данные</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        {error && (
          <div className="alert alert-error">
            ⚠️ {error}
          </div>
        )}
        
        {errors.root && (
          <div className="alert alert-error">
            ⚠️ {errors.root.message}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register('email')}
            className={`form-input ${errors.email ? 'error' : ''}`}
            placeholder="example@mail.com"
            disabled={isLoading}
          />
          {errors.email && (
            <span className="error-message">📌 {errors.email.message}</span>
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            {...register('password')}
            className={`form-input ${errors.password ? 'error' : ''}`}
            placeholder="Введите пароль"
            disabled={isLoading}
          />
          {errors.password && (
            <span className="error-message">📌 {errors.password.message}</span>
          )}
        </div>
        
        <div className="form-options">
          <label className="checkbox-label">
            <input type="checkbox" {...register('remember')} />
            <span>Запомнить меня</span>
          </label>
          <a href="#forgot" className="forgot-link">
            Забыли пароль?
          </a>
        </div>
        
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={isLoading || isSubmitting}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Вход...
            </>
          ) : (
            'Войти'
          )}
        </button>
        
        <div className="auth-footer">
          <p>
            Нет аккаунта?{' '}
            <button
              type="button"
              className="link-button"
              onClick={onSwitchToRegister}
              disabled={isLoading}
            >
              Зарегистрироваться
            </button>
          </p>
        </div>
      </form>
      
      <div className="auth-demo-credentials">
        <h4>Тестовые аккаунты:</h4>
        <div className="credentials-list">
          <div className="credential-item">
            <strong>Админ:</strong> admin@test.com / admin123
          </div>
          <div className="credential-item">
            <strong>Пользователь:</strong> user@test.com / user123
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;