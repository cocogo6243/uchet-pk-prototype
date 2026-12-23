// Константы, мок-данные и слой localStorage для "УчетПК"

export const STATUSES = ['Исправен', 'Требует внимания', 'В ремонте', 'Списан']
export const STATUS_KEY = {
  'Исправен': 'ok',
  'Требует внимания': 'warn',
  'В ремонте': 'repair',
  'Списан': 'retired',
}
export const SERVICE_TYPES = [
  'Плановое ТО',
  'Диагностика',
  'Ремонт',
  'Замена комплектующих',
  'Чистка от пыли',
  'Обновление ПО',
]
export const ROLES = { ADMIN: 'SystemAdmin', EMPLOYEE: 'ITEmployee' }

const DB_KEY = 'uchetpk_db_v1'
const ROLE_KEY = 'uchetpk_role_v1'

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString().slice(0, 10)
}

function seedMachines() {
  return [
    {
      id: 'm1', hostname: 'PC-312-07', inv: 'ПК-004872', cabinet: 'Корпус А', room: 'Кабинет 3',
      classroom: '312', model: 'Dell OptiPlex 7090', status: 'Требует внимания',
      hw: { cpu: 'Intel Core i5-10500', ram: '16 ГБ', ssd: '512 ГБ', os: 'Windows 10 Pro' },
      openProblem: { title: 'Перегрев процессора, шум кулера', openedAt: daysAgo(6), description: 'Троттлинг под нагрузкой, требуется чистка и замена термопасты.' },
      closedProblems: [{ title: 'Не работал USB-порт на передней панели', closedAt: daysAgo(120), resolution: 'Замена переднего USB-хаба.' }],
      services: [
        { id: 's1', date: daysAgo(140), type: 'Плановое ТО', work: 'Чистка, замена термопасты', after: 'Исправен', performer: 'Иванов И.И.', issueId: null },
        { id: 's2', date: daysAgo(6), type: 'Диагностика', work: 'Замер температур, дефектовка системы охлаждения', after: 'Требует внимания', performer: 'Петров П.П.', issueId: null },
      ],
    },
    {
      id: 'm2', hostname: 'PC-312-08', inv: 'ПК-004873', cabinet: 'Корпус А', room: 'Кабинет 3',
      classroom: '312', model: 'Dell OptiPlex 7090', status: 'Исправен',
      hw: { cpu: 'Intel Core i5-10500', ram: '16 ГБ', ssd: '512 ГБ', os: 'Windows 10 Pro' },
      openProblem: null, closedProblems: [],
      services: [
        { id: 's3', date: daysAgo(30), type: 'Плановое ТО', work: 'Чистка, диагностика', after: 'Исправен', performer: 'Иванов И.И.', issueId: null },
      ],
    },
    {
      id: 'm3', hostname: 'PC-205-03', inv: 'ПК-005104', cabinet: 'Корпус Б', room: 'Кабинет 2',
      classroom: '205', model: 'HP ProDesk 400 G7', status: 'В ремонте',
      hw: { cpu: 'Intel Core i3-10100', ram: '8 ГБ', ssd: '256 ГБ', os: 'Windows 10 Pro' },
      openProblem: { title: 'Не включается, подозрение на БП', openedAt: daysAgo(3), description: 'Реакции на кнопку питания нет. Находится в мастерской.' },
      closedProblems: [],
      services: [
        { id: 's4', date: daysAgo(3), type: 'Диагностика', work: 'Проверка блоков питания и материнской платы', after: 'В ремонте', performer: 'Сидоров С.С.', issueId: null },
      ],
    },
    {
      id: 'm4', hostname: 'PC-205-04', inv: 'ПК-005105', cabinet: 'Корпус Б', room: 'Кабинет 2',
      classroom: '205', model: 'HP ProDesk 400 G7', status: 'Исправен',
      hw: { cpu: 'Intel Core i3-10100', ram: '8 ГБ', ssd: '256 ГБ', os: 'Windows 10 Pro' },
      openProblem: null, closedProblems: [], services: [],
    },
    {
      id: 'm5', hostname: 'PC-101-01', inv: 'ПК-004701', cabinet: 'Главный корпус', room: 'Кабинет 1',
      classroom: '101', model: 'Lenovo ThinkCentre M70q', status: 'Исправен',
      hw: { cpu: 'Intel Core i5-1135G7', ram: '16 ГБ', ssd: '512 ГБ', os: 'Windows 11 Pro' },
      openProblem: null,
      closedProblems: [{ title: 'Самопроизвольная перезагрузка', closedAt: daysAgo(45), resolution: 'Обновление BIOS и драйверов чипсета.' }],
      services: [
        { id: 's5', date: daysAgo(45), type: 'Обновление ПО', work: 'Обновление BIOS, драйверов', after: 'Исправен', performer: 'Петров П.П.', issueId: null },
      ],
    },
    {
      id: 'm6', hostname: 'PC-101-02', inv: 'ПК-004702', cabinet: 'Главный корпус', room: 'Кабинет 1',
      classroom: '101', model: 'Lenovo ThinkCentre M70q', status: 'Требует внимания',
      hw: { cpu: 'Intel Core i5-1135G7', ram: '16 ГБ', ssd: '512 ГБ', os: 'Windows 11 Pro' },
      openProblem: { title: 'Битые сектора SSD', openedAt: daysAgo(10), description: 'SMART предупреждает о переназначенных секторах, нужен план замены.' },
      closedProblems: [],
      services: [
        { id: 's6', date: daysAgo(10), type: 'Диагностика', work: 'Проверка SMART, резервное копирование данных', after: 'Требует внимания', performer: 'Иванов И.И.', issueId: null },
      ],
    },
    {
      id: 'm7', hostname: 'PC-418-05', inv: 'ПК-005318', cabinet: 'Корпус В', room: 'Кабинет 4',
      classroom: '418', model: 'ASUS ExpertCenter D5', status: 'Исправен',
      hw: { cpu: 'Intel Core i7-11700', ram: '32 ГБ', ssd: '1 ТБ', os: 'Windows 11 Pro' },
      openProblem: null, closedProblems: [],
      services: [
        { id: 's7', date: daysAgo(60), type: 'Чистка от пыли', work: 'Полная разборка и чистка', after: 'Исправен', performer: 'Сидоров С.С.', issueId: null },
      ],
    },
    {
      id: 'm8', hostname: 'PC-418-06', inv: 'ПК-005319', cabinet: 'Корпус В', room: 'Кабинет 4',
      classroom: '418', model: 'ASUS ExpertCenter D5', status: 'В ремонте',
      hw: { cpu: 'Intel Core i7-11700', ram: '32 ГБ', ssd: '1 ТБ', os: 'Windows 11 Pro' },
      openProblem: { title: 'Вышел из строя блок питания', openedAt: daysAgo(2), description: 'Замена БП, ожидание запчасти со склада.' },
      closedProblems: [], services: [],
    },
    {
      id: 'm9', hostname: 'PC-301-11', inv: 'ПК-004911', cabinet: 'Корпус А', room: 'Кабинет 3',
      classroom: '301', model: 'Acer Veriton X4650G', status: 'Списан',
      hw: { cpu: 'Intel Core i3-4130', ram: '4 ГБ', HDD: '500 ГБ', os: 'Windows 7 (не поддерживается)' },
      openProblem: null,
      closedProblems: [{ title: 'Моральное и физическое устаревание', closedAt: daysAgo(20), resolution: 'Списан по акту, утилизация.' }],
      services: [
        { id: 's8', date: daysAgo(20), type: 'Диагностика', work: 'Оценка целесообразности ремонта', after: 'Списан', performer: 'Иванов И.И.', issueId: null },
      ],
    },
    {
      id: 'm10', hostname: 'PC-301-12', inv: 'ПК-004912', cabinet: 'Корпус А', room: 'Кабинет 3',
      classroom: '301', model: 'Acer Veriton X4650G', status: 'Исправен',
      hw: { cpu: 'Intel Core i3-4130', ram: '8 ГБ', ssd: '240 ГБ', os: 'Windows 10 Pro' },
      openProblem: null, closedProblems: [],
      services: [
        { id: 's9', date: daysAgo(90), type: 'Замена комплектующих', work: 'Замена HDD на SSD, добавление RAM', after: 'Исправен', performer: 'Петров П.П.', issueId: null },
      ],
    },
    {
      id: 'm11', hostname: 'PC-210-02', inv: 'ПК-005210', cabinet: 'Корпус Б', room: 'Кабинет 2',
      classroom: '210', model: 'Dell Vostro 3888', status: 'Требует внимания',
      hw: { cpu: 'Intel Core i5-10400', ram: '8 ГБ', HDD: '1 ТБ', os: 'Windows 10 Pro' },
      openProblem: { title: 'Зависания при загрузке', openedAt: daysAgo(4), description: 'Предположительно деградация системного HDD.' },
      closedProblems: [], services: [],
    },
    {
      id: 'm12', hostname: 'PC-210-03', inv: 'ПК-005211', cabinet: 'Корпус Б', room: 'Кабинет 2',
      classroom: '210', model: 'Dell Vostro 3888', status: 'Исправен',
      hw: { cpu: 'Intel Core i5-10400', ram: '8 ГБ', HDD: '1 ТБ', os: 'Windows 10 Pro' },
      openProblem: null, closedProblems: [],
      services: [
        { id: 's10', date: daysAgo(7), type: 'Плановое ТО', work: 'Чистка, проверка контактов', after: 'Исправен', performer: 'Сидоров С.С.', issueId: null },
      ],
    },
  ]
}

export function loadDB() {
  try {
    const raw = localStorage.getItem(DB_KEY)
    if (raw) return JSON.parse(raw)
  } catch (e) { /* ignore */ }
  const db = { machines: seedMachines(), savedAt: new Date().toISOString() }
  saveDB(db)
  return db
}

export function saveDB(db) {
  db.savedAt = new Date().toISOString()
  localStorage.setItem(DB_KEY, JSON.stringify(db))
  return db
}

export function resetDB() {
  localStorage.removeItem(DB_KEY)
  return loadDB()
}

export function loadRole() {
  return localStorage.getItem(ROLE_KEY) || ROLES.ADMIN
}

export function saveRole(role) {
  localStorage.setItem(ROLE_KEY, role)
}

export function classroomsOf(machines) {
  return [...new Set(machines.map((m) => m.classroom))].sort()
}

export function lastServiceOf(m) {
  if (!m.services.length) return null
  return [...m.services].sort((a, b) => b.date.localeCompare(a.date))[0]
}

export function toCSV(machines) {
  const head = ['Hostname', 'Инв. номер', 'Класс', 'Модель', 'Состояние', 'Последнее обслуживание']
  const rows = machines.map((m) => {
    const ls = lastServiceOf(m)
    return [m.hostname, m.inv, m.classroom, m.model, m.status, ls ? `${ls.date} ${ls.type}` : '—']
  })
  return '\uFEFF' + [head, ...rows].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\n')
}

export function downloadCSV(filename, csv) {
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}
