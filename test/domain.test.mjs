// Portierung aller 30 Unit-Tests aus TierAkteCoreTest.kt (Android v1.0).
import test from "node:test";
import assert from "node:assert/strict";
import {
  PetHealthScoreEngine,
  PetCalculators,
  PetNutritionAndAllergyEngine,
  PetSymptomTriageEngine,
  PetInsuranceAndPreventionEngine,
  PetAnalyticsEngine,
  PetOcrParser,
  PetBcsAndVitalGuide,
  PetBackupManager,
  PetTravelAndBoardingEngine,
  PetBehaviorAndTrainingLibrary,
  PetDentalAndGroomingLibrary,
  PetTemplatesAndVaccines,
  PetToxicAndEmergencyLibrary,
  PetSeniorAndLabLibrary,
  ymd,
} from "../src-web/domain.js";

const today = ymd(2026, 12, 24);

function sampleCat(id = 1) {
  return {
    id, name: "Luna", species: "CAT", breed: "Europäisch Kurzhaar", sex: "UNKNOWN", neutered: true,
    birthDateEpochDay: ymd(2022, 5, 10), sizeClass: "MEDIUM", targetWeightGrams: 4200,
    microchipNumber: "276098104512345", registryId: "TASSO-998877", euPassportNumber: "", coatColor: "",
    allergies: "Huhn", chronicConditions: "", insuranceProvider: "", insurancePolicyNumber: "", primaryVetId: 0,
    photoPath: "", notes: "", createdAtEpochMs: 0, isDeleted: false,
  };
}
const vax = (p) => ({ id: 0, petId: 1, vaccineName: "", isCore: true, productName: "", batchNumber: "", administeredEpochDay: 0, nextDueEpochDay: 0, intervalMonths: 12, vetName: "", notes: "", isDeleted: false, ...p });
const par = (p) => ({ id: 0, petId: 1, parasiteType: "TICKS", productName: "", applicationForm: "Spot-on", administeredEpochDay: 0, nextDueEpochDay: 0, intervalDays: 30, notes: "", isDeleted: false, ...p });
const med = (p) => ({ id: 0, petId: 1, name: "", activeIngredient: "", dosage: "", frequency: "1x täglich", startEpochDay: 0, endEpochDay: 0, isActive: true, lastGivenEpochDay: 0, totalDosesGiven: 0, notes: "", isDeleted: false, ...p });
const wt = (p) => ({ id: 0, petId: 1, weightGrams: 0, bodyConditionScore: 5, measuredEpochDay: 0, notes: "", ...p });
const food = (p) => ({ id: 0, petId: 1, foodName: "", brand: "", foodType: "Nassfutter", kcalPer100g: 95, dailyGrams: 240, mealsPerDay: 2, stockGrams: 2400, intolerances: "", isActive: true, lastFedEpochDay: 0, notes: "", ...p });

test("testIsoMicrochipValidationAndFormatting", () => {
  assert.equal(PetHealthScoreEngine.isValidIsoMicrochip("276098104512345"), true);
  assert.equal(PetHealthScoreEngine.isValidIsoMicrochip("276 098 104 512 345"), true);
  assert.equal(PetHealthScoreEngine.isValidIsoMicrochip("2760981045"), false);
  assert.equal(PetHealthScoreEngine.formatMicrochip("276098104512345"), "276 098 104 512 345");
});

test("testFormatGramsAndEuro", () => {
  assert.equal(PetHealthScoreEngine.formatGrams(850), "850 g");
  assert.equal(PetHealthScoreEngine.formatGrams(4200), "4,20 kg");
  assert.ok(PetHealthScoreEngine.formatEuro(12450).includes("124,50"));
});

test("testHealthScoreEmptyPetsIsZero", () => {
  const score = PetHealthScoreEngine.calculateScore({ pets: [], vaccinations: [], parasites: [], medications: [], weights: [], foodPlans: [], vetVisits: [], todayEpochDay: today });
  assert.equal(score.totalScore, 0);
});

test("testHealthScoreHighWhenAllUpToDate", () => {
  const cat = sampleCat();
  const score = PetHealthScoreEngine.calculateScore({
    pets: [cat],
    vaccinations: [vax({ id: 1, vaccineName: "RCP", administeredEpochDay: today - 60, nextDueEpochDay: today + 300 })],
    parasites: [par({ id: 1, productName: "Spot-on", administeredEpochDay: today - 5, nextDueEpochDay: today + 25 })],
    medications: [],
    weights: [wt({ id: 1, weightGrams: 4250, bodyConditionScore: 5, measuredEpochDay: today - 3 })],
    foodPlans: [food({ id: 1, foodName: "Nassfutter", dailyGrams: 240, stockGrams: 2400 })],
    vetVisits: [],
    todayEpochDay: today,
  });
  assert.ok(score.totalScore >= 85, "Expected score >= 85, got " + score.totalScore);
  assert.equal(score.overdueCount, 0);
});

test("testHealthScoreDropsWithOverdueVaccinationAndParasite", () => {
  const cat = sampleCat();
  const score = PetHealthScoreEngine.calculateScore({
    pets: [cat],
    vaccinations: [vax({ id: 1, vaccineName: "RCP", administeredEpochDay: today - 400, nextDueEpochDay: today - 20 })],
    parasites: [par({ id: 1, productName: "Spot-on", administeredEpochDay: today - 40, nextDueEpochDay: today - 10 })],
    medications: [med({ id: 1, name: "Thyronorm", dosage: "2,5 mg", startEpochDay: today - 5, lastGivenEpochDay: today - 1 })],
    weights: [], foodPlans: [], vetVisits: [], todayEpochDay: today,
  });
  assert.equal(score.overdueCount, 2);
  assert.equal(score.activeMedsDueToday, 1);
  assert.ok(score.totalScore < 75);
});

test("testBuildAlertsOrdersOverdueFirst", () => {
  const cat = sampleCat();
  const alerts = PetHealthScoreEngine.buildAlerts({
    pets: [cat],
    vaccinations: [vax({ id: 1, vaccineName: "Tollwut", administeredEpochDay: today - 400, nextDueEpochDay: today - 5 })],
    parasites: [par({ id: 2, productName: "Wurmkur", administeredEpochDay: today - 85, nextDueEpochDay: today + 5 })],
    medications: [med({ id: 3, name: "Augentropfen", dosage: "1 Tropfen", startEpochDay: today - 2, lastGivenEpochDay: today - 1 })],
    foodPlans: [food({ id: 4, foodName: "Schonkost", dailyGrams: 200, stockGrams: 400 })],
    vetVisits: [], todayEpochDay: today,
  });
  assert.equal(alerts.length, 4);
  assert.equal(alerts[0].urgency, "OVERDUE");
  assert.equal(alerts[0].actionType, "VACCINATION");
});

test("testFeedingCalculatorCatAndDog", () => {
  const catRes = PetCalculators.calculateFeeding(4.0, "CAT", "NEUTERED_ACTIVE", 95, 2, 2400);
  assert.ok(catRes.rerKcal >= 190 && catRes.rerKcal <= 205);
  assert.ok(catRes.merKcal >= 245 && catRes.merKcal <= 265);
  assert.ok(catRes.dailyGrams >= 240 && catRes.dailyGrams <= 290);
  assert.ok(catRes.stockDaysRemaining >= 8);
  const dogRes = PetCalculators.calculateFeeding(20.0, "DOG", "VERY_ACTIVE", 370, 2, 0);
  assert.ok(dogRes.merKcal > catRes.merKcal * 4);
  assert.equal(dogRes.stockDaysRemaining, 0);
});

test("testHumanYearsCalculatorAcrossSpecies", () => {
  assert.equal(PetCalculators.calculateHumanYears(2.0, "CAT"), 24);
  assert.equal(PetCalculators.calculateHumanYears(7.0, "CAT"), 44);
  assert.ok(PetCalculators.calculateHumanYears(8.0, "DOG", "GIANT") > PetCalculators.calculateHumanYears(8.0, "DOG", "SMALL"));
  assert.ok(PetCalculators.calculateHumanYears(3.0, "RABBIT") > 30);
});

test("testChocolateTheobromineRiskLevels", () => {
  const low = PetCalculators.calculateChocolateRisk(25.0, 10.0, "WHITE");
  assert.equal(low.riskLevel, "LOW");
  const moderate = PetCalculators.calculateChocolateRisk(10.0, 40.0, "DARK_60");
  assert.equal(moderate.riskLevel, "MODERATE");
  const critical = PetCalculators.calculateChocolateRisk(5.0, 50.0, "DARK_85");
  assert.equal(critical.riskLevel, "CRITICAL");
  assert.ok(critical.mgPerKg > 100.0);
});

test("testGotCostSimulationRegularAndEmergency", () => {
  const reg = PetCalculators.simulateGotCost(3000, 1.0, false);
  assert.equal(reg.emergencyFeeNetCents, 0);
  assert.equal(reg.totalGrossCents, 3570);
  const emer = PetCalculators.simulateGotCost(3000, 1.0, true);
  assert.ok(Math.abs(emer.appliedFactor - 2.0) <= 0.01);
  assert.equal(emer.emergencyFeeNetCents, 5000);
  assert.equal(emer.totalGrossCents, 13090);
});

test("testFoodTransitionPlanSumsToDailyGrams", () => {
  const plan = PetCalculators.buildFoodTransitionPlan(240, 8);
  assert.equal(plan.length, 8);
  plan.forEach((day) => {
    assert.equal(day.oldFoodGrams + day.newFoodGrams, 240);
    assert.equal(day.oldFoodPct + day.newFoodPct, 100);
  });
  assert.equal(plan[plan.length - 1].newFoodPct, 100);
});

test("testPrescribedDosageHelper", () => {
  const d = PetCalculators.calculatePrescribedDosage(10.0, 5.0, 25.0, "Tablette(n)");
  assert.ok(Math.abs(d.totalMgPerDose - 50.0) <= 0.01);
  assert.ok(Math.abs(d.tabletsOrMl - 2.0) <= 0.01);
});

test("testDryMatterAndNfeAnalysis", () => {
  const wet = PetNutritionAndAllergyEngine.analyzeDryMatter(10.5, 6.0, 0.5, 2.0, 80.0);
  assert.ok(Math.abs(wet.dryMatterPercent - 20.0) <= 0.1);
  assert.ok(Math.abs(wet.proteinDryMatterPct - 52.5) <= 0.1);
  assert.ok(Math.abs(wet.nfeOriginalPct - 1.0) <= 0.1);
  assert.ok(Math.abs(wet.nfeDryMatterPct - 5.0) <= 0.1);
});

test("testBarfRationDogAndCat", () => {
  const dog = PetNutritionAndAllergyEngine.calculateBarfRation(20.0, 2.5, false);
  assert.equal(dog.totalDailyGrams, 500);
  assert.equal(dog.weeklyTotalGrams, 3500);
  assert.equal(dog.muscleMeatGrams + dog.tripeOrHeartGrams + dog.organsGrams + dog.boneOrCalciumGrams + dog.vegFruitGrams, 500);
  const cat = PetNutritionAndAllergyEngine.calculateBarfRation(4.0, 3.0, true);
  assert.equal(cat.totalDailyGrams, 120);
  assert.ok(cat.vegFruitGrams <= 10);
});

test("testSymptomTriageRedFlagAndRabbitEscalation", () => {
  const immediate = PetSymptomTriageEngine.evaluate("CAT", new Set(["sym_no_urine"]), 4, true, false);
  assert.equal(immediate.urgency, "IMMEDIATE_CLINIC");
  assert.ok(immediate.matchedRedFlags.length > 0);
  const rabbitEmergency = PetSymptomTriageEngine.evaluate("RABBIT", new Set(["sym_no_eat_small"]), 14, false, false);
  assert.equal(rabbitEmergency.urgency, "IMMEDIATE_CLINIC");
  const mild = PetSymptomTriageEngine.evaluate("DOG", new Set(["sym_vomit_once"]), 2, true, false);
  assert.equal(mild.urgency, "MONITOR");
});

test("testSymptomAnamnesisReportContainsPetAndSymptoms", () => {
  const assessment = PetSymptomTriageEngine.evaluate("DOG", new Set(["sym_cough"]), 24, true, false);
  const report = PetSymptomTriageEngine.buildVetAnamnesisReport("Bello", "DOG", assessment, new Set(["sym_cough"]), "Nachts schlimmer");
  assert.ok(report.includes("Bello"));
  assert.ok(report.includes("Nachts schlimmer"));
  assert.ok(report.includes("Husten"));
});

test("testInsuranceComparisonCalculator", () => {
  const res = PetInsuranceAndPreventionEngine.compareInsuranceVsReserve({
    monthlyPremiumCents: 3000, annualDeductibleCents: 15000, reimbursementPct: 80, monthlySelfSaveCents: 5000, years: 5,
  });
  assert.equal(res.totalPremiumCents, 180000);
  assert.equal(res.selfSaveTotalCents, 300000);
  assert.ok(res.breakEvenSingleOpCents > res.totalPremiumCents);
});

test("testWeightTrendAndWarningDetection", () => {
  const cat = sampleCat();
  const trend = PetAnalyticsEngine.analyzeWeight(cat, [
    wt({ id: 1, weightGrams: 4500, bodyConditionScore: 5, measuredEpochDay: today - 20 }),
    wt({ id: 2, weightGrams: 4050, bodyConditionScore: 4, measuredEpochDay: today }),
  ]);
  assert.notEqual(trend, null);
  assert.equal(trend.deltaGrams, -450);
  assert.ok(Math.abs(trend.deltaPercent - -10.0) <= 0.1);
  assert.notEqual(trend.warningText, null);
});

test("testCostAnalyticsSummary", () => {
  const cat = sampleCat();
  const summary = PetAnalyticsEngine.analyzeCosts([cat], [
    { id: 1, petId: 1, category: "VET_CHECKUP", title: "Impfung", amountCents: 8500, reimbursedCents: 6000, expenseEpochDay: today, isDeleted: false },
    { id: 2, petId: 1, category: "FOOD", title: "Nassfutter", amountCents: 4500, reimbursedCents: 0, expenseEpochDay: today, isDeleted: false },
  ], today);
  assert.equal(summary.totalCurrentYearCents, 13000);
  assert.equal(summary.totalReimbursedCents, 6000);
  assert.equal(summary.netOutOfPocketYearCents, 7000);
  assert.equal(summary.byCategory.length, 2);
});

test("testEmergencyCardAndSitterHandoverGeneration", () => {
  const cat = sampleCat();
  const vet = { id: 1, name: "Kleintierpraxis Dorsten", phone: "02362-12345", isPrimary: true };
  const m = med({ id: 1, name: "Semintra", dosage: "4 mg", frequency: "1x täglich", startEpochDay: today });
  const f = food({ id: 1, foodName: "Monoprotein Pferd", dailyGrams: 240, mealsPerDay: 2 });
  const card = PetAnalyticsEngine.buildEmergencyCardText(cat, "Max Muster", "0170-111222", "Hauptstr. 1", vet, [m]);
  assert.ok(card.includes("276 098 104 512 345"));
  assert.ok(card.includes("TASSO-998877"));
  assert.ok(card.includes("Kleintierpraxis Dorsten"));
  const sitter = PetAnalyticsEngine.buildSitterHandoverText(cat, [f], [m], vet, "Max Muster", "0170-111222");
  assert.ok(sitter.includes("Monoprotein Pferd"));
  assert.ok(sitter.includes("Semintra"));
});

test("testOcrParserVetInvoiceWithGotEmergency", () => {
  const raw = [
    "            Tierklinik am Park GmbH",
    "            Rechnung Nr. 2026-4412",
    "            Datum: 18.12.2026",
    "            Notdienstgebühr GOT 2-fach",
    "            Untersuchung & Röntgen",
    "            Gesamtbetrag brutto: 189,45 EUR",
    "        ",
  ].join("\n").trim();
  const parsed = PetOcrParser.parse(raw);
  assert.equal(parsed.detectedCategory, "VET_INVOICE");
  assert.equal(parsed.extractedAmountCents, 18945);
  assert.equal(parsed.extractedGotRate, "EMERGENCY");
  assert.equal(parsed.extractedClinicName, "Tierklinik am Park GmbH");
  assert.equal(parsed.extractedDateEpochDay, ymd(2026, 12, 18));
});

test("testOcrParserVaccinationPassWithBatchAndNextDue", () => {
  const raw = [
    "            EU-Heimtierausweis / Impfpass",
    "            Impfstoff: Purevax RCP",
    "            Ch.-B.: L49281A",
    "            Geimpft am: 10.06.2026",
    "            Nächste Impfung fällig: 10.06.2027",
    "        ",
  ].join("\n").trim();
  const parsed = PetOcrParser.parse(raw);
  assert.equal(parsed.detectedCategory, "EU_PASSPORT");
  assert.equal(parsed.extractedVaccineName, "RCP / Katzenschutz (Purevax)");
  assert.equal(parsed.extractedBatchNumber, "L49281A");
  assert.equal(parsed.extractedDateEpochDay, ymd(2026, 6, 10));
  assert.equal(parsed.extractedNextDueEpochDay, ymd(2027, 6, 10));
});

test("testOcrParserMicrochipAndTasso", () => {
  const raw = [
    "            TASSO e.V. Registrierungsbestätigung",
    "            Transponder-Nr.: 276 098 104 512 345",
    "            Katze Luna",
    "        ",
  ].join("\n").trim();
  const parsed = PetOcrParser.parse(raw);
  assert.equal(parsed.detectedCategory, "CHIP_CERT");
  assert.equal(parsed.extractedMicrochip, "276098104512345");
});

test("testOcrParserFoodLabel", () => {
  const raw = [
    "            Alleinfuttermittel für ausgewachsene Katzen",
    "            Rohprotein 10,8 % · Energie 98 kcal/100g",
    "            Nettogewicht 400 g",
    "        ",
  ].join("\n").trim();
  const parsed = PetOcrParser.parse(raw);
  assert.equal(parsed.detectedCategory, "FOOD_LABEL");
  assert.equal(parsed.extractedKcalPer100g, 98);
  assert.equal(parsed.extractedPackageGrams, 400);
  assert.ok(Math.abs((parsed.extractedProteinPct ?? 0.0) - 10.8) <= 0.01);
});

test("testBcsAndVitalGuideClampsAndReturnsAllNineLevels", () => {
  assert.equal(PetBcsAndVitalGuide.bcsLevels.length, 9);
  assert.equal(PetBcsAndVitalGuide.vitalCheckSteps.length, 4);
  assert.equal(PetBcsAndVitalGuide.detailFor(0).score, 1);
  assert.equal(PetBcsAndVitalGuide.detailFor(99).score, 9);
  assert.equal(PetBcsAndVitalGuide.detailFor(5).label, "Idealgewicht");
});

test("testAes256BackupRoundTripAndWrongPasswordFails", async () => {
  const payload = {
    formatVersion: 1, appId: "de.tierakte.app", exportedAtEpochMs: Date.now(),
    pets: [sampleCat()],
    expenses: [{ id: 1, petId: 1, title: "Impfung", amountCents: 7500, expenseEpochDay: today }],
  };
  const encrypted = await PetBackupManager.encryptBackup(payload, "SehrSicher123!");
  assert.ok(encrypted.length > 60);
  const restored = await PetBackupManager.decryptBackup(encrypted, "SehrSicher123!");
  assert.equal(restored.pets.length, 1);
  assert.equal(restored.pets[0].name, "Luna");
  assert.equal(restored.expenses[0].amountCents, 7500);
  let failed = false;
  try { await PetBackupManager.decryptBackup(encrypted, "FalschesPasswort"); } catch { failed = true; }
  assert.ok(failed, "Decryption with wrong password must fail");
});

test("testLibrariesHaveExpectedMinimumDepth", () => {
  assert.ok(PetTemplatesAndVaccines.breedTemplates.length >= 24);
  assert.ok(PetTemplatesAndVaccines.vaccineTemplates.length >= 14);
  assert.ok(PetToxicAndEmergencyLibrary.toxicItems.length >= 45);
  assert.ok(PetToxicAndEmergencyLibrary.emergencyGuides.length >= 18);
  assert.ok(PetSeniorAndLabLibrary.labValues.length >= 22);
  assert.equal(PetInsuranceAndPreventionEngine.seasonalCalendar.length, 12);
});

test("testMilestonesUnlockCorrectly", () => {
  const cat = sampleCat();
  const ms = PetAnalyticsEngine.evaluateMilestones({
    pets: [cat],
    vaccinations: [vax({ id: 1, vaccineName: "RCP" })],
    weights: [
      wt({ id: 1, weightGrams: 4100, measuredEpochDay: today - 20 }),
      wt({ id: 2, weightGrams: 4150, measuredEpochDay: today - 10 }),
      wt({ id: 3, weightGrams: 4200, measuredEpochDay: today }),
    ],
    documents: [{ id: 1, petId: 1, title: "Impfpass", filePath: "/tmp/a.jpg", documentEpochDay: today }],
    foodPlans: [food({ id: 1, foodName: "Nassfutter" })],
    vetContacts: [{ id: 1, name: "Dr. Vet" }],
    checklists: Array.from({ length: 6 }, (_, it) => ({ id: it, groupKey: "HAUSAPOTHEKE", title: "Item " + it, isChecked: true })),
  });
  assert.equal(ms.length, 8);
  assert.ok(ms.every((m) => m.unlocked));
});

test("testTravelPackListCalculatesFoodBufferAndAbroadDocs", () => {
  const list = PetTravelAndBoardingEngine.generateTravelPackList("DOG", 7, 300, true, true);
  assert.ok(list.some((i) => i.quantityHint.includes("2,70 kg")));
  assert.ok(list.some((i) => i.title.includes("Tollwut")));
  assert.ok(list.some((i) => i.title.includes("Medikamente")));
  assert.equal(PetTravelAndBoardingEngine.countryOrientations.length, 12);
});

test("testBehaviorAndDentalLibrariesComplete", () => {
  assert.equal(PetBehaviorAndTrainingLibrary.settlingRule333.length, 3);
  assert.ok(PetBehaviorAndTrainingLibrary.behaviorGuides.length >= 14);
  assert.equal(PetBehaviorAndTrainingLibrary.roomHazardAudits.length, 5);
  assert.equal(PetDentalAndGroomingLibrary.dentalStages.length, 4);
  assert.ok(PetDentalAndGroomingLibrary.groomingProfiles.length >= 6);
});
