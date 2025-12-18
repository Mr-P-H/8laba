import React from 'react';
import { Button as MuiButton } from '@mui/material';

const Button = ({ 
  children, 
  onClick, 
  variant = 'contained', 
  color = 'primary',
  disabled = false,
  type = 'button',
  className = '',
  ...props 
}) => {
  return (
    <MuiButton
      variant={variant}
      color={color}
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`custom-button ${className}`}
      data-testid="button"
      {...props}
    >
      {children}
    </MuiButton>
  );
};

export default Button;