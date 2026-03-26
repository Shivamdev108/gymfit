import React, { useMemo, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import styles from './checkins.module.css';

export function CheckInsScreen() {
  const { members, checkIns, settings } = useAdminState();
  const actions = useAdminActions();
  const [memberId, setMemberId] = useState('');

  const stationPayload = useMemo(() => {
    return JSON.stringify({
      type: 'GYMFIT_CHECKIN',
      gym: settings.gymName,
      stationId: 'front-desk-01',
      issuedAt: new Date().toISOString(),
    });
  }, [settings.gymName]);

  const recent = useMemo(() => checkIns.slice(0, 12), [checkIns]);

  const matchedMember = useMemo(() => members.find((m) => m.id === memberId.trim()), [members, memberId]);

  function addManualCheckIn() {
    const id = memberId.trim();
    if (!id) return;
    const m = members.find((x) => x.id === id);
    actions.addCheckIn({
      id: uuidv4(),
      memberId: id,
      memberName: m ? `${m.firstName} ${m.lastName}` : 'Unknown member',
      occurredAt: new Date().toISOString(),
      method: 'Manual',
    });
    setMemberId('');
  }

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Check-ins (QR)"
        subtitle="Admin check-in station QR + recent events + manual check-in simulation."
        right={<CustomBadge tone="info">Station: Front Desk</CustomBadge>}
      />

      <div className={styles.grid}>
        <GlassCard className={styles.qrCard}>
          <SectionHeader title="Check-in station QR" subtitle="Members scan this at the entry station." />
          <div className={styles.qrWrap}>
            <div className={styles.qrFrame} aria-label="QR code">
              <QRCodeCanvas value={stationPayload} size={210} bgColor="#0a0d18" fgColor="#e9f7ff" includeMargin />
            </div>
            <div className={styles.qrMeta}>
              <div className={styles.qrTitle}>{settings.gymName}</div>
              <div className={styles.qrSub}>Payload rotates each reload (demo).</div>
              <div className={styles.qrHint}>
                <CustomBadge tone="warning">No camera</CustomBadge>
                <span>Manual check-in sim below.</span>
              </div>
            </div>
          </div>
        </GlassCard>

        <GlassCard className={styles.manualCard}>
          <SectionHeader title="Manual check-in" subtitle="Simulate a scan by entering a member ID." />
          <div className={styles.manualForm}>
            <label className={styles.field}>
              <div className={styles.fieldLabel}>Member ID</div>
              <input className={styles.input} value={memberId} onChange={(e) => setMemberId(e.target.value)} placeholder="Paste member UUID…" />
            </label>
            <div className={styles.preview}>
              {memberId.trim() ? (
                matchedMember ? (
                  <div className={styles.previewOk}>
                    <CustomBadge tone="success">Found</CustomBadge>
                    <span className={styles.previewText}>
                      {matchedMember.firstName} {matchedMember.lastName} — {matchedMember.planName}
                    </span>
                  </div>
                ) : (
                  <div className={styles.previewOk}>
                    <CustomBadge tone="danger">Unknown</CustomBadge>
                    <span className={styles.previewText}>No member matches this ID (will log as Unknown).</span>
                  </div>
                )
              ) : (
                <div className={styles.previewEmpty}>Tip: open a member detail page and copy the ID from the URL.</div>
              )}
            </div>
            <div className={styles.actions}>
              <GradientButton variant="blue" onClick={addManualCheckIn} disabled={!memberId.trim()}>
                Add check-in
              </GradientButton>
            </div>
          </div>
        </GlassCard>

        <GlassCard className={styles.recentCard}>
          <SectionHeader title="Recent check-ins" subtitle="Most recent station events." />
          <div className={styles.list}>
            {recent.map((c) => {
              const dt = new Date(c.occurredAt);
              return (
                <div key={c.id} className={styles.row}>
                  <div>
                    <div className={styles.rowTitle}>{c.memberName}</div>
                    <div className={styles.rowSub}>{dt.toLocaleString()}</div>
                  </div>
                  <CustomBadge tone={c.method === 'QR' ? 'info' : 'warning'}>{c.method}</CustomBadge>
                </div>
              );
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

