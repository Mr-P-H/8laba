import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button Component', () => {
  test('рендерит кнопку с текстом', () => {
    render(<Button>Нажми меня</Button>);
    const button = screen.getByTestId('button');
    expect(button).toBeInTheDocument();
    expect(button).toHaveTextContent('Нажми меня');
  });

  test('вызывает onClick при клике', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Кликни</Button>);
    
    const button = screen.getByTestId('button');
    fireEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('отображается как disabled', () => {
    render(<Button disabled={true}>Неактивная</Button>);
    const button = screen.getByTestId('button');
    expect(button).toBeDisabled();
  });

  test('имеет правильный тип', () => {
    render(<Button type="submit">Отправить</Button>);
    const button = screen.getByTestId('button');
    expect(button).toHaveAttribute('type', 'submit');
  });

  test('применяет CSS класс', () => {
    render(<Button className="my-class">Тест</Button>);
    const button = screen.getByTestId('button');
    expect(button).toHaveClass('my-class');
  });

  test('рендерит с разными вариантами', () => {
    const { rerender } = render(<Button variant="outlined">Outlined</Button>);
    expect(screen.getByTestId('button')).toHaveClass('MuiButton-outlined');

    rerender(<Button variant="contained">Contained</Button>);
    expect(screen.getByTestId('button')).toHaveClass('MuiButton-contained');
  });
});