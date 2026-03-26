import React, { useMemo } from 'react';
import { Bar, BarChart, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { StatCard } from '../../ui/StatCard';
import { useAdminState } from '../state/AdminProvider';
import { groupCheckInsByDay } from '../utils/metrics';
import { ChartCard } from '../widgets/ChartCard';
import styles from './analytics.module.css';

function fakeWeightTrend(days = 30) {
  const start = new Date();
  start.setDate(start.getDate() - (days - 1));
  let w = 82 + Math.random() * 6;
  return Array.from({ length: days }).map((_, i) => {
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    w += (Math.random() - 0.5) * 0.35;
    return {
      date: d.toISOString().slice(0, 10),
      label: d.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
      kg: Math.round(w * 10) / 10,
    };
  });
}

export function AnalyticsScreen() {
  const { members, checkIns } = useAdminState();
  const checkinsDaily = useMemo(() => groupCheckInsByDay(checkIns, 14), [checkIns]);
  const weightTrend = useMemo(() => fakeWeightTrend(30), []);

  const total = members.length;
  const active = members.filter((m) => m.status === 'Active' || m.status === 'Expiring').length;
  const expiring = members.filter((m) => m.status === 'Expiring').length;
  const suspended = members.filter((m) => m.status === 'Suspended').length;
  const retention = total ? Math.round((active / total) * 100) : 0;

  const expiringBar = useMemo(() => {
    const now = new Date();
    return Array.from({ length: 7 }).map((_, i) => {
      const d = new Date(now);
      d.setDate(now.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      const count = members.filter((m) => m.status !== 'Expired' && new Date(m.expiryDate).toISOString().slice(0, 10) === key).length;
      return { label: d.toLocaleDateString(undefined, { weekday: 'short' }), count };
    });
  }, [members]);

  return (
    <div className={styles.page}>
      <SectionHeader title="Analytics" subtitle="Progress + business signals (simulated) in the GymFit visual language." />

      <div className={styles.kpis}>
        <StatCard label="Retention proxy" value={`${retention}%`} delta="Active / total (heuristic)" tone="green" />
        <StatCard label="Suspended" value={suspended} delta="Accounts on hold" tone="primary" />
        <StatCard label="Expiring soon" value={expiring} delta="Renewal pipeline" tone="gold" />
        <StatCard label="Total members" value={total} delta="In-memory seed" tone="blue" />
      </div>

      <div className={styles.grid}>
        <ChartCard title="Weight trend" subtitle="Sample progress chart (30 days).">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={weightTrend} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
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
              <Line type="monotone" dataKey="kg" stroke="#00f5a0" strokeWidth={3} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Check-ins per day" subtitle="Traffic signal (14 days).">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={checkinsDaily} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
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
              <Bar dataKey="count" fill="#2ae9ff" radius={[10, 10, 4, 4]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <GlassCard className={styles.expiringCard}>
          <SectionHeader title="Expiring subs (next 7 days)" subtitle="Operational renewal workload by day." />
          <div className={styles.expiringBody}>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={expiringBar} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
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
                <Bar dataKey="count" fill="#ff7a18" radius={[10, 10, 4, 4]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

