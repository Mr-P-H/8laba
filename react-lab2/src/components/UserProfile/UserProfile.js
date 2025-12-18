import React, { useState, useCallback } from 'react';
import { useLoginState } from '../../hooks/useLoginState';
import './UserProfile.css';

const UserProfile = () => {
  const { user, logout, isLoggedIn } = useLoginState();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  
  // useCallback для обработки кликов
  const handleLogout = useCallback(() => {
    logout();
    setIsDropdownOpen(false);
  }, [logout]);
  
  const toggleDropdown = useCallback(() => {
    setIsDropdownOpen(prev => !prev);
  }, []);
  
  const handleProfileClick = useCallback(() => {
    window.location.href = '/profile';
    setIsDropdownOpen(false);
  }, []);
  
  const handleSettingsClick = useCallback(() => {
    window.location.href = '/settings';
    setIsDropdownOpen(false);
  }, []);
  
  if (!isLoggedIn || !user) return null;
  
  // Получение инициалов для аватара
  const getInitials = useCallback((name) => {
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  }, []);
  
  return (
    <div className="user-profile-container">
      <div 
        className="user-profile-trigger"
        onClick={toggleDropdown}
        title={`${user.name} (${user.email})`}
      >
        <div className="user-avatar">
          {getInitials(user.name)}
        </div>
        <span className="user-name">{user.name}</span>
        <span className={`dropdown-arrow ${isDropdownOpen ? 'open' : ''}`}>
          ▼
        </span>
      </div>
      
      {isDropdownOpen && (
        <div className="user-dropdown">
          <div className="dropdown-header">
            <div className="dropdown-avatar">
              {getInitials(user.name)}
            </div>
            <div className="dropdown-user-info">
              <h4>{user.name}</h4>
              <p className="user-email">{user.email}</p>
              <p className="user-role">
                <span className={`role-badge ${user.role}`}>
                  {user.role === 'admin' ? '👑 Админ' : '👤 Пользователь'}
                </span>
              </p>
            </div>
          </div>
          
          <div className="dropdown-divider"></div>
          
          <div className="dropdown-menu">
            <button               className="dropdown-item"
              onClick={handleProfileClick}
            >
              <span className="item-icon">👤</span>
              <span>Мой профиль</span>
            </button>
            
            <button 
              className="dropdown-item"
              onClick={handleSettingsClick}
            >
              <span className="item-icon">⚙️</span>
              <span>Настройки</span>
            </button>
            
            <button 
              className="dropdown-item"
              onClick={() => {
                window.location.href = '/feedback';
                setIsDropdownOpen(false);
              }}
            >
              <span className="item-icon">💬</span>
              <span>Мои отзывы</span>
            </button>
            
            <div className="dropdown-divider"></div>
            
            <button 
              className="dropdown-item logout-item"
              onClick={handleLogout}
            >
              <span className="item-icon">🚪</span>
              <span>Выйти</span>
            </button>
          </div>
          
          <div className="dropdown-footer">
            <small>Сессия активна</small>
          </div>
        </div>
      )}
      
      {/* Затенение для закрытия дропдауна при клике вне его */}
      {isDropdownOpen && (
        <div 
          className="dropdown-overlay"
          onClick={() => setIsDropdownOpen(false)}
        />
      )}
    </div>
  );
};

export default UserProfile;
             