import React from 'react';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import styles from './chartCard.module.css';

export function ChartCard({ title, subtitle, right, children }) {
  return (
    <GlassCard className={styles.card}>
      <SectionHeader title={title} subtitle={subtitle} right={right} />
      <div className={styles.body}>{children}</div>
    </GlassCard>
  );
}

