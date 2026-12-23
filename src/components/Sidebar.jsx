import { ROLES } from '../data.js'

const NAV = [
  { id: 'computers', label: 'Компьютеры', icon: '🖥' },
  { id: 'classrooms', label: 'Компьютерные классы', icon: '🏫' },
  { id: 'maintenance', label: 'Обслуживание', icon: '🛠' },
  { id: 'problems', label: 'Проблемы', icon: '⚠' },
]

export default function Sidebar({ page, setPage, role, setRole }) {
  return (
    <aside className="w-60 shrink-0 bg-navy-900 text-slate-200 flex flex-col">
      <div className="h-[60px] flex items-center gap-2 px-4 border-b border-white/10">
        <span className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-300 grid place-items-center font-bold">У</span>
        <div>
          <div className="font-semibold text-white leading-tight">УчетПК</div>
          <div className="text-[11px] text-slate-400 leading-tight">Реестр техники вуза</div>
        </div>
      </div>

      <nav className="flex-1 py-3 space-y-1 px-2">
        {NAV.map((item) => (
          <button
            key={item.id}
            onClick={() => setPage(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors ${
              page === item.id
                ? 'bg-sky-600/25 text-white border-l-2 border-sky-400'
                : 'text-slate-300 hover:bg-white/5 border-l-2 border-transparent'
            }`}
          >
            <span className="w-5 text-center">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="px-2 pb-3 space-y-1 border-t border-white/10 pt-3">
        <button
          onClick={() => setPage('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm ${
            page === 'settings' ? 'bg-sky-600/25 text-white' : 'text-slate-300 hover:bg-white/5'
          }`}
        >
          <span className="w-5 text-center">⚙</span> Настройки
        </button>
        <div className="px-3 pt-2">
          <div className="text-[11px] uppercase tracking-wide text-slate-500 mb-1">Текущая роль</div>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full bg-navy-700 text-slate-200 text-xs rounded-md px-2 py-1.5 border border-white/10"
          >
            <option value={ROLES.ADMIN}>SystemAdmin</option>
            <option value={ROLES.EMPLOYEE}>ITEmployee</option>
          </select>
          <div className="mt-2 text-[11px] text-slate-500">
            {role === ROLES.ADMIN ? 'Полный доступ' : 'Без экспорта и добавления ПК'}
          </div>
        </div>
      </div>
    </aside>
  )
}
