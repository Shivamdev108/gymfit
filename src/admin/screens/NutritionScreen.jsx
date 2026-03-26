import React, { useMemo, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { GlassCard } from '../../ui/GlassCard';
import { SectionHeader } from '../../ui/SectionHeader';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import { Modal } from '../widgets/Modal';
import styles from './nutrition.module.css';

export function NutritionScreen() {
  const { mealTemplates, supplements } = useAdminState();
  const actions = useAdminActions();
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const sortedMeals = useMemo(() => [...mealTemplates].sort((a, b) => b.calories - a.calories), [mealTemplates]);

  function startCreate() {
    setEditing({
      id: uuidv4(),
      name: 'New meal template',
      calories: 2200,
      meals: [{ name: 'Meal 1', items: [''], proteinG: 30 }],
      assignedTo: 'Unassigned',
    });
    setOpen(true);
  }

  function startEdit(t) {
    setEditing(structuredClone(t));
    setOpen(true);
  }

  return (
    <div className={styles.page}>
      <SectionHeader
        title="Nutrition"
        subtitle="Meal templates + supplements schedule + dummy assignment UI."
        right={<GradientButton onClick={startCreate}>Create template</GradientButton>}
      />

      <div className={styles.grid}>
        <GlassCard className={styles.mealsCard}>
          <SectionHeader title="Meal templates" subtitle="Mirrors todayMeals idea (template-based)." />
          <div className={styles.mealList}>
            {sortedMeals.map((t) => (
              <div key={t.id} className={styles.mealRow}>
                <div>
                  <div className={styles.mealTitle}>{t.name}</div>
                  <div className={styles.mealSub}>
                    {t.calories} kcal • {t.meals.length} meals • Assigned: {t.assignedTo}
                  </div>
                </div>
                <div className={styles.mealRight}>
                  <CustomBadge tone="info">{t.assignedTo}</CustomBadge>
                  <button className={styles.linkBtn} onClick={() => startEdit(t)}>
                    Edit
                  </button>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard className={styles.suppCard}>
          <SectionHeader title="Supplements schedule" subtitle="Edit name, time, dose, and assignment (dummy)." />
          <div className={styles.suppList}>
            {supplements.map((s, idx) => (
              <div key={s.id} className={styles.suppRow}>
                <div className={styles.suppGrid}>
                  <input
                    className={styles.input}
                    value={s.name}
                    onChange={(e) => actions.setSupplements(patchAt(supplements, idx, { ...s, name: e.target.value }))}
                    placeholder="Name"
                  />
                  <input
                    className={styles.input}
                    value={s.time}
                    onChange={(e) => actions.setSupplements(patchAt(supplements, idx, { ...s, time: e.target.value }))}
                    placeholder="Time"
                  />
                  <input
                    className={styles.input}
                    value={s.dose}
                    onChange={(e) => actions.setSupplements(patchAt(supplements, idx, { ...s, dose: e.target.value }))}
                    placeholder="Dose"
                  />
                  <input
                    className={styles.input}
                    value={s.assignedTo}
                    onChange={(e) => actions.setSupplements(patchAt(supplements, idx, { ...s, assignedTo: e.target.value }))}
                    placeholder="Assigned to"
                  />
                </div>
                <button
                  className={styles.deleteBtn}
                  onClick={() => actions.setSupplements(supplements.filter((x) => x.id !== s.id))}
                >
                  Remove
                </button>
              </div>
            ))}
            <div className={styles.suppActions}>
              <GradientButton
                variant="green"
                onClick={() =>
                  actions.setSupplements([
                    { id: uuidv4(), name: 'New supplement', time: 'Anytime', dose: '1 serving', assignedTo: 'Unassigned' },
                    ...supplements,
                  ])
                }
              >
                + Add supplement
              </GradientButton>
            </div>
          </div>
        </GlassCard>
      </div>

      <Modal
        open={open}
        title={mealTemplates.some((x) => x.id === editing?.id) ? 'Edit meal template' : 'Create meal template'}
        onClose={() => setOpen(false)}
        footer={
          <>
            <button className={styles.textBtn} onClick={() => setOpen(false)}>
              Cancel
            </button>
            <GradientButton
              onClick={() => {
                if (!editing) return;
                actions.upsertMealTemplate(cleanMealTemplate(editing));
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
            <Field label="Template name">
              <input className={styles.input} value={editing.name} onChange={(e) => setEditing({ ...editing, name: e.target.value })} />
            </Field>
            <Field label="Daily calories">
              <input
                className={styles.input}
                type="number"
                value={editing.calories}
                onChange={(e) => setEditing({ ...editing, calories: Number(e.target.value) })}
              />
            </Field>
            <Field label="Assigned to (dummy)">
              <input
                className={styles.input}
                value={editing.assignedTo}
                onChange={(e) => setEditing({ ...editing, assignedTo: e.target.value })}
              />
            </Field>

            <div className={styles.mealsEditorTitle}>Meals</div>
            <div className={styles.mealsEditor}>
              {editing.meals.map((m, idx) => (
                <div key={idx} className={styles.mealEditCard}>
                  <div className={styles.mealEditTop}>
                    <CustomBadge tone="info">{m.name}</CustomBadge>
                    <button
                      className={styles.iconBtn}
                      onClick={() => setEditing({ ...editing, meals: editing.meals.filter((_, i) => i !== idx) })}
                    >
                      ✕
                    </button>
                  </div>
                  <div className={styles.mealEditGrid}>
                    <input
                      className={styles.input}
                      value={m.name}
                      onChange={(e) => setEditing({ ...editing, meals: patchAt(editing.meals, idx, { ...m, name: e.target.value }) })}
                      placeholder="Meal name"
                    />
                    <input
                      className={styles.input}
                      type="number"
                      value={m.proteinG}
                      onChange={(e) =>
                        setEditing({ ...editing, meals: patchAt(editing.meals, idx, { ...m, proteinG: Number(e.target.value) }) })
                      }
                      placeholder="Protein (g)"
                    />
                  </div>
                  <div className={styles.items}>
                    {(m.items || []).map((it, j) => (
                      <div key={j} className={styles.itemRow}>
                        <input
                          className={styles.input}
                          value={it}
                          onChange={(e) => {
                            const nextItems = [...m.items];
                            nextItems[j] = e.target.value;
                            setEditing({ ...editing, meals: patchAt(editing.meals, idx, { ...m, items: nextItems }) });
                          }}
                          placeholder="Item"
                        />
                        <button
                          className={styles.iconBtn}
                          onClick={() => {
                            const nextItems = m.items.filter((_, k) => k !== j);
                            setEditing({ ...editing, meals: patchAt(editing.meals, idx, { ...m, items: nextItems.length ? nextItems : [''] }) });
                          }}
                        >
                          ✕
                        </button>
                      </div>
                    ))}
                    <button
                      className={styles.addBtn}
                      onClick={() => {
                        setEditing({ ...editing, meals: patchAt(editing.meals, idx, { ...m, items: [...m.items, ''] }) });
                      }}
                    >
                      + Add item
                    </button>
                  </div>
                </div>
              ))}
              <button
                className={styles.addMealBtn}
                onClick={() =>
                  setEditing({
                    ...editing,
                    meals: [...editing.meals, { name: `Meal ${editing.meals.length + 1}`, items: [''], proteinG: 30 }],
                  })
                }
              >
                + Add meal
              </button>
            </div>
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

function patchAt(list, idx, item) {
  const next = [...list];
  next[idx] = item;
  return next;
}

function cleanMealTemplate(t) {
  return {
    ...t,
    name: (t.name || '').trim() || 'Meal template',
    calories: Number(t.calories) || 0,
    assignedTo: (t.assignedTo || '').trim() || 'Unassigned',
    meals: (t.meals || []).map((m) => ({
      ...m,
      name: (m.name || '').trim() || 'Meal',
      proteinG: Number(m.proteinG) || 0,
      items: (m.items || []).map((x) => x.trim()).filter(Boolean),
    })),
  };
}

