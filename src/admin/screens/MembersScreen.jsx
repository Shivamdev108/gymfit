import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { SectionHeader } from '../../ui/SectionHeader';
import { GlassCard } from '../../ui/GlassCard';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import { MemberFiltersBar } from '../widgets/MemberFiltersBar';
import { MemberRow } from '../widgets/MemberRow';
import { Modal } from '../widgets/Modal';
import { formatINR } from '../utils/format';
import styles from './members.module.css';

export function MembersScreen() {
  const nav = useNavigate();
  const actions = useAdminActions();
  const { members, plans } = useAdminState();
  const planOptions = useMemo(() => plans.map((p) => p.name), [plans]);
  const [query, setQuery] = useState('');
  const [status, setStatus] = useState('All');
  const [plan, setPlan] = useState('All');
  const [createOpen, setCreateOpen] = useState(false);
  const [draft, setDraft] = useState(() => ({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    status: 'Active',
    planId: plans[0]?.id || 'plan_basic',
  }));

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return members
      .filter((m) => {
        if (status !== 'All' && m.status !== status) return false;
        if (plan !== 'All' && m.planName !== plan) return false;
        if (!q) return true;
        const hay = `${m.firstName} ${m.lastName} ${m.email} ${m.phone}`.toLowerCase();
        return hay.includes(q);
      })
      .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate));
  }, [members, query, status, plan]);

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Members"
        subtitle="Search, filter, and open member profiles for subscription actions."
        right={
          <div className={styles.headerActions}>
            <GradientButton
              variant="blue"
              onClick={() => {
                setDraft((d) => ({
                  ...d,
                  planId: plans[0]?.id || d.planId,
                }));
                setCreateOpen(true);
              }}
            >
              Create member
            </GradientButton>
            <GradientButton onClick={() => nav('/admin/members/' + filtered[0]?.id)} disabled={filtered.length === 0}>
              Open first result
            </GradientButton>
          </div>
        }
      />

      <GlassCard>
        <MemberFiltersBar
          query={query}
          onQueryChange={setQuery}
          status={status}
          onStatusChange={setStatus}
          plan={plan}
          onPlanChange={setPlan}
          planOptions={planOptions}
        />
      </GlassCard>

      <div className={styles.list}>
        {filtered.map((m) => (
          <MemberRow key={m.id} member={m} onOpen={() => nav(`/admin/members/${m.id}`)} />
        ))}
      </div>

      <Modal
        open={createOpen}
        title="Create new member"
        onClose={() => setCreateOpen(false)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setCreateOpen(false)}>
              Cancel
            </button>
            <GradientButton
              onClick={() => {
                const planObj = plans.find((p) => p.id === draft.planId) || plans[0];
                const firstName = draft.firstName.trim() || 'New';
                const lastName = draft.lastName.trim() || 'Member';
                const id = uuidv4();
                actions.addMember({
                  id,
                  firstName,
                  lastName,
                  email: (draft.email.trim() || `${firstName}.${lastName}`.toLowerCase().replace(/\s+/g, '.') + '@gymfit.in'),
                  phone: draft.phone.trim() || '+91 90000 00000',
                  status: draft.status,
                  planId: planObj?.id || 'plan_basic',
                  planName: planObj?.name || 'Basic',
                  expiryDate: new Date(Date.now() + 45 * 86400000).toISOString(),
                  joinedAt: new Date().toISOString(),
                  avatarUrl: `https://api.dicebear.com/9.x/identicon/svg?seed=${encodeURIComponent(firstName + '-' + lastName + '-' + id)}`,
                  notes: 'Created from Admin Panel.',
                  tags: [],
                });
                setCreateOpen(false);
                nav(`/admin/members/${id}`);
              }}
            >
              Create
            </GradientButton>
          </>
        }
      >
        <div className={styles.createHint}>
          <CustomBadge tone="info">In-memory</CustomBadge>
          <span>Creates a new member in the local admin state (no backend).</span>
        </div>
        <div className={styles.form}>
          <Field label="First name">
            <input className={styles.input} value={draft.firstName} onChange={(e) => setDraft({ ...draft, firstName: e.target.value })} />
          </Field>
          <Field label="Last name">
            <input className={styles.input} value={draft.lastName} onChange={(e) => setDraft({ ...draft, lastName: e.target.value })} />
          </Field>
          <Field label="Email">
            <input className={styles.input} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} />
          </Field>
          <Field label="Phone">
            <input className={styles.input} value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} />
          </Field>
          <div className={styles.inline2}>
            <Field label="Status">
              <select className={styles.input} value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value })}>
                {['Active', 'Expiring', 'Suspended', 'Expired'].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Plan">
              <select className={styles.input} value={draft.planId} onChange={(e) => setDraft({ ...draft, planId: e.target.value })}>
                {plans.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name} — {formatINR(p.priceMonthly)}/month
                  </option>
                ))}
              </select>
            </Field>
          </div>
        </div>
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

