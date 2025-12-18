import React from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useDispatch, useSelector } from 'react-redux';
import { useCallback } from 'react';
import { registerSchema } from '../../validation/schemas';
import { addUser, setError, setLoading, setUser } from '../../store/slices/authSlice';
import './Auth.css';

const RegisterForm = ({ onSuccess, onSwitchToLogin }) => {
  const dispatch = useDispatch();
  const { isLoading, error, users } = useSelector(state => state.auth);
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting, isValid },
    reset,
    watch
  } = useForm({
    resolver: yupResolver(registerSchema),
    mode: 'onChange'
  });

  // Следим за паролем для динамической проверки
  const password = watch('password', '');

  // useCallback для обработки submit
  const onSubmit = useCallback(async (data) => {
    dispatch(setLoading(true));
    dispatch(setError(null));
    
    try {
      // Имитация задержки сети
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Проверка существующего email
      const existingUser = users.find(u => u.email === data.email);
      
      if (existingUser) {
        dispatch(setError('Пользователь с таким email уже существует'));
        return;
      }
      
      // Создание пользователя
      const newUser = {
        name: data.name,
        email: data.email,
        password: data.password
      };
      
      dispatch(addUser(newUser));
      
      // Автоматический вход после регистрации
      const userData = {
        id: Date.now(),
        name: data.name,
        email: data.email,
        role: 'user'
      };
      
      dispatch(setUser(userData));
      reset();
      
      if (onSuccess) {
        onSuccess(userData);
      }
      
    } catch (err) {
      dispatch(setError('Ошибка регистрации. Попробуйте позже.'));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch, users, reset, onSuccess]);

  // Проверка сложности пароля
  const getPasswordStrength = useCallback((pass) => {
    if (!pass) return { score: 0, label: 'Пустой' };
    
    let score = 0;
    if (pass.length >= 8) score++;
    if (/[A-Z]/.test(pass)) score++;
    if (/[a-z]/.test(pass)) score++;
    if (/[0-9]/.test(pass)) score++;
    if (/[^A-Za-z0-9]/.test(pass)) score++;
    
    const labels = ['Очень слабый', 'Слабый', 'Средний', 'Хороший', 'Отличный'];
    const colors = ['#ff4d4d', '#ff944d', '#ffd24d', '#8bc34a', '#4caf50'];
    
    return {
      score,
      label: labels[score],
      color: colors[score]
    };
  }, []);

  const passwordStrength = getPasswordStrength(password);

  return (
    <div className="auth-form-container">
      <div className="auth-header">
        <h2>📝 Регистрация</h2>
        <p>Создайте новый аккаунт</p>
      </div>
      
      <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
        {error && (
          <div className="alert alert-error">
            ⚠️ {error}
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="name">Имя</label>
          <input
            id="name"
            type="text"
            {...register('name')}
            className={`form-input ${errors.name ? 'error' : ''}`}
            placeholder="Иван Иванов"
            disabled={isLoading}
          />
          {errors.name && (
            <span className="error-message">📌 {errors.name.message}</span>
          )}
        </div>
        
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
            placeholder="Не менее 6 символов"
            disabled={isLoading}
          />
          
          {/* Индикатор сложности пароля */}
          {password && (
            <div className="password-strength">
              <div className="strength-label">
                Сложность пароля: <strong style={{ color: passwordStrength.color }}>
                  {passwordStrength.label}
                </strong>
              </div>
              <div className="strength-bar">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div
                    key={level}
                    className={`strength-segment ${level <= passwordStrength.score ? 'filled' : ''}`}
                    style={level <= passwordStrength.score ? { backgroundColor: passwordStrength.color } : {}}
                  ></div>
                ))}
              </div>
            </div>
          )}
          
          {errors.password && (
            <span className="error-message">📌 {errors.password.message}</span>
          )}
        </div>
        
        <div className="form-group">
          <label htmlFor="confirmPassword">Подтвердите пароль</label>
          <input
            id="confirmPassword"
            type="password"
            {...register('confirmPassword')}
            className={`form-input ${errors.confirmPassword ? 'error' : ''}`}
            placeholder="Повторите пароль"
            disabled={isLoading}
          />
          {errors.confirmPassword && (
            <span className="error-message">📌 {errors.confirmPassword.message}</span>
          )}
        </div>
        
        <div className="form-group">
          <label className="checkbox-label">
            <input
              type="checkbox"
              {...register('agreeTerms')}
              disabled={isLoading}
            />
            <span>
              Я согласен с{' '}
              <a href="#terms" className="terms-link">
                условиями использования
              </a>{' '}
              и{' '}
              <a href="#privacy" className="terms-link">
                политикой конфиденциальности
              </a>
            </span>
          </label>
          {errors.agreeTerms && (
            <span className="error-message">📌 {errors.agreeTerms.message}</span>
          )}
        </div>
        
        <button
          type="submit"
          className="btn btn-primary btn-block"
          disabled={isLoading || isSubmitting || !isValid}
        >
          {isLoading ? (
            <>
              <span className="spinner"></span>
              Регистрация...
            </>
          ) : (
            'Зарегистрироваться'
          )}
        </button>
        
        <div className="auth-footer">
          <p>
            Уже есть аккаунт?{' '}
            <button
              type="button"
              className="link-button"
              onClick={onSwitchToLogin}
              disabled={isLoading}
            >
              Войти
            </button>
          </p>
        </div>
      </form>
    </div>
  );
};

export default RegisterForm;