import { useMemo, useState } from 'react'
import {
  loadDB, saveDB, resetDB, loadRole, saveRole, toCSV, downloadCSV, ROLES,
} from './data.js'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import ComputersPage from './components/ComputersPage.jsx'
import Drawer from './components/Drawer.jsx'
import ServiceModal from './components/ServiceModal.jsx'
import { ClassroomsPage, MaintenancePage, ProblemsPage, SettingsPage } from './components/Pages.jsx'

export default function App() {
  const [db, setDb] = useState(() => loadDB())
  const [role, setRoleState] = useState(() => loadRole())
  const [page, setPage] = useState('computers')
  const [selectedId, setSelectedId] = useState(null)
  const [serviceFor, setServiceFor] = useState(null) // machine | 'new'

  const machines = db.machines
  const selected = machines.find((m) => m.id === selectedId) || null
  const dbSize = useMemo(() => Math.max(1, Math.round(JSON.stringify(db).length / 1024)), [db])

  const persist = (next) => { setDb(saveDB(next)) }
  const setRole = (r) => { setRoleState(r); saveRole(r) }

  const onExport = () => {
    if (role !== ROLES.ADMIN) return
    downloadCSV('uchetpk_machines.csv', toCSV(machines))
  }

  const onAddMachine = () => {
    if (role !== ROLES.ADMIN) return
    setServiceFor('new')
  }

  const saveMachine = (draft) => {
    const m = {
      id: 'm' + Date.now(),
      hostname: draft.hostname.trim(),
      inv: draft.inv.trim(),
      classroom: draft.classroom.trim(),
      cabinet: draft.cabinet.trim() || '—',
      room: draft.room.trim() || '—',
      model: draft.model.trim(),
      status: draft.status,
      hw: { cpu: draft.cpu, ram: draft.ram, os: draft.os },
      openProblem: null, closedProblems: [], services: [],
    }
    persist({ ...db, machines: [...machines, m] })
    setServiceFor(null)
    setSelectedId(m.id)
  }

  const saveService = (form) => {
    const next = machines.map((m) => {
      if (m.id !== serviceFor.id) return m
      const svc = {
        id: 's' + Date.now(), date: form.date, type: form.type,
        work: form.work.trim(), after: form.after, performer: form.performer.trim(), issueId: null,
      }
      let updated = { ...m, services: [...m.services, svc], status: form.after }
      if (form.closeIssue && m.openProblem) {
        updated = {
          ...updated,
          openProblem: null,
          closedProblems: [...m.closedProblems, {
            title: m.openProblem.title, closedAt: form.date, resolution: `Закрыта при обслуживании (${form.type}): ${form.work.trim()}`,
          }],
        }
      }
      return updated
    })
    persist({ ...db, machines: next })
    setServiceFor(null)
  }

  return (
    <div className="h-full flex">
      <Sidebar page={page} setPage={setPage} role={role} setRole={setRole} />

      <div className="flex-1 flex flex-col min-w-0">
        <Header
          page={page} role={role} savedAt={db.savedAt} dbSize={dbSize}
          onAdd={onAddMachine} onExport={onExport}
        />
        <main className="flex-1 overflow-y-auto p-5">
          {page === 'computers' && <ComputersPage machines={machines} onOpen={setSelectedId} />}
          {page === 'classrooms' && <ClassroomsPage machines={machines} onOpen={setSelectedId} />}
          {page === 'maintenance' && <MaintenancePage machines={machines} onOpen={setSelectedId} />}
          {page === 'problems' && <ProblemsPage machines={machines} onOpen={setSelectedId} />}
          {page === 'settings' && (
            <SettingsPage
              role={role} setRole={setRole} onExport={onExport}
              dbInfo={{ count: machines.length, size: dbSize, savedAt: db.savedAt }}
              onReset={() => persist(resetDB())}
            />
          )}
        </main>
        <footer className="px-5 py-2 border-t border-slate-200 bg-white text-[11px] text-slate-400">
          УчетПК 1.0 · Локальный реестр · Данные хранятся только в этом браузере (localStorage)
        </footer>
      </div>

      {/* Экран 2: drawer карточки ПК */}
      <Drawer
        machine={selected}
        onClose={() => setSelectedId(null)}
        onAddService={(m) => setServiceFor(m)}
      />

      {/* Экран 3: модалка нового обслуживания */}
      {serviceFor && serviceFor !== 'new' && (
        <ServiceModal machine={serviceFor} onClose={() => setServiceFor(null)} onSave={saveService} />
      )}

      {/* Модалка добавления ПК (только SystemAdmin) */}
      {serviceFor === 'new' && (
        <NewMachineModal onClose={() => setServiceFor(null)} onSave={saveMachine} />
      )}
    </div>
  )
}

function NewMachineModal({ onClose, onSave }) {
  const [f, setF] = useState({
    hostname: '', inv: '', classroom: '', model: '', status: 'Исправен',
    cabinet: '', room: '', cpu: '', ram: '', os: 'Windows 10 Pro',
  })
  const set = (k, v) => setF((p) => ({ ...p, [k]: v }))
  const valid = f.hostname.trim() && f.inv.trim() && f.classroom.trim() && f.model.trim()

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-slate-900/40 p-4" onClick={onClose}>
      <div className="w-full max-w-md bg-white rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="px-5 py-3.5 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-semibold text-slate-800">Новый компьютер</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 text-xl leading-none">×</button>
        </div>
        <div className="px-5 py-4 grid grid-cols-2 gap-3 text-sm">
          {[
            ['hostname', 'Hostname *', 'PC-312-09'], ['inv', 'Инв. номер *', 'ПК-004874'],
            ['classroom', 'Класс *', '312'], ['model', 'Модель *', 'Dell OptiPlex 7090'],
            ['cabinet', 'Корпус', 'Корпус А'], ['room', 'Помещение', 'Кабинет 3'],
            ['cpu', 'Процессор', 'Intel Core i5'], ['ram', 'Память', '16 ГБ'],
          ].map(([k, label, ph]) => (
            <label key={k} className="block">
              <span className="text-slate-600">{label}</span>
              <input value={f[k]} placeholder={ph} onChange={(e) => set(k, e.target.value)}
                className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5" />
            </label>
          ))}
          <label className="block">
            <span className="text-slate-600">Состояние</span>
            <select value={f.status} onChange={(e) => set('status', e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5 bg-white">
              {['Исправен', 'Требует внимания', 'В ремонте', 'Списан'].map((s) => <option key={s}>{s}</option>)}
            </select>
          </label>
          <label className="block">
            <span className="text-slate-600">ОС</span>
            <input value={f.os} onChange={(e) => set('os', e.target.value)}
              className="mt-1 w-full border border-slate-300 rounded-md px-3 py-1.5" />
          </label>
        </div>
        <div className="px-5 py-3.5 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-1.5 rounded-md border border-slate-300 text-sm hover:bg-slate-50">Отмена</button>
          <button onClick={() => onSave(f)} disabled={!valid}
            className="px-4 py-1.5 rounded-md bg-sky-600 text-white text-sm font-medium hover:bg-sky-700 disabled:opacity-40">
            Добавить
          </button>
        </div>
      </div>
    </div>
  )
}
