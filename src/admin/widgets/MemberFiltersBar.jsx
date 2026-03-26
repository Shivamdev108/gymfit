import React from 'react';
import styles from './memberFilters.module.css';
import { CustomBadge } from '../../ui/CustomBadge';

export function MemberFiltersBar({ query, onQueryChange, status, onStatusChange, plan, onPlanChange, planOptions }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.search}>
        <input
          className={styles.input}
          placeholder="Search members by name, email, phone…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </div>
      <div className={styles.filters}>
        <FilterSelect label="Status" value={status} onChange={onStatusChange} options={['All', 'Active', 'Expiring', 'Suspended', 'Expired']} />
        <FilterSelect label="Plan" value={plan} onChange={onPlanChange} options={['All', ...planOptions]} />
        <div className={styles.hint}>
          <CustomBadge tone="info">Tip</CustomBadge>
          <span className={styles.hintText}>Use filters to triage renewals & holds.</span>
        </div>
      </div>
    </div>
  );
}

function FilterSelect({ label, value, onChange, options }) {
  return (
    <label className={styles.selectWrap}>
      <div className={styles.selectLabel}>{label}</div>
      <select className={styles.select} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
    </label>
  );
}

