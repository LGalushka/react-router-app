import type React from 'react';
import styles from './Button.module.css';

type Variant = 'primary' | 'danger' | 'success' | 'ghost';

interface ButtonProps {
  children: React.ReactNode;  // Текст или иконка внутри
  onClick?: () => void;      //  Функция, которая сработает при клике
  variant?: Variant;         //  Чтобы можно было делать зеленую, красную ...
  className?: string;       // Добавляем возможность принимать класс извне
}

const Button = ({ children, onClick, variant='primary', className }:ButtonProps) => {
  return (
    <button
    className={`${styles.btn} ${styles[variant]} ${className || ''}`}
    onClick={onClick}
    >
      {children}
    </button> 
    
  );
};

export default Button;