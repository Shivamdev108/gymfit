import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { GlassCard } from '../../ui/GlassCard';
import { GradientButton } from '../../ui/GradientButton';
import { SectionHeader } from '../../ui/SectionHeader';
import { useAdminActions } from '../state/AdminProvider';
import styles from './auth.module.css';

export function AdminLoginScreen() {
  const [email, setEmail] = useState('admin@gymfit.pro');
  const [pin, setPin] = useState('1234');
  const actions = useAdminActions();
  const nav = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/admin';

  return (
    <div className={styles.wrap}>
      <div className={styles.inner}>
        <SectionHeader
          title="Admin Login"
          subtitle="Dummy auth for the staff/operator panel. (PIN is not validated in this demo.)"
        />
        <GlassCard>
          <div className={styles.form}>
            <label className={styles.label}>
              <div className={styles.labelText}>Email</div>
              <input className={styles.input} value={email} onChange={(e) => setEmail(e.target.value)} />
            </label>
            <label className={styles.label}>
              <div className={styles.labelText}>PIN</div>
              <input className={styles.input} value={pin} onChange={(e) => setPin(e.target.value)} />
            </label>
            <div className={styles.actions}>
              <a href="/">
                <button className={styles.linkBtn}>Back to app</button>
              </a>
              <GradientButton
                onClick={() => {
                  actions.login({ name: 'Gym Operator', email, role: 'Admin' });
                  nav(from, { replace: true });
                }}
              >
                Enter Admin
              </GradientButton>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

