import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { seedAdminData } from './seed';

const AdminStateContext = createContext(null);
const AdminActionsContext = createContext(null);

function reducer(state, action) {
  switch (action.type) {
    case 'auth/login':
      return { ...state, auth: { ...state.auth, isAuthed: true, user: action.payload } };
    case 'auth/logout':
      return { ...state, auth: { ...state.auth, isAuthed: false, user: null } };
    case 'members/update': {
      const next = state.members.map((m) => (m.id === action.payload.id ? { ...m, ...action.payload.patch } : m));
      return { ...state, members: next };
    }
    case 'members/add': {
      return { ...state, members: [action.payload, ...state.members] };
    }
    case 'plans/upsert': {
      const plan = action.payload;
      const exists = state.plans.some((p) => p.id === plan.id);
      const next = exists ? state.plans.map((p) => (p.id === plan.id ? plan : p)) : [plan, ...state.plans];
      return { ...state, plans: next };
    }
    case 'programs/upsert': {
      const program = action.payload;
      const exists = state.programs.some((p) => p.id === program.id);
      const next = exists ? state.programs.map((p) => (p.id === program.id ? program : p)) : [program, ...state.programs];
      return { ...state, programs: next };
    }
    case 'nutrition/upsertMealTemplate': {
      const t = action.payload;
      const exists = state.mealTemplates.some((x) => x.id === t.id);
      const next = exists ? state.mealTemplates.map((x) => (x.id === t.id ? t : x)) : [t, ...state.mealTemplates];
      return { ...state, mealTemplates: next };
    }
    case 'nutrition/setSupplements': {
      return { ...state, supplements: action.payload };
    }
    case 'checkins/add': {
      return { ...state, checkIns: [action.payload, ...state.checkIns] };
    }
    case 'settings/update': {
      return { ...state, settings: { ...state.settings, ...action.payload } };
    }
    default:
      return state;
  }
}

export function AdminProvider({ children }) {
  const seeded = useMemo(() => seedAdminData(), []);
  const [state, dispatch] = useReducer(reducer, seeded);

  const actions = useMemo(
    () => ({
      login: (user) => dispatch({ type: 'auth/login', payload: user }),
      logout: () => dispatch({ type: 'auth/logout' }),
      updateMember: (id, patch) => dispatch({ type: 'members/update', payload: { id, patch } }),
      addMember: (member) => dispatch({ type: 'members/add', payload: member }),
      upsertPlan: (plan) => dispatch({ type: 'plans/upsert', payload: plan }),
      upsertProgram: (program) => dispatch({ type: 'programs/upsert', payload: program }),
      upsertMealTemplate: (t) => dispatch({ type: 'nutrition/upsertMealTemplate', payload: t }),
      setSupplements: (list) => dispatch({ type: 'nutrition/setSupplements', payload: list }),
      addCheckIn: (entry) => dispatch({ type: 'checkins/add', payload: entry }),
      updateSettings: (patch) => dispatch({ type: 'settings/update', payload: patch }),
    }),
    []
  );

  return (
    <AdminStateContext.Provider value={state}>
      <AdminActionsContext.Provider value={actions}>{children}</AdminActionsContext.Provider>
    </AdminStateContext.Provider>
  );
}

export function useAdminState() {
  const ctx = useContext(AdminStateContext);
  if (!ctx) throw new Error('useAdminState must be used within AdminProvider');
  return ctx;
}

export function useAdminActions() {
  const ctx = useContext(AdminActionsContext);
  if (!ctx) throw new Error('useAdminActions must be used within AdminProvider');
  return ctx;
}

