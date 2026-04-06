const STORAGE_KEY = 'stunden-zv31-2-pwa-v3';
const LEGACY_KEYS = ['stunden-zv31-2-pwa-v2', 'stunden-zv31-2-pwa-v1', 'bka_v3'];

const DEFAULT_STATE = {
  accounts: { da1: 10.25, da2: 2.65, url: 31, meh: 10, ft: 38 },
  settings: { urlaubTotal: 27, appTitle: 'Stunden · ZV31-2', calendarReferenceImage: '' },
  history: [],
  days: {},
  da1months: [],
  annualCredits: []
};

const MONTHS_DE = ['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];

const HOLIDAYS_2026 = {
  '2026-01-01':'Neujahr',
  '2026-04-03':'Karfreitag',
  '2026-04-05':'Ostersonntag',
  '2026-04-06':'Ostermontag',
  '2026-05-01':'Tag der Arbeit',
  '2026-05-14':'Christi Himmelfahrt',
  '2026-05-24':'Pfingstsonntag',
  '2026-05-25':'Pfingstmontag',
  '2026-06-04':'Fronleichnam',
  '2026-10-03':'Tag der Deutschen Einheit',
  '2026-10-31':'Reformationstag',
  '2026-11-01':'Allerheiligen',
  '2026-12-25':'1. Weihnachtstag',
  '2026-12-26':'2. Weihnachtstag'
};

const BASE_PLAN = {
  '2026-01-03':{t:'spaet'},'2026-01-04':{t:'fn'},'2026-01-07':{t:'spaet'},'2026-01-08':{t:'fn'},'2026-01-11':{t:'spaet'},'2026-01-12':{t:'fn'},'2026-01-15':{t:'spaet'},'2026-01-16':{t:'fn'},'2026-01-19':{t:'spaet'},'2026-01-20':{t:'fn'},'2026-01-23':{t:'spaet'},'2026-01-24':{t:'fn'},'2026-01-27':{t:'spaet'},'2026-01-28':{t:'fn'},'2026-01-31':{t:'spaet'},
  '2026-02-01':{t:'fn'},'2026-02-04':{t:'spaet'},'2026-02-05':{t:'fn'},'2026-02-08':{t:'spaet'},'2026-02-09':{t:'fn'},'2026-02-12':{t:'spaet'},'2026-02-13':{t:'fn'},'2026-02-16':{t:'spaet'},'2026-02-17':{t:'fn'},'2026-02-20':{t:'spaet'},'2026-02-21':{t:'fn'},'2026-02-24':{t:'spaet'},'2026-02-25':{t:'fn'},'2026-02-28':{t:'spaet'},
  '2026-03-01':{t:'fn'},'2026-03-04':{t:'spaet'},'2026-03-05':{t:'fn'},'2026-03-08':{t:'spaet'},'2026-03-09':{t:'fn'},'2026-03-12':{t:'spaet'},'2026-03-13':{t:'fn'},'2026-03-16':{t:'spaet'},'2026-03-17':{t:'fn'},'2026-03-20':{t:'spaet'},'2026-03-21':{t:'fn'},'2026-03-24':{t:'spaet'},'2026-03-25':{t:'fn'},'2026-03-28':{t:'spaet'},'2026-03-29':{t:'fn'},
  '2026-04-01':{t:'spaet'},'2026-04-02':{t:'fn'},'2026-04-05':{t:'feiertag',n:'Ostersonntag · Spät +8h'},'2026-04-06':{t:'feiertag',n:'Ostermontag · F/N +10h'},'2026-04-09':{t:'spaet'},'2026-04-10':{t:'fn'},'2026-04-13':{t:'spaet'},'2026-04-14':{t:'fn'},'2026-04-17':{t:'spaet'},'2026-04-18':{t:'fn'},'2026-04-21':{t:'spaet'},'2026-04-22':{t:'fn'},'2026-04-25':{t:'spaet'},'2026-04-26':{t:'fn'},'2026-04-29':{t:'spaet'},'2026-04-30':{t:'fn'},
  '2026-05-03':{t:'spaet'},'2026-05-04':{t:'fn'},'2026-05-07':{t:'spaet'},'2026-05-08':{t:'fn'},'2026-05-11':{t:'spaet'},'2026-05-12':{t:'fn'},'2026-05-15':{t:'spaet'},'2026-05-16':{t:'fn'},'2026-05-19':{t:'spaet'},'2026-05-20':{t:'fn'},'2026-05-23':{t:'spaet'},'2026-05-24':{t:'feiertag',n:'Pfingstsonntag · F/N +10h'},'2026-05-27':{t:'spaet'},'2026-05-28':{t:'fn'},'2026-05-31':{t:'spaet'},
  '2026-06-01':{t:'fn'},'2026-06-04':{t:'feiertag',n:'Fronleichnam · Spät +8h'},'2026-06-05':{t:'fn'},'2026-06-08':{t:'spaet'},'2026-06-09':{t:'fn'},'2026-06-12':{t:'spaet'},'2026-06-13':{t:'fn'},'2026-06-16':{t:'spaet'},'2026-06-17':{t:'fn'},'2026-06-20':{t:'spaet'},'2026-06-21':{t:'fn'},'2026-06-24':{t:'spaet'},'2026-06-25':{t:'fn'},'2026-06-28':{t:'spaet'},'2026-06-29':{t:'fn'},
  '2026-07-02':{t:'spaet'},'2026-07-03':{t:'fn'},'2026-07-06':{t:'spaet'},'2026-07-07':{t:'fn'},'2026-07-10':{t:'spaet'},'2026-07-11':{t:'fn'},'2026-07-14':{t:'spaet'},'2026-07-15':{t:'fn'},'2026-07-18':{t:'spaet'},'2026-07-19':{t:'fn'},'2026-07-22':{t:'spaet'},'2026-07-23':{t:'fn'},'2026-07-26':{t:'spaet'},'2026-07-27':{t:'fn'},'2026-07-30':{t:'spaet'},'2026-07-31':{t:'fn'},
  '2026-08-03':{t:'spaet'},'2026-08-04':{t:'fn'},'2026-08-07':{t:'spaet'},'2026-08-08':{t:'fn'},'2026-08-11':{t:'spaet'},'2026-08-12':{t:'fn'},'2026-08-15':{t:'spaet'},'2026-08-16':{t:'fn'},'2026-08-19':{t:'spaet'},'2026-08-20':{t:'fn'},'2026-08-23':{t:'spaet'},'2026-08-24':{t:'fn'},'2026-08-27':{t:'spaet'},'2026-08-28':{t:'fn'},'2026-08-31':{t:'spaet'},
  '2026-09-01':{t:'fn'},'2026-09-04':{t:'spaet'},'2026-09-05':{t:'fn'},'2026-09-08':{t:'spaet'},'2026-09-09':{t:'fn'},'2026-09-12':{t:'spaet'},'2026-09-13':{t:'fn'},'2026-09-16':{t:'spaet'},'2026-09-17':{t:'fn'},'2026-09-20':{t:'spaet'},'2026-09-21':{t:'fn'},'2026-09-24':{t:'spaet'},'2026-09-25':{t:'fn'},'2026-09-28':{t:'spaet'},'2026-09-29':{t:'fn'},
  '2026-10-02':{t:'spaet'},'2026-10-03':{t:'feiertag',n:'Tag d. Einheit · F/N +10h'},'2026-10-06':{t:'spaet'},'2026-10-07':{t:'fn'},'2026-10-10':{t:'spaet'},'2026-10-11':{t:'fn'},'2026-10-14':{t:'spaet'},'2026-10-15':{t:'fn'},'2026-10-18':{t:'spaet'},'2026-10-19':{t:'fn'},'2026-10-22':{t:'spaet'},'2026-10-23':{t:'fn'},'2026-10-26':{t:'spaet'},'2026-10-27':{t:'fn'},'2026-10-30':{t:'spaet'},'2026-10-31':{t:'feiertag',n:'Reformationstag · F/N +10h'},
  '2026-11-03':{t:'spaet'},'2026-11-04':{t:'fn'},'2026-11-07':{t:'spaet'},'2026-11-08':{t:'fn'},'2026-11-11':{t:'spaet'},'2026-11-12':{t:'fn'},'2026-11-15':{t:'spaet'},'2026-11-16':{t:'fn'},'2026-11-19':{t:'spaet'},'2026-11-20':{t:'fn'},'2026-11-23':{t:'spaet'},'2026-11-24':{t:'fn'},'2026-11-27':{t:'spaet'},'2026-11-28':{t:'fn'},
  '2026-12-01':{t:'spaet'},'2026-12-02':{t:'fn'},'2026-12-05':{t:'spaet'},'2026-12-06':{t:'fn'},'2026-12-09':{t:'spaet'},'2026-12-10':{t:'fn'},'2026-12-13':{t:'spaet'},'2026-12-14':{t:'fn'},'2026-12-17':{t:'spaet'},'2026-12-18':{t:'fn'},'2026-12-21':{t:'spaet'},'2026-12-22':{t:'fn'},'2026-12-25':{t:'feiertag',n:'1. Weihnachtstag · Spät +8h'},'2026-12-26':{t:'feiertag',n:'2. Weihnachtstag · F/N +10h'},'2026-12-29':{t:'spaet'},'2026-12-30':{t:'fn'}
};

const SHIFT_CYCLE_START = new Date('2026-01-03T12:00:00');
const SHIFT_CYCLE_END_YEAR = 2100;

function getGeneratedCycleEntry(key) {
  const date = new Date(`${key}T12:00:00`);
  if (Number.isNaN(date.getTime())) return null;
  const year = date.getFullYear();
  if (year < 2026 || year > SHIFT_CYCLE_END_YEAR || date < SHIFT_CYCLE_START) return null;
  const diffDays = Math.floor((date - SHIFT_CYCLE_START) / 86400000);
  const cycleIndex = ((diffDays % 4) + 4) % 4;
  if (cycleIndex === 0) return { t: 'spaet', n: 'Automatischer Turnus: Spät' };
  if (cycleIndex === 1) return { t: 'fn', n: 'Automatischer Turnus: Früh + Nacht bis 06:00 Uhr am Folgetag' };
  return { t: 'frei', n: 'Automatischer Turnus: Frei' };
}

const DAY_TYPES = {
  spaet: { label: 'Spät', className: 't-spaet', short: 'S' },
  frueh: { label: 'Früh', className: 't-frueh', short: 'F' },
  nacht: { label: 'Nacht', className: 't-nacht', short: 'N' },
  fn: { label: 'Früh+Nacht', className: 't-fn', short: 'F/N' },
  frei: { label: 'Frei', className: 't-frei', short: '' },
  urlaub: { label: 'Urlaub', className: 't-urlaub', short: 'Url' },
  krank: { label: 'Krank', className: 't-krank', short: 'Kr' },
  lehrgang: { label: 'Lehrgang', className: 't-lehrgang', short: 'Lhr' },
  beton: { label: 'Beton-Abbau', className: 't-beton', short: 'Btn' },
  wunsch: { label: 'Wunsch', className: 't-wunsch', short: '?' },
  feiertag: { label: 'Feiertag', className: 't-feiertag', short: '🎉' }
};

const ACCOUNT_LABELS = {
  da1: 'DA1',
  da2: 'DA2',
  meh: 'MEH',
  ft: 'FT',
  url: 'URL'
};

const SHIFT_BONUS_MINUTES = 10;
const TURN_BONUS_MINUTES = 30;
const SHIFT_BONUS_HOURS = SHIFT_BONUS_MINUTES / 60;
const DOUBLE_SHIFT_BONUS_HOURS = (SHIFT_BONUS_MINUTES * 2) / 60;
const TURN_BONUS_HOURS = TURN_BONUS_MINUTES / 60;
const WORK_SHIFT_TYPES = new Set(['spaet', 'frueh', 'nacht', 'fn']);

function isWorkShiftType(type) {
  return WORK_SHIFT_TYPES.has(type);
}

const BOOKING_PRESETS = {
  spaet: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  frueh: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  nacht: { target: 'da2', sign: '+', amount: SHIFT_BONUS_HOURS },
  fn: { target: 'da2', sign: '+', amount: DOUBLE_SHIFT_BONUS_HOURS },
  lehrgang: { target: 'da2', sign: '+', amount: 1 },
  beton: { target: 'da1', sign: '-', amount: 8 },
  urlaub: { target: 'url', sign: '-', amount: 1 },
  feiertag: { target: 'ft', sign: '+', amount: 8 }
};

const QUICK_ACTIONS = {
  spaet: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Spät-Schicht', icon: '🌆' },
  frueh: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Früh-Schicht', icon: '🌅' },
  nacht: { konto: 'da2', wert: SHIFT_BONUS_HOURS, sign: '+', label: 'Nacht-Schicht', icon: '🌙' },
  fn: { konto: 'da2', wert: DOUBLE_SHIFT_BONUS_HOURS, sign: '+', label: 'Früh+Nacht', icon: '🌅🌙' },
  turn: { konto: 'da2', wert: TURN_BONUS_HOURS, sign: '+', label: 'Ganzer Turn (Spät+Früh+Nacht)', icon: '🔄' },
  urlaub: { konto: 'url', wert: 1, sign: '-', label: 'Urlaub', icon: '🌴' },
  ft_spaet: { konto: 'ft', wert: 8, sign: '+', label: 'Feiertag Spät (+8h)', icon: '🎉🌆' },
  ft_fn: { konto: 'ft', wert: 10, sign: '+', label: 'Feiertag Früh+Nacht (+10h)', icon: '🎉🌅' },
  ft_nacht: { konto: 'ft', wert: 6, sign: '+', label: 'Feiertag Nacht ab 0h (+6h)', icon: '🎉🌙' },
  mehrarbeit: { konto: 'meh', wert: null, sign: '+', label: 'Mehrarbeit', icon: '⚡' },
  lehrgang: { konto: 'da2', wert: null, sign: '+', label: 'Lehrgang DA2', icon: '📚' },
  beton: { konto: 'da1', wert: 8, sign: '-', label: 'Beton Abbau (8h)', icon: '🔶' }
};

let state = loadState();
let selectedKonto = 'da1';
let selectedPM = '+';
let currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let selectedDateKey = null;
let selectedDayType = 'frei';
const DAY_BOOKING_TARGET_ORDER = ['da1', 'da2', 'meh', 'ft', 'url'];
let selectedDayBooking = { targets: [], betonMode: 'auto' };
let deferredInstallPrompt = null;
let editingBookingId = null;

function cloneData(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function loadState() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (raw) {
    try { return normalizeState(JSON.parse(raw)); } catch {}
  }
  for (const key of LEGACY_KEYS) {
    const legacy = localStorage.getItem(key);
    if (!legacy) continue;
    try { return normalizeState(JSON.parse(legacy)); } catch {}
  }
  return cloneData(DEFAULT_STATE);
}

function normalizeState(parsed) {
  const s = cloneData(DEFAULT_STATE);
  if (parsed.accounts || parsed.konto) s.accounts = { ...s.accounts, ...(parsed.accounts || parsed.konto || {}) };
  if (parsed.settings) s.settings = { ...s.settings, ...parsed.settings };
  if (typeof parsed.uJ === 'number') s.settings.urlaubTotal = parsed.uJ;
  if (typeof parsed.settings?.appTitle === 'string') s.settings.appTitle = parsed.settings.appTitle;
  if (typeof parsed.settings?.calendarReferenceImage === 'string') s.settings.calendarReferenceImage = parsed.settings.calendarReferenceImage;
  s.history = Array.isArray(parsed.history)
    ? parsed.history.map((item) => ({
        ...item,
        id: item.id || crypto.randomUUID(),
        createdAt: item.createdAt || new Date().toISOString(),
        bookingDate: item.bookingDate || (item.createdAt ? item.createdAt.slice(0, 10) : dateKey(new Date()))
      }))
    : Array.isArray(parsed.buchungen)
      ? parsed.buchungen.map(mapLegacyBooking)
      : [];
  s.days = parsed.days && typeof parsed.days === 'object'
    ? normalizeDays(parsed.days)
    : parsed.kalTage && typeof parsed.kalTage === 'object'
      ? mapLegacyDays(parsed.kalTage)
      : {};
  s.da1months = Array.isArray(parsed.da1months) ? parsed.da1months : [];
  s.annualCredits = Array.isArray(parsed.annualCredits)
    ? parsed.annualCredits
    : Array.isArray(parsed.jgutschriften)
      ? parsed.jgutschriften.map((entry) => ({
          date: entry.datum,
          amount: Number(entry.wert || 0),
          konto: entry.konto,
          label: entry.label || 'Gutschrift',
          applied: Boolean(entry.applied)
        }))
      : [];
  return s;
}

function normalizeBookingTargetsList(value, legacyValue = 'none') {
  const raw = Array.isArray(value)
    ? value
    : typeof value === 'string' && value.trim()
      ? value.split(/[;,]/)
      : legacyValue && legacyValue !== 'none'
        ? [legacyValue]
        : [];
  const allowed = new Set(DAY_BOOKING_TARGET_ORDER);
  return [...new Set(raw.map((item) => String(item || '').trim().toLowerCase()).filter((item) => allowed.has(item)))];
}

function normalizeLinkedBookingIdsList(value, legacyValue = null) {
  const raw = Array.isArray(value)
    ? value
    : value
      ? [value]
      : legacyValue
        ? [legacyValue]
        : [];
  return [...new Set(raw.map((item) => String(item || '').trim()).filter(Boolean))];
}

function normalizeDays(days) {
  const out = {};
  Object.entries(days).forEach(([key, value]) => {
    const bookingTargets = normalizeBookingTargetsList(value.bookingTargets, value.bookingTarget);
    const extraBookingTargets = normalizeBookingTargetsList(value.extraBookingTargets, value.bookingTarget);
    const linkedBookingIds = normalizeLinkedBookingIdsList(value.linkedBookingIds, value.linkedBookingId);
    out[key] = {
      type: value.type || value.t || 'frei',
      note: value.note || value.n || '',
      bookingTarget: bookingTargets[0] || 'none',
      bookingTargets,
      extraBookingTargets,
      bookingSign: value.bookingSign || '+',
      bookingAmount: value.bookingAmount ?? null,
      betonMode: value.betonMode || 'auto',
      linkedBookingId: linkedBookingIds[0] || null,
      linkedBookingIds
    };
  });
  return out;
}

function mapLegacyDays(days) {
  const out = {};
  Object.entries(days).forEach(([key, value]) => {
    out[key] = {
      type: value.t || 'frei',
      note: value.n || '',
      bookingTarget: 'none',
      bookingTargets: [],
      extraBookingTargets: [],
      bookingSign: '+',
      bookingAmount: null,
      betonMode: 'auto',
      linkedBookingId: null,
      linkedBookingIds: []
    };
  });
  return out;
}

function mapLegacyBooking(entry) {
  const createdAt = entry.createdAt || new Date().toISOString();
  return {
    id: entry.id || crypto.randomUUID(),
    konto: entry.konto,
    amount: entry.sign === '-' ? -Math.abs(Number(entry.wert || 0)) : Math.abs(Number(entry.wert || 0)),
    note: entry.label || 'Buchung',
    source: 'Import',
    icon: entry.icon || '⏱️',
    createdAt,
    bookingDate: entry.bookingDate || createdAt.slice(0, 10)
  };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function parseNum(value) {
  const cleaned = String(value ?? '').trim().replace(/\s/g, '').replace(',', '.').replace(/[^0-9.-]/g, '');
  const num = Number(cleaned);
  return Number.isFinite(num) ? num : NaN;
}

function fmt(value, konto = 'h') {
  const num = Number(value || 0);
  const decimals = konto === 'url' ? (Number.isInteger(num) ? 0 : 1) : 2;
  return num.toLocaleString('de-DE', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
}

function dateKey(date) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

function prettyDate(date) {
  return new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(date);
}

function prettyDateLong(date) {
  return new Intl.DateTimeFormat('de-DE', { weekday: 'long', day: '2-digit', month: 'long' }).format(date);
}

function monthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function todayKeyValue() {
  return dateKey(new Date());
}

function resolveBookingDate(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(String(value || '').trim()) ? String(value).trim() : todayKeyValue();
}

function bookingTiming(bookingDate) {
  const date = resolveBookingDate(bookingDate);
  const today = todayKeyValue();
  if (date < today) return 'past';
  if (date > today) return 'future';
  return 'today';
}

function bookingSourceLabel(todayLabel, bookingDate, otherLabel = 'Manuell') {
  const timing = bookingTiming(bookingDate);
  if (timing === 'past') return `Rückwirkend ${resolveBookingDate(bookingDate)}`;
  if (timing === 'future') return `Im Voraus ${resolveBookingDate(bookingDate)}`;
  return todayLabel || otherLabel;
}

function addHistoryEntry({ konto, amount, note, source, icon, bookingDate }) {
  const entry = {
    id: crypto.randomUUID(),
    konto,
    amount,
    note,
    source,
    icon,
    createdAt: new Date().toISOString(),
    bookingDate: resolveBookingDate(bookingDate)
  };
  state.history.unshift(entry);
  if (state.history.length > 200) state.history = state.history.slice(0, 200);
  return entry.id;
}

function applyBookingToState({ konto, amount, note, source, icon, bookingDate }) {
  state.accounts[konto] = Number((state.accounts[konto] + amount).toFixed(2));
  return addHistoryEntry({ konto, amount, note, source, icon, bookingDate });
}

function applyBooking({ konto, amount, note, source, icon, bookingDate }, showToastAfter = true) {
  applyBookingToState({ konto, amount, note, source, icon, bookingDate });
  saveState();
  renderAll();
  if (showToastAfter) showToast(`${note} gebucht`);
}

function revertLinkedBookings(linkedBookingIds) {
  const ids = normalizeLinkedBookingIdsList(linkedBookingIds);
  ids.forEach((id) => removeBookingInternal(id));
}

function revertLinkedBooking(linkedBookingId) {
  revertLinkedBookings(linkedBookingId);
}

function removeBookingInternal(id) {
  const idx = state.history.findIndex((entry) => entry.id === id);
  if (idx === -1) return null;
  const entry = state.history[idx];
  if (entry.konto) state.accounts[entry.konto] = Number((state.accounts[entry.konto] - entry.amount).toFixed(2));
  state.history.splice(idx, 1);
  Object.values(state.days).forEach((day) => {
    if (day.linkedBookingId === id) day.linkedBookingId = null;
    if (Array.isArray(day.linkedBookingIds) && day.linkedBookingIds.includes(id)) {
      day.linkedBookingIds = day.linkedBookingIds.filter((bookingId) => bookingId !== id);
      day.linkedBookingId = day.linkedBookingIds[0] || null;
      if (!day.linkedBookingIds.length) {
        day.bookingTarget = 'none';
        day.bookingTargets = [];
        day.bookingAmount = null;
        day.bookingSign = '+';
      }
    }
  });
  return entry;
}

function removeBooking(id) {
  const removed = removeBookingInternal(id);
  if (!removed) return;
  if (editingBookingId === id) cancelEditMode();
  saveState();
  renderAll();
  showToast('Buchung gelöscht');
}

function applyAutomaticUpdates() {
  const current = monthKey();
  state.da1months.forEach((entry) => {
    if (entry.month < current && !entry.applied) {
      state.accounts.da1 = Number((state.accounts.da1 + Number(entry.value || 0)).toFixed(2));
      entry.applied = true;
    }
  });
  saveState();
}

function initHeader() {
  document.getElementById('hdrDate').textContent = new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(new Date());
  document.querySelector('.hdr h1').textContent = state.settings.appTitle;
  document.title = state.settings.appTitle;
  document.getElementById('appTitle').value = state.settings.appTitle;
  document.getElementById('urlaubTotal').value = state.settings.urlaubTotal;
}

function getNextHolidayLabel() {
  const today = dateKey(new Date());
  const next = Object.keys(HOLIDAYS_2026).filter((d) => d >= today).sort()[0];
  if (!next) return '–';
  const d = new Date(`${next}T12:00:00`);
  return `${new Intl.DateTimeFormat('de-DE', { day: '2-digit', month: 'short' }).format(d)} · ${HOLIDAYS_2026[next]}`;
}

function renderAccounts() {
  document.getElementById('vDA1').textContent = fmt(state.accounts.da1, 'da1');
  document.getElementById('vDA2').textContent = fmt(state.accounts.da2, 'da2');
  document.getElementById('vUrl').textContent = fmt(state.accounts.url, 'url');
  document.getElementById('vMeh').textContent = fmt(state.accounts.meh, 'meh');
  document.getElementById('vFt').textContent = fmt(state.accounts.ft, 'ft');

  const total = Math.max(1, Number(state.settings.urlaubTotal || 1));
  const pct = Math.max(0, Math.min(100, (state.accounts.url / total) * 100));
  const fill = document.getElementById('urlFill');
  fill.style.width = `${pct}%`;
  fill.style.background = pct < 20 ? 'var(--rd)' : pct < 40 ? 'var(--or)' : 'var(--gn)';
  document.getElementById('naechFt').textContent = getNextHolidayLabel();

  document.getElementById('setDA1').value = state.accounts.da1;
  document.getElementById('setDA2').value = state.accounts.da2;
  document.getElementById('setUrl').value = state.accounts.url;
  document.getElementById('setMeh').value = state.accounts.meh;
  document.getElementById('setFt').value = state.accounts.ft;

  const now = new Date();
  const warn = document.getElementById('warnEl');
  if (now.getMonth() <= 2 && state.accounts.da1 > 40) {
    warn.innerHTML = '⚠️ <strong>Achtung!</strong> Dein DA1-Konto ist über 40h — Stunden könnten am 31. März verfallen. Bitte Beton-Abbau planen.';
    warn.classList.add('show');
  } else {
    warn.classList.remove('show');
    warn.textContent = '';
  }
}

function isLinkedCalendarBooking(id) {
  return Object.values(state.days).some((day) => day.linkedBookingId === id || (Array.isArray(day.linkedBookingIds) && day.linkedBookingIds.includes(id)));
}

function historyMarkup(entry) {
  const pos = entry.amount >= 0;
  const unit = entry.konto === 'url' ? 'T' : 'h';
  const bookingDateText = prettyDate(new Date(`${resolveBookingDate(entry.bookingDate)}T12:00:00`));
  const createdText = prettyDate(new Date(entry.createdAt));
  const linked = isLinkedCalendarBooking(entry.id);
  return `
    <div class="vi">
      <div class="vi-icon">${entry.icon || '⏱️'}</div>
      <div class="vi-info">
        <div class="vi-titel">${entry.note}</div>
        <div class="vi-datum">Für ${bookingDateText} · ${entry.source} · ${(entry.konto || '').toUpperCase()}${createdText !== bookingDateText ? `<br>angelegt ${createdText}` : ''}</div>
      </div>
      <div class="vi-wert ${pos ? 'pos' : 'neg'}">${pos ? '+' : '−'}${fmt(Math.abs(entry.amount), entry.konto)}${unit}</div>
      <div class="vi-actions">
        ${linked ? '<button class="vi-edit" type="button" title="Im Kalender ändern">📅</button>' : `<button class="vi-edit" type="button" data-edit-id="${entry.id}" title="Bearbeiten">✎</button>`}
        <button class="vi-del" data-del-id="${entry.id}" title="Löschen">×</button>
      </div>
    </div>
  `;
}

function renderHistory() {
  const preview = document.getElementById('verlaufPreview');
  const full = document.getElementById('verlaufFull');
  if (!state.history.length) {
    const empty = '<div class="empty">Noch keine Buchungen vorhanden</div>';
    preview.innerHTML = empty;
    full.innerHTML = empty;
    return;
  }
  preview.innerHTML = state.history.slice(0, 20).map(historyMarkup).join('');
  full.innerHTML = state.history.map(historyMarkup).join('');
  document.querySelectorAll('[data-del-id]').forEach((btn) => btn.onclick = () => removeBooking(btn.dataset.delId));
  document.querySelectorAll('[data-edit-id]').forEach((btn) => btn.onclick = () => editBooking(btn.dataset.editId));
  document.querySelectorAll('.vi-edit:not([data-edit-id])').forEach((btn) => btn.onclick = () => showToast('Kalender-Buchungen bitte direkt im Kalender ändern'));
}

function setSelectedKonto(konto) {
  selectedKonto = konto;
  document.querySelectorAll('.kw').forEach((btn) => btn.classList.toggle('sel', btn.dataset.konto === konto));
  document.getElementById('manUnit').textContent = konto === 'url' ? 'T' : 'h';
}

function setSelectedPM(pm) {
  selectedPM = pm;
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.pm === pm));
}

function getManualBookingDate() {
  return resolveBookingDate(document.getElementById('manDate').value);
}

function updateManualDateHint() {
  const bookingDate = getManualBookingDate();
  const isToday = bookingDate === todayKeyValue();
  document.getElementById('manualDateHint').textContent = isToday
    ? 'Heute aktiv – Schnell- und manuelle Buchungen werden auf heute gespeichert.'
    : `Rückwirkend aktiv – neue Buchungen werden auf ${prettyDate(new Date(`${bookingDate}T12:00:00`))} gespeichert.`;
  renderManualDateEntries();
}

function getHistoryForDate(bookingDate) {
  return state.history.filter((entry) => resolveBookingDate(entry.bookingDate) === bookingDate);
}

function renderManualDateEntries() {
  const wrap = document.getElementById('manualDateEntries');
  if (!wrap) return;
  const bookingDate = getManualBookingDate();
  const entries = getHistoryForDate(bookingDate);
  if (!entries.length) {
    wrap.innerHTML = '<div class="empty">Für dieses Datum sind noch keine Buchungen vorhanden</div>';
    return;
  }
  wrap.innerHTML = entries.map((entry) => {
    const linked = isLinkedCalendarBooking(entry.id);
    const positive = entry.amount >= 0;
    const unit = entry.konto === 'url' ? 'T' : 'h';
    return `
      <div class="manual-mini-item">
        <div class="manual-mini-main">
          <div class="manual-mini-title">${entry.icon || '⏱️'} ${entry.note}</div>
          <div class="manual-mini-sub">${ACCOUNT_LABELS[entry.konto] || (entry.konto || '').toUpperCase()} · ${entry.source}${linked ? ' · im Kalender verknüpft' : ''}</div>
        </div>
        <div class="manual-mini-amount ${positive ? 'pos' : 'neg'}">${positive ? '+' : '−'}${fmt(Math.abs(entry.amount), entry.konto)}${unit}</div>
        <div class="manual-mini-actions">
          <button class="vi-edit" type="button" data-mini-edit="${entry.id}" title="Bearbeiten">${linked ? '📅' : '✎'}</button>
          <button class="vi-del" type="button" data-mini-del="${entry.id}" title="Löschen">×</button>
        </div>
      </div>
    `;
  }).join('');
  wrap.querySelectorAll('[data-mini-edit]').forEach((btn) => btn.onclick = () => editBooking(btn.dataset.miniEdit));
  wrap.querySelectorAll('[data-mini-del]').forEach((btn) => btn.onclick = () => removeBooking(btn.dataset.miniDel));
}

function resetManualForm(keepDate = true) {
  document.getElementById('manStd').value = '';
  document.getElementById('manNotiz').value = '';
  if (!keepDate) document.getElementById('manDate').value = todayKeyValue();
}

function cancelEditMode(silent = false) {
  editingBookingId = null;
  document.getElementById('editBanner').classList.add('hidden');
  document.getElementById('btnMan').textContent = 'Buchen';
  document.getElementById('editTitle').textContent = 'Buchung bearbeiten';
  document.getElementById('editMeta').textContent = 'Vorhandene Buchung wird beim Speichern ersetzt.';
  if (!silent) resetManualForm(true);
}

function editBooking(id) {
  const entry = state.history.find((item) => item.id === id);
  if (!entry) return;
  if (isLinkedCalendarBooking(id)) {
    showToast('Kalender-Buchungen bitte direkt im Kalender ändern');
    return;
  }
  editingBookingId = id;
  switchPage('home');
  setSelectedKonto(entry.konto);
  setSelectedPM(entry.amount >= 0 ? '+' : '-');
  document.getElementById('manStd').value = fmt(Math.abs(entry.amount), entry.konto);
  document.getElementById('manNotiz').value = entry.note || '';
  document.getElementById('manDate').value = resolveBookingDate(entry.bookingDate);
  updateManualDateHint();
  document.getElementById('btnMan').textContent = 'Änderung speichern';
  document.getElementById('editTitle').textContent = 'Buchung bearbeiten';
  document.getElementById('editMeta').textContent = `Bearbeite ${prettyDate(new Date(`${resolveBookingDate(entry.bookingDate)}T12:00:00`))} · ${entry.source}`;
  document.getElementById('editBanner').classList.remove('hidden');
  document.getElementById('manStd').focus();
}

function handleManualBooking() {
  const amount = parseNum(document.getElementById('manStd').value);
  const note = document.getElementById('manNotiz').value.trim() || (editingBookingId ? 'Bearbeitete Buchung' : 'Manuelle Buchung');
  const bookingDate = getManualBookingDate();
  if (!selectedKonto || !Number.isFinite(amount) || amount <= 0) {
    showToast('Bitte Konto und Wert eingeben');
    return;
  }
  if (editingBookingId) removeBookingInternal(editingBookingId);
  const signedAmount = selectedPM === '+' ? amount : -amount;
  const futureBooking = bookingTiming(bookingDate) === 'future';
  applyBooking({
    konto: selectedKonto,
    amount: signedAmount,
    note,
    source: editingBookingId ? `Bearbeitet · ${bookingSourceLabel('Manuell', bookingDate)}` : bookingSourceLabel('Manuell', bookingDate),
    icon: editingBookingId ? '✏️' : (selectedPM === '+' ? '➕' : '➖'),
    bookingDate
  }, false);
  cancelEditMode(true);
  resetManualForm(true);
  showToast(futureBooking
    ? `${ACCOUNT_LABELS[selectedKonto] || selectedKonto.toUpperCase()} wurde sofort in der Übersicht verrechnet`
    : `${note} gebucht`);
}

function handleQuickAction(type) {
  const action = QUICK_ACTIONS[type];
  if (!action) return;
  const bookingDate = getManualBookingDate();
  if (action.wert === null) {
    setSelectedKonto(action.konto);
    setSelectedPM(action.sign);
    document.getElementById('manNotiz').value = action.label;
    document.getElementById('manStd').focus();
    showToast('Bitte Stunden eingeben und buchen');
    return;
  }
  const amount = action.sign === '+' ? action.wert : -action.wert;
  const futureBooking = bookingTiming(bookingDate) === 'future';
  applyBooking({
    konto: action.konto,
    amount,
    note: action.label,
    source: bookingSourceLabel('Schnellbuchung', bookingDate),
    icon: action.icon,
    bookingDate
  }, false);
  showToast(futureBooking
    ? `${action.label} wurde sofort mit ${ACCOUNT_LABELS[action.konto] || action.konto.toUpperCase()} verrechnet`
    : `${action.label} gebucht`);
}

function bindHomeControls() {
  document.querySelectorAll('[data-quick]').forEach((btn) => btn.onclick = () => handleQuickAction(btn.dataset.quick));
  document.querySelectorAll('.kw').forEach((btn) => btn.onclick = () => setSelectedKonto(btn.dataset.konto));
  document.querySelectorAll('.pm-btn').forEach((btn) => btn.onclick = () => setSelectedPM(btn.dataset.pm));
  document.querySelectorAll('[data-konto-shortcut]').forEach((btn) => btn.onclick = () => {
    setSelectedKonto(btn.dataset.kontoShortcut);
    setSelectedPM('+');
    document.getElementById('manStd').focus();
    document.getElementById('manStd').scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
  document.getElementById('manDate').value = todayKeyValue();
  document.getElementById('manDate').onchange = updateManualDateHint;
  document.getElementById('manDateToday').onclick = () => {
    document.getElementById('manDate').value = todayKeyValue();
    updateManualDateHint();
    showToast('Buchungsdatum auf heute gesetzt');
  };
  document.getElementById('cancelEditBtn').onclick = () => cancelEditMode();
  document.getElementById('btnMan').onclick = handleManualBooking;
  updateManualDateHint();
}

function effectiveDayEntry(key) {
  const stored = state.days[key];
  if (stored) return {
    type: stored.type || 'frei',
    note: stored.note || '',
    bookingTarget: stored.bookingTarget || 'none',
    bookingTargets: normalizeBookingTargetsList(stored.bookingTargets, stored.bookingTarget),
    extraBookingTargets: normalizeBookingTargetsList(stored.extraBookingTargets),
    bookingSign: stored.bookingSign || '+',
    bookingAmount: stored.bookingAmount ?? null,
    betonMode: stored.betonMode || 'auto',
    linkedBookingId: stored.linkedBookingId || null,
    linkedBookingIds: normalizeLinkedBookingIdsList(stored.linkedBookingIds, stored.linkedBookingId)
  };
  if (HOLIDAYS_2026[key]) {
    return { type: 'feiertag', note: HOLIDAYS_2026[key], bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  const generated = getGeneratedCycleEntry(key);
  if (generated) {
    return { type: generated.t, note: generated.n || '', bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  if (BASE_PLAN[key]) {
    return { type: BASE_PLAN[key].t, note: BASE_PLAN[key].n || '', bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
  }
  return { type: 'frei', note: '', bookingTarget: 'none', bookingTargets: [], extraBookingTargets: [], bookingSign: '+', bookingAmount: null, betonMode: 'auto', linkedBookingId: null, linkedBookingIds: [] };
}

function bookingPresetForType(type) {
  const preset = BOOKING_PRESETS[type];
  if (!preset) return { target: 'none', sign: '+', amount: '' };
  return { target: preset.target, sign: preset.sign, amount: fmt(preset.amount, preset.target) };
}

function verifyShiftBonusConfig() {
  const validSingle = BOOKING_PRESETS.spaet.amount === SHIFT_BONUS_HOURS
    && BOOKING_PRESETS.frueh.amount === SHIFT_BONUS_HOURS
    && BOOKING_PRESETS.nacht.amount === SHIFT_BONUS_HOURS;
  const validCombined = BOOKING_PRESETS.fn.amount === DOUBLE_SHIFT_BONUS_HOURS;
  const validTurn = QUICK_ACTIONS.turn.wert === TURN_BONUS_HOURS;
  return validSingle && validCombined && validTurn;
}

function getUnderlyingWorkShiftType(key, selectedType = '') {
  if (selectedType && selectedType !== 'beton' && isWorkShiftType(selectedType)) return selectedType;
  const stored = state.days[key];
  if (stored && stored.type && stored.type !== 'beton' && isWorkShiftType(stored.type)) return stored.type;
  const generated = getGeneratedCycleEntry(key);
  if (generated && isWorkShiftType(generated.t)) return generated.t;
  const planned = BASE_PLAN[key];
  if (planned && isWorkShiftType(planned.t)) return planned.t;
  return '';
}

function getBetonAmountForMode(key, dayType, betonMode = 'auto') {
  const mode = betonMode || 'auto';
  const amountMap = {
    spaet: 8,
    frueh: 6,
    nacht: 10,
    spaet_frueh: 14,
    spaet_nacht: 18,
    fn: 16,
    turn: 24
  };
  if (mode !== 'auto') return amountMap[mode] ?? 8;
  const autoType = dayType === 'beton' ? getUnderlyingWorkShiftType(key, '') : getUnderlyingWorkShiftType(key, dayType);
  if (autoType === 'spaet') return 8;
  if (autoType === 'frueh') return 6;
  if (autoType === 'nacht') return 10;
  if (autoType === 'fn') return 16;
  return 8;
}

function getBaseCalendarRule(key, dayType, betonMode = 'auto') {
  if (dayType === 'beton') {
    return { target: 'da1', sign: '-', amount: getBetonAmountForMode(key, dayType, betonMode), kind: 'base' };
  }
  const preset = BOOKING_PRESETS[dayType] || null;
  if (!preset) return null;
  return { target: preset.target, sign: preset.sign, amount: preset.amount, kind: 'base' };
}

function getAdditionalCalendarRule(key, dayType, target, betonMode = 'auto') {
  if (target === 'url') return { target: 'url', sign: '-', amount: 1, kind: 'extra' };
  if (!['da1', 'da2', 'meh', 'ft'].includes(target)) return null;
  return { target, sign: '-', amount: getBetonAmountForMode(key, dayType, betonMode), kind: 'extra' };
}

function getDayBookingRules(key, dayType, extraTargets = [], betonMode = 'auto') {
  const rules = [];
  const pushRule = (rule) => {
    if (!rule || rule.target === 'none' || !Number.isFinite(Number(rule.amount)) || Number(rule.amount) <= 0) return;
    const dedupeKey = `${rule.target}|${rule.sign}|${Number(rule.amount).toFixed(2)}`;
    if (rules.some((entry) => entry.dedupeKey === dedupeKey)) return;
    rules.push({ ...rule, dedupeKey });
  };

  pushRule(getBaseCalendarRule(key, dayType, betonMode));
  const normalizedTargets = normalizeBookingTargetsList(extraTargets);
  DAY_BOOKING_TARGET_ORDER.forEach((target) => {
    if (normalizedTargets.includes(target)) pushRule(getAdditionalCalendarRule(key, dayType, target, betonMode));
  });
  return rules;
}

function describeDayBookingRule(rule) {
  const sign = rule.sign === '+' ? '+' : '−';
  const unit = rule.target === 'url' ? 'T' : 'h';
  return `${ACCOUNT_LABELS[rule.target] || rule.target.toUpperCase()} ${sign}${fmt(rule.amount, rule.target)}${unit}`;
}

function getDayBookingHintText(key, dayType, extraTargets = [], betonMode = 'auto') {
  const rules = getDayBookingRules(key, dayType, extraTargets, betonMode);
  if (!rules.length) return 'Für diesen Tag ist keine automatische Verrechnung hinterlegt.';
  const base = rules.filter((rule) => rule.kind === 'base').map(describeDayBookingRule);
  const extra = rules.filter((rule) => rule.kind === 'extra').map(describeDayBookingRule);
  const parts = [];
  if (base.length) parts.push(`Automatik: ${base.join(', ')}`);
  if (extra.length) parts.push(`Zusätzlich: ${extra.join(', ')}`);
  return parts.join(' · ');
}

function updateDayBookingFields() {
  const betonModeWrap = document.getElementById('betonModeWrap');
  const betonModeSelect = document.getElementById('betonModeSelect');
  selectedDayBooking.betonMode = betonModeSelect.value || selectedDayBooking.betonMode || 'auto';
  betonModeSelect.value = selectedDayBooking.betonMode;
  const showBetonMode = selectedDayType === 'beton' || (selectedDayBooking.targets || []).some((target) => ['da1', 'da2', 'meh', 'ft'].includes(target));
  betonModeWrap.classList.toggle('hidden', !showBetonMode);
  const label = DAY_TYPES[selectedDayType]?.label || 'Tag';
  document.getElementById('dayBookingHint').textContent = `${label}: ${getDayBookingHintText(selectedDateKey, selectedDayType, selectedDayBooking.targets, selectedDayBooking.betonMode)}`;
}

function buildDayCell(day, otherMonth) {
  const key = dateKey(day);
  const entry = effectiveDayEntry(key);
  const today = key === dateKey(new Date());
  const type = DAY_TYPES[entry.type] || DAY_TYPES.frei;
  const chips = (entry.bookingTargets || []).map((target) => `<div class="konto-chip ${target}">${ACCOUNT_LABELS[target] || target.toUpperCase()}</div>`).join('');
  return `
    <button class="cd ${otherMonth ? 'oth' : ''} ${today ? 'tod' : ''} ${type.className}" data-date-key="${key}">
      <div class="dn">${day.getDate()}</div>
      <div class="tag-typ">${type.short}</div>
      ${chips}
    </button>
  `;
}

function renderMonthStats() {
  const y = currentMonth.getFullYear();
  const m = currentMonth.getMonth();
  let spaet = 0, frueh = 0, nacht = 0, fn = 0, urlaub = 0, krank = 0;
  const dim = new Date(y, m + 1, 0).getDate();
  for (let d = 1; d <= dim; d++) {
    const key = `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const type = effectiveDayEntry(key).type;
    if (type === 'spaet') spaet++;
    if (type === 'frueh') frueh++;
    if (type === 'nacht') nacht++;
    if (type === 'fn') fn++;
    if (type === 'urlaub') urlaub++;
    if (type === 'krank') krank++;
  }
  document.getElementById('mStat').innerHTML = [
    ['Spät', spaet, '#60a5fa'],
    ['Früh', frueh, '#60a5fa'],
    ['Nacht', nacht, '#60a5fa'],
    ['F/N', fn, '#60a5fa'],
    ['Urlaub', urlaub, '#fdba74'],
    ['Krank', krank, '#86efac']
  ].map(([label, count, color]) => `<div class="ms-pill"><span style="color:${color}">${label}</span>: ${count}</div>`).join('');
}

function renderCalendar() {
  document.getElementById('mTit').textContent = `${MONTHS_DE[currentMonth.getMonth()]} ${currentMonth.getFullYear()}`;
  const y = currentMonth.getFullYear();
  const m = currentMonth.getMonth();
  const first = new Date(y, m, 1);
  const last = new Date(y, m + 1, 0);
  const startOffset = (first.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < startOffset; i++) cells.push(buildDayCell(new Date(y, m, 1 - (startOffset - i)), true));
  for (let d = 1; d <= last.getDate(); d++) cells.push(buildDayCell(new Date(y, m, d), false));
  while (cells.length % 7 !== 0) cells.push(buildDayCell(new Date(y, m + 1, cells.length - (startOffset + last.getDate()) + 1), true));
  document.getElementById('calGrid').innerHTML = cells.join('');
  document.querySelectorAll('.cd').forEach((cell) => cell.onclick = () => openDayModal(cell.dataset.dateKey));
  renderMonthStats();
}

function renderTypeButtons() {
  const grid = document.getElementById('typGrid');
  grid.innerHTML = Object.entries(DAY_TYPES).map(([key, value]) => `
    <button class="tb ${value.className} ${selectedDayType === key ? 'sel' : ''}" data-type="${key}">${value.label}</button>
  `).join('');
  grid.querySelectorAll('[data-type]').forEach((btn) => btn.onclick = () => {
    selectedDayType = btn.dataset.type;
    renderTypeButtons();
    updateDayBookingFields();
  });
}

function renderDayBookingTargetButtons() {
  const activeTargets = new Set(normalizeBookingTargetsList(selectedDayBooking.targets));
  document.querySelectorAll('[data-booking-target]').forEach((btn) => {
    const target = btn.dataset.bookingTarget;
    btn.classList.toggle('active', activeTargets.has(target));
    btn.onclick = () => {
      const next = new Set(normalizeBookingTargetsList(selectedDayBooking.targets));
      if (next.has(target)) next.delete(target);
      else next.add(target);
      selectedDayBooking.targets = DAY_BOOKING_TARGET_ORDER.filter((item) => next.has(item));
      renderDayBookingTargetButtons();
      updateDayBookingFields();
    };
  });
}

function openDayModal(key) {
  selectedDateKey = key;
  const entry = effectiveDayEntry(key);
  selectedDayType = entry.type;
  selectedDayBooking = {
    targets: normalizeBookingTargetsList(entry.extraBookingTargets),
    betonMode: entry.betonMode || 'auto'
  };
  const holiday = HOLIDAYS_2026[key];
  document.getElementById('modalDate').textContent = prettyDateLong(new Date(`${key}T12:00:00`)) + (holiday ? ` · 🎉 ${holiday}` : '');
  document.getElementById('dayNote').value = entry.note || '';
  document.getElementById('betonModeSelect').value = selectedDayBooking.betonMode || 'auto';
  renderTypeButtons();
  renderDayBookingTargetButtons();
  updateDayBookingFields();
  document.getElementById('modalBg').classList.add('open');
}

function closeDayModal() {
  document.getElementById('modalBg').classList.remove('open');
}

function readDayBookingFromFields() {
  selectedDayBooking = {
    targets: DAY_BOOKING_TARGET_ORDER.filter((target) => normalizeBookingTargetsList(selectedDayBooking.targets).includes(target)),
    betonMode: document.getElementById('betonModeSelect').value || 'auto'
  };
}

function saveDayEntry() {
  if (!selectedDateKey) return;
  const previousStored = state.days[selectedDateKey];
  revertLinkedBookings(previousStored?.linkedBookingIds?.length ? previousStored.linkedBookingIds : previousStored?.linkedBookingId);

  readDayBookingFromFields();
  const note = document.getElementById('dayNote').value.trim();
  const rules = getDayBookingRules(selectedDateKey, selectedDayType, selectedDayBooking.targets, selectedDayBooking.betonMode);
  const actualTargets = [...new Set(rules.map((rule) => rule.target))];

  const entry = {
    type: selectedDayType,
    note,
    bookingTarget: actualTargets[0] || 'none',
    bookingTargets: actualTargets,
    extraBookingTargets: normalizeBookingTargetsList(selectedDayBooking.targets),
    bookingSign: rules[0]?.sign || '+',
    bookingAmount: Number.isFinite(Number(rules[0]?.amount)) ? Number(rules[0].amount) : null,
    betonMode: selectedDayBooking.betonMode || 'auto',
    linkedBookingId: null,
    linkedBookingIds: []
  };

  rules.forEach((rule) => {
    const signedAmount = rule.sign === '+' ? Number(rule.amount) : -Number(rule.amount);
    const noteLabel = rule.kind === 'extra'
      ? `${DAY_TYPES[selectedDayType].label} · ${ACCOUNT_LABELS[rule.target] || rule.target.toUpperCase()}`
      : `${DAY_TYPES[selectedDayType].label} · Kalender`;
    const linkedId = applyBookingToState({
      konto: rule.target,
      amount: signedAmount,
      note: noteLabel,
      source: `Kalender ${selectedDateKey}`,
      icon: '📅',
      bookingDate: selectedDateKey
    });
    entry.linkedBookingIds.push(linkedId);
  });
  entry.linkedBookingId = entry.linkedBookingIds[0] || null;

  state.days[selectedDateKey] = entry;
  saveState();
  renderAll();
  closeDayModal();
  if (rules.length) {
    showToast(`Tag gespeichert: ${rules.map(describeDayBookingRule).join(' · ')}`);
  } else {
    showToast('Tag gespeichert');
  }
}

function resetDayEntry() {
  if (!selectedDateKey) return;
  const existing = state.days[selectedDateKey];
  revertLinkedBookings(existing?.linkedBookingIds?.length ? existing.linkedBookingIds : existing?.linkedBookingId);
  delete state.days[selectedDateKey];
  saveState();
  renderAll();
  closeDayModal();
  showToast('Tag zurückgesetzt');
}

function bindCalendarControls() {
  document.getElementById('prevMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1);
    renderCalendar();
  };
  document.getElementById('nextMonth').onclick = () => {
    currentMonth = new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1);
    renderCalendar();
  };
  document.getElementById('goToday').onclick = () => {
    currentMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
    renderCalendar();
  };
  document.getElementById('betonModeSelect').onchange = () => { readDayBookingFromFields(); updateDayBookingFields(); };
  document.getElementById('saveDayBtn').onclick = saveDayEntry;
  document.getElementById('resetDayBtn').onclick = resetDayEntry;
  document.getElementById('modalBg').onclick = (event) => { if (event.target.id === 'modalBg') closeDayModal(); };
}

function switchPage(page) {
  document.querySelectorAll('.page').forEach((el) => el.classList.toggle('active', el.id === `pg-${page}`));
  document.querySelectorAll('.bn').forEach((el) => el.classList.toggle('active', el.dataset.page === page));
  if (page === 'einst') {
    renderDa1List();
  }
}

function bindNav() {
  document.querySelectorAll('.bn').forEach((btn) => btn.onclick = () => switchPage(btn.dataset.page));
}

function monthLabel(ym) {
  const [y, m] = ym.split('-');
  return `${MONTHS_DE[Number(m) - 1]} ${y}`;
}

function renderDa1List() {
  const el = document.getElementById('da1List');
  if (!state.da1months.length) {
    el.innerHTML = '<div class="empty">Noch keine DA1-Monate gespeichert</div>';
    return;
  }
  const cur = monthKey();
  el.innerHTML = state.da1months.map((entry, index) => {
    const past = entry.month < cur || entry.applied;
    const color = Number(entry.value) < 0 ? 'var(--rd)' : past ? 'var(--ac)' : 'var(--mu)';
    return `
      <div class="setting-list-item">
        <div>
          <div class="item-title">${monthLabel(entry.month)}</div>
          <div class="item-sub">Monatsgutschrift</div>
        </div>
        <div class="item-right" style="color:${color}">${Number(entry.value) >= 0 ? '+' : ''}${fmt(entry.value)}h ${past ? '✓' : '⏳'}</div>
        <button class="vi-del" data-da1-del="${index}">×</button>
      </div>
    `;
  }).join('');
  document.querySelectorAll('[data-da1-del]').forEach((btn) => btn.onclick = () => deleteDa1Month(Number(btn.dataset.da1Del)));
}

function saveDa1Month() {
  const month = document.getElementById('da1Sel').value;
  const value = parseNum(document.getElementById('da1Val').value);
  if (!month || !Number.isFinite(value)) {
    showToast('Bitte Monat und Stunden eingeben');
    return;
  }
  state.da1months = state.da1months.filter((entry) => entry.month !== month);
  state.da1months.push({ month, value, applied: false });
  state.da1months.sort((a, b) => a.month.localeCompare(b.month));
  applyAutomaticUpdates();
  renderAll();
  document.getElementById('da1Val').value = '';
  renderDa1List();
  showToast('DA1-Monat gespeichert');
}

function deleteDa1Month(index) {
  const entry = state.da1months[index];
  if (!entry) return;
  if (entry.applied) state.accounts.da1 = Number((state.accounts.da1 - Number(entry.value || 0)).toFixed(2));
  state.da1months.splice(index, 1);
  saveState();
  renderAll();
  renderDa1List();
  showToast('DA1-Monat gelöscht');
}

function renderAnnualCredits() {
  const el = document.getElementById('jgList');
  if (!el) return;
  if (!state.annualCredits.length) {
    el.innerHTML = '<div class="empty">Noch keine Gutschriften gespeichert</div>';
    return;
  }
  const today = dateKey(new Date());
  el.innerHTML = state.annualCredits.map((entry, index) => {
    const color = entry.date <= today ? 'var(--gn)' : 'var(--mu)';
    return `
      <div class="setting-list-item">
        <div>
          <div class="item-title">${entry.label}</div>
          <div class="item-sub">${prettyDate(new Date(`${entry.date}T12:00:00`))} · ${ACCOUNT_LABELS[entry.konto] || entry.konto.toUpperCase()}</div>
        </div>
        <div class="item-right" style="color:${color}">+${fmt(entry.amount)}h ${entry.applied ? '✓' : '⏳'}</div>
        <button class="vi-del" data-jg-del="${index}">×</button>
      </div>
    `;
  }).join('');
  document.querySelectorAll('[data-jg-del]').forEach((btn) => btn.onclick = () => deleteAnnualCredit(Number(btn.dataset.jgDel)));
}

function saveAnnualCredit() {
  const date = document.getElementById('jgDat').value;
  const amount = parseNum(document.getElementById('jgVal').value);
  const konto = document.getElementById('jgKonto').value;
  const label = document.getElementById('jgNotiz').value.trim() || 'Gutschrift';
  if (!date || !Number.isFinite(amount) || amount <= 0) {
    showToast('Bitte Datum und Stunden eingeben');
    return;
  }
  state.annualCredits.push({ date, amount, konto, label, applied: false });
  state.annualCredits.sort((a, b) => a.date.localeCompare(b.date));
  applyAutomaticUpdates();
  renderAll();
  renderAnnualCredits();
  document.getElementById('jgDat').value = '';
  document.getElementById('jgVal').value = '';
  document.getElementById('jgNotiz').value = '';
  showToast('Gutschrift gespeichert');
}

function deleteAnnualCredit(index) {
  const entry = state.annualCredits[index];
  if (!entry) return;
  if (entry.applied) state.accounts[entry.konto] = Number((state.accounts[entry.konto] - Number(entry.amount || 0)).toFixed(2));
  state.annualCredits.splice(index, 1);
  saveState();
  renderAll();
  renderAnnualCredits();
  showToast('Gutschrift gelöscht');
}

function mapImportedDayType(raw) {
  const value = String(raw || '').trim().toLowerCase();
  if (!value) return 'frei';
  const normalized = value
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss')
    .replace(/\s+/g, '');
  const aliases = {
    spaet: 'spaet',
    spät: 'spaet',
    s: 'spaet',
    frueh: 'frueh',
    früh: 'frueh',
    f: 'frueh',
    nacht: 'nacht',
    n: 'nacht',
    'frueh+nacht': 'fn',
    fruehnacht: 'fn',
    fn: 'fn',
    frei: 'frei',
    urlaub: 'urlaub',
    krank: 'krank',
    lehrgang: 'lehrgang',
    beton: 'beton',
    betonabbau: 'beton',
    feiertag: 'feiertag',
    wunsch: 'wunsch'
  };
  return aliases[normalized] || 'frei';
}

function parseImportedDate(value) {
  if (value instanceof Date && !Number.isNaN(value.getTime())) return dateKey(value);
  if (typeof value === 'number' && Number.isFinite(value) && window.XLSX?.SSF?.parse_date_code) {
    const parsed = window.XLSX.SSF.parse_date_code(value);
    if (parsed) return `${parsed.y}-${String(parsed.m).padStart(2, '0')}-${String(parsed.d).padStart(2, '0')}`;
  }
  const str = String(value || '').trim();
  if (!str) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(str)) return str;
  const german = str.match(/^(\d{1,2})[.\/-](\d{1,2})[.\/-](\d{4})$/);
  if (german) return `${german[3]}-${String(german[2]).padStart(2, '0')}-${String(german[1]).padStart(2, '0')}`;
  const parsed = new Date(str);
  if (!Number.isNaN(parsed.getTime())) return dateKey(parsed);
  return null;
}

function renderCalendarImportInfo() {
  const el = document.getElementById('calendarImportInfo');
  if (!el) return;
  el.innerHTML = `
    <div class="setting-list-item">
      <div>
        <div class="item-title">Automatischer Schichtplan</div>
        <div class="item-sub">Tag 1 Spät · Tag 2 Früh+Nacht · Tag 3 frei · Tag 4 frei — fortgeführt bis 31.12.2100</div>
      </div>
      <div class="item-right" style="color:var(--ac)">aktiv</div>
    </div>
  `;
}

function importCalendarRows(rows) {
  let imported = 0;
  rows.forEach((row) => {
    const bookingDate = parseImportedDate(row.Datum || row.datum || row.Date || row.date);
    if (!bookingDate) return;
    const existing = state.days[bookingDate];
    if (existing?.linkedBookingId) revertLinkedBooking(existing.linkedBookingId);
    const type = mapImportedDayType(row.Typ || row.typ || row.Type || row.type || row.Schicht || row.schicht);
    const note = String(row.Notiz || row.notiz || row.Note || row.note || '').trim();
    const targetRaw = String(row.Konto || row.konto || row.Account || row.account || 'none').trim().toLowerCase();
    const targetMap = { da1: 'da1', beton: 'da1', da2: 'da2', ruest: 'da2', rüst: 'da2', ft: 'ft', feiertag: 'ft', meh: 'meh', mehrarbeit: 'meh', url: 'url', urlaub: 'url', none: 'none', '': 'none' };
    const bookingTarget = targetMap[targetRaw] || 'none';
    const sign = String(row.Art || row.art || row.Sign || row.sign || '+').trim() === '-' ? '-' : '+';
    const amount = parseNum(row.Wert ?? row.wert ?? row.Stunden ?? row.stunden ?? '');
    const entry = {
      type,
      note,
      bookingTarget,
      bookingSign: sign,
      bookingAmount: Number.isFinite(amount) && amount > 0 ? amount : null,
      linkedBookingId: null
    };
    if (entry.bookingTarget !== 'none' && entry.bookingAmount) {
      const signedAmount = entry.bookingSign === '+' ? entry.bookingAmount : -entry.bookingAmount;
      entry.linkedBookingId = applyBookingToState({
        konto: entry.bookingTarget,
        amount: signedAmount,
        note: `${DAY_TYPES[type]?.label || 'Tag'} · Import`,
        source: `Import ${bookingDate}`,
        icon: '📥',
        bookingDate
      });
    }
    state.days[bookingDate] = entry;
    imported++;
  });
  saveState();
  renderAll();
  showToast(`${imported} Kalendertage importiert`);
}

function importCalendarFile(file) {
  if (!file) return;
  if (!window.XLSX) {
    showToast('Excel-Import aktuell nicht verfügbar');
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = new Uint8Array(reader.result);
      const workbook = window.XLSX.read(data, { type: 'array' });
      const sheet = workbook.Sheets[workbook.SheetNames[0]];
      const rows = window.XLSX.utils.sheet_to_json(sheet, { defval: '' });
      importCalendarRows(rows);
    } catch {
      showToast('Kalender-Import fehlgeschlagen');
    }
  };
  reader.readAsArrayBuffer(file);
}

function downloadCalendarTemplate() {
  if (!window.XLSX) {
    showToast('Vorlage aktuell nicht verfügbar');
    return;
  }
  const sampleRows = [
    { Datum: '2027-01-01', Typ: 'frei', Notiz: '', Konto: '', Art: '+', Wert: '' },
    { Datum: '2027-01-02', Typ: 'spaet', Notiz: 'Turnus Tag 1', Konto: 'da2', Art: '+', Wert: '0,17' },
    { Datum: '2027-01-03', Typ: 'fn', Notiz: 'Turnus Tag 2 Früh+Nacht bis 06:00 Uhr', Konto: 'da2', Art: '+', Wert: '0,33' },
    { Datum: '2027-01-04', Typ: 'frei', Notiz: 'Turnus Tag 3', Konto: '', Art: '+', Wert: '' }
  ];
  const workbook = window.XLSX.utils.book_new();
  const sheet = window.XLSX.utils.json_to_sheet(sampleRows);
  window.XLSX.utils.book_append_sheet(workbook, sheet, 'Kalender');
  window.XLSX.writeFile(workbook, 'kalender-import-vorlage.xlsx');
}

function resizeImageToDataUrl(file, callback) {
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, 1200 / Math.max(img.width, img.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      callback(canvas.toDataURL('image/jpeg', 0.78));
    };
    img.src = String(reader.result || '');
  };
  reader.readAsDataURL(file);
}

function renderCalendarPhoto() {
  const wrap = document.getElementById('photoRefWrap');
  const img = document.getElementById('photoRefImg');
  if (!wrap || !img) return;
  if (state.settings.calendarReferenceImage) {
    img.src = state.settings.calendarReferenceImage;
    wrap.classList.remove('hidden');
  } else {
    img.removeAttribute('src');
    wrap.classList.add('hidden');
  }
}

function handleCalendarPhotoUpload(file) {
  if (!file) return;
  resizeImageToDataUrl(file, (dataUrl) => {
    state.settings.calendarReferenceImage = dataUrl;
    saveState();
    renderCalendarPhoto();
    showToast('Kalenderfoto gespeichert');
  });
}

function clearCalendarPhoto() {
  state.settings.calendarReferenceImage = '';
  saveState();
  renderCalendarPhoto();
  showToast('Kalenderfoto entfernt');
}

function saveSettings() {
  state.settings.appTitle = document.getElementById('appTitle').value.trim() || DEFAULT_STATE.settings.appTitle;
  state.settings.urlaubTotal = Number(document.getElementById('urlaubTotal').value || DEFAULT_STATE.settings.urlaubTotal);
  saveState();
  renderAll();
  showToast('Grundeinstellungen gespeichert');
}

function saveAccounts() {
  state.accounts.da1 = Number(document.getElementById('setDA1').value || 0);
  state.accounts.da2 = Number(document.getElementById('setDA2').value || 0);
  state.accounts.url = Number(document.getElementById('setUrl').value || 0);
  state.accounts.meh = Number(document.getElementById('setMeh').value || 0);
  state.accounts.ft = Number(document.getElementById('setFt').value || 0);
  saveState();
  renderAll();
  showToast('Kontostände gespeichert');
}

function exportState() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'stunden-backup.json';
  a.click();
  URL.revokeObjectURL(url);
  showToast('Export gestartet');
}

function importState(file) {
  const reader = new FileReader();
  reader.onload = () => {
    try {
      state = normalizeState(JSON.parse(String(reader.result || '{}')));
      applyAutomaticUpdates();
      saveState();
      renderAll();
      showToast('Import erfolgreich');
    } catch {
      showToast('Import fehlgeschlagen');
    }
  };
  reader.readAsText(file);
}

function clearHistory() {
  if (!window.confirm('Alle Buchungen löschen?')) return;
  cancelEditMode(true);
  state.history = [];
  Object.values(state.days).forEach((day) => {
    day.linkedBookingId = null;
    day.linkedBookingIds = [];
    day.bookingTarget = 'none';
    day.bookingTargets = [];
    day.extraBookingTargets = [];
    day.bookingAmount = null;
    day.bookingSign = '+';
  });
  saveState();
  renderAll();
  showToast('Verlauf gelöscht');
}

function resetAll() {
  if (!window.confirm('Alle Daten wirklich zurücksetzen?')) return;
  state = cloneData(DEFAULT_STATE);
  cancelEditMode(true);
  saveState();
  applyAutomaticUpdates();
  renderAll();
  setSelectedKonto('da1');
  setSelectedPM('+');
  document.getElementById('manDate').value = todayKeyValue();
  updateManualDateHint();
  showToast('Alle Daten wurden zurückgesetzt');
}

function bindSettings() {
  document.getElementById('saveSettings').onclick = saveSettings;
  document.getElementById('saveAccounts').onclick = saveAccounts;
  document.getElementById('saveDA1MBtn').onclick = saveDa1Month;
  document.getElementById('exportBtn').onclick = exportState;
  document.getElementById('clearHistoryBtn').onclick = clearHistory;
  document.getElementById('resetDemo').onclick = resetAll;
  document.getElementById('downloadTemplateBtn').onclick = downloadCalendarTemplate;
  document.getElementById('clearCalendarPhotoBtn').onclick = clearCalendarPhoto;
  document.getElementById('calendarImportFile').onchange = (event) => {
    const file = event.target.files?.[0];
    if (file) importCalendarFile(file);
    event.target.value = '';
  };
  document.getElementById('calendarPhotoFile').onchange = (event) => {
    const file = event.target.files?.[0];
    if (file) handleCalendarPhotoUpload(file);
    event.target.value = '';
  };
  document.getElementById('importFile').onchange = (event) => {
    const file = event.target.files?.[0];
    if (file) importState(file);
    event.target.value = '';
  };
}

function initInstallPrompt() {
  const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const standalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone;
  if (ios && !standalone) document.getElementById('iosTip').classList.remove('hidden');

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    document.getElementById('installBtn').classList.remove('hidden');
  });

  document.getElementById('installBtn').onclick = async () => {
    if (!deferredInstallPrompt) return;
    deferredInstallPrompt.prompt();
    await deferredInstallPrompt.userChoice;
    deferredInstallPrompt = null;
    document.getElementById('installBtn').classList.add('hidden');
  };

  window.addEventListener('appinstalled', () => {
    showToast('App wurde installiert');
    document.getElementById('installBtn').classList.add('hidden');
  });
}

function registerServiceWorker() {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('./service-worker.js').catch(() => undefined);
}

function showToast(message) {
  const el = document.getElementById('toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => el.classList.remove('show'), 2400);
}

function renderAll() {
  initHeader();
  renderAccounts();
  renderHistory();
  renderCalendar();
  renderDa1List();
  renderCalendarImportInfo();
  renderCalendarPhoto();
  renderManualDateEntries();
}

function init() {
  applyAutomaticUpdates();
  initHeader();
  setSelectedKonto(selectedKonto);
  setSelectedPM(selectedPM);
  bindHomeControls();
  bindCalendarControls();
  bindNav();
  bindSettings();
  initInstallPrompt();
  registerServiceWorker();
  cancelEditMode(true);
  renderAll();
  if (!verifyShiftBonusConfig()) console.warn('Schichtbonus-Konfiguration prüfen');
}

document.addEventListener('DOMContentLoaded', init);
