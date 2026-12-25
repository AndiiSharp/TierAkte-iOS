import test from "node:test";
import assert from "node:assert/strict";
import { CareRoutineEngine as C, parsePlainBackup } from "../src-web/domain.js";
import { contrast, num, readable } from "../src-web/kit.js";

const day = 20000, luna = { id: 1, name: "Luna" }, balu = { id: 2, name: "Balu" };
const med = (frequency, last = 0, end = 0) => ({ id: 5, petId: 1, name: "Metacam", dosage: "0,5 ml", frequency, startEpochDay: day - 10, endEpochDay: end, lastGivenEpochDay: last, isActive: true, isDeleted: false });
const food = { id: 7, petId: 1, foodName: "Lachs", dailyGrams: 200, mealsPerDay: 2, isActive: true };
const log = (d, title = "Gassi", petId = 1) => ({ petId, title, logEpochDay: d, notes: "" });

test("Gaben pro Tag folgen dem Häufigkeitstext", () => {
  const n = (f, last, end) => C.dosesToday(med(f, last, end), day);
  assert.deepEqual([n("1x täglich"), n("3 x täglich"), n("morgens"), n("bei Bedarf"), n("wöchentlich", day - 3), n("wöchentlich", day - 7), n("1x monatlich", day)], [1, 3, 1, 0, 0, 1, 1]);
  assert.equal(n("1x täglich", 0, day - 1), 0); assert.equal(n("1x täglich", 0, day), 1);
});
test("Routine zählt nur heutige Einträge des Tiers", () => {
  const t = C.feedingTitle(food), items = C.today({ pets: [luna, balu], foodPlans: [food], medications: [med("1x täglich")], careLogs: [log(day, t), log(day - 1, t), log(day, t, 2)] }, day);
  assert.equal(items.find((i) => i.kind === "FEEDING").done, 1); assert.equal(items.find((i) => i.kind === "MEDICATION").done, 0); assert.ok(Math.abs(C.progress(items) - 1 / 3) < 1e-6);
});
test("Serie übersteht einen leeren heutigen Tag, aber keine Lücke", () => {
  const s = (l) => C.streak(l, new Set([1]), day);
  assert.deepEqual([s([log(day - 1), log(day - 2), log(day - 4)]), s([log(day)]), s([log(day - 2)]), s([log(day, "x", 2)])], [2, 1, 0, 0]);
  const d = C.lastDays([log(day), log(day), log(day - 13), log(day - 14)], new Set([1]), day); assert.deepEqual([d.length, d.at(-1).count, d[0].count], [14, 2, 1]);
});
test("Suche verlangt alle Wörter und sortiert neueste zuerst", () => {
  const v = (id, petId, d) => ({ id, petId, vaccineName: "Tollwut", administeredEpochDay: d }), st = { pets: [luna, balu], vaccinations: [v(1, 1, day - 400), v(2, 2, day - 5)], parasites: [], medications: [], vetVisits: [], expenses: [], careLogs: [], documents: [] };
  assert.deepEqual(C.search("tollwut", st).map((h) => h.petName), ["Balu", "Luna"]); assert.deepEqual(C.search("LUNA toll", st).map((h) => h.petName), ["Luna"]); assert.equal(C.search("t", st).length, 0);
});
test("JSON-Import lehnt fremde Dateien ab", () => {
  for (const x of ["kein json", "{}", '{"appId":"de.andere.app","pets":[{}]}', '{"appId":"de.tierakte.app","pets":[]}']) assert.throws(() => parsePlainBackup(x), /Keine TierAkte-Daten/);
  assert.deepEqual(parsePlainBackup('{"appId":"de.tierakte.app","pets":[{"id":1}]}').careLogs, []);
});
test("Farben bleiben auf hellem und dunklem Grund lesbar", () => { for (const c of ["#14B8A6", "#E879F9", "#F59E0B", "#4ADE80"]) for (const g of ["#ffffff", "#0E2422"]) assert.ok(contrast(readable(c, g), g) >= 4.6); });
test("Leere Rechnerfelder nutzen die Vorgabe statt 0", () => { assert.deepEqual([num(undefined, 10.5), num("", 80), num("abc", 3), num("4,2", 1), num("0", 5)], [10.5, 80, 3, 4.2, 0]); });
