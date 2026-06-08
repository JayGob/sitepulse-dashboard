import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  PieChart, Pie, Cell,
} from 'recharts';
import { Leaf, Droplets, Trash2, Zap } from 'lucide-react';
import { Card, SectionTitle, ProgressBar } from '../components/ui';
import { co2History, co2BySource, sustainabilityScore, projects } from '../data/mockData';

const COLORS = ['#0f3d3e', '#2bb673', '#6fe3a8', '#1d5c5d'];

const scoreItems = [
  { key: 'energy', label: 'Energie-efficiëntie', icon: Zap },
  { key: 'waste', label: 'Afvalbeheer', icon: Trash2 },
  { key: 'water', label: 'Waterverbruik', icon: Droplets },
  { key: 'carbon', label: 'Koolstofvoetafdruk', icon: Leaf },
];

export default function Sustainability() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="CO₂ & Duurzaamheidsmonitoring"
        subtitle="Geaggregeerde duurzaamheidsdata voor rapportage richting financiers, opdrachtgevers en toezichthouders"
      />

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="p-6 flex flex-col items-center justify-center text-center">
          <div className="text-xs uppercase tracking-wide text-sp-muted mb-2">Algemene duurzaamheidsscore</div>
          <div className="relative w-36 h-36 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90">
              <circle cx="72" cy="72" r="60" stroke="#e1e8e6" strokeWidth="12" fill="none" />
              <circle
                cx="72" cy="72" r="60" stroke="#2bb673" strokeWidth="12" fill="none"
                strokeDasharray={2 * Math.PI * 60}
                strokeDashoffset={2 * Math.PI * 60 * (1 - sustainabilityScore.overall / 100)}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute text-3xl font-semibold text-sp-primary">{sustainabilityScore.overall}</div>
          </div>
          <p className="text-sm text-sp-muted mt-3">Score gebaseerd op energie, afval, water en CO₂-prestaties over alle projecten</p>
        </Card>

        <Card className="p-5 xl:col-span-2">
          <h2 className="font-semibold text-sp-ink mb-4">Score per categorie</h2>
          <div className="space-y-4">
            {scoreItems.map(({ key, label, icon: Icon }) => (
              <div key={key}>
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="flex items-center gap-2 text-sp-ink"><Icon size={15} className="text-sp-primary-light" /> {label}</span>
                  <span className="font-medium text-sp-ink">{sustainabilityScore[key]} / 100</span>
                </div>
                <ProgressBar value={sustainabilityScore[key]} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <Card className="p-5 xl:col-span-2">
          <div className="flex items-center justify-between mb-2">
            <h2 className="font-semibold text-sp-ink">CO₂-uitstoot vs. compensatie</h2>
            <span className="text-xs text-sp-muted">Ton CO₂ per maand, alle projecten</span>
          </div>
          <ResponsiveContainer width="100%" height={280}>
            <AreaChart data={co2History}>
              <defs>
                <linearGradient id="em2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d8584a" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#d8584a" stopOpacity={0.02} />
                </linearGradient>
                <linearGradient id="of2" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2bb673" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#2bb673" stopOpacity={0.05} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e1e8e6" />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5b6b6a' }} />
              <YAxis tick={{ fontSize: 12, fill: '#5b6b6a' }} />
              <Tooltip />
              <Legend />
              <Area type="monotone" dataKey="emissions" name="Uitstoot" stroke="#d8584a" fill="url(#em2)" strokeWidth={2} />
              <Area type="monotone" dataKey="offset" name="Compensatie" stroke="#2bb673" fill="url(#of2)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card className="p-5">
          <h2 className="font-semibold text-sp-ink mb-2">Uitstoot per bron</h2>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={co2BySource} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85} paddingAngle={3}>
                {co2BySource.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <ul className="space-y-1.5 mt-2">
            {co2BySource.map((s, i) => (
              <li key={s.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-sp-muted">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i % COLORS.length] }} />
                  {s.name}
                </span>
                <span className="font-medium text-sp-ink">{s.value}%</span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="px-5 py-4 border-b border-sp-border">
          <h2 className="font-semibold text-sp-ink">CO₂-uitstoot per project</h2>
        </div>
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sp-bg text-left text-xs uppercase text-sp-muted">
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Locatie</th>
              <th className="px-5 py-3 font-medium">CO₂ cumulatief</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id} className="border-t border-sp-border">
                <td className="px-5 py-3.5 font-medium text-sp-ink">{p.name}</td>
                <td className="px-5 py-3.5 text-sp-muted">{p.location}</td>
                <td className="px-5 py-3.5 text-sp-ink">{p.co2Tons} ton</td>
                <td className="px-5 py-3.5 text-sp-muted">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
