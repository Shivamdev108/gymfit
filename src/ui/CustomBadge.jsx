import React from 'react';
import styles from './badge.module.css';

export function CustomBadge({ tone = 'info', children, className = '' }) {
  const toneClass =
    tone === 'success'
      ? styles.success
      : tone === 'warning'
        ? styles.warning
        : tone === 'danger'
          ? styles.danger
          : styles.info;

  return <span className={`${styles.badge} ${toneClass} ${className}`}>{children}</span>;
}

