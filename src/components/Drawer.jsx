import { STATUSES } from '../data.js'
import { StatusBadge } from './Status.jsx'

const HW_LABELS = { cpu: 'Процессор', ram: 'Память', ssd: 'SSD', HDD: 'HDD', os: 'ОС' }

export default function Drawer({ machine, onClose, onAddService }) {
  if (!machine) return null
  const retired = machine.status === 'Списан'
  const services = [...machine.services].sort((a, b) => b.date.localeCompare(a.date))

  return (
    <>
      <div className="fixed inset-0 bg-slate-900/30 z-30" onClick={onClose} />
      <aside className="fixed top-0 right-0 h-full w-[400px] max-w-full bg-white shadow-2xl z-40 flex flex-col border-l border-slate-200">
        {/* Шапка */}
        <div className="px-5 py-4 border-b border-slate-200 bg-navy-900 text-white">
          <div className="flex items-start justify-between">
            <div>
              <div className="text-lg font-semibold">{machine.hostname}</div>
              <div className="text-xs text-slate-300 mt-0.5 font-mono">{machine.inv}</div>
            </div>
            <button onClick={onClose} className="text-slate-300 hover:text-white text-xl leading-none px-1">×</button>
          </div>
          <div className="mt-2 flex items-center gap-2 flex-wrap text-xs text-slate-300">
            <StatusBadge status={machine.status} />
            <span>Класс {machine.classroom}</span>·<span>{machine.model}</span>·<span>{machine.cabinet}, {machine.room}</span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
          {/* Открытая проблема */}
          <section>
            <h3 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Открытая проблема</h3>
            {machine.openProblem ? (
              <div className="rounded-md border border-amber-200 bg-amber-50 p-3">
                <div className="text-sm font-medium text-amber-800">{machine.openProblem.title}</div>
                <div className="text-xs text-amber-700 mt-1">{machine.openProblem.description}</div>
                <div className="text-[11px] text-amber-600 mt-2">Открыта: {machine.openProblem.openedAt}</div>
              </div>
            ) : (
              <div className="text-sm text-slate-400 italic">Открытых проблем нет</div>
            )}
          </section>

          {/* Оборудование */}
          <section>
            <h3 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Оборудование</h3>
            <dl className="grid grid-cols-[110px_1fr] gap-y-1.5 text-sm">
              {Object.entries(machine.hw).map(([k, v]) => (
                <div key={k} className="contents">
                  <dt className="text-slate-500">{HW_LABELS[k] || k}</dt>
                  <dd className="text-slate-800">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* История обслуживания */}
          <section>
            <h3 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">История обслуживания</h3>
            {services.length ? (
              <ol className="space-y-2">
                {services.map((s) => (
                  <li key={s.id} className="rounded-md border border-slate-200 p-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-slate-800">{s.type}</span>
                      <span className="text-xs text-slate-400">{s.date}</span>
                    </div>
                    <div className="text-xs text-slate-600 mt-1">{s.work}</div>
                    <div className="text-[11px] text-slate-500 mt-1.5 flex items-center gap-2">
                      Состояние после: <StatusBadge status={s.after} /> · {s.performer}
                    </div>
                  </li>
                ))}
              </ol>
            ) : (
              <div className="text-sm text-slate-400 italic">Записей пока нет</div>
            )}
          </section>

          {/* Закрытые проблемы */}
          <section>
            <h3 className="text-xs uppercase tracking-wide text-slate-500 font-semibold mb-2">Закрытые проблемы</h3>
            {machine.closedProblems.length ? (
              <ul className="space-y-2">
                {machine.closedProblems.map((p, i) => (
                  <li key={i} className="rounded-md border border-slate-200 bg-slate-50 p-3">
                    <div className="text-sm text-slate-700 line-through decoration-slate-300">{p.title}</div>
                    <div className="text-xs text-slate-500 mt-1">{p.resolution}</div>
                    <div className="text-[11px] text-slate-400 mt-1">Закрыта: {p.closedAt}</div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-sm text-slate-400 italic">Нет закрытых проблем</div>
            )}
          </section>
        </div>

        {/* Футер */}
        <div className="border-t border-slate-200 p-4">
          <button
            onClick={() => onAddService(machine)}
            disabled={retired}
            title={retired ? 'Для списанного ПК обслуживание недоступно' : ''}
            className="w-full py-2 rounded-md bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 disabled:bg-slate-300 disabled:cursor-not-allowed"
          >
            {retired ? 'ПК списан — обслуживание заблокировано' : '+ Добавить обслуживание'}
          </button>
        </div>
      </aside>
    </>
  )
}
