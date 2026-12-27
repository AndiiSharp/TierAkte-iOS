// Nur fuer den Simulator (ci/sim.sh): Selbsttest und automatischer Rundgang fuer das Vorschauvideo. Nie im Store-Build.
(function () {
  const D = window.DEMO, q = new URLSearchParams({ noonb: '1', lang: D.lang, ...(D.query || {}) }); window.__demo = true;
  history.replaceState(null, '', '?' + q);
  const errs = (D.errs = []); addEventListener('error', (e) => errs.push(String(e.message))); addEventListener('unhandledrejection', (e) => errs.push(String(e.reason?.message || e.reason)));
  const wait = (D.wait = (ms) => new Promise((r) => setTimeout(r, ms)));
  D.until = async (f, ms = 20000) => { const t = Date.now(); while (!f()) { if (Date.now() - t > ms) throw new Error('Zeit abgelaufen: ' + f); await wait(100); } };
  D.report = async (r) => { r.errors = errs; r.ok = r.ok && !errs.length; if (window.Capacitor?.isNativePlatform?.()) await Capacitor.nativePromise('Filesystem', 'writeFile', { path: 'selftest.json', data: JSON.stringify(r), directory: 'DOCUMENTS', encoding: 'utf8' }); window.__report = r; };
  // Farbtafeln markieren Anfang und Ende der Aufnahme, danach wird exakt darauf zugeschnitten
  D.mark = async (on, col) => { let m = document.getElementById('mark'); if (on) { m = document.createElement('div'); m.id = 'mark'; m.style.cssText = `position:fixed;inset:0;z-index:2147483647;background:${col}`; document.body.append(m); } else m?.remove(); };
  const fg = document.createElement('div'); fg.style.cssText = 'position:fixed;left:50%;top:115%;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:rgba(140,140,150,.42);border:2px solid rgba(255,255,255,.85);box-shadow:0 2px 10px rgba(0,0,0,.35);z-index:2147483000;pointer-events:none;transition:left .42s ease,top .42s ease,transform .12s';
  D.tap = async (sel, after = 700) => {
    fg.isConnected || document.body.append(fg); const el = typeof sel === 'string' ? document.querySelector(sel) : sel(); if (!el) { errs.push('nicht gefunden: ' + sel); return; }
    const r = el.getBoundingClientRect(); fg.style.left = r.left + r.width / 2 + 'px'; fg.style.top = r.top + r.height / 2 + 'px'; await wait(460); fg.style.transform = 'scale(.78)'; await wait(110); fg.style.transform = ''; el.click(); await wait(after);
  };
  D.park = () => { fg.style.top = '115%'; };
  D.text = (t, root = document) => [...root.querySelectorAll('button,a,label')].filter((b) => b.getClientRects().length && b.innerText.trim().toLowerCase().includes(t.toLowerCase())).sort((a, b) => a.innerText.length - b.innerText.length)[0];
  D.scroll = async (dy, ms = 900) => { const s = document.querySelector('.scroll'), y0 = s.scrollTop, t0 = performance.now(); await new Promise((res) => { const f = (t) => { const k = Math.min(1, (t - t0) / ms), e = k < 0.5 ? 2 * k * k : 1 - (2 - 2 * k) ** 2 / 2; s.scrollTop = y0 + dy * e; k < 1 ? requestAnimationFrame(f) : res(); }; requestAnimationFrame(f); }); await wait(250); };
  // Alle Bereiche nacheinander in Ruhe zeigen und jeweils bis zum Ende scrollen
  D.tour = async () => {
    const tabs = () => { const a = document.querySelectorAll('[data-tab]'); return a.length ? a : document.querySelectorAll('nav button'); };
    for (let i = 0; i < tabs().length; i++) {
      await D.tap(() => tabs()[i], 1500); D.park();
      for (let k = 0; k < 4; k++) { const s = document.querySelector('.scroll'); if (!s || s.scrollTop + s.clientHeight >= s.scrollHeight - 8) break; await D.scroll(s.clientHeight * 0.75, 1100); await wait(900); }
    }
    await D.tap(() => tabs()[0], 2000); D.park();
  };
  D.go = (self, video, prep) => addEventListener('load', async () => {
    try {
      await D.until(D.ready); await prep?.();
      if (D.mode === 'selftest') { await D.report(await self()); return; }
      if (D.mode === 'review') { await wait(2500); await video(); await D.tour(); D.done = true; return; }
      if (D.mode === 'video') { await D.mark(true, '#ff00ff'); await wait(2500); D.mark(false); await video(); D.park(); await D.mark(true, '#00ff00'); D.done = true; }
    } catch (e) { errs.push(String(e?.stack || e)); await D.report({ ok: false }); }
  });
})();
// TierAkte: Beispieldaten, Selbsttest der nativen Teile und Rundgang.
(function () {
  const D = window.DEMO, wait = D.wait; D.ready = () => window.__ta && document.getElementById('app').children.length;
  D.seed = () => {
    const { D: M } = __ta, t = M.todayEpochDay(); let id = 0; const n = () => ++id;
    localStorage.clear();
    const s = { nextId: 1, settings: { ...__ta.state.settings, onboardingDone: true, darkMode: false, palette: 'WALDPFOTE', selectedPetId: 0, remindersEnabled: false, reducedMotion: false, ownerName: 'Mia Beispiel', ownerPhone: '030 0000000', ownerAddress: '' } };
    for (const k of M.BACKUP_LISTS) s[k] = [];
    const pet = (o) => { const p = { id: n(), sex: 'FEMALE', neutered: true, sizeClass: 'MEDIUM', microchipNumber: '', registryId: '', euPassportNumber: '', coatColor: '', allergies: '', chronicConditions: '', insuranceProvider: '', insurancePolicyNumber: '', primaryVetId: 0, photoPath: '', notes: '', createdAtEpochMs: Date.now(), isDeleted: false, ...o }; s.pets.push(p); return p.id; };
    const luna = pet({ name: 'Luna', species: 'CAT', breed: 'Europäisch Kurzhaar', birthDateEpochDay: t - 1490, targetWeightGrams: 4200, microchipNumber: '276098104512345', registryId: 'Registriert', euPassportNumber: 'DE 000000', allergies: 'Huhn' });
    const balu = pet({ name: 'Balu', species: 'DOG', sex: 'MALE', breed: 'Labrador Retriever', sizeClass: 'LARGE', birthDateEpochDay: t - 2100, targetWeightGrams: 30000, microchipNumber: '276098106001122', registryId: 'Registriert', euPassportNumber: 'DE 000001' });
    [4650, 4600, 4520, 4470, 4390, 4310, 4260].forEach((g, i) => s.weights.push({ id: n(), petId: luna, weightGrams: g, bodyConditionScore: i < 3 ? 6 : 5, measuredEpochDay: t - (6 - i) * 21, notes: '' }));
    [31800, 31400, 31100, 30700, 30400].forEach((g, i) => s.weights.push({ id: n(), petId: balu, weightGrams: g, bodyConditionScore: 5, measuredEpochDay: t - (4 - i) * 28, notes: '' }));
    const food = (petId, foodName, foodType, dailyGrams, kcalPer100g, days) => s.foodPlans.push({ id: n(), petId, foodName, brand: '', foodType, kcalPer100g, dailyGrams, mealsPerDay: 2, stockGrams: dailyGrams * days, intolerances: '', isActive: true, lastFedEpochDay: t - 1, notes: '' });
    food(luna, 'Lachs-Paté', 'Nassfutter', 240, 95, 12); food(balu, 'Lamm & Reis', 'Trockenfutter', 340, 360, 21);
    const vax = (petId, vaccineName, ago, next, m) => s.vaccinations.push({ id: n(), petId, vaccineName, isCore: true, productName: '', batchNumber: '', administeredEpochDay: t - ago, nextDueEpochDay: t + next, intervalMonths: m, vetName: 'Praxis am Park', notes: '', isDeleted: false });
    vax(luna, 'Katzenseuche & Schnupfen', 210, 155, 12); vax(luna, 'Tollwut', 400, 695, 36); vax(balu, 'Staupe, Hepatitis, Parvo', 300, 795, 36); vax(balu, 'Leptospirose', 360, 5, 12); vax(balu, 'Tollwut', 300, 795, 36);
    s.parasites.push({ id: n(), petId: balu, parasiteType: 'TICKS', productName: 'Zeckenschutz', applicationForm: 'Kautablette', administeredEpochDay: t - 20, nextDueEpochDay: t + 10, intervalDays: 30, notes: '', isDeleted: false });
    const m = n(); s.medications.push({ id: m, petId: balu, name: 'Gelenktabletten', activeIngredient: '', dosage: '1 Tablette', frequency: '1x täglich', startEpochDay: t - 40, endEpochDay: 0, isActive: true, lastGivenEpochDay: t - 1, totalDosesGiven: 40, notes: '', isDeleted: false });
    const log = (petId, category, title, d, notes = '') => s.careLogs.push({ id: n(), petId, category, title, severity: 0, logEpochDay: t - d, notes, photoPath: '' });
    for (let d = 1; d <= 13; d++) { log(balu, 'ACTIVITY', 'Gassi', d); if (d % 3) log(luna, 'FEEDING', 'Gefüttert: Lachs-Paté', d); if (d % 4 === 0) log(luna, 'GROOMING', 'Fellpflege', d); if (d % 2) log(balu, 'MEDICATION', 'Medikament gegeben: Gelenktabletten', d); }
    log(balu, 'ACTIVITY', 'Gassi', 0); log(luna, 'FEEDING', 'Gefüttert: Lachs-Paté', 0, '120 g');
    s.vetContacts.push({ id: n(), name: 'Praxis am Park', roleType: 'Tierarztpraxis', phone: '030 0000000', emergencyPhone: '', address: '', openingHours: '', notes: '', isPrimary: true });
    s.vetVisits.push({ id: n(), petId: luna, visitEpochDay: t - 210, reason: 'Jahrescheck', diagnosis: 'Alles in Ordnung', treatment: 'Impfung aufgefrischt', vetName: 'Praxis am Park', followUpEpochDay: 0, costCents: 9840, gotRate: 'SIMPLE_1X', notes: '', isDeleted: false });
    const exp = (petId, category, title, amountCents, d) => s.expenses.push({ id: n(), petId, category, title, amountCents, expenseEpochDay: t - d, gotRate: 'NONE', reimbursedCents: 0, receiptPhotoPath: '', notes: '', isDeleted: false });
    exp(balu, 'FOOD', 'Futter 12 kg', 6490, 4); exp(luna, 'FOOD', 'Nassfutter', 3180, 9); exp(luna, 'VET_CHECKUP', 'Jahrescheck', 9840, 40); exp(balu, 'MEDICATION', 'Zeckenschutz', 2950, 20); exp(balu, 'INSURANCE', 'Versicherung', 3890, 24); exp(balu, 'GROOMING', 'Neue Leine', 2400, 60);
    s.documents.push({ id: n(), petId: luna, category: 'VACCINATION_PASS', title: 'Impfpass Luna', filePath: '', ocrRawText: 'Tollwut Katzenseuche', ocrSummary: 'Tollwut · Praxis am Park', documentEpochDay: t - 210, isDeleted: false });
    M.defaultChecklists?.forEach?.((c) => s.checklists.push({ id: n(), groupKey: c.groupKey, title: c.title, isChecked: false, notes: '' }));
    s.nextId = id + 1; __ta.state = s; __ta.go(0);
  };
  const LINES = ['Tierarztpraxis am Park', 'Impfung Tollwut', 'Datum 12.05.2026', 'Gesamt 98,40 EUR'];
  const draw = () => { const c = document.createElement('canvas'); c.width = 900; c.height = 600; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, 900, 600); x.fillStyle = '#111'; x.font = '52px Helvetica, sans-serif'; LINES.forEach((l, i) => x.fillText(l, 60, 120 + i * 104)); return c.toDataURL('image/jpeg', 0.92).split(',')[1]; };
  D.go(async () => {
    const r = {}, { D: M } = __ta, P = Capacitor.Plugins.TierAkteNative || Capacitor.registerPlugin('TierAkteNative');
    r.features = await P.features(); const o = await P.recognize({ data: draw() }); r.text = o.text; r.ocr = /tollwut/i.test(o.text) && /98,40/.test(o.text);
    r.privacy = await P.setPrivacy({ on: true }).then(() => P.setPrivacy({ on: false })).then(() => true, (e) => String(e));
    D.seed(); const n = __ta.state.careLogs.length; document.querySelector('[data-routine]').click(); await wait(400); r.done = __ta.state.careLogs.length === n + 1; document.querySelector('[data-undo]').click(); await wait(400); r.undo = __ta.state.careLogs.length === n;
    const pay = { appId: 'de.tierakte.app', formatVersion: 1 }; for (const k of M.BACKUP_LISTS) pay[k] = __ta.state[k];
    const back = await M.PetBackupManager.decryptBackup(await M.PetBackupManager.encryptBackup(pay, 'geheim1'), 'geheim1'); r.backup = back.pets.length === 2 && back.careLogs.length === n && M.parsePlainBackup(JSON.stringify(pay)).pets.length === 2;
    r.tabs = []; for (let t = 5; t >= 0; t--) { __ta.go(t); await wait(250); r.tabs.push(document.getElementById('content').innerText.length > 100); }
    r.ok = r.ocr && r.privacy === true && r.done && r.undo && r.backup && r.tabs.every(Boolean); return r;
  }, async () => {
    const tab = (i) => () => document.querySelectorAll('[data-tab]')[i];
    await wait(1000); await D.tap('[data-routine]', 1300); await D.tap('[data-routine]', 1100); D.park(); await D.scroll(520, 1200); await wait(500); await D.scroll(-520, 500);
    await D.tap(tab(1), 1000); await D.tap(() => D.text('Impfpass'), 1200); await D.tap(tab(2), 1100); D.park(); await D.scroll(260, 900); await wait(500);
    await D.tap(tab(3), 1100); D.park(); await D.scroll(320, 900); await D.tap(tab(4), 1300); await D.tap(() => D.text('Erste Hilfe'), 1200); await D.tap(tab(0), 1500);
  }, async () => { if (D.mode !== 'selftest') D.seed(); });
})();
