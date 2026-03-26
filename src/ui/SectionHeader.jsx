import React from 'react';
import styles from './sectionHeader.module.css';

export function SectionHeader({ title, subtitle, right }) {
  return (
    <div className={styles.wrap}>
      <div>
        <div className={styles.title}>{title}</div>
        {subtitle ? <div className={styles.subtitle}>{subtitle}</div> : null}
      </div>
      {right ? <div className={styles.right}>{right}</div> : null}
    </div>
  );
}

