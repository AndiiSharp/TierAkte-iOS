// Lokaler Speicher (localStorage) – ersetzt Room + DataStore der Android-App. Alles bleibt auf dem Gerät.
import { defaultChecklists } from "./data.js";

const KEY = "tierakte.state.v1";

export const LISTS = ["pets", "vetContacts", "vaccinations", "parasites", "medications", "weights", "foodPlans", "vetVisits", "expenses", "careLogs", "documents", "checklists"];

export function defaultSettings() {
  return {
    onboardingDone: false,
    palette: "WALDPFOTE",
    darkMode: false,
    depth3dEnabled: true,
    highContrast: false,
    reducedMotion: false,
    selectedPetId: 0,
    remindersEnabled: true,
    reminderLeadDays: 7,
    appLockEnabled: false,
    biometricEnabled: false,
    pinHash: "",
    ownerName: "",
    ownerPhone: "",
    ownerAddress: "",
    monthlyBudgetCents: 15000,
  };
}

export function emptyState() {
  const st = { nextId: 1, settings: defaultSettings() };
  for (const k of LISTS) st[k] = [];
  return st;
}

export function loadState() {
  const base = emptyState();
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return seedDefaults(base);
    const p = JSON.parse(raw);
    const st = { ...base, ...p, settings: { ...defaultSettings(), ...(p.settings || {}) } };
    for (const k of LISTS) st[k] = Array.isArray(p[k]) ? p[k] : [];
    return st;
  } catch {
    return seedDefaults(base);
  }
}

export function seedDefaults(st) {
  if (st.checklists.length === 0) {
    defaultChecklists.forEach((c) => st.checklists.push({ id: allocId(st), groupKey: c.groupKey, title: c.title, isChecked: false, notes: "" }));
  }
  return st;
}

export function saveState(st) {
  localStorage.setItem(KEY, JSON.stringify(st));
}
export const savedRaw = () => localStorage.getItem(KEY);
export const clearState = () => localStorage.removeItem(KEY);

export function allocId(st) {
  let max = 0;
  for (const k of LISTS) for (const x of st[k]) if (x.id > max) max = x.id;
  const id = Math.max(st.nextId || 1, max + 1);
  st.nextId = id + 1;
  return id;
}
