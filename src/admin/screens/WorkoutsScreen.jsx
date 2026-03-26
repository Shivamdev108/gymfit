import React from 'react';
import { useNavigate } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import styles from './workouts.module.css';

export function WorkoutsScreen() {
  const nav = useNavigate();
  const { programs } = useAdminState();
  const actions = useAdminActions();

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Workouts & Programs"
        subtitle="Manage weekly templates and edit exercises (CRUD-like)."
        right={
          <GradientButton
            onClick={() => {
              const id = uuidv4();
              actions.upsertProgram({
                id,
                name: 'New Program',
                weeks: 4,
                assignedTo: 'Unassigned',
                exercises: [],
              });
              nav(`/admin/workouts/${id}`);
            }}
          >
            Create program
          </GradientButton>
        }
      />

      <div className={styles.list}>
        {programs.map((p) => (
          <GlassCard key={p.id} className={styles.row} onClick={() => nav(`/admin/workouts/${p.id}`)}>
            <div className={styles.rowMain}>
              <div className={styles.title}>{p.name}</div>
              <div className={styles.sub}>
                {p.weeks} weeks • {p.exercises.length} exercises
              </div>
            </div>
            <div className={styles.right}>
              <CustomBadge tone="info">{p.assignedTo}</CustomBadge>
            </div>
          </GlassCard>
        ))}
      </div>
    </div>
  );
}

