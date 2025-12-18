import '@testing-library/jest-dom';

// Мок для MUI
jest.mock('@mui/material', () => ({
  ...jest.requireActual('@mui/material'),
  Button: ({ children, onClick, disabled, type, className, 'data-testid': testId, ...props }) => (
    <button
      onClick={onClick}
      disabled={disabled}
      type={type}
      className={`MuiButton ${className}`}
      data-testid={testId}
      {...props}
    >
      {children}
    </button>
  ),
}));