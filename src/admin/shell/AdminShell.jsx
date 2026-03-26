import React, { useMemo } from 'react';
import { NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import { useAdminActions, useAdminState } from '../state/AdminProvider';
import styles from './adminShell.module.css';
import { GlassCard } from '../../ui/GlassCard';
import { GradientButton } from '../../ui/GradientButton';
import { CustomBadge } from '../../ui/CustomBadge';

import { AdminDashboardScreen } from '../screens/AdminDashboardScreen';
import { MembersScreen } from '../screens/MembersScreen';
import { MemberDetailScreen } from '../screens/MemberDetailScreen';
import { PlansScreen } from '../screens/PlansScreen';
import { CheckInsScreen } from '../screens/CheckInsScreen';
import { WorkoutsScreen } from '../screens/WorkoutsScreen';
import { ProgramDetailScreen } from '../screens/ProgramDetailScreen';
import { NutritionScreen } from '../screens/NutritionScreen';
import { AnalyticsScreen } from '../screens/AnalyticsScreen';
import { SettingsStaffScreen } from '../screens/SettingsStaffScreen';

function useIsWide() {
  const [wide, setWide] = React.useState(() => window.innerWidth >= 980);
  React.useEffect(() => {
    const onResize = () => setWide(window.innerWidth >= 980);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return wide;
}

export function AdminShell() {
  const { auth, settings } = useAdminState();
  const actions = useAdminActions();
  const wide = useIsWide();
  const nav = useNavigate();
  const location = useLocation();

  const items = useMemo(
    () => [
      { to: '/admin', label: 'Dashboard' },
      { to: '/admin/members', label: 'Members' },
      { to: '/admin/plans', label: 'Plans' },
      { to: '/admin/checkins', label: 'Check-ins' },
      { to: '/admin/workouts', label: 'Workouts' },
      { to: '/admin/nutrition', label: 'Nutrition' },
      { to: '/admin/analytics', label: 'Analytics' },
      { to: '/admin/settings', label: 'Settings & Staff' },
    ],
    []
  );

  if (!auth.isAuthed) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className={styles.shell}>
      {wide ? (
        <aside className={styles.rail}>
          <div className={styles.brand}>
            <div className={styles.brandTop}>GymFit Pro</div>
            <div className={styles.brandSub}>Admin Console</div>
          </div>
          <nav className={styles.nav}>
            {items.map((it) => (
              <NavLink
                key={it.to}
                to={it.to}
                end={it.to === '/admin'}
                className={({ isActive }) => `${styles.navItem} ${isActive ? styles.active : ''}`}
              >
                <span className={styles.dot} />
                <span>{it.label}</span>
              </NavLink>
            ))}
          </nav>
          <div className={styles.railFooter}>
            <GlassCard className={styles.railCard}>
              <div className={styles.railGymName}>{settings.gymName}</div>
              <div className={styles.railMeta}>{settings.address}</div>
              <div className={styles.railActions}>
                <CustomBadge tone="info">Live</CustomBadge>
                <button
                  className={styles.linkBtn}
                  onClick={() => {
                    actions.logout();
                    nav('/admin/login');
                  }}
                >
                  Sign out
                </button>
              </div>
            </GlassCard>
          </div>
        </aside>
      ) : null}

      <main className={styles.content}>
        {!wide ? <MobileTopBar items={items} /> : null}
        <div className={styles.contentInner}>
          <Routes>
            <Route path="/" element={<AdminDashboardScreen />} />
            <Route path="/members" element={<MembersScreen />} />
            <Route path="/members/:memberId" element={<MemberDetailScreen />} />
            <Route path="/plans" element={<PlansScreen />} />
            <Route path="/checkins" element={<CheckInsScreen />} />
            <Route path="/workouts" element={<WorkoutsScreen />} />
            <Route path="/workouts/:programId" element={<ProgramDetailScreen />} />
            <Route path="/nutrition" element={<NutritionScreen />} />
            <Route path="/analytics" element={<AnalyticsScreen />} />
            <Route path="/settings" element={<SettingsStaffScreen />} />
            <Route path="*" element={<Navigate to="/admin" replace />} />
          </Routes>
        </div>
        {!wide ? <MobileBottomNav items={items} /> : null}
      </main>
    </div>
  );
}

function MobileTopBar({ items }) {
  return (
    <div className={styles.mobileTop}>
      <div className={styles.mobileTitle}>Admin</div>
      <div className={styles.mobileChips}>
        {items.slice(0, 4).map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            end={it.to === '/admin'}
            className={({ isActive }) => `${styles.chip} ${isActive ? styles.chipActive : ''}`}
          >
            {it.label}
          </NavLink>
        ))}
      </div>
      <div className={styles.mobileHint}>
        <a href="/admin/settings">
          <GradientButton size="sm" variant="blue">
            Settings
          </GradientButton>
        </a>
      </div>
    </div>
  );
}

function MobileBottomNav({ items }) {
  return (
    <div className={styles.bottomNav}>
      {items.slice(0, 5).map((it) => (
        <NavLink
          key={it.to}
          to={it.to}
          end={it.to === '/admin'}
          className={({ isActive }) => `${styles.bottomItem} ${isActive ? styles.bottomActive : ''}`}
        >
          <span className={styles.bottomDot} />
          <span className={styles.bottomLabel}>{it.label}</span>
        </NavLink>
      ))}
    </div>
  );
}

