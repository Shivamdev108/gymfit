import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { CustomBadge } from '../../ui/CustomBadge';
import { GradientButton } from '../../ui/GradientButton';
import { AnimatedProgressBar } from '../../ui/AnimatedProgressBar';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import { Modal } from '../widgets/Modal';
import { formatINR } from '../utils/format';
import styles from './memberDetail.module.css';

function statusTone(status) {
  if (status === 'Active') return 'success';
  if (status === 'Expiring') return 'warning';
  if (status === 'Suspended') return 'danger';
  if (status === 'Expired') return 'danger';
  return 'info';
}

export function MemberDetailScreen() {
  const { memberId } = useParams();
  const nav = useNavigate();
  const { members, plans, checkIns } = useAdminState();
  const actions = useAdminActions();
  const member = members.find((m) => m.id === memberId);

  const memberCheckins = useMemo(
    () => checkIns.filter((c) => c.memberId === memberId).slice(0, 12),
    [checkIns, memberId]
  );

  const [modal, setModal] = useState(null); // 'renew' | 'freeze' | 'upgrade' | 'disable'
  const [newPlanId, setNewPlanId] = useState(plans[0]?.id || '');

  if (!member) return <Navigate to="/admin/members" replace />;

  const expiry = new Date(member.expiryDate);
  const daysLeft = Math.ceil((expiry.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  const progress = Math.max(0, Math.min(100, ((30 - daysLeft) / 30) * 100));

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Member Detail"
        subtitle="Profile, subscription health, attendance log, and actions."
        right={
          <button className={styles.linkBtn} onClick={() => nav('/admin/members')}>
            ← Back to Members
          </button>
        }
      />

      <div className={styles.grid}>
        <GlassCard className={styles.profileCard}>
          <div className={styles.profile}>
            <div className={styles.avatarWrap}>
              <img className={styles.avatar} src={member.avatarUrl} alt={`${member.firstName} ${member.lastName}`} />
            </div>
            <div className={styles.profileMeta}>
              <div className={styles.name}>
                {member.firstName} {member.lastName}
              </div>
              <div className={styles.contact}>
                <span>{member.email}</span>
                <span className={styles.dot}>•</span>
                <span>{member.phone}</span>
              </div>
              <div className={styles.badges}>
                <CustomBadge tone="info">{member.planName}</CustomBadge>
                <CustomBadge tone={statusTone(member.status)}>{member.status}</CustomBadge>
                {member.tags?.map((t) => (
                  <CustomBadge key={t} tone="blue">
                    {t}
                  </CustomBadge>
                ))}
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className={styles.subCard}>
          <SectionHeader
            title="Subscription status"
            subtitle="Expiry, renewal risk, and operator actions."
            right={<CustomBadge tone={statusTone(member.status)}>{member.status}</CustomBadge>}
          />

          <div className={styles.subMeta}>
            <div className={styles.subItem}>
              <div className={styles.k}>Plan</div>
              <div className={styles.v}>{member.planName}</div>
            </div>
            <div className={styles.subItem}>
              <div className={styles.k}>Expiry</div>
              <div className={styles.v}>{expiry.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</div>
            </div>
            <div className={styles.subItem}>
              <div className={styles.k}>Days left</div>
              <div className={styles.v}>{daysLeft}</div>
            </div>
          </div>

          <AnimatedProgressBar
            value={progress}
            max={100}
            tone={member.status === 'Expiring' ? 'gold' : member.status === 'Expired' ? 'primary' : 'green'}
            label="Renewal risk (heuristic)"
          />

          <div className={styles.actionRow}>
            <GradientButton onClick={() => setModal('renew')}>Renew</GradientButton>
            <GradientButton variant="gold" onClick={() => setModal('freeze')}>
              Freeze
            </GradientButton>
            <GradientButton variant="blue" onClick={() => setModal('upgrade')}>
              Upgrade
            </GradientButton>
            <GradientButton variant="green" onClick={() => setModal('disable')}>
              Disable
            </GradientButton>
          </div>
        </GlassCard>

        <GlassCard className={styles.logCard}>
          <SectionHeader title="Attendance / check-in log" subtitle="Recent station events (QR/manual)." />
          <div className={styles.logList}>
            {memberCheckins.length === 0 ? (
              <div className={styles.empty}>No check-ins recorded yet.</div>
            ) : (
              memberCheckins.map((c) => {
                const dt = new Date(c.occurredAt);
                return (
                  <div key={c.id} className={styles.logRow}>
                    <div className={styles.logPrimary}>
                      <div className={styles.logTitle}>{dt.toLocaleString()}</div>
                      <div className={styles.logSub}>Method: {c.method}</div>
                    </div>
                    <CustomBadge tone={c.method === 'QR' ? 'info' : 'warning'}>{c.method}</CustomBadge>
                  </div>
                );
              })
            )}
          </div>
        </GlassCard>
      </div>

      <Modal
        open={modal === 'renew'}
        title="Renew membership"
        onClose={() => setModal(null)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setModal(null)}>
              Cancel
            </button>
            <GradientButton
              onClick={() => {
                actions.updateMember(member.id, { status: 'Active', expiryDate: new Date(Date.now() + 45 * 86400000).toISOString() });
                setModal(null);
              }}
            >
              Apply renewal (+45 days)
            </GradientButton>
          </>
        }
      >
        <div className={styles.modalText}>This simulates a renewal action by extending expiry and setting status to Active.</div>
      </Modal>

      <Modal
        open={modal === 'freeze'}
        title="Freeze account"
        onClose={() => setModal(null)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setModal(null)}>
              Cancel
            </button>
            <GradientButton
              variant="gold"
              onClick={() => {
                actions.updateMember(member.id, { status: 'Suspended' });
                setModal(null);
              }}
            >
              Freeze (Suspended)
            </GradientButton>
          </>
        }
      >
        <div className={styles.modalText}>Use this for payment holds or administrative suspensions.</div>
      </Modal>

      <Modal
        open={modal === 'upgrade'}
        title="Upgrade plan"
        onClose={() => setModal(null)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setModal(null)}>
              Cancel
            </button>
            <GradientButton
              variant="blue"
              onClick={() => {
                const p = plans.find((x) => x.id === newPlanId);
                if (p) actions.updateMember(member.id, { planId: p.id, planName: p.name, status: 'Active' });
                setModal(null);
              }}
            >
              Apply upgrade
            </GradientButton>
          </>
        }
      >
        <div className={styles.modalText}>Select a new plan.</div>
        <label className={styles.field}>
          <div className={styles.fieldLabel}>Plan</div>
          <select className={styles.select} value={newPlanId} onChange={(e) => setNewPlanId(e.target.value)}>
            {plans.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name} — {formatINR(p.priceMonthly)}/month
              </option>
            ))}
          </select>
        </label>
      </Modal>

      <Modal
        open={modal === 'disable'}
        title="Disable member"
        onClose={() => setModal(null)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setModal(null)}>
              Cancel
            </button>
            <GradientButton
              variant="green"
              onClick={() => {
                actions.updateMember(member.id, { status: 'Expired' });
                setModal(null);
              }}
            >
              Disable (Expired)
            </GradientButton>
          </>
        }
      >
        <div className={styles.modalText}>This simulates disabling by setting status to Expired.</div>
      </Modal>
    </div>
  );
}

