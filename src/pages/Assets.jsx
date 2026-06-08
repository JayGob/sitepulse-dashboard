import { useState } from 'react';
import { QrCode, Wind, X } from 'lucide-react';
import { Card, Badge, SectionTitle } from '../components/ui';
import { assets, projects } from '../data/mockData';

const categories = ['Alle', 'HVAC / Airco', 'Heavy Equipment', 'Electrical', 'Power'];

function projectName(id) {
  return projects.find((p) => p.id === id)?.name ?? '—';
}

function QrModal({ asset, onClose }) {
  if (!asset) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 px-4" onClick={onClose}>
      <div className="bg-white rounded-2xl p-6 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="font-semibold text-sp-ink">{asset.name}</h3>
            <p className="text-xs text-sp-muted">{asset.qr}</p>
          </div>
          <button onClick={onClose} className="text-sp-muted hover:text-sp-ink"><X size={18} /></button>
        </div>
        <div className="flex items-center justify-center bg-sp-bg rounded-xl py-8 mb-4">
          <div className="grid grid-cols-6 gap-1">
            {Array.from({ length: 36 }).map((_, i) => (
              <div key={i} className={`w-3.5 h-3.5 ${(i * 7 + asset.qr.length) % 3 === 0 ? 'bg-sp-primary' : 'bg-transparent'}`} />
            ))}
          </div>
        </div>
        <p className="text-xs text-sp-muted text-center mb-4">
          Scan deze QR-code op locatie om direct asset-informatie, onderhoudsgeschiedenis en het volgende servicemoment te raadplegen.
        </p>
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between"><dt className="text-sp-muted">Locatie</dt><dd className="text-sp-ink font-medium">{asset.location}</dd></div>
          <div className="flex justify-between"><dt className="text-sp-muted">Project</dt><dd className="text-sp-ink font-medium text-right">{projectName(asset.projectId)}</dd></div>
          <div className="flex justify-between"><dt className="text-sp-muted">Geïnstalleerd</dt><dd className="text-sp-ink font-medium">{asset.installDate}</dd></div>
          <div className="flex justify-between"><dt className="text-sp-muted">Laatste onderhoud</dt><dd className="text-sp-ink font-medium">{asset.lastService}</dd></div>
          <div className="flex justify-between"><dt className="text-sp-muted">Volgend onderhoud</dt><dd className="text-sp-ink font-medium">{asset.nextService}</dd></div>
        </dl>
      </div>
    </div>
  );
}

export default function Assets() {
  const [category, setCategory] = useState('Alle');
  const [selected, setSelected] = useState(null);
  const filtered = category === 'Alle' ? assets : assets.filter((a) => a.category === category);
  const aircoCount = assets.filter((a) => a.category === 'HVAC / Airco').length;

  return (
    <div className="space-y-6">
      <SectionTitle
        title="Digitale Assetregistratie & QR-codebeheer"
        subtitle={`${assets.length} geregistreerde assets, waaronder ${aircoCount} airco-installaties — elk gekoppeld aan een unieke QR-code voor onderhoud op locatie`}
      />

      <Card className="p-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="flex items-center gap-1.5 text-sm text-sp-muted mr-2"><Wind size={15}/> Filter op categorie:</span>
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                category === c
                  ? 'bg-sp-primary text-white border-sp-primary'
                  : 'bg-white text-sp-muted border-sp-border hover:border-sp-primary-light'
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
        {filtered.map((a) => (
          <Card key={a.id} className="p-5 flex flex-col gap-3">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-medium text-sp-ink">{a.name}</h3>
                <p className="text-xs text-sp-muted mt-0.5">{a.category} · {a.location}</p>
              </div>
              <Badge>{a.status}</Badge>
            </div>
            <div className="text-xs text-sp-muted space-y-1">
              <div className="flex justify-between"><span>Project</span><span className="text-sp-ink font-medium text-right">{projectName(a.projectId)}</span></div>
              <div className="flex justify-between"><span>Laatste onderhoud</span><span className="text-sp-ink font-medium">{a.lastService}</span></div>
              <div className="flex justify-between"><span>Volgend onderhoud</span><span className="text-sp-ink font-medium">{a.nextService}</span></div>
            </div>
            <button
              onClick={() => setSelected(a)}
              className="mt-1 flex items-center justify-center gap-2 text-sm font-medium text-sp-primary border border-sp-border rounded-lg py-2 hover:bg-sp-bg transition-colors"
            >
              <QrCode size={16} /> {a.qr} — bekijk QR-code
            </button>
          </Card>
        ))}
      </div>

      <QrModal asset={selected} onClose={() => setSelected(null)} />
    </div>
  );
}
