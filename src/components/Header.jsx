import { ROLES } from '../data.js'

const TITLES = {
  computers: 'Компьютеры',
  classrooms: 'Компьютерные классы',
  maintenance: 'Обслуживание',
  problems: 'Проблемы',
  settings: 'Настройки',
}

export default function Header({ page, role, savedAt, onAdd, onExport, dbSize }) {
  const isAdmin = role === ROLES.ADMIN
  return (
    <header className="h-[60px] shrink-0 bg-white border-b border-slate-200 flex items-center gap-4 px-5">
      <div className="text-sm text-slate-500 min-w-0">
        <span className="text-slate-400">УчетПК</span>
        <span className="mx-1.5 text-slate-300">/</span>
        <span className="font-semibold text-slate-800">{TITLES[page]}</span>
      </div>

      <div className="ml-auto flex items-center gap-3">
        <button
          onClick={onAdd}
          disabled={!isAdmin}
          title={isAdmin ? '' : 'Доступно только SystemAdmin'}
          className="text-sm px-3 py-1.5 rounded-md bg-sky-600 text-white hover:bg-sky-700 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          + Добавить компьютер
        </button>
        <button
          onClick={onExport}
          disabled={!isAdmin}
          title={isAdmin ? '' : 'Доступно только SystemAdmin'}
          className="text-sm px-3 py-1.5 rounded-md border border-slate-300 bg-white hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Экспорт
        </button>
        <div className="flex items-center gap-2 text-xs text-slate-500 border-l border-slate-200 pl-3">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <div className="leading-tight">
            <div>localStorage</div>
            <div>{savedAt ? new Date(savedAt).toLocaleTimeString('ru-RU') : '—'} · {dbSize} КБ</div>
          </div>
        </div>
        <div className="hidden xl:block text-[11px] text-slate-400">УчетПК 1.0 · Локальный реестр</div>
      </div>
    </header>
  )
}
