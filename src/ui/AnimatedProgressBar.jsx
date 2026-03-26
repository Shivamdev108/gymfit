import React, { useEffect, useMemo, useState } from 'react';
import styles from './progress.module.css';

export function AnimatedProgressBar({ value, max = 100, tone = 'primary', label }) {
  const pct = useMemo(() => {
    const v = Number.isFinite(value) ? value : 0;
    const m = Number.isFinite(max) && max > 0 ? max : 100;
    return Math.max(0, Math.min(100, (v / m) * 100));
  }, [value, max]);

  const [animatedPct, setAnimatedPct] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setAnimatedPct(pct));
    return () => cancelAnimationFrame(id);
  }, [pct]);

  const fillClass =
    tone === 'gold' ? styles.gold : tone === 'blue' ? styles.blue : tone === 'green' ? styles.green : styles.primary;

  return (
    <div className={styles.wrap}>
      {label ? <div className={styles.labelRow}>{label}</div> : null}
      <div className={styles.track} aria-valuemin={0} aria-valuemax={max} aria-valuenow={value} role="progressbar">
        <div className={`${styles.fill} ${fillClass}`} style={{ width: `${animatedPct}%` }} />
      </div>
    </div>
  );
}

