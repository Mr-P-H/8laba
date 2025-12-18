import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { 
  increment, 
  decrement, 
  incrementByAmount, 
  reset,
  setLoading 
} from '../store/slices/counterSlice';
import './Pages.css';

function CounterPage() {
  const dispatch = useDispatch();
  const counter = useSelector(state => state.counter);
  const [customAmount, setCustomAmount] = useState(5);

  // Имитация асинхронной операции
  const handleAsyncIncrement = () => {
    dispatch(setLoading(true));
    
    setTimeout(() => {
      dispatch(increment());
      dispatch(setLoading(false));
    }, 500);
  };

  // Очистка истории через 10 секунд
  useEffect(() => {
    const timer = setTimeout(() => {
      console.log('⏰ 10 секунд прошло с момента загрузки страницы');
    }, 10000);

    return () => {
      clearTimeout(timer);
      console.log('Таймер очищен');
    };
  }, []);

  return (
    <div className="page counter-page">
      <div className="page-header">
        <h1>🧮 Redux Counter</h1>
        <p>Управление состоянием через Redux Toolkit</p>
      </div>

      <div className="content-grid">
        <div className="card">
          <h2>Текущее значение</h2>
          <div className="counter-display large">
            <span className="counter-value">{counter.value}</span>
          </div>
          
          <div className="counter-controls">
            <button 
              className="btn btn-primary" 
              onClick={() => dispatch(increment())}
              disabled={counter.isLoading}
            >
              Увеличить (+1)
            </button>
            
            <button 
              className="btn btn-danger" 
              onClick={() => dispatch(decrement())}
              disabled={counter.isLoading}
            >
              Уменьшить (-1)
            </button>
            
            <button 
              className="btn btn-success" 
              onClick={handleAsyncIncrement}
              disabled={counter.isLoading}
            >
              {counter.isLoading ? 'Загрузка...' : 'Асинхронное увеличение'}
            </button>
            
            <div className="custom-increment">
              <input
                type="number"
                value={customAmount}
                onChange={(e) => setCustomAmount(Number(e.target.value))}
                className="amount-input"
              />
              <button 
                className="btn btn-warning"
                onClick={() => dispatch(incrementByAmount(customAmount))}
              >
                Добавить {customAmount}
              </button>
            </div>
            
            <button 
              className="btn btn-secondary" 
              onClick={() => dispatch(reset())}
            >
              Сбросить
            </button>
          </div>
        </div>

        <div className="card">
          <h2>📊 История действий</h2>
          {counter.history.length === 0 ? (
            <p className="empty-history">История действий пуста</p>
          ) : (
            <div className="history-list">
              {counter.history.slice().reverse().map((action, index) => (
                <div key={index} className="history-item">
                  <span className={`action-type ${action.type.toLowerCase()}`}>
                    {action.type}
                  </span>
                  <span className="action-value">
                    Результат: {action.value}
                  </span>
                  <span className="action-time">
                    {new Date(action.timestamp).toLocaleTimeString()}
                  </span>
                </div>
              ))}
            </div>
          )}
          <p className="history-count">
            Всего действий: {counter.history.length}
          </p>
        </div>

        <div className="card">
          <h2>🛠 Redux Store State</h2>
          <div className="state-preview">
            <pre>
              {JSON.stringify(counter, null, 2)}
            </pre>
          </div>
          <p className="info">
            <small>Это состояние хранится в глобальном Redux store</small>
          </p>
        </div>
      </div>
    </div>
  );
}

export default CounterPage;