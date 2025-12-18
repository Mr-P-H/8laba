import React from 'react';
import './Container.css';

function Container({ children, title }) {
  return (
    <div className="my-container">
      {title && <h2>{title}</h2>}
      <div className="container-content">
        {children}
      </div>
    </div>
  );
}

export default Container;