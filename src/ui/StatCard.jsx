import React from 'react';
import { GlassCard } from './GlassCard';
import styles from './statCard.module.css';

export function StatCard({ label, value, delta, tone = 'primary', right }) {
  const glowClass =
    tone === 'gold' ? styles.gold : tone === 'blue' ? styles.blue : tone === 'green' ? styles.green : styles.primary;

  return (
    <GlassCard className={`${styles.card} ${glowClass}`}>
      <div className={styles.top}>
        <div className={styles.label}>{label}</div>
        {right ? <div className={styles.right}>{right}</div> : null}
      </div>
      <div className={styles.value}>{value}</div>
      {delta ? <div className={styles.delta}>{delta}</div> : null}
    </GlassCard>
  );
}

