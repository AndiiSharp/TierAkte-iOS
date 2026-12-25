// TierAkte iOS – Domain-Logik, 1:1 aus der Android-Quelle v1.0 (Kotlin) portiert.
import {
  bcsLevels, vitalCheckSteps, settlingRule333, behaviorGuides, roomHazardAudits, dentalStages, groomingProfiles,
  painSignalGuides, seasonalCalendar, gotReferenceProcedures, eliminationPhases, commonAllergens, labValues,
  lifeStageChecks, symptoms, breedTemplates, vaccineTemplates, parasiteTemplates, defaultChecklists,
  checklistGroupLabels, toxicItems, emergencyGuides, euTravelRules, countryOrientations,
} from "./data.js";

export {
  bcsLevels, vitalCheckSteps, settlingRule333, behaviorGuides, roomHazardAudits, dentalStages, groomingProfiles,
  painSignalGuides, seasonalCalendar, gotReferenceProcedures, eliminationPhases, commonAllergens, labValues,
  lifeStageChecks, symptoms, breedTemplates, vaccineTemplates, parasiteTemplates, defaultChecklists,
  checklistGroupLabels, toxicItems, emergencyGuides, euTravelRules, countryOrientations,
};

// ---------- Datum & Formatierung ----------
export function epochDayOf(y, m, d) {
  return Math.round(Date.UTC(y, m - 1, d) / 86400000);
}
export function ymd(y, m, d) { return epochDayOf(y, m, d); }
export function dateFromEpochDay(epochDay) {
  const dt = new Date(epochDay * 86400000);
  return { y: dt.getUTCFullYear(), m: dt.getUTCMonth() + 1, d: dt.getUTCDate() };
}
export function todayEpochDay(now = new Date()) {
  return epochDayOf(now.getFullYear(), now.getMonth() + 1, now.getDate());
}
export function plusMonths(epochDay, months) {
  const { y, m, d } = dateFromEpochDay(epochDay);
  const total = (y * 12) + (m - 1) + months;
  const ny = Math.floor(total / 12);
  const nm = (total % 12) + 1;
  const last = new Date(Date.UTC(ny, nm, 0)).getUTCDate();
  return epochDayOf(ny, nm, Math.min(d, last));
}
export function isoDate(epochDay = todayEpochDay()) {
  const { y, m, d } = dateFromEpochDay(epochDay);
  return y + "-" + String(m).padStart(2, "0") + "-" + String(d).padStart(2, "0");
}
export function epochDayFromIso(s) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ""));
  return m ? epochDayOf(+m[1], +m[2], +m[3]) : 0;
}
function pad2(n) { return String(n).padStart(2, "0"); }
function fmtDe(n, digits, grouping = false) {
  return Number(n).toLocaleString("de-DE", { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: grouping });
}
const roundToInt = (x) => Math.round(x);
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
const idiv = (a, b) => Math.trunc(a / b);
const nb = (s) => String(s ?? "").trim() !== "";

// ---------- Enums ----------
export const PetSpecies = {
  DOG: { name: "DOG", label: "Hund", emoji: "🐕", temp: "38,0–39,0 °C", pulse: "60–120 /min", resp: "10–30 /min" },
  CAT: { name: "CAT", label: "Katze", emoji: "🐈", temp: "38,0–39,2 °C", pulse: "110–160 /min", resp: "20–40 /min" },
  RABBIT: { name: "RABBIT", label: "Kaninchen", emoji: "🐇", temp: "38,5–40,0 °C", pulse: "130–325 /min", resp: "30–60 /min" },
  GUINEA_PIG: { name: "GUINEA_PIG", label: "Meerschweinchen", emoji: "🐹", temp: "37,5–39,5 °C", pulse: "230–380 /min", resp: "40–100 /min" },
  BIRD: { name: "BIRD", label: "Vogel", emoji: "🦜", temp: "40,0–42,0 °C", pulse: "200–400 /min", resp: "40–80 /min" },
  REPTILE: { name: "REPTILE", label: "Reptil", emoji: "🐢", temp: "Art-/Umgebungsabh.", pulse: "20–60 /min", resp: "4–20 /min" },
  FERRET: { name: "FERRET", label: "Frettchen", emoji: "🦡", temp: "37,8–40,0 °C", pulse: "180–250 /min", resp: "33–36 /min" },
  HORSE: { name: "HORSE", label: "Pferd", emoji: "🐴", temp: "37,2–38,2 °C", pulse: "28–40 /min", resp: "8–16 /min" },
  SMALL_PET: { name: "SMALL_PET", label: "Kleintier", emoji: "🐭", temp: "37,5–39,5 °C", pulse: "250–450 /min", resp: "50–120 /min" },
};
export const PetSex = { FEMALE: "Weiblich", MALE: "Männlich", UNKNOWN: "Unbekannt" };
export const DogSizeClass = { SMALL: "Klein (< 10 kg)", MEDIUM: "Mittel (10–25 kg)", LARGE: "Groß (25–45 kg)", GIANT: "Riese (> 45 kg)" };
export const ParasiteType = { TICKS: "Zecken", FLEAS: "Flöhe", WORMS: "Entwurmung", HEARTWORM: "Herzwurm / Reise", COMBO: "Kombi-Prophylaxe", MITES: "Milben / Ohrmilben" };
export const ExpenseCategory = {
  VET_CHECKUP: "Tierarzt & Vorsorge", SURGERY_EMERGENCY: "OP & Notdienst", MEDICATION: "Medikamente & Prophylaxe", FOOD: "Futter & Snacks",
  INSURANCE: "Tierversicherung", TAX_LICENSE: "Hundesteuer & Beiträge", GROOMING: "Pflege & Zubehör", BOARDING: "Betreuung & Pension",
};
export const GotRate = {
  NONE: { label: "Kein GOT-Beleg", factor: 0.0 },
  SIMPLE_1X: { label: "GOT 1-fach (Regelsatz)", factor: 1.0 },
  DOUBLE_2X: { label: "GOT 2-fach (erhöht)", factor: 2.0 },
  TRIPLE_3X: { label: "GOT 3-fach (schwierig)", factor: 3.0 },
  EMERGENCY: { label: "GOT Notdienst (2–4-fach + 50 €)", factor: 3.5 },
};
export const CareLogCategory = {
  SYMPTOM: "Symptom / Auffälligkeit", FEEDING: "Fütterung", MEDICATION: "Medikamentengabe", GROOMING: "Fell / Krallen / Zähne",
  ACTIVITY: "Gassi / Bewegung", BEHAVIOR: "Verhalten & Stimmung", NOTE: "Allgemeine Notiz",
};
export const DocumentCategory = {
  VACCINATION_PASS: "Impfpass", EU_PASSPORT: "EU-Heimtierausweis", VET_INVOICE: "Tierarztrechnung", LAB_REPORT: "Laborbefund / Röntgen",
  INSURANCE: "Versicherungspolice", FOOD_LABEL: "Futteretikett", CHIP_CERT: "Chip / TASSO / FINDEFIX", PHOTO: "Tierfoto / Befundfoto",
};
export const AlertUrgency = {
  OVERDUE: { label: "Überfällig", priority: 0 },
  DUE_SOON: { label: "Bald fällig", priority: 1 },
  TODAY: { label: "Heute", priority: 2 },
  INFO: { label: "Hinweis", priority: 3 },
};
export const PALETTES = [
  { id: "WALDPFOTE", name: "Waldpfote", tagline: "Tiefes Tannengrün & Warm-Gold", accent: "#14B8A6", accent2: "#F59E0B", bg: "#071615", surface: "#0E2422", lightBg: "#F2FBF9" },
  { id: "SAMTPFOTE", name: "Samtpfote", tagline: "Beere, Pflaume & Rosé", accent: "#E879F9", accent2: "#FB7185", bg: "#160B18", surface: "#241328", lightBg: "#FDF4FF" },
  { id: "KLINIK_SAPHIR", name: "Klinik-Saphir", tagline: "Ruhiges Saphirblau & Mint", accent: "#38BDF8", accent2: "#2DD4BF", bg: "#07131E", surface: "#0F2234", lightBg: "#F0F9FF" },
  { id: "BERNSTEIN_FELL", name: "Bernstein-Fell", tagline: "Warmes Kupfer & Honig", accent: "#F59E0B", accent2: "#FB923C", bg: "#181108", surface: "#281D0F", lightBg: "#FFFBEB" },
  { id: "WIESEN_SALBEI", name: "Wiesen-Salbei", tagline: "Natürliches Salbei & Lehm", accent: "#4ADE80", accent2: "#A3E635", bg: "#09160E", surface: "#122619", lightBg: "#F3FBF5" },
  { id: "NACHT_SCHIEFER", name: "Nacht-Schiefer", tagline: "Kontrastreiches Anthrazit & Türkis", accent: "#22D3EE", accent2: "#94A3B8", bg: "#090D16", surface: "#131B2B", lightBg: "#F8FAFC" },
];

// ---------- PetHealthScoreEngine ----------
export const PetHealthScoreEngine = {
  DISCLAIMER_SHORT: "Unverbindliche Orientierung — ersetzt keine tierärztliche Untersuchung oder Notfallbehandlung.",
  formatEpochDay(epochDay) {
    if (epochDay <= 0) return "—";
    const { y, m, d } = dateFromEpochDay(epochDay);
    return pad2(d) + "." + pad2(m) + "." + y;
  },
  formatGrams(grams) {
    return grams >= 1000 ? fmtDe(grams / 1000.0, 2) + " kg" : grams + " g";
  },
  formatEuro(cents) {
    const sign = cents < 0 ? "-" : "";
    return sign + fmtDe(Math.abs(cents) / 100.0, 2, true) + " €";
  },
  isValidIsoMicrochip(raw) {
    return String(raw ?? "").replace(/\D/g, "").length === 15;
  },
  formatMicrochip(raw) {
    const digits = String(raw ?? "").replace(/\D/g, "");
    if (digits.length === 15) {
      return [0, 3, 6, 9, 12].map((i) => digits.substring(i, i + 3)).join(" ");
    }
    return String(raw ?? "").trim();
  },
  speciesOf(name) { return PetSpecies[name] ? name : "CAT"; },

  calculateScore({ pets, vaccinations, parasites, medications, weights, foodPlans, vetVisits, todayEpochDay: today = todayEpochDay(), leadDays = 14 }) {
    if (pets.length === 0) {
      return { totalScore: 0, vaccinationScore: 0, parasiteAndMedScore: 0, weightAndBcsScore: 0, dossierCompletenessScore: 0,
        statusLabel: "Noch kein Tier angelegt", overdueCount: 0, dueSoonCount: 0, activeMedsDueToday: 0 };
    }
    const petIds = new Set(pets.map((p) => p.id));
    const scopedVax = vaccinations.filter((v) => !v.isDeleted && petIds.has(v.petId));
    const scopedPar = parasites.filter((p) => !p.isDeleted && petIds.has(p.petId));
    const scopedMeds = medications.filter((m) => !m.isDeleted && m.isActive && petIds.has(m.petId));
    const scopedWeights = weights.filter((w) => petIds.has(w.petId));
    const scopedFood = foodPlans.filter((f) => f.isActive && petIds.has(f.petId));
    const scopedVisits = vetVisits.filter((v) => !v.isDeleted && petIds.has(v.petId));

    const overdueVax = scopedVax.filter((v) => v.nextDueEpochDay >= 1 && v.nextDueEpochDay < today).length;
    const dueSoonVax = scopedVax.filter((v) => v.nextDueEpochDay >= today && v.nextDueEpochDay <= today + leadDays).length;
    let vaxScore;
    if (scopedVax.length === 0) vaxScore = 55;
    else if (overdueVax === 0 && dueSoonVax === 0) vaxScore = 100;
    else if (overdueVax === 0) vaxScore = clamp(92 - dueSoonVax * 6, 65, 95);
    else vaxScore = clamp(78 - overdueVax * 22 - dueSoonVax * 5, 15, 78);

    const overduePar = scopedPar.filter((p) => p.nextDueEpochDay >= 1 && p.nextDueEpochDay < today).length;
    const dueSoonPar = scopedPar.filter((p) => p.nextDueEpochDay >= today && p.nextDueEpochDay <= today + 7).length;
    const medsDueToday = scopedMeds.filter((m) => m.lastGivenEpochDay < today).length;
    const parMedScore = (scopedPar.length === 0 && scopedMeds.length === 0) ? 65
      : clamp(100 - overduePar * 18 - dueSoonPar * 6 - medsDueToday * 10, 20, 100);

    const weightScores = pets.map((pet) => {
      const mine = scopedWeights.filter((w) => w.petId === pet.id);
      let latest = null;
      for (const w of mine) if (latest === null || w.measuredEpochDay > latest.measuredEpochDay) latest = w;
      if (latest === null) return 50;
      const target = Math.max(pet.targetWeightGrams, 100);
      const deviationPct = Math.abs(latest.weightGrams - target) / target;
      const bcs = latest.bodyConditionScore;
      const bcsPenalty = (bcs === 4 || bcs === 5) ? 0 : (bcs === 3 || bcs === 6) ? 10 : 25;
      const stalePenalty = today - latest.measuredEpochDay > 60 ? 12 : 0;
      const devPenalty = Math.min(roundToInt(deviationPct * 120), 45);
      return clamp(100 - devPenalty - bcsPenalty - stalePenalty, 25, 100);
    });
    const avg = (arr) => arr.reduce((a, b) => a + b, 0) / arr.length;
    const weightScore = clamp(roundToInt(avg(weightScores)), 0, 100);

    const completenessPerPet = pets.map((pet) => {
      let pts = 20;
      if (this.isValidIsoMicrochip(pet.microchipNumber)) pts += 25;
      if (nb(pet.registryId)) pts += 15;
      if (pet.birthDateEpochDay > 0) pts += 10;
      if (nb(pet.allergies) || nb(pet.notes)) pts += 10;
      if (scopedFood.some((f) => f.petId === pet.id)) pts += 10;
      if (scopedVisits.some((v) => v.petId === pet.id) || scopedVax.some((v) => v.petId === pet.id)) pts += 10;
      return Math.min(pts, 100);
    });
    const dossierScore = clamp(roundToInt(avg(completenessPerPet)), 0, 100);

    const total = clamp(roundToInt(vaxScore * 0.30 + parMedScore * 0.25 + weightScore * 0.25 + dossierScore * 0.20), 0, 100);
    const overdueVisits = scopedVisits.filter((v) => v.followUpEpochDay >= 1 && v.followUpEpochDay < today).length;
    const dueSoonVisits = scopedVisits.filter((v) => v.followUpEpochDay >= today && v.followUpEpochDay <= today + leadDays).length;

    let status;
    if (total >= 85 && overdueVax + overduePar === 0) status = "Hervorragend versorgt";
    else if (total >= 70) status = "Gut im Blick";
    else if (total >= 50) status = "Vorsorge prüfen";
    else status = "Handlungsbedarf";

    return {
      totalScore: total, vaccinationScore: vaxScore, parasiteAndMedScore: parMedScore, weightAndBcsScore: weightScore,
      dossierCompletenessScore: dossierScore, statusLabel: status,
      overdueCount: overdueVax + overduePar + overdueVisits,
      dueSoonCount: dueSoonVax + dueSoonPar + dueSoonVisits,
      activeMedsDueToday: medsDueToday,
    };
  },

  buildAlerts({ pets, vaccinations, parasites, medications, foodPlans, vetVisits, todayEpochDay: today = todayEpochDay(), leadDays = 14 }) {
    const petMap = new Map(pets.map((p) => [p.id, p]));
    const alerts = [];
    vaccinations.filter((v) => !v.isDeleted && petMap.has(v.petId) && v.nextDueEpochDay > 0).forEach((v) => {
      const delta = v.nextDueEpochDay - today;
      if (delta <= leadDays) {
        const urgency = delta < 0 ? "OVERDUE" : delta === 0 ? "TODAY" : "DUE_SOON";
        const sub = delta < 0 ? "Impfung " + (-delta) + " Tage überfällig (Fällig: " + this.formatEpochDay(v.nextDueEpochDay) + ")"
          : delta === 0 ? "Impfung heute fällig"
          : "Impfung in " + delta + " Tagen fällig (" + this.formatEpochDay(v.nextDueEpochDay) + ")";
        alerts.push({ id: "vax_" + v.id, petId: v.petId, petName: petMap.get(v.petId)?.name ?? "", title: "Impfung: " + v.vaccineName,
          subtitle: sub, urgency, daysDelta: delta, actionType: "VACCINATION", targetEntityId: v.id });
      }
    });
    parasites.filter((p) => !p.isDeleted && petMap.has(p.petId) && p.nextDueEpochDay > 0).forEach((p) => {
      const delta = p.nextDueEpochDay - today;
      if (delta <= 10) {
        const urgency = delta < 0 ? "OVERDUE" : delta === 0 ? "TODAY" : "DUE_SOON";
        const sub = delta < 0 ? p.productName + " " + (-delta) + " Tage überfällig"
          : delta === 0 ? p.productName + " heute fällig"
          : p.productName + " in " + delta + " Tagen fällig";
        const typeLabel = ParasiteType[p.parasiteType] ?? p.parasiteType;
        alerts.push({ id: "par_" + p.id, petId: p.petId, petName: petMap.get(p.petId)?.name ?? "", title: "Prophylaxe: " + typeLabel,
          subtitle: sub, urgency, daysDelta: delta, actionType: "PARASITE", targetEntityId: p.id });
      }
    });
    medications.filter((m) => !m.isDeleted && m.isActive && petMap.has(m.petId)).forEach((m) => {
      if (m.lastGivenEpochDay < today) {
        alerts.push({ id: "med_" + m.id, petId: m.petId, petName: petMap.get(m.petId)?.name ?? "", title: "Medikament: " + m.name,
          subtitle: m.dosage + " · " + m.frequency + " (heute noch offen)", urgency: "TODAY", daysDelta: 0, actionType: "MEDICATION", targetEntityId: m.id });
      }
    });
    vetVisits.filter((v) => !v.isDeleted && petMap.has(v.petId) && v.followUpEpochDay > 0).forEach((visit) => {
      const delta = visit.followUpEpochDay - today;
      if (delta <= leadDays) {
        alerts.push({ id: "visit_" + visit.id, petId: visit.petId, petName: petMap.get(visit.petId)?.name ?? "", title: "Nachkontrolle: " + visit.reason,
          subtitle: delta < 0 ? (-delta) + " Tage überfällig" : "Am " + this.formatEpochDay(visit.followUpEpochDay),
          urgency: delta < 0 ? "OVERDUE" : "DUE_SOON", daysDelta: delta, actionType: "VISIT", targetEntityId: visit.id });
      }
    });
    foodPlans.filter((f) => f.isActive && petMap.has(f.petId) && f.dailyGrams > 0).forEach((food) => {
      const daysLeft = idiv(food.stockGrams, food.dailyGrams);
      if (daysLeft <= 5) {
        alerts.push({ id: "food_" + food.id, petId: food.petId, petName: petMap.get(food.petId)?.name ?? "", title: "Futtervorrat knapp: " + food.foodName,
          subtitle: "Noch ca. " + daysLeft + " Tage (" + this.formatGrams(food.stockGrams) + " Rest)",
          urgency: daysLeft <= 1 ? "TODAY" : "INFO", daysDelta: daysLeft, actionType: "FOOD", targetEntityId: food.id });
      }
    });
    return alerts.sort((a, b) => (AlertUrgency[a.urgency].priority - AlertUrgency[b.urgency].priority) || (a.daysDelta - b.daysDelta));
  },
};

// ---------- PetCalculators ----------
export const ActivityProfile = {
  NEUTERED_CALM: { label: "Kastriert / ruhig / Wohnung", dogFactor: 1.4, catFactor: 1.2 },
  NEUTERED_ACTIVE: { label: "Kastriert / normal aktiv", dogFactor: 1.6, catFactor: 1.3 },
  INTACT_NORMAL: { label: "Unkastriert / normal aktiv", dogFactor: 1.8, catFactor: 1.4 },
  VERY_ACTIVE: { label: "Sehr aktiv / Sport / Freigänger", dogFactor: 2.2, catFactor: 1.6 },
  WEIGHT_LOSS: { label: "Sanfte Abnahme (nur nach TA-Absprache)", dogFactor: 1.0, catFactor: 0.9 },
  GROWTH_YOUNG: { label: "Wachstum (Welpe / Kitten)", dogFactor: 2.5, catFactor: 2.2 },
  SENIOR: { label: "Senior / geringerer Bedarf", dogFactor: 1.3, catFactor: 1.1 },
};
export const ChocolateType = {
  WHITE: { label: "Weiße Schokolade (~0,1 mg/g)", mg: 0.1 },
  MILK: { label: "Vollmilchschokolade (~2,0 mg/g)", mg: 2.0 },
  DARK_60: { label: "Zartbitter 60 % (~7,0 mg/g)", mg: 7.0 },
  DARK_85: { label: "Edelbitter 85 % (~13,5 mg/g)", mg: 13.5 },
  BAKING_COCOA: { label: "Backkakao-Pulver (~26,0 mg/g)", mg: 26.0 },
};
export const RiskLevel = {
  LOW: "Gering (weiter beobachten)",
  MODERATE: "Mäßig — Tierarzt anrufen & abklären",
  HIGH: "Hoch — sofort Tierarzt / Notdienst kontaktieren",
  CRITICAL: "AKUTE LEBENSGEFAHR — sofort in die Tierklinik!",
};

export const PetCalculators = {
  calculateFeeding(weightKg, species, profile, kcalPer100g, mealsPerDay, stockGrams = 0) {
    const safeWeight = clamp(weightKg, 0.1, 120.0);
    const rer = 70.0 * Math.pow(safeWeight, 0.75);
    const prof = ActivityProfile[profile] || ActivityProfile.NEUTERED_ACTIVE;
    let factor;
    switch (species) {
      case "CAT": factor = prof.catFactor; break;
      case "DOG": factor = prof.dogFactor; break;
      case "RABBIT": case "GUINEA_PIG": factor = 1.25; break;
      case "FERRET": factor = 1.8; break;
      case "BIRD": factor = 1.5; break;
      case "HORSE": factor = 1.4; break;
      default: factor = 1.3;
    }
    const mer = rer * factor;
    const safeKcal = clamp(kcalPer100g, 30, 650);
    const dailyGrams = Math.max(roundToInt((mer / safeKcal) * 100.0), 1);
    const safeMeals = clamp(mealsPerDay, 1, 6);
    const perMeal = Math.max(roundToInt(dailyGrams / safeMeals), 1);
    const waterMl = Math.max(roundToInt(safeWeight * 55.0), 20);
    const daysLeft = stockGrams > 0 && dailyGrams > 0 ? idiv(stockGrams, dailyGrams) : 0;
    return { rerKcal: roundToInt(rer), merKcal: roundToInt(mer), dailyGrams, gramsPerMeal: perMeal, waterMlEstimate: waterMl,
      stockDaysRemaining: daysLeft, disclaimer: PetHealthScoreEngine.DISCLAIMER_SHORT };
  },

  calculateHumanYears(ageYears, species, dogSize = "MEDIUM") {
    const a = clamp(ageYears, 0.0, 45.0);
    if (a <= 0.0) return 0;
    let r;
    switch (species) {
      case "CAT":
        r = a <= 1.0 ? roundToInt(a * 15.0) : a <= 2.0 ? roundToInt(15.0 + (a - 1.0) * 9.0) : roundToInt(24.0 + (a - 2.0) * 4.0);
        break;
      case "DOG": {
        const per = dogSize === "SMALL" ? 4.0 : dogSize === "MEDIUM" ? 5.0 : dogSize === "LARGE" ? 6.0 : 7.5;
        r = a <= 1.0 ? roundToInt(a * 15.0) : a <= 2.0 ? roundToInt(15.0 + (a - 1.0) * 9.0) : roundToInt(24.0 + (a - 2.0) * per);
        break;
      }
      case "RABBIT": r = a <= 1.0 ? roundToInt(a * 21.0) : roundToInt(21.0 + (a - 1.0) * 6.0); break;
      case "GUINEA_PIG": r = roundToInt(a * 11.5); break;
      case "FERRET": r = roundToInt(a * 10.0); break;
      case "HORSE": r = a <= 2.0 ? roundToInt(a * 6.5) : roundToInt(13.0 + (a - 2.0) * 2.5); break;
      case "BIRD": r = roundToInt(a * 5.0); break;
      default: r = roundToInt(a * 8.0);
    }
    return Math.max(r, 1);
  },

  calculateChocolateRisk(weightKg, chocolateGrams, type) {
    const safeKg = Math.max(weightKg, 0.5);
    const safeGrams = Math.max(chocolateGrams, 0.0);
    const totalMg = safeGrams * (ChocolateType[type]?.mg ?? 0);
    const mgPerKg = totalMg / safeKg;
    let level, explanation;
    if (mgPerKg < 20.0) {
      level = "LOW";
      explanation = "Unterhalb von 20 mg/kg treten meist höchstens leichte Magen-Darm-Beschwerden auf. Trotzdem gut beobachten; bei Symptomen Tierarzt anrufen.";
    } else if (mgPerKg < 40.0) {
      level = "MODERATE";
      explanation = "Zwischen 20 und 40 mg/kg sind Erbrechen, Durchfall und Unruhe möglich. Bitte jetzt tierärztlich abklären.";
    } else if (mgPerKg < 60.0) {
      level = "HIGH";
      explanation = "Über 40 mg/kg drohen Herzrasen, Zittern und Kreislaufprobleme. Bitte sofort Tierarzt oder Notdienst kontaktieren!";
    } else {
      level = "CRITICAL";
      explanation = "Über 60 mg/kg besteht akute Gefahr von Krampfanfällen und Herzrhythmusstörungen. Sofort in die Tierklinik!";
    }
    return { totalTheobromineMg: roundToInt(totalMg * 10.0) / 10.0, mgPerKg: roundToInt(mgPerKg * 10.0) / 10.0, riskLevel: level, explanation,
      disclaimer: "Unverbindliche Orientierung! Bei Unsicherheit oder Symptomen immer sofort Tierarzt/Notdienst anrufen." };
  },

  simulateGotCost(base1xNetCents, factor, isEmergencyService, petCount = 1) {
    const safeBase = Math.max(base1xNetCents, 0);
    const safeFactor = isEmergencyService ? clamp(factor, 2.0, 4.0) : clamp(factor, 1.0, 3.0);
    const feeNet = roundToInt(safeBase * safeFactor);
    const emergencyFee = isEmergencyService ? 5000 : 0;
    const subtotalNet = feeNet + emergencyFee;
    const vat = roundToInt(subtotalNet * 0.19);
    const gross = subtotalNet + vat;
    const reserve = roundToInt(Math.max(gross / 12.0, 3500.0) * Math.max(petCount, 1));
    return { baseNetCents: safeBase, appliedFactor: safeFactor, emergencyFeeNetCents: emergencyFee, vatCents: vat, totalGrossCents: gross,
      suggestedMonthlyReserveCents: reserve,
      disclaimer: "Unverbindliche GOT-Orientierung (zzgl. Medikamente, Verbrauchsmaterial & Diagnostik)." };
  },

  buildFoodTransitionPlan(dailyTotalGrams, days = 8) {
    const safeGrams = Math.max(dailyTotalGrams, 20);
    const safeDays = clamp(days, 4, 14);
    const out = [];
    for (let day = 1; day <= safeDays; day++) {
      const newPct = clamp(roundToInt((day / safeDays) * 100.0), 10, 100);
      const oldPct = Math.max(100 - newPct, 0);
      const newG = roundToInt((safeGrams * newPct) / 100.0);
      const oldG = Math.max(safeGrams - newG, 0);
      out.push({ dayNumber: day, oldFoodPct: oldPct, newFoodPct: newPct, oldFoodGrams: oldG, newFoodGrams: newG });
    }
    return out;
  },

  calculatePrescribedDosage(weightKg, mgPerKg, strengthMgPerUnit, unitLabel = "Tablette(n)") {
    const totalMg = Math.max(weightKg, 0.1) * Math.max(mgPerKg, 0.0);
    const units = strengthMgPerUnit > 0.0 ? totalMg / strengthMgPerUnit : 0.0;
    return { totalMgPerDose: roundToInt(totalMg * 100.0) / 100.0, tabletsOrMl: roundToInt(units * 100.0) / 100.0, unitLabel,
      disclaimer: "Reine Rechenhilfe für eine bereits tierärztlich verordnete Dosierung — niemals eigenständig dosieren!" };
  },
};

// ---------- PetNutritionAndAllergyEngine ----------
const round1 = (v) => roundToInt(v * 10.0) / 10.0;
export const PetNutritionAndAllergyEngine = {
  eliminationPhases, commonAllergens,
  analyzeDryMatter(proteinPct, fatPct, fiberPct, ashPct, moisturePct) {
    const m = clamp(moisturePct, 1.0, 95.0);
    const dm = Math.max(100.0 - m, 5.0);
    const p = clamp(proteinPct, 0.0, 90.0);
    const f = clamp(fatPct, 0.0, 60.0);
    const fi = clamp(fiberPct, 0.0, 40.0);
    const a = clamp(ashPct, 0.0, 25.0);
    const nfeOrig = Math.max(100.0 - (p + f + fi + a + m), 0.0);
    const pDm = (p / dm) * 100.0, fDm = (f / dm) * 100.0, fiDm = (fi / dm) * 100.0, aDm = (a / dm) * 100.0;
    const nfeDm = (nfeOrig / dm) * 100.0;
    const kcal = Math.max(roundToInt(p * 3.5 + f * 8.5 + nfeOrig * 3.5), 20);
    const note = nfeDm <= 10.0
      ? "Sehr kohlenhydratarm (NFE <= 10 % i. Tr.) — häufig günstig für Katzen (unverbindliche Orientierung)."
      : nfeDm <= 25.0 ? "Moderater Kohlenhydratanteil (NFE " + fmtDe(round1(nfeDm), 1) + " % i. Tr.)."
      : "Höherer Kohlenhydratanteil (NFE " + fmtDe(round1(nfeDm), 1) + " % i. Tr.) — bei übergewichtigen Tieren oder Katzen beachten.";
    return { dryMatterPercent: round1(dm), proteinDryMatterPct: round1(pDm), fatDryMatterPct: round1(fDm), fiberDryMatterPct: round1(fiDm),
      ashDryMatterPct: round1(aDm), nfeOriginalPct: round1(nfeOrig), nfeDryMatterPct: round1(nfeDm), estimatedKcalPer100g: kcal, assessmentNote: note };
  },
  calculateBarfRation(weightKg, percentOfBodyWeight = 2.5, isCat = false) {
    const safeKg = clamp(weightKg, 0.5, 90.0);
    const pct = clamp(percentOfBodyWeight, 1.5, 6.0);
    const total = Math.max(roundToInt(safeKg * 1000.0 * (pct / 100.0)), 30);
    let res;
    if (isCat) {
      const meat = roundToInt(total * 0.70), heart = roundToInt(total * 0.10), organs = roundToInt(total * 0.08), bone = roundToInt(total * 0.07);
      const veg = Math.max(total - meat - heart - organs - bone, 0);
      res = { totalDailyGrams: total, muscleMeatGrams: meat, tripeOrHeartGrams: heart, organsGrams: organs, boneOrCalciumGrams: bone, vegFruitGrams: veg };
    } else {
      const animal = roundToInt(total * 0.80);
      const veg = Math.max(total - animal, 0);
      const meat = roundToInt(animal * 0.50), tripe = roundToInt(animal * 0.20), organs = roundToInt(animal * 0.15);
      const bone = Math.max(animal - meat - tripe - organs, 0);
      res = { totalDailyGrams: total, muscleMeatGrams: meat, tripeOrHeartGrams: tripe, organsGrams: organs, boneOrCalciumGrams: bone, vegFruitGrams: veg };
    }
    return { ...res, weeklyTotalGrams: total * 7,
      disclaimer: "Unverbindliche BARF-Basisorientierung! Bedarfsgerechte Mineralien/Vitamine (z. B. Taurin bei Katzen, Jod, Ca:P) bitte tierärztlich ernährungsberaten lassen." };
  },
};

// ---------- PetSymptomTriageEngine ----------
export const TriageUrgency = {
  IMMEDIATE_CLINIC: { label: "SOFORT 24h-Tierklinik / Notdienst", priority: 0, colorHint: "RED" },
  SAME_DAY_VET: { label: "Heute noch zum Tierarzt", priority: 1, colorHint: "ORANGE" },
  SOON_VET: { label: "Zeitnah abklären (1–2 Tage)", priority: 2, colorHint: "YELLOW" },
  MONITOR: { label: "Beobachten & im Tagebuch protokollieren", priority: 3, colorHint: "GREEN" },
};
export const PetSymptomTriageEngine = {
  symptoms,
  evaluate(species, selectedSymptomIds, durationHours, isDrinkingNormally, isYoungOrSenior) {
    const sel = selectedSymptomIds instanceof Set ? selectedSymptomIds : new Set(selectedSymptomIds);
    const chosen = symptoms.filter((s) => sel.has(s.id));
    if (chosen.length === 0) {
      return { urgency: "MONITOR", headline: "Keine Symptome ausgewählt",
        actionSummary: "Wähle ein oder mehrere beobachtete Symptome aus, um eine strukturierte Ersteinschätzung & Telefon-Checkliste für den Tierarzt zu erhalten.",
        matchedRedFlags: [], vetPhoneChecklist: [] };
    }
    let highest = chosen.reduce((best, s) => TriageUrgency[s.baseUrgency].priority < TriageUrgency[best].priority ? s.baseUrgency : best, chosen[0].baseUrgency);
    const redFlags = [];
    const spLabel = PetSpecies[species]?.label ?? species;
    chosen.forEach((s) => {
      if (s.baseUrgency === "IMMEDIATE_CLINIC") redFlags.push(s.label);
      if ((s.redFlagSpecies || []).includes(species) && s.id === "sym_no_eat_small" && durationHours >= 12) {
        highest = "IMMEDIATE_CLINIC";
        redFlags.push(spLabel + ": Fressverweigerung seit >= 12 Std. (Notfall-Risiko!)");
      }
    });
    if (!isDrinkingNormally && durationHours >= 12 && TriageUrgency[highest].priority > TriageUrgency.SAME_DAY_VET.priority) {
      highest = "SAME_DAY_VET";
      redFlags.push("Trinkt seit >= 12 Std. nicht normal (Austrocknungsrisiko)");
    }
    if (isYoungOrSenior && chosen.length >= 2 && highest === "MONITOR") highest = "SOON_VET";
    if (durationHours >= 48 && highest === "MONITOR") highest = "SOON_VET";

    let headline, summary;
    switch (highest) {
      case "IMMEDIATE_CLINIC":
        headline = "AKUTER NOTFALL — Bitte sofort Tierklinik / Notdienst anrufen!";
        summary = "Mindestens ein ausgewähltes Symptom kann auf einen lebensbedrohlichen Zustand hinweisen. Bitte keine Zeit verlieren, Tierklinik telefonisch voranmelden und sicher transportieren.";
        break;
      case "SAME_DAY_VET":
        headline = "Heute noch tierärztlich untersuchen lassen";
        summary = "Die Kombination aus Symptomen, Tierart oder Dauer sollte heute beim Tierarzt abgeklärt werden. Bitte telefonisch Termin/Akutsprechstunde erfragen.";
        break;
      case "SOON_VET":
        headline = "Zeitnahen Tierarzttermin (1–2 Tage) vereinbaren";
        summary = "Symptome dokumentieren (Häufigkeit, Fotos/Videos) und zeitnah untersuchen lassen. Bei plötzlicher Verschlechterung sofort zum Notdienst.";
        break;
      default:
        headline = "Aufmerksam beobachten & im Tagebuch festhalten";
        summary = "Aktuell kein akutes Warnzeichen ausgewählt. Trinkverhalten, Appetit und Allgemeinbefinden weiter eng beobachten — bei Zweifeln immer Tierarzt anrufen.";
    }
    const checklist = [];
    checklist.push("Tierart: " + spLabel + " · Beobachtungsdauer: ca. " + durationHours + " Std.");
    checklist.push("Trinkverhalten: " + (isDrinkingNormally ? "normal" : "vermindert / verweigert"));
    if (isYoungOrSenior) checklist.push("Hinweis: Welpe/Kitten oder Senior (höhere Empfindlichkeit)");
    chosen.forEach((s) => checklist.push("• " + s.label + ": " + s.vetQuestionHint));
    return { urgency: highest, headline, actionSummary: summary, matchedRedFlags: redFlags, vetPhoneChecklist: checklist,
      disclaimer: "Unverbindliche Erstorientierung! Ersetzt niemals die Untersuchung durch Tierarzt oder Tierklinik. Im Zweifel sofort anrufen." };
  },
  buildVetAnamnesisReport(petName, species, assessment, selectedSymptomIds, notes) {
    const sel = selectedSymptomIds instanceof Set ? selectedSymptomIds : new Set(selectedSymptomIds);
    const chosen = symptoms.filter((s) => sel.has(s.id));
    let out = "";
    out += "=== ANAMNESE-KURZBERICHT FÜR TIERARZT (TierAkte) ===\n";
    out += "Tier: " + petName + " (" + (PetSpecies[species]?.label ?? species) + ")\n";
    out += "Einschätzung (unverbindliche Orientierung): " + TriageUrgency[assessment.urgency].label + "\n";
    out += "\n";
    out += "Beobachtete Symptome:\n";
    chosen.forEach((s) => { out += "  - " + s.label + "\n"; });
    if (nb(notes)) {
      out += "\n";
      out += "Eigene Beobachtungen:\n";
      out += "  " + notes + "\n";
    }
    out += "\n";
    out += "Checkpunkte für das Gespräch:\n";
    assessment.vetPhoneChecklist.forEach((c) => { out += "  " + c + "\n"; });
    return out;
  },
};

// ---------- PetAnalyticsEngine ----------
export const PetAnalyticsEngine = {
  analyzeWeight(pet, weights) {
    const sorted = weights.filter((w) => w.petId === pet.id)
      .sort((a, b) => (a.measuredEpochDay - b.measuredEpochDay) || (a.id - b.id));
    if (sorted.length === 0) return null;
    const latest = sorted[sorted.length - 1];
    const prev = sorted.length >= 2 ? sorted[sorted.length - 2] : null;
    const deltaG = prev ? latest.weightGrams - prev.weightGrams : 0;
    const deltaPct = prev && prev.weightGrams > 0 ? (deltaG / prev.weightGrams) * 100.0 : 0.0;
    const targetDiff = latest.weightGrams - pet.targetWeightGrams;
    let warning = null;
    if (prev && Math.abs(deltaPct) >= 7.0) {
      warning = "Hinweis (unverbindliche Orientierung): Deutliche Gewichtsveränderung von " + fmtDe(deltaPct, 1) + " % seit letzter Messung — ggf. tierärztlich abklären.";
    } else if (latest.bodyConditionScore <= 2 || latest.bodyConditionScore >= 8) {
      warning = "Hinweis: BCS " + latest.bodyConditionScore + "/9 weicht deutlich vom Ideal (4–5/9) ab — Futterplan mit Tierarzt besprechen.";
    }
    return { latestGrams: latest.weightGrams, previousGrams: prev ? prev.weightGrams : null, deltaGrams: deltaG,
      deltaPercent: roundToInt(deltaPct * 10.0) / 10.0, targetGrams: pet.targetWeightGrams, targetDiffGrams: targetDiff,
      latestBcs: latest.bodyConditionScore, warningText: warning };
  },

  analyzeCosts(pets, expenses, today = todayEpochDay()) {
    const active = expenses.filter((e) => !e.isDeleted);
    const t = dateFromEpochDay(today);
    const yearStart = epochDayOf(t.y, 1, 1);
    const monthStart = epochDayOf(t.y, t.m, 1);
    const allTime = active.reduce((s, e) => s + e.amountCents, 0);
    const yearExpenses = active.filter((e) => e.expenseEpochDay >= yearStart);
    const monthExpenses = active.filter((e) => e.expenseEpochDay >= monthStart);
    const sum = (arr, f) => arr.reduce((s, e) => s + f(e), 0);
    const yearSum = sum(yearExpenses, (e) => e.amountCents);
    const monthSum = sum(monthExpenses, (e) => e.amountCents);
    const yearReimbursed = sum(yearExpenses, (e) => e.reimbursedCents);
    const daysElapsed = Math.max(today - yearStart + 1, 1);
    const projected = roundToInt((yearSum / daysElapsed) * 365.0);

    const byCategory = Object.keys(ExpenseCategory)
      .map((cat) => [cat, sum(yearExpenses.filter((e) => e.category === cat), (e) => e.amountCents)])
      .filter((p) => p[1] > 0)
      .sort((a, b) => b[1] - a[1]);

    const petMap = new Map(pets.map((p) => [p.id, p]));
    let byPet = pets.map((pet) => [pet.name, sum(yearExpenses.filter((e) => e.petId === pet.id), (e) => e.amountCents)])
      .filter((p) => p[1] > 0)
      .sort((a, b) => b[1] - a[1]);
    if (byPet.length === 0) {
      const groups = new Map();
      yearExpenses.forEach((e) => { if (!groups.has(e.petId)) groups.set(e.petId, []); groups.get(e.petId).push(e); });
      byPet = [...groups.entries()].map(([id, list]) => [petMap.get(id)?.name ?? "Haushalt", sum(list, (e) => e.amountCents)]);
    }
    return { totalAllTimeCents: allTime, totalCurrentYearCents: yearSum, totalCurrentMonthCents: monthSum, totalReimbursedCents: yearReimbursed,
      netOutOfPocketYearCents: Math.max(yearSum - yearReimbursed, 0), projectedAnnualCents: projected, byCategory, byPet };
  },

  evaluateMilestones({ pets, vaccinations, weights, documents, foodPlans, vetContacts, checklists }) {
    const activePets = pets.filter((p) => !p.isDeleted);
    const hasChip = activePets.some((p) => PetHealthScoreEngine.isValidIsoMicrochip(p.microchipNumber));
    const hasVax = vaccinations.some((v) => !v.isDeleted);
    const hasWeights = weights.length >= 3;
    const hasDocs = documents.some((d) => !d.isDeleted);
    const hasFood = foodPlans.some((f) => f.isActive);
    const hasVet = vetContacts.length > 0;
    const checklistDone = checklists.filter((c) => c.isChecked).length >= 5;
    return [
      { id: "m1", title: "Erste TierAkte angelegt", subtitle: "Mindestens ein Tierprofil eingerichtet", unlocked: activePets.length > 0 },
      { id: "m2", title: "Chip-Sicherheit", subtitle: "15-stellige ISO-Mikrochipnummer gespeichert", unlocked: hasChip },
      { id: "m3", title: "Impfpass digital", subtitle: "Mindestens eine Impfung im Radar erfasst", unlocked: hasVax },
      { id: "m4", title: "Gewichts-Beobachter", subtitle: "Mindestens 3 Gewichtsmessungen dokumentiert", unlocked: hasWeights },
      { id: "m5", title: "Futter-Struktur", subtitle: "Aktiven Futterplan mit Tagesration hinterlegt", unlocked: hasFood },
      { id: "m6", title: "Notfall-Netzwerk", subtitle: "Haustierarzt oder Tierklinik gespeichert", unlocked: hasVet },
      { id: "m7", title: "Beleg-Tresor aktiv", subtitle: "Erstes Dokument oder Foto im Tresor gesichert", unlocked: hasDocs },
      { id: "m8", title: "Vorsorge-Profi", subtitle: "Mindestens 5 Checklisten-Punkte abgehakt", unlocked: checklistDone },
    ];
  },

  buildEmergencyCardText(pet, ownerName, ownerPhone, ownerAddress, primaryVet, activeMeds) {
    const sp = PetSpecies[PetHealthScoreEngine.speciesOf(pet.species)];
    let o = "";
    o += "=== NOTFALL- & ENTLAUFEN-STECKBRIEF (TierAkte) ===\n";
    o += "Tiername: " + pet.name + " (" + sp.label + (nb(pet.breed) ? " · " + pet.breed : "") + ")\n";
    if (nb(pet.coatColor)) o += "Fell / Merkmale: " + pet.coatColor + "\n";
    if (pet.birthDateEpochDay > 0) o += "Geboren: " + PetHealthScoreEngine.formatEpochDay(pet.birthDateEpochDay) + "\n";
    o += "Kastriert: " + (pet.neutered ? "Ja" : "Nein") + "\n";
    o += "Mikrochip (ISO): " + (nb(pet.microchipNumber) ? PetHealthScoreEngine.formatMicrochip(pet.microchipNumber) : "nicht hinterlegt") + "\n";
    if (nb(pet.registryId)) o += "TASSO / FINDEFIX: " + pet.registryId + "\n";
    if (nb(pet.euPassportNumber)) o += "EU-Heimtierausweis: " + pet.euPassportNumber + "\n";
    if (nb(pet.allergies)) o += "WICHTIG — Allergien: " + pet.allergies + "\n";
    if (nb(pet.chronicConditions)) o += "Vorerkrankungen: " + pet.chronicConditions + "\n";
    if (activeMeds.length > 0) {
      o += "Laufende Medikamente:\n";
      activeMeds.forEach((m) => { o += "  - " + m.name + ": " + m.dosage + " (" + m.frequency + ")\n"; });
    }
    o += "\n";
    o += "Halterkontakt:\n";
    o += "  Name: " + (nb(ownerName) ? ownerName : "—") + "\n";
    o += "  Telefon: " + (nb(ownerPhone) ? ownerPhone : "—") + "\n";
    if (nb(ownerAddress)) o += "  Adresse: " + ownerAddress + "\n";
    if (primaryVet) {
      o += "\n";
      o += "Haustierarzt / Klinik: " + primaryVet.name + "\n";
      if (nb(primaryVet.phone)) o += "  Tel.: " + primaryVet.phone + "\n";
      if (nb(primaryVet.emergencyPhone)) o += "  Notdienst: " + primaryVet.emergencyPhone + "\n";
      if (nb(primaryVet.address)) o += "  Adresse: " + primaryVet.address + "\n";
    }
    o += "\n";
    o += "TASSO 24h-Notrufzentrale (DE): +49 6190 937300 | FINDEFIX: +49 228 6049635\n";
    return o;
  },

  buildSitterHandoverText(pet, foodPlans, medications, primaryVet, ownerName, ownerPhone) {
    const sp = PetSpecies[PetHealthScoreEngine.speciesOf(pet.species)];
    let o = "";
    o += "=== SITTER- & BETREUUNGSPLAN FÜR " + String(pet.name).toLocaleUpperCase("de-DE") + " ===\n";
    o += "Tierart/Rasse: " + sp.label + (nb(pet.breed) ? " (" + pet.breed + ")" : "") + "\n";
    if (nb(pet.allergies)) o += "ALLERGIEN / NICHT FÜTTERN: " + pet.allergies + "\n";
    o += "\n";
    o += "1. FÜTTERUNG:\n";
    const activeFood = foodPlans.filter((f) => f.petId === pet.id && f.isActive);
    if (activeFood.length === 0) o += "  (Noch kein Futterplan hinterlegt)\n";
    else activeFood.forEach((f) => {
      const perMeal = idiv(f.dailyGrams, Math.max(f.mealsPerDay, 1));
      o += "  - " + f.foodName + " (" + f.foodType + "): " + f.dailyGrams + " g/Tag auf " + f.mealsPerDay + " Mahlzeiten (~" + perMeal + " g/Mahlzeit)\n";
      if (nb(f.intolerances)) o += "    Unverträglichkeiten: " + f.intolerances + "\n";
    });
    o += "\n";
    o += "2. MEDIKAMENTE:\n";
    const activeMeds = medications.filter((m) => m.petId === pet.id && m.isActive && !m.isDeleted);
    if (activeMeds.length === 0) o += "  Keine laufenden Medikamente.\n";
    else activeMeds.forEach((m) => { o += "  - " + m.name + ": " + m.dosage + " · " + m.frequency + (nb(m.notes) ? " (" + m.notes + ")" : "") + "\n"; });
    o += "\n";
    o += "3. NOTFALL & TIERARZT:\n";
    o += "  Halter: " + (nb(ownerName) ? ownerName : "—") + " · Tel.: " + (nb(ownerPhone) ? ownerPhone : "—") + "\n";
    if (primaryVet) o += "  Tierarzt: " + primaryVet.name + " · Tel.: " + primaryVet.phone + (nb(primaryVet.emergencyPhone) ? " · Notdienst: " + primaryVet.emergencyPhone : "") + "\n";
    if (nb(pet.microchipNumber)) o += "  Mikrochip: " + PetHealthScoreEngine.formatMicrochip(pet.microchipNumber) + (nb(pet.registryId) ? " (Reg.: " + pet.registryId + ")" : "") + "\n";
    if (nb(pet.notes)) {
      o += "\n";
      o += "4. BESONDERHEITEN:\n";
      o += "  " + pet.notes + "\n";
    }
    o += "\n";
    o += "Hinweis: Unverbindliche Übersicht aus TierAkte (100 % offline erstellt).\n";
    return o;
  },
};

// ---------- PetInsuranceAndPreventionEngine ----------
export const PetInsuranceAndPreventionEngine = {
  seasonalCalendar, gotReferenceProcedures,
  compareInsuranceVsReserve({ monthlyPremiumCents, annualDeductibleCents, reimbursementPct, monthlySelfSaveCents, years }) {
    const y = clamp(years, 1, 15);
    const prem = Math.max(monthlyPremiumCents, 0);
    const ded = Math.max(annualDeductibleCents, 0);
    const pct = clamp(reimbursementPct, 50, 100);
    const save = Math.max(monthlySelfSaveCents, 0);
    const totalPrem = prem * 12 * y;
    const totalDed = ded * y;
    const selfSaved = save * 12 * y;
    const breakEven = pct > 0 ? roundToInt(totalPrem / (pct / 100.0) + ded) : totalPrem;
    let hint;
    if (prem === 0) hint = "Reine Eigenrücklage: nach " + y + " Jahren stehen ca. " + PetHealthScoreEngine.formatEuro(selfSaved) + " bereit.";
    else if (selfSaved >= breakEven) hint = "Bei hoher Sparrate wächst ein starker Eigenpuffer; eine OP-Versicherung schützt vor allem vor frühen Großschäden (> 2.500 €) in den ersten Jahren.";
    else hint = "Ab ca. " + PetHealthScoreEngine.formatEuro(breakEven) + " erstattungsfähigen Tierarztkosten über " + y + " Jahre übersteigt die Erstattung die Summe der Beiträge.";
    return { years: y, totalPremiumCents: totalPrem, totalDeductibleEstimateCents: totalDed, selfSaveTotalCents: selfSaved, breakEvenSingleOpCents: breakEven,
      summaryHint: hint,
      disclaimer: "Unverbindliche Modellrechnung ohne Tarif- oder Rechtsberatung — individuelle Police, Wartezeiten, Ausschlüsse & Höchstgrenzen prüfen." };
  },
};

// ---------- PetTravelAndBoardingEngine ----------
export const PetTravelAndBoardingEngine = {
  countryOrientations,
  generateTravelPackList(species, tripDays, dailyFoodGrams, hasActiveMeds, isAbroad) {
    const days = clamp(tripDays, 1, 60);
    const foodWithBufferGrams = Math.max(dailyFoodGrams, 30) * (days + 2);
    const items = [];
    const add = (title, quantityHint, category, mandatory = false) => items.push({ title, quantityHint, category, mandatory });
    add("Gewohntes Futter (inkl. 2 Tage Reserve)", PetHealthScoreEngine.formatGrams(foodWithBufferGrams), "Futter & Wasser", true);
    add("Reisenapf (Futter & Wasser) + Trinkwasser für die Fahrt", "1 Set", "Futter & Wasser", true);
    add("Impfpass / Blauer EU-Heimtierausweis", "Original", "Dokumente", true);
    add("Notfall-Steckbrief & TASSO/FINDEFIX-Nummer", "Aus TierAkte", "Dokumente", true);
    add("Zeckenzange, Verbandsmaterial & Kochsalzlösung", "Reise-Apotheke", "Gesundheit", true);
    if (hasActiveMeds) add("Laufende Medikamente (inkl. 3 Tage Reserve)", days + "+3 Tage", "Gesundheit", true);
    if (isAbroad) {
      add("Tollwut-Gültigkeit & 21-Tage-Frist prüfen", "Vor Abreise!", "Dokumente", true);
      add("Tierarzt / 24h-Klinik am Urlaubsort vorab notieren", "Notfallkontakt", "Dokumente", true);
    }
    if (species === "DOG") {
      add("Sicherheitsgeschirr + Ersatzleine + Adressmarke", "1 Set", "Sicherheit", true);
      add("Kotbeutel", Math.max(days * 3, 6) + " Stück", "Hygiene", true);
      add("Maulkorb (oft Pflicht in ÖPNV / Seilbahnen / manchen Ländern)", "1 Stück", "Sicherheit", isAbroad);
      add("Vertraute Schlafdecke & Handtuch für Pfoten", "1–2 Stück", "Komfort", false);
    } else if (species === "CAT") {
      add("Sichere, abdeckbare Transportbox + Einlage", "1 Box", "Sicherheit", true);
      add("Reise-Katzentoilette + gewohntes Streu + Schaufel", "1 Set", "Hygiene", true);
      add("Vertraute Geruchsdecke / Lieblingsspielzeug", "1–2 Stück", "Komfort", false);
    } else {
      add("Ausbruchsichere, gut belüftete Transportbox", "1 Box", "Sicherheit", true);
      add("Heu / gewohntes Frischfutter & Einstreu", days + "+2 Tage", "Futter & Wasser", true);
    }
    return items;
  },
};

// ---------- Bibliotheken ----------
export const PetBcsAndVitalGuide = {
  bcsLevels, vitalCheckSteps,
  detailFor(bcs) {
    const s = clamp(bcs, 1, 9);
    return bcsLevels.find((b) => b.score === s) || bcsLevels[4];
  },
};
export const PetDentalAndGroomingLibrary = { dentalStages, groomingProfiles, painSignalGuides };
export const PetBehaviorAndTrainingLibrary = { settlingRule333, behaviorGuides, roomHazardAudits };
export const PetSeniorAndLabLibrary = { labValues, lifeStageChecks };
export const PetToxicAndEmergencyLibrary = {
  toxicItems, emergencyGuides, euTravelRules,
  ToxicSeverity: { LETHAL: "Akute Lebensgefahr", TOXIC: "Giftig — Tierarzt anrufen", IRRITANT: "Reizend / Unverträglich" },
  ToxicCategory: { FOOD: "Lebensmittel", PLANT: "Zimmer- & Gartenpflanze", HOUSEHOLD: "Haushalt & Medikamente" },
};
export const PetTemplatesAndVaccines = { breedTemplates, vaccineTemplates, parasiteTemplates, defaultChecklists, checklistGroupLabels };

// ---------- PetOcrParser ----------
const ocrDateRegex = /\b(0?[1-9]|[12]\d|3[01])\.(0?[1-9]|1[0-2])\.(20\d{2}|19\d{2})\b/g;
const ocrIsoDateRegex = /\b(20\d{2})-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\b/g;
const ocrChipRegex = /(?<!\d)(?:\d[\s-]?){15}(?!\d)/g;
const ocrAmountLineRegex = /(?:gesamt|summe|rechnungsbetrag|endbetrag|zu zahlen|brutto|total)[^\d\n]{0,24}(\d{1,5}[.,]\d{2})\s*(?:€|eur)?/gi;
const ocrGenericEuroRegex = /(\d{1,5}[.,]\d{2})\s*(?:€|EUR|Eur)/g;
const ocrBatchRegex = /(?:ch\.?-?b\.?|charge|chargen-?nr\.?|lot|batch)[:\s#]*([A-Z0-9][A-Z0-9\-]{3,16})/gi;
const ocrKcalRegex = /(\d{2,4})\s*kcal\s*(?:\/|pro)?\s*100\s*g/i;
const ocrProteinRegex = /rohprotein[:\s]*(\d{1,2}[.,]\d|\d{1,2})\s*%/i;
const ocrWeightKgRegex = /\b(\d{1,2}[.,]\d{1,2}|\d{1,2})\s*kg\b/i;
const ocrWeightGRegex = /\b(\d{2,4})\s*g\b/i;
const vaccineKeywords = [
  ["Nobivac", "Kombi-Impfung (Nobivac)"],
  ["Purevax", "RCP / Katzenschutz (Purevax)"],
  ["Versican", "SHP / L4 (Versican)"],
  ["Eurican", "SHP / L4 (Eurican)"],
  ["Rabisin", "Tollwut (Rabisin)"],
  ["Tollwut", "Tollwut (T)"],
  ["Leptospirose", "Leptospirose (L4)"],
  ["SHPPi", "SHPPi-Kombi"],
  ["SHP", "SHP (Staupe, Hepatitis, Parvovirose)"],
  ["RCP", "RCP (Katzenschnupfen & Katzenseuche)"],
  ["Myxomatose", "Myxomatose + RHD1/2"],
  ["RHD", "Myxomatose + RHD1/2"],
  ["FeLV", "FeLV (Katzenleukämie)"],
  ["Tetanus", "Tetanus"],
];
function validDate(y, mo, d) {
  const dt = new Date(Date.UTC(y, mo - 1, d));
  return dt.getUTCFullYear() === y && dt.getUTCMonth() === mo - 1 && dt.getUTCDate() === d;
}
function parseEuroToCents(raw) {
  const value = Number(String(raw).trim().replace(",", "."));
  if (!Number.isFinite(value) || value <= 0.0 || value > 50000.0) return null;
  return roundToInt(value * 100.0);
}
const deLower = (s) => String(s).toLocaleLowerCase("de-DE");

export const PetOcrParser = {
  parse(rawText) {
    const text = String(rawText ?? "").trim();
    const lower = deLower(text);

    const chipMatches = () => [...text.matchAll(ocrChipRegex)].map((m) => m[0].replace(/\D/g, ""));
    const microchip = chipMatches().find((d) => d.length === 15 && (d.startsWith("276") || d.startsWith("9")))
      ?? chipMatches().find((d) => d.length === 15) ?? null;

    const foundDates = [];
    for (const m of text.matchAll(ocrDateRegex)) {
      const d = parseInt(m[1], 10), mo = parseInt(m[2], 10), y = parseInt(m[3], 10);
      if (validDate(y, mo, d)) foundDates.push(epochDayOf(y, mo, d));
    }
    for (const m of text.matchAll(ocrIsoDateRegex)) {
      const y = parseInt(m[1], 10), mo = parseInt(m[2], 10), d = parseInt(m[3], 10);
      if (validDate(y, mo, d)) foundDates.push(epochDayOf(y, mo, d));
    }
    const distinctDates = [...new Set(foundDates)].sort((a, b) => a - b);
    const primaryDate = distinctDates.length ? distinctDates[0] : null;
    const lastDate = distinctDates.length ? distinctDates[distinctDates.length - 1] : null;
    const nextDueDate = distinctDates.length >= 2 && lastDate > distinctDates[0] ? lastDate : null;

    const amountMatches = [...text.matchAll(ocrAmountLineRegex)];
    const explicitAmount = amountMatches.length ? parseEuroToCents(amountMatches[amountMatches.length - 1][1]) : null;
    const fallbackVals = [...text.matchAll(ocrGenericEuroRegex)].map((m) => parseEuroToCents(m[1])).filter((v) => v !== null);
    const fallbackAmount = fallbackVals.length ? Math.max(...fallbackVals) : null;
    const amountCents = explicitAmount ?? fallbackAmount;

    let gotRate;
    if (lower.includes("notdienst") || lower.includes("notdienstgebühr")) gotRate = "EMERGENCY";
    else if (lower.includes("3-fach") || lower.includes("3,0-fach") || lower.includes("dreifach")) gotRate = "TRIPLE_3X";
    else if (lower.includes("2-fach") || lower.includes("2,0-fach") || lower.includes("zweifach")) gotRate = "DOUBLE_2X";
    else if (lower.includes("got") || lower.includes("1-fach") || lower.includes("tierarzt")) gotRate = "SIMPLE_1X";
    else gotRate = "NONE";

    const vaccine = vaccineKeywords.find(([kw]) => lower.includes(deLower(kw)))?.[1] ?? null;
    const batch = ocrBatchRegex.exec(text)?.[1]?.trim() ?? null;
    ocrBatchRegex.lastIndex = 0;

    const clinic = text.split("\n").map((l) => l.trim()).find((line) => {
      const l = deLower(line);
      return (l.includes("tierarzt") || l.includes("tierärzt") || l.includes("tierklinik") || l.includes("kleintierpraxis")) && line.length >= 5 && line.length <= 80;
    }) ?? null;

    const kcalStr = ocrKcalRegex.exec(text)?.[1];
    const kcal = kcalStr !== undefined ? parseInt(kcalStr, 10) : null;
    const protStr = ocrProteinRegex.exec(text)?.[1];
    const proteinPct = protStr !== undefined ? Number(protStr.replace(",", ".")) : null;
    const textWithoutPer100g = text.replace(/(?:\/|pro\s*)100\s*g/gi, " ");
    const kgStr = ocrWeightKgRegex.exec(textWithoutPer100g)?.[1];
    const gStr = ocrWeightGRegex.exec(textWithoutPer100g)?.[1];
    const pkgGrams = kgStr !== undefined ? roundToInt(Number(kgStr.replace(",", ".")) * 1000.0) : (gStr !== undefined ? parseInt(gStr, 10) : null);

    let category;
    if (lower.includes("heimtierausweis") || lower.includes("pet passport")) category = "EU_PASSPORT";
    else if (vaccine !== null || lower.includes("impf") || batch !== null) category = "VACCINATION_PASS";
    else if (lower.includes("tasso") || lower.includes("findefix") || (microchip !== null && amountCents === null)) category = "CHIP_CERT";
    else if (lower.includes("rohprotein") || lower.includes("alleinfuttermittel") || kcal !== null) category = "FOOD_LABEL";
    else if (lower.includes("labor") || lower.includes("blutbild") || lower.includes("hämatologie")) category = "LAB_REPORT";
    else if (lower.includes("versicherung") || lower.includes("police")) category = "INSURANCE";
    else if (amountCents !== null || clinic !== null || lower.includes("rechnung")) category = "VET_INVOICE";
    else category = "PHOTO";

    const parts = [DocumentCategory[category]];
    if (clinic !== null) parts.push(clinic);
    if (amountCents !== null) parts.push("Betrag: " + fmtDe(amountCents / 100.0, 2) + " €");
    if (vaccine !== null) parts.push("Impfung: " + vaccine);
    if (batch !== null) parts.push("Charge: " + batch);
    if (microchip !== null) parts.push("Chip: " + microchip);
    if (kcal !== null) parts.push(kcal + " kcal/100g");
    if (proteinPct !== null) parts.push("Protein: " + proteinPct + " %");
    if (pkgGrams !== null) parts.push("Packung: " + pkgGrams + " g");
    if (primaryDate !== null) parts.push("Datum: " + PetHealthScoreEngine.formatEpochDay(primaryDate));

    return {
      rawText: text, detectedCategory: category, extractedAmountCents: amountCents, extractedDateEpochDay: primaryDate,
      extractedNextDueEpochDay: nextDueDate, extractedMicrochip: microchip, extractedVaccineName: vaccine, extractedBatchNumber: batch,
      extractedClinicName: clinic, extractedGotRate: gotRate, extractedKcalPer100g: kcal, extractedProteinPct: proteinPct,
      extractedPackageGrams: pkgGrams, summary: parts.join(" · "),
    };
  },
};

// ---------- Backup (AES-256-GCM, Format "TABK" v1, PBKDF2-HMAC-SHA256 100.000 Iterationen) ----------
const MAGIC = new TextEncoder().encode("TABK");
const VERSION = 1;
const SALT_LEN = 16;
const IV_LEN = 12;
const PBKDF2_ITERATIONS = 100000;

async function deriveAesKey(password, salt) {
  const baseKey = await globalThis.crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveKey"]);
  return globalThis.crypto.subtle.deriveKey(
    { name: "PBKDF2", salt, iterations: PBKDF2_ITERATIONS, hash: "SHA-256" },
    baseKey, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"],
  );
}

export const BACKUP_LISTS = ["pets", "vetContacts", "vaccinations", "parasites", "medications", "weights", "foodPlans", "vetVisits", "expenses", "careLogs", "documents", "checklists"];

export const PetBackupManager = {
  encodeJson(payload) { return JSON.stringify(payload, null, 4); },
  decodeJson(raw) { return JSON.parse(raw); },
  async encryptBackup(payload, password) {
    if (!password || password.length < 6) throw new Error("Passwort muss mindestens 6 Zeichen lang sein.");
    const plain = new TextEncoder().encode(this.encodeJson(payload));
    const salt = globalThis.crypto.getRandomValues(new Uint8Array(SALT_LEN));
    const iv = globalThis.crypto.getRandomValues(new Uint8Array(IV_LEN));
    const key = await deriveAesKey(password, salt);
    const enc = new Uint8Array(await globalThis.crypto.subtle.encrypt({ name: "AES-GCM", iv, tagLength: 128 }, key, plain));
    const out = new Uint8Array(4 + 1 + SALT_LEN + IV_LEN + enc.length);
    out.set(MAGIC, 0);
    out[4] = VERSION;
    out.set(salt, 5);
    out.set(iv, 5 + SALT_LEN);
    out.set(enc, 5 + SALT_LEN + IV_LEN);
    return out;
  },
  async decryptBackup(input, password) {
    const bytes = input instanceof Uint8Array ? input : new Uint8Array(input);
    if (bytes.length < 4 + 1 + SALT_LEN + IV_LEN + 16) throw new Error("Ungültige Backup-Datei (zu kurz).");
    const magic = new TextDecoder("ascii").decode(bytes.slice(0, 4));
    if (magic !== "TABK") throw new Error("Unbekanntes Backup-Format (kein TierAkte .tabak).");
    if (bytes[4] !== VERSION) throw new Error("Nicht unterstützte Backup-Version: " + bytes[4]);
    const salt = bytes.slice(5, 5 + SALT_LEN);
    const iv = bytes.slice(5 + SALT_LEN, 5 + SALT_LEN + IV_LEN);
    const cipherText = bytes.slice(5 + SALT_LEN + IV_LEN);
    const key = await deriveAesKey(password, salt);
    let plain;
    try {
      plain = await globalThis.crypto.subtle.decrypt({ name: "AES-GCM", iv, tagLength: 128 }, key, cipherText);
    } catch {
      throw new Error("Entschlüsselung fehlgeschlagen (falsches Passwort oder beschädigte Datei).");
    }
    const payload = this.decodeJson(new TextDecoder().decode(plain));
    for (const k of BACKUP_LISTS) if (!Array.isArray(payload[k])) payload[k] = [];
    return payload;
  },
};

export async function hashPin(pin) {
  const data = new TextEncoder().encode("tierakte_pin_v1:" + pin);
  const digest = await globalThis.crypto.subtle.digest("SHA-256", data);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}

export function bytesToBase64(bytes) {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
  return btoa(bin);
}
export function base64ToBytes(b64) {
  const bin = atob(String(b64).trim());
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

// ---------- Export (CSV identisch zu Android; PDF-Dossier als Text-PDF) ----------
function csvCell(raw) {
  return '"' + String(raw ?? "").replace(/"/g, '""').replace(/\n/g, " ").replace(/\r/g, "") + '"';
}
export const PetReportExporter = {
  exportExcelCsv(pets, expenses, vaccinations, weights) {
    const petMap = new Map(pets.map((p) => [p.id, p]));
    let sb = "\uFEFF";
    sb += "Bereich;Tier;Datum;Titel/Kategorie;Wert/Betrag;Details\n";
    expenses.filter((e) => !e.isDeleted).forEach((e) => {
      const petName = petMap.get(e.petId)?.name ?? "Haushalt";
      const cat = ExpenseCategory[e.category] ?? e.category;
      sb += ["Kosten", csvCell(petName), PetHealthScoreEngine.formatEpochDay(e.expenseEpochDay), csvCell(e.title + " (" + cat + ")"),
        fmtDe(e.amountCents / 100.0, 2), csvCell(e.notes)].join(";") + "\n";
    });
    vaccinations.filter((v) => !v.isDeleted).forEach((v) => {
      const petName = petMap.get(v.petId)?.name ?? "Tier";
      sb += ["Impfung", csvCell(petName), PetHealthScoreEngine.formatEpochDay(v.administeredEpochDay), csvCell(v.vaccineName),
        "Fällig: " + PetHealthScoreEngine.formatEpochDay(v.nextDueEpochDay), csvCell((v.productName + " " + v.batchNumber).trim())].join(";") + "\n";
    });
    weights.forEach((w) => {
      const petName = petMap.get(w.petId)?.name ?? "Tier";
      sb += ["Gewicht", csvCell(petName), PetHealthScoreEngine.formatEpochDay(w.measuredEpochDay), "BCS " + w.bodyConditionScore + "/9",
        w.weightGrams + " g", csvCell(w.notes)].join(";") + "\n";
    });
    return sb;
  },

  buildDossierLines({ pets, vaccinations, parasites, medications, weights, foodPlans, vetVisits, expenses, vetContacts, ownerName, ownerPhone, today = todayEpochDay() }) {
    const F = PetHealthScoreEngine;
    const lines = [];
    lines.push({ t: "TierAkte — Gesundheits- & Vorsorgeakte", s: "title" });
    lines.push({ t: "Erstellt am " + F.formatEpochDay(today) + " · Halter: " + (nb(ownerName) ? ownerName : "—") + " · Tel.: " + (nb(ownerPhone) ? ownerPhone : "—"), s: "muted" });
    lines.push({ t: F.DISCLAIMER_SHORT, s: "muted" });
    lines.push({ t: "", s: "rule" });
    const activePets = pets.filter((p) => !p.isDeleted);
    if (activePets.length === 0) lines.push({ t: "Noch keine Tierprofile hinterlegt." });
    activePets.forEach((pet) => {
      const sp = PetSpecies[F.speciesOf(pet.species)];
      lines.push({ t: pet.name + " (" + sp.label + (nb(pet.breed) ? " · " + pet.breed : "") + ")", s: "section" });
      lines.push({ t: "Geb.: " + F.formatEpochDay(pet.birthDateEpochDay) + " · Kastriert: " + (pet.neutered ? "Ja" : "Nein") + " · Zielgewicht: " + F.formatGrams(pet.targetWeightGrams) });
      lines.push({ t: "Mikrochip: " + (nb(pet.microchipNumber) ? F.formatMicrochip(pet.microchipNumber) : "—") + " · TASSO/FINDEFIX: " + (nb(pet.registryId) ? pet.registryId : "—") + " · EU-Pass: " + (nb(pet.euPassportNumber) ? pet.euPassportNumber : "—") });
      lines.push({ t: "Allergien: " + (nb(pet.allergies) ? pet.allergies : "keine") + " · Vorerkrankungen: " + (nb(pet.chronicConditions) ? pet.chronicConditions : "keine") });
      const petVax = vaccinations.filter((v) => v.petId === pet.id && !v.isDeleted);
      if (petVax.length) {
        lines.push({ t: "Impfungen (" + petVax.length + "):", s: "sub" });
        petVax.forEach((v) => lines.push({ t: "• " + v.vaccineName + " | Am " + F.formatEpochDay(v.administeredEpochDay) + " | Nächste: " + F.formatEpochDay(v.nextDueEpochDay) + (nb(v.batchNumber) ? " | Ch.: " + v.batchNumber : "") }));
      }
      const petPar = parasites.filter((p) => p.petId === pet.id && !p.isDeleted);
      if (petPar.length) {
        lines.push({ t: "Parasitenprophylaxe (" + petPar.length + "):", s: "sub" });
        petPar.forEach((p) => lines.push({ t: "• " + p.productName + " (" + p.applicationForm + ") | Zuletzt: " + F.formatEpochDay(p.administeredEpochDay) + " | Nächste: " + F.formatEpochDay(p.nextDueEpochDay) }));
      }
      const petMeds = medications.filter((m) => m.petId === pet.id && m.isActive && !m.isDeleted);
      if (petMeds.length) {
        lines.push({ t: "Aktive Medikamente (" + petMeds.length + "):", s: "sub" });
        petMeds.forEach((m) => lines.push({ t: "• " + m.name + " — " + m.dosage + ", " + m.frequency + (nb(m.notes) ? " (" + m.notes + ")" : "") }));
      }
      const petW = weights.filter((w) => w.petId === pet.id).sort((a, b) => b.measuredEpochDay - a.measuredEpochDay);
      if (petW.length) lines.push({ t: "Letztes Gewicht: " + F.formatGrams(petW[0].weightGrams) + " (BCS " + petW[0].bodyConditionScore + "/9) am " + F.formatEpochDay(petW[0].measuredEpochDay) });
      foodPlans.filter((f) => f.petId === pet.id && f.isActive).forEach((f) => {
        lines.push({ t: "Futter: " + f.foodName + " (" + f.foodType + ") — " + f.dailyGrams + " g/Tag auf " + f.mealsPerDay + " Mahlzeiten (" + f.kcalPer100g + " kcal/100g)" });
      });
      const visits = vetVisits.filter((v) => v.petId === pet.id && !v.isDeleted).sort((a, b) => b.visitEpochDay - a.visitEpochDay).slice(0, 5);
      if (visits.length) {
        lines.push({ t: "Letzte Tierarztbesuche:", s: "sub" });
        visits.forEach((v) => lines.push({ t: "• " + F.formatEpochDay(v.visitEpochDay) + ": " + v.reason + " — " + (nb(v.diagnosis) ? v.diagnosis : "ohne Befundnotiz") + " (" + F.formatEuro(v.costCents) + ")" }));
      }
      lines.push({ t: "" });
    });
    const cost = PetAnalyticsEngine.analyzeCosts(pets, expenses, today);
    lines.push({ t: "Jahreskosten-Übersicht (" + dateFromEpochDay(today).y + ")", s: "section" });
    lines.push({ t: "Gesamtkosten lfd. Jahr: " + F.formatEuro(cost.totalCurrentYearCents) + " · Erstattet: " + F.formatEuro(cost.totalReimbursedCents) + " · Eigenanteil: " + F.formatEuro(cost.netOutOfPocketYearCents) });
    if (vetContacts.length) {
      lines.push({ t: "Hinterlegte Tierärzte & Notdienste:", s: "sub" });
      vetContacts.forEach((v) => lines.push({ t: "• " + v.name + " (" + v.roleType + ") | Tel.: " + (nb(v.phone) ? v.phone : "—") + (nb(v.emergencyPhone) ? " | Notdienst: " + v.emergencyPhone : "") }));
    }
    return lines;
  },

  // Minimaler PDF-1.4-Generator (Helvetica, WinAnsi) – erzeugt das Gesundheits-Dossier als PDF.
  buildDossierPdf(args) {
    const lines = this.buildDossierLines(args);
    const pageW = 595, pageH = 842, margin = 40;
    const pages = [];
    let cur = [];
    let y = pageH - 48;
    const sizeOf = (s) => s === "title" ? 16 : s === "section" ? 13 : s === "sub" ? 11 : s === "muted" ? 9 : 10;
    const push = (line) => {
      const size = sizeOf(line.s);
      const step = size + 4;
      if (y - step < 40) { pages.push(cur); cur = []; y = pageH - 48; }
      const maxChars = Math.floor((pageW - 2 * margin) / (size * 0.52));
      let remaining = line.t;
      if (line.s === "rule") { cur.push({ ...line, y }); y -= 12; return; }
      while (remaining.length > maxChars) {
        let splitAt = remaining.lastIndexOf(" ", maxChars);
        if (splitAt <= 20) splitAt = maxChars;
        cur.push({ t: remaining.substring(0, splitAt), s: line.s, y });
        y -= step;
        if (y - step < 40) { pages.push(cur); cur = []; y = pageH - 48; }
        remaining = remaining.substring(splitAt).trimStart();
      }
      cur.push({ t: remaining, s: line.s, y });
      y -= step;
    };
    lines.forEach(push);
    pages.push(cur);

    const winAnsi = (s) => {
      let out = "";
      for (const ch of s) {
        const c = ch.codePointAt(0);
        let b;
        if (c < 128) b = c;
        else if (c <= 255) b = c;
        else b = ({ 0x2013: 0x96, 0x2014: 0x97, 0x201E: 0x84, 0x201C: 0x93, 0x201D: 0x94, 0x2022: 0x95, 0x20AC: 0x80, 0x2026: 0x85, 0x2018: 0x91, 0x2019: 0x92 })[c] ?? 0x3F;
        if (b === 0x28 || b === 0x29 || b === 0x5C) out += "\\";
        out += String.fromCharCode(b);
      }
      return out;
    };
    const objs = [];
    const add = (body) => { objs.push(body); return objs.length; };
    const fontRegular = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
    const fontBold = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    const pagesId = objs.length + 1 + pages.length * 2;
    const kids = [];
    pages.forEach((page, idx) => {
      let content = "";
      page.forEach((l) => {
        if (l.s === "rule") { content += "0.6 w " + margin + " " + l.y + " m " + (pageW - margin) + " " + l.y + " l S\n"; return; }
        const bold = l.s === "title" || l.s === "section" || l.s === "sub";
        content += "BT /" + (bold ? "F2" : "F1") + " " + sizeOf(l.s) + " Tf " + margin + " " + l.y + " Td (" + winAnsi(l.t) + ") Tj ET\n";
      });
      content += "BT /F1 8 Tf " + margin + " 20 Td (" + winAnsi("TierAkte v1.0 · 100 % Offline · Seite " + (idx + 1)) + ") Tj ET\n";
      const contentId = add("<< /Length " + content.length + " >>\nstream\n" + content + "endstream");
      const pageId = add("<< /Type /Page /Parent " + pagesId + " 0 R /MediaBox [0 0 " + pageW + " " + pageH + "] /Resources << /Font << /F1 " + fontRegular + " 0 R /F2 " + fontBold + " 0 R >> >> /Contents " + contentId + " 0 R >>");
      kids.push(pageId);
    });
    const realPagesId = add("<< /Type /Pages /Kids [" + kids.map((k) => k + " 0 R").join(" ") + "] /Count " + kids.length + " >>");
    const catalogId = add("<< /Type /Catalog /Pages " + realPagesId + " 0 R >>");
    let pdf = "%PDF-1.4\n%\xE2\xE3\xCF\xD3\n";
    const offsets = [];
    objs.forEach((body, i) => {
      offsets.push(pdf.length);
      pdf += (i + 1) + " 0 obj\n" + body + "\nendobj\n";
    });
    const xref = pdf.length;
    pdf += "xref\n0 " + (objs.length + 1) + "\n0000000000 65535 f \n";
    offsets.forEach((o) => { pdf += String(o).padStart(10, "0") + " 00000 n \n"; });
    pdf += "trailer\n<< /Size " + (objs.length + 1) + " /Root " + catalogId + " 0 R >>\nstartxref\n" + xref + "\n%%EOF\n";
    const bytes = new Uint8Array(pdf.length);
    for (let i = 0; i < pdf.length; i++) bytes[i] = pdf.charCodeAt(i) & 0xff;
    return bytes;
  },
};

// ---------- Tagesroutine, Serie und Aktensuche (v2.0, gleich wie Android) ----------
export const CareRoutineEngine = {
  feedingTitle: (plan) => "Gefüttert: " + plan.foodName,
  medicationTitle: (med) => "Medikament gegeben: " + med.name,

  /** 0 = heute nicht planbar (nach Bedarf oder im längeren Abstand noch nicht wieder fällig). */
  dosesToday(med, day) {
    if (!med.isActive || med.isDeleted || med.startEpochDay > day) return 0;
    if (med.endEpochDay >= 1 && med.endEpochDay < day) return 0;
    const f = String(med.frequency || "").toLowerCase();
    const m = f.match(/(\d+)\s*(?:x|×|mal)\s*(?:täglich|tägl|am tag|pro tag|\/\s*tag)/);
    if (m) return Math.min(12, Math.max(1, Number(m[1])));
    if (f.includes("bedarf")) return 0;
    const gap = f.includes("monat") ? 30 : f.includes("woche") || f.includes("wöchentlich") ? 7 : /2 tage|zweiten tag|2\. tag/.test(f) ? 2 : 1;
    const last = med.lastGivenEpochDay || 0;
    return !last || last === day || last + gap <= day ? 1 : 0;
  },

  today({ pets, foodPlans, medications, careLogs }, day) {
    const names = new Map(pets.map((p) => [p.id, p.name]));
    const logs = careLogs.filter((l) => l.logEpochDay === day);
    const count = (petId, title) => logs.filter((l) => l.petId === petId && l.title === title).length;
    const meds = medications.filter((m) => names.has(m.petId)).map((m) => ({ kind: "MEDICATION", entityId: m.id, petName: names.get(m.petId), title: m.name, detail: m.dosage + " · " + m.frequency, done: count(m.petId, this.medicationTitle(m)), target: this.dosesToday(m, day) })).filter((x) => x.target > 0);
    const food = foodPlans.filter((p) => p.isActive && names.has(p.petId)).map((p) => {
      const meals = Math.max(p.mealsPerDay, 1);
      return { kind: "FEEDING", entityId: p.id, petName: names.get(p.petId), title: p.foodName, detail: Math.max(Math.trunc(p.dailyGrams / meals), 1) + " g je Mahlzeit", done: count(p.petId, this.feedingTitle(p)), target: meals };
    });
    return [...meds, ...food].sort((a, b) => (a.done >= a.target) - (b.done >= b.target) || a.petName.localeCompare(b.petName, "de"));
  },

  progress(items) {
    const target = items.reduce((n, i) => n + i.target, 0);
    return target ? items.reduce((n, i) => n + Math.min(i.done, i.target), 0) / target : 0;
  },

  /** Tage in Folge mit mindestens einem Eintrag. Ein noch leerer heutiger Tag bricht die Serie nicht. */
  streak(logs, petIds, day) {
    const days = new Set(logs.filter((l) => petIds.has(l.petId)).map((l) => l.logEpochDay));
    let x = days.has(day) ? day : day - 1, n = 0;
    while (days.has(x)) { n++; x--; }
    return n;
  },

  lastDays(logs, petIds, day, count = 14) {
    return Array.from({ length: count }, (_, i) => { const x = day - (count - 1 - i); return { epochDay: x, count: logs.filter((l) => petIds.has(l.petId) && l.logEpochDay === x).length }; });
  },

  /** Alle Suchwörter müssen im selben Datensatz vorkommen; neueste Treffer zuerst. */
  search(query, st, limit = 30) {
    const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
    if (words.join("").length < 2) return [];
    const names = new Map(st.pets.filter((p) => !p.isDeleted).map((p) => [p.id, p.name])), hits = [];
    const add = (petId, type, title, detail, day, ...more) => {
      const pet = names.get(petId) ?? "Haushalt";
      const hay = [pet, type, title, detail, ...more].join(" ").toLowerCase();
      if (words.every((w) => hay.includes(w))) hits.push({ petName: pet, type, title, detail, epochDay: day });
    };
    const j = (...a) => a.filter(Boolean).join(" · "), live = (l) => l.filter((x) => !x.isDeleted);
    live(st.vaccinations).forEach((x) => add(x.petId, "Impfung", x.vaccineName, j(x.productName, x.vetName, x.batchNumber), x.administeredEpochDay, x.notes));
    live(st.parasites).forEach((x) => add(x.petId, "Prophylaxe", x.productName, x.applicationForm || "", x.administeredEpochDay, x.notes));
    live(st.medications).forEach((x) => add(x.petId, "Medikament", x.name, j(x.dosage, x.frequency), x.startEpochDay, x.activeIngredient, x.notes));
    live(st.vetVisits).forEach((x) => add(x.petId, "Tierarztbesuch", x.reason, j(x.diagnosis, x.vetName), x.visitEpochDay, x.treatment, x.notes));
    live(st.expenses).forEach((x) => add(x.petId, "Ausgabe", x.title, PetHealthScoreEngine.formatEuro(x.amountCents), x.expenseEpochDay, x.notes));
    st.careLogs.forEach((x) => add(x.petId, "Tagebuch", x.title, x.notes || "", x.logEpochDay));
    live(st.documents).forEach((x) => add(x.petId, "Dokument", x.title, x.ocrSummary || "", x.documentEpochDay, x.ocrRawText));
    return hits.sort((a, b) => b.epochDay - a.epochDay).slice(0, limit);
  },
};

/** Offener JSON-Import: lehnt fremde Dateien ab, bevor vorhandene Daten ersetzt werden. */
export function parsePlainBackup(raw) {
  let p; try { p = JSON.parse(raw); } catch { throw new Error("Keine TierAkte-Daten in dieser Datei."); }
  if (p?.appId !== "de.tierakte.app" || !Array.isArray(p.pets) || !p.pets.length) throw new Error("Keine TierAkte-Daten in dieser Datei.");
  for (const k of BACKUP_LISTS) if (!Array.isArray(p[k])) p[k] = [];
  return p;
}
