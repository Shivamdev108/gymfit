import React, { useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import { Modal } from '../widgets/Modal';
import { formatINR } from '../utils/format';
import styles from './plans.module.css';

export function PlansScreen() {
  const { plans } = useAdminState();
  const actions = useAdminActions();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const sorted = useMemo(() => [...plans].sort((a, b) => a.priceMonthly - b.priceMonthly), [plans]);

  function startCreate() {
    setEditing({ id: uuidv4(), name: '', priceMonthly: 49, perks: [''] });
    setOpen(true);
  }

  function startEdit(plan) {
    setEditing({ ...plan, perks: [...(plan.perks || [])] });
    setOpen(true);
  }

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Subscriptions / Plans"
        subtitle="Manage plan catalog, edit pricing/perks, and compare plans."
        right={<GradientButton onClick={startCreate}>Create plan</GradientButton>}
      />

      <div className={styles.catalogGrid}>
        {sorted.map((p) => (
          <GlassCard key={p.id} className={styles.planCard}>
            <div className={styles.planTop}>
              <div>
                <div className={styles.planName}>{p.name}</div>
                <div className={styles.planPrice}>{formatINR(p.priceMonthly)}/month</div>
              </div>
              <CustomBadge tone="info">{p.id === 'plan_elite' ? 'Top tier' : 'Standard'}</CustomBadge>
            </div>
            <div className={styles.perks}>
              {(p.perks || []).slice(0, 4).map((perk, idx) => (
                <div key={idx} className={styles.perkItem}>
                  <span className={styles.perkDot} />
                  <span>{perk}</span>
                </div>
              ))}
            </div>
            <div className={styles.cardActions}>
              <button className={styles.linkBtn} onClick={() => startEdit(p)}>
                Edit
              </button>
              <a className={styles.linkBtn} href="/admin/analytics">
                View impact →
              </a>
            </div>
          </GlassCard>
        ))}
      </div>

      <GlassCard>
        <SectionHeader title="Plan comparison" subtitle="Table-like layout in glass blocks." />
        <div className={styles.compare}>
          {sorted.map((p, idx) => (
            <div key={p.id} className={styles.compareCol}>
              <div className={styles.compareHeader}>
                <div className={styles.compareName}>{p.name}</div>
                <div className={styles.comparePrice}>{formatINR(p.priceMonthly)}/month</div>
                <div className={styles.compareChip}>
                  <CustomBadge tone={idx === sorted.length - 1 ? 'success' : 'info'}>{idx === sorted.length - 1 ? 'Best value' : 'Plan'}</CustomBadge>
                </div>
              </div>
              <div className={styles.compareBody}>
                {(p.perks || []).map((perk, j) => (
                  <div key={j} className={styles.compareRow}>
                    <span className={styles.perkDot} />
                    <span>{perk}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <Modal
        open={open}
        title={plans.some((p) => p.id === editing?.id) ? 'Edit plan' : 'Create plan'}
        onClose={() => setOpen(false)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setOpen(false)}>
              Cancel
            </button>
            <GradientButton
              onClick={() => {
                if (!editing) return;
                const cleaned = {
                  ...editing,
                  name: (editing.name || '').trim() || 'New Plan',
                  priceMonthly: Number(editing.priceMonthly) || 0,
                  perks: (editing.perks || []).map((x) => x.trim()).filter(Boolean),
                };
                actions.upsertPlan(cleaned);
                setOpen(false);
              }}
            >
              Save
            </GradientButton>
          </>
        }
      >
        {editing ? (
          <div className={styles.form}>
            <Field label="Plan name">
              <input className={styles.input} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </Field>
            <Field label="Monthly price (INR)">
              <input
                className={styles.input}
                type="number"
                value={editing.priceMonthly}
                onChange={(e) => setEditing({ ...editing, priceMonthly: e.target.value })}
              />
            </Field>
            <Field label="Perks">
              <div className={styles.perksEditor}>
                {(editing.perks || []).map((perk, i) => (
                  <div key={i} className={styles.perkEditRow}>
                    <input
                      className={styles.input}
                      value={perk}
                      onChange={(e) => {
                        const next = [...editing.perks];
                        next[i] = e.target.value;
                        setEditing({ ...editing, perks: next });
                      }}
                      placeholder="e.g., Priority support"
                    />
                    <button
                      className={styles.iconBtn}
                      onClick={() => {
                        const next = editing.perks.filter((_, idx) => idx !== i);
                        setEditing({ ...editing, perks: next.length ? next : [''] });
                      }}
                      aria-label="Remove perk"
                    >
                      ✕
                    </button>
                  </div>
                ))}
                <button className={styles.addBtn} onClick={() => setEditing({ ...editing, perks: [...editing.perks, ''] })}>
                  + Add perk
                </button>
              </div>
            </Field>
          </div>
        ) : null}
      </Modal>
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

