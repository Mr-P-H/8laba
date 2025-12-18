import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import './Menu.css';

function Menu() {
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();
  
  const menuItems = [
    { path: '/', name: 'Главная', desc: 'useState/useEffect', icon: '🏠' },
    { path: '/counter', name: 'Счетчик', desc: 'Redux Toolkit', icon: '🧮' },
    { path: '/about', name: 'О проекте', desc: 'Лабораторные', icon: '📖' },
    { path: '/profile', name: 'Профиль', desc: 'Пользователь', icon: '👤' },
    { path: '/settings', name: 'Настройки', desc: 'Тема и другие', icon: '⚙️' },
    { path: '/labs', name: 'Лабораторные', desc: 'Все работы', icon: '📚' },
  ];
  
  return (
    <div className={`menu ${theme}`}>
      <div className="menu-header">
        <h2>🌐 Навигация</h2>
        <p>React Router + Redux</p>
      </div>
      
      <nav className="nav-links">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
          >
            <div className="nav-icon">{item.icon}</div>
            <div className="nav-text">
              <h3>{item.name}</h3>
              <p>{item.desc}</p>
            </div>
            {location.pathname === item.path && (
              <div className="nav-indicator">→</div>
            )}
          </Link>
        ))}
      </nav>
      
      {/* Переключатель темы (опционально) */}
      <div className="theme-switcher" onClick={toggleTheme}>
        <div className="theme-switcher-label">
          <span className="theme-switcher-icon">
            {theme === 'light' ? '🌙' : '☀️'}
          </span>
          <span>{theme === 'light' ? 'Ночной режим' : 'Дневной режим'}</span>
        </div>
        <div className="theme-switcher-toggle"></div>
      </div>
      
      <div className="menu-footer">
        <div className="current-route">
          <p>Текущий путь:</p>
          <code>{location.pathname}</code>
        </div>
      </div>
    </div>
  );
}

export default Menu;