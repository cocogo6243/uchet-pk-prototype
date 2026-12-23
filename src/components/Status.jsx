import { STATUSES, STATUS_KEY } from '../data.js'

const BADGE = {
  ok: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warn: 'bg-amber-50 text-amber-700 border-amber-200',
  repair: 'bg-sky-50 text-sky-700 border-sky-200',
  retired: 'bg-slate-100 text-slate-500 border-slate-300',
}
const DOT = { ok: 'bg-emerald-500', warn: 'bg-amber-500', repair: 'bg-sky-500', retired: 'bg-slate-400' }

export function StatusBadge({ status }) {
  const k = STATUS_KEY[status] || 'ok'
  return (
    <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border text-xs font-medium ${BADGE[k]}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${DOT[k]}`} />
      {status}
    </span>
  )
}

export function KpiCards({ machines, total, statusFilter, setStatusFilter }) {
  const count = (s) => machines.filter((m) => m.status === s).length
  const cards = [
    { label: 'Всего ПК', value: total ?? machines.length, accent: 'text-slate-800', ring: '' },
    { label: STATUSES[0], value: count(STATUSES[0]), accent: 'text-emerald-600', ring: STATUS_KEY[STATUSES[0]] === statusFilter ? 'ring-2 ring-emerald-300' : '' },
    { label: STATUSES[1], value: count(STATUSES[1]), accent: 'text-amber-600', ring: STATUS_KEY[STATUSES[1]] === statusFilter ? 'ring-2 ring-amber-300' : '' },
    { label: STATUSES[2], value: count(STATUSES[2]), accent: 'text-sky-600', ring: STATUS_KEY[STATUSES[2]] === statusFilter ? 'ring-2 ring-sky-300' : '' },
    { label: STATUSES[3], value: count(STATUSES[3]), accent: 'text-slate-500', ring: STATUS_KEY[STATUSES[3]] === statusFilter ? 'ring-2 ring-slate-300' : '' },
  ]
  return (
    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
      {cards.map((c) => (
        <button
          key={c.label}
          onClick={() => c.label !== 'Всего ПК' && setStatusFilter(statusFilter === STATUS_KEY[c.label] ? '' : STATUS_KEY[c.label])}
          className={`text-left bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-3 hover:border-sky-300 transition-colors ${c.ring}`}
        >
          <div className={`text-2xl font-bold ${c.accent}`}>{c.value}</div>
          <div className="text-xs text-slate-500 mt-0.5">{c.label}</div>
        </button>
      ))}
    </div>
  )
}
