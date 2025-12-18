import React from 'react';
import { useTheme } from '../context/ThemeContext';
import './Pages.css';

function Settings() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="page settings">
      <div className="page-header">
        <h1>⚙️ Настройки</h1>
        <p>Настройки приложения</p>
      </div>
      
      <div className="card">
        <h2>Настройки темы</h2>
        <div className="theme-settings">
          <p>
            Текущая тема: 
            <strong>{theme === 'light' ? ' Светлая' : ' Темная'}</strong>
          </p>
          <button className="btn btn-primary" onClick={toggleTheme}>
            {theme === 'light' ? 'Включить темную тему' : 'Включить светлую тему'}
          </button>
        </div>
      </div>
      
      <div className="card">
        <h2>Дополнительные настройки</h2>
        <div className="additional-settings">
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Сохранять историю действий
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" defaultChecked />
              Показывать уведомления
            </label>
          </div>
          <div className="setting-item">
            <label>
              <input type="checkbox" />
              Автоматическое сохранение
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;