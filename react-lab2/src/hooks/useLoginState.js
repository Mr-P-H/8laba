import { useState, useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setUser, clearUser } from '../store/slices/authSlice';
import { useLocalStorage } from './useLocalStorage';

/**
 * Кастомный хук для управления состоянием авторизации
 * @returns {Object} Объект с состоянием и методами авторизации
 */
export const useLoginState = () => {
  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);
  const [storedUser, setStoredUser] = useLocalStorage('auth_user', null);
  const [isInitialized, setIsInitialized] = useState(false);

  // Инициализация из localStorage при монтировании
  useEffect(() => {
    if (storedUser && !user) {
      dispatch(setUser(storedUser));
    }
    setIsInitialized(true);
  }, [dispatch, storedUser, user]);

  // Функция входа
  const login = useCallback((userData) => {
    const userWithTimestamp = {
      ...userData,
      loginTime: new Date().toISOString(),
      lastActivity: new Date().toISOString()
    };
    
    dispatch(setUser(userWithTimestamp));
    setStoredUser(userWithTimestamp);
    
    // Обновляем активность каждые 5 минут
    const activityInterval = setInterval(() => {
      if (userWithTimestamp) {
        setStoredUser(prev => ({
          ...prev,
          lastActivity: new Date().toISOString()
        }));
      } else {
        clearInterval(activityInterval);
      }
    }, 5 * 60 * 1000);

    return () => clearInterval(activityInterval);
  }, [dispatch, setStoredUser]);

  // Функция выхода
  const logout = useCallback(() => {
    dispatch(clearUser());
    setStoredUser(null);
    localStorage.removeItem('auth_user');
  }, [dispatch, setStoredUser]);

  // Проверка авторизации
  const isLoggedIn = Boolean(user);

  // Получение данных пользователя
  const getUserData = useCallback(() => user, [user]);

  // Проверка истечения сессии (30 минут бездействия)
  const checkSessionExpiry = useCallback(() => {
    if (!storedUser?.lastActivity) return false;
    
    const lastActivity = new Date(storedUser.lastActivity);
    const now = new Date();
    const minutesDiff = (now - lastActivity) / (1000 * 60);
    
    return minutesDiff > 30; // 30 минут таймаут
  }, [storedUser]);

  // Автоматический выход при истечении сессии
  useEffect(() => {
    if (isLoggedIn && checkSessionExpiry()) {
      logout();
      alert('Сессия истекла. Пожалуйста, войдите снова.');
    }
  }, [isLoggedIn, checkSessionExpiry, logout]);

  return {
    isLoggedIn,
    isInitialized,
    user,
    login,
    logout,
    getUserData,
    checkSessionExpiry
  };
};