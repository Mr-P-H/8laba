import React from 'react';
import './Button.css';

function Button({ children, color = 'blue', onClick }) {
  return (
    <button 
      className={`btn ${color}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;