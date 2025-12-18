import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import './Pages.css';

function Profile() {
  const [userName, setUserName] = useState('Студент React');
  const [userGroup, setUserGroup] = useState('Web-приложения 2024');
  const [editMode, setEditMode] = useState(false);
  
  // Получаем данные из Redux store
  const counter = useSelector(state => state.counter);
  
  const handleSave = () => {
    setEditMode(false);
    // Здесь обычно отправка данных на сервер
    console.log('Данные сохранены:', { userName, userGroup });
  };

  return (
    <div className="page profile">
      <div className="page-header">
        <h1>👤 Профиль пользователя</h1>
        <p>Страница профиля с информацией</p>
      </div>
      
      <div className="content-grid">
        <div className="card">
          <h2>Информация о пользователе</h2>
          <div className="user-profile">
            <div className="avatar">👨‍💻</div>
            
            <div className="user-info">
              {editMode ? (
                <div className="edit-form">
                  <div className="form-group">
                    <label>Имя:</label>
                    <input 
                      type="text" 
                      value={userName}
                      onChange={(e) => setUserName(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label>Группа:</label>
                    <input 
                      type="text" 
                      value={userGroup}
                      onChange={(e) => setUserGroup(e.target.value)}
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-buttons">
                    <button className="btn btn-success" onClick={handleSave}>
                      Сохранить
                    </button>
                    <button 
                      className="btn btn-secondary" 
                      onClick={() => setEditMode(false)}
                    >
                      Отмена
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p><strong>Имя:</strong> {userName}</p>
                  <p><strong>Группа:</strong> {userGroup}</p>
                  <p><strong>Лабораторные:</strong> 4 из 6 завершены</p>
                  <p><strong>Последний вход:</strong> {new Date().toLocaleDateString()}</p>
                  
                  <button 
                    className="btn btn-primary" 
                    onClick={() => setEditMode(true)}
                    style={{ marginTop: '15px' }}
                  >
                    Редактировать профиль
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2>📊 Статистика</h2>
          <div className="user-stats">
            <div className="stat-item">
              <div className="stat-icon">🎯</div>
              <div className="stat-info">
                <h3>Завершено лабораторных</h3>
                <p className="stat-value">4 из 6</p>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon">⏱️</div>
              <div className="stat-info">
                <h3>Время работы</h3>
                <p className="stat-value">24 часа</p>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon">🏆</div>
              <div className="stat-info">
                <h3>Рейтинг</h3>
                <p className="stat-value">8.5 / 10</p>
              </div>
            </div>
            
            <div className="stat-item">
              <div className="stat-icon">🔢</div>
              <div className="stat-info">
                <h3>Счетчик Redux</h3>
                <p className="stat-value">{counter.value}</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h2>📝 Последние действия</h2>
          <div className="activity-list">
            {counter.history.slice(-5).reverse().map((action, index) => (
              <div key={index} className="activity-item">
                <span className="activity-type">
                  {action.type === 'INCREMENT' ? '➕' : 
                   action.type === 'DECREMENT' ? '➖' : 
                   '🔄'}
                </span>
                <span className="activity-desc">
                  {action.type === 'INCREMENT' ? 'Увеличение счетчика' : 
                   action.type === 'DECREMENT' ? 'Уменьшение счетчика' : 
                   'Сброс счетчика'}
                </span>
                <span className="activity-time">
                  {new Date(action.timestamp).toLocaleTimeString()}
                </span>
              </div>
            ))}
            
            {counter.history.length === 0 && (
              <p className="no-activity">Действий пока нет</p>
            )}
          </div>
        </div>
        
        <div className="card">
          <h2>⚡ Быстрые действия</h2>
          <div className="quick-actions">
            <button className="btn btn-primary">
              Сменить аватар
            </button>
            <button className="btn btn-secondary">
              Экспорт данных
            </button>
            <button className="btn btn-success">
              Поделиться профилем
            </button>
            <button className="btn btn-danger">
              Выйти из аккаунта
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;