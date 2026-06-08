import { FileText, Download } from 'lucide-react';
import { Card, Badge, SectionTitle } from '../components/ui';
import { reports } from '../data/mockData';

export default function Reports() {
  return (
    <div className="space-y-6">
      <SectionTitle
        title="Rapportages & Managementdashboards"
        subtitle="Gegenereerde rapporten voor management, opdrachtgevers, financiers en compliance-doeleinden"
      />

      <Card className="overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-sp-bg text-left text-xs uppercase text-sp-muted">
              <th className="px-5 py-3 font-medium">Rapport</th>
              <th className="px-5 py-3 font-medium">Type</th>
              <th className="px-5 py-3 font-medium">Project / Scope</th>
              <th className="px-5 py-3 font-medium">Datum</th>
              <th className="px-5 py-3 font-medium">Status</th>
              <th className="px-5 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t border-sp-border">
                <td className="px-5 py-3.5 font-medium text-sp-ink flex items-center gap-2">
                  <FileText size={15} className="text-sp-muted shrink-0" /> {r.title}
                </td>
                <td className="px-5 py-3.5 text-sp-muted">{r.type}</td>
                <td className="px-5 py-3.5 text-sp-muted">{r.project}</td>
                <td className="px-5 py-3.5 text-sp-muted">{r.date}</td>
                <td className="px-5 py-3.5"><Badge>{r.status}</Badge></td>
                <td className="px-5 py-3.5">
                  <button className="flex items-center gap-1.5 text-xs font-medium text-sp-primary hover:underline">
                    <Download size={14} /> Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      <Card className="p-5 text-sm text-sp-muted">
        <p>
          In de volledige versie van SitePulse worden deze rapportages automatisch gegenereerd op basis van
          live projectdata, site logs, materiaalregistraties en CO₂-metingen — exporteerbaar als PDF/Excel
          en direct deelbaar met opdrachtgevers, financiers en toezichthouders.
        </p>
      </Card>
    </div>
  );
}
