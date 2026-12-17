'use strict';

/* ================= Настройки ================= */
const CONFIG = {
  DUE_HOUR: 21,          // срок возврата: сегодня до 21:00
  ROOMS_PER_FLOOR: 25,   // количество кабинетов на каждом этаже
  ADMIN_LOGIN: 'admin',
  ADMIN_PASSWORD: 'k7m9x2',
  REQUIRE_PIN: false,    // true — дополнительно спрашивать PIN (безопаснее)
  // Для реального бокса укажите адрес сервера. Пока null — работает демо-режим.
  API_URL: null,         // например 'https://keys.university.kz/api'
};
const STORE_KEY = 'keybox-v3';
const THEME_KEY = 'keybox-theme';
const LANG_KEY = 'keybox-lang';
const DECOR_KEY = 'keybox-decor';

/* ================= Переводы (RU / ҚАЗ) ================= */
const I18N = {
  ru: {
    pageTitle: 'Выдача ключей от аудиторий',
    brandTitle: 'Ключи от аудиторий',
    brandSub: 'Учёт и выдача ключей',
    adminBtn: 'Администратор',
    toKeysBtn: 'К выдаче ключей',
    themeDarkTitle: 'Тёмная тема',
    themeDarkAria: 'Включить тёмную тему',
    themeLightTitle: 'Светлая тема',
    themeLightAria: 'Включить светлую тему',
    decorOnBtn: '🎄 Оформление: вкл',
    decorOffBtn: '🎄 Оформление: выкл',
    decorEnabledToast: 'Новогоднее оформление включено',
    decorDisabledToast: 'Новогоднее оформление отключено',

    loginTitle: 'Вход преподавателя',
    loginDesc: 'Выберите своё ФИО, чтобы взять или вернуть ключ от аудитории.',
    fioLabel: 'Введите ваше ФИО',
    fioPlaceholder: 'Введите ваше имя',
    pinLabel: 'PIN-код',
    continueBtn: 'Продолжить',
    loginHint: 'Начните вводить фамилию и выберите себя из списка.',

    errNotFound: 'Вас нет в базе преподавателей. Доступ заблокирован, обратитесь к администратору.',
    errMultiple: 'Найдено несколько человек. Введите ФИО полностью, с отчеством.',
    errBlocked: 'Доступ заблокирован администратором.',
    errWrongPin: 'Неверный PIN.',

    teacherRole: 'Преподаватель',
    logoutBtn: 'Выйти',
    onHandTitle: 'У вас на руках',
    duePrefix: 'вернуть до',
    overdueSuffix: 'просрочено',
    returnBtn: 'Вернуть',
    takeBtn: 'Взять',
    openingBtn: 'Открываем…',
    boxHint: 'Выберите этаж или найдите аудиторию по номеру',
    searchPlaceholder: 'Номер аудитории (например, 204)',
    allFloors: 'Все',
    floorSuffix: 'этаж',
    freeCount: 'свободно',
    noRoomFound: 'Такой аудитории нет. Проверьте номер.',

    filterAll: 'Все',
    cellLabel: 'яч.',
    stLate: '! просрочен',
    stMine: '● у вас',
    stOut: '● занят',
    stFree: '✓ свободен',
    holderYou: 'вы',
    holderUnknown: '?',
    untilPrefix: 'до',

    legendFree: 'Свободен',
    legendOut: 'Занят',
    legendLate: 'Просрочен',

    adminLoginTitle: 'Панель администратора',
    adminLoginDesc: 'Введите логин и пароль администратора.',
    loginField: 'Логин',
    loginFieldPh: 'Введите логин',
    passField: 'Пароль',
    passFieldPh: 'Введите пароль',
    enterBtn: 'Войти',
    wrongAdminCreds: 'Неверный логин или пароль.',

    adminDashboardTitle: 'Панель управления',
    adminDashboardHint: 'Состояние бокса, список преподавателей, блокировки и журнал событий',
    statIssued: 'ключей выдано',
    statInBox: 'в боксе',
    statLate: 'просрочено',
    statBlocked: 'заблокировано',

    exportJsonBtn: 'Бэкап JSON',
    importJsonBtn: 'Импорт JSON',
    resetDemoBtn: 'Сброс данных',
    confirmResetDemo: 'Сбросить все данные (преподаватели, ключи, журнал) к начальному состоянию?',
    backupImportedToast: 'База успешно восстановлена из JSON.',
    backupErrorToast: 'Ошибка чтения JSON-файла.',
    resetDoneToast: 'Данные сброшены.',

    tabTeachers: 'Преподаватели',
    tabKeys: 'Ключи',
    tabBlocked: 'Блокировки',
    tabLog: 'Журнал',

    teachersHint: 'Управление доступом и добавление сотрудников',
    teacherFilterPh: 'Поиск по ФИО или кафедре',
    thFio: 'ФИО',
    thDept: 'Кафедра',
    thStatus: 'Статус',
    stBlocked: 'заблокирован',
    stActive: 'активен',
    unblockBtn: 'Разблокировать',
    blockBtn: 'Блок',
    deleteBtn: 'Удалить',
    confirmBlock: (name) => `Заблокировать «${name}»?`,
    confirmDelete: (name) => `Удалить «${name}» из базы?`,
    hasActiveKeyToast: 'У преподавателя есть ключ на руках.',

    addNamePh: 'ФИО преподавателя',
    addDeptPh: 'Кафедра',
    addPinPh: 'PIN (необязательно)',
    addBtn: 'Добавить',
    csvLabel: 'Импорт CSV (ФИО;Кафедра;PIN)',
    csvAddedToast: (n) => `Добавлено преподавателей: ${n}`,

    keysStateTitle: 'Состояние ключей и ячеек',
    keysStateHint: 'Ручное открытие ячеек и контроль просрочек',
    thRoom: 'Ауд.',
    thCell: 'Ячейка',
    inBoxText: 'в боксе',
    openBtn: 'Открыть',
    overdueTitle: 'Просроченные ключи',
    noOverdueText: 'Просрочек нет.',
    overdueItem: (room, name, due) => `Ауд. ${room} — ${name}, срок был ${due}`,

    blockedTitle: 'Заблокированные попытки входа',
    blockedHint: 'Пользователи, которых нет в базе преподавателей',
    thAttempts: 'Попыток',
    thLast: 'Последняя',
    addToDbBtn: 'Добавить в базу',
    clearBlockBtn: 'Снять',

    logTitle: 'Журнал событий',
    logHint: 'История входов, выдачи, возвратов и действий администратора',
    exportCsvBtn: 'Скачать CSV',
    logFilterPh: 'Поиск по журналу (имя, аудитория, событие)',
    thTime: 'Время',
    thEvent: 'Событие',
    csvHeaderTime: 'Время',
    csvHeaderEvent: 'Событие',

    doneBtn: 'Готово',
    moreKeyBtn: 'Ещё ключ',
    yesBtn: 'Да',
    noBtn: 'Отмена',

    alreadyIssuedToast: 'Этот ключ уже выдан.',
    boxNotAnswering: 'Бокс не ответил',
    cellOpenErrToast: (msg) => `Ячейка не открылась: ${msg}`,
    takeKeyTitle: 'Заберите ключ',
    cellText: (cell) => `Ячейка ${cell}`,
    takeKeyDesc: (room, due) => `Аудитория ${room}. Вернуть до ${due}.`,
    putKeyTitle: 'Положите ключ',
    putKeyDesc: (room) => `Аудитория ${room}. Закройте дверцу после этого.`,

    logAutoBlock: (input) => `Автоблокировка: «${input}» нет в базе`,
    logLogin: (name) => `Вход: ${name}`,
    logIssue: (room, name) => `Выдан ключ ${room}: ${name}`,
    logReturn: (room, name) => `Возврат ключа ${room}: ${name}`,
    logCellErr: (cell) => `Ошибка открытия ячейки ${cell}`,
    logToggleBlock: (blocked, name) => `Админ: ${blocked ? 'блокировка' : 'разблокировка'} ${name}`,
    logDeleteTeacher: (name) => `Админ: удалён ${name}`,
    logManualOpen: (cell) => `Админ: ручное открытие ячейки ${cell}`,
    logAddedTeacher: (name) => `Админ: добавлен ${name}`,
    logCsvImport: (n) => `Админ: импорт CSV, добавлено ${n}`,
    logAddedFromBlocked: (name) => `Админ: ${name} добавлен в базу`,
    logClearedBlocked: (name) => `Админ: снята блокировка с «${name}»`,
  },

  kk: {
    pageTitle: 'Аудитория кілттерін беру',
    brandTitle: 'Аудитория кілттері',
    brandSub: 'Кілттерді есепке алу және беру',
    adminBtn: 'Әкімші',
    toKeysBtn: 'Кілт беруге өту',
    themeDarkTitle: 'Қараңғы тақырып',
    themeDarkAria: 'Қараңғы тақырыпты қосу',
    themeLightTitle: 'Жарық тақырып',
    themeLightAria: 'Жарық тақырыпты қосу',
    decorOnBtn: '🎄 Безендіру: қосулы',
    decorOffBtn: '🎄 Безендіру: өшірулі',
    decorEnabledToast: 'Жаңажылдық безендіру қосылды',
    decorDisabledToast: 'Жаңажылдық безендіру өшірілді',

    loginTitle: 'Оқытушының кіруі',
    loginDesc: 'Аудитория кілтін алу немесе өткізу үшін Т.А.Ә. таңдаңыз.',
    fioLabel: 'Т.А.Ә. енгізіңіз',
    fioPlaceholder: 'Аты-жөніңізді енгізіңіз',
    pinLabel: 'PIN-код',
    continueBtn: 'Жалғастыру',
    loginHint: 'Тегіңізді тере бастаңыз және тізімнен өзіңізді таңдаңыз.',

    errNotFound: 'Сіз оқытушылар базасында жоқсыз. Кіру бұғатталды, әкімшіге хабарласыңыз.',
    errMultiple: 'Бірнеше адам табылды. Т.А.Ә. толық енгізіңіз.',
    errBlocked: 'Кіру әкімші тарапынан бұғатталған.',
    errWrongPin: 'PIN қате.',

    teacherRole: 'Оқытушы',
    logoutBtn: 'Шығу',
    onHandTitle: 'Қолыңыздағы кілттер',
    duePrefix: 'қайтару мерзімі:',
    overdueSuffix: 'мерзімі өтті',
    returnBtn: 'Қайтару',
    takeBtn: 'Алу',
    openingBtn: 'Ашылуда…',
    boxHint: 'Қабатты таңдаңыз немесе аудитория нөмірі бойынша іздеңіз',
    searchPlaceholder: 'Аудитория нөмірі (мысалы, 204)',
    allFloors: 'Барлығы',
    floorSuffix: 'қабат',
    freeCount: 'бос',
    noRoomFound: 'Мұндай аудитория жоқ. Нөмірді тексеріңіз.',

    filterAll: 'Барлығы',
    cellLabel: 'ұя.',
    stLate: '! мерзімі өтті',
    stMine: '● сізде',
    stOut: '● бос емес',
    stFree: '✓ бос',
    holderYou: 'сіз',
    holderUnknown: '?',
    untilPrefix: 'дейін',

    legendFree: 'Бос',
    legendOut: 'Бос емес',
    legendLate: 'Мерзімі өтті',

    adminLoginTitle: 'Әкімші панелі',
    adminLoginDesc: 'Әкімші логині мен құпиясөзін енгізіңіз.',
    loginField: 'Логин',
    loginFieldPh: 'Логинді енгізіңіз',
    passField: 'Құпиясөз',
    passFieldPh: 'Құпиясөзді енгізіңіз',
    enterBtn: 'Кіру',
    wrongAdminCreds: 'Логин немесе құпиясөз қате.',

    adminDashboardTitle: 'Басқару панелі',
    adminDashboardHint: 'Бокс күйі, оқытушылар тізімі, бұғаттаулар және оқиғалар журналы',
    statIssued: 'кілт берілді',
    statInBox: 'бокста',
    statLate: 'мерзімі өтті',
    statBlocked: 'бұғатталды',

    exportJsonBtn: 'JSON резерв',
    importJsonBtn: 'JSON импорт',
    resetDemoBtn: 'Деректерді тазарту',
    confirmResetDemo: 'Барлық деректерді бастапқы күйге қайтару керек пе?',
    backupImportedToast: 'База JSON файлынан сәтті қалпына келтірілді.',
    backupErrorToast: 'JSON файлын оқу қатесі.',
    resetDoneToast: 'Деректер тазартылды.',

    tabTeachers: 'Оқытушылар',
    tabKeys: 'Кілттер',
    tabBlocked: 'Бұғаттаулар',
    tabLog: 'Журнал',

    teachersHint: 'Қолжетімділікті басқару және қызметкер қосу',
    teacherFilterPh: 'Т.А.Ә. немесе кафедра бойынша іздеу',
    thFio: 'Т.А.Ә.',
    thDept: 'Кафедра',
    thStatus: 'Күйі',
    stBlocked: 'бұғатталған',
    stActive: 'белсенді',
    unblockBtn: 'Бұғатты алу',
    blockBtn: 'Бұғаттау',
    deleteBtn: 'Өшіру',
    confirmBlock: (name) => `«${name}» бұғатталсын ба?`,
    confirmDelete: (name) => `«${name}» базадан өшірілсін бе?`,
    hasActiveKeyToast: 'Оқытушының қолында кілт бар.',

    addNamePh: 'Оқытушының Т.А.Ә.',
    addDeptPh: 'Кафедра',
    addPinPh: 'PIN (міндетті емес)',
    addBtn: 'Қосу',
    csvLabel: 'CSV импорттау (Т.А.Ә.;Кафедра;PIN)',
    csvAddedToast: (n) => `Қосылған оқытушылар: ${n}`,

    keysStateTitle: 'Кілттер мен ұяшықтар күйі',
    keysStateHint: 'Ұяшықтарды қолмен ашу және мерзімі өткендерді бақылау',
    thRoom: 'Ауд.',
    thCell: 'Ұяшық',
    inBoxText: 'бокста',
    openBtn: 'Ашу',
    overdueTitle: 'Мерзімі өткен кілттер',
    noOverdueText: 'Мерзімі өткен кілттер жоқ.',
    overdueItem: (room, name, due) => `Ауд. ${room} — ${name}, мерзімі ${due} дейін еді`,

    blockedTitle: 'Бұғатталған кіру әрекеттері',
    blockedHint: 'Оқытушылар базасында жоқ пайдаланушылар',
    thAttempts: 'Әрекет',
    thLast: 'Соңғысы',
    addToDbBtn: 'Базаға қосу',
    clearBlockBtn: 'Алып тастау',

    logTitle: 'Оқиғалар журналы',
    logHint: 'Кіру, беру, қайтару және әкімші әрекеттерінің тарихы',
    exportCsvBtn: 'CSV жүктеу',
    logFilterPh: 'Журналдан іздеу (аты, аудитория, оқиға)',
    thTime: 'Уақыты',
    thEvent: 'Оқиға',
    csvHeaderTime: 'Уақыты',
    csvHeaderEvent: 'Оқиға',

    doneBtn: 'Дайын',
    moreKeyBtn: 'Тағы кілт',
    yesBtn: 'Иә',
    noBtn: 'Болдырмау',

    alreadyIssuedToast: 'Бұл кілт беріліп қойған.',
    boxNotAnswering: 'Бокс жауап бермеді',
    cellOpenErrToast: (msg) => `Ұяшық ашылмады: ${msg}`,
    takeKeyTitle: 'Кілтті алыңыз',
    cellText: (cell) => `Ұяшық ${cell}`,
    takeKeyDesc: (room, due) => `Аудитория ${room}. ${due} дейін қайтару қажет.`,
    putKeyTitle: 'Кілтті салыңыз',
    putKeyDesc: (room) => `Аудитория ${room}. Салып болған соң есігін жабыңыз.`,

    logAutoBlock: (input) => `Автобұғаттау: «${input}» базада жоқ`,
    logLogin: (name) => `Кіру: ${name}`,
    logIssue: (room, name) => `Кілт берілді ${room}: ${name}`,
    logReturn: (room, name) => `Кілт қайтарылды ${room}: ${name}`,
    logCellErr: (cell) => `${cell} ұяшығын ашу қатесі`,
    logToggleBlock: (blocked, name) => `Әкімші: ${blocked ? 'бұғатталды' : 'бұғат алынды'} — ${name}`,
    logDeleteTeacher: (name) => `Әкімші: өшірілді — ${name}`,
    logManualOpen: (cell) => `Әкімші: ${cell} ұяшығын қолмен ашу`,
    logAddedTeacher: (name) => `Әкімші: қосылды — ${name}`,
    logCsvImport: (n) => `Әкімші: CSV импорты, қосылғаны ${n}`,
    logAddedFromBlocked: (name) => `Әкімші: ${name} базаға қосылды`,
    logClearedBlocked: (name) => `Әкімші: «${name}» бұғаты алынды`,
  },
};

/* ================= Данные ================= */
const seed = () => ({
  teachers: [
    { id: 1, name: 'Маратұлы А.', dept: '', pin: '', blocked: false },
    { id: 2, name: 'Турмуханова Г.Б.', dept: '', pin: '', blocked: false },
    { id: 3, name: 'Байтемирова Н.Б.', dept: '', pin: '', blocked: false },
    { id: 4, name: 'Құдабаева Д.Қ.', dept: '', pin: '', blocked: false },
  ],
  keys: Array.from({ length: 4 * CONFIG.ROOMS_PER_FLOOR }, (_, i) => ({
    id: i + 1,
    room: String((Math.floor(i / CONFIG.ROOMS_PER_FLOOR) + 1) * 100 + (i % CONFIG.ROOMS_PER_FLOOR) + 1),
    cell: i + 1,
    status: 'in_box',
  })),
  loans: [],
  log: [],
  blocked: [],
});

let state = load();
let user = null;
let busy = false;
let busyCell = null;
let openCellNo = null;
let floor = 0;
let query = '';
let statusFilter = 'all';
let adminTab = 'teachers';
let theme = loadTheme();
let lang = loadLang();
let decorEnabled = loadDecor();

function load() {
  try { return JSON.parse(localStorage.getItem(STORE_KEY)) || seed(); }
  catch { return seed(); }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch { /* ignore */ }
}

function loadTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

function loadLang() {
  try {
    const saved = localStorage.getItem(LANG_KEY);
    return saved === 'kk' ? 'kk' : 'ru';
  } catch {
    return 'ru';
  }
}

function loadDecor() {
  try {
    const saved = localStorage.getItem(DECOR_KEY);
    return saved === null ? true : saved === 'true';
  } catch {
    return true;
  }
}

function tr(key, ...args) {
  const dict = I18N[lang] || I18N.ru;
  const val = dict[key] ?? I18N.ru[key] ?? key;
  return typeof val === 'function' ? val(...args) : val;
}

/* ================= Утилиты ================= */
const $ = (s) => document.querySelector(s);
const locale = () => (lang === 'kk' ? 'kk-KZ' : 'ru-RU');
const fmt = (ts) => ts ? new Date(ts).toLocaleString(locale(), { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }) : '—';
const nextId = (arr) => arr.reduce((m, x) => Math.max(m, x.id), 0) + 1;
const norm = (s) => s.trim().toLowerCase().replace(/ё/g, 'е').split(/\s+/).sort().join(' ');
const dueToday = () => { const d = new Date(); d.setHours(CONFIG.DUE_HOUR, 0, 0, 0); return d.getTime(); };

function el(tag, attrs = {}, ...kids) {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') n.className = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2), v);
    else if (v !== false && v != null) n.setAttribute(k, v);
  }
  for (const kid of kids.flat()) n.append(kid instanceof Node ? kid : document.createTextNode(kid ?? ''));
  return n;
}

function applyTheme(nextTheme) {
  theme = nextTheme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', theme);
  const btn = $('#themeToggle');
  if (btn) {
    const isDark = theme === 'dark';
    btn.textContent = isDark ? '☀️' : '🌙';
    btn.title = isDark ? tr('themeLightTitle') : tr('themeDarkTitle');
    btn.setAttribute('aria-label', isDark ? tr('themeLightAria') : tr('themeDarkAria'));
  }
  try { localStorage.setItem(THEME_KEY, theme); } catch { /* ignore */ }
}

function applyDecor(enabled) {
  decorEnabled = Boolean(enabled);
  document.body.classList.toggle('no-decor', !decorEnabled);
  document.querySelectorAll('[data-decor-toggle]').forEach((btn) => {
    btn.textContent = decorEnabled ? tr('decorOnBtn') : tr('decorOffBtn');
    btn.classList.toggle('active-decor', decorEnabled);
  });
  try { localStorage.setItem(DECOR_KEY, String(decorEnabled)); } catch { /* ignore */ }
  if (decorEnabled) refreshSnowDrifts();
}

function toggleDecor(notify = true) {
  applyDecor(!decorEnabled);
  if (notify) toast(decorEnabled ? tr('decorEnabledToast') : tr('decorDisabledToast'));
}

function applyStaticTranslations() {
  document.documentElement.lang = lang === 'kk' ? 'kk' : 'ru';
  document.title = tr('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach((node) => {
    node.textContent = tr(node.dataset.i18n);
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach((node) => {
    node.placeholder = tr(node.dataset.i18nPlaceholder);
  });

  const adminToggle = $('#adminToggle');
  if (adminToggle) {
    const showAdmin = !$('#adminView')?.hidden;
    adminToggle.textContent = showAdmin ? tr('toKeysBtn') : tr('adminBtn');
  }

  $('#langRu')?.classList.toggle('active', lang === 'ru');
  $('#langKk')?.classList.toggle('active', lang === 'kk');
  applyTheme(theme);
  applyDecor(decorEnabled);
}

function setLang(nextLang) {
  lang = nextLang === 'kk' ? 'kk' : 'ru';
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* ignore */ }
  applyStaticTranslations();
  render();
}

let toastTimer;
function toast(text) {
  const tNode = $('#toast');
  tNode.textContent = text; tNode.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (tNode.hidden = true), 3500);
}

function addLog(text) {
  state.log.unshift({ t: Date.now(), text });
  state.log = state.log.slice(0, 500);
}

function confirmBox(text) {
  return new Promise((resolve) => {
    $('#confirmText').textContent = text;
    $('#confirm').hidden = false;
    const finish = (v) => { $('#confirm').hidden = true; resolve(v); };
    $('#confirmYes').onclick = () => finish(true);
    $('#confirmNo').onclick = () => finish(false);
  });
}

/* ================= Логика ================= */
const openLoan = (keyId) => state.loans.find((l) => l.keyId === keyId && !l.returnedAt);
const myLoans = () => state.loans.filter((l) => l.teacherId === user.id && !l.returnedAt);
const isLate = (l) => !l.returnedAt && l.dueAt < Date.now();

async function openCell(cell) {
  if (CONFIG.API_URL) {
    const r = await fetch(`${CONFIG.API_URL}/cells/${cell}/open`, { method: 'POST' });
    if (!r.ok) throw new Error(tr('boxNotAnswering'));
    return;
  }
  await new Promise((res) => setTimeout(res, 700));
}

async function withCell(cell, fn) {
  if (busy) return;
  busy = true; busyCell = cell; render();
  try {
    await openCell(cell);
    openCellNo = cell; renderBox();
    await fn();
    setTimeout(() => { openCellNo = null; renderBox(); }, 2500);
  } catch (e) {
    toast(tr('cellOpenErrToast', e.message));
    addLog(tr('logCellErr', cell));
    openCellNo = null;
  } finally {
    busy = false; busyCell = null; save(); render();
  }
}

const words = (s) => norm(s).split(' ');
function sameName(a, b) {
  const x = words(a), y = words(b);
  const [short, long] = x.length <= y.length ? [x, y] : [y, x];
  return short.length >= 2 && short.every((w) => long.includes(w));
}

const clearBlocked = (name) => {
  state.blocked = state.blocked.filter((b) => !(norm(b.name) === norm(name) || sameName(b.name, name)));
};

function login(name, pin) {
  const input = name.trim();
  const matches = state.teachers.filter((teacher) => sameName(teacher.name, input));

  if (!matches.length) {
    const rec = state.blocked.find((b) => norm(b.name) === norm(input));
    if (rec) { rec.attempts++; rec.t = Date.now(); }
    else state.blocked.push({ name: input, t: Date.now(), attempts: 1 });
    addLog(tr('logAutoBlock', input)); save();
    return tr('errNotFound');
  }
  if (matches.length > 1) return tr('errMultiple');
  const found = matches[0];
  if (found.blocked) return tr('errBlocked');
  if (CONFIG.REQUIRE_PIN && found.pin !== (pin || '').trim()) return tr('errWrongPin');
  user = found;
  addLog(tr('logLogin', found.name)); save();
  return null;
}

function issue(key) {
  if (key.status !== 'in_box' || openLoan(key.id)) return toast(tr('alreadyIssuedToast'));
  withCell(key.cell, async () => {
    const loan = { id: nextId(state.loans), teacherId: user.id, keyId: key.id, issuedAt: Date.now(), dueAt: dueToday(), returnedAt: null };
    state.loans.push(loan);
    key.status = 'issued';
    addLog(tr('logIssue', key.room, user.name));
    showDone(tr('takeKeyTitle'), tr('cellText', key.cell), tr('takeKeyDesc', key.room, fmt(loan.dueAt)));
  });
}

function giveBack(loan) {
  const key = state.keys.find((k) => k.id === loan.keyId);
  withCell(key.cell, async () => {
    loan.returnedAt = Date.now();
    key.status = 'in_box';
    addLog(tr('logReturn', key.room, user.name));
    showDone(tr('putKeyTitle'), tr('cellText', key.cell), tr('putKeyDesc', key.room));
  });
}

/* ================= Сессия и выход ================= */
function endSession() {
  user = null; floor = 0; query = ''; statusFilter = 'all';
  $('#search').value = '';
  document.querySelectorAll('[data-status-filter]').forEach((b) =>
    b.classList.toggle('active', b.dataset.statusFilter === 'all')
  );
  $('#done').hidden = true;
  render();
}

function showDone(title, cellText, text) {
  $('#doneTitle').textContent = title;
  $('#doneCell').textContent = cellText;
  $('#doneText').textContent = text;
  $('#done').hidden = false;
}

/* ================= Экран преподавателя ================= */
const floorOf = (k) => Math.floor(Number(k.room) / 100);

function renderPanel() {
  $('#loginView').hidden = !!user;
  $('#keysView').hidden = !user;
  $('#pinLabel').hidden = !CONFIG.REQUIRE_PIN;
  if (!user) return;

  $('#hello').textContent = user.name;
  const wrap = $('#mine');
  wrap.replaceChildren();

  const loans = myLoans();
  if (loans.length) {
    wrap.append(el('h2', {}, tr('onHandTitle')), el('ul', { class: 'mine' + (loans.some(isLate) ? ' late' : '') }, loans.map((l) => {
      const key = state.keys.find((k) => k.id === l.keyId);
      return el('li', {},
        el('span', {}, `${tr('thRoom')} ${key.room}`, el('small', {}, `${tr('duePrefix')} ${fmt(l.dueAt)}${isLate(l) ? ' · ' + tr('overdueSuffix') : ''}`)),
        el('button', { class: 'small', disabled: busy, onclick: () => giveBack(l) }, busy && busyCell === key.cell ? tr('openingBtn') : tr('returnBtn')),
      );
    })));
  }
}

function renderBox() {
  if (!user) return;
  const floors = [...new Set(state.keys.map(floorOf))].sort((a, b) => a - b);
  const freeCount = (f) => state.keys.filter((k) => k.status === 'in_box' && (!f || floorOf(k) === f)).length;
  $('#floorTabs').replaceChildren(...[0, ...floors].map((f) =>
    el('button', { class: 'tab' + (f === floor && !query ? ' active' : ''), type: 'button', onclick: () => { floor = f; query = ''; $('#search').value = ''; renderBox(); } },
      `${f ? f + ' ' + tr('floorSuffix') : tr('allFloors')} · ${tr('freeCount')} ${freeCount(f)}`)));

  const keys = state.keys.filter((k) => {
    const matchFloorOrQuery = query ? k.room.includes(query) : (!floor || floorOf(k) === floor);
    if (!matchFloorOrQuery) return false;
    if (statusFilter === 'all') return true;
    const loan = openLoan(k.id);
    if (statusFilter === 'free') return !loan;
    if (statusFilter === 'out') return !!loan && !isLate(loan);
    if (statusFilter === 'late') return !!loan && isLate(loan);
    return true;
  });

  if (!keys.length) {
    $('#box').replaceChildren(el('p', { class: 'empty' }, tr('noRoomFound')));
    return;
  }

  $('#box').replaceChildren(...keys.map((k) => {
    const loan = openLoan(k.id);
    const holder = loan && state.teachers.find((teacher) => teacher.id === loan.teacherId);
    const mine = loan && loan.teacherId === user.id;
    const cls = ['cell', loan ? (isLate(loan) ? 'late' : 'out') : 'free', mine ? 'mine-cell' : '', openCellNo === k.cell ? 'open' : ''].join(' ');
    const status = loan ? (isLate(loan) ? tr('stLate') : mine ? tr('stMine') : tr('stOut')) : tr('stFree');
    const opening = busy && busyCell === k.cell;
    return el('div', { class: cls },
      el('span', { class: 'no' }, `${tr('cellLabel')} ${k.cell}`),
      el('b', {}, k.room),
      el('span', { class: 'status' }, status),
      loan && el('small', {}, `${mine ? tr('holderYou') : holder ? holder.name : tr('holderUnknown')} · ${tr('untilPrefix')} ${fmt(loan.dueAt)}`),
      !loan && el('button', { class: 'small', disabled: busy, onclick: () => issue(k) }, opening ? tr('openingBtn') : tr('takeBtn')),
      mine && el('button', { class: 'small', disabled: busy, onclick: () => giveBack(loan) }, opening ? tr('openingBtn') : tr('returnBtn')),
    );
  }));
}

/* ================= Админ-панель ================= */
const ADMIN_TABS = [
  ['teachers', 'tabTeachers'],
  ['keys', 'tabKeys'],
  ['blocked', 'tabBlocked'],
  ['log', 'tabLog'],
];

function renderAdmin() {
  const th = (...c) => el('tr', {}, c.map((x) => el('th', {}, x)));
  const td = (...c) => el('tr', {}, c.map((x) => el('td', {}, x)));

  const issued = state.keys.filter((k) => openLoan(k.id)).length;
  const lateN = state.loans.filter(isLate).length;
  const stat = (n, label, bad) => el('div', { class: 'stat' + (bad ? ' bad' : '') }, el('b', {}, n), el('span', {}, label));
  $('#stats').replaceChildren(
    stat(issued, tr('statIssued')),
    stat(state.keys.length - issued, tr('statInBox')),
    stat(lateN, tr('statLate'), lateN > 0),
    stat(state.blocked.length, tr('statBlocked'), state.blocked.length > 0),
  );

  $('#adminTabs').replaceChildren(...ADMIN_TABS.map(([id, labelKey]) => {
    const label = tr(labelKey);
    return el('button', { class: 'tab' + (id === adminTab ? ' active' : ''), type: 'button', onclick: () => { adminTab = id; renderAdmin(); } },
      id === 'blocked' && state.blocked.length ? `${label} (${state.blocked.length})` : label);
  }));
  document.querySelectorAll('[data-tab]').forEach((s) => { s.hidden = s.dataset.tab !== adminTab; });

  const tq = $('#teacherFilter').value.trim().toLowerCase();
  $('#tTeachers').replaceChildren(
    th(tr('thFio'), tr('thDept'), tr('thStatus'), ''),
    ...state.teachers.filter((teacher) => `${teacher.name} ${teacher.dept}`.toLowerCase().includes(tq)).map((teacher) => td(
      teacher.name, teacher.dept || '—',
      el('span', { class: 'tag' + (teacher.blocked ? ' bad' : '') }, teacher.blocked ? tr('stBlocked') : tr('stActive')),
      el('span', {},
        el('button', { class: 'small ghost', onclick: async () => {
          if (!teacher.blocked && !(await confirmBox(tr('confirmBlock', teacher.name)))) return;
          teacher.blocked = !teacher.blocked;
          addLog(tr('logToggleBlock', teacher.blocked, teacher.name)); save(); renderAdmin();
        } }, teacher.blocked ? tr('unblockBtn') : tr('blockBtn')),
        ' ',
        el('button', { class: 'small ghost', onclick: async () => {
          if (state.loans.some((l) => l.teacherId === teacher.id && !l.returnedAt)) return toast(tr('hasActiveKeyToast'));
          if (!(await confirmBox(tr('confirmDelete', teacher.name)))) return;
          state.teachers = state.teachers.filter((x) => x !== teacher);
          addLog(tr('logDeleteTeacher', teacher.name)); save(); renderAdmin();
        } }, tr('deleteBtn')),
      ),
    )),
  );

  $('#tKeys').replaceChildren(
    th(tr('thRoom'), tr('thCell'), tr('thStatus'), ''),
    ...state.keys.map((k) => {
      const loan = openLoan(k.id);
      const holder = loan && state.teachers.find((teacher) => teacher.id === loan.teacherId);
      return td(k.room, k.cell,
        loan ? `${holder ? holder.name : tr('holderUnknown')} (${tr('untilPrefix')} ${fmt(loan.dueAt)})` : tr('inBoxText'),
        el('button', { class: 'small ghost', disabled: busy, onclick: async () => {
          await withCell(k.cell, async () => addLog(tr('logManualOpen', k.cell)));
        } }, busy && busyCell === k.cell ? tr('openingBtn') : tr('openBtn')),
      );
    }),
  );

  const late = state.loans.filter(isLate);
  $('#overdueList').replaceChildren(...(late.length
    ? late.map((l) => {
        const teacher = state.teachers.find((x) => x.id === l.teacherId);
        const k = state.keys.find((x) => x.id === l.keyId);
        return el('p', {}, tr('overdueItem', k.room, teacher ? teacher.name : tr('holderUnknown'), fmt(l.dueAt)));
      })
    : [el('p', { class: 'hint' }, tr('noOverdueText'))]));

  $('#tBlocked').replaceChildren(
    th(tr('thFio'), tr('thAttempts'), tr('thLast'), ''),
    ...state.blocked.map((b) => td(b.name, b.attempts, fmt(b.t),
      el('span', {},
        el('button', { class: 'small ghost', onclick: () => {
          state.teachers.push({ id: nextId(state.teachers), name: b.name, dept: '', pin: '', blocked: false });
          state.blocked = state.blocked.filter((x) => x !== b);
          addLog(tr('logAddedFromBlocked', b.name)); save(); renderAdmin();
        } }, tr('addToDbBtn')),
        ' ',
        el('button', { class: 'small ghost', onclick: () => {
          state.blocked = state.blocked.filter((x) => x !== b);
          addLog(tr('logClearedBlocked', b.name)); save(); renderAdmin();
        } }, tr('clearBlockBtn')),
      ))),
  );

  const lq = $('#logFilter').value.trim().toLowerCase();
  $('#tLog').replaceChildren(th(tr('thTime'), tr('thEvent')),
    ...state.log.filter((r) => r.text.toLowerCase().includes(lq))
      .map((r) => el('tr', {}, el('td', {}, fmt(r.t)), el('td', { class: 'wrap' }, r.text))));
}

/* ================= Общий рендер и события ================= */
function render() {
  renderPanel();
  renderBox();
  if (!$('#adminBody').hidden) renderAdmin();
  if (decorEnabled) refreshSnowDrifts();
}

$('#langRu').addEventListener('click', () => setLang('ru'));
$('#langKk').addEventListener('click', () => setLang('kk'));

$('#themeToggle').addEventListener('click', () => {
  applyTheme(theme === 'dark' ? 'light' : 'dark');
});

document.querySelectorAll('[data-decor-toggle]').forEach((btn) => {
  btn.addEventListener('click', () => toggleDecor(true));
});

document.querySelectorAll('[data-status-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    statusFilter = btn.dataset.statusFilter;
    document.querySelectorAll('[data-status-filter]').forEach((b) =>
      b.classList.toggle('active', b === btn)
    );
    renderBox();
  });
});

$('#loginForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const msg = login($('#tName').value, $('#tPin').value);
  $('#loginErr').textContent = msg || '';
  if (msg) return;
  e.target.reset(); $('#suggest').replaceChildren();
  floor = 0; query = ''; statusFilter = 'all';
  render();
});

$('#tName').addEventListener('input', (e) => {
  const list = $('#suggest');
  list.replaceChildren();
  $('#loginErr').textContent = '';
  const parts = e.target.value.trim().toLowerCase().replace(/ё/g, 'е').split(/\s+/);
  if (parts.join('').length < 3) return;
  state.teachers
    .filter((teacher) => !teacher.blocked && parts.every((p) => words(teacher.name).some((w) => w.startsWith(p))))
    .slice(0, 5)
    .forEach((teacher) => list.append(el('li', {},
      el('button', { type: 'button', class: 'ghost', onclick: () => { $('#tName').value = teacher.name; list.replaceChildren(); $('#tName').focus(); } },
        teacher.name, el('small', {}, teacher.dept || '')))));
});

document.addEventListener('click', (e) => {
  const list = $('#suggest');
  if (list && !e.target.closest('#loginForm')) list.replaceChildren();
});

document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (!$('#confirm').hidden) $('#confirmNo').click();
  else if (!$('#done').hidden) $('#doneClose').click();
});

$('#search').addEventListener('input', (e) => { query = e.target.value.trim(); renderBox(); });
$('#logout').addEventListener('click', endSession);
$('#doneClose').addEventListener('click', endSession);
$('#doneMore').addEventListener('click', () => { $('#done').hidden = true; });

$('#adminToggle').addEventListener('click', () => {
  const showAdmin = $('#adminView').hidden;
  if (showAdmin) {
    user = null;
    $('#done').hidden = true;
    $('#adminErr').textContent = '';
    $('#adminLoginInput').value = '';
    $('#adminPass').value = '';
  } else {
    $('#adminLogin').hidden = false;
    $('#adminBody').hidden = true;
    $('#adminErr').textContent = '';
    $('#adminLoginInput').value = '';
    $('#adminPass').value = '';
  }
  $('#adminView').hidden = !showAdmin;
  $('#userView').hidden = showAdmin;
  $('#adminToggle').textContent = showAdmin ? tr('toKeysBtn') : tr('adminBtn');
  render();
});

$('#adminLogin').addEventListener('submit', (e) => {
  e.preventDefault();
  const loginVal = $('#adminLoginInput').value.trim();
  const passVal = $('#adminPass').value;
  if (loginVal !== CONFIG.ADMIN_LOGIN || passVal !== CONFIG.ADMIN_PASSWORD) {
    $('#adminErr').textContent = tr('wrongAdminCreds');
    return;
  }
  $('#adminErr').textContent = '';
  $('#adminLoginInput').value = '';
  $('#adminPass').value = '';
  $('#adminLogin').hidden = true;
  $('#adminBody').hidden = false;
  renderAdmin();
});

$('#adminLoginInput').addEventListener('input', () => { $('#adminErr').textContent = ''; });
$('#adminPass').addEventListener('input', () => { $('#adminErr').textContent = ''; });

$('#teacherFilter').addEventListener('input', renderAdmin);
$('#logFilter').addEventListener('input', renderAdmin);

$('#addTeacher').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  state.teachers.push({ id: nextId(state.teachers), name: f.get('name').trim(), dept: f.get('dept').trim(), pin: f.get('pin').trim(), blocked: false });
  clearBlocked(f.get('name'));
  addLog(tr('logAddedTeacher', f.get('name')));
  save(); e.target.reset(); renderAdmin();
});

$('#csvFile').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const rows = (await file.text()).split(/\r?\n/).map((r) => r.split(/[;,]/).map((c) => c.trim())).filter((r) => r[0]);
  let added = 0;
  for (const [name, dept = '', pin = ''] of rows) {
    if (state.teachers.some((teacher) => sameName(teacher.name, name))) continue;
    state.teachers.push({ id: nextId(state.teachers), name, dept, pin, blocked: false });
    clearBlocked(name);
    added++;
  }
  addLog(tr('logCsvImport', added));
  save(); renderAdmin(); toast(tr('csvAddedToast', added));
  e.target.value = '';
});

$('#exportLog').addEventListener('click', () => {
  const csv = `${tr('csvHeaderTime')};${tr('csvHeaderEvent')}\n` + state.log.map((r) => `${new Date(r.t).toISOString()};"${r.text.replace(/"/g, '""')}"`).join('\n');
  const a = el('a', { href: URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv' })), download: 'journal.csv' });
  a.click(); URL.revokeObjectURL(a.href);
});

$('#exportBackup').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const a = el('a', { href: URL.createObjectURL(blob), download: `keybox-backup-${new Date().toISOString().slice(0, 10)}.json` });
  a.click();
  URL.revokeObjectURL(a.href);
});

$('#importBackup').addEventListener('change', async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  try {
    const parsed = JSON.parse(await file.text());
    if (!Array.isArray(parsed.teachers) || !Array.isArray(parsed.keys)) {
      throw new Error('Invalid schema');
    }
    state = {
      teachers: parsed.teachers,
      keys: parsed.keys,
      loans: Array.isArray(parsed.loans) ? parsed.loans : [],
      log: Array.isArray(parsed.log) ? parsed.log : [],
      blocked: Array.isArray(parsed.blocked) ? parsed.blocked : [],
    };
    save();
    render();
    toast(tr('backupImportedToast'));
  } catch {
    toast(tr('backupErrorToast'));
  }
  e.target.value = '';
});

$('#resetDemo').addEventListener('click', async () => {
  if (!(await confirmBox(tr('confirmResetDemo')))) return;
  state = seed();
  save();
  render();
  toast(tr('resetDoneToast'));
});

/* ================= Новогодний эффект (снегопад) ================= */
function initHolidayEffect() {
  if (document.querySelector('.holiday-layer')) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const layer = el('div', { class: 'holiday-layer', 'aria-hidden': 'true' });
  const total = window.innerWidth < 640 ? 18 : 30;

  for (let i = 0; i < total; i++) {
    const left = ((i * 37) % 100) + ((i % 3) * 0.7);
    const dur = 9 + (i % 7) * 1.8;
    const delay = -((i * 1.35) % dur);
    const drift = (i % 2 === 0 ? 1 : -1) * (12 + (i % 5) * 6);
    const rot = (i % 2 === 0 ? 1 : -1) * (120 + (i % 4) * 90);
    const size = 4 + (i % 3) * 1.5;

    const style = [
      `left:${Math.min(98, Math.max(1, left))}%`,
      `--dur:${dur}s`,
      `--delay:${delay.toFixed(2)}s`,
      `--drift:${drift}px`,
      `--rot:${rot}deg`,
      `width:${size}px`,
      `height:${size}px`,
    ];

    layer.append(el('span', { class: 'holiday-item snow', style: style.join(';') }));
  }

  document.body.append(layer);
}

/* ================= Интерактивные сугробы (прочистка мышкой) ================= */
const snowDriftControllers = [];

function setupInteractiveSnowDrifts() {
  const canvases = document.querySelectorAll('.snow-drift-canvas');
  canvases.forEach((canvas) => {
    const type = canvas.dataset.snowType || 'brand';
    const ctx = canvas.getContext('2d');
    const maskCanvas = document.createElement('canvas');
    const maskCtx = maskCanvas.getContext('2d');

    let w = 0;
    let h = 0;
    let dpr = 1;
    let lastPos = null;
    let crumbs = [];

    function drawSnowShape(targetCtx, width, height) {
      targetCtx.clearRect(0, 0, width, height);

      const bumps = type === 'card' ? 11 : 8;
      const topY = height * 0.22;
      const baseY = height * 0.62;

      targetCtx.beginPath();
      targetCtx.moveTo(2, baseY + 3);
      for (let i = 0; i < bumps; i++) {
        const x1 = (width / bumps) * i;
        const x2 = (width / bumps) * (i + 1);
        const cx = (x1 + x2) / 2;
        const cy = topY + ((i % 2 === 0) ? -2 : 3);
        targetCtx.quadraticCurveTo(cx, cy, x2, baseY + 2);
      }
      for (let i = bumps - 1; i >= 0; i--) {
        const x1 = (width / bumps) * i;
        const x2 = (width / bumps) * (i + 1);
        const cx = (x1 + x2) / 2;
        const droop = baseY + 6 + ((i % 3) * 3);
        targetCtx.quadraticCurveTo(cx, droop, x1, baseY + 3);
      }
      targetCtx.closePath();
      targetCtx.fillStyle = '#cbd5e1';
      targetCtx.fill();

      targetCtx.beginPath();
      targetCtx.moveTo(2, baseY);
      for (let i = 0; i < bumps; i++) {
        const x1 = (width / bumps) * i;
        const x2 = (width / bumps) * (i + 1);
        const cx = (x1 + x2) / 2;
        const cy = topY - 2 + ((i % 2 === 0) ? -2 : 2);
        targetCtx.quadraticCurveTo(cx, cy, x2, baseY);
      }
      for (let i = bumps - 1; i >= 0; i--) {
        const x1 = (width / bumps) * i;
        const x2 = (width / bumps) * (i + 1);
        const cx = (x1 + x2) / 2;
        const droop = baseY + 4 + ((i % 3) * 2.5);
        targetCtx.quadraticCurveTo(cx, droop, x1, baseY);
      }
      targetCtx.closePath();

      const grad = targetCtx.createLinearGradient(0, topY, 0, height);
      grad.addColorStop(0, '#ffffff');
      grad.addColorStop(0.75, '#f8fafc');
      grad.addColorStop(1, '#e2e8f0');
      targetCtx.fillStyle = grad;
      targetCtx.fill();
    }

    function resize() {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = Math.round(rect.width);
      h = Math.round(rect.height);

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      maskCanvas.width = w * dpr;
      maskCanvas.height = h * dpr;

      maskCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawSnowShape(maskCtx, w, h);
    }

    function spawnCrumbs(x, y, vx, vy) {
      for (let i = 0; i < 6; i++) {
        crumbs.push({
          x: x + (Math.random() - 0.5) * 14,
          y: y + (Math.random() - 0.5) * 8,
          vx: vx * 0.25 + (Math.random() - 0.5) * 2.4,
          vy: vy * 0.15 - Math.random() * 1.4,
          r: 1.4 + Math.random() * 2.2,
          life: 1,
        });
      }
    }

    function eraseAt(clientX, clientY) {
      if (!decorEnabled) return;
      if (!w || !h) resize();
      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      const vx = lastPos ? x - lastPos.x : 0;
      const vy = lastPos ? y - lastPos.y : 0;

      maskCtx.save();
      maskCtx.globalCompositeOperation = 'destination-out';
      maskCtx.lineCap = 'round';
      maskCtx.lineJoin = 'round';
      maskCtx.lineWidth = type === 'card' ? 22 : 18;

      maskCtx.beginPath();
      if (lastPos) {
        maskCtx.moveTo(lastPos.x, lastPos.y);
        maskCtx.lineTo(x, y);
      } else {
        maskCtx.arc(x, y, type === 'card' ? 11 : 9, 0, Math.PI * 2);
      }
      maskCtx.stroke();
      maskCtx.restore();

      spawnCrumbs(x, y, vx, vy);
      lastPos = { x, y };
    }

    canvas.addEventListener('pointermove', (e) => {
      eraseAt(e.clientX, e.clientY);
    });

    canvas.addEventListener('pointerdown', (e) => {
      lastPos = null;
      eraseAt(e.clientX, e.clientY);
    });

    canvas.addEventListener('pointerleave', () => {
      lastPos = null;
    });

    function tick() {
      if (decorEnabled && w && h && !canvas.closest('[hidden]')) {
        maskCtx.save();
        maskCtx.globalAlpha = 0.008;
        drawSnowShape(maskCtx, w, h);
        maskCtx.restore();

        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.clearRect(0, 0, w, h);
        ctx.drawImage(maskCanvas, 0, 0, w, h);

        crumbs = crumbs.filter((p) => p.life > 0.04);
        for (const p of crumbs) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.14;
          p.life *= 0.92;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255, 255, 255, ${p.life.toFixed(2)})`;
          ctx.fill();
        }
      }
      requestAnimationFrame(tick);
    }

    resize();
    window.addEventListener('resize', resize);
    requestAnimationFrame(tick);
    snowDriftControllers.push({ resize });
  });
}

function refreshSnowDrifts() {
  requestAnimationFrame(() => {
    snowDriftControllers.forEach((c) => c.resize());
  });
}

/* ================= Интерактивное покачивание ёлочных игрушек ================= */
function setupHangingOrnaments() {
  const ornaments = document.querySelectorAll('[data-ornament]');
  ornaments.forEach((item, index) => {
    let angle = (index % 2 === 0 ? 1 : -1) * 3.5;
    let velocity = 0;
    let lastClientX = null;

    function spawnSparks(clientX, clientY) {
      const colors = ['#fde047', '#f87171', '#60a5fa', '#ffffff'];
      for (let i = 0; i < 6; i++) {
        const spark = el('span', {
          class: 'ornament-spark',
          style: [
            `left:${clientX}px`,
            `top:${clientY}px`,
            `background:${colors[(i + index) % colors.length]}`,
            `--sx:${((Math.random() - 0.5) * 34).toFixed(1)}px`,
            `--sy:${((Math.random() - 0.2) * 30).toFixed(1)}px`,
          ].join(';'),
        });
        document.body.append(spark);
        setTimeout(() => spark.remove(), 580);
      }
    }

    item.addEventListener('pointerenter', (e) => {
      lastClientX = e.clientX;
      velocity += (index % 2 === 0 ? 1 : -1) * 0.95;
    });

    item.addEventListener('pointermove', (e) => {
      if (lastClientX !== null) {
        const dx = e.clientX - lastClientX;
        velocity -= Math.max(-1.6, Math.min(1.6, dx * 0.08));
      }
      lastClientX = e.clientX;
    });

    item.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const rect = item.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const dir = e.clientX < centerX ? -1 : 1;
      velocity += dir * 2.2;
      spawnSparks(e.clientX, e.clientY);
    });

    function animate() {
      const idle = Math.sin(performance.now() * 0.0018 + index * 1.7) * 2.6;
      const springForce = (idle - angle) * 0.045;
      velocity = (velocity + springForce) * 0.94;
      angle += velocity;

      angle = Math.max(-24, Math.min(24, angle));
      item.style.transform = `rotate(${angle.toFixed(2)}deg)`;
      requestAnimationFrame(animate);
    }

    requestAnimationFrame(animate);
  });
}

initHolidayEffect();
setupInteractiveSnowDrifts();
setupHangingOrnaments();

// Раз в минуту обновляем статусы просрочки
setInterval(() => { if (!busy) render(); }, 60000);
applyStaticTranslations();
render();