import React, { useMemo, useState } from 'react';
import { Navigate, useNavigate, useParams } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import styles from './programDetail.module.css';

const muscleGroups = ['Chest', 'Back', 'Legs', 'Shoulders', 'Arms', 'Core', 'Full Body'];
const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

export function ProgramDetailScreen() {
  const { programId } = useParams();
  const nav = useNavigate();
  const { programs } = useAdminState();
  const actions = useAdminActions();

  const program = useMemo(() => programs.find((p) => p.id === programId), [programs, programId]);
  const [draft, setDraft] = useState(() => (program ? structuredClone(program) : null));

  React.useEffect(() => {
    setDraft(program ? structuredClone(program) : null);
  }, [program]);

  if (!program) return <Navigate to="/admin/workouts" replace />;
  if (!draft) return null;

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Program Detail"
        subtitle="Edit template fields and exercises."
        right={
          <button className={styles.linkBtn} onClick={() => nav('/admin/workouts')}>
            ← Back
          </button>
        }
      />

      <div className={styles.grid}>
        <GlassCard className={styles.metaCard}>
          <SectionHeader
            title={draft.name}
            subtitle={`${draft.weeks} weeks • ${draft.exercises.length} exercises`}
            right={<CustomBadge tone="info">{draft.assignedTo}</CustomBadge>}
          />

          <div className={styles.form}>
            <Field label="Program name">
              <input className={styles.input} value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} />
            </Field>
            <Field label="Weeks">
              <input
                className={styles.input}
                type="number"
                value={draft.weeks}
                onChange={(e) => setDraft({ ...draft, weeks: Number(e.target.value) })}
              />
            </Field>
            <Field label="Assigned to">
              <input className={styles.input} value={draft.assignedTo} onChange={(e) => setDraft({ ...draft, assignedTo: e.target.value })} />
            </Field>
          </div>

          <div className={styles.metaActions}>
            <GradientButton
              onClick={() => {
                actions.upsertProgram(draft);
              }}
            >
              Save changes
            </GradientButton>
            <GradientButton
              variant="blue"
              onClick={() => {
                const next = {
                  ...draft,
                  exercises: [
                    ...draft.exercises,
                    {
                      id: uuidv4(),
                      name: 'New exercise',
                      muscleGroup: 'Full Body',
                      sets: 3,
                      reps: 10,
                      weight: 20,
                      difficulty: 'Beginner',
                    },
                  ],
                };
                setDraft(next);
              }}
            >
              + Add exercise
            </GradientButton>
          </div>
        </GlassCard>

        <GlassCard className={styles.exCard}>
          <SectionHeader title="Exercises" subtitle="Fields: name, muscle group, sets, reps, weight, difficulty." />
          <div className={styles.exList}>
            {draft.exercises.length === 0 ? (
              <div className={styles.empty}>No exercises yet. Add one to start building the template.</div>
            ) : (
              draft.exercises.map((ex) => (
                <div key={ex.id} className={styles.exRow}>
                  <div className={styles.exGrid}>
                    <input
                      className={styles.input}
                      value={ex.name}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { name: e.target.value }) })}
                      placeholder="Exercise name"
                    />
                    <select
                      className={styles.input}
                      value={ex.muscleGroup}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { muscleGroup: e.target.value }) })}
                    >
                      {muscleGroups.map((g) => (
                        <option key={g} value={g}>
                          {g}
                        </option>
                      ))}
                    </select>
                    <input
                      className={styles.input}
                      type="number"
                      value={ex.sets}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { sets: Number(e.target.value) }) })}
                      placeholder="Sets"
                    />
                    <input
                      className={styles.input}
                      type="number"
                      value={ex.reps}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { reps: Number(e.target.value) }) })}
                      placeholder="Reps"
                    />
                    <input
                      className={styles.input}
                      type="number"
                      value={ex.weight}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { weight: Number(e.target.value) }) })}
                      placeholder="Weight"
                    />
                    <select
                      className={styles.input}
                      value={ex.difficulty}
                      onChange={(e) => setDraft({ ...draft, exercises: patchExercise(draft.exercises, ex.id, { difficulty: e.target.value }) })}
                    >
                      {difficulties.map((d) => (
                        <option key={d} value={d}>
                          {d}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    className={styles.deleteBtn}
                    onClick={() => setDraft({ ...draft, exercises: draft.exercises.filter((x) => x.id !== ex.id) })}
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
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

function patchExercise(list, id, patch) {
  return list.map((x) => (x.id === id ? { ...x, ...patch } : x));
}

