import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Users, Leaf, Wallet } from 'lucide-react';
import { Card, Badge, ProgressBar, formatCurrency } from '../components/ui';
import { projects, siteLogs, materials, assets } from '../data/mockData';

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="text-center py-20 text-sp-muted">
        Project niet gevonden. <Link to="/projects" className="text-sp-accent hover:underline">Terug naar projecten</Link>
      </div>
    );
  }

  const logs = siteLogs.filter((l) => l.projectId === id);
  const mats = materials.filter((m) => m.projectId === id);
  const projectAssets = assets.filter((a) => a.projectId === id);

  return (
    <div className="space-y-6">
      <Link to="/projects" className="inline-flex items-center gap-1.5 text-sm text-sp-muted hover:text-sp-primary">
        <ArrowLeft size={15} /> Terug naar projecten
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-sp-ink">{project.name}</h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-sp-muted mt-1">
            <span className="flex items-center gap-1.5"><MapPin size={14} /> {project.location}</span>
            <span className="flex items-center gap-1.5"><Calendar size={14} /> {project.startDate} → {project.endDate}</span>
            <span>Opdrachtgever: {project.client}</span>
          </div>
        </div>
        <Badge>{project.status === 'Active' ? 'Actief' : project.status === 'Planning' ? 'Planning' : 'Afgerond'}</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card className="p-5">
          <div className="text-xs text-sp-muted uppercase mb-1 flex items-center gap-2"><Wallet size={14}/> Budget</div>
          <div className="text-xl font-semibold text-sp-ink">{formatCurrency(project.spent)}</div>
          <div className="text-xs text-sp-muted">van {formatCurrency(project.budget)} besteed</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-sp-muted uppercase mb-1 flex items-center gap-2"><Users size={14}/> Werknemers</div>
          <div className="text-xl font-semibold text-sp-ink">{project.workersOnSite}</div>
          <div className="text-xs text-sp-muted">actief op locatie</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-sp-muted uppercase mb-1 flex items-center gap-2"><Leaf size={14}/> CO₂-uitstoot</div>
          <div className="text-xl font-semibold text-sp-ink">{project.co2Tons} ton</div>
          <div className="text-xs text-sp-muted">cumulatief sinds start</div>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-sp-muted uppercase mb-1">Voortgang</div>
          <div className="text-xl font-semibold text-sp-ink mb-2">{project.progress}%</div>
          <ProgressBar value={project.progress} />
        </Card>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <Card className="p-5">
          <h2 className="font-semibold text-sp-ink mb-3">Recente site logs</h2>
          {logs.length === 0 ? (
            <p className="text-sm text-sp-muted">Nog geen site logs voor dit project.</p>
          ) : (
            <ul className="space-y-3">
              {logs.map((l) => (
                <li key={l.id} className="text-sm border-b border-sp-border last:border-0 pb-3 last:pb-0">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-sp-ink">{l.type}</span>
                    <span className="text-xs text-sp-muted">{l.date}</span>
                  </div>
                  <p className="text-sp-muted mt-0.5">{l.note}</p>
                  <span className="text-xs text-sp-muted">— {l.author}{l.photo ? ' · 📷 foto bijgevoegd' : ''}</span>
                </li>
              ))}
            </ul>
          )}
        </Card>

        <div className="space-y-6">
          <Card className="p-5">
            <h2 className="font-semibold text-sp-ink mb-3">Materiaalstatus</h2>
            {mats.length === 0 ? (
              <p className="text-sm text-sp-muted">Geen materiaalregistraties voor dit project.</p>
            ) : (
              <ul className="space-y-2.5">
                {mats.map((m) => (
                  <li key={m.id} className="flex items-center justify-between text-sm">
                    <div>
                      <div className="font-medium text-sp-ink">{m.name}</div>
                      <div className="text-xs text-sp-muted">{m.stock.toLocaleString('nl-NL')} {m.unit} op voorraad</div>
                    </div>
                    <Badge>{m.status}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>

          <Card className="p-5">
            <h2 className="font-semibold text-sp-ink mb-3">Geregistreerde assets</h2>
            {projectAssets.length === 0 ? (
              <p className="text-sm text-sp-muted">Geen assets gekoppeld aan dit project.</p>
            ) : (
              <ul className="space-y-2.5">
                {projectAssets.map((a) => (
                  <li key={a.id} className="flex items-center justify-between text-sm">
                    <div>
                      <div className="font-medium text-sp-ink">{a.name}</div>
                      <div className="text-xs text-sp-muted">{a.qr} · {a.location}</div>
                    </div>
                    <Badge>{a.status}</Badge>
                  </li>
                ))}
              </ul>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
