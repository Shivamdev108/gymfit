import React from 'react';
import styles from './buttons.module.css';

export function GradientButton({
  children,
  className = '',
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  disabled,
}) {
  const gradientClass =
    variant === 'gold'
      ? styles.gold
      : variant === 'blue'
        ? styles.blue
        : variant === 'green'
          ? styles.green
          : styles.primary;

  const sizeClass = size === 'sm' ? styles.sm : size === 'lg' ? styles.lg : styles.md;

  return (
    <button
      type={type}
      className={`${styles.btn} ${gradientClass} ${sizeClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      <span className={styles.btnGlow} aria-hidden="true" />
      <span className={styles.btnContent}>{children}</span>
    </button>
  );
}

