// TierAkte iOS – UI & App-Logik (Vanilla JS).
import * as D from "./domain.js";
import { allocId, clearState, loadState, savedRaw, saveState, seedDefaults, LISTS } from "./store.js";
import { icon, notify, num, revealActive, theme } from "./kit.js";

const VERSION = "2.0.0";
const WEB = "https://andiisharp.github.io/TierAkte-iOS/";

const {
  PetSpecies, PetSex, DogSizeClass, ParasiteType, ExpenseCategory, GotRate, CareLogCategory, DocumentCategory, AlertUrgency,
  PALETTES, PetHealthScoreEngine: F, PetCalculators, ActivityProfile, ChocolateType, RiskLevel, PetNutritionAndAllergyEngine,
  PetSymptomTriageEngine, TriageUrgency, PetAnalyticsEngine, PetInsuranceAndPreventionEngine, PetTravelAndBoardingEngine,
  PetBcsAndVitalGuide, PetDentalAndGroomingLibrary, PetBehaviorAndTrainingLibrary, PetSeniorAndLabLibrary,
  PetToxicAndEmergencyLibrary, PetTemplatesAndVaccines, PetOcrParser, PetBackupManager, PetReportExporter, BACKUP_LISTS,
  hashPin, bytesToBase64, base64ToBytes, todayEpochDay, isoDate, epochDayFromIso, plusMonths, symptoms,
  breedTemplates, vaccineTemplates, parasiteTemplates, toxicItems, emergencyGuides, euTravelRules, countryOrientations,
  bcsLevels, vitalCheckSteps, labValues, lifeStageChecks, seasonalCalendar, gotReferenceProcedures, checklistGroupLabels,
  CareRoutineEngine, parsePlainBackup, dentalStages, groomingProfiles, painSignalGuides, settlingRule333, behaviorGuides, roomHazardAudits, eliminationPhases, commonAllergens,
} = D;

const Cap = window.Capacitor?.Plugins || {};
const Native = Cap.TierAkteNative;

let state = seedDefaults(loadState());
let tab = 0;
const sub = { pets: 0, weight: 0, costs: 0, know: 0, vault: 0 };
let locked = Boolean(state.settings.appLockEnabled && state.settings.pinHash);
let ocrResult = null;
let ocrPhoto = null;
let ocrBusy = false;
let triage = { species: null, sel: new Set(), hours: 2, drinking: true, youngSenior: false, notes: "" };
let toxicQuery = "";
let toxicCat = "ALL";
let behaviorQuery = "";
let labQuery = "";
let diaryQuery = "";
let recordQuery = "";
let dentalStage = 0;
let travel = { days: 7, daily: 0, abroad: false, species: null };
let calcState = {};
let seasonMonth = new Date().getMonth() + 1;

const persist = () => saveState(state);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const euro = (c) => F.formatEuro(c);
const grams = (g) => F.formatGrams(g);
const fdate = (d) => F.formatEpochDay(d);
const today = () => todayEpochDay();
const speciesInfo = (s) => PetSpecies[F.speciesOf(s)];

const toast = (msg, undo) => notify(msg, undo);
function haptic() { try { Cap.Haptics?.impact({ style: "LIGHT" }); } catch {} }

function applyTheme() {
  const w = PALETTES.find((c) => c.id === state.settings.palette) || PALETTES[0];
  theme({ accent: w.accent, accent2: w.accent2, lightBg: w.lightBg, darkBg: w.bg, darkCard: w.surface, dark: state.settings.darkMode !== false, highContrast: state.settings.highContrast, reducedMotion: state.settings.reducedMotion });
}

function openModal(html, bind) {
  const r = document.getElementById("modal-root");
  r.innerHTML = '<div class="modal-backdrop" id="mbg"><div class="modal-sheet">' + html + "</div></div>";
  document.getElementById("mbg").onclick = (e) => { if (e.target.id === "mbg") closeModal(); };
  if (bind) bind(r);
}
function closeModal() { document.getElementById("modal-root").innerHTML = ""; }
const val = (id) => (document.getElementById(id)?.value ?? "").trim();
const checked = (id) => Boolean(document.getElementById(id)?.checked);

async function shareFile(filename, content, title, isBase64 = false) {
  try {
    if (Cap.Filesystem && Cap.Share) {
      const data = isBase64 ? content : btoa(unescape(encodeURIComponent(content)));
      const res = await Cap.Filesystem.writeFile({ path: filename, data, directory: "CACHE" });
      await Cap.Share.share({ title, url: res.uri });
      return;
    }
  } catch {}
  try {
    if (navigator.share && !isBase64) { await navigator.share({ title, text: content }); return; }
  } catch {}
  const blob = isBase64 ? new Blob([base64ToBytes(content)], { type: "application/octet-stream" }) : new Blob([content], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  toast(filename + " exportiert");
}
async function shareText(text, title) {
  try { if (Cap.Share) { await Cap.Share.share({ title, text }); return; } } catch {}
  await shareFile(title.replace(/\W+/g, "_") + ".txt", text, title);
}

// ---------- Selektoren ----------
const activePets = () => state.pets.filter((p) => !p.isDeleted);
function selectedPet() { return activePets().find((p) => p.id === state.settings.selectedPetId) || null; }
function scopedPets() { const s = selectedPet(); return s ? [s] : activePets(); }
const petName = (id) => state.pets.find((p) => p.id === id)?.name ?? "Tier";
const live = (arr) => arr.filter((x) => !x.isDeleted);
function primaryVet() { return state.vetContacts.find((v) => v.isPrimary) || state.vetContacts[0] || null; }
function inScope(x) { const s = selectedPet(); return !s || x.petId === s.id; }

function healthScore() {
  return F.calculateScore({ pets: scopedPets(), vaccinations: state.vaccinations, parasites: state.parasites, medications: state.medications,
    weights: state.weights, foodPlans: state.foodPlans, vetVisits: state.vetVisits, leadDays: state.settings.reminderLeadDays });
}
function alerts() {
  return F.buildAlerts({ pets: scopedPets(), vaccinations: state.vaccinations, parasites: state.parasites, medications: state.medications,
    foodPlans: state.foodPlans, vetVisits: state.vetVisits, leadDays: state.settings.reminderLeadDays });
}
function trashCount() {
  return state.pets.filter((p) => p.isDeleted).length + state.vaccinations.filter((p) => p.isDeleted).length + state.parasites.filter((p) => p.isDeleted).length
    + state.medications.filter((p) => p.isDeleted).length + state.expenses.filter((p) => p.isDeleted).length + state.documents.filter((p) => p.isDeleted).length;
}

// ---------- Erinnerungen (lokale iOS-Mitteilungen) ----------
async function rescheduleReminders(ask = false) {
  const LN = Cap.LocalNotifications;
  if (!LN) return;
  try {
    const pending = await LN.getPending();
    const ids = (pending.notifications || []).filter((n) => n.id >= 4100 && n.id < 4200).map((n) => ({ id: n.id }));
    if (ids.length) await LN.cancel({ notifications: ids });
    if (!state.settings.remindersEnabled || activePets().length === 0) return;
    const perm = ask === true ? await LN.requestPermissions() : await LN.checkPermissions();
    if (perm.display !== "granted") return;
    const notifications = [];
    for (let d = 0; d < 14; d++) {
      const day = today() + d;
      const list = F.buildAlerts({ pets: activePets(), vaccinations: state.vaccinations, parasites: state.parasites, medications: state.medications,
        foodPlans: state.foodPlans, vetVisits: state.vetVisits, leadDays: state.settings.reminderLeadDays, todayEpochDay: day }).filter((a) => a.urgency !== "INFO");
      if (!list.length) continue;
      const first = list[0];
      const text = list.length === 1 ? first.petName + ": " + first.title + " — " + first.subtitle
        : list.length + " Vorsorge-/Pflegepunkte stehen an (u. a. " + first.petName + ": " + first.title + ")";
      const at = new Date();
      at.setDate(at.getDate() + d);
      at.setHours(9, 0, 0, 0);
      if (at.getTime() <= Date.now() + 60000) continue;
      notifications.push({ id: 4100 + d, title: "TierAkte Vorsorge-Radar", body: text, schedule: { at, allowWhileIdle: true } });
    }
    if (notifications.length) await LN.schedule({ notifications });
  } catch {}
}

/** Speichert und meldet. Mit undoable lässt sich genau dieser Schritt auf den zuletzt gespeicherten Stand zurücknehmen. */
function changed(msg, undoable = false) {
  const before = undoable ? savedRaw() : null;
  persist();
  if (undoable) haptic();
  if (msg) toast(msg, before ? () => { state = JSON.parse(before); changed("Rückgängig gemacht."); } : undefined);
  render();
  rescheduleReminders();
}

// ---------- Formular-Helfer ----------
function field(id, label, value = "", type = "text", extra = "") {
  if (type === "textarea") return '<label class="fld">' + esc(label) + '<textarea id="' + id + '" rows="2">' + esc(value) + "</textarea></label>";
  return '<label class="fld">' + esc(label) + '<input id="' + id + '" type="' + type + '" value="' + esc(value) + '" ' + extra + " /></label>";
}
function select(id, label, options, current) {
  return '<label class="fld">' + esc(label) + '<select id="' + id + '">' + options.map(([v, l]) => '<option value="' + esc(v) + '"' + (String(v) === String(current) ? " selected" : "") + ">" + esc(l) + "</option>").join("") + "</select></label>";
}
function check(id, label, on) {
  return '<label class="switch-row"><span>' + esc(label) + '</span><input type="checkbox" id="' + id + '"' + (on ? " checked" : "") + " /></label>";
}
function petOptions() { return activePets().map((p) => [p.id, speciesInfo(p.species).emoji + " " + p.name]); }
function dateField(id, label, epochDay) { return field(id, label, epochDay > 0 ? isoDate(epochDay) : "", "date"); }
function modalButtons(saveLabel = "Speichern") {
  return '<div class="row-wrap" style="margin-top:10px"><button class="btn btn-primary" id="mSave">' + esc(saveLabel) + '</button><button class="btn" id="mCancel">Abbrechen</button></div>';
}
function bindModalSave(fn) {
  document.getElementById("mSave").onclick = fn;
  document.getElementById("mCancel").onclick = closeModal;
}

// ---------- Onboarding & Sperre ----------
function renderOnboarding() {
  const app = document.getElementById("app");
  const popular = breedTemplates.slice(0, 8);
  app.innerHTML = '<div class="onboarding"><div class="card hero-card"><h1>Willkommen bei TierAkte</h1>'
    + '<p>Impfungen, Medikamente, Futter und Tierarztkosten für alle deine Tiere an einem Ort.</p>'
    + '<p>Kein Konto, keine Werbung. Alles bleibt auf deinem Gerät.</p></div>'
    + '<div class="card"><h3>Dein erstes Tier</h3>' + field("obName", "Name deines Tieres (z. B. Luna, Bello)")
    + '<div class="muted">Beliebte Vorlagen:</div><div class="row-wrap" id="obTpl">' + popular.map((t) => '<button class="chip" data-tpl="' + esc(t.id) + '">' + speciesInfo(t.species).emoji + " " + esc(t.title) + "</button>").join("") + "</div></div>"
    + '<button class="btn btn-primary btn-block" id="obStart">Loslegen</button></div>';
  let chosen = null;
  document.querySelectorAll("[data-tpl]").forEach((b) => b.onclick = () => {
    chosen = b.dataset.tpl;
    document.querySelectorAll("[data-tpl]").forEach((x) => x.classList.toggle("active", x === b));
  });
  document.getElementById("obStart").onclick = () => {
    if (chosen) createPetFromTemplate(breedTemplates.find((t) => t.id === chosen), val("obName"));
    state.settings.onboardingDone = true;
    changed();
    rescheduleReminders(true);
  };
}

function renderLock() {
  const app = document.getElementById("app");
  app.innerHTML = '<div class="lock-screen">' + icon("lock") + '<h2>TierAkte ist gesperrt</h2><p class="muted">Bitte PIN eingeben oder biometrisch entsperren.</p>'
    + '<input id="pinIn" type="password" inputmode="numeric" maxlength="8" placeholder="PIN" style="max-width:220px;text-align:center;font-size:22px;letter-spacing:6px" />'
    + '<div class="row-wrap" style="justify-content:center"><button class="btn btn-primary" id="pinOk">Entsperren</button>'
    + (state.settings.biometricEnabled ? '<button class="btn" id="bioOk">Mit Face ID / Biometrie entsperren</button>' : "") + '</div><p class="danger" id="pinErr"></p></div>';
  const tryPin = async () => {
    if ((await hashPin(val("pinIn"))) === state.settings.pinHash) { locked = false; render(); }
    else document.getElementById("pinErr").textContent = "Falsche PIN.";
  };
  document.getElementById("pinOk").onclick = tryPin;
  document.getElementById("pinIn").onkeydown = (e) => { if (e.key === "Enter") tryPin(); };
  const bio = document.getElementById("bioOk");
  if (bio) bio.onclick = () => biometricUnlock();
}
async function biometricUnlock() {
  try {
    const res = await Native?.authenticate?.({ reason: "TierAkte entsperren" });
    if (res?.ok) { locked = false; render(); }
  } catch {}
}

// ---------- Rahmen ----------
const TABS = [["home", "Heute"], ["paw", "Tiere"], ["heart", "Pflege"], ["coins", "Kosten"], ["book", "Wissen"], ["folder", "Akte"]];

const view = { at: "", top: 0 };
function render() {
  view.top = document.getElementById("content")?.scrollTop ?? 0;
  applyTheme();
  const app = document.getElementById("app");
  if (!state.settings.onboardingDone) return renderOnboarding();
  if (locked) return renderLock();
  const sp = selectedPet();
  app.innerHTML = '<header class="topbar"><div><h1>TierAkte</h1><div class="topbar-sub">' + (sp ? esc(speciesInfo(sp.species).emoji + " " + sp.name) : "Alle Tiere (" + activePets().length + ")") + "</div></div>"
    + (tab === 0 ? "" : '<select id="petSel" aria-label="Tier wählen" class="petsel"><option value="0">Alle Tiere</option>' + activePets().map((p) => '<option value="' + p.id + '"' + (sp && sp.id === p.id ? " selected" : "") + ">" + esc(p.name) + "</option>").join("") + "</select>") + "</header>"
    + '<main class="content scroll" id="content"></main>'
    + '<nav class="tabbar" aria-label="Bereiche">' + TABS.map((t, i) => '<button class="tab' + (i === tab ? " active" : "") + '" data-tab="' + i + '"' + (i === tab ? ' aria-current="page"' : "") + ">" + icon(t[0]) + t[1] + "</button>").join("") + "</nav>";
  const ps = document.getElementById("petSel"); if (ps) ps.onchange = (e) => { state.settings.selectedPetId = Number(e.target.value); persist(); render(); };
  document.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => { tab = Number(b.dataset.tab); haptic(); render(); });
  const c = document.getElementById("content");
  [renderCockpit, renderPets, renderWeight, renderCosts, renderKnowledge, renderVault][tab](c);
  const at = tab + ":" + Object.values(sub).join();
  if (at === view.at) c.scrollTop = view.top;
  view.at = at;
  revealActive(c);
}

function subTabs(key, labels) {
  return '<div class="chip-row">' + labels.map((l, i) => '<button class="chip' + (sub[key] === i ? " active" : "") + '" data-sub="' + key + ":" + i + '">' + l + "</button>").join("") + "</div>";
}
function bindSubTabs(root) {
  root.querySelectorAll("[data-sub]").forEach((b) => b.onclick = () => { const [k, i] = b.dataset.sub.split(":"); sub[k] = Number(i); render(); });
}
const empty = (msg) => '<p class="muted">' + esc(msg) + "</p>";

// ---------- Aktionen (entsprechen PetViewModel) ----------
function createPetFromTemplate(template, customName) {
  const t = today();
  const id = allocId(state);
  state.pets.push({ id, name: customName || template.title.split(" (")[0], species: template.species, breed: template.breed, sex: "UNKNOWN", neutered: false,
    birthDateEpochDay: 0, sizeClass: template.sizeClass, targetWeightGrams: template.typicalWeightGrams, microchipNumber: "", registryId: "", euPassportNumber: "",
    coatColor: "", allergies: "", chronicConditions: "", insuranceProvider: "", insurancePolicyNumber: "", primaryVetId: 0, photoPath: "", notes: template.careHint,
    createdAtEpochMs: Date.now(), isDeleted: false });
  state.weights.push({ id: allocId(state), petId: id, weightGrams: template.typicalWeightGrams, bodyConditionScore: 5, measuredEpochDay: t, notes: "Startwert aus Vorlage" });
  state.foodPlans.push({ id: allocId(state), petId: id, foodName: template.defaultFoodType, brand: "", foodType: template.defaultFoodType, kcalPer100g: template.defaultKcalPer100g,
    dailyGrams: template.defaultDailyGrams, mealsPerDay: 2, stockGrams: template.defaultDailyGrams * 14, intolerances: "", isActive: true, lastFedEpochDay: 0, notes: "" });
  vaccineTemplates.filter((v) => v.species === template.species && v.isCore).forEach((vt) => {
    state.vaccinations.push({ id: allocId(state), petId: id, vaccineName: vt.vaccineName, isCore: true, productName: "", batchNumber: "", administeredEpochDay: t,
      nextDueEpochDay: t + vt.defaultIntervalMonths * 30, intervalMonths: vt.defaultIntervalMonths, vetName: "", notes: vt.guidance, isDeleted: false });
  });
  state.settings.selectedPetId = id;
}

function openTemplateDialog() {
  openModal('<h3>Neues Tier aus Vorlage</h3>' + field("tplName", "Tiername *") + field("tplFilter", "Rasse / Tierart filtern (24 Vorlagen)") + '<div id="tplList" class="row-wrap"></div>'
    + '<div class="row-wrap" style="margin-top:10px"><button class="btn btn-primary" id="tplManual">Eigenes Profil anlegen</button><button class="btn" id="mCancel">Abbrechen</button></div>', () => {
    let chosen = null;
    const draw = () => {
      const q = val("tplFilter").toLowerCase();
      document.getElementById("tplList").innerHTML = breedTemplates.filter((t) => !q || (t.title + " " + t.breed + " " + speciesInfo(t.species).label).toLowerCase().includes(q))
        .map((t) => '<button class="chip' + (chosen === t.id ? " active" : "") + '" data-t="' + esc(t.id) + '">' + speciesInfo(t.species).emoji + " " + esc(t.title) + "</button>").join("");
      document.querySelectorAll("[data-t]").forEach((b) => b.onclick = () => {
        chosen = b.dataset.t;
        createPetFromTemplate(breedTemplates.find((t) => t.id === chosen), val("tplName"));
        closeModal();
        changed("Tierprofil angelegt.");
      });
    };
    draw();
    document.getElementById("tplFilter").oninput = draw;
    document.getElementById("tplManual").onclick = () => { closeModal(); openPetEditor(null); };
    document.getElementById("mCancel").onclick = closeModal;
  });
}

function openPetEditor(pet) {
  const p = pet || { name: "", species: "CAT", breed: "", sex: "UNKNOWN", neutered: false, birthDateEpochDay: 0, sizeClass: "MEDIUM", targetWeightGrams: 4500, microchipNumber: "",
    registryId: "", euPassportNumber: "", coatColor: "", allergies: "", chronicConditions: "", insuranceProvider: "", insurancePolicyNumber: "", notes: "" };
  openModal("<h3>" + (pet ? "Tierprofil bearbeiten" : "Tierprofil anlegen") + "</h3>"
    + field("pName", "Name *", p.name)
    + select("pSpecies", "Tierart", Object.values(PetSpecies).map((s) => [s.name, s.emoji + " " + s.label]), p.species)
    + field("pBreed", "Rasse", p.breed)
    + select("pSex", "Geschlecht", Object.entries(PetSex), p.sex)
    + check("pNeut", "Kastriert / Sterilisiert", p.neutered)
    + dateField("pBirth", "Geburtsdatum", p.birthDateEpochDay)
    + select("pSize", "Größenklasse (Hund)", Object.entries(DogSizeClass), p.sizeClass)
    + field("pTarget", "Zielgewicht in Gramm (z. B. 4500)", p.targetWeightGrams, "number")
    + field("pChip", "ISO-Mikrochip (15 Ziffern)", p.microchipNumber)
    + field("pReg", "TASSO / FINDEFIX Kenn-Nr.", p.registryId)
    + field("pEu", "EU-Heimtierausweis-Nr.", p.euPassportNumber)
    + field("pCoat", "Fellfarbe / Merkmale", p.coatColor)
    + field("pAllerg", "Allergien / Unverträglichkeiten", p.allergies)
    + field("pChron", "Vorerkrankungen", p.chronicConditions)
    + field("pIns", "Tierversicherung (Anbieter)", p.insuranceProvider)
    + field("pInsNo", "Versicherungsschein-Nr.", p.insurancePolicyNumber)
    + field("pNotes", "Notizen", p.notes, "textarea")
    + modalButtons(), () => bindModalSave(() => {
      const name = val("pName");
      if (!name) return toast("Bitte einen Namen eingeben.");
      const data = { name, species: val("pSpecies"), breed: val("pBreed"), sex: val("pSex"), neutered: checked("pNeut"), birthDateEpochDay: epochDayFromIso(val("pBirth")),
        sizeClass: val("pSize"), targetWeightGrams: Math.max(1, Math.round(num(val("pTarget"), 4500))), microchipNumber: val("pChip"), registryId: val("pReg"),
        euPassportNumber: val("pEu"), coatColor: val("pCoat"), allergies: val("pAllerg"), chronicConditions: val("pChron"), insuranceProvider: val("pIns"),
        insurancePolicyNumber: val("pInsNo"), notes: val("pNotes") };
      if (pet) Object.assign(pet, data);
      else {
        const id = allocId(state);
        state.pets.push({ id, ...data, primaryVetId: 0, photoPath: "", createdAtEpochMs: Date.now(), isDeleted: false });
        if (activePets().length === 1) state.settings.selectedPetId = id;
      }
      closeModal();
      changed("Tierprofil '" + name + "' gespeichert.");
    }));
}

// ---------- OCR ----------
function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = reject;
    r.readAsDataURL(file);
  });
}
function pickImage(capture) {
  return new Promise((resolve) => {
    const inp = document.createElement("input");
    inp.type = "file";
    inp.accept = "image/*";
    if (capture) inp.setAttribute("capture", "environment");
    inp.onchange = () => resolve(inp.files && inp.files[0] ? inp.files[0] : null);
    inp.click();
  });
}
async function shrinkImage(dataUrl) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const max = 1600;
      const s = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * s); c.height = Math.round(img.height * s);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      resolve(c.toDataURL("image/jpeg", 0.82));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}
async function startOcr(mode) {
  let dataUrl = null;
  try {
    if (mode === "camera" && Native?.scanDocument) {
      const res = await Native.scanDocument();
      if (res?.pages?.length) dataUrl = "data:image/jpeg;base64," + res.pages[0];
    }
  } catch (e) { if (String(e?.message || e).includes("cancel")) return; }
  if (!dataUrl) {
    const f = await pickImage(mode === "camera");
    if (!f) return;
    dataUrl = await fileToBase64(f);
  }
  ocrBusy = true; render();
  try {
    const small = await shrinkImage(dataUrl);
    let text = "";
    if (Native?.recognize) {
      const res = await Native.recognize({ data: small.split(",")[1] });
      text = res?.text || "";
    }
    await finishOcr(text, small, !Native?.recognize);
  } catch (e) {
    toast("OCR-Fehler: " + (e?.message || "Unbekannt"));
  }
  ocrBusy = false; render();
}
async function finishOcr(text, photo, manual) {
  const result = PetOcrParser.parse(text || "");
  const targetPetId = selectedPet()?.id || activePets()[0]?.id || 0;
  state.documents.push({ id: allocId(state), petId: targetPetId, category: result.detectedCategory, title: result.extractedClinicName || DocumentCategory[result.detectedCategory],
    filePath: photo || "", ocrRawText: String(text || "").slice(0, 4000), ocrSummary: result.summary, documentEpochDay: result.extractedDateEpochDay ?? today(), isDeleted: false });
  ocrPhoto = photo || "";
  ocrResult = result;
  persist();
  if (manual) showOcrTextEditor(photo);
  else { toast("Offline-OCR abgeschlossen & im Beleg-Tresor gespeichert."); showOcrResult(); }
}
function showOcrTextEditor(photo) {
  openModal('<h3>Erkannten Text prüfen</h3><p class="small">Texterkennung (Apple Vision) ist nur in der iOS-App verfügbar. Im Browser kannst du den Text des Belegs hier eintragen; der Parser wertet ihn identisch aus.</p>'
    + field("ocrTxt", "Text des Dokuments", "", "textarea") + modalButtons("Auswerten"), () => bindModalSave(() => {
      const text = document.getElementById("ocrTxt").value;
      const doc = state.documents[state.documents.length - 1];
      const result = PetOcrParser.parse(text);
      if (doc) { doc.ocrRawText = text.slice(0, 4000); doc.category = result.detectedCategory; doc.title = result.extractedClinicName || DocumentCategory[result.detectedCategory]; doc.ocrSummary = result.summary; doc.documentEpochDay = result.extractedDateEpochDay ?? today(); }
      ocrResult = result;
      persist(); closeModal(); render(); showOcrResult();
    }));
}
function showOcrResult() {
  const r = ocrResult;
  if (!r) return;
  const rows = [
    ["Kategorie", DocumentCategory[r.detectedCategory]],
    r.extractedClinicName ? ["Praxis / Klinik", r.extractedClinicName] : null,
    r.extractedAmountCents != null ? ["Betrag", euro(r.extractedAmountCents)] : null,
    r.extractedGotRate !== "NONE" ? ["GOT-Satz", GotRate[r.extractedGotRate].label] : null,
    r.extractedVaccineName ? ["Impfung", r.extractedVaccineName] : null,
    r.extractedBatchNumber ? ["Charge", r.extractedBatchNumber] : null,
    r.extractedMicrochip ? ["Mikrochip", F.formatMicrochip(r.extractedMicrochip)] : null,
    r.extractedDateEpochDay != null ? ["Datum", fdate(r.extractedDateEpochDay)] : null,
    r.extractedNextDueEpochDay != null ? ["Nächste Fälligkeit", fdate(r.extractedNextDueEpochDay)] : null,
    r.extractedKcalPer100g != null ? ["Energie", r.extractedKcalPer100g + " kcal/100g"] : null,
    r.extractedProteinPct != null ? ["Rohprotein", String(r.extractedProteinPct).replace(".", ",") + " %"] : null,
    r.extractedPackageGrams != null ? ["Packung", r.extractedPackageGrams + " g"] : null,
  ].filter(Boolean);
  openModal('<h3>Offline-OCR Ergebnis</h3>' + (ocrPhoto ? '<img src="' + ocrPhoto + '" class="ocrimg" alt="" />' : "")
    + rows.map(([k, v]) => '<div class="row"><span class="muted">' + esc(k) + "</span><b>" + esc(v) + "</b></div>").join("")
    + '<details><summary class="small">Rohtext</summary><pre class="raw">' + esc(r.rawText || "—") + "</pre></details>"
    + '<div class="row-wrap" style="margin-top:10px"><button class="btn btn-primary" id="ocrApply">Werte in Akte übernehmen</button><button class="btn" id="ocrKeep">Nur im Tresor behalten</button><button class="btn" id="ocrEdit">Text bearbeiten</button></div>', () => {
    document.getElementById("ocrApply").onclick = () => { applyOcrToRecords(r, selectedPet()?.id || 0); closeModal(); };
    document.getElementById("ocrKeep").onclick = () => { ocrResult = null; closeModal(); render(); };
    document.getElementById("ocrEdit").onclick = () => {
      closeModal();
      openModal('<h3>Text bearbeiten</h3>' + field("ocrTxt", "Text des Dokuments", r.rawText, "textarea") + modalButtons("Auswerten"), () => bindModalSave(() => {
        const text = document.getElementById("ocrTxt").value;
        ocrResult = PetOcrParser.parse(text);
        const doc = state.documents[state.documents.length - 1];
        if (doc && !doc.isDeleted) { doc.ocrRawText = text.slice(0, 4000); doc.category = ocrResult.detectedCategory; doc.ocrSummary = ocrResult.summary; }
        persist(); closeModal(); render(); showOcrResult();
      }));
    };
  });
}
function applyOcrToRecords(result, petId) {
  const targetPet = state.pets.find((p) => p.id === petId && !p.isDeleted) || activePets()[0] || null;
  const pid = targetPet?.id || 0;
  const t = today();
  let applied = 0;
  if (result.extractedMicrochip != null && targetPet && !String(targetPet.microchipNumber || "").trim()) { targetPet.microchipNumber = result.extractedMicrochip; applied++; }
  if (result.extractedVaccineName != null && pid > 0) {
    const adminDay = result.extractedDateEpochDay ?? t;
    state.vaccinations.push({ id: allocId(state), petId: pid, vaccineName: result.extractedVaccineName, isCore: true, productName: "", batchNumber: result.extractedBatchNumber || "",
      administeredEpochDay: adminDay, nextDueEpochDay: result.extractedNextDueEpochDay ?? adminDay + 365, intervalMonths: 12, vetName: result.extractedClinicName || "", notes: "Aus Offline-OCR übernommen", isDeleted: false });
    applied++;
  }
  if (result.extractedAmountCents != null && pid > 0) {
    state.expenses.push({ id: allocId(state), petId: pid, category: result.extractedGotRate === "EMERGENCY" ? "SURGERY_EMERGENCY" : "VET_CHECKUP",
      title: result.extractedClinicName || "Tierarztbeleg (OCR)", amountCents: result.extractedAmountCents, expenseEpochDay: result.extractedDateEpochDay ?? t,
      gotRate: result.extractedGotRate, reimbursedCents: 0, receiptPhotoPath: ocrPhoto || "", notes: result.summary, isDeleted: false });
    applied++;
  }
  ocrResult = null;
  changed(applied > 0 ? applied + " Datensatz/Datensätze aus OCR übernommen." : "Dokument ist bereits im Tresor gespeichert.");
}

// ---------- Cockpit ----------
const QUICK = [["ACTIVITY", "Gassi"], ["ACTIVITY", "Gespielt"], ["GROOMING", "Fellpflege"], ["GROOMING", "Zähne geputzt"], ["BEHAVIOR", "Training"]];
function routineCard() {
  const pets = scopedPets(), ids = new Set(pets.map((p) => p.id)), t = today();
  const items = CareRoutineEngine.today({ pets, foodPlans: state.foodPlans, medications: state.medications, careLogs: state.careLogs }, t);
  const streak = CareRoutineEngine.streak(state.careLogs, ids, t), days = CareRoutineEngine.lastDays(state.careLogs, ids, t), max = Math.max(1, ...days.map((x) => x.count));
  const open = items.reduce((n, i) => n + Math.max(i.target - i.done, 0), 0), sum = days.reduce((n, x) => n + x.count, 0);
  return '<section class="card"><div class="row"><div><h3 style="margin:0">Heute versorgen</h3><div class="small">' + (!items.length ? "Mit Futterplan oder Medikament entsteht hier die Tagesroutine." : open ? "Noch " + open + " offen" : "Alles erledigt. Gut gemacht!") + "</div></div>"
    + (streak ? '<span class="streak">' + icon("flame") + (streak === 1 ? "1 Tag" : streak + " Tage") + "</span>" : "") + "</div>"
    + (items.length ? '<div class="bar-track"><div class="bar-fill" style="width:' + Math.round(CareRoutineEngine.progress(items) * 100) + '%"></div></div>' : "")
    + items.map((i) => { const ok = i.done >= i.target; return '<div class="routine' + (ok ? " done" : "") + '">' + icon(i.kind === "FEEDING" ? "food" : "pill") + "<div><b>" + esc(i.petName) + ": " + esc(i.title) + '</b><div class="small">' + esc(i.detail) + " · " + i.done + "/" + i.target + '</div></div><button class="tick" ' + (ok ? "disabled" : 'data-routine="' + i.kind + ":" + i.entityId + '"') + ' aria-label="' + esc(i.petName + ": " + i.title + (ok ? " erledigt" : " abhaken")) + '">' + icon("check") + "</button></div>"; }).join("")
    + '<div class="days" role="img" aria-label="Einträge der letzten 14 Tage: ' + sum + '">' + days.map((x) => '<i class="' + (x.count ? "on" : "") + '" style="height:' + (x.count ? 25 + 75 * x.count / max : 12) + '%"></i>').join("") + '</div><div class="small" style="margin:4px 0 12px">Einträge der letzten 14 Tage</div>'
    + '<div class="small">Schnell ins Tagebuch für ' + (pets.length === 1 ? esc(pets[0].name) : pets.length + " Tiere") + '</div><div class="chip-row" style="margin-top:6px;margin-bottom:0">' + QUICK.map(([k, l]) => '<button class="chip" data-quick="' + k + ":" + l + '">' + l + "</button>").join("") + "</div></section>";
}
function recordHits() {
  if (recordQuery.trim().length < 2) return "";
  const hits = CareRoutineEngine.search(recordQuery, state);
  return '<div class="small">' + (hits.length ? hits.length + " Treffer" : "Nichts gefunden") + "</div>" + hits.map((x) => '<div class="list-item"><div><div class="small">' + esc(x.petName) + " · " + x.type + " · " + fdate(x.epochDay) + "</div><b>" + esc(x.title) + "</b>" + (x.detail ? '<div class="small">' + esc(x.detail) + "</div>" : "") + "</div></div>").join("");
}
function feedNow(plan) {
  const t = today(), portion = Math.max(Math.trunc(plan.dailyGrams / Math.max(plan.mealsPerDay, 1)), 1);
  plan.lastFedEpochDay = t; plan.stockGrams = Math.max(plan.stockGrams - portion, 0);
  state.careLogs.push({ id: allocId(state), petId: plan.petId, category: "FEEDING", title: CareRoutineEngine.feedingTitle(plan), severity: 0, logEpochDay: t, notes: portion + " g · Restvorrat: " + grams(plan.stockGrams), photoPath: "" });
  changed(plan.foodName + ": Mahlzeit (" + portion + " g) gebucht.", true);
}

function renderCockpit(c) {
  const score = healthScore();
  const al = alerts();
  const pets = activePets();
  const ms = PetAnalyticsEngine.evaluateMilestones({ pets: state.pets, vaccinations: state.vaccinations, weights: state.weights, documents: state.documents, foodPlans: state.foodPlans, vetContacts: state.vetContacts, checklists: state.checklists });
  let h = '<div class="chip-row"><button class="chip' + (!selectedPet() ? " active" : "") + '" data-selpet="0">Alle Tiere (' + pets.length + ")</button>"
    + pets.map((p) => '<button class="chip' + (selectedPet()?.id === p.id ? " active" : "") + '" data-selpet="' + p.id + '">' + speciesInfo(p.species).emoji + " " + esc(p.name) + "</button>").join("")
    + '<button class="chip" id="addPet">+ Tier</button></div>';
  if (pets.length) h += routineCard();
  h += '<div class="card hero-card"><div class="row"><div><div class="muted">Gesundheits- &amp; Vorsorge-Score</div><div class="hero-val">' + score.totalScore + '<span style="font-size:16px">/100</span></div><b>' + esc(score.statusLabel) + "</b></div>"
    + '<div class="score-ring" style="--p:' + score.totalScore + '"><span>' + score.totalScore + "%</span></div></div>"
    + '<div class="kpi-grid-4"><div class="kpi-box"><div class="kpi-label">Impfung</div><div class="kpi-val">' + score.vaccinationScore + '</div></div><div class="kpi-box"><div class="kpi-label">Parasiten &amp; Medi</div><div class="kpi-val">' + score.parasiteAndMedScore + '</div></div>'
    + '<div class="kpi-box"><div class="kpi-label">Gewicht/BCS</div><div class="kpi-val">' + score.weightAndBcsScore + '</div></div><div class="kpi-box"><div class="kpi-label">Akte</div><div class="kpi-val">' + score.dossierCompletenessScore + "</div></div></div>"
    + '<div class="row-wrap" style="margin-top:10px"><span class="badge badge-bad">' + score.overdueCount + ' überfällig</span><span class="badge badge-warn">' + score.dueSoonCount + ' bald fällig</span><span class="badge badge-info">' + score.activeMedsDueToday + " Medikamente heute offen</span></div>"
    + '<p class="small" style="margin-top:8px">' + esc(F.DISCLAIMER_SHORT) + "</p></div>";
  h += '<div class="card"><h3>Vorsorge-Radar</h3>' + (al.length === 0 ? empty("Alles im grünen Bereich") : al.map((a) => {
    const cls = a.urgency === "OVERDUE" ? "badge-bad" : a.urgency === "TODAY" ? "badge-warn" : a.urgency === "DUE_SOON" ? "badge-info" : "badge-good";
    const btn = a.actionType === "VACCINATION" || a.actionType === "PARASITE" ? "Erneuert" : a.actionType === "MEDICATION" ? "Gegeben" : a.actionType === "FOOD" ? "Öffnen" : "Abhaken";
    return '<div class="list-item"><div><span class="badge ' + cls + '">' + esc(AlertUrgency[a.urgency].label) + "</span> <b>" + esc(a.petName) + "</b> · " + esc(a.title) + '<div class="small">' + esc(a.subtitle) + "</div></div>"
      + '<button class="btn btn-sm" data-alert="' + esc(a.actionType) + ":" + a.targetEntityId + '">' + btn + "</button></div>";
  }).join("")) + "</div>";
  if (pets.length) h += '<div class="card"><h3>Ganze Akte durchsuchen</h3><input id="recQ" type="search" placeholder="z. B. Tollwut Luna" aria-label="Akte durchsuchen" value="' + esc(recordQuery) + '" /><div id="recHits">' + recordHits() + "</div></div>";
  h += '<div class="card"><h3>Beleg oder Impfpass scannen</h3><div class="row-wrap"><button class="btn btn-primary" id="camOcr">' + icon("camera") + 'Kamera</button><button class="btn" id="galOcr">' + icon("image") + 'Fotos</button></div>'
    + (ocrBusy ? '<p class="muted">Texterkennung läuft …</p>' : "") + (ocrResult ? '<button class="btn btn-sm" id="showOcr" style="margin-top:8px">Erkannten Text ansehen</button>' : "") + "</div>";
  const card = selectedPet() || pets[0];
  h += '<div class="card"><h3>Notfall- &amp; Entlaufen-Steckbrief</h3>' + (card ? '<p class="small">Chip, TASSO &amp; Tierarzt für ' + esc(card.name) + '</p><div class="row-wrap"><button class="btn" id="emergCard">Notfall-Steckbrief</button><button class="btn" id="sitterPlan">Sitter-Plan teilen</button></div>' : empty("Noch kein Tier angelegt.")) + "</div>";
  h += '<div class="card"><h3>Gift- &amp; Erste-Hilfe</h3><p class="small">45 Gifte &amp; 18 Guides</p><button class="btn" id="goKnow">Wissen öffnen</button></div>';
  h += '<div class="card"><h3>Meilensteine (' + ms.filter((m) => m.unlocked).length + "/8)</h3>" + ms.map((m) => '<div class="list-item"><div>' + (m.unlocked ? "🏅" : "⚪") + " <b>" + esc(m.title) + '</b><div class="small">' + esc(m.subtitle) + "</div></div></div>").join("") + "</div>";
  c.innerHTML = h;
  c.querySelectorAll("[data-selpet]").forEach((b) => b.onclick = () => { state.settings.selectedPetId = Number(b.dataset.selpet); persist(); render(); });
  c.querySelector("#addPet").onclick = openTemplateDialog;
  const rq = c.querySelector("#recQ"); if (rq) rq.oninput = () => { recordQuery = rq.value; c.querySelector("#recHits").innerHTML = recordHits(); };
  c.querySelectorAll("[data-routine]").forEach((b) => b.onclick = () => {
    const [kind, id] = b.dataset.routine.split(":");
    if (kind === "FEEDING") feedNow(state.foodPlans.find((f) => f.id === Number(id))); else markMedicationGiven(state.medications.find((m) => m.id === Number(id)));
  });
  c.querySelectorAll("[data-quick]").forEach((b) => b.onclick = () => {
    const [cat, title] = b.dataset.quick.split(":");
    scopedPets().forEach((p) => state.careLogs.push({ id: allocId(state), petId: p.id, category: cat, title, severity: 0, logEpochDay: today(), notes: "", photoPath: "" }));
    changed(title + " eingetragen.", true);
  });
  c.querySelectorAll("[data-alert]").forEach((b) => b.onclick = () => {
    const [type, idStr] = b.dataset.alert.split(":");
    const id = Number(idStr);
    const t = today();
    if (type === "VACCINATION") { const v = state.vaccinations.find((x) => x.id === id); if (v) { v.administeredEpochDay = t; v.nextDueEpochDay = plusMonths(t, Math.max(v.intervalMonths, 1)); changed("Impfung '" + v.vaccineName + "' auf heute aktualisiert.", true); } }
    else if (type === "PARASITE") { const p = state.parasites.find((x) => x.id === id); if (p) { p.administeredEpochDay = t; p.nextDueEpochDay = t + Math.max(p.intervalDays, 7); changed("Prophylaxe '" + p.productName + "' für heute abgehakt.", true); } }
    else if (type === "MEDICATION") { const m = state.medications.find((x) => x.id === id); if (m) markMedicationGiven(m); }
    else if (type === "FOOD") { tab = 2; sub.weight = 1; render(); }
    else if (type === "VISIT") { tab = 2; sub.weight = 3; render(); }
  });
  c.querySelector("#camOcr").onclick = () => startOcr("camera");
  c.querySelector("#galOcr").onclick = () => startOcr("gallery");
  const so = c.querySelector("#showOcr"); if (so) so.onclick = showOcrResult;
  if (card) {
    c.querySelector("#emergCard").onclick = () => {
      const meds = state.medications.filter((m) => m.petId === card.id && m.isActive && !m.isDeleted);
      const text = PetAnalyticsEngine.buildEmergencyCardText(card, state.settings.ownerName, state.settings.ownerPhone, state.settings.ownerAddress, primaryVet(), meds);
      showTextDialog("Notfall- & Entlaufen-Steckbrief", text);
    };
    c.querySelector("#sitterPlan").onclick = () => {
      const text = PetAnalyticsEngine.buildSitterHandoverText(card, state.foodPlans, state.medications, primaryVet(), state.settings.ownerName, state.settings.ownerPhone);
      showTextDialog("Urlaubs- & Sitter-Übergabeplan (" + card.name + ")", text);
    };
  }
  c.querySelector("#goKnow").onclick = () => { tab = 4; render(); };
}

function showTextDialog(title, text) {
  openModal("<h3>" + esc(title) + '</h3><pre class="raw">' + esc(text) + '</pre><div class="row-wrap"><button class="btn btn-primary" id="tShare">Teilen</button><button class="btn" id="mCancel">Schließen</button></div>', () => {
    document.getElementById("tShare").onclick = () => shareText(text, title);
    document.getElementById("mCancel").onclick = closeModal;
  });
}

function markMedicationGiven(m) {
  const t = today();
  m.lastGivenEpochDay = t;
  m.totalDosesGiven = (m.totalDosesGiven || 0) + 1;
  state.careLogs.push({ id: allocId(state), petId: m.petId, category: "MEDICATION", title: "Medikament gegeben: " + m.name, severity: 0, logEpochDay: t, notes: m.dosage + " (" + m.frequency + ")", photoPath: "" });
  changed(m.name + " für heute abgehakt.", true);
}

// ---------- Tiere (Profile, Impfpass, Parasiten, Medikamente, Zahn & Pflege) ----------

function dueBadge(nextDue) {
  if (!nextDue || nextDue <= 0) return "";
  const d = nextDue - today();
  if (d < 0) return '<span class="badge badge-bad">' + (-d) + " T. überfällig</span>";
  if (d === 0) return '<span class="badge badge-warn">heute fällig</span>';
  if (d <= state.settings.reminderLeadDays) return '<span class="badge badge-info">in ' + d + " T.</span>";
  return '<span class="badge badge-good">in ' + d + " T.</span>";
}

function renderPets(c) {
  let h = subTabs("pets", ["Profile (" + activePets().length + ")", "Impfpass", "Parasiten", "Medikamente", "Zahn &amp; Pflege"]);
  if (sub.pets === 0) h += petsProfiles();
  else if (sub.pets === 1) h += petsVaccinations();
  else if (sub.pets === 2) h += petsParasites();
  else if (sub.pets === 3) h += petsMedications();
  else h += dentalGrooming();
  c.innerHTML = h;
  bindSubTabs(c);
  bindPets(c);
}

function petsProfiles() {
  const pets = activePets();
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newTpl">+ Tier aus Vorlage</button><button class="btn" id="newPet">Eigenes Profil</button></div>';
  if (!pets.length) return h + '<div class="card">' + empty("Noch kein Tierprofil gespeichert.") + '<button class="btn btn-primary" id="firstPet">Erstes Tier anlegen</button></div>';
  pets.forEach((p) => {
    const sp = speciesInfo(p.species);
    const trend = PetAnalyticsEngine.analyzeWeight(p, state.weights);
    const age = p.birthDateEpochDay > 0 ? ((today() - p.birthDateEpochDay) / 365.25) : null;
    h += '<div class="card"><div class="row"><h3 style="margin:0">' + sp.emoji + " " + esc(p.name) + '</h3><span class="badge badge-info">' + esc(sp.label) + "</span></div>"
      + '<div class="small">' + esc(p.breed || "Rasse nicht angegeben") + " · " + esc(PetSex[p.sex] || "Unbekannt") + (p.neutered ? " · kastriert" : "") + (age !== null ? " · " + age.toFixed(1).replace(".", ",") + " Jahre (≈ " + PetCalculators.calculateHumanYears(age, p.species, p.sizeClass) + " Menschenjahre)" : "") + "</div>"
      + '<div class="kpi-grid"><div class="kpi-box"><div class="kpi-label">Zielgewicht</div><div class="kpi-val">' + grams(p.targetWeightGrams) + '</div></div><div class="kpi-box"><div class="kpi-label">Aktuell</div><div class="kpi-val">' + (trend ? grams(trend.latestGrams) + " · BCS " + trend.latestBcs : "—") + "</div></div></div>"
      + '<div class="small" style="margin-top:8px">Mikrochip: ' + (p.microchipNumber ? esc(F.formatMicrochip(p.microchipNumber)) + (F.isValidIsoMicrochip(p.microchipNumber) ? " ✓" : ' <span class="warn">(keine 15 Ziffern)</span>') : "—")
      + "<br>TASSO / FINDEFIX: " + esc(p.registryId || "—") + " · EU-Ausweis: " + esc(p.euPassportNumber || "—")
      + (p.allergies ? '<br><span class="warn">Allergien: ' + esc(p.allergies) + "</span>" : "") + (p.chronicConditions ? "<br>Vorerkrankungen: " + esc(p.chronicConditions) : "")
      + (p.insuranceProvider ? "<br>Versicherung: " + esc(p.insuranceProvider) + (p.insurancePolicyNumber ? " (" + esc(p.insurancePolicyNumber) + ")" : "") : "")
      + (p.notes ? "<br>" + esc(p.notes) : "") + "</div>"
      + '<div class="row-wrap" style="margin-top:8px"><button class="btn btn-sm" data-editpet="' + p.id + '">Bearbeiten</button><button class="btn btn-sm" data-card="' + p.id + '">Notfall-Steckbrief</button><button class="btn btn-sm btn-danger" data-delpet="' + p.id + '">In Papierkorb</button></div></div>';
  });
  return h;
}

function petsVaccinations() {
  const list = live(state.vaccinations).filter(inScope).sort((a, b) => a.nextDueEpochDay - b.nextDueEpochDay);
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newVax">+ Impfung eintragen</button></div>';
  h += '<div class="card"><h3>Impfpass</h3>' + (list.length ? list.map((v) => '<div class="list-item"><div><b>' + esc(v.vaccineName) + "</b> " + dueBadge(v.nextDueEpochDay) + '<div class="small">' + esc(petName(v.petId)) + " · Geimpft: " + fdate(v.administeredEpochDay) + " · Nächste: " + fdate(v.nextDueEpochDay)
    + (v.batchNumber ? " · Ch.: " + esc(v.batchNumber) : "") + (v.productName ? " · " + esc(v.productName) : "") + (v.notes ? "<br>" + esc(v.notes) : "") + "</div></div>"
    + '<div class="row-wrap"><button class="btn btn-sm" data-renewvax="' + v.id + '">Heute ✓</button><button class="btn btn-sm" data-editvax="' + v.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delvax="' + v.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Noch keine Impfungen eingetragen.")) + "</div>";
  return h;
}

function openVaxEditor(v) {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  const x = v || { petId: selectedPet()?.id || activePets()[0].id, vaccineName: "", isCore: true, productName: "", batchNumber: "", administeredEpochDay: today(), nextDueEpochDay: today() + 365, intervalMonths: 12, vetName: "", notes: "" };
  const tplOpts = vaccineTemplates.map((t, i) => [i, speciesInfo(t.species).label + ": " + t.vaccineName]);
  openModal("<h3>" + (v ? "Impfung bearbeiten" : "Impfung eintragen") + "</h3>"
    + (v ? "" : select("vTpl", "STIKO-Vet-Vorlagen:", [["", "— Vorlage wählen —"], ...tplOpts], ""))
    + select("vPet", "Tier", petOptions(), x.petId) + field("vName", "Impfung *", x.vaccineName) + field("vProd", "Impfstoff (z. B. Purevax / Nobivac)", x.productName)
    + field("vBatch", "Chargennummer", x.batchNumber) + dateField("vAdmin", "Geimpft am", x.administeredEpochDay) + dateField("vNext", "Nächste Impfung", x.nextDueEpochDay)
    + field("vInt", "Intervall (Monate)", x.intervalMonths, "number") + check("vCore", "Kernimpfung (Core)", x.isCore) + field("vVet", "Tierarztpraxis", x.vetName) + field("vNotes", "Notizen", x.notes, "textarea")
    + modalButtons(), () => {
      const tpl = document.getElementById("vTpl");
      if (tpl) tpl.onchange = () => {
        const t = vaccineTemplates[Number(tpl.value)];
        if (!t) return;
        document.getElementById("vName").value = t.vaccineName;
        document.getElementById("vInt").value = t.defaultIntervalMonths;
        document.getElementById("vNotes").value = t.guidance;
        const a = epochDayFromIso(val("vAdmin")) || today();
        document.getElementById("vNext").value = isoDate(plusMonths(a, t.defaultIntervalMonths));
      };
      bindModalSave(() => {
        const name = val("vName");
        if (!name) return toast("Bitte Impfung angeben.");
        const data = { petId: Number(val("vPet")), vaccineName: name, productName: val("vProd"), batchNumber: val("vBatch"), administeredEpochDay: epochDayFromIso(val("vAdmin")) || today(),
          nextDueEpochDay: epochDayFromIso(val("vNext")), intervalMonths: Math.max(1, Math.round(num(val("vInt"), 12))), isCore: checked("vCore"), vetName: val("vVet"), notes: val("vNotes") };
        if (v) Object.assign(v, data);
        else state.vaccinations.push({ id: allocId(state), ...data, isDeleted: false });
        closeModal();
        changed("Impfung '" + name + "' gespeichert.");
      });
    });
}

function petsParasites() {
  const list = live(state.parasites).filter(inScope).sort((a, b) => a.nextDueEpochDay - b.nextDueEpochDay);
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newPar">+ Parasitenprophylaxe erfassen</button></div>';
  h += '<div class="card"><h3>Parasitenprophylaxe</h3>' + (list.length ? list.map((p) => '<div class="list-item"><div><b>' + esc(ParasiteType[p.parasiteType] || p.parasiteType) + "</b> " + dueBadge(p.nextDueEpochDay) + '<div class="small">' + esc(petName(p.petId)) + " · " + esc(p.productName) + " (" + esc(p.applicationForm) + ") · alle " + p.intervalDays + " Tage<br>Zuletzt: " + fdate(p.administeredEpochDay) + " · Nächste: " + fdate(p.nextDueEpochDay) + "</div></div>"
    + '<div class="row-wrap"><button class="btn btn-sm" data-renewpar="' + p.id + '">Heute ✓</button><button class="btn btn-sm" data-editpar="' + p.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delpar="' + p.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Noch keine Parasitenprophylaxe erfasst.")) + "</div>";
  return h;
}

function openParEditor(p) {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  const x = p || { petId: selectedPet()?.id || activePets()[0].id, parasiteType: "TICKS", productName: "", applicationForm: "Spot-on", administeredEpochDay: today(), nextDueEpochDay: today() + 30, intervalDays: 30, notes: "" };
  openModal("<h3>" + (p ? "Prophylaxe bearbeiten" : "Parasitenprophylaxe erfassen") + "</h3>"
    + (p ? "" : select("xTpl", "Vorlagen:", [["", "— Vorlage wählen —"], ...parasiteTemplates.map((t, i) => [i, speciesInfo(t.species).label + ": " + (ParasiteType[t.parasiteType] || t.parasiteType) + " – " + t.defaultProductHint])], ""))
    + select("xPet", "Tier", petOptions(), x.petId) + select("xType", "Art", Object.entries(ParasiteType), x.parasiteType)
    + field("xProd", "Präparat / Methode *", x.productName) + field("xForm", "Form (Spot-on / Tablette / Halsband / Kotprobe)", x.applicationForm)
    + dateField("xAdmin", "Angewendet am", x.administeredEpochDay) + field("xInt", "Intervall (Tage, z. B. 30 oder 90)", x.intervalDays, "number") + dateField("xNext", "Nächste Fälligkeit", x.nextDueEpochDay)
    + field("xNotes", "Notizen", x.notes, "textarea") + modalButtons(), () => {
      const tpl = document.getElementById("xTpl");
      if (tpl) tpl.onchange = () => {
        const t = parasiteTemplates[Number(tpl.value)];
        if (!t) return;
        document.getElementById("xType").value = t.parasiteType;
        document.getElementById("xProd").value = t.defaultProductHint;
        document.getElementById("xForm").value = t.form;
        document.getElementById("xInt").value = t.intervalDays;
        document.getElementById("xNotes").value = t.guidance;
        document.getElementById("xNext").value = isoDate((epochDayFromIso(val("xAdmin")) || today()) + t.intervalDays);
      };
      bindModalSave(() => {
        const prod = val("xProd");
        if (!prod) return toast("Bitte Präparat angeben.");
        const data = { petId: Number(val("xPet")), parasiteType: val("xType"), productName: prod, applicationForm: val("xForm"), administeredEpochDay: epochDayFromIso(val("xAdmin")) || today(),
          intervalDays: Math.max(1, Math.round(num(val("xInt"), 30))), nextDueEpochDay: epochDayFromIso(val("xNext")), notes: val("xNotes") };
        if (p) Object.assign(p, data);
        else state.parasites.push({ id: allocId(state), ...data, isDeleted: false });
        closeModal();
        changed("Parasitenprophylaxe '" + prod + "' gespeichert.");
      });
    });
}

function petsMedications() {
  const list = live(state.medications).filter(inScope).sort((a, b) => (Number(b.isActive) - Number(a.isActive)) || (b.startEpochDay - a.startEpochDay));
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newMed">+ Medikament hinzufügen</button></div>';
  h += '<div class="card"><h3>Medikamente</h3>' + (list.length ? list.map((m) => '<div class="list-item"><div><b>' + esc(m.name) + "</b> " + (m.isActive ? (m.lastGivenEpochDay >= today() ? '<span class="badge badge-good">heute gegeben</span>' : '<span class="badge badge-warn">heute offen</span>') : '<span class="badge badge-info">beendet</span>')
    + '<div class="small">' + esc(petName(m.petId)) + " · " + esc(m.dosage) + " · " + esc(m.frequency) + " · Gaben gesamt: " + (m.totalDosesGiven || 0) + (m.activeIngredient ? "<br>Wirkstoff: " + esc(m.activeIngredient) : "") + "<br>Beginn: " + fdate(m.startEpochDay) + (m.endEpochDay > 0 ? " · Ende: " + fdate(m.endEpochDay) : "") + (m.notes ? "<br>" + esc(m.notes) : "") + "</div></div>"
    + '<div class="row-wrap">' + (m.isActive ? '<button class="btn btn-sm" data-givemed="' + m.id + '">Geben</button>' : "") + '<button class="btn btn-sm" data-editmed="' + m.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delmed="' + m.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Keine aktiven Medikamente eingetragen.")) + "</div>";
  return h;
}

function openMedEditor(m) {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  const x = m || { petId: selectedPet()?.id || activePets()[0].id, name: "", activeIngredient: "", dosage: "", frequency: "1x täglich", startEpochDay: today(), endEpochDay: 0, isActive: true, notes: "" };
  openModal("<h3>" + (m ? "Medikament bearbeiten" : "Medikament hinzufügen") + "</h3>" + select("mPet", "Tier", petOptions(), x.petId) + field("mName", "Medikamentenname *", x.name)
    + field("mIng", "Wirkstoff (optional)", x.activeIngredient) + field("mDose", "Dosierung (z. B. 1/2 Tablette, 2 ml) *", x.dosage) + field("mFreq", "Häufigkeit (z. B. 2x täglich)", x.frequency)
    + dateField("mStart", "Beginn", x.startEpochDay) + dateField("mEnd", "Ende (optional)", x.endEpochDay) + check("mActive", "Aktiv", x.isActive) + field("mNotes", "Hinweise (z. B. mit Futter)", x.notes, "textarea") + modalButtons(), () => bindModalSave(() => {
      const name = val("mName"), dose = val("mDose");
      if (!name || !dose) return toast("Bitte Name und Dosierung angeben.");
      const data = { petId: Number(val("mPet")), name, activeIngredient: val("mIng"), dosage: dose, frequency: val("mFreq") || "1x täglich", startEpochDay: epochDayFromIso(val("mStart")) || today(), endEpochDay: epochDayFromIso(val("mEnd")), isActive: checked("mActive"), notes: val("mNotes") };
      if (m) Object.assign(m, data);
      else state.medications.push({ id: allocId(state), ...data, lastGivenEpochDay: 0, totalDosesGiven: 0, isDeleted: false });
      closeModal();
      changed("Medikament '" + name + "' gespeichert.");
    }));
}

function dentalGrooming() {
  const st = dentalStages.find((s) => s.stage === dentalStage) || dentalStages[0];
  let h = '<div class="card"><h3>Zahnstatus-Guide</h3><div class="row-wrap">' + dentalStages.map((s) => '<button class="chip' + (s.stage === dentalStage ? " active" : "") + '" data-dental="' + s.stage + '">Stufe ' + s.stage + "</button>").join("") + "</div>"
    + "<b>" + esc(st.title) + '</b><p class="small">Merkmale: ' + esc(st.visualSigns) + '</p><p class="small">Empfehlung: ' + esc(st.recommendation) + "</p></div>";
  h += '<div class="card"><h3>Fell-, Krallen- &amp; Ohrenpflege</h3>' + groomingProfiles.map((p) => '<details class="lib"><summary><b>' + esc(p.title) + "</b></summary><p class=\"small\">Bürsten: " + esc(p.brushingInterval) + "<br>Krallen &amp; Ohren: " + esc(p.clawAndEarHint) + "<br>Hinweis: " + esc(p.specialNotes) + "</p></details>").join("") + "</div>";
  h += '<div class="card"><h3>Schmerzzeichen erkennen</h3>' + painSignalGuides.map((g) => '<details class="lib"><summary><b>' + esc(g.speciesLabel) + "</b></summary>" + g.subtleSigns.map((s) => '<div class="small">• ' + esc(s) + "</div>").join("") + '<p class="small warn">' + esc(g.note) + "</p></details>").join("") + "</div>";
  return h;
}

function bindPets(c) {
  const on = (sel, fn) => c.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
  const q = (id) => c.querySelector("#" + id);
  if (q("newTpl")) q("newTpl").onclick = openTemplateDialog;
  if (q("newPet")) q("newPet").onclick = () => openPetEditor(null);
  if (q("firstPet")) q("firstPet").onclick = openTemplateDialog;
  on("[data-editpet]", (b) => openPetEditor(state.pets.find((p) => p.id === Number(b.dataset.editpet))));
  on("[data-delpet]", (b) => { const p = state.pets.find((x) => x.id === Number(b.dataset.delpet)); if (p) { p.isDeleted = true; if (state.settings.selectedPetId === p.id) state.settings.selectedPetId = 0; changed("Tierprofil in den Papierkorb verschoben.", true); } });
  on("[data-card]", (b) => { const p = state.pets.find((x) => x.id === Number(b.dataset.card)); showTextDialog("Notfall- & Entlaufen-Steckbrief", PetAnalyticsEngine.buildEmergencyCardText(p, state.settings.ownerName, state.settings.ownerPhone, state.settings.ownerAddress, primaryVet(), state.medications.filter((m) => m.petId === p.id && m.isActive && !m.isDeleted))); });
  if (q("newVax")) q("newVax").onclick = () => openVaxEditor(null);
  on("[data-editvax]", (b) => openVaxEditor(state.vaccinations.find((x) => x.id === Number(b.dataset.editvax))));
  on("[data-renewvax]", (b) => { const v = state.vaccinations.find((x) => x.id === Number(b.dataset.renewvax)); const t = today(); v.administeredEpochDay = t; v.nextDueEpochDay = plusMonths(t, Math.max(v.intervalMonths, 1)); changed("Impfung '" + v.vaccineName + "' auf heute aktualisiert.", true); });
  on("[data-delvax]", (b) => { state.vaccinations.find((x) => x.id === Number(b.dataset.delvax)).isDeleted = true; changed("Impfung in den Papierkorb verschoben.", true); });
  if (q("newPar")) q("newPar").onclick = () => openParEditor(null);
  on("[data-editpar]", (b) => openParEditor(state.parasites.find((x) => x.id === Number(b.dataset.editpar))));
  on("[data-renewpar]", (b) => { const p = state.parasites.find((x) => x.id === Number(b.dataset.renewpar)); const t = today(); p.administeredEpochDay = t; p.nextDueEpochDay = t + Math.max(p.intervalDays, 7); changed("Prophylaxe '" + p.productName + "' für heute abgehakt.", true); });
  on("[data-delpar]", (b) => { state.parasites.find((x) => x.id === Number(b.dataset.delpar)).isDeleted = true; changed("Prophylaxe in den Papierkorb verschoben.", true); });
  if (q("newMed")) q("newMed").onclick = () => openMedEditor(null);
  on("[data-editmed]", (b) => openMedEditor(state.medications.find((x) => x.id === Number(b.dataset.editmed))));
  on("[data-givemed]", (b) => markMedicationGiven(state.medications.find((x) => x.id === Number(b.dataset.givemed))));
  on("[data-delmed]", (b) => { state.medications.find((x) => x.id === Number(b.dataset.delmed)).isDeleted = true; changed("Medikament in den Papierkorb verschoben.", true); });
  on("[data-dental]", (b) => { dentalStage = Number(b.dataset.dental); render(); });
}

// ---------- Gewicht / Futter / Tagebuch / TA-Besuche / Futter-Labor ----------
function renderWeight(c) {
  let h = subTabs("weight", ["Gewicht &amp; BCS", "Futterplan", "Tagebuch", "TA-Besuche", "Futter-Labor"]);
  if (sub.weight === 0) h += weightTab();
  else if (sub.weight === 1) h += foodTab();
  else if (sub.weight === 2) h += diaryTab();
  else if (sub.weight === 3) h += visitsTab();
  else h += nutritionLab();
  c.innerHTML = h;
  bindSubTabs(c);
  bindWeight(c);
}

function weightChart(entries, target) {
  if (entries.length < 2) return "";
  const W = 320, H = 120, pad = 10;
  const vals = entries.map((e) => e.weightGrams).concat(target > 0 ? [target] : []);
  const min = Math.min(...vals), max = Math.max(...vals);
  const span = Math.max(max - min, 1);
  const pts = entries.map((e, i) => [pad + (i * (W - 2 * pad)) / (entries.length - 1), H - pad - ((e.weightGrams - min) / span) * (H - 2 * pad)]);
  const ty = target > 0 ? H - pad - ((target - min) / span) * (H - 2 * pad) : null;
  return '<svg viewBox="0 0 ' + W + " " + H + '" class="chart">' + (ty !== null ? '<line x1="0" x2="' + W + '" y1="' + ty + '" y2="' + ty + '" stroke="var(--accent-2)" stroke-dasharray="4 4" />' : "")
    + '<polyline fill="none" stroke="var(--accent)" stroke-width="2.5" points="' + pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ") + '" />'
    + pts.map((p) => '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="var(--accent)" />').join("") + "</svg>";
}

function weightTab() {
  const pets = scopedPets();
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newWeight">+ Gewicht &amp; BCS erfassen</button></div>';
  if (!pets.length) return h + '<div class="card">' + empty("Noch kein Tierprofil gespeichert.") + "</div>";
  pets.forEach((p) => {
    const trend = PetAnalyticsEngine.analyzeWeight(p, state.weights);
    const entries = state.weights.filter((w) => w.petId === p.id).sort((a, b) => (a.measuredEpochDay - b.measuredEpochDay) || (a.id - b.id));
    h += '<div class="card"><h3>' + speciesInfo(p.species).emoji + " " + esc(p.name) + "</h3>";
    if (trend) {
      const bcsInfo = PetBcsAndVitalGuide.detailFor(trend.latestBcs);
      h += '<div class="kpi-grid"><div class="kpi-box"><div class="kpi-label">Aktuell</div><div class="kpi-val">' + grams(trend.latestGrams) + '</div></div><div class="kpi-box"><div class="kpi-label">Delta</div><div class="kpi-val">' + (trend.deltaGrams >= 0 ? "+" : "") + trend.deltaGrams + " g (" + String(trend.deltaPercent).replace(".", ",") + ' %)</div></div>'
        + '<div class="kpi-box"><div class="kpi-label">Ziel</div><div class="kpi-val">' + grams(trend.targetGrams) + " (" + (trend.targetDiffGrams >= 0 ? "+" : "") + trend.targetDiffGrams + ' g)</div></div><div class="kpi-box"><div class="kpi-label">BCS</div><div class="kpi-val">' + trend.latestBcs + "/9</div></div></div>";
      h += weightChart(entries, p.targetWeightGrams);
      h += '<p class="small">' + esc(bcsInfo.label) + ": " + esc(bcsInfo.ribsAndWaist) + "</p>";
      if (trend.warningText) h += '<p class="small warn">' + esc(trend.warningText) + "</p>";
    } else h += empty("Noch keine Gewichtsmessung.");
    h += entries.slice().reverse().map((w) => '<div class="list-item"><div>' + fdate(w.measuredEpochDay) + " · <b>" + grams(w.weightGrams) + "</b> · BCS " + w.bodyConditionScore + "/9" + (w.notes ? '<div class="small">' + esc(w.notes) + "</div>" : "") + '</div><button class="btn btn-sm btn-danger" data-delweight="' + w.id + '" aria-label="Löschen">' + icon("trash") + '</button></div>').join("");
    h += "</div>";
  });
  h += '<div class="card"><h3>BCS-Leitfaden (1–9)</h3>' + bcsLevels.map((b) => '<details class="lib"><summary><b>' + b.score + " — " + esc(b.label) + '</b></summary><p class="small">' + esc(b.ribsAndWaist) + "<br>" + esc(b.actionHint) + "</p></details>").join("") + "</div>";
  return h;
}

function openWeightEditor() {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  const pid = selectedPet()?.id || activePets()[0].id;
  openModal("<h3>Gewicht &amp; BCS erfassen</h3>" + select("wPet", "Tier", petOptions(), pid) + field("wKg", "Gewicht in kg (z. B. 4,35)", "", "text", 'inputmode="decimal"')
    + '<label class="fld">Body Condition Score (BCS): <b id="bcsLbl">5</b>/9 (4–5 = Ideal)<input id="wBcs" type="range" min="1" max="9" value="5" /></label>'
    + dateField("wDate", "Gemessen am", today()) + field("wNotes", "Notiz", "") + modalButtons(), () => {
      document.getElementById("wBcs").oninput = (e) => { document.getElementById("bcsLbl").textContent = e.target.value; };
      bindModalSave(() => {
        const kg = num(val("wKg"), 0);
        if (kg <= 0) return toast("Bitte Gewicht eingeben.");
        const g = Math.round(kg * 1000);
        state.weights.push({ id: allocId(state), petId: Number(val("wPet")), weightGrams: g, bodyConditionScore: Number(val("wBcs")), measuredEpochDay: epochDayFromIso(val("wDate")) || today(), notes: val("wNotes") });
        closeModal();
        changed("Gewicht " + grams(g) + " gespeichert.");
      });
    });
}

function foodTab() {
  const plans = state.foodPlans.filter(inScope).sort((a, b) => (Number(b.isActive) - Number(a.isActive)) || (a.id - b.id));
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newFood">+ Futterplan anlegen</button></div>';
  h += '<div class="card"><h3>Futterplan</h3>' + (plans.length ? plans.map((f) => {
    const days = f.dailyGrams > 0 ? Math.trunc(f.stockGrams / f.dailyGrams) : 0;
    return '<div class="list-item"><div><b>' + esc(f.foodName) + "</b> " + (f.isActive ? "" : '<span class="badge badge-info">inaktiv</span>') + (days <= 5 && f.isActive ? ' <span class="badge badge-warn">Vorrat ~' + days + " T.</span>" : "")
      + '<div class="small">' + esc(petName(f.petId)) + " · " + esc(f.foodType) + (f.brand ? " · " + esc(f.brand) : "") + " · " + f.dailyGrams + " g/Tag auf " + f.mealsPerDay + " Mahlzeiten · " + f.kcalPer100g + " kcal/100g<br>Vorrat: " + grams(f.stockGrams) + " (~" + days + " Tage)" + (f.lastFedEpochDay > 0 ? " · zuletzt gefüttert: " + fdate(f.lastFedEpochDay) : "") + (f.intolerances ? '<br><span class="warn">Unverträglichkeiten: ' + esc(f.intolerances) + "</span>" : "") + "</div></div>"
      + '<div class="row-wrap"><button class="btn btn-sm" data-feed="' + f.id + '">Gefüttert</button><button class="btn btn-sm" data-editfood="' + f.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delfood="' + f.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>';
  }).join("") : empty("Noch kein Futterplan hinterlegt.")) + "</div>";
  return h;
}

function openFoodEditor(f) {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  const x = f || { petId: selectedPet()?.id || activePets()[0].id, foodName: "", brand: "", foodType: "Nassfutter", kcalPer100g: 95, dailyGrams: 240, mealsPerDay: 2, stockGrams: 2400, intolerances: "", isActive: true, notes: "" };
  openModal("<h3>" + (f ? "Futterplan bearbeiten" : "Futterplan anlegen") + "</h3>" + select("fPet", "Tier", petOptions(), x.petId) + field("fName", "Futtername / Sorte *", x.foodName) + field("fBrand", "Marke", x.brand)
    + field("fType", "Typ (Nassfutter / Trocken / BARF / Diät)", x.foodType) + field("fKcal", "kcal pro 100 g", x.kcalPer100g, "number") + field("fDaily", "Tagesmenge (g)", x.dailyGrams, "number")
    + field("fMeals", "Mahlzeiten pro Tag", x.mealsPerDay, "number") + field("fStock", "Aktueller Vorrat (g)", x.stockGrams, "number") + field("fIntol", "Unverträglichkeiten", x.intolerances)
    + check("fActive", "Aktiv", x.isActive) + field("fNotes", "Notizen", x.notes, "textarea") + modalButtons(), () => bindModalSave(() => {
      const name = val("fName");
      if (!name) return toast("Bitte Futtername angeben.");
      const data = { petId: Number(val("fPet")), foodName: name, brand: val("fBrand"), foodType: val("fType"), kcalPer100g: Math.round(num(val("fKcal"), 95)), dailyGrams: Math.round(num(val("fDaily"), 240)),
        mealsPerDay: Math.max(1, Math.round(num(val("fMeals"), 2))), stockGrams: Math.max(0, Math.round(num(val("fStock"), 0))), intolerances: val("fIntol"), isActive: checked("fActive"), notes: val("fNotes") };
      if (f) Object.assign(f, data);
      else state.foodPlans.push({ id: allocId(state), ...data, lastFedEpochDay: 0 });
      closeModal();
      changed("Futterplan '" + name + "' gespeichert.");
    }));
}

function diaryTab() {
  const q = diaryQuery.toLowerCase();
  const logs = state.careLogs.filter(inScope).filter((l) => !q || (l.title + " " + l.notes + " " + (CareLogCategory[l.category] || "")).toLowerCase().includes(q))
    .sort((a, b) => (b.logEpochDay - a.logEpochDay) || (b.id - a.id));
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newLog">+ Tagebuch-Eintrag</button></div>';
  h += '<input id="diaryQ" placeholder="Tagebuch durchsuchen..." value="' + esc(diaryQuery) + '" />';
  h += '<div class="card"><h3>Tagebuch</h3>' + (logs.length ? logs.map((l) => '<div class="list-item"><div><b>' + esc(l.title) + '</b> <span class="badge badge-info">' + esc(CareLogCategory[l.category] || l.category) + "</span>"
    + '<div class="small">' + esc(petName(l.petId)) + " · " + fdate(l.logEpochDay) + (l.severity ? " · Schweregrad " + l.severity + "/3" : "") + (l.notes ? "<br>" + esc(l.notes) : "") + "</div></div>"
    + '<button class="btn btn-sm btn-danger" data-dellog="' + l.id + '" aria-label="Löschen">' + icon("trash") + '</button></div>').join("") : empty("Noch keine Tagebucheinträge.")) + "</div>";
  return h;
}

function openLogEditor() {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  openModal("<h3>Tagebuch-Eintrag</h3>" + select("lPet", "Tier", petOptions(), selectedPet()?.id || activePets()[0].id) + select("lCat", "Kategorie", Object.entries(CareLogCategory), "NOTE")
    + field("lTitle", "Titel / Beobachtung *", "") + '<label class="fld">Schweregrad: <b id="sevLbl">0</b>/3<input id="lSev" type="range" min="0" max="3" value="0" /></label>'
    + dateField("lDate", "Datum", today()) + field("lNotes", "Notiz", "", "textarea") + modalButtons(), () => {
      document.getElementById("lSev").oninput = (e) => { document.getElementById("sevLbl").textContent = e.target.value; };
      bindModalSave(() => {
        const title = val("lTitle");
        if (!title) return toast("Bitte Titel angeben.");
        state.careLogs.push({ id: allocId(state), petId: Number(val("lPet")), category: val("lCat"), title, severity: Number(val("lSev")), logEpochDay: epochDayFromIso(val("lDate")) || today(), notes: val("lNotes"), photoPath: "" });
        closeModal();
        changed("Tagebucheintrag gespeichert.");
      });
    });
}

function visitsTab() {
  const visits = live(state.vetVisits).filter(inScope).sort((a, b) => (b.visitEpochDay - a.visitEpochDay) || (b.id - a.id));
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newVisit">+ Tierarztbesuch dokumentieren</button></div>';
  h += '<div class="card"><h3>Tierarztbesuche</h3>' + (visits.length ? visits.map((v) => '<div class="list-item"><div><b>' + esc(v.reason) + "</b> " + (v.followUpEpochDay > 0 ? dueBadge(v.followUpEpochDay) : "")
    + '<div class="small">' + esc(petName(v.petId)) + " · " + fdate(v.visitEpochDay) + (v.vetName ? " · " + esc(v.vetName) : "") + (v.diagnosis ? "<br>Befund: " + esc(v.diagnosis) : "") + (v.treatment ? "<br>Behandlung: " + esc(v.treatment) : "")
    + "<br>Kosten: " + euro(v.costCents) + " · " + esc(GotRate[v.gotRate]?.label || v.gotRate) + (v.followUpEpochDay > 0 ? "<br>Nachkontrolle: " + fdate(v.followUpEpochDay) : "") + (v.notes ? "<br>" + esc(v.notes) : "") + "</div></div>"
    + '<button class="btn btn-sm btn-danger" data-delvisit="' + v.id + '" aria-label="Löschen">' + icon("trash") + '</button></div>').join("") : empty("Noch keine Tierarztbesuche dokumentiert.")) + "</div>";
  return h;
}

function openVisitEditor() {
  if (!activePets().length) return toast("Bitte zuerst ein Tier anlegen.");
  openModal("<h3>Tierarztbesuch dokumentieren</h3>" + select("tPet", "Tier", petOptions(), selectedPet()?.id || activePets()[0].id) + dateField("tDate", "Datum", today())
    + field("tReason", "Anlass / Grund *", "") + field("tDiag", "Befund / Diagnose", "") + field("tTreat", "Behandlung / Medikation", "") + field("tVet", "Tierarztpraxis / Klinik", primaryVet()?.name || "")
    + field("tFollow", "Nachkontrolle in X Tagen (optional)", "", "number") + field("tCost", "Kosten (€, z. B. 84,50)", "", "text", 'inputmode="decimal"')
    + select("tGot", "GOT-Satz", Object.entries(GotRate).map(([k, v]) => [k, v.label]), "SIMPLE_1X") + check("tExpense", "Kosten automatisch im Kosten-Cockpit verbuchen", true)
    + field("tNotes", "Notizen", "", "textarea") + modalButtons(), () => bindModalSave(() => {
      const reason = val("tReason");
      if (!reason) return toast("Bitte Anlass angeben.");
      const day = epochDayFromIso(val("tDate")) || today();
      const follow = Math.round(num(val("tFollow"), 0));
      const visit = { id: allocId(state), petId: Number(val("tPet")), visitEpochDay: day, reason, diagnosis: val("tDiag"), treatment: val("tTreat"), vetName: val("tVet"),
        followUpEpochDay: follow > 0 ? day + follow : 0, costCents: Math.round(num(val("tCost"), 0) * 100), gotRate: val("tGot"), notes: val("tNotes"), isDeleted: false };
      state.vetVisits.push(visit);
      if (checked("tExpense") && visit.costCents > 0) {
        state.expenses.push({ id: allocId(state), petId: visit.petId, category: visit.gotRate === "EMERGENCY" ? "SURGERY_EMERGENCY" : "VET_CHECKUP", title: "Tierarzt: " + visit.reason,
          amountCents: visit.costCents, expenseEpochDay: visit.visitEpochDay, gotRate: visit.gotRate, reimbursedCents: 0, receiptPhotoPath: "", notes: visit.vetName, isDeleted: false });
      }
      closeModal();
      changed("Tierarztbesuch gespeichert.");
    }));
}

function nutritionLab() {
  const cs = calcState;
  const dm = PetNutritionAndAllergyEngine.analyzeDryMatter(num(cs.dmP, 10.5), num(cs.dmF, 6.0), num(cs.dmFi, 0.5), num(cs.dmA, 2.0), num(cs.dmM, 80.0));
  const barfCat = cs.barfCat ?? ((selectedPet()?.species ?? "CAT") === "CAT");
  const barf = PetNutritionAndAllergyEngine.calculateBarfRation(num(cs.barfKg, (selectedPet()?.targetWeightGrams || 4500) / 1000), num(cs.barfPct, barfCat ? 3.0 : 2.5), barfCat);
  const f1 = (n) => Number(n).toLocaleString("de-DE", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  let h = '<div class="card"><h3>Trockensubstanz- &amp; NfE-Analyse (Futteretikett)</h3><div class="grid2">'
    + field("dmP", "Protein %", cs.dmP ?? "10,5") + field("dmF", "Fett %", cs.dmF ?? "6,0") + field("dmFi", "Rohfaser %", cs.dmFi ?? "0,5") + field("dmA", "Rohasche %", cs.dmA ?? "2,0") + field("dmM", "Feuchte %", cs.dmM ?? "80,0") + "</div>"
    + '<p class="small">Trockensubstanz: ' + f1(dm.dryMatterPercent) + " % · Schätzung: ~" + dm.estimatedKcalPer100g + " kcal/100g</p>"
    + '<p class="small">In Trockensubstanz (i. Tr.): Protein ' + f1(dm.proteinDryMatterPct) + " % · Fett " + f1(dm.fatDryMatterPct) + " % · Rohfaser " + f1(dm.fiberDryMatterPct) + " % · Rohasche " + f1(dm.ashDryMatterPct) + " %</p>"
    + '<p class="small">NFE (Kohlenhydrate): ' + f1(dm.nfeOriginalPct) + " % original → " + f1(dm.nfeDryMatterPct) + " % i. Tr.</p><p class=\"small muted\">" + esc(dm.assessmentNote) + "</p></div>";
  h += '<div class="card"><h3>BARF-Rationsrechner</h3><div class="row-wrap"><button class="chip' + (!barfCat ? " active" : "") + '" data-barf="dog">🐕 Hund (80/20)</button><button class="chip' + (barfCat ? " active" : "") + '" data-barf="cat">🐈 Katze (95/5)</button></div>'
    + '<div class="grid2">' + field("barfKg", "Körpergewicht (kg)", cs.barfKg ?? String((selectedPet()?.targetWeightGrams || 4500) / 1000).replace(".", ",")) + field("barfPct", "Futtermenge (% vom Körpergewicht)", cs.barfPct ?? (barfCat ? "3,0" : "2,5")) + "</div>"
    + "<p class=\"small\"><b>Tagesration: " + barf.totalDailyGrams + " g</b> · Woche: " + barf.weeklyTotalGrams + " g</p><div class=\"small\">• Muskelfleisch: " + barf.muscleMeatGrams + " g/Tag<br>• " + (barfCat ? "Herz" : "Pansen / Herz") + ": " + barf.tripeOrHeartGrams + " g/Tag<br>• Innereien: " + barf.organsGrams + " g/Tag · RFK / Kalzium: " + barf.boneOrCalciumGrams + " g/Tag<br>• " + (barfCat ? "Ballaststoffe" : "Gemüse / Obst") + ": " + barf.vegFruitGrams + " g/Tag</div>"
    + '<p class="small muted">' + esc(barf.disclaimer) + "</p></div>";
  h += '<div class="card"><h3>Eliminationsdiät – Phasen</h3>' + eliminationPhases.map((p) => '<div class="list-item"><div><b>' + esc(p.weeksLabel) + ": " + esc(p.title) + '</b><div class="small">' + esc(p.rules) + "</div></div></div>").join("") + "</div>";
  h += '<div class="card"><h3>Häufige Allergie-Auslöser</h3>' + commonAllergens.map((a) => '<div class="list-item"><div><b>' + esc(a.name) + '</b><div class="small">' + esc(a.frequencyHint) + "<br>Mögliche Alternativen: " + esc(a.alternativeHint) + "</div></div></div>").join("") + "</div>";
  return h;
}

function bindWeight(c) {
  const on = (sel, fn) => c.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
  const q = (id) => c.querySelector("#" + id);
  if (q("newWeight")) q("newWeight").onclick = openWeightEditor;
  on("[data-delweight]", (b) => { state.weights = state.weights.filter((w) => w.id !== Number(b.dataset.delweight)); changed("Gewichtsmessung gelöscht.", true); });
  if (q("newFood")) q("newFood").onclick = () => openFoodEditor(null);
  on("[data-editfood]", (b) => openFoodEditor(state.foodPlans.find((f) => f.id === Number(b.dataset.editfood))));
  on("[data-delfood]", (b) => { state.foodPlans = state.foodPlans.filter((f) => f.id !== Number(b.dataset.delfood)); changed("Futterplan gelöscht.", true); });
  on("[data-feed]", (b) => feedNow(state.foodPlans.find((f) => f.id === Number(b.dataset.feed))));
  if (q("newLog")) q("newLog").onclick = openLogEditor;
  on("[data-dellog]", (b) => { state.careLogs = state.careLogs.filter((l) => l.id !== Number(b.dataset.dellog)); changed("Tagebucheintrag gelöscht.", true); });
  if (q("diaryQ")) q("diaryQ").oninput = (e) => { diaryQuery = e.target.value; const pos = e.target.selectionStart; render(); const n = document.getElementById("diaryQ"); if (n) { n.focus(); n.setSelectionRange(pos, pos); } };
  if (q("newVisit")) q("newVisit").onclick = openVisitEditor;
  on("[data-delvisit]", (b) => { state.vetVisits.find((v) => v.id === Number(b.dataset.delvisit)).isDeleted = true; changed("Tierarztbesuch gelöscht.", true); });
  ["dmP", "dmF", "dmFi", "dmA", "dmM", "barfKg", "barfPct"].forEach((id) => { const el = q(id); if (el) el.onchange = () => { calcState[id] = el.value.trim() || undefined; render(); }; });
  on("[data-barf]", (b) => { calcState.barfCat = b.dataset.barf === "cat"; render(); });
}

// ---------- Kosten & Rechner & Versicherung ----------
function renderCosts(c) {
  let h = subTabs("costs", ["Kosten-Cockpit", "5 Rechner", "Versicherung &amp; Saison"]);
  if (sub.costs === 0) h += costsTab();
  else if (sub.costs === 1) h += calculatorsTab();
  else h += insuranceTab();
  c.innerHTML = h;
  bindSubTabs(c);
  bindCosts(c);
}

function costsTab() {
  const sp = selectedPet();
  const expenses = live(state.expenses).filter((e) => !sp || e.petId === sp.id);
  const a = PetAnalyticsEngine.analyzeCosts(scopedPets(), expenses);
  const budget = state.settings.monthlyBudgetCents;
  const pct = budget > 0 ? Math.min(100, Math.round((a.totalCurrentMonthCents / budget) * 100)) : 0;
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newExp">+ Ausgabe erfassen</button><button class="btn" id="csvExp">Excel-CSV</button></div>';
  h += '<div class="card hero-card"><div class="muted">Kosten-Cockpit ' + new Date().getFullYear() + '</div><div class="hero-val">' + euro(a.totalCurrentYearCents) + "</div>"
    + '<div class="kpi-grid"><div class="kpi-box"><div class="kpi-label">Monat aktuell</div><div class="kpi-val">' + euro(a.totalCurrentMonthCents) + '</div></div><div class="kpi-box"><div class="kpi-label">Monatsbudget</div><div class="kpi-val">' + euro(budget) + '</div></div>'
    + '<div class="kpi-box"><div class="kpi-label">Erstattet (Versicherung)</div><div class="kpi-val">' + euro(a.totalReimbursedCents) + '</div></div><div class="kpi-box"><div class="kpi-label">Eigenanteil Jahr</div><div class="kpi-val">' + euro(a.netOutOfPocketYearCents) + "</div></div></div>"
    + '<div class="bar-track"><div class="bar-fill" style="width:' + pct + "%;" + (pct >= 100 ? "background:var(--bad)" : "") + '"></div></div><p class="small">Hochrechnung 12 Monate: ' + euro(a.projectedAnnualCents) + " · Gesamt alle Jahre: " + euro(a.totalAllTimeCents) + "</p></div>";
  h += '<div class="card"><h3>Verteilung nach Kategorie</h3>' + (a.byCategory.length ? a.byCategory.map(([k, v]) => '<div class="row"><span>' + esc(ExpenseCategory[k] || k) + "</span><b>" + euro(v) + '</b></div><div class="bar-track"><div class="bar-fill" style="width:' + Math.round((v / Math.max(a.totalCurrentYearCents, 1)) * 100) + '%"></div></div>').join("") : empty("Noch keine Ausgaben im laufenden Jahr."))
    + (a.byPet.length > 1 ? '<h3 style="margin-top:10px">Nach Tier</h3>' + a.byPet.map(([n, v]) => '<div class="row"><span>' + esc(n) + "</span><b>" + euro(v) + "</b></div>").join("") : "") + "</div>";
  const list = expenses.slice().sort((x, y) => (y.expenseEpochDay - x.expenseEpochDay) || (y.id - x.id));
  h += '<div class="card"><h3>Ausgaben (' + list.length + ")</h3>" + (list.length ? list.map((e) => '<div class="list-item"><div><b>' + esc(e.title) + "</b> · " + euro(e.amountCents) + '<div class="small">' + esc(petName(e.petId)) + " · " + fdate(e.expenseEpochDay) + " · " + esc(ExpenseCategory[e.category] || e.category)
    + (e.reimbursedCents > 0 ? "<br>Erstattet: " + euro(e.reimbursedCents) : "") + (e.gotRate && e.gotRate !== "NONE" ? " · " + esc(GotRate[e.gotRate]?.label || "") : "") + (e.notes ? "<br>" + esc(e.notes) : "") + "</div></div>"
    + '<div class="row-wrap"><button class="btn btn-sm" data-editexp="' + e.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delexp="' + e.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Noch keine Ausgaben erfasst.")) + "</div>";
  return h;
}

function openExpenseEditor(e) {
  const x = e || { petId: selectedPet()?.id || activePets()[0]?.id || 0, category: "VET_CHECKUP", title: "", amountCents: 0, expenseEpochDay: today(), gotRate: "NONE", reimbursedCents: 0, notes: "" };
  openModal("<h3>" + (e ? "Ausgabe bearbeiten" : "Ausgabe erfassen") + "</h3>" + select("ePet", "Tier", [["0", "Haushalt"], ...petOptions()], x.petId) + select("eCat", "Kategorie", Object.entries(ExpenseCategory), x.category)
    + field("eTitle", "Bezeichnung *", x.title) + field("eAmount", "Betrag (€, z. B. 64,90) *", x.amountCents ? String(x.amountCents / 100).replace(".", ",") : "", "text", 'inputmode="decimal"')
    + field("eReimb", "Erstattet durch Versicherung (€, optional)", x.reimbursedCents ? String(x.reimbursedCents / 100).replace(".", ",") : "", "text", 'inputmode="decimal"')
    + dateField("eDate", "Datum", x.expenseEpochDay) + select("eGot", "GOT-Satz", Object.entries(GotRate).map(([k, v]) => [k, v.label]), x.gotRate) + field("eNotes", "Notiz", x.notes, "textarea") + modalButtons(), () => bindModalSave(() => {
      const title = val("eTitle");
      const amount = Math.round(num(val("eAmount"), 0) * 100);
      if (!title || amount <= 0) return toast("Bitte Bezeichnung und Betrag angeben.");
      const data = { petId: Number(val("ePet")), category: val("eCat"), title, amountCents: amount, reimbursedCents: Math.round(num(val("eReimb"), 0) * 100), expenseEpochDay: epochDayFromIso(val("eDate")) || today(), gotRate: val("eGot"), notes: val("eNotes") };
      if (e) Object.assign(e, data);
      else state.expenses.push({ id: allocId(state), ...data, receiptPhotoPath: "", isDeleted: false });
      closeModal();
      changed("Ausgabe '" + title + "' gespeichert.");
    }));
}

function calculatorsTab() {
  const cs = calcState;
  const defKg = String(((selectedPet() || activePets()[0])?.targetWeightGrams || 4500) / 1000).replace(".", ",");
  const spOpts = Object.values(PetSpecies).map((s) => [s.name, s.emoji + " " + s.label]);
  const defSp = (selectedPet() || activePets()[0])?.species || "CAT";
  const f1 = (n) => Number(n).toLocaleString("de-DE", { maximumFractionDigits: 2 });
  // 1 feeding
  const fr = PetCalculators.calculateFeeding(num(cs.fKg, num(defKg)), cs.fSp ?? defSp, cs.fProf ?? "NEUTERED_ACTIVE", Math.round(num(cs.fKcal, 95)), Math.round(num(cs.fMeals, 2)), Math.round(num(cs.fStock, 0)));
  let h = '<div class="card"><h3>1. Futter- &amp; Kalorienrechner (RER / MER)</h3><div class="grid2">' + field("fKg", "Gewicht (kg)", cs.fKg ?? defKg) + select("fSp", "Tierart", spOpts, cs.fSp ?? defSp)
    + select("fProf", "Aktivitätsprofil", Object.entries(ActivityProfile).map(([k, v]) => [k, v.label]), cs.fProf ?? "NEUTERED_ACTIVE") + field("fKcal", "kcal/100g", cs.fKcal ?? "95") + field("fMeals", "Mahlzeiten pro Tag", cs.fMeals ?? "2") + field("fStock", "Vorrat (g)", cs.fStock ?? "0") + "</div>"
    + '<p class="small">Tagesbedarf: ~' + fr.merKcal + " kcal (Ruhebedarf RER: " + fr.rerKcal + " kcal)</p><p class=\"small\"><b>Empfohlene Menge: ~" + fr.dailyGrams + " g/Tag (~" + fr.gramsPerMeal + " g pro Mahlzeit)</b> · Trinkwasser ~ " + fr.waterMlEstimate + " ml/Tag</p>"
    + '<p class="small">Vorrat reicht ca. ' + fr.stockDaysRemaining + ' Tage.</p><p class="small muted">' + esc(fr.disclaimer) + "</p></div>";
  // 2 human years
  const hy = PetCalculators.calculateHumanYears(num(cs.hAge, 3), cs.hSp ?? defSp, cs.hSize ?? "MEDIUM");
  h += '<div class="card"><h3>2. Tieralter in Menschenjahren</h3><div class="grid2">' + field("hAge", "Alter in Jahren", cs.hAge ?? "3") + select("hSp", "Tierart", spOpts, cs.hSp ?? defSp) + select("hSize", "Größe (Hund)", Object.entries(DogSizeClass), cs.hSize ?? "MEDIUM") + "</div>"
    + '<p class="small"><b>Orientierung: ca. ' + hy + " Menschenjahre</b></p></div>";
  // 3 chocolate
  const cr = PetCalculators.calculateChocolateRisk(num(cs.cKg, num(defKg)), num(cs.cG, 20), cs.cType ?? "MILK");
  const rc = cr.riskLevel === "LOW" ? "badge-good" : cr.riskLevel === "MODERATE" ? "badge-warn" : "badge-bad";
  h += '<div class="card"><h3>3. Schokoladen- &amp; Theobromin-Check (Notfall-Orientierung)</h3><div class="grid2">' + field("cKg", "Tiergewicht (kg)", cs.cKg ?? defKg) + field("cG", "Gefressen (g)", cs.cG ?? "20") + "</div>"
    + select("cType", "Sorte", Object.entries(ChocolateType).map(([k, v]) => [k, v.label]), cs.cType ?? "MILK")
    + '<p class="small">Theobromin: ' + f1(cr.totalTheobromineMg) + " mg (" + f1(cr.mgPerKg) + ' mg/kg) → <span class="badge ' + rc + '">' + esc(RiskLevel[cr.riskLevel]) + "</span></p><p class=\"small\">" + esc(cr.explanation) + '</p><p class="small muted">' + esc(cr.disclaimer) + "</p></div>";
  // 4 GOT
  const gr = PetCalculators.simulateGotCost(Math.round(num(cs.gBase, 30) * 100), num(cs.gFactor, 1), cs.gEmerg ?? false, Math.max(1, activePets().length));
  h += '<div class="card"><h3>4. GOT-Tierarztkosten- &amp; Notgroschen-Simulator</h3><div class="grid2">' + field("gBase", "1-facher GOT-Grundsatz netto (€)", cs.gBase ?? "30") + field("gFactor", "GOT-Faktor (1–3, Notdienst 2–4)", cs.gFactor ?? "1") + "</div>"
    + check("gEmerg", "Notdienst (inkl. 50 € Notdienstgebühr netto, mind. 2-fach)", cs.gEmerg ?? false)
    + '<p class="small">Angewandter Faktor: ' + f1(gr.appliedFactor) + " · Notdienstgebühr: " + euro(gr.emergencyFeeNetCents) + " · MwSt.: " + euro(gr.vatCents) + "</p><p class=\"small\"><b>Brutto-Orientierung (inkl. 19 % MwSt.): " + euro(gr.totalGrossCents) + "</b></p>"
    + '<p class="small">Empfohlene Monatsrücklage (Orientierung): ' + euro(gr.suggestedMonthlyReserveCents) + ' / Monat</p><p class="small muted">' + esc(gr.disclaimer) + "</p></div>";
  // 5 transition + dosage
  const tp = PetCalculators.buildFoodTransitionPlan(Math.round(num(cs.tGrams, 240)), 8);
  const dose = PetCalculators.calculatePrescribedDosage(num(cs.dKg, 10), num(cs.dMgKg, 5), num(cs.dStrength, 25));
  h += '<div class="card"><h3>5. Futterumstellungs-Plan &amp; Verordnete Dosierungs-Hilfe</h3>' + field("tGrams", "Tagesration gesamt (g) für 8-Tage-Umstellung", cs.tGrams ?? "240")
    + tp.map((d) => '<div class="small">Tag ' + d.dayNumber + ": " + d.oldFoodGrams + "g alt / " + d.newFoodGrams + "g neu (" + d.oldFoodPct + " % / " + d.newFoodPct + " %)</div>").join("")
    + '<p class="small" style="margin-top:8px">Rechenhilfe für tierärztlich verordnete mg/kg-Dosis:</p><div class="grid2">' + field("dKg", "kg", cs.dKg ?? "10") + field("dMgKg", "mg/kg", cs.dMgKg ?? "5") + field("dStrength", "mg/Tab", cs.dStrength ?? "25") + "</div>"
    + '<p class="small">Rechnerisch: ' + f1(dose.totalMgPerDose) + " mg = " + f1(dose.tabletsOrMl) + " " + esc(dose.unitLabel) + '</p><p class="small muted">' + esc(dose.disclaimer) + "</p></div>";
  return h;
}

function insuranceTab() {
  const cs = calcState;
  const res = PetInsuranceAndPreventionEngine.compareInsuranceVsReserve({ monthlyPremiumCents: Math.round(num(cs.iPrem, 30) * 100), annualDeductibleCents: Math.round(num(cs.iDed, 150) * 100),
    reimbursementPct: Math.round(num(cs.iPct, 80)), monthlySelfSaveCents: Math.round(num(cs.iSave, 50) * 100), years: Math.round(num(cs.iYears, 5)) });
  let h = '<div class="card"><h3>Versicherung vs. Eigenrücklage</h3><div class="grid2">' + field("iPrem", "Beitrag €/Mon.", cs.iPrem ?? "30") + field("iDed", "Selbstbeteiligung €/Jahr", cs.iDed ?? "150")
    + field("iPct", "Erstattungssatz %", cs.iPct ?? "80") + field("iSave", "Sparrate €/Mon.", cs.iSave ?? "50") + field("iYears", "Zeitraum (Jahre)", cs.iYears ?? "5") + "</div>"
    + '<p class="small">Erstattungssatz: ' + Math.round(num(cs.iPct, 80)) + " % · Zeitraum: " + res.years + " Jahre</p>"
    + '<p class="small">Beiträge gesamt (' + res.years + " J.): " + euro(res.totalPremiumCents) + " · Selbstbeteiligung gesamt: " + euro(res.totalDeductibleEstimateCents) + "</p>"
    + '<p class="small">Eigenrücklage (' + res.years + " J.): " + euro(res.selfSaveTotalCents) + "</p><p class=\"small\"><b>Break-Even-Tierarztkosten: ~" + euro(res.breakEvenSingleOpCents) + "</b></p>"
    + '<p class="small">' + esc(res.summaryHint) + '</p><p class="small muted">' + esc(res.disclaimer) + "</p></div>";
  const tip = seasonalCalendar.find((s) => s.monthNumber === seasonMonth) || seasonalCalendar[0];
  h += '<div class="card"><h3>Saison-Kalender</h3><div class="chip-row">' + seasonalCalendar.map((s) => '<button class="chip' + (s.monthNumber === seasonMonth ? " active" : "") + '" data-month="' + s.monthNumber + '">' + esc(s.monthName.slice(0, 3)) + "</button>").join("") + "</div>"
    + "<b>" + esc(tip.monthName) + " (" + esc(tip.seasonTag) + ')</b><p class="small">Typische Gefahren: ' + esc(tip.hazards) + "</p>" + tip.preventionTips.map((t) => '<div class="small">✓ ' + esc(t) + "</div>").join("") + "</div>";
  h += '<div class="card"><h3>GOT-Referenzleistungen (Orientierung)</h3>' + gotReferenceProcedures.map((p) => '<div class="list-item"><div><b>' + esc(p.title) + '</b><div class="small">' + esc(p.speciesHint) + " · 1-fach: " + esc(p.got1xRangeEuro) + " · 2–3-fach: " + esc(p.got2to3xRangeEuro) + "<br>" + esc(p.note) + "</div></div></div>").join("") + "</div>";
  return h;
}

function bindCosts(c) {
  const on = (sel, fn) => c.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
  const q = (id) => c.querySelector("#" + id);
  if (q("newExp")) q("newExp").onclick = () => openExpenseEditor(null);
  on("[data-editexp]", (b) => openExpenseEditor(state.expenses.find((e) => e.id === Number(b.dataset.editexp))));
  on("[data-delexp]", (b) => { state.expenses.find((e) => e.id === Number(b.dataset.delexp)).isDeleted = true; changed("Ausgabe in den Papierkorb verschoben.", true); });
  if (q("csvExp")) q("csvExp").onclick = exportCsv;
  ["fKg", "fSp", "fProf", "fKcal", "fMeals", "fStock", "hAge", "hSp", "hSize", "cKg", "cG", "cType", "gBase", "gFactor", "tGrams", "dKg", "dMgKg", "dStrength", "iPrem", "iDed", "iPct", "iSave", "iYears"].forEach((id) => {
    const el = q(id); if (el) el.onchange = () => { calcState[id] = el.value.trim() || undefined; render(); };
  });
  if (q("gEmerg")) q("gEmerg").onchange = (e) => { calcState.gEmerg = e.target.checked; render(); };
  on("[data-month]", (b) => { seasonMonth = Number(b.dataset.month); render(); });
}

async function exportCsv() {
  const sp = selectedPet();
  const pets = scopedPets();
  const ids = new Set(pets.map((p) => p.id));
  const csv = PetReportExporter.exportExcelCsv(pets, state.expenses.filter((e) => !sp || ids.has(e.petId)), state.vaccinations.filter((v) => !sp || ids.has(v.petId)), state.weights.filter((w) => !sp || ids.has(w.petId)));
  await shareFile("TierAkte_Export_" + isoDate() + ".csv", csv, "TierAkte Excel-Export (CSV)");
}

// ---------- Wissen & Notfall ----------
const KNOW_TABS = ["Gift-Lexikon (45)", "Erste Hilfe (18)", "Vital &amp; EU-Reise", "Checklisten", "Tierärzte &amp; Sitter", "Symptom-Check", "Laborwerte (22)", "Alltag &amp; Sicherheit", "Reise-Packer"];
function renderKnowledge(c) {
  let h = subTabs("know", KNOW_TABS);
  h += [toxicTab, emergencyTab, vitalTab, checklistTab, vetsTab, triageTab, labTab, behaviorTab, travelTab][sub.know]();
  c.innerHTML = h;
  bindSubTabs(c);
  bindKnowledge(c);
}

function toxicTab() {
  const q = toxicQuery.toLowerCase();
  const list = toxicItems.filter((t) => (toxicCat === "ALL" || t.category === toxicCat) && (!q || (t.name + " " + t.toxicCompound + " " + t.symptoms).toLowerCase().includes(q)));
  const cats = PetToxicAndEmergencyLibrary.ToxicCategory, sev = PetToxicAndEmergencyLibrary.ToxicSeverity;
  let h = '<input id="toxQ" placeholder="Lebensmittel, Pflanze oder Wirkstoff suchen..." value="' + esc(toxicQuery) + '" />';
  h += '<div class="chip-row"><button class="chip' + (toxicCat === "ALL" ? " active" : "") + '" data-toxcat="ALL">Alle</button>' + Object.entries(cats).map(([k, l]) => '<button class="chip' + (toxicCat === k ? " active" : "") + '" data-toxcat="' + k + '">' + esc(l) + "</button>").join("") + "</div>";
  h += list.map((t) => {
    const cls = t.severity === "LETHAL" ? "badge-bad" : t.severity === "TOXIC" ? "badge-warn" : "badge-info";
    return '<div class="card"><div class="row"><b>' + esc(t.name) + '</b><span class="badge ' + cls + '">' + esc(sev[t.severity] || t.severity) + '</span></div><div class="small">' + esc(cats[t.category] || t.category) + " · Betrifft: " + t.affectedSpecies.map((s) => speciesInfo(s).emoji).join(" ")
      + "<br>Wirkstoff: " + esc(t.toxicCompound) + "<br>Symptome: " + esc(t.symptoms) + '</div><p class="small"><b>Sofort: ' + esc(t.immediateAction) + "</b></p></div>";
  }).join("") || '<div class="card">' + empty("Keine Treffer.") + "</div>";
  return h;
}

function emergencyTab() {
  return emergencyGuides.map((g) => '<details class="card lib"><summary><b>' + esc(g.title) + '</b> <span class="badge badge-warn">' + esc(g.urgency) + '</span></summary><p class="small">Warnzeichen: ' + esc(g.warningSigns) + '</p><b class="small">Richtig handeln (DO):</b>'
    + g.doSteps.map((s) => '<div class="small ok">✓ ' + esc(s) + "</div>").join("") + '<b class="small">Unbedingt vermeiden (DON\'T):</b>' + g.dontSteps.map((s) => '<div class="small danger">✕ ' + esc(s) + "</div>").join("")
    + '<p class="small"><b>Wann in die Klinik: ' + esc(g.whenToClinic) + "</b></p></details>").join("");
}

function vitalTab() {
  let h = '<div class="card"><h3>Vitalwerte nach Tierart</h3>' + Object.values(PetSpecies).map((sp) => '<div class="list-item"><div><b>' + sp.emoji + " " + esc(sp.label) + '</b><div class="small">Körpertemperatur: ' + esc(sp.temp) + "<br>Herzfrequenz / Puls: " + esc(sp.pulse) + "<br>Atemfrequenz: " + esc(sp.resp) + "</div></div></div>").join("") + "</div>";
  h += '<div class="card"><h3>Vital-Check zu Hause</h3>' + vitalCheckSteps.map((s) => '<div class="list-item"><div><b>' + esc(s.title) + '</b><div class="small">So geht\'s: ' + esc(s.howTo) + '<br>Normal: ' + esc(s.normalHint) + '<br><span class="warn">Warnzeichen: ' + esc(s.warningHint) + "</span></div></div></div>").join("") + "</div>";
  h += '<div class="card"><h3>EU-Reisen mit Haustier</h3>' + euTravelRules.map((r) => '<div class="list-item"><div><b>' + esc(r.title) + '</b><div class="small">' + esc(r.details) + "</div></div></div>").join("") + "</div>";
  return h;
}

function checklistTab() {
  const groups = [...new Set(state.checklists.map((c) => c.groupKey))].sort();
  let h = "";
  groups.forEach((g) => {
    const items = state.checklists.filter((c) => c.groupKey === g).sort((a, b) => a.id - b.id);
    h += '<div class="card"><h3>' + esc(checklistGroupLabels[g] || g) + ' <span class="badge badge-info">' + items.filter((i) => i.isChecked).length + "/" + items.length + "</span></h3>"
      + items.map((i) => '<label class="switch-row"><span' + (i.isChecked ? ' style="text-decoration:line-through;opacity:.7"' : "") + ">" + esc(i.title) + '</span><input type="checkbox" data-check="' + i.id + '"' + (i.isChecked ? " checked" : "") + " /></label>").join("")
      + '<div class="row-wrap"><input data-newcheck="' + esc(g) + '" placeholder="Eigenen Punkt hinzufügen" style="flex:1" /><button class="btn btn-sm" data-addcheck="' + esc(g) + '">+</button></div></div>';
  });
  return h || '<div class="card">' + empty("Keine Checklisten.") + "</div>";
}

function vetsTab() {
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="newVet">+ Tierarzt / Klinik / Sitter hinzufügen</button></div>';
  const list = state.vetContacts.slice().sort((a, b) => (Number(b.isPrimary) - Number(a.isPrimary)) || a.name.localeCompare(b.name, "de"));
  h += '<div class="card"><h3>Tierärzte &amp; Sitter</h3>' + (list.length ? list.map((v) => '<div class="list-item"><div><b>' + esc(v.name) + (v.isPrimary ? " ⭐" : "") + '</b><div class="small">' + esc(v.roleType) + " · Tel.: " + esc(v.phone || "—") + (v.emergencyPhone ? "<br>Notdienst: " + esc(v.emergencyPhone) : "") + (v.address ? "<br>" + esc(v.address) : "") + (v.openingHours ? "<br>" + esc(v.openingHours) : "") + (v.notes ? "<br>" + esc(v.notes) : "") + "</div></div>"
    + '<div class="row-wrap">' + (v.phone ? '<a class="btn btn-sm" href="tel:' + esc(v.phone.replace(/[^\d+]/g, "")) + '">📞</a>' : "") + '<button class="btn btn-sm" data-editvet="' + v.id + '" aria-label="Bearbeiten">' + icon("edit") + '</button><button class="btn btn-sm btn-danger" data-delvet="' + v.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Noch keine Kontakte gespeichert.")) + "</div>";
  const card = selectedPet() || activePets()[0];
  if (card) h += '<div class="card"><h3>Sitter-Plan</h3><button class="btn" id="sitter2">Sitter-Plan teilen</button></div>';
  return h;
}

function openVetEditor(v) {
  const x = v || { name: "", roleType: "Tierarztpraxis", phone: "", emergencyPhone: "", address: "", openingHours: "", notes: "", isPrimary: state.vetContacts.length === 0 };
  openModal("<h3>" + (v ? "Kontakt bearbeiten" : "Tierarzt / Klinik / Sitter hinzufügen") + "</h3>" + field("kName", "Name / Praxis *", x.name) + field("kRole", "Typ (Tierarztpraxis / 24h-Klinik / Sitter)", x.roleType)
    + field("kPhone", "Telefonnummer", x.phone, "tel") + field("kEmerg", "Notdienst-Nummer", x.emergencyPhone, "tel") + field("kAddr", "Adresse", x.address) + field("kHours", "Öffnungszeiten", x.openingHours)
    + check("kPrimary", "Als Haupt-Tierarzt markieren", x.isPrimary) + field("kNotes", "Notizen", x.notes, "textarea") + modalButtons(), () => bindModalSave(() => {
      const name = val("kName");
      if (!name) return toast("Bitte Namen angeben.");
      const data = { name, roleType: val("kRole"), phone: val("kPhone"), emergencyPhone: val("kEmerg"), address: val("kAddr"), openingHours: val("kHours"), isPrimary: checked("kPrimary"), notes: val("kNotes") };
      if (data.isPrimary) state.vetContacts.forEach((c) => { c.isPrimary = false; });
      if (v) Object.assign(v, data);
      else state.vetContacts.push({ id: allocId(state), ...data });
      closeModal();
      changed("Kontakt '" + name + "' gespeichert.");
    }));
}

function triageTab() {
  const pet = selectedPet() || activePets()[0];
  const sp = triage.species || pet?.species || "CAT";
  const a = PetSymptomTriageEngine.evaluate(sp, triage.sel, triage.hours, triage.drinking, triage.youngSenior);
  const cats = [...new Set(symptoms.map((s) => s.category))];
  let h = '<div class="card"><h3>Symptom-Check (Ersteinschätzung)</h3>' + select("trSp", "Tierart", Object.values(PetSpecies).map((s) => [s.name, s.emoji + " " + s.label]), sp)
    + '<label class="fld">Beobachtungsdauer: <b id="trHLbl">' + triage.hours + '</b> Std.<input id="trH" type="range" min="1" max="96" value="' + triage.hours + '" /></label>'
    + check("trDrink", "Trinkt normal", triage.drinking) + check("trYS", "Welpe/Kitten oder Senior", triage.youngSenior) + "</div>";
  cats.forEach((cat) => {
    h += '<div class="card"><b>' + esc(cat) + '</b><div class="row-wrap" style="margin-top:6px">' + symptoms.filter((s) => s.category === cat).map((s) => '<button class="chip' + (triage.sel.has(s.id) ? " active" : "") + '" data-sym="' + s.id + '">' + esc(s.label) + "</button>").join("") + "</div></div>";
  });
  const cls = a.urgency === "IMMEDIATE_CLINIC" ? "badge-bad" : a.urgency === "SAME_DAY_VET" ? "badge-warn" : a.urgency === "SOON_VET" ? "badge-warn" : "badge-good";
  h += '<div class="card hero-card"><span class="badge ' + cls + '">' + esc(TriageUrgency[a.urgency].label) + "</span><h3>" + esc(a.headline) + '</h3><p class="small">' + esc(a.actionSummary) + "</p>"
    + (a.matchedRedFlags.length ? '<b class="small danger">Warnzeichen:</b>' + a.matchedRedFlags.map((r) => '<div class="small danger">• ' + esc(r) + "</div>").join("") : "")
    + (a.vetPhoneChecklist.length ? '<b class="small">Telefon-Checkliste:</b>' + a.vetPhoneChecklist.map((r) => '<div class="small">' + esc(r) + "</div>").join("") : "")
    + field("trNotes", "Eigene Beobachtungen", triage.notes, "textarea")
    + '<div class="row-wrap"><button class="btn btn-primary" id="trReport">Anamnese-Bericht teilen</button><button class="btn" id="trDiary">Im Tagebuch festhalten</button></div><p class="small muted">' + esc(a.disclaimer || "") + "</p></div>";
  return h;
}

function labTab() {
  const q = labQuery.toLowerCase();
  const list = labValues.filter((l) => !q || (l.code + " " + l.name + " " + l.organGroup).toLowerCase().includes(q));
  let h = '<input id="labQ" placeholder="Kürzel oder Organ suchen (z. B. SDMA, T4, ALT, Niere)..." value="' + esc(labQuery) + '" />';
  h += '<div class="card"><h3>Laborwerte (' + list.length + ")</h3>" + list.map((l) => '<details class="lib"><summary><b>' + esc(l.code) + " — " + esc(l.name) + '</b> <span class="badge badge-info">' + esc(l.organGroup) + '</span></summary><p class="small">Richtwert Hund: ' + esc(l.dogRefHint) + " · Katze: " + esc(l.catRefHint) + "<br>" + esc(l.plainExplanation) + "<br>Frage an den Tierarzt: " + esc(l.vetQuestion) + "</p></details>").join("") + '<p class="small muted">Unverbindliche Orientierung — Labor-Referenzbereiche variieren je Gerät.</p></div>';
  h += '<div class="card"><h3>Lebensphasen-Checks</h3>' + lifeStageChecks.map((l) => '<div class="list-item"><div><span class="badge badge-info">' + esc(l.stage) + "</span> <b>" + esc(l.title) + '</b><div class="small">' + esc(l.details) + "</div></div></div>").join("") + "</div>";
  return h;
}

function behaviorTab() {
  const q = behaviorQuery.toLowerCase();
  let h = '<div class="card"><h3>3-3-3-Regel der Eingewöhnung</h3>' + settlingRule333.map((p) => '<div class="list-item"><div><b>' + esc(p.phaseLabel) + " — " + esc(p.title) + '</b><div class="small">🐈 Katze: ' + esc(p.catGuidance) + "<br>🐕 Hund: " + esc(p.dogGuidance) + "<br><b>Merksatz: " + esc(p.keyRule) + "</b></div></div></div>").join("") + "</div>";
  const guides = behaviorGuides.filter((g) => !q || (g.title + " " + g.summary + " " + g.category + " " + g.speciesTag).toLowerCase().includes(q));
  h += '<input id="behQ" placeholder="Thema suchen (z. B. Box, Tablette, Unsauberkeit, Flöhe)..." value="' + esc(behaviorQuery) + '" />';
  h += '<div class="card"><h3>Verhalten &amp; Training (' + guides.length + ")</h3>" + guides.map((g) => '<details class="lib"><summary><b>' + esc(g.title) + '</b><div class="small">' + esc(g.speciesTag) + " · " + esc(g.category) + "</div></summary><p class=\"small\">" + esc(g.summary) + "</p>"
    + g.steps.map((s, i) => '<div class="small">' + (i + 1) + ". " + esc(s) + "</div>").join("") + (g.vetNote ? '<p class="small warn">Tierarzt-Hinweis: ' + esc(g.vetNote) + "</p>" : "") + "</details>").join("") + "</div>";
  h += '<div class="card"><h3>Wohnungs-Sicherheitscheck</h3>' + roomHazardAudits.map((r) => '<div class="list-item"><div><b>' + esc(r.roomName) + '</b> <span class="badge badge-warn">Risiko: ' + esc(r.riskLevel) + '</span><div class="small">' + r.hazards.map((x) => "• " + esc(x)).join("<br>") + "<br><b>Schutz: " + esc(r.protectionTip) + "</b></div></div></div>").join("") + "</div>";
  return h;
}

function travelTab() {
  const pet = selectedPet() || activePets()[0];
  const sp = travel.species || pet?.species || "DOG";
  const daily = travel.daily || state.foodPlans.find((f) => pet && f.petId === pet.id && f.isActive)?.dailyGrams || 240;
  const hasMeds = state.medications.some((m) => m.isActive && !m.isDeleted && (!pet || m.petId === pet.id));
  const list = PetTravelAndBoardingEngine.generateTravelPackList(sp, travel.days, daily, hasMeds, travel.abroad);
  let h = '<div class="card"><h3>Reise-Packer</h3>' + select("tvSp", "Tierart", Object.values(PetSpecies).map((s) => [s.name, s.emoji + " " + s.label]), sp)
    + '<label class="fld">Reisedauer: <b id="tvDLbl">' + travel.days + '</b> Tage<input id="tvD" type="range" min="1" max="60" value="' + travel.days + '" /></label>'
    + field("tvDaily", "Tagesfuttermenge (g)", daily, "number") + check("tvAbroad", "Auslandsreise (EU-Pass & Tollwut-Check einschließen)", travel.abroad) + "</div>";
  h += '<div class="card"><h3>Packliste (' + list.length + ")</h3>" + list.map((i) => '<div class="list-item"><div><b>' + esc(i.title) + "</b>" + (i.mandatory ? ' <span class="badge badge-bad">Pflicht</span>' : "") + '<div class="small">' + esc(i.category) + " · " + esc(i.quantityHint) + "</div></div></div>").join("")
    + '<button class="btn btn-primary" id="tvShare">Packliste teilen</button></div>';
  h += '<div class="card"><h3>Einreise-Orientierung (' + countryOrientations.length + ")</h3>" + countryOrientations.map((c) => '<details class="lib"><summary><b>' + esc(c.country) + "</b>" + (c.euPassportAndChip ? ' <span class="badge badge-info">EU-Pass + Chip</span>' : "") + '</summary><p class="small">Besonderheit: ' + esc(c.specialRequirement) + "<br>Parasiten-Hinweis: " + esc(c.parasiteRiskHint) + "</p></details>").join("") + "</div>";
  return h;
}

function bindSearch(c, id, setter) {
  const el = c.querySelector("#" + id);
  if (!el) return;
  el.oninput = (e) => { setter(e.target.value); const pos = e.target.selectionStart; render(); const n = document.getElementById(id); if (n) { n.focus(); n.setSelectionRange(pos, pos); } };
}

function bindKnowledge(c) {
  const on = (sel, fn) => c.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
  const q = (id) => c.querySelector("#" + id);
  bindSearch(c, "toxQ", (v) => { toxicQuery = v; });
  bindSearch(c, "labQ", (v) => { labQuery = v; });
  bindSearch(c, "behQ", (v) => { behaviorQuery = v; });
  on("[data-toxcat]", (b) => { toxicCat = b.dataset.toxcat; render(); });
  on("[data-check]", (b) => { const i = state.checklists.find((x) => x.id === Number(b.dataset.check)); i.isChecked = !i.isChecked; persist(); render(); });
  on("[data-addcheck]", (b) => {
    const inp = c.querySelector('[data-newcheck="' + b.dataset.addcheck + '"]');
    const title = (inp?.value || "").trim();
    if (title) { state.checklists.push({ id: allocId(state), groupKey: b.dataset.addcheck, title, isChecked: false, notes: "" }); changed("Checklisten-Punkt hinzugefügt."); }
  });
  if (q("newVet")) q("newVet").onclick = () => openVetEditor(null);
  on("[data-editvet]", (b) => openVetEditor(state.vetContacts.find((v) => v.id === Number(b.dataset.editvet))));
  on("[data-delvet]", (b) => { state.vetContacts = state.vetContacts.filter((v) => v.id !== Number(b.dataset.delvet)); changed("Kontakt gelöscht.", true); });
  if (q("sitter2")) q("sitter2").onclick = () => { const p = selectedPet() || activePets()[0]; showTextDialog("Urlaubs- & Sitter-Übergabeplan (" + p.name + ")", PetAnalyticsEngine.buildSitterHandoverText(p, state.foodPlans, state.medications, primaryVet(), state.settings.ownerName, state.settings.ownerPhone)); };
  if (q("trSp")) q("trSp").onchange = (e) => { triage.species = e.target.value; render(); };
  if (q("trH")) q("trH").onchange = (e) => { triage.hours = Number(e.target.value); render(); };
  if (q("trDrink")) q("trDrink").onchange = (e) => { triage.drinking = e.target.checked; render(); };
  if (q("trYS")) q("trYS").onchange = (e) => { triage.youngSenior = e.target.checked; render(); };
  if (q("trNotes")) q("trNotes").onchange = (e) => { triage.notes = e.target.value; };
  on("[data-sym]", (b) => { const id = b.dataset.sym; if (triage.sel.has(id)) triage.sel.delete(id); else triage.sel.add(id); render(); });
  if (q("trReport")) q("trReport").onclick = () => {
    const pet = selectedPet() || activePets()[0];
    const sp = triage.species || pet?.species || "CAT";
    const a = PetSymptomTriageEngine.evaluate(sp, triage.sel, triage.hours, triage.drinking, triage.youngSenior);
    const notes = q("trNotes")?.value || triage.notes;
    showTextDialog("Anamnese-Kurzbericht", PetSymptomTriageEngine.buildVetAnamnesisReport(pet?.name || "Tier", sp, a, triage.sel, notes));
  };
  if (q("trDiary")) q("trDiary").onclick = () => {
    const pet = selectedPet() || activePets()[0];
    if (!pet) return toast("Bitte zuerst ein Tier anlegen.");
    const sp = triage.species || pet.species;
    const a = PetSymptomTriageEngine.evaluate(sp, triage.sel, triage.hours, triage.drinking, triage.youngSenior);
    const labels = symptoms.filter((s) => triage.sel.has(s.id)).map((s) => s.label);
    if (!labels.length) return toast("Keine Symptome ausgewählt");
    state.careLogs.push({ id: allocId(state), petId: pet.id, category: "SYMPTOM", title: "Symptom-Check: " + TriageUrgency[a.urgency].label, severity: 3 - TriageUrgency[a.urgency].priority, logEpochDay: today(), notes: labels.join("; ") + (q("trNotes")?.value ? " · " + q("trNotes").value : ""), photoPath: "" });
    changed("Tagebucheintrag gespeichert.");
  };
  if (q("tvSp")) q("tvSp").onchange = (e) => { travel.species = e.target.value; render(); };
  if (q("tvD")) q("tvD").onchange = (e) => { travel.days = Number(e.target.value); render(); };
  if (q("tvDaily")) q("tvDaily").onchange = (e) => { travel.daily = Math.round(num(e.target.value, 240)); render(); };
  if (q("tvAbroad")) q("tvAbroad").onchange = (e) => { travel.abroad = e.target.checked; render(); };
  if (q("tvShare")) q("tvShare").onclick = () => {
    const pet = selectedPet() || activePets()[0];
    const sp = travel.species || pet?.species || "DOG";
    const daily = travel.daily || state.foodPlans.find((f) => pet && f.petId === pet.id && f.isActive)?.dailyGrams || 240;
    const hasMeds = state.medications.some((m) => m.isActive && !m.isDeleted && (!pet || m.petId === pet.id));
    const list = PetTravelAndBoardingEngine.generateTravelPackList(sp, travel.days, daily, hasMeds, travel.abroad);
    const text = "TierAkte Reise-Packliste (" + speciesInfo(sp).label + ", " + travel.days + " Tage" + (travel.abroad ? ", Ausland" : "") + ")\n\n" + list.map((i) => "☐ " + i.title + " — " + i.quantityHint + (i.mandatory ? " (Pflicht)" : "")).join("\n");
    shareText(text, "TierAkte Reise-Packliste");
  };
}

// ---------- Tresor & Einstellungen ----------
function renderVault(c) {
  let h = subTabs("vault", ["Beleg-Tresor (" + live(state.documents).length + ")", "Export &amp; Backup", "Papierkorb (" + trashCount() + ")", "Einstellungen"]);
  h += [vaultDocs, vaultExport, vaultTrash, vaultDesign][sub.vault]();
  c.innerHTML = h;
  bindSubTabs(c);
  bindVault(c);
}

function vaultDocs() {
  const docs = live(state.documents).sort((a, b) => (b.documentEpochDay - a.documentEpochDay) || (b.id - a.id));
  let h = '<div class="row-wrap" style="margin-bottom:10px"><button class="btn btn-primary" id="camOcr2">' + icon("camera") + 'Kamera</button><button class="btn" id="galOcr2">' + icon("image") + 'Fotos</button></div>';
  h += '<div class="card"><h3>Beleg-Tresor (' + docs.length + ")</h3>" + (docs.length ? docs.map((d) => '<div class="list-item">' + (d.filePath && d.filePath.startsWith("data:") ? '<img src="' + d.filePath + '" class="thumb" alt="" data-docimg="' + d.id + '" />' : "")
    + '<div style="flex:1"><b>' + esc(d.title) + '</b> <span class="badge badge-info">' + esc(DocumentCategory[d.category] || d.category) + '</span><div class="small">' + esc(state.pets.find((p) => p.id === d.petId)?.name || "—") + " · " + fdate(d.documentEpochDay) + (d.ocrSummary ? "<br>" + esc(d.ocrSummary) : "") + "</div></div>"
    + '<div class="row-wrap"><button class="btn btn-sm" data-docview="' + d.id + '">Text</button><button class="btn btn-sm btn-danger" data-deldoc="' + d.id + '" aria-label="Löschen">' + icon("trash") + '</button></div></div>').join("") : empty("Noch keine Dokumente gescannt. Tippe oben auf Kamera oder Fotos.")) + "</div>";
  return h;
}

function vaultExport() {
  const s = state.settings;
  return '<div class="card"><h3>Halterdaten (Notfallkarte &amp; PDF)</h3>' + field("oName", "Name", s.ownerName) + field("oPhone", "Telefonnummer", s.ownerPhone, "tel") + field("oAddr", "Adresse", s.ownerAddress) + '<button class="btn btn-primary" id="oSave">Halterdaten speichern</button></div>'
    + '<div class="card"><h3>Export</h3><div class="row-wrap"><button class="btn" id="pdfExp">PDF-Akte</button><button class="btn" id="csvExp2">Excel-CSV</button></div></div>'
    + '<div class="card"><h3>Offener Datenexport (JSON)</h3><p class="small">Unverschlüsselt. Einlesen ersetzt alle vorhandenen Daten.</p><div class="row-wrap"><button class="btn" id="jsExport">Exportieren</button><button class="btn" id="jsImport">Einlesen</button></div><input type="file" id="jsFile" accept=".json,application/json" hidden /></div>'
    + '<div class="card"><h3>Verschlüsselte Sicherung</h3><p class="small">Mit Passwort geschützt (AES-256). Lässt sich auch in TierAkte für Android laden.</p>'
    + field("bkPw", "Backup-Passwort (mind. 6 Zeichen)", "", "password") + '<div class="row-wrap"><button class="btn btn-primary" id="bkExport">Backup erstellen</button><button class="btn" id="bkImport">Backup laden</button></div><input type="file" id="bkFile" accept=".tabak,application/octet-stream,*/*" hidden /></div>';
}

function vaultTrash() {
  const rows = [];
  state.pets.filter((p) => p.isDeleted).forEach((p) => rows.push(["pet", p.id, "Tier", p.name]));
  state.vaccinations.filter((p) => p.isDeleted).forEach((p) => rows.push(["vax", p.id, "Impfung", p.vaccineName + " (" + petName(p.petId) + ")"]));
  state.parasites.filter((p) => p.isDeleted).forEach((p) => rows.push(["par", p.id, "Prophylaxe", p.productName + " (" + petName(p.petId) + ")"]));
  state.medications.filter((p) => p.isDeleted).forEach((p) => rows.push(["med", p.id, "Medikament", p.name + " (" + petName(p.petId) + ")"]));
  state.expenses.filter((p) => p.isDeleted).forEach((p) => rows.push(["exp", p.id, "Ausgabe", p.title + " · " + euro(p.amountCents)]));
  state.documents.filter((p) => p.isDeleted).forEach((p) => rows.push(["doc", p.id, "Dokument", p.title]));
  return '<div class="card"><h3>Papierkorb (' + rows.length + ")</h3>" + (rows.length ? rows.map(([k, id, label, title]) => '<div class="list-item"><div><span class="badge badge-info">' + label + "</span> " + esc(title) + '</div><div class="row-wrap"><button class="btn btn-sm" data-restore="' + k + ":" + id + '">Wiederherstellen</button><button class="btn btn-sm btn-danger" data-purge="' + k + ":" + id + '">Endgültig löschen</button></div></div>').join("") : empty("Papierkorb ist leer.")) + "</div>";
}

function vaultDesign() {
  const s = state.settings;
  let h = '<div class="card"><h3>Farbwelten</h3><div class="row-wrap">' + PALETTES.map((p) => '<button class="chip' + (s.palette === p.id ? " active" : "") + '" data-pal="' + p.id + '" style="border-left:6px solid ' + p.accent + '">' + esc(p.name) + "</button>").join("") + "</div>"
    + '<p class="small">' + esc((PALETTES.find((p) => p.id === s.palette) || PALETTES[0]).tagline) + "</p>"
    + check("sDark", "Dunkles Design", s.darkMode !== false) + check("sHc", "Hoher Kontrast", s.highContrast) + check("sRm", "Reduzierte Bewegung", s.reducedMotion) + "</div>";
  h += '<div class="card"><h3>Erinnerungen</h3>' + check("sRem", "An Fälliges erinnern", s.remindersEnabled)
    + '<label class="fld">Vorlauf in Tagen (1–30)<input id="sLead" type="number" min="1" max="30" value="' + s.reminderLeadDays + '" /></label><p class="small">Mitteilung um 9 Uhr an Tagen, an denen etwas ansteht. Geplant für die nächsten 14 Tage.</p></div>';
  h += '<div class="card"><h3>Monatsbudget</h3>' + field("sBudget", "Budget pro Monat (€)", String(s.monthlyBudgetCents / 100).replace(".", ","), "text", 'inputmode="decimal"') + "</div>";
  h += '<div class="card"><h3>App-Sperre</h3>';
  if (s.appLockEnabled) {
    h += '<p class="small">App-Sperre ist AKTIV' + (s.biometricEnabled ? " (Face ID / Biometrie erlaubt)" : "") + ". Im App-Umschalter wird der Inhalt beim Verlassen unscharf gestellt.</p>" + check("sBio", "Face ID / Biometrie erlauben", s.biometricEnabled) + '<button class="btn btn-danger" id="lockOff">App-Sperre deaktivieren</button>';
  } else {
    h += field("sPin", "Neue PIN (4–8 Ziffern)", "", "password", 'inputmode="numeric" maxlength="8"') + check("sBioNew", "Face ID / Biometrie erlauben", true) + '<button class="btn btn-primary" id="lockOn">App-Sperre aktivieren</button>';
  }
  h += "</div>";
  h += '<div class="card"><h3>Datenschutz und Hilfe</h3><p class="small">TierAkte erhebt keine Daten: kein Konto, keine Werbung, keine Analyse. Alles bleibt auf diesem Gerät. TierAkte ersetzt keine tierärztliche Beratung.</p>'
    + '<div class="row-wrap"><a class="btn" href="' + WEB + 'privacy.html" target="_blank" rel="noopener">Datenschutzerklärung</a><a class="btn" href="' + WEB + 'support.html" target="_blank" rel="noopener">Hilfe und Kontakt</a></div><p class="small">TierAkte ' + VERSION + '</p><button class="btn btn-danger btn-block" id="wipe">Alle Daten zurücksetzen</button></div>';
  return h;
}

const TRASH_MAP = { pet: "pets", vax: "vaccinations", par: "parasites", med: "medications", exp: "expenses", doc: "documents" };

function bindVault(c) {
  const on = (sel, fn) => c.querySelectorAll(sel).forEach((b) => b.onclick = () => fn(b));
  const q = (id) => c.querySelector("#" + id);
  if (q("camOcr2")) q("camOcr2").onclick = () => startOcr("camera");
  if (q("galOcr2")) q("galOcr2").onclick = () => startOcr("gallery");
  on("[data-deldoc]", (b) => { state.documents.find((d) => d.id === Number(b.dataset.deldoc)).isDeleted = true; changed("Dokument in den Papierkorb verschoben.", true); });
  on("[data-docview]", (b) => { const d = state.documents.find((x) => x.id === Number(b.dataset.docview)); showTextDialog(d.title, (d.ocrSummary ? d.ocrSummary + "\n\n" : "") + (d.ocrRawText || "(kein OCR-Text)")); });
  on("[data-restore]", (b) => { const [k, id] = b.dataset.restore.split(":"); const item = state[TRASH_MAP[k]].find((x) => x.id === Number(id)); if (item) item.isDeleted = false; changed("Wiederhergestellt."); });
  on("[data-purge]", (b) => { const [k, id] = b.dataset.purge.split(":"); state[TRASH_MAP[k]] = state[TRASH_MAP[k]].filter((x) => x.id !== Number(id)); changed("Endgültig gelöscht.", true); });
  if (q("oSave")) q("oSave").onclick = () => { state.settings.ownerName = val("oName"); state.settings.ownerPhone = val("oPhone"); state.settings.ownerAddress = val("oAddr"); changed("Halterdaten für Notfallkarte & PDF gespeichert."); };
  if (q("csvExp2")) q("csvExp2").onclick = exportCsv;
  if (q("pdfExp")) q("pdfExp").onclick = async () => {
    const sp = selectedPet();
    const ids = new Set(scopedPets().map((p) => p.id));
    const f = (arr) => arr.filter((x) => !sp || ids.has(x.petId));
    const bytes = PetReportExporter.buildDossierPdf({ pets: scopedPets(), vaccinations: f(state.vaccinations), parasites: f(state.parasites), medications: f(state.medications), weights: f(state.weights),
      foodPlans: f(state.foodPlans), vetVisits: f(state.vetVisits), expenses: f(state.expenses), vetContacts: state.vetContacts, ownerName: state.settings.ownerName, ownerPhone: state.settings.ownerPhone });
    const name = "TierAkte_Gesundheitsakte_" + isoDate() + ".pdf";
    await shareFile(name, bytesToBase64(bytes), "TierAkte Gesundheitsakte (PDF)", true);
    toast("PDF erstellt: " + name);
  };
  const restore = (payload, msg) => {
    for (const k of BACKUP_LISTS) state[k] = payload[k];
    let max = 0;
    for (const k of LISTS) for (const x of state[k]) if (x.id > max) max = x.id;
    state.nextId = max + 1;
    seedDefaults(state);
    state.settings.selectedPetId = 0;
    changed(msg, true);
  };
  if (q("jsExport")) q("jsExport").onclick = () => {
    const payload = { formatVersion: 1, appId: "de.tierakte.app", exportedAtEpochMs: Date.now() };
    for (const k of BACKUP_LISTS) payload[k] = state[k];
    shareFile("TierAkte_Daten_" + isoDate() + ".json", PetBackupManager.encodeJson(payload), "TierAkte Daten (JSON)");
  };
  if (q("jsImport")) q("jsImport").onclick = () => q("jsFile").click();
  if (q("jsFile")) q("jsFile").onchange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try { restore(parsePlainBackup(await file.text()), "Daten eingelesen."); } catch (err) { toast("Einlesen fehlgeschlagen: " + err.message); }
  };
  if (q("bkExport")) q("bkExport").onclick = async () => {
    const pw = val("bkPw");
    if (pw.length < 6) return toast("Passwort muss mindestens 6 Zeichen lang sein.");
    try {
      const payload = { formatVersion: 1, appId: "de.tierakte.app", exportedAtEpochMs: Date.now() };
      for (const k of BACKUP_LISTS) payload[k] = state[k];
      const bytes = await PetBackupManager.encryptBackup(payload, pw);
      const name = "TierAkte_Backup_" + isoDate() + ".tabak";
      await shareFile(name, bytesToBase64(bytes), "TierAkte Verschlüsseltes Backup (.tabak)", true);
      toast("AES-256-Backup erstellt: " + name);
    } catch (e) { toast("Backup-Fehler: " + (e?.message || e)); }
  };
  if (q("bkImport")) q("bkImport").onclick = () => {
    const pw = val("bkPw");
    if (!pw) return toast("Bitte Backup-Passwort eingeben.");
    q("bkFile").click();
  };
  if (q("bkFile")) q("bkFile").onchange = async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    try {
      const bytes = new Uint8Array(await file.arrayBuffer());
      const payload = await PetBackupManager.decryptBackup(bytes, val("bkPw"));
      restore(payload, "Backup erfolgreich wiederhergestellt.");
    } catch (err) { toast("Wiederherstellung fehlgeschlagen: " + (err?.message || "Falsches Passwort oder Format")); }
  };
  on("[data-pal]", (b) => { state.settings.palette = b.dataset.pal; persist(); render(); });
  const toggle = (id, key, after) => { const el = q(id); if (el) el.onchange = () => { state.settings[key] = el.checked; persist(); if (after) after(); render(); }; };
  toggle("sDark", "darkMode"); toggle("sHc", "highContrast"); toggle("sRm", "reducedMotion");
  toggle("sRem", "remindersEnabled", () => rescheduleReminders(true));
  toggle("sBio", "biometricEnabled");
  if (q("sLead")) q("sLead").onchange = (e) => { state.settings.reminderLeadDays = Math.min(30, Math.max(1, Math.round(num(e.target.value, 7)))); persist(); render(); rescheduleReminders(); };
  if (q("sBudget")) q("sBudget").onchange = (e) => { state.settings.monthlyBudgetCents = Math.max(0, Math.round(num(e.target.value, 150) * 100)); changed("Monatsbudget gespeichert."); };
  if (q("lockOn")) q("lockOn").onclick = async () => {
    const pin = val("sPin");
    if (!/^\d{4,8}$/.test(pin)) return toast("PIN muss 4–8 Ziffern haben");
    state.settings.pinHash = await hashPin(pin);
    state.settings.appLockEnabled = true;
    state.settings.biometricEnabled = checked("sBioNew");
    try { await Native?.setPrivacy?.({ on: true }); } catch {}
    changed("App-Sperre aktiviert.");
  };
  if (q("lockOff")) q("lockOff").onclick = async () => {
    state.settings.appLockEnabled = false; state.settings.biometricEnabled = false; state.settings.pinHash = "";
    try { await Native?.setPrivacy?.({ on: false }); } catch {}
    changed("App-Sperre deaktiviert.");
  };
  if (q("wipe")) q("wipe").onclick = () => {
    openModal('<h3>Alle Daten löschen?</h3><p class="small">Alle Tierprofile, Einträge, Dokumente und Einstellungen werden unwiderruflich entfernt.</p><div class="row-wrap"><button class="btn btn-danger" id="wipeOk">Endgültig löschen</button><button class="btn" id="mCancel">Abbrechen</button></div>', () => {
      document.getElementById("mCancel").onclick = closeModal;
      document.getElementById("wipeOk").onclick = () => { resetAll(); };
    });
  };
}

async function resetAll() {
  try { const p = await Cap.LocalNotifications?.getPending(); if (p?.notifications?.length) await Cap.LocalNotifications.cancel({ notifications: p.notifications.map((n) => ({ id: n.id })) }); } catch {}
  try { await Native?.setPrivacy?.({ on: false }); } catch {}
  clearState();
  location.reload();
}

// ---------- Start ----------
render();
rescheduleReminders();
try { Native?.setPrivacy?.({ on: Boolean(state.settings.appLockEnabled) }); } catch {}
if (locked && state.settings.biometricEnabled) setTimeout(biometricUnlock, 400);
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden" && state.settings.appLockEnabled) { locked = true; render(); } });
// Zugriff für die automatischen Aufnahmen (ci/demo.js); im Store-Build ist __demo nie gesetzt.
if (window.__demo) window.__ta = { D, allocId, createPetFromTemplate, get state() { return state; }, set state(v) { state = v; persist(); render(); }, go(t, k, i) { tab = t; if (k) sub[k] = i; render(); } };
