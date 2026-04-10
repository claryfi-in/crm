import { NavLink, Route, Routes } from 'react-router-dom';
import { DashboardPage } from './pages/DashboardPage';
import { CustomersPage } from './pages/CustomersPage';
import { DealsPage } from './pages/DealsPage';
import { SettingsPage } from './pages/SettingsPage';
const links = [
  ['/', 'Overview'],
  ['/customers', 'Customers'],
  ['/deals', 'Deals'],
  ['/settings', 'Settings']
];
function Logo() {
  return (
    <svg viewBox="0 0 64 64" aria-label="ClaryFi" className="logo-mark">
      <rect x="8" y="8" width="48" height="48" rx="16" fill="currentColor" opacity="0.1" />
      <path d="M21 39c3.2 4.3 7 6.5 11.4 6.5 6.8 0 12.6-5.4 12.6-13.1 0-7.5-5.3-13-12.8-13-4.7 0-8.8 2-12 6.3" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
      <path d="M20 31h16" stroke="currentColor" strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}
export default function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><Logo /><div><strong>ClaryFi</strong><span>Ops CRM</span></div></div>
        <nav>
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>{label}</NavLink>
          ))}
        </nav>
      </aside>
      <main className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Launch-ready stack</p>
            <h1>ClaryFi operating system</h1>
          </div>
          <button className="primary-btn">Connect Supabase</button>
        </header>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/customers" element={<CustomersPage />} />
          <Route path="/deals" element={<DealsPage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
      </main>
    </div>
  );
}
