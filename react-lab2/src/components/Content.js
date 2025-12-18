import React from 'react';
import { useParams, useLocation } from 'react-router-dom';
import './Content.css';

function Content() {
  const location = useLocation();
  const { labId } = useParams();
  
  // Определяем, какую лабораторную показывать
  const getCurrentLab = () => {
    const path = location.pathname;
    
    if (path.includes('counter')) return 2;
    if (path.includes('about')) return 3;
    if (path.includes('profile')) return 4;
    if (path.includes('settings')) return 5;
    if (path.includes('labs')) return parseInt(labId) || 1;
    
    return 1; // По умолчанию
  };
  
  const currentLab = getCurrentLab();
  
  const labs = {
    1: { title: 'Главная', desc: 'useState и useEffect демо' },
    2: { title: 'Redux Счетчик', desc: 'Управление состоянием через Redux' },
    3: { title: 'О проекте', desc: 'Информация о лабораторных работах' },
    4: { title: 'Профиль', desc: 'Страница пользователя' },
    5: { title: 'Настройки', desc: 'Настройки приложения' },
  };
  
  const lab = labs[currentLab] || labs[1];
  
  return (
    <div className="content">
      <div className="route-info">
        <h2>📍 Текущий маршрут: {lab.title}</h2>
        <p>{lab.desc}</p>
        <div className="route-path">
          <code>{location.pathname}</code>
        </div>
      </div>
      
      <div className="router-demo">
        <h3>🔄 React Router в действии</h3>
        <div className="route-params">
          <p>Параметры URL: {labId ? `labId=${labId}` : 'нет параметров'}</p>
          <p>Полный путь: {location.pathname}</p>
          <p>Хэш: {location.hash || 'нет'}</p>
          <p>Поиск: {location.search || 'нет'}</p>
        </div>
      </div>
    </div>
  );
}

export default Content;