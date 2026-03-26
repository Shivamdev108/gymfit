import React, { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis, Cell } from 'recharts';
import { SectionHeader } from '../../ui/SectionHeader';
import { StatCard } from '../../ui/StatCard';
import { GlassCard } from '../../ui/GlassCard';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminState } from '../state/AdminProvider';
import { groupCheckInsByDay, planDistribution } from '../utils/metrics';
import { ChartCard } from '../widgets/ChartCard';
import styles from './dashboard.module.css';

export function AdminDashboardScreen() {
  const nav = useNavigate();
  const { kpis, checkIns, members } = useAdminState();

  const trend = useMemo(() => groupCheckInsByDay(checkIns, 14), [checkIns]);
  const dist = useMemo(() => planDistribution(members), [members]);

  const pieColors = ['#ff7a18', '#2ae9ff', '#00f5a0', '#ffd36e', '#ff2f5e'];

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Admin Dashboard"
        subtitle="Ops overview: members, check-ins, revenue signals and plan mix."
        right={<CustomBadge tone="info">GymFit Pro</CustomBadge>}
      />

      <div className={styles.kpiGrid}>
        <StatCard label="Active Members" value={kpis.activeMembers} delta="Healthy base (Active + Expiring)" tone="green" />
        <StatCard label="Today Check-ins" value={kpis.todayCheckIns} delta="Realtime traffic pulse" tone="blue" />
        <StatCard label="Revenue MTD" value={kpis.revenueMtd} delta="Derived from active plan mix" tone="gold" />
        <StatCard label="Expiring Subs" value={kpis.expiringSubs} delta="Next 12 days window" tone="primary" />
      </div>

      <GlassCard className={styles.quickActions}>
        <SectionHeader title="Quick actions" subtitle="Common staff flows with one tap." />
        <div className={styles.actionsRow}>
          <GradientButton onClick={() => nav('/admin/members')}>Create Member</GradientButton>
          <GradientButton variant="blue" onClick={() => nav('/admin/checkins')}>
            Scan QR
          </GradientButton>
          <GradientButton variant="gold" onClick={() => nav('/admin/plans')}>
            Add Plan
          </GradientButton>
          <GradientButton variant="green" onClick={() => nav('/admin/settings')}>
            Send Notice
          </GradientButton>
        </div>
      </GlassCard>

      <div className={styles.chartsGrid}>
        <ChartCard title="Check-ins trend" subtitle="Last 14 days (simulated).">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
              <XAxis dataKey="label" tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: 'rgba(255,255,255,0.6)', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{
                  background: 'rgba(10,12,22,0.88)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 14,
                  color: 'rgba(255,255,255,0.9)',
                }}
              />
              <Line type="monotone" dataKey="count" stroke="#2ae9ff" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Plan distribution" subtitle="Members by plan (simulated).">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Tooltip
                contentStyle={{
                  background: 'rgba(10,12,22,0.88)',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 14,
                  color: 'rgba(255,255,255,0.9)',
                }}
              />
              <Pie data={dist} dataKey="value" nameKey="name" innerRadius={52} outerRadius={92} paddingAngle={3}>
                {dist.map((_, idx) => (
                  <Cell key={idx} fill={pieColors[idx % pieColors.length]} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className={styles.pieLegend}>
            {dist.map((d, idx) => (
              <div key={d.name} className={styles.legendItem}>
                <span className={styles.legendSwatch} style={{ background: pieColors[idx % pieColors.length] }} />
                <span className={styles.legendName}>{d.name}</span>
                <span className={styles.legendValue}>{d.value}</span>
              </div>
            ))}
          </div>
        </ChartCard>
      </div>
    </div>
  );
}

