import { classroomsOf, lastServiceOf } from '../data.js'
import { StatusBadge } from './Status.jsx'

export function ClassroomsPage({ machines, onOpen }) {
  const groups = classroomsOf(machines).map((c) => {
    const list = machines.filter((m) => m.classroom === c)
    return {
      classroom: c,
      list,
      problems: list.filter((m) => m.openProblem).length,
      cabinets: [...new Set(list.map((m) => m.cabinet))],
    }
  })
  return (
    <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
      {groups.map((g) => (
        <div key={g.classroom} className="bg-white rounded-lg border border-slate-200 shadow-sm p-4">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-slate-800">Класс {g.classroom}</h3>
            <span className={`text-xs px-2 py-0.5 rounded-full ${g.problems ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
              {g.problems ? `Проблем: ${g.problems}` : 'Без проблем'}
            </span>
          </div>
          <div className="text-xs text-slate-400 mt-0.5">{g.cabinets.join(', ')} · ПК: {g.list.length}</div>
          <ul className="mt-3 space-y-1.5">
            {g.list.map((m) => (
              <li key={m.id}>
                <button onClick={() => onOpen(m.id)}
                  className="w-full flex items-center justify-between text-sm px-2 py-1.5 rounded hover:bg-slate-50">
                  <span className="font-mono text-xs text-slate-600">{m.hostname}</span>
                  <StatusBadge status={m.status} />
                </button>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

export function MaintenancePage({ machines, onOpen }) {
  const entries = machines
    .flatMap((m) => m.services.map((s) => ({ ...s, machine: m })))
    .sort((a, b) => b.date.localeCompare(a.date))
  return (
    <div className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-xs uppercase tracking-wide text-slate-500 bg-slate-50 border-b border-slate-200">
            <th className="px-4 py-2.5">Дата</th><th className="px-4 py-2.5">Компьютер</th>
            <th className="px-4 py-2.5">Тип</th><th className="px-4 py-2.5">Работы</th>
            <th className="px-4 py-2.5">После</th><th className="px-4 py-2.5">Исполнитель</th>
          </tr>
        </thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.machine.id + e.id} onClick={() => onOpen(e.machine.id)} className="border-b border-slate-100 hover:bg-sky-50/60 cursor-pointer">
              <td className="px-4 py-2.5 text-slate-500 whitespace-nowrap">{e.date}</td>
              <td className="px-4 py-2.5 font-medium">{e.machine.hostname}</td>
              <td className="px-4 py-2.5">{e.type}</td>
              <td className="px-4 py-2.5 text-slate-600">{e.work}</td>
              <td className="px-4 py-2.5"><StatusBadge status={e.after} /></td>
              <td className="px-4 py-2.5 text-slate-600">{e.performer}</td>
            </tr>
          ))}
          {!entries.length && <tr><td colSpan={6} className="px-4 py-8 text-center text-slate-400">Нет записей</td></tr>}
        </tbody>
      </table>
    </div>
  )
}

export function ProblemsPage({ machines, onOpen }) {
  const open = machines.filter((m) => m.openProblem)
  const closed = machines.flatMap((m) => m.closedProblems.map((p) => ({ ...p, machine: m })))
    .sort((a, b) => b.closedAt.localeCompare(a.closedAt))
  return (
    <div className="space-y-6">
      <section>
        <h3 className="font-semibold text-slate-800 mb-2">Открытые проблемы ({open.length})</h3>
        <div className="grid md:grid-cols-2 gap-3">
          {open.map((m) => (
            <button key={m.id} onClick={() => onOpen(m.id)}
              className="text-left bg-white rounded-lg border border-amber-200 shadow-sm p-4 hover:border-amber-400">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-800">{m.openProblem.title}</span>
                <StatusBadge status={m.status} />
              </div>
              <div className="text-xs text-slate-500 mt-1">{m.hostname} · класс {m.classroom} · открыта {m.openProblem.openedAt}</div>
              <div className="text-xs text-slate-600 mt-2">{m.openProblem.description}</div>
            </button>
          ))}
          {!open.length && <div className="text-sm text-slate-400 italic">Открытых проблем нет</div>}
        </div>
      </section>
      <section>
        <h3 className="font-semibold text-slate-800 mb-2">Закрытые проблемы ({closed.length})</h3>
        <ul className="space-y-2">
          {closed.map((p, i) => (
            <li key={i} className="bg-white rounded-lg border border-slate-200 shadow-sm px-4 py-2.5 text-sm flex items-center justify-between">
              <span className="text-slate-600">{p.title} <span className="text-slate-400">· {p.machine.hostname}</span></span>
              <span className="text-xs text-slate-400">{p.closedAt}</span>
            </li>
          ))}
          {!closed.length && <li className="text-sm text-slate-400 italic">Нет закрытых проблем</li>}
        </ul>
      </section>
    </div>
  )
}

export function SettingsPage({ role, setRole, dbInfo, onReset, onExport }) {
  return (
    <div className="max-w-xl space-y-4">
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
        <h3 className="font-semibold text-slate-800 mb-3">Роль пользователя</h3>
        <div className="flex gap-2">
          {['SystemAdmin', 'ITEmployee'].map((r) => (
            <button key={r} onClick={() => setRole(r)}
              className={`px-4 py-2 rounded-md text-sm border ${role === r ? 'bg-navy-900 text-white border-navy-900' : 'border-slate-300 hover:bg-slate-50'}`}>
              {r}
            </button>
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-3">
          ITEmployee: просмотр и обслуживание без экспорта CSV и добавления новых ПК.
        </p>
      </div>
      <div className="bg-white rounded-lg border border-slate-200 shadow-sm p-5">
        <h3 className="font-semibold text-slate-800 mb-3">Локальная база данных</h3>
        <div className="text-sm text-slate-600 space-y-1">
          <div>Записей ПК: <b>{dbInfo.count}</b></div>
          <div>Размер: <b>{dbInfo.size} КБ</b></div>
          <div>Последнее сохранение: <b>{dbInfo.savedAt ? new Date(dbInfo.savedAt).toLocaleString('ru-RU') : '—'}</b></div>
        </div>
        <div className="flex gap-2 mt-4">
          <button onClick={onExport} disabled={role !== 'SystemAdmin'}
            className="px-4 py-2 rounded-md border border-slate-300 text-sm hover:bg-slate-50 disabled:opacity-40">
            Экспорт CSV
          </button>
          <button onClick={onReset}
            className="px-4 py-2 rounded-md border border-red-300 text-red-600 text-sm hover:bg-red-50">
            Сбросить к демо-данным
          </button>
        </div>
      </div>
    </div>
  )
}
