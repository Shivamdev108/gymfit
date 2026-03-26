import React from 'react';
import { GlassCard } from '../../ui/GlassCard';
import { CustomBadge } from '../../ui/CustomBadge';
import styles from './memberRow.module.css';

function statusTone(status) {
  if (status === 'Active') return 'success';
  if (status === 'Expiring') return 'warning';
  if (status === 'Suspended') return 'danger';
  if (status === 'Expired') return 'danger';
  return 'info';
}

export function MemberRow({ member, onOpen }) {
  const expiry = new Date(member.expiryDate);
  const expiryLabel = expiry.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' });
  return (
    <GlassCard className={styles.row} onClick={onOpen}>
      <div className={styles.left}>
        <div className={styles.avatarWrap}>
          <img className={styles.avatar} src={member.avatarUrl} alt={`${member.firstName} ${member.lastName}`} />
        </div>
        <div className={styles.meta}>
          <div className={styles.name}>
            {member.firstName} {member.lastName}
          </div>
          <div className={styles.sub}>{member.email}</div>
        </div>
      </div>
      <div className={styles.badges}>
        <CustomBadge tone="info">{member.planName}</CustomBadge>
        <CustomBadge tone={statusTone(member.status)}>{member.status}</CustomBadge>
      </div>
      <div className={styles.right}>
        <div className={styles.expLabel}>Expiry</div>
        <div className={styles.expValue}>{expiryLabel}</div>
      </div>
    </GlassCard>
  );
}

