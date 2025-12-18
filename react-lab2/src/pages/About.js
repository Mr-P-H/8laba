import React, { useState, useEffect } from 'react';
import './Pages.css';

function About() {
  const [showSecret, setShowSecret] = useState(false);
  const [timeOnPage, setTimeOnPage] = useState(0);

  // Таймер для отслеживания времени на странице
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeOnPage(prev => prev + 1);
    }, 1000);

    return () => {
      clearInterval(interval);
      console.log(`Вы провели на странице About: ${timeOnPage} секунд`);
    };
  }, []);

  return (
    <div className="page about">
      <div className="page-header">
        <h1>📖 О проекте</h1>
        <p>Информация о лабораторных работах</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <h2>🎯 Цели проекта</h2>
          <ul className="goals-list">
            <li>✅ Изучение React Hooks (useState, useEffect)</li>
            <li>✅ Работа с Context API для глобального состояния</li>
            <li>✅ Реализация навигации с React Router</li>
            <li>✅ Управление состоянием через Redux Toolkit</li>
            <li>✅ Создание многостраничного SPA приложения</li>
          </ul>
        </div>

        <div className="card">
          <h2>⏱ Время на странице</h2>
          <div className="timer-display">
            <p>Вы находитесь здесь: <strong>{timeOnPage}</strong> секунд</p>
            <div className="progress-bar">
              <div 
                className="progress-fill" 
                style={{ width: `${Math.min(timeOnPage * 2, 100)}%` }}
              ></div>
            </div>
          </div>
          <p className="tip">
            <small>Используйте консоль чтобы увидеть время при уходе со страницы</small>
          </p>
        </div>

        <div className="card">
          <h2>🎪 useEffect Демо</h2>
          <button 
            className="btn btn-primary"
            onClick={() => setShowSecret(!showSecret)}
          >
            {showSecret ? 'Скрыть секрет' : 'Показать секрет'}
          </button>
          
          {showSecret && (
            <div className="secret-message">
              <h3>🎉 Секретное сообщение!</h3>
              <p>Это сообщение появляется/исчезает с анимацией благодаря useEffect</p>
            </div>
          )}

          <div className="cleanup-demo">
            <h4>Очистка эффектов:</h4>
            <p>При уходе со страницы таймер будет остановлен и выполнится cleanup функция</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;