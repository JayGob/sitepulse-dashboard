export function Card({ children, className = '' }) {
  return (
    <div className={`bg-sp-card border border-sp-border rounded-xl shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function StatCard({ icon: Icon, label, value, sub, accent = 'text-sp-primary', live = false }) {
  return (
    <Card className="p-5 flex items-start justify-between gap-4">
      <div>
        <div className="text-xs font-medium text-sp-muted uppercase tracking-wide flex items-center gap-2">
          {label}
          {live && (
            <span className="flex items-center gap-1 text-sp-accent normal-case font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-sp-accent animate-pulse" />
              live
            </span>
          )}
        </div>
        <div className={`text-2xl font-semibold mt-1 ${accent}`}>{value}</div>
        {sub && <div className="text-xs text-sp-muted mt-1">{sub}</div>}
      </div>
      {Icon && (
        <div className="p-2.5 rounded-lg bg-sp-bg text-sp-primary">
          <Icon size={20} />
        </div>
      )}
    </Card>
  );
}

const statusStyles = {
  Active: 'bg-sp-accent/15 text-sp-accent-light bg-emerald-50 text-emerald-700',
  Planning: 'bg-amber-50 text-sp-warn',
  Completed: 'bg-slate-100 text-slate-500',
  OK: 'bg-emerald-50 text-emerald-700',
  Operational: 'bg-emerald-50 text-emerald-700',
  Low: 'bg-amber-50 text-amber-700',
  'Maintenance Due': 'bg-amber-50 text-amber-700',
  Critical: 'bg-red-50 text-sp-danger',
  Overdue: 'bg-red-50 text-sp-danger',
  Gepubliceerd: 'bg-emerald-50 text-emerald-700',
  'In review': 'bg-amber-50 text-amber-700',
  Concept: 'bg-slate-100 text-slate-500',
  High: 'bg-red-50 text-sp-danger',
  Medium: 'bg-amber-50 text-amber-700',
};

export function Badge({ children }) {
  const style = statusStyles[children] || 'bg-slate-100 text-slate-600';
  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${style}`}>
      {children}
    </span>
  );
}

export function ProgressBar({ value, color = 'bg-sp-accent' }) {
  return (
    <div className="w-full h-2 rounded-full bg-sp-border overflow-hidden">
      <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, value)}%` }} />
    </div>
  );
}

export function SectionTitle({ title, subtitle, action }) {
  return (
    <div className="flex items-end justify-between mb-4 gap-4 flex-wrap">
      <div>
        <h1 className="text-xl font-semibold text-sp-ink">{title}</h1>
        {subtitle && <p className="text-sm text-sp-muted mt-0.5">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function formatCurrency(value) {
  return new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value);
}
