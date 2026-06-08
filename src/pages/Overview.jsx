import { Activity, Users, Leaf, Zap, AlertTriangle, Info, ArrowUpRight } from 'lucide-react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Line, LineChart, Legend,
} from 'recharts';
import { Card, StatCard, Badge, ProgressBar, SectionTitle } from '../components/ui';
import { projects, alerts, progressHistory, co2History } from '../data/mockData';
import useLiveMetrics from '../hooks/useLiveMetrics';
import { Link } from 'react-router-dom';

const alertIcon = {
  critical: <AlertTriangle size={16} className="text-sp-danger" />,
  warning: <AlertTriangle size={16} className="text-sp-warn" />,
  info: <Info size={16} className="text-sp-primary-light" />,
};

export default function Overview() {
  const live = useLiveMetrics();
  const activeProjects = projects.filter((p) => p.status === 'Active');

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Welkom terug, Jay Gobardhan"
        subtitle={`Realtime status over alle actieve projecten · laatste update ${live.lastUpdated.toLocaleTimeString('nl-NL')}`}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard icon={Activity} label="Actieve projecten" value={live.sitesOnline} sub={`${projects.length} totaal in portfolio`} live />
        <StatCard icon={Users} label="Werknemers op locatie" value={live.activeWorkers} sub="Realtime check-ins via mobiele app" live />
        <StatCard icon={Leaf} label="CO₂-uitstoot vandaag" value={`${live.co2Today} ton`} sub="Gemeten over alle actieve sites" live />
        <StatCard icon={Zap} label="Energieverbruik" value={`${live.energyKwh} kWh`} sub="Generatoren + netaansluiting" live />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-sp-ink">Voortgang vs. planning (alle projecten)</h2>
            <span className="text-xs text-sp-muted">Laatste 6 weken</span>
          </div>
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={progressHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8e6" />
              <XAxis dataKey="week" tick={{ fontSize: 12, fill: '#5b6b6a' }} />
              <YAxis tick={{ fontSize: 12, fill: '#5b6b6a' }} unit="%" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="planned" name="Gepland" stroke="#0f3d3e" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="actual" name="Werkelijk" stroke="#2bb673" strokeWidth={2.5} dot={{ r: 3 }} />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sp-ink">Meldingen</h2>
            <span className="text-xs px-2 py-0.5 rounded-full bg-sp-bg text-sp-muted">{alerts.length} nieuw</span>
          </div>
          <ul className="space-y-3">
            {alerts.map((a) => (
              <li key={a.id} className="flex gap-3 text-sm">
                <div className="mt-0.5 shrink-0">{alertIcon[a.level]}</div>
                <div>
                  <p className="text-sp-ink leading-snug">{a.message}</p>
                  <span className="text-xs text-sp-muted">{a.time}</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-sp-ink">CO₂-uitstoot vs. compensatie</h2>
            <span className="text-xs text-sp-muted">Ton CO₂ per maand</span>
          </div>
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={co2History}>
              <defs>
                <linearGradient id="emissions" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d8584a" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#d8584a" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="offset" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2bb673" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2bb673" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8e6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5b6b6a' }} />
              <YAxis tick={{ fontSize: 12, fill: '#5b6b6a' }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="emissions" name="Uitstoot" stroke="#d8584a" fill="url(#emissions)" strokeWidth={2} />
              <Area type="monotone" dataKey="offset" name="Compensatie" stroke="#2bb673" fill="url(#offset)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-sp-ink">Actieve projecten</h2>
            <Link to="/projects" className="text-xs text-sp-accent font-medium flex items-center gap-1 hover:underline">
              Alles bekijken <ArrowUpRight size={14} />
            </Link>
          </div>
          <ul className="space-y-4">
            {activeProjects.map((p) => (
              <li key={p.id}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="font-medium text-sp-ink truncate pr-2">{p.name}</span>
                  <Badge>{p.riskLevel}</Badge>
                </div>
                <ProgressBar value={p.progress} />
                <div className="flex items-center justify-between text-xs text-sp-muted mt-1">
                  <span>{p.progress}% voltooid</span>
                  <span>{p.workersOnSite} werknemers</span>
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
