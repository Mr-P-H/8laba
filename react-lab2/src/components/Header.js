import React from 'react';
import './Header.css';

function Header({ children }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="logo">
          <h1>📚 Web-приложения</h1>
          <p>Лабораторные работы 2-5</p>
        </div>
        
        <div className="header-right">
          {children}
          
          <div className="user-info">
            <span className="user-name">Лаба 5: Формы</span>
            <span className="user-group">React Hook Form + Redux</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;