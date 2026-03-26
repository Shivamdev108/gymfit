import './App.css';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AdminRouter } from './admin/routes/AdminRouter';
import { GradientButton } from './ui/GradientButton';
import { GlassCard } from './ui/GlassCard';
import { SectionHeader } from './ui/SectionHeader';

function App() {
  return (
    <div className="appRoot">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/admin/*" element={<AdminRouter />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

function Landing() {
  return (
    <div style={{ padding: 24, maxWidth: 1100, margin: '0 auto' }}>
      <SectionHeader
        title="GymFit Pro"
        subtitle="Premium neon admin experience. This build focuses on the staff/operator panel."
        right={
          <a href="/admin">
            <GradientButton>Open Admin</GradientButton>
          </a>
        }
      />
      <GlassCard>
        <div style={{ color: 'var(--textSecondary)', lineHeight: 1.6 }}>
          The Admin Panel lives at <code>/admin</code>. It uses glass cards, bold gradients, compact badges, and
          dashboard stat widgets to match the GymFit theme.
        </div>
      </GlassCard>
    </div>
  );
}

export default App;
