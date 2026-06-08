import { useState } from 'react';
import { Camera, Filter } from 'lucide-react';
import { Card, Badge, SectionTitle } from '../components/ui';
import { siteLogs, projects } from '../data/mockData';

const types = ['Alle', 'Safety Check', 'Progress Update', 'Material Delivery', 'Quality Inspection', 'Incident Report', 'Site Log'];

function projectName(id) {
  return projects.find((p) => p.id === id)?.name ?? 'Onbekend project';
}

export default function SiteLogs() {
  const [type, setType] = useState('Alle');
  const filtered = type === 'Alle' ? siteLogs : siteLogs.filter((l) => l.type === type);

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Digitale Site Logs"
        subtitle="Realtime registratie van voortgang, veiligheid, leveringen en inspecties — inclusief foto's vanaf de mobiele app"
      />

      <Card className="p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1.5 text-sm text-sp-muted mr-2"><Filter size={15}/> Filter op type:</span>
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                type === t
                  ? 'bg-sp-primary text-white border-sp-primary'
                  : 'bg-white text-sp-muted border-sp-border hover:border-sp-primary-light'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </Card>

      <div className="space-y-4">
        {filtered.map((log) => (
          <Card key={log.id} className="p-5">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge>{log.type}</Badge>
                  <span className="text-xs text-sp-muted">{log.date}</span>
                </div>
                <p className="text-sm text-sp-ink">{log.note}</p>
                <p className="text-xs text-sp-muted mt-1">
                  {log.author} · {projectName(log.projectId)}
                </p>
              </div>
              {log.photo && (
                <div className="flex items-center gap-1.5 text-xs text-sp-accent bg-sp-accent/10 px-2.5 py-1.5 rounded-lg shrink-0">
                  <Camera size={14} /> Foto bijgevoegd
                </div>
              )}
            </div>
          </Card>
        ))}
        {filtered.length === 0 && (
          <p className="text-sm text-sp-muted text-center py-10">Geen logs gevonden voor dit filter.</p>
        )}
      </div>
    </div>
  );
}
