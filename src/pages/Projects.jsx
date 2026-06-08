import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, ArrowUpRight } from 'lucide-react';
import { Card, Badge, ProgressBar, SectionTitle, formatCurrency } from '../components/ui';
import { projects } from '../data/mockData';

const statuses = ['Alle', 'Active', 'Planning', 'Completed'];
const statusLabels = { Active: 'Actief', Planning: 'Planning', Completed: 'Afgerond' };

export default function Projects() {
  const [filter, setFilter] = useState('Alle');
  const filtered = filter === 'Alle' ? projects : projects.filter((p) => p.status === filter);

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Projecten"
        subtitle="Overzicht van alle bouw- en installatieprojecten in het SitePulse-portfolio"
        action={
          <div className="flex gap-2">
            {statuses.map((s) => (
              <button
                key={s}
                onClick={() => setFilter(s)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-colors ${
                  filter === s
                    ? 'bg-sp-primary text-white border-sp-primary'
                    : 'bg-white text-sp-muted border-sp-border hover:border-sp-primary-light'
                }`}
              >
                {s === 'Alle' ? 'Alle' : statusLabels[s]}
              </button>
            ))}
          </div>
        }
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((p) => (
          <Card key={p.id} className="p-5 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-semibold text-sp-ink">{p.name}</h3>
                <div className="flex items-center gap-1.5 text-xs text-sp-muted mt-1">
                  <MapPin size={13} /> {p.location} · {p.client}
                </div>
              </div>
              <Badge>{p.status === 'Active' ? 'Actief' : p.status === 'Planning' ? 'Planning' : 'Afgerond'}</Badge>
            </div>

            <div>
              <div className="flex items-center justify-between text-xs text-sp-muted mb-1">
                <span>Voortgang</span>
                <span className="font-medium text-sp-ink">{p.progress}%</span>
              </div>
              <ProgressBar value={p.progress} />
            </div>

            <div className="grid grid-cols-3 gap-3 text-sm">
              <div>
                <div className="text-xs text-sp-muted">Budget besteed</div>
                <div className="font-semibold text-sp-ink">{formatCurrency(p.spent)}</div>
                <div className="text-xs text-sp-muted">van {formatCurrency(p.budget)}</div>
              </div>
              <div>
                <div className="text-xs text-sp-muted">CO₂ tot nu toe</div>
                <div className="font-semibold text-sp-ink">{p.co2Tons} ton</div>
              </div>
              <div>
                <div className="text-xs text-sp-muted">Risiconiveau</div>
                <Badge>{p.riskLevel}</Badge>
              </div>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-sp-border">
              <div className="flex items-center gap-1.5 text-sm text-sp-muted">
                <Users size={15} /> {p.workersOnSite} op locatie
              </div>
              <Link to={`/projects/${p.id}`} className="text-sm font-medium text-sp-accent flex items-center gap-1 hover:underline">
                Projectdetails <ArrowUpRight size={14} />
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
