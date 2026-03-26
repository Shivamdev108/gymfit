import React from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { AdminProvider } from '../state/AdminProvider';
import { AdminLoginScreen } from '../screens/AdminLoginScreen';
import { AdminShell } from '../shell/AdminShell';

export function AdminRouter() {
  return (
    <AdminProvider>
      <Routes>
        <Route path="/login" element={<AdminLoginScreen />} />
        <Route path="/*" element={<AdminShell />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </AdminProvider>
  );
}

