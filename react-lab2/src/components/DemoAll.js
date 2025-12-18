import React, { useState, useEffect, useContext } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { increment, decrement } from '../store/slices/counterSlice';
import { ThemeContext } from '../context/ThemeContext';
import { useLocalStorage } from '../hooks/useLocalStorage';
import './DemoAll.css';

function DemoAll() {
  // 1. useState
  const [localCount, setLocalCount] = useState(0);
  
  // 2. useLocalStorage кастомный хук
  const [storedData, setStoredData] = useLocalStorage('demo-data', {
    visits: 0,
    lastVisit: null
  });
  
  // 3. Context
  const themeContext = useContext(ThemeContext);
  
  // 4. Redux
  const dispatch = useDispatch();
  const counter = useSelector(state => state.counter);
  
  // 5. Router
  const navigate = useNavigate();
  const params = useParams();
  
  // 6. useEffect на монтировании
  useEffect(() => {
    console.log('✅ Компонент DemoAll смонтирован');
    
    // Обновляем статистику посещений
    setStoredData(prev => ({
      visits: prev.visits + 1,
      lastVisit: new Date().toISOString()
    }));
    
    return () => {
      console.log('❌ Компонент DemoAll будет размонтирован');
    };
  }, []);
  
  // 7. useEffect с зависимостью
  useEffect(() => {
    console.log(`🎯 Локальный счетчик изменился: ${localCount}`);
  }, [localCount]);
  
  // 8. useEffect с Redux
  useEffect(() => {
    console.log(`📊 Redux счетчик изменился: ${counter.value}`);
  }, [counter.value]);
  
  return (
    <div className={`demo-all ${themeContext.theme}`}>
      <h1>🎪 ВСЕ технологии React в одном компоненте!</h1>
      
      <div className="tech-grid">
        {/* useState */}
        <div className="tech-card">
          <h2>1. useState</h2>
          <p>Локальный счетчик: {localCount}</p>
          <button onClick={() => setLocalCount(c => c + 1)}>
            Увеличить
          </button>
        </div>
        
        {/* useEffect */}
        <div className="tech-card">
          <h2>2. useEffect</h2>
          <p>Посещений: {storedData.visits}</p>
          <p>Последнее: {storedData.lastVisit ? 
            new Date(storedData.lastVisit).toLocaleString() : 'никогда'}
          </p>
        </div>
        
        {/* Context */}
        <div className="tech-card">
          <h2>3. Context</h2>
          <p>Тема: {themeContext.theme}</p>
          <button onClick={themeContext.toggleTheme}>
            Переключить тему
          </button>
        </div>
        
        {/* Redux */}
        <div className="tech-card">
          <h2>4. Redux</h2>
          <p>Redux счетчик: {counter.value}</p>
          <div className="redux-buttons">
            <button onClick={() => dispatch(increment())}>+</button>
            <button onClick={() => dispatch(decrement())}>-</button>
          </div>
        </div>
        
        {/* Router */}
        <div className="tech-card">
          <h2>5. React Router</h2>
          <p>Параметры: {JSON.stringify(params)}</p>
          <button onClick={() => navigate('/counter')}>
            Перейти к счетчику
          </button>
        </div>
        
        {/* Кастомный хук */}
        <div className="tech-card">
          <h2>6. Кастомные хуки</h2>
          <p>Данные в localStorage</p>
          <button onClick={() => 
            setStoredData({ visits: 0, lastVisit: null })
          }>
            Сбросить статистику
          </button>
        </div>
      </div>
      
      <div className="console-info">
        <p>📋 Проверьте консоль для логов всех useEffect!</p>
        <button onClick={() => {
          console.log('=== ВСЕ СОСТОЯНИЯ ===');
          console.log('Локальный счетчик:', localCount);
          console.log('Redux счетчик:', counter.value);
          console.log('Тема:', themeContext.theme);
          console.log('localStorage данные:', storedData);
        }}>
          Вывести всё в консоль
        </button>
      </div>
    </div>
  );
}

export default DemoAll;