import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-section">
          <h3>О проекте</h3>
          <p>Объединенная лабораторная работа №2 и №3</p>
          <p>React компоненты и структура приложения</p>
        </div>
        <div className="footer-section">
          <h3>Контакты</h3>
          <p>Преподаватель: [Имя преподавателя]</p>
          <p>Дедлайн: [Дата сдачи]</p>
        </div>
        <div className="footer-section">
          <h3>Технологии</h3>
          <p>React, CSS, JavaScript</p>
          <p>Компонентный подход</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2024 Лабораторные работы по Web-приложениям</p>
      </div>
    </footer>
  );
}

export default Footer;