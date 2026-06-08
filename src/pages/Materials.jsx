import { Boxes, AlertTriangle } from 'lucide-react';
import { Card, Badge, SectionTitle, ProgressBar } from '../components/ui';
import { materials, projects } from '../data/mockData';

function projectName(id) {
  return projects.find((p) => p.id === id)?.name ?? '—';
}

export default function Materials() {
  const lowStock = materials.filter((m) => m.status === 'Low' || m.status === 'Critical');

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Materiaal- & Onderhoudsregistratie"
        subtitle="Voorraadniveaus, verbruik en signalering van kritieke materialen per project"
      />

      {lowStock.length > 0 && (
        <Card className="p-4 border-sp-warn/40 bg-amber-50/60">
          <div className="flex items-center gap-2 text-sm font-medium text-amber-800">
            <AlertTriangle size={16} />
            {lowStock.length} materialen vragen aandacht — voorraad nadert of is onder de drempelwaarde
          </div>
        </Card>
      )}

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sp-bg text-left text-xs uppercase text-sp-muted">
              <th className="px-5 py-3 font-medium">Materiaal</th>
              <th className="px-5 py-3 font-medium">Project</th>
              <th className="px-5 py-3 font-medium">Categorie</th>
              <th className="px-5 py-3 font-medium">Voorraad</th>
              <th className="px-5 py-3 font-medium">t.o.v. drempel</th>
              <th className="px-5 py-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {materials.map((m) => {
              const ratio = Math.round((m.stock / m.threshold) * 100);
              const barColor = m.status === 'Critical' ? 'bg-sp-danger' : m.status === 'Low' ? 'bg-sp-warn' : 'bg-sp-accent';
              return (
                <tr key={m.id} className="border-t border-sp-border">
                  <td className="px-5 py-3.5 font-medium text-sp-ink flex items-center gap-2">
                    <Boxes size={15} className="text-sp-muted shrink-0" /> {m.name}
                  </td>
                  <td className="px-5 py-3.5 text-sp-muted">{projectName(m.projectId)}</td>
                  <td className="px-5 py-3.5 text-sp-muted">{m.category}</td>
                  <td className="px-5 py-3.5 text-sp-ink">{m.stock.toLocaleString('nl-NL')} {m.unit}</td>
                  <td className="px-5 py-3.5 w-40">
                    <ProgressBar value={ratio} color={barColor} />
                    <span className="text-xs text-sp-muted">{ratio}% van drempel ({m.threshold} {m.unit})</span>
                  </td>
                  <td className="px-5 py-3.5"><Badge>{m.status}</Badge></td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </Card>
    </div>
  );
}
