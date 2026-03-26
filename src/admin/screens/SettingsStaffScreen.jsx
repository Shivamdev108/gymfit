import React from 'react';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import styles from './settings.module.css';

function roleTone(role) {
  if (role === 'Owner') return 'gold';
  if (role === 'Admin') return 'blue';
  if (role === 'Trainer') return 'success';
  return 'info';
}

export function SettingsStaffScreen() {
  const { auth, settings, staff } = useAdminState();
  const actions = useAdminActions();

  return (
    <div className={styles.page}>
      <SectionHeader title="Settings & Staff" subtitle="Admin profile, gym info, operating hours, notifications, staff roles." />

      <div className={styles.grid}>
        <GlassCard className={styles.card}>
          <SectionHeader
            title="Admin profile"
            subtitle="Operator identity (dummy)."
            right={<CustomBadge tone="info">{auth.user?.role || 'Admin'}</CustomBadge>}
          />
          <div className={styles.kv}>
            <div className={styles.k}>Name</div>
            <div className={styles.v}>{auth.user?.name || '—'}</div>
            <div className={styles.k}>Email</div>
            <div className={styles.v}>{auth.user?.email || '—'}</div>
          </div>
        </GlassCard>

        <GlassCard className={styles.card}>
          <SectionHeader title="Gym info" subtitle="Brand + location fields." />
          <div className={styles.form}>
            <Field label="Gym name">
              <input
                className={styles.input}
                value={settings.gymName}
                onChange={(e) => actions.updateSettings({ gymName: e.target.value })}
              />
            </Field>
            <Field label="Address">
              <input
                className={styles.input}
                value={settings.address}
                onChange={(e) => actions.updateSettings({ address: e.target.value })}
              />
            </Field>
            <div className={styles.hoursGrid}>
              <Field label="Mon–Fri hours">
                <input
                  className={styles.input}
                  value={settings.hours.monFri}
                  onChange={(e) => actions.updateSettings({ hours: { ...settings.hours, monFri: e.target.value } })}
                />
              </Field>
              <Field label="Sat hours">
                <input
                  className={styles.input}
                  value={settings.hours.sat}
                  onChange={(e) => actions.updateSettings({ hours: { ...settings.hours, sat: e.target.value } })}
                />
              </Field>
              <Field label="Sun hours">
                <input
                  className={styles.input}
                  value={settings.hours.sun}
                  onChange={(e) => actions.updateSettings({ hours: { ...settings.hours, sun: e.target.value } })}
                />
              </Field>
            </div>
          </div>
        </GlassCard>

        <GlassCard className={styles.card}>
          <SectionHeader title="Notifications" subtitle="Toggles (dummy) using app-style compact controls." />
          <div className={styles.toggles}>
            <ToggleRow
              label="Expiring subscriptions"
              description="Alert staff when subs are about to expire."
              value={settings.notifications.expiringSubs}
              onChange={(v) => actions.updateSettings({ notifications: { ...settings.notifications, expiringSubs: v } })}
            />
            <ToggleRow
              label="Payment failed"
              description="Notify front desk/admin on failed payment."
              value={settings.notifications.paymentFailed}
              onChange={(v) => actions.updateSettings({ notifications: { ...settings.notifications, paymentFailed: v } })}
            />
            <ToggleRow
              label="Marketing broadcasts"
              description="Allow promotional broadcasts to members."
              value={settings.notifications.marketingBroadcasts}
              onChange={(v) => actions.updateSettings({ notifications: { ...settings.notifications, marketingBroadcasts: v } })}
            />
          </div>
        </GlassCard>

        <GlassCard className={styles.card}>
          <SectionHeader title="Staff" subtitle="Roles: Owner / Admin / Trainer / Front Desk." right={<GradientButton variant="blue">Invite (dummy)</GradientButton>} />
          <div className={styles.staffList}>
            {staff.map((u) => (
              <div key={u.id} className={styles.staffRow}>
                <div>
                  <div className={styles.staffName}>{u.name}</div>
                  <div className={styles.staffSub}>{u.email}</div>
                </div>
                <div className={styles.staffRight}>
                  <CustomBadge tone={roleTone(u.role)}>{u.role}</CustomBadge>
                  <CustomBadge tone={u.status === 'Active' ? 'success' : 'warning'}>{u.status}</CustomBadge>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label className={styles.field}>
      <div className={styles.fieldLabel}>{label}</div>
      {children}
    </label>
  );
}

function ToggleRow({ label, description, value, onChange }) {
  return (
    <div className={styles.toggleRow}>
      <div className={styles.toggleMeta}>
        <div className={styles.toggleLabel}>{label}</div>
        <div className={styles.toggleDesc}>{description}</div>
      </div>
      <button
        className={`${styles.toggleBtn} ${value ? styles.toggleOn : styles.toggleOff}`}
        onClick={() => onChange(!value)}
        aria-pressed={value}
      >
        <span className={styles.toggleKnob} />
      </button>
    </div>
  );
}

