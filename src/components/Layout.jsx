import { NavLink, Outlet } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  Boxes,
  Leaf,
  QrCode,
  FileBarChart,
  Bell,
  Search,
} from 'lucide-react';
import { company } from '../data/mockData';

const navItems = [
  { to: '/', label: 'Overzicht', icon: LayoutDashboard, end: true },
  { to: '/projects', label: 'Projecten', icon: Building2 },
  { to: '/site-logs', label: 'Site Logs', icon: ClipboardList },
  { to: '/materials', label: 'Materiaal & Onderhoud', icon: Boxes },
  { to: '/sustainability', label: 'CO₂ & Duurzaamheid', icon: Leaf },
  { to: '/assets', label: 'Assets & QR-codes', icon: QrCode },
  { to: '/reports', label: 'Rapportages', icon: FileBarChart },
];

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-sp-bg">
      <aside className="hidden lg:flex lg:flex-col w-64 shrink-0 bg-sp-primary text-white">
        <div className="px-6 py-6 border-b border-white/10">
          <div className="text-2xl font-semibold tracking-tight">
            SitePulse<span className="text-sp-accent-light">™</span>
          </div>
          <div className="text-xs text-white/60 mt-1">{company.name}</div>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors ${
                  isActive
                    ? 'bg-sp-accent text-sp-primary font-semibold'
                    : 'text-white/75 hover:bg-white/10 hover:text-white'
                }`
              }
            >
              <Icon size={18} strokeWidth={2} />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-white/10 text-xs text-white/50">
          Demo-omgeving · mockdata
          <br />
          v0.1 · Niet gekoppeld aan live systemen
        </div>
      </aside>

      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-10 flex items-center justify-between gap-4 bg-white border-b border-sp-border px-4 sm:px-8 py-4">
          <div className="lg:hidden text-xl font-semibold text-sp-primary">
            SitePulse<span className="text-sp-accent">™</span>
          </div>
          <div className="hidden sm:flex items-center gap-2 bg-sp-bg border border-sp-border rounded-lg px-3 py-2 w-full max-w-sm text-sm text-sp-muted">
            <Search size={16} />
            <input
              className="bg-transparent outline-none w-full placeholder:text-sp-muted"
              placeholder="Zoek projecten, assets, logs..."
            />
          </div>
          <div className="flex items-center gap-4">
            <button className="relative p-2 rounded-lg hover:bg-sp-bg text-sp-muted">
              <Bell size={20} />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-sp-danger" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-sp-primary text-white flex items-center justify-center text-sm font-semibold">
                JS
              </div>
              <div className="hidden sm:block text-sm">
                <div className="font-semibold text-sp-ink leading-tight">Jay Gobardhan</div>
                <div className="text-sp-muted text-xs leading-tight">Operations Manager</div>
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1 px-4 sm:px-8 py-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
