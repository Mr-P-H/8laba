import React, { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Pages.css';

function Home() {
  const { theme, toggleTheme } = useTheme();
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Пример 1: useEffect на монтировании (componentDidMount)
  useEffect(() => {
    console.log('✅ Компонент Home смонтирован');
    
    // Загрузка данных при монтировании
    const fetchUsers = async () => {
      setIsLoading(true);
      try {
        // Имитация запроса к API
        await new Promise(resolve => setTimeout(resolve, 1000));
        setUsers([
          { id: 1, name: 'Алексей' },
          { id: 2, name: 'Мария' },
          { id: 3, name: 'Иван' },
        ]);
      } catch (error) {
        console.error('Ошибка загрузки:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();

    // Пример 2: useEffect на размонтировании (componentWillUnmount)
    return () => {
      console.log('❌ Компонент Home будет размонтирован');
      // Очистка таймеров, отписок от событий и т.д.
    };
  }, []); // Пустой массив зависимостей = только на монтирование/размонтирование

  // Пример 3: useEffect с зависимостью
  useEffect(() => {
    console.log(`🎯 Значение счетчика изменилось: ${count}`);
    document.title = `Счетчик: ${count} | React App`;
  }, [count]); // Срабатывает при изменении count

  // Пример 4: useEffect без зависимостей (каждое обновление)
  useEffect(() => {
    console.log('🔄 Компонент обновлен');
  });

  const handleIncrement = () => {
    setCount(prevCount => prevCount + 1);
  };

  const handleDecrement = () => {
    setCount(prevCount => prevCount - 1);
  };

  return (
    <div className={`page home ${theme}`}>
      <div className="page-header">
        <h1>🏠 Главная страница</h1>
        <p>Демонстрация useState и useEffect</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <h2>🎯 useState - Локальный счетчик</h2>
          <div className="counter-display">
            <p>Текущее значение: <span className="counter-value">{count}</span></p>
          </div>
          <div className="counter-buttons">
            <button className="btn btn-primary" onClick={handleIncrement}>
              Увеличить (+)
            </button>
            <button className="btn btn-danger" onClick={handleDecrement}>
              Уменьшить (-)
            </button>
            <button className="btn btn-secondary" onClick={() => setCount(0)}>
              Сбросить
            </button>
          </div>
          <p className="tip">
            <small>Проверьте консоль для отслеживания useEffect</small>
          </p>
        </div>

        <div className="card">
          <h2>🌓 Переключение темы (Context)</h2>
          <div className="theme-demo">
            <p>Текущая тема: <strong>{theme === 'light' ? '🌞 День' : '🌙 Ночь'}</strong></p>
            <button 
              className={`theme-toggle ${theme}`}
              onClick={toggleTheme}
            >
              {theme === 'light' ? 'Включить ночной режим' : 'Включить дневной режим'}
            </button>
            <div className="theme-preview">
              <div className={`preview-box ${theme}`}>
                <p>Пример элемента в теме {theme}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="card">
          <h2>📊 useEffect - Загрузка данных</h2>
          {isLoading ? (
            <div className="loading">
              <div className="spinner"></div>
              <p>Загрузка данных...</p>
            </div>
          ) : (
            <div className="users-list">
              <h3>Загруженные пользователи:</h3>
              <ul>
                {users.map(user => (
                  <li key={user.id}>
                    <span className="user-badge">👤</span>
                    {user.name}
                  </li>
                ))}
              </ul>
              <p className="info">
                <small>Данные загружены при монтировании компонента</small>
              </p>
            </div>
          )}
        </div>

        <div className="card">
          <h2>📝 useEffect в действии</h2>
          <div className="effect-examples">
            <div className="example">
              <h4>1. Монтирование/Размонтирование</h4>
              <p>Срабатывает один раз при загрузке и очищается при уходе со страницы</p>
            </div>
            <div className="example">
              <h4>2. Зависимость от count</h4>
              <p>Срабатывает при каждом изменении счетчика. Меняет заголовок страницы.</p>
            </div>
            <div className="example">
              <h4>3. Без зависимостей</h4>
              <p>Срабатывает при каждом обновлении компонента</p>
            </div>
          </div>
          <button 
            className="btn btn-info" 
            onClick={() => console.log('Проверьте консоль для логов useEffect')}
          >
            Проверить консоль
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;