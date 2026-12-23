import { useMemo, useState } from 'react'
import { STATUSES, STATUS_KEY, classroomsOf, lastServiceOf } from '../data.js'
import { StatusBadge, KpiCards } from './Status.jsx'

const PAGE_SIZE = 8

// Демонстрационный масштаб реестра вуза: всего 128 ПК, KPI 128/104/18/6.
// Реальные записи (демо-сид + добавленные вручную) идут первыми на стр. 1.
const DEMO_BY_STATUS = { ok: 103, warn: 15, repair: 9, retired: 1 }

function pad2(n) { return String(n).padStart(2, '0') }

function buildDemoMachines(realMachines) {
  const realByStatus = { ok: 0, warn: 0, repair: 0, retired: 0 }
  realMachines.forEach((m) => { realByStatus[STATUS_KEY[m.status]]++ })
  // Целевые KPI = демо-масштаб + фактические отклонения реальных данных
  const target = {
    ok: DEMO_BY_STATUS.ok + realByStatus.ok - 7,
    warn: DEMO_BY_STATUS.warn + realByStatus.warn - 3,
    repair: DEMO_BY_STATUS.repair + realByStatus.repair - 2,
    retired: DEMO_BY_STATUS.retired + realByStatus.retired - 1,
  }
  const classrooms = classroomsOf(realMachines)
  const models = ['Dell OptiPlex 7090', 'HP ProDesk 400 G7', 'Lenovo ThinkCentre M70q', 'ASUS ExpertCenter D5', 'Dell Vostro 3888']
  const cabinets = ['Корпус А', 'Корпус Б', 'Корпус В', 'Главный корпус']
  const out = []
  let inv = 60000
  for (const st of STATUSES) {
    const key = STATUS_KEY[st]
    const need = Math.max(0, target[key] - realByStatus[key])
    for (let i = 1; i <= need; i++) {
      const cls = classrooms[(i + out.length) % classrooms.length] || '312'
      inv += 1
      out.push({
        id: `demo-${key}-${i}`, demo: true,
        hostname: `PC-${cls}-${pad2(i)}`,
        inv: `ПК-00${inv}`,
        classroom: cls,
        cabinet: cabinets[i % cabinets.length],
        room: `Кабинет ${(i % 4) + 1}`,
        model: models[i % models.length],
        status: st,
        hw: { cpu: '—', ram: '—', os: '—' },
        services: [], openProblem: null, closedProblems: [],
      })
    }
  }
  return out
}

export default function ComputersPage({ machines, onOpen }) {
  const all = useMemo(() => [...machines, ...buildDemoMachines(machines)], [machines])
  const kpiTotal = DEMO_BY_STATUS.ok + DEMO_BY_STATUS.warn + DEMO_BY_STATUS.repair + DEMO_BY_STATUS.retired +
    machines.filter((m) => !['Исправен', 'Требует внимания', 'В ремонте', 'Списан'].includes(m.status)).length
  const [q, setQ] = useState('')
  const [cls, setCls] = useState('')
  const [status, setStatus] = useState('')
  const [svc, setSvc] = useState('') // '' | recent | older90 | none
  const [page, setPage] = useState(1)

  const today = new Date()
  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase()
    return all.filter((m) => {
      if (needle && ![m.hostname, m.inv, m.model].some((f) => f.toLowerCase().includes(needle))) return false
      if (cls && m.classroom !== cls) return false
      if (status && STATUS_KEY[m.status] !== status) return false
      const ls = lastServiceOf(m)
      if (svc === 'none' && ls) return false
      if (svc === 'recent' && (!ls || (today - new Date(ls.date)) / 864e5 > 30)) return false
      if (svc === 'older90' && (!ls || (today - new Date(ls.date)) / 864e5 <= 90)) return false
      return true
    })
  }, [all, q, cls, status, svc])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const cur = Math.min(page, pages)
  const rows = filtered.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE)

  const reset = () => { setQ(''); setCls(''); setStatus(''); setSvc(''); setPage(1) }
  const anyFilter = q || cls || status || svc

  return (
    <div className="space-y-4">
      <KpiCards machines={all} total={kpiTotal} statusFilter={status} setStatusFilter={(v) => { setStatus(v); setPage(1) }} />

      {/* Фильтры */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-3 flex flex-wrap items-center gap-2">
        <input
          value={q}
          onChange={(e) => { setQ(e.target.value); setPage(1) }}
          placeholder="Поиск: hostname, инв. номер, модель…"
          className="flex-1 min-w-[220px] text-sm border border-slate-300 rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-sky-200"
        />
        <select value={cls} onChange={(e) => { setCls(e.target.value); setPage(1) }}
          className="text-sm border border-slate-300 rounded-md px-2 py-1.5 bg-white">
          <option value="">Все классы</option>
          {classroomsOf(all).map((c) => <option key={c} value={c}>Класс {c}</option>)}
        </select>
        <select value={status} onChange={(e) => { setStatus(e.target.value); setPage(1) }}
          className="text-sm border border-slate-300 rounded-md px-2 py-1.5 bg-white">
          <option value="">Любое состояние</option>
          {STATUSES.map((s) => <option key={s} value={STATUS_KEY[s]}>{s}</option>)}
        </select>
        <select value={svc} onChange={(e) => { setSvc(e.target.value); setPage(1) }}
          className="text-sm border border-slate-300 rounded-md px-2 py-1.5 bg-white">
          <option value="">Обслуживание: любое</option>
          <option value="recent">За 30 дней</option>
          <option value="older90">Давнее (&gt; 90 дней)</option>
          <option value="none">Нет записей</option>
        </select>
        <button onClick={reset} disabled={!anyFilter}
          className="text-sm px-3 py-1.5 rounded-md border border-slate-300 hover:bg-slate-50 disabled:opacity-40">
          Сбросить
        </button>
      </div>

      {/* Таблица */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-wide text-slate-500 bg-slate-50 border-b border-slate-200">
              <th className="px-4 py-2.5 font-medium">Компьютер</th>
              <th className="px-4 py-2.5 font-medium">Инв. номер</th>
              <th className="px-4 py-2.5 font-medium">Класс</th>
              <th className="px-4 py-2.5 font-medium">Модель</th>
              <th className="px-4 py-2.5 font-medium">Состояние</th>
              <th className="px-4 py-2.5 font-medium">Обслуживание</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((m) => {
              const ls = lastServiceOf(m)
              return (
                <tr key={m.id} onClick={() => onOpen(m.id)}
                  className="border-b border-slate-100 last:border-0 hover:bg-sky-50/60 cursor-pointer">
                  <td className="px-4 py-2.5">
                    <div className="font-semibold text-slate-800">{m.hostname}</div>
                    <div className="text-xs text-slate-400">{m.cabinet} · {m.room}</div>
                  </td>
                  <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{m.inv}</td>
                  <td className="px-4 py-2.5">{m.classroom}</td>
                  <td className="px-4 py-2.5 text-slate-600">{m.model}</td>
                  <td className="px-4 py-2.5"><StatusBadge status={m.status} /></td>
                  <td className="px-4 py-2.5 text-xs text-slate-500">
                    {ls ? `${ls.date} · ${ls.type}` : <span className="text-slate-400 italic">нет записей</span>}
                  </td>
                </tr>
              )
            })}
            {rows.length === 0 && (
              <tr><td colSpan={6} className="px-4 py-10 text-center text-slate-400">Ничего не найдено. Измените фильтры.</td></tr>
            )}
          </tbody>
        </table>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-slate-200 bg-slate-50 text-xs text-slate-500">
          <span>
            Показано {filtered.length === 0 ? 0 : (cur - 1) * PAGE_SIZE + 1}–{Math.min(cur * PAGE_SIZE, filtered.length)} из {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(cur - 1)} disabled={cur === 1}
              className="px-2 py-1 rounded border border-slate-300 bg-white disabled:opacity-40">‹</button>
            {(() => {
              const list = []
              for (let p = 1; p <= pages; p++) {
                if (pages > 7 && p > 2 && p < pages - 1 && Math.abs(p - cur) > 1) {
                  if (!list.endsWith('…')) list.push('…')
                  continue
                }
                list.push(p)
              }
              return list.map((p, i) => p === '…' ? (
                <span key={`e${i}`} className="px-1 text-slate-400">…</span>
              ) : (
                <button key={p} onClick={() => setPage(p)}
                  className={`px-2.5 py-1 rounded border ${p === cur ? 'bg-sky-600 text-white border-sky-600' : 'bg-white border-slate-300 hover:bg-slate-100'}`}>
                  {p}
                </button>
              ))
            })()}
            <button onClick={() => setPage(cur + 1)} disabled={cur === pages}
              className="px-2 py-1 rounded border border-slate-300 bg-white disabled:opacity-40">›</button>
          </div>
        </div>
      </div>
    </div>
  )
}
