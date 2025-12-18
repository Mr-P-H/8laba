import React from 'react';
import './Navigation.css';

function Navigation() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h1>React Лаба №2</h1>
      </div>
      <div className="nav-links">
        <a href="#home">Главная</a>
        <a href="#about">О нас</a>
        <a href="#contact">Контакты</a>
        <a href="#help">Помощь</a>
      </div>
    </nav>
  );
}

export default Navigation;