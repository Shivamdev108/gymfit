import React from 'react';
import styles from './glass.module.css';

export function GlassCard({ className = '', children, onClick, role, tabIndex }) {
  const clickable = typeof onClick === 'function';
  return (
    <div
      className={`${styles.glassCard} ${clickable ? styles.clickable : ''} ${className}`}
      onClick={onClick}
      role={role ?? (clickable ? 'button' : undefined)}
      tabIndex={tabIndex ?? (clickable ? 0 : undefined)}
    >
      <div className={styles.glassNoise} />
      <div className={styles.glassInner}>{children}</div>
    </div>
  );
}

