import { useState } from 'react'
import { STATUSES, SERVICE_TYPES } from '../data.js'

export default function ServiceModal({ machine, onClose, onSave }) {
  const [form, setForm] = useState({
    date: new Date().toISOString().slice(0, 10),
    type: SERVICE_TYPES[0],
    work: '',
    after: machine.status === 'Требует внимания' ? 'Исправен' : machine.status,
    performer: '',
    closeIssue: !!machine.openProblem,
  })
  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }))
  const errorsValid = form.date && form.work.trim() && form.performer.trim()

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Новое обслуживание</h2>
          <span className="text-xs text-slate-400">{machine.hostname} · {machine.inv}</span>
        </div>

        <div className="px-5 py-4 space-y-3 text-sm">
          <label className="block">
            <span className="text-slate-600">Дата *</span>
            <input type="date" value={form.date} onChange={(e) => set('date', e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5" />
          </label>

          <label className="block">
            <span className="text-slate-600">Тип работ *</span>
            <select value={form.type} onChange={(e) => set('type', e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5 bg-white">
              {SERVICE_TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>

          <label className="block">
            <span className="text-slate-600">Выполненные работы *</span>
            <textarea rows={3} value={form.work} onChange={(e) => set('work', e.target.value)}
              placeholder="Например: замена термопасты, чистка системы охлаждения…"
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5 resize-none" />
          </label>

          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="text-slate-600">Состояние после *</span>
              <select value={form.after} onChange={(e) => set('after', e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5 bg-white">
                {STATUSES.filter((s) => s !== 'Списан').map((s) => <option key={s}>{s}</option>)}
              </select>
            </label>
            <label className="block">
              <span className="text-slate-600">Исполнитель *</span>
              <input value={form.performer} onChange={(e) => set('performer', e.target.value)}
                placeholder="ФИО" className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5" />
            </label>
          </div>

          {machine.openProblem && (
            <label className="flex items-start gap-2 rounded-md bg-amber-50 border border-amber-200 px-3 py-2 cursor-pointer">
              <input type="checkbox" checked={form.closeIssue} onChange={(e) => set('closeIssue', e.target.checked)}
                className="mt-0.5 accent-amber-600" />
              <span className="text-xs text-amber-800">
                Закрыть открытую проблему «{machine.openProblem.title}»
              </span>
            </label>
          )}
        </div>

        <div className="px-5 py-3.5 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1.5 rounded-md border border-slate-300 text-sm hover:bg-slate-50">
            Отмена
          </button>
          <button
            onClick={() => onSave(form)}
            disabled={!errorsValid}
            className="px-4 py-1.5 rounded-md bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            Сохранить запись
          </button>
        </div>
      </div>
    </div>
  )
}
