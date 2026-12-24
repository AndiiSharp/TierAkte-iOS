// Statische TierAkte-Bibliotheken, 1:1 aus der Android-Quelle v1.0 uebernommen.

export const bcsLevels = [
  {
    "score": 1,
    "label": "Stark untergewichtig",
    "ribsAndWaist": "Rippen, Wirbelsäule & Beckenknochen deutlich sichtbar, kein fühlbares Fett, Muskelverlust.",
    "actionHint": "Umgehend tierärztlich abklären (Grunderkrankung/Parasiten)."
  },
  {
    "score": 2,
    "label": "Sehr dünn",
    "ribsAndWaist": "Rippen leicht sichtbar, minimale Fettschicht, extrem schmale Taille.",
    "actionHint": "Tierärztliche Untersuchung & kontrollierter Aufbauplan."
  },
  {
    "score": 3,
    "label": "Dünn / leicht untergewichtig",
    "ribsAndWaist": "Rippen sehr leicht tastbar, kaum Fettauflage, deutliche Taille.",
    "actionHint": "Futtermenge nach RER/MER-Rechner & Tierarzt prüfen."
  },
  {
    "score": 4,
    "label": "Schlank (unteres Ideal)",
    "ribsAndWaist": "Rippen leicht unter dünner Fettschicht tastbar, sichtbare Taille.",
    "actionHint": "Idealbereich — Gewicht stabil halten."
  },
  {
    "score": 5,
    "label": "Idealgewicht",
    "ribsAndWaist": "Rippen ohne Druck gut tastbar, von oben klare Taille, Bauchlinie leicht ansteigend.",
    "actionHint": "Perfektes Ideal — regelmäßig 1x/Monat wiegen."
  },
  {
    "score": 6,
    "label": "Leichtes Übergewicht",
    "ribsAndWaist": "Rippen mit leichtem Druck tastbar, Taille nur noch schwach erkennbar.",
    "actionHint": "Leckerlis abwiegen, Aktivität sanft steigern."
  },
  {
    "score": 7,
    "label": "Übergewicht",
    "ribsAndWaist": "Rippen schwer tastbar unter deutlicher Fettschicht, kaum Taille, Fettpolster am Rückenansatz.",
    "actionHint": "Futterration mit Tierarzt anpassen — Gelenke & Organe schützen!"
  },
  {
    "score": 8,
    "label": "Adipositas (starkes Übergewicht)",
    "ribsAndWaist": "Rippen kaum tastbar, keine Taille, deutlicher Hängebauch.",
    "actionHint": "Medizinisch begleiteter Abnehmplan (bei Katzen niemals hungern lassen!)."
  },
  {
    "score": 9,
    "label": "Extreme Adipositas",
    "ribsAndWaist": "Massive Fettpolster an Brust, Wirbelsäule, Bauch & Hals.",
    "actionHint": "Dringend tierärztliche Ernährungsberatung & Checkup (Diabetes-/Herzrisiko)."
  }
];

export const vitalCheckSteps = [
  {
    "title": "Schleimhäute & Kapillarfüllzeit (KFZ)",
    "howTo": "Lefze vorsichtig anheben, Farbe prüfen, kurz mit Finger aufs Zahnfleisch drücken und loslassen.",
    "normalHint": "Zartrosa und feucht; Farbe kehrt nach Druck binnen < 2 Sekunden zurück.",
    "warningHint": "Blass/weiß (Schock/Blutung), blau (Atemnot), gelb (Leber) oder KFZ > 2 Sek. → SOFORT Notdienst!"
  },
  {
    "title": "Ruheatemfrequenz zählen (wichtig bei Herz-/Lungentieren)",
    "howTo": "Im tiefen Schlaf 30 Sekunden lang das Heben des Brustkorbs zählen und mal 2 nehmen.",
    "normalHint": "Hund & Katze in Ruhe meist < 30 Atemzüge/Minute.",
    "warningHint": "Dauerhaft > 35–40/Min. im Schlaf oder Maulatmung bei Katze → zeitnah/sofort Tierarzt!"
  },
  {
    "title": "Hautfaltentest (Flüssigkeitshaushalt)",
    "howTo": "Hautfalte im Nacken oder über dem Schulterblatt sanft anheben und loslassen.",
    "normalHint": "Falte glättet sich sofort innerhalb 1–2 Sekunden.",
    "warningHint": "Bleibt die Falte stehen → Verdacht auf Austrocknung (Dehydration), tierärztlich abklären."
  },
  {
    "title": "Körpertemperatur messen (rektal)",
    "howTo": "Digitales Fieberthermometer mit etwas Gleitgel/Vaseline vorsichtig ~1–2 cm einführen.",
    "normalHint": "Hund 38,0–39,0 °C · Katze 38,0–39,2 °C · Kaninchen 38,5–40,0 °C.",
    "warningHint": "Über 39,5 °C (Fieber), > 40,5 °C (Notfall!) oder unter 37,5 °C (Untertemperatur) → Tierarzt!"
  }
];

export const settlingRule333 = [
  {
    "phaseLabel": "Erste 3 Tage",
    "title": "Ankommen & Sicherheit finden",
    "catGuidance": "Ruhiges Ankunftszimmer mit Versteck, Futter, Wasser und Toilette (getrennt!). Nicht bedrängen, leise sprechen, Blickkontakt sanft blinzeln.",
    "dogGuidance": "Reizarme Umgebung, feste Schlaf- & Fresszeiten, kurze ruhige Löserunden doppelt gesichert (Geschirr + Halsband).",
    "keyRule": "Ruhe schlägt Tempo — Rückzug ist völlig normal."
  },
  {
    "phaseLabel": "Erste 3 Wochen",
    "title": "Routine & erste Bindung",
    "catGuidance": "Alltagsgeräusche werden vertrauter; feste Fütterungs- und Spielrituale aufbauen. Leckerlis ruhig hinlegen statt werfen (schreckhafte Tiere!).",
    "dogGuidance": "Erste Grundregeln liebevoll und konsequent etablieren; Vertrauen über positive Verstärkung aufbauen.",
    "keyRule": "Verlässliche Tagesabläufe nehmen Unsicherheit."
  },
  {
    "phaseLabel": "Erste 3 Monate",
    "title": "Ankommen im echten Zuhause",
    "catGuidance": "Eigenständige Nähe, entspanntes Schlafen im Raum, stabiles Reviergefühl. Freigang erst nach sicherer Bindung, Kastration, Impfung & Chip-Registrierung!",
    "dogGuidance": "Stabile Bindung, sicherer Rückruf-Aufbau und entspannteres Meistern neuer Umweltreize.",
    "keyRule": "Jedes Tier hat sein eigenes Tempo — Geduld zahlt sich dauerhaft aus."
  }
];

export const behaviorGuides = [
  {
    "id": "beh_carrier",
    "title": "Transportbox-Training (stressfrei zum Tierarzt)",
    "speciesTag": "Katze / Kleintier",
    "category": "Tierarzt-Vorbereitung",
    "summary": "Wenn die Box nur zum Tierarzt aus dem Keller kommt, entsteht sofort Panik. Als vertrauter Rückzugsort wird der Transport deutlich ruhiger.",
    "steps": [
      "Box dauerhaft offen mit weicher Decke in der Wohnung stehen lassen.",
      "Regelmäßig Lieblingsleckerlis oder Futter tief in der Box anbieten.",
      "Türe erst kurz anlehnen, später wenige Sekunden schließen und sofort belohnen.",
      "Vor der Fahrt Box mit vertrautem Tuch abdecken und im Auto sicher anschnallen."
    ],
    "vetNote": "Bei extremer Panik vorab mit dem Tierarzt über beruhigende Pheromone oder geeignete Unterstützung sprechen."
  },
  {
    "id": "beh_meds",
    "title": "Medikamente stressfrei verabreichen",
    "speciesTag": "Hund / Katze",
    "category": "Pflege & Medizin",
    "summary": "Tabletten und Tropfen gelingen viel besser ohne Zwang, wenn sie positiv verknüpft werden.",
    "steps": [
      "Zuerst beim Tierarzt fragen, ob die Tablette geteilt oder mit Futter gegeben werden darf (manche Präparate müssen nüchtern rein!).",
      "Dreier-Trick: 1. kleines Leckerli ohne Tablette → 2. Leckerli mit Tablette → 3. sofort nächstes Leckerli hinterher.",
      "Bei Katzen funktionieren oft weiche Leberwurst-/Malzpaste-Kügelchen oder spezielle Tabletten-Pockets.",
      "Jede Gabe direkt in TierAkte abhaken, damit es im Haushalt keine Doppelgaben gibt."
    ],
    "vetNote": "Niemals Kapseln öffnen oder bittere Tabletten ins Hauptfutter mischen, wenn das Tier dann das gesamte Futter verweigert."
  },
  {
    "id": "beh_litter",
    "title": "Unsauberkeit bei Katzen richtig einordnen",
    "speciesTag": "Katze",
    "category": "Verhalten & Hygiene",
    "summary": "Plötzliches Urinieren außerhalb des Katzenklos ist kein ‚Protest‘, sondern sehr oft ein Schmerz- oder Stresssignal.",
    "steps": [
      "IMMER zuerst tierärztlich Blasenentzündung, Harngrieß oder Schmerzen ausschließen lassen!",
      "Faustregel Toilettenanzahl: Anzahl der Katzen + 1, an ruhigen, gut erreichbaren Orten.",
      "Feines, unparfümiertes Klumpstreu (ca. 7–10 cm hoch) und 2x täglich reinigen.",
      "Unfallstellen mit Enzymreiniger säubern (kein Essig oder Ammoniak — das animiert zum Übermarkieren!)."
    ],
    "vetNote": "Pressen ohne Urinabsatz (v. a. bei Katern) ist ein akuter Lebensgefahr-Notfall!"
  },
  {
    "id": "beh_water_cat",
    "title": "Trinkmenge bei Katzen sanft erhöhen",
    "speciesTag": "Katze",
    "category": "Ernährung & Niere",
    "summary": "Katzen decken ihren Flüssigkeitsbedarf von Natur aus über Beute — zu wenig Flüssigkeit belastet Harnwege und Nieren.",
    "steps": [
      "Wassernapf NICHT direkt neben dem Futternapf oder Katzenklo platzieren (Instinkt trennt Wasser von Beute).",
      "Mehrere breite Keramik- oder Glasnäpfe in verschiedenen Räumen anbieten (Schnurrhaare sollen nicht anstoßen).",
      "Hochwertiges Nassfutter bevorzugen und ggf. 1–2 Esslöffel lauwarmes Wasser untermischen.",
      "Viele Katzen lieben bewegtes Wasser aus einem leisen Trinkbrunnen (Filter & Pumpe regelmäßig reinigen)."
    ],
    "vetNote": "Plötzlich extrem starkes Trinken (Polydipsie) immer tierärztlich abklären (Niere, Diabetes, Schilddrüse)."
  },
  {
    "id": "beh_scratch",
    "title": "Kratzverhalten & Möbel-Schutz",
    "speciesTag": "Katze",
    "category": "Revier & Alltag",
    "summary": "Kratzen pflegt die Krallen, dehnt den Rücken und markiert über Pfotendrüsen das Revier — es lässt sich umlenken, nicht abgewöhnen.",
    "steps": [
      "Stabile, ausreichend hohe Kratzbäume (mind. 80–100 cm durchgehende Sisalsäule zum Strecken) an Laufwegen aufstellen.",
      "Kratzpappen waagerecht ergänzen — viele Katzen kratzen lieber horizontal.",
      "Gewünschte Kratzstelle mit etwas Katzenminze/Baldrian attraktiv machen und Nutzung ruhig loben."
    ],
    "vetNote": "Krallen bei Wohnungskatzen nur die durchsichtige Spitze kürzen — niemals ins rosa ‚Leben‘ schneiden."
  },
  {
    "id": "beh_second_cat",
    "title": "Langsame Zusammenführung einer Zweitkatze",
    "speciesTag": "Katze",
    "category": "Sozialverhalten",
    "summary": "Katzen sind territorial — einfaches Zusammensetzen führt oft zu dauerhaftem Stress. Langsame Gewöhnung schützt beide Tiere.",
    "steps": [
      "Neue Katze zuerst getrennt in eigenem Ankunftszimmer ankommen lassen.",
      "Geruchsaustausch über Decken und Liegeplätze starten.",
      "Erst danach Gittertür für ruhigen Sichtkontakt mit positiver Fütterung in sicherem Abstand nutzen.",
      "Gemeinsamen Kontakt erst freigeben, wenn beide am Gitter entspannt fressen und blinzeln."
    ],
    "vetNote": "Vor Zusammenführung beide Tiere auf Parasiten, Impfstatus und ggf. FIV/FeLV testen lassen."
  },
  {
    "id": "beh_alone_dog",
    "title": "Alleinbleiben kleinschrittig aufbauen",
    "speciesTag": "Hund",
    "category": "Training",
    "summary": "Hunde sind soziale Rudeltiere — Alleinbleiben muss entspannt in Mini-Schritten geübt werden.",
    "steps": [
      "Zuerst nur innerhalb der Wohnung kurz den Raum verlassen und unspektakulär zurückkehren.",
      "Ohne großes Verabschiedungsdrama gehen; vorab ausreichend auslasten und lösen lassen.",
      "Zeiten sehr langsam steigern (1 Min. → 5 Min. → 15 Min. → 30 Min.) und Entspannung beobachten.",
      "Bei Zerstören, Jaulen oder Hecheln wieder einen Schritt zurückgehen."
    ],
    "vetNote": "Bei starker Trennungsangst qualifizierte Verhaltenstherapie (positiv arbeitend) hinzuziehen."
  },
  {
    "id": "beh_leash",
    "title": "Entspannte Leinenführigkeit im Alltag",
    "speciesTag": "Hund",
    "category": "Training",
    "summary": "Ziehen entsteht oft aus Aufregung oder weil Ziehen bisher zum Ziel geführt hat.",
    "steps": [
      "Gut sitzendes Brustgeschirr nutzen (schont Halswirbelsäule und Kehlkopf).",
      "Lockere Leine sofort markern und belohnen; bei Spannung ruhig stehenbleiben oder Richtung wechseln.",
      "Schnüffelzeit gezielt als Belohnung freigeben — Nase auslasten macht Hunde zufriedener."
    ],
    "vetNote": "Plötzliche Unruhe oder Ziehen kann auch auf Schmerzen im Rücken/Gelenk hindeuten."
  },
  {
    "id": "beh_flea_home",
    "title": "Flohbefall — Tier UND Umgebung behandeln",
    "speciesTag": "Hund / Katze",
    "category": "Hygiene & Parasiten",
    "summary": "Nur etwa 5 % der Flohpopulation sitzen auf dem Tier — rund 95 % sind Eier, Larven und Puppen in Decken, Sofaritzen und Teppichen!",
    "steps": [
      "Alle Tiere im Haushalt gleichzeitig mit artgerechtem Präparat behandeln (Katzen niemals Permethrin!).",
      "Liegedecken, Kissen und Bezüge bei mindestens 60 °C waschen.",
      "Täglich gründlich saugen (Ritze, Leisten, Auto) und Staubsaugerbeutel sofort entsorgen.",
      "Nach Flohbefall an eine Bandwurm-Behandlung denken (Flöhe übertragen Gurkenkernbandwurm!)."
    ],
    "vetNote": "Präparate-Wahl und Wiederholungsintervall (oft 3 Monate durchgehend) mit dem Tierarzt abstimmen."
  },
  {
    "id": "beh_car",
    "title": "Reisekrankheit & Autofahren trainieren",
    "speciesTag": "Hund / Katze",
    "category": "Mobilität",
    "summary": "Übelkeit oder Stress im Auto lässt sich durch Gewöhnung und sichere Unterbringung deutlich lindern.",
    "steps": [
      "3–4 Stunden vor längeren Fahrten keine schwere Mahlzeit füttern (Wasser bleibt verfügbar).",
      "Sichere Transportbox im Fußraum/Kofferraum quer zur Fahrtrichtung oder geprüfter Anschnallgurt.",
      "Für kühle, zugfreie Luft sorgen und alle 2 Stunden ruhige Pausen einlegen."
    ],
    "vetNote": "Bei starkem Erbrechen im Auto kann der Tierarzt gut verträgliche Mittel gegen Reiseübelkeit verordnen."
  },
  {
    "id": "beh_claw_cut",
    "title": "Krallen sicher schneiden — Schritt für Schritt",
    "speciesTag": "Hund / Katze / Kleintier",
    "category": "Pflege & Medizin",
    "summary": "Zu lange Krallen verändern die Zehenstellung, verursachen Gelenkschmerzen und können schmerzhaft einreißen.",
    "steps": [
      "Scharfe, passende Krallenschere verwenden (stumpfe Zangen quetschen die Kralle).",
      "Bei hellen Krallen das rosa Blutgefäß (Leben) erkennen und mind. 2 mm davor schneiden.",
      "Bei dunklen Krallen lieber nur hauchdünne Scheiben abtragen und zwischendurch die Schnittfläche prüfen.",
      "Lieber 2 Krallen pro Tag in Ruhe mit Belohnung als alle auf einmal unter Stress."
    ],
    "vetNote": "Bei Blutung: saubere Kompresse leicht andrücken (oder blutstillenden Stift); Daumen-/Wolfskrallen nicht vergessen!"
  },
  {
    "id": "beh_senior_cds",
    "title": "Kognitive Dysfunktion (Senioren-Demenz) erkennen",
    "speciesTag": "Hund / Katze (Senior)",
    "category": "Senior-Pflege",
    "summary": "Auch ältere Hunde und Katzen können vergesslich oder zeitlich desorientiert werden — frühe Unterstützung verbessert die Lebensqualität enorm.",
    "steps": [
      "Achte auf nächtliches Umherwandern/Miauen, Starren gegen Wände, veränderte Schlaf-Wach-Rhythmen oder Vergessen bekannter Routinen.",
      "Möbel nicht unnötig umstellen, kleine Nachtlichter im Flur anbringen.",
      "Sanfte geistige Beschäftigung (Schnüffelmatten) und feste Tagesstruktur beibehalten."
    ],
    "vetNote": "Immer zuerst Bluthochdruck, Schilddrüse (Katze T4!), Hör-/Sehverlust und Schmerzen tierärztlich abklären."
  },
  {
    "id": "beh_silvester",
    "title": "Silvester & Gewitterangst mildern",
    "speciesTag": "Hund / Katze",
    "category": "Stress-Schutz",
    "summary": "Gute Vorbereitung ab Herbst schützt schreckhafte Tiere vor Panik und Entlaufen.",
    "steps": [
      "Fenster abdunkeln, Rollläden schließen und gleichmäßige Hintergrundmusik/TV laufen lassen.",
      "Selbstgewählten Rückzugsort (Höhle/Bett/Schrank) zugänglich lassen und ruhig da sein (Trost verstärkt Angst NICHT!).",
      "Ab 28.12. Hunde nur noch doppelt gesichert ausführen; Freigänger-Katzen im Haus behalten."
    ],
    "vetNote": "Bei starker Panik frühzeitig (November/Dezember) beim Tierarzt nach geeigneter, sicherer Unterstützung fragen — niemals Acepromazin ohne Aufklärung!"
  },
  {
    "id": "beh_heat_summer",
    "title": "Hitzewelle — sichere Abkühlung im Sommer",
    "speciesTag": "Alle Tierarten",
    "category": "Saison-Schutz",
    "summary": "Hunde, Katzen und Kleintiere können nicht wie Menschen über die Haut schwitzen — Überhitzung entsteht schneller als gedacht.",
    "steps": [
      "Kühle Fliesen, feuchte Liegetücher oder geprüfte Kühlmatten anbieten (Tier muss freiwillig weggehen können).",
      "Kaninchen & Meerschweinchen vor direkter Sonne schützen; umwickelte kühle Flaschen als Schattenplatz anbieten.",
      "Spaziergänge auf frühe Morgenstunden legen und Asphalt mit dem Handrücken (5 Sekunden) testen."
    ],
    "vetNote": "Kurzköpfige Rassen (Mops, Frenchie, Perser) und Senioren sind extrem hitzegefährdet."
  }
];

export const roomHazardAudits = [
  {
    "roomName": "Fenster & Balkon",
    "riskLevel": "HOCH (Lebensgefahr!)",
    "hazards": [
      "Gekippte Fenster ohne Kippfensterschutz (tödliches Kippfenster-Syndrom bei Katzen!)",
      "Ungesicherter Balkon (Sturzgefahr bei Jagdinstinkt auf Vögel/Insekten)",
      "Giftige Balkonpflanzen (Oleander, Efeu, Tulpen, Geranien)"
    ],
    "protectionTip": "Kippfensterschutz-Gitter an allen gekippten Fenstern und reißfestes Katzennetz am Balkon anbringen."
  },
  {
    "roomName": "Küche & Essbereich",
    "riskLevel": "HOCH",
    "hazards": [
      "Schokolade, Weintrauben/Rosinen, Zwiebeln, Knoblauch, Xylit-Kaugummis",
      "Heiße Herdplatten (Kindersicherung aktivieren!), offener Mülleimer mit gekochten Knochen",
      "Gummibänder, Frischhaltefolie, Bratenschnur (Verschluckungsgefahr)"
    ],
    "protectionTip": "Giftige Lebensmittel in geschlossenen Schränken lagern; Herd nach dem Kochen mit Topf abdecken."
  },
  {
    "roomName": "Wohnzimmer & Kinderzimmer",
    "riskLevel": "MITTEL–HOCH",
    "hazards": [
      "Giftige Zimmerpflanzen (Lilien!, Dieffenbachia, Monstera, Einblatt, Weihnachtsstern)",
      "Geschenkbänder, Wolle, Nähgarn, Kleinteile & Knopfzellen-Batterien",
      "Stromkabel (v. a. für Kaninchen & Welpen), Duftlampen mit ätherischen Ölen"
    ],
    "protectionTip": "Kabelkanäle nutzen, Lilien komplett aus Katzenhaushalten verbannen, Fäden sofort wegräumen."
  },
  {
    "roomName": "Bad & Hauswirtschaftsraum",
    "riskLevel": "HOCH",
    "hazards": [
      "Offene Waschmaschine / Trockner (Katzen schlafen gerne in warmer Wäsche!)",
      "Human-Medikamente (Paracetamol, Ibuprofen — extrem giftig!), WC-Reiniger",
      "Offener Toilettendeckel (Reiniger-Rückstände & Ertrinkungsgefahr bei Kitten)"
    ],
    "protectionTip": "Vor jedem Start der Waschmaschine hineinschauen; Medikamentenschrank stets verschlossen halten."
  },
  {
    "roomName": "Garten, Keller & Garage",
    "riskLevel": "HOCH",
    "hazards": [
      "Frostschutzmittel (Ethylenglykol), Schneckenkorn, Ratten-/Mäusegift, Rasendünger",
      "Hochgiftige Gartenpflanzen (Eibe, Fingerhut, Maiglöckchen, Oleander, Herbstzeitlose)",
      "Regentonnen ohne Abdeckung, offene Kellerschächte"
    ],
    "protectionTip": "Regentonnen abdecken, auf tierfreundliche Gartenpflege achten und Garage für Tiere verschließen."
  }
];

export const dentalStages = [
  {
    "stage": 0,
    "title": "Stufe 0 — Gesunde Zähne",
    "visualSigns": "Weiße Zähne, blassrosa straffes Zahnfleisch, kein Maulgeruch.",
    "recommendation": "Regelmäßige Kontrolle, bei Hunden/Katzen ggf. Gewöhnung an sanftes Zähneputzen mit Tierzahnpasta (ohne Fluorid/Xylit!)."
  },
  {
    "stage": 1,
    "title": "Stufe 1 — Leichter Belag / Zahnstein-Beginn",
    "visualSigns": "Gelblicher Belag nahe am Zahnfleischrand, leichte Rötung möglich.",
    "recommendation": "Zahnpflege intensivieren, beim nächsten Routine-Checkup vom Tierarzt beurteilen lassen."
  },
  {
    "stage": 2,
    "title": "Stufe 2 — Sichtbarer Zahnstein & Zahnfleischentzündung",
    "visualSigns": "Feste bräunliche Beläge, gerötetes Zahnfleisch, deutlicher Maulgeruch.",
    "recommendation": "Tierärztliche Untersuchung sinnvoll; professionelle Zahnreinigung in Narkose besprechen."
  },
  {
    "stage": 3,
    "title": "Stufe 3 — Starke Entzündung / FORL-Verdacht / Schmerz",
    "visualSigns": "Blutendes Zahnfleisch, zurückgezogenes Zahnfleisch, lockerer Zahn, einseitiges Kauen oder Futterfallenlassen.",
    "recommendation": "Zeitnah zum Tierarzt (bei Katzen besonders an FORL denken — oft nur per Dentalröntgen sichtbar!)."
  }
];

export const groomingProfiles = [
  {
    "id": "cat_short",
    "title": "Kurzhaarkatze (EKH / BKH)",
    "brushingInterval": "1x pro Woche (im Fellwechsel 2–3x)",
    "clawAndEarHint": "Krallen bei Wohnungskatzen alle 4–6 Wochen prüfen; Ohren nur außen sanft reinigen.",
    "specialNotes": "Weniger verschluckte Haare reduzieren Haarballen und Erbrechen."
  },
  {
    "id": "cat_long",
    "title": "Langhaarkatze (Maine Coon / Ragdoll / Perser)",
    "brushingInterval": "3–5x pro Woche (Achseln, Bauch, Hosen!)",
    "clawAndEarHint": "Augenwinkel sauber halten; Verfilzungen niemals mit spitzer Schere hautnah abschneiden.",
    "specialNotes": "Hautnahe Filzplatten schmerzen und können Entzündungen verdecken."
  },
  {
    "id": "dog_double",
    "title": "Hund mit Unterwolle (Schäferhund / Retriever / Aussie)",
    "brushingInterval": "2–3x pro Woche, im Fellwechsel täglich",
    "clawAndEarHint": "Ohren nach dem Schwimmen trocknen; Pfotenhaare im Winter gegen Schneeklumpen kürzen.",
    "specialNotes": "Niemals radikal abscheren — zerstört oft die isolierende Unterwolle."
  },
  {
    "id": "dog_curly",
    "title": "Locken- & Nichthaarer (Pudel / Bichon / Doodle)",
    "brushingInterval": "Alle 2 Tage kämmen + alle 6–8 Wochen scheren",
    "clawAndEarHint": "Ohrenhaare regelmäßig kontrollieren; Augenpartie freihalten.",
    "specialNotes": "Verfilzt dicht an der Haut, wenn nur oberflächlich gebürstet wird."
  },
  {
    "id": "dog_short_fold",
    "title": "Kurzhaar & Faltenhunde (Frenchie / Mops / Dackel)",
    "brushingInterval": "1x pro Woche Gummistriegel",
    "clawAndEarHint": "Hautfalten im Gesicht trocken & sauber halten; Krallen regelmäßig prüfen.",
    "specialNotes": "Bei Feuchtigkeit in Hautfalten drohen schmerzhafte Entzündungen."
  },
  {
    "id": "small_pets",
    "title": "Kaninchen & Meerschweinchen",
    "brushingInterval": "Langhaarrassen 2–3x/Woche; Kurzhaar im Fellwechsel",
    "clawAndEarHint": "Krallen alle 4–6 Wochen kontrollieren; Po-Region im Sommer täglich prüfen (Fliegenmaden-Schutz!).",
    "specialNotes": "Im Sommer ist tägliche Hygiene-Kontrolle bei Außenhaltung lebenswichtig."
  }
];

export const painSignalGuides = [
  {
    "speciesLabel": "Katze (Feline Grimace Scale — Orientierung)",
    "subtleSigns": [
      "Ohren seitlich abgeflacht / nach außen gedreht",
      "Augen halb zugekniffen, Schnurrhaare angespannt nach vorne",
      "Kauerhaltung (‚Brotlaib‘ mit gesenktem Kopf), Rückzug unter Bett/Schrank",
      "Plötzliche Unsauberkeit, weniger Putzen oder Berührungsempfindlichkeit"
    ],
    "note": "Katzen verstecken Schmerzen meisterhaft — schon kleine Verhaltensänderungen sind ernst zu nehmen!"
  },
  {
    "speciesLabel": "Hund (Verhalten & Körpersprache)",
    "subtleSigns": [
      "Hecheln in Ruhe, Unruhe, häufiges Aufstehen und Umlegen",
      "‚Gebetshaltung‘ (Vorderkörper tief, Po hoch — Warnzeichen für Bauchschmerz!)",
      "Zögern beim Treppensteigen, Springen ins Auto oder steifes Aufstehen",
      "Dauerndes Belecken einer bestimmten Gelenk- oder Pfotenstelle"
    ],
    "note": "Bei plötzlicher starker Schmerzäußerung oder aufgekrümmtem Rücken zeitnah zum Tierarzt."
  },
  {
    "speciesLabel": "Kaninchen & Meerschweinchen (Fluchttiere)",
    "subtleSigns": [
      "Lautes Zähneknirschen (nicht leises Wohlfühl-Mahlen!), zusammengekauerte Haltung",
      "Fressverweigerung, Desinteresse an Lieblingskräutern",
      "Veränderte oder fehlende Köttel, aufgeblähter Bauch"
    ],
    "note": "Bei Fluchttieren sind sichtbare Schmerzzeichen oft bereits ein dringender Notfall!"
  }
];

export const seasonalCalendar = [
  {
    "monthNumber": 1,
    "monthName": "Januar",
    "seasonTag": "Winter",
    "hazards": "Streusalz, Frostschutzmittel (Ethylenglykol!), Glatteis.",
    "preventionTips": [
      "Pfoten nach Spaziergängen lauwarm abwaschen und mit Pfotenbalsam pflegen.",
      "Pfützen in Garagen/Einfahrten meiden (Frostschutz schmeckt süßlich)."
    ]
  },
  {
    "monthNumber": 2,
    "monthName": "Februar",
    "seasonTag": "Spätwinter",
    "hazards": "Kälte, beginnender Fellwechsel, frühe Zecken bei mildem Wetter.",
    "preventionTips": [
      "Zeckenprophylaxe vorbestellen und Impfpass auf Fälligkeiten prüfen.",
      "Bei Hunden/Katzen mit Arthrose warme, zugluftfreie Liegeplätze sichern."
    ]
  },
  {
    "monthNumber": 3,
    "monthName": "März",
    "seasonTag": "Frühjahr",
    "hazards": "Start der Zeckensaison (ab ~7 °C), Oster-Schokolade & Frühlingszwiebeln (Tulpen/Narzissen).",
    "preventionTips": [
      "Zeckenschutz starten und nach Spaziergängen Fell absuchen.",
      "Ostersüßigkeiten, Rosinenhefezopf und Tulpenzwiebeln außer Reichweite lagern."
    ]
  },
  {
    "monthNumber": 4,
    "monthName": "April",
    "seasonTag": "Frühjahr",
    "hazards": "Fellwechsel, erste Dünger & Schneckenkorn in Gärten.",
    "preventionTips": [
      "Regelmäßiges Bürsten unterstützt den Fellwechsel (bei Katzen gegen Haarballen).",
      "Garten auf Schneckenkorn, Rasendünger und Giftpflanzen kontrollieren."
    ]
  },
  {
    "monthNumber": 5,
    "monthName": "Mai",
    "seasonTag": "Frühjahr",
    "hazards": "Eichenprozessionsspinner, blühende Gräser, Mücken (Kaninchen-Impfung!).",
    "preventionTips": [
      "Kaninchen gegen Myxomatose & RHD1/2 impfen (Mückenübertragung).",
      "Eichen mit weißen Gespinstnestern strikt meiden (starke Reizung/Schwellung!)."
    ]
  },
  {
    "monthNumber": 6,
    "monthName": "Juni",
    "seasonTag": "Sommer",
    "hazards": "Grannen (Getreideähren in Pfoten/Ohren), Hitze im Auto, Urlaubsvorbereitung.",
    "preventionTips": [
      "Niemals ein Tier im geparkten Auto lassen — auch nicht bei 20 °C im Schatten!",
      "Für EU-Urlaub Mikrochip, EU-Heimtierausweis & Tollwut-Frist prüfen."
    ]
  },
  {
    "monthNumber": 7,
    "monthName": "Juli",
    "seasonTag": "Hochsommer",
    "hazards": "Hitzschlag, heißer Asphalt (> 50 °C), Blaualgen in stehenden Gewässern.",
    "preventionTips": [
      "Spaziergänge früh morgens und spät abends; Handrücken-Test auf Asphalt.",
      "Bei grünlich-trüben Seen kein Schwimmen/Trinken (Blaualgen-Gefahr)."
    ]
  },
  {
    "monthNumber": 8,
    "monthName": "August",
    "seasonTag": "Hochsommer",
    "hazards": "Wespen-/Bienenstiche, Herbstgrasmilben (Start), warme Nächte.",
    "preventionTips": [
      "Pfoten & Zwischenzehen nach Wiesenbesuchen auf orangefarbene Milben prüfen.",
      "Mehrere frische Wassernäpfe bereitstellen; Nassfutter nicht lange stehen lassen."
    ]
  },
  {
    "monthNumber": 9,
    "monthName": "September",
    "seasonTag": "Frühherbst",
    "hazards": "Herbstgrasmilben, Pilze, Kastanien, Eicheln & unreife Walnüsse.",
    "preventionTips": [
      "Kein Spielen mit Kastanien/Eicheln (Darmverschluss & Gerbsäure).",
      "Schimmelige Walnüsse im Garten einsammeln (Krampfgift Roquefortin)."
    ]
  },
  {
    "monthNumber": 10,
    "monthName": "Oktober",
    "seasonTag": "Herbst",
    "hazards": "Dunkelheit beim Gassi, Zecken-Herbstwelle, kühlere Temperaturen.",
    "preventionTips": [
      "Leuchthalsband / reflektierendes Geschirr für Dämmerung nutzen.",
      "Zeckenschutz noch nicht zu früh absetzen — Herbst ist zweite Hochsaison."
    ]
  },
  {
    "monthNumber": 11,
    "monthName": "November",
    "seasonTag": "Spätherbst",
    "hazards": "Nässe/Erkältungen, Heizungsluft, frühe Silvester-Böller.",
    "preventionTips": [
      "Nasses Fell gründlich abtrocknen; bei Senioren Gelenke warm halten.",
      "Silvester-Training und Rückzugsort frühzeitig planen."
    ]
  },
  {
    "monthNumber": 12,
    "monthName": "Dezember",
    "seasonTag": "Winter & Feste",
    "hazards": "Schokolade, Rosinen/Stollen, Weihnachtsstern, Amaryllis, Lametta, Silvester-Panik.",
    "preventionTips": [
      "Geschenkbänder & Lametta für Katzen unzugänglich halten (Darmgefahr!).",
      "Ab 28.12. Hunde doppelt sichern, Freigänger-Katzen im Haus behalten, TASSO/FINDEFIX-Daten prüfen."
    ]
  }
];

export const gotReferenceProcedures = [
  {
    "title": "Allgemeine Untersuchung + Beratung",
    "speciesHint": "Hund / Katze",
    "got1xRangeEuro": "~ 24–30 € netto",
    "got2to3xRangeEuro": "~ 48–90 € netto",
    "note": "Basisuntersuchung ohne Medikamente/Labor; im Notdienst zzgl. 50 € Notdienstgebühr netto."
  },
  {
    "title": "Schutzimpfung (inkl. Untersuchung & Impfstoff)",
    "speciesHint": "Hund / Katze / Kaninchen",
    "got1xRangeEuro": "~ 65–110 € brutto",
    "got2to3xRangeEuro": "~ 90–160 € brutto",
    "note": "Abhängig von Impfstoff-Kombination (z. B. SHP+L4+T oder RCP+FeLV)."
  },
  {
    "title": "Geriatrisches Blutbild (Labor + Entnahme)",
    "speciesHint": "Hund / Katze",
    "got1xRangeEuro": "~ 95–170 € brutto",
    "got2to3xRangeEuro": "~ 140–240 € brutto",
    "note": "Wichtige Vorsorge ab ~7–8 Jahren (Niere, Leber, T4, Blutbild)."
  },
  {
    "title": "Zahnstein-Sanierung & Dentalröntgen (Narkose)",
    "speciesHint": "Hund / Katze",
    "got1xRangeEuro": "~ 350–750 € brutto",
    "got2to3xRangeEuro": "~ 600–1.400 € brutto",
    "note": "Stark abhängig von Narkoseart, Dentalröntgen und ggf. Zahnextraktionen (FORL!)."
  },
  {
    "title": "Röntgenaufnahme (2 Ebenen) / Ultraschall",
    "speciesHint": "Hund / Katze",
    "got1xRangeEuro": "~ 120–260 € brutto",
    "got2to3xRangeEuro": "~ 200–450 € brutto",
    "note": "Diagnostik bei Verletzungen, Bauchschmerzen oder Herz-/Organchecks."
  },
  {
    "title": "Kastration (Katze / Kater / Hund)",
    "speciesHint": "Katze / Hund",
    "got1xRangeEuro": "~ 120–450 € brutto",
    "got2to3xRangeEuro": "~ 220–750 € brutto",
    "note": "Kater am günstigsten, Hündin am aufwendigsten (Bauch-OP + Narkoseüberwachung)."
  },
  {
    "title": "Notfall-OP (z. B. Fremdkörper / Kreuzband / Magendrehung)",
    "speciesHint": "Hund / Katze",
    "got1xRangeEuro": "~ 1.500–3.500 €",
    "got2to3xRangeEuro": "~ 2.500–6.000+ €",
    "note": "Zeigt, warum Notgroschen oder OP-Versicherung existenziell wichtig sein können."
  }
];

export const eliminationPhases = [
  {
    "weeksLabel": "Woche 1–8",
    "title": "Strenge Monoprotein-Phase",
    "rules": "Ausschließlich 1 bisher unbekannte Proteinquelle (z. B. Pferd, Känguru, Ziege, Insekt) + ggf. 1 Kohlenhydratquelle. Keine Leckerlis, keine Kauartikel, keine aromatisierten Tabletten ohne Rücksprache!"
  },
  {
    "weeksLabel": "Woche 8–10",
    "title": "Symptom-Auswertung",
    "rules": "Juckreiz, Ohren, Pfotenlecken und Kotqualität im TierAkte-Tagebuch vergleichen. Deutliche Besserung spricht für Futtermittelreaktion."
  },
  {
    "weeksLabel": "Woche 10–12",
    "title": "Provokation & Einzel-Test (mit Tierarzt)",
    "rules": "Einzeln (!) jeweils 1 neue Zutat über 10–14 Tage testen und jede Reaktion sofort protokollieren."
  }
];

export const commonAllergens = [
  {
    "name": "Rind",
    "frequencyHint": "Häufigster Auslöser bei Hund & Katze",
    "alternativeHint": "Pferd, Ziege, Hirsch, Insekt"
  },
  {
    "name": "Huhn / Geflügel",
    "frequencyHint": "Sehr häufig (auch in Mischfutter versteckt)",
    "alternativeHint": "Ente, Strauß, Kaninchen, Fisch"
  },
  {
    "name": "Milchprodukte / Laktose",
    "frequencyHint": "Häufige Unverträglichkeit bei erwachsenen Tieren",
    "alternativeHint": "Laktosefreie Alternativen oder weglassen"
  },
  {
    "name": "Weizen / Gluten",
    "frequencyHint": "Bei empfindlichen Hunden & Katzen relevant",
    "alternativeHint": "Süßkartoffel, Pastinake, Reis, Hirse"
  },
  {
    "name": "Fisch (Thunfisch/Lachs)",
    "frequencyHint": "Bei manchen Katzen Auslöser von Hautjucken",
    "alternativeHint": "Lamm, Pferd, Kaninchen"
  },
  {
    "name": "Soja & Mais",
    "frequencyHint": "Gelegentlich Unverträglichkeiten",
    "alternativeHint": "Monoprotein-Nassfutter mit offener Deklaration"
  },
  {
    "name": "Konservierungs- & Lockstoffe",
    "frequencyHint": "Unspezifische Magen-Darm-Reizungen",
    "alternativeHint": "Offene Volldeklaration ohne Zucker & Farbstoffe"
  },
  {
    "name": "Futtermilben (Trockenfutter)",
    "frequencyHint": "Oft verwechselt mit Futterallergie!",
    "alternativeHint": "Nassfutter füttern oder kleine Packungen luftdicht lagern"
  }
];

export const labValues = [
  {
    "code": "SDMA",
    "name": "Symmetrisches Dimethylarginin",
    "organGroup": "Niere",
    "dogRefHint": "< 14 µg/dl",
    "catRefHint": "< 14 µg/dl",
    "plainExplanation": "Frühmarker der Nierenfunktion — steigt oft früher an als Kreatinin.",
    "vetQuestion": "Sollte zusätzlich der Urin (spez. Gewicht / UPC) geprüft werden?"
  },
  {
    "code": "CREA",
    "name": "Kreatinin",
    "organGroup": "Niere",
    "dogRefHint": "0,5–1,5 mg/dl",
    "catRefHint": "0,8–2,0 mg/dl",
    "plainExplanation": "Abbauprodukt aus dem Muskelstoffwechsel, ausgeschieden über die Nieren.",
    "vetQuestion": "Liegt der Wert stabil im Vergleich zum letzten Blutbild?"
  },
  {
    "code": "BUN / UREA",
    "name": "Harnstoff",
    "organGroup": "Niere",
    "dogRefHint": "10–28 mg/dl",
    "catRefHint": "16–38 mg/dl",
    "plainExplanation": "Eiweiß-Abbauprodukt; beeinflusst von Nierenfunktion, Fütterung & Flüssigkeit.",
    "vetQuestion": "War das Tier bei der Blutabnahme nüchtern?"
  },
  {
    "code": "PHOS",
    "name": "Anorganisches Phosphat",
    "organGroup": "Niere",
    "dogRefHint": "2,5–6,0 mg/dl",
    "catRefHint": "2,5–6,0 mg/dl",
    "plainExplanation": "Wichtiger Mineralstoff — bei Nierenerkrankungen eng kontrolliert.",
    "vetQuestion": "Ist eine Nierendiät oder ein Phosphatbinder sinnvoll?"
  },
  {
    "code": "ALT (GPT)",
    "name": "Alanin-Aminotransferase",
    "organGroup": "Leber",
    "dogRefHint": "10–100 U/l",
    "catRefHint": "12–130 U/l",
    "plainExplanation": "Leberzell-Enzym; erhöht bei Reizung oder Schädigung von Leberzellen.",
    "vetQuestion": "Wann sollte der Wert kontrolliert werden?"
  },
  {
    "code": "ALP (AP)",
    "name": "Alkalische Phosphatase",
    "organGroup": "Leber",
    "dogRefHint": "20–150 U/l",
    "catRefHint": "10–80 U/l",
    "plainExplanation": "Leber-/Gallenwegs- und Knochenenzym (bei Welpen physiologisch höher).",
    "vetQuestion": "Bei Katzen ist jeder Anstieg besonders ernst zu nehmen — Gallenwege prüfen?"
  },
  {
    "code": "AST (GOT)",
    "name": "Aspartat-Aminotransferase",
    "organGroup": "Leber & Muskel",
    "dogRefHint": "10–50 U/l",
    "catRefHint": "10–50 U/l",
    "plainExplanation": "Kommt in Leber- und Muskelzellen vor.",
    "vetQuestion": "Zusammen mit CK und ALT bewerten."
  },
  {
    "code": "BILI",
    "name": "Gesamt-Bilirubin",
    "organGroup": "Leber & Galle",
    "dogRefHint": "< 0,4 mg/dl",
    "catRefHint": "< 0,4 mg/dl",
    "plainExplanation": "Gallenfarbstoff; deutliche Erhöhung verursacht Gelbsucht (Ikterus).",
    "vetQuestion": "Liegt eine Gallenstauung oder Hämolyse vor?"
  },
  {
    "code": "GLU",
    "name": "Glukose (Blutzucker)",
    "organGroup": "Stoffwechsel",
    "dogRefHint": "70–120 mg/dl",
    "catRefHint": "70–150 mg/dl (Stress!)",
    "plainExplanation": "Momentanwert des Blutzuckers — bei Katzen durch Tierarzt-Stress oft falsch hoch!",
    "vetQuestion": "Sollte zur Abklärung Fruktosamin bestimmt werden?"
  },
  {
    "code": "FRUC",
    "name": "Fruktosamin",
    "organGroup": "Stoffwechsel",
    "dogRefHint": "200–360 µmol/l",
    "catRefHint": "190–365 µmol/l",
    "plainExplanation": "Langzeit-Blutzucker der letzten 2–3 Wochen (stressunabhängig).",
    "vetQuestion": "Wichtiger Verlaufswert bei Diabetes-Verdacht oder Insulin-Einstellung."
  },
  {
    "code": "T4",
    "name": "Gesamt-Thyroxin (Schilddrüse)",
    "organGroup": "Schilddrüse",
    "dogRefHint": "1,0–4,0 µg/dl",
    "catRefHint": "0,8–4,7 µg/dl",
    "plainExplanation": "Schilddrüsenhormon: bei älteren Katzen oft erhöht (Überfunktion), bei Hunden teils erniedrigt.",
    "vetQuestion": "Ab 8–10 Jahren bei Katzen im geriatrischen Profil mitbestimmen?"
  },
  {
    "code": "HCT / HKT",
    "name": "Hämatokrit",
    "organGroup": "Blutbild",
    "dogRefHint": "37–55 %",
    "catRefHint": "28–45 %",
    "plainExplanation": "Anteil der roten Blutkörperchen am Blutvolumen (zeigt Blutarmut oder Austrocknung).",
    "vetQuestion": "Passen Retikulozyten (Nachbildung) dazu?"
  },
  {
    "code": "RBC",
    "name": "Erythrozyten (Rote BK)",
    "organGroup": "Blutbild",
    "dogRefHint": "5,5–8,5 M/µl",
    "catRefHint": "5,0–10,0 M/µl",
    "plainExplanation": "Sauerstofftransporter im Blut.",
    "vetQuestion": "Gibt es Hinweise auf Blutverlust oder Parasiten?"
  },
  {
    "code": "WBC",
    "name": "Leukozyten (Weiße BK)",
    "organGroup": "Immunsystem",
    "dogRefHint": "6,0–17,0 K/µl",
    "catRefHint": "5,5–19,5 K/µl",
    "plainExplanation": "Abwehrzellen; verändert bei Infektionen, Entzündungen oder Stress.",
    "vetQuestion": "Wie sieht das Differentialblutbild (Neutrophile/Lymphozyten) aus?"
  },
  {
    "code": "PLT",
    "name": "Thrombozyten (Blutplättchen)",
    "organGroup": "Gerinnung",
    "dogRefHint": "150–450 K/µl",
    "catRefHint": "150–500 K/µl",
    "plainExplanation": "Zuständig für Blutgerinnung (bei Katzen im Labor manchmal verklumpt).",
    "vetQuestion": "Wurde ein Blutausstrich zur Bestätigung angeschaut?"
  },
  {
    "code": "CRP / SAA",
    "name": "Akute-Phase-Proteine",
    "organGroup": "Entzündung",
    "dogRefHint": "CRP < 10 mg/l",
    "catRefHint": "SAA < 5 mg/l",
    "plainExplanation": "Sehr empfindliche Entzündungsmarker (CRP beim Hund, SAA bei der Katze).",
    "vetQuestion": "Hilft bei der Verlaufskontrolle unter Therapie."
  },
  {
    "code": "cPLI / fPLI",
    "name": "Pankreaslipase",
    "organGroup": "Bauchspeicheldrüse",
    "dogRefHint": "Normbereich laborabh.",
    "catRefHint": "Normbereich laborabh.",
    "plainExplanation": "Spezifischer Marker für Bauchspeicheldrüsenentzündung (Pankreatitis).",
    "vetQuestion": "Ist fettarme Schonkost und Schmerztherapie angezeigt?"
  },
  {
    "code": "TP / ALB",
    "name": "Gesamteiweiß & Albumin",
    "organGroup": "Stoffwechsel",
    "dogRefHint": "TP 5,5–7,5 g/dl",
    "catRefHint": "TP 5,7–8,9 g/dl",
    "plainExplanation": "Wichtige Bluteiweiße für Wasserbindung & Transport.",
    "vetQuestion": "Bei niedrigem Albumin: Darm, Leber oder Niere prüfen?"
  },
  {
    "code": "K+",
    "name": "Kalium",
    "organGroup": "Elektrolyte",
    "dogRefHint": "3,5–5,5 mmol/l",
    "catRefHint": "3,5–5,5 mmol/l",
    "plainExplanation": "Zentral für Herz- und Muskelfunktion.",
    "vetQuestion": "Bei Erbrechen, Nierenerkrankung oder Harnstau eng überwachen."
  },
  {
    "code": "NA+",
    "name": "Natrium",
    "organGroup": "Elektrolyte",
    "dogRefHint": "140–155 mmol/l",
    "catRefHint": "145–160 mmol/l",
    "plainExplanation": "Reguliert den Wasserhaushalt des Körpers.",
    "vetQuestion": "Im Zusammenhang mit Trinkverhalten und Infusionen betrachten."
  },
  {
    "code": "USG",
    "name": "Spezifisches Uringewicht",
    "organGroup": "Harnanalyse",
    "dogRefHint": "> 1.030",
    "catRefHint": "> 1.035",
    "plainExplanation": "Zeigt, wie gut die Nieren den Harn konzentrieren können.",
    "vetQuestion": "Morgenurin mitbringen?"
  },
  {
    "code": "UPC",
    "name": "Urin-Protein/Kreatinin-Quotient",
    "organGroup": "Harnanalyse",
    "dogRefHint": "< 0,5",
    "catRefHint": "< 0,4",
    "plainExplanation": "Misst Eiweißverlust über die Niere (Proteinurie).",
    "vetQuestion": "Wichtig bei chronischer Nierenerkrankung & Bluthochdruck."
  }
];

export const lifeStageChecks = [
  {
    "stage": "Welpe / Kitten (0–12 Mon.)",
    "title": "Grundimmunisierung & Mikrochip",
    "details": "Impfschema (8., 12., 16. Woche + 15. Monat) abschließen, 15-stelligen ISO-Chip setzen & bei TASSO/FINDEFIX melden."
  },
  {
    "stage": "Welpe / Kitten (0–12 Mon.)",
    "title": "Wachstums-Gewichtskurve",
    "details": "Alle 1–2 Wochen wiegen; bei großen Hunderassen zu schnelles Wachstum vermeiden (Gelenkschutz)."
  },
  {
    "stage": "Welpe / Kitten (0–12 Mon.)",
    "title": "Zahnwechsel & Gewöhnung",
    "details": "Ab 4. Monat Milchzähne prüfen; spielerisch an Ohren-, Pfoten- und Transportbox-Handling gewöhnen."
  },
  {
    "stage": "Adult (1–7 Jahre)",
    "title": "Jährlicher Gesundheits-Checkup",
    "details": "Zähne, Herz/Lunge, Gewicht/BCS, Impf- & Parasitenplan 1x pro Jahr überprüfen."
  },
  {
    "stage": "Adult (1–7 Jahre)",
    "title": "Zahnpflege & Gewicht halten",
    "details": "Zahnstein früh erkennen; Idealgewicht (BCS 4–5/9) verlängert nachweislich die gesunde Lebenszeit."
  },
  {
    "stage": "Senior (ab 7–8 Jahren)",
    "title": "Geriatrisches Blutbild & Blutdruck",
    "details": "1x jährlich (später halbjährlich) Nierenwerte (SDMA/Kreatinin), Leber, Blutzucker & bei Katzen T4 + Blutdruck prüfen."
  },
  {
    "stage": "Senior (ab 7–8 Jahren)",
    "title": "Versteckte Schmerzen & Arthrose erkennen",
    "details": "Zögern beim Springen, steifes Aufstehen, weniger Putzen (Katze) oder nächtliche Unruhe sind wichtige Hinweise für den Tierarzt."
  },
  {
    "stage": "Senior (ab 7–8 Jahren)",
    "title": "Barrierefreier Alltag",
    "details": "Weiche Liegeplätze, Rampen/Aufstiegshilfen, niedrige Katzentoiletten-Einstiege & rutschfeste Matten."
  }
];

export const symptoms = [
  {
    "id": "sym_breathing",
    "label": "Atemnot / Maulatmung / blaue Zunge",
    "category": "Atmung & Kreislauf",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [
      "CAT",
      "DOG",
      "BIRD"
    ],
    "vetQuestionHint": "Seit wann besteht die Atemnot? Ruheatemfrequenz zählen."
  },
  {
    "id": "sym_bloat",
    "label": "Unproduktives Würgen + harter/dicker Bauch",
    "category": "Magen-Darm",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [
      "DOG"
    ],
    "vetQuestionHint": "Rasse, letzte Fütterung und exakter Beginn des Würgens."
  },
  {
    "id": "sym_no_urine",
    "label": "Pressen ohne Urinabsatz (v. a. Kater!)",
    "category": "Harnwege",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [
      "CAT",
      "DOG"
    ],
    "vetQuestionHint": "Wann wurde zuletzt normal Urin abgesetzt?"
  },
  {
    "id": "sym_seizure",
    "label": "Krampfanfall / Bewusstlosigkeit / Kollaps",
    "category": "Neurologie",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [],
    "vetQuestionHint": "Dauer des Anfalls in Minuten, Anzahl in 24 Stunden."
  },
  {
    "id": "sym_poison",
    "label": "Mögl. Gift-, Schokoladen- oder Medikamentenaufnahme",
    "category": "Notfall",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [],
    "vetQuestionHint": "Welche Substanz, geschätzte Menge & Uhrzeit der Aufnahme?"
  },
  {
    "id": "sym_bleeding",
    "label": "Starke Blutung / Unfall / Fenstersturz",
    "category": "Verletzung",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [],
    "vetQuestionHint": "Unfallhergang, Schleimhautfarbe (rosa oder blass/weiß?)."
  },
  {
    "id": "sym_pale_gums",
    "label": "Blasse oder weiße Schleimhäute / extreme Schwäche",
    "category": "Atmung & Kreislauf",
    "baseUrgency": "IMMEDIATE_CLINIC",
    "redFlagSpecies": [],
    "vetQuestionHint": "Körpertemperatur, Reaktionsfähigkeit, Puls."
  },
  {
    "id": "sym_no_eat_small",
    "label": "Fressverweigerung > 6 Std. (Kaninchen/Meerschweinchen/Katze)",
    "category": "Magen-Darm",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [
      "RABBIT",
      "GUINEA_PIG",
      "CAT"
    ],
    "vetQuestionHint": "Wann zuletzt gefressen & geköttelt? Bauch weich oder gespannt?"
  },
  {
    "id": "sym_blood_stool",
    "label": "Blutiges Erbrechen oder blutiger Durchfall",
    "category": "Magen-Darm",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Hellrotes oder dunkles/teerartiges Blut? Häufigkeit."
  },
  {
    "id": "sym_eye_squint",
    "label": "Zugekniffenes, trübes oder verletztes Auge",
    "category": "Augen & Ohren",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Fremdkörper möglich? Ausfluss klar oder eitrig?"
  },
  {
    "id": "sym_fever",
    "label": "Fieber (> 39,5 °C Hund/Katze) oder Untertemperatur (< 37,5 °C)",
    "category": "Allgemein",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Gemessener Wert und Uhrzeit der Messung."
  },
  {
    "id": "sym_vomit_multi",
    "label": "Mehrmaliges Erbrechen binnen weniger Stunden",
    "category": "Magen-Darm",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Bleibt Wasser drin? Futter/Fremdkörper möglich?"
  },
  {
    "id": "sym_head_tilt",
    "label": "Plötzliche Kopfschiefhaltung / Taumeln / Nystagmus",
    "category": "Neurologie",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [
      "RABBIT",
      "DOG",
      "CAT"
    ],
    "vetQuestionHint": "Beginn plötzlich? Augen zucken? Ohren auffällig?"
  },
  {
    "id": "sym_apathy",
    "label": "Deutliche Apathie / Rückzug / starkes Schmerzverhalten",
    "category": "Allgemein",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Seit wann verändert? Reagiert noch auf Lieblingsfutter?"
  },
  {
    "id": "sym_limp_severe",
    "label": "Plötzliche starke Lahmheit / Bein nicht belastbar",
    "category": "Bewegung",
    "baseUrgency": "SAME_DAY_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Welches Bein? Schwellung, Pfotenballen oder Kralle prüfen."
  },
  {
    "id": "sym_thirst",
    "label": "Stark vermehrtes Trinken & häufiger Urinabsatz",
    "category": "Harnwege",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Geschätzte Trinkmenge pro 24 Std. in ml notieren."
  },
  {
    "id": "sym_ear_shake",
    "label": "Häufiges Kopfschütteln / Ohrenkratzen / Geruch",
    "category": "Augen & Ohren",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Einseitig oder beidseitig? Dunkler Belag sichtbar?"
  },
  {
    "id": "sym_cough",
    "label": "Wiederholter Husten oder Niesen (> 24 Std.)",
    "category": "Atmung & Kreislauf",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Trocken oder feucht? Kontakt zu anderen Tieren / Impfstatus."
  },
  {
    "id": "sym_itch",
    "label": "Starker Juckreiz / kahle Stellen / Flohkot-Verdacht",
    "category": "Haut & Fell",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Letzte Parasitenprophylaxe? Futterwechsel in den letzten 8 Wochen?"
  },
  {
    "id": "sym_diarrhea_mild",
    "label": "Einmaliger weicher Kot / leichter Durchfall (Tier munter)",
    "category": "Magen-Darm",
    "baseUrgency": "MONITOR",
    "redFlagSpecies": [],
    "vetQuestionHint": "Trinkt normal? Neues Futter oder Leckerli gegeben?"
  },
  {
    "id": "sym_vomit_once",
    "label": "Einmaliges Erbrechen (z. B. Haarballen, Tier munter)",
    "category": "Magen-Darm",
    "baseUrgency": "MONITOR",
    "redFlagSpecies": [],
    "vetQuestionHint": "Beobachten, ob weiteres Erbrechen folgt."
  },
  {
    "id": "sym_tick_bite",
    "label": "Entfernte Zecke / kleine lokale Rötung",
    "category": "Haut & Fell",
    "baseUrgency": "MONITOR",
    "redFlagSpecies": [],
    "vetQuestionHint": "Datum & Stelle im Tagebuch festhalten, 14 Tage beobachten."
  },
  {
    "id": "sym_bad_breath",
    "label": "Starker Maulgeruch / Zahnstein / langsames Kauen",
    "category": "Zähne",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Zahnfleisch gerötet? Frisst Hartfutter ungern?"
  },
  {
    "id": "sym_weight_loss",
    "label": "Ungewollter Gewichtsverlust über Wochen",
    "category": "Allgemein",
    "baseUrgency": "SOON_VET",
    "redFlagSpecies": [],
    "vetQuestionHint": "Gewichtskurve aus TierAkte & Appetitverhalten zum Termin mitbringen."
  }
];

export const breedTemplates = [
  {
    "id": "cat_ekh",
    "title": "Europäisch Kurzhaar (Hauskatze)",
    "species": "CAT",
    "breed": "Europäisch Kurzhaar",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 4200,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 95,
    "defaultDailyGrams": 240,
    "careHint": "Ausreichend Wasserstellen abseits vom Napf; jährlicher Checkup ab 7 Jahren."
  },
  {
    "id": "cat_bkh",
    "title": "Britisch Kurzhaar (BKH)",
    "species": "CAT",
    "breed": "Britisch Kurzhaar",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 5200,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 95,
    "defaultDailyGrams": 260,
    "careHint": "Gewicht im Blick behalten; regelmäßige Zahnpflege & Herz-Vorsorge."
  },
  {
    "id": "cat_mc",
    "title": "Maine Coon",
    "species": "CAT",
    "breed": "Maine Coon",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 7200,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 100,
    "defaultDailyGrams": 340,
    "careHint": "Große Rasse mit längerem Wachstum; Fellpflege gegen Verfilzungen."
  },
  {
    "id": "cat_rag",
    "title": "Ragdoll",
    "species": "CAT",
    "breed": "Ragdoll",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 5500,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 95,
    "defaultDailyGrams": 270,
    "careHint": "Seidiges Fell 2x/Woche kämmen; oft reine Wohnungskatze."
  },
  {
    "id": "cat_stray",
    "title": "Tierschutz- / Fundkatze (Mix)",
    "species": "CAT",
    "breed": "Hauskatze Mix",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 4000,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 95,
    "defaultDailyGrams": 230,
    "careHint": "Chip & TASSO/FINDEFIX prüfen, sanfte Eingewöhnung & Parasiten-Check."
  },
  {
    "id": "dog_lab",
    "title": "Labrador Retriever",
    "species": "DOG",
    "breed": "Labrador Retriever",
    "sizeClass": "LARGE",
    "typicalWeightGrams": 30000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 365,
    "defaultDailyGrams": 360,
    "careHint": "Neigt zu Übergewicht — Rationen abwiegen & Gelenke schonen."
  },
  {
    "id": "dog_gr",
    "title": "Golden Retriever",
    "species": "DOG",
    "breed": "Golden Retriever",
    "sizeClass": "LARGE",
    "typicalWeightGrams": 29000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 365,
    "defaultDailyGrams": 350,
    "careHint": "Ohren nach dem Schwimmen trocknen; regelmäßige Fellpflege."
  },
  {
    "id": "dog_shep",
    "title": "Deutscher Schäferhund",
    "species": "DOG",
    "breed": "Deutscher Schäferhund",
    "sizeClass": "LARGE",
    "typicalWeightGrams": 34000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 370,
    "defaultDailyGrams": 410,
    "careHint": "Hüft-/Gelenkvorsorge und geistige Auslastung einplanen."
  },
  {
    "id": "dog_dackel",
    "title": "Dackel (Teckel)",
    "species": "DOG",
    "breed": "Dackel",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 8500,
    "defaultFoodType": "Nass-/Trocken-Mix",
    "defaultKcalPer100g": 180,
    "defaultDailyGrams": 260,
    "careHint": "Rücken schonen (Treppen/Sprünge vermeiden), Idealgewicht entscheidend."
  },
  {
    "id": "dog_frenchie",
    "title": "Französische Bulldogge",
    "species": "DOG",
    "breed": "Französische Bulldogge",
    "sizeClass": "MEDIUM",
    "typicalWeightGrams": 11500,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 355,
    "defaultDailyGrams": 200,
    "careHint": "Hitzeempfindlich; Hautfalten sauber halten und auf Atmung achten."
  },
  {
    "id": "dog_aussie",
    "title": "Australian Shepherd",
    "species": "DOG",
    "breed": "Australian Shepherd",
    "sizeClass": "MEDIUM",
    "typicalWeightGrams": 22000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 375,
    "defaultDailyGrams": 310,
    "careHint": "MDR1-Empfindlichkeit bei Medikamenten tierärztlich abklären."
  },
  {
    "id": "dog_poodle",
    "title": "Zwerg-/Kleinpudel",
    "species": "DOG",
    "breed": "Pudel",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 7500,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 365,
    "defaultDailyGrams": 145,
    "careHint": "Regelmäßige Fell- & Ohrenpflege; sehr lernfreudig."
  },
  {
    "id": "dog_chihuahua",
    "title": "Chihuahua",
    "species": "DOG",
    "breed": "Chihuahua",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 2600,
    "defaultFoodType": "Nassfutter",
    "defaultKcalPer100g": 105,
    "defaultDailyGrams": 160,
    "careHint": "Zahnpflege sehr wichtig; Schutz vor Unterkühlung."
  },
  {
    "id": "dog_mix_m",
    "title": "Mischlingshund (Mittel)",
    "species": "DOG",
    "breed": "Mischling",
    "sizeClass": "MEDIUM",
    "typicalWeightGrams": 18000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 365,
    "defaultDailyGrams": 260,
    "careHint": "Individuelles Zielgewicht mit Tierarzt über BCS (4–5/9) festlegen."
  },
  {
    "id": "dog_bernese",
    "title": "Berner Sennenhund",
    "species": "DOG",
    "breed": "Berner Sennenhund",
    "sizeClass": "GIANT",
    "typicalWeightGrams": 46000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 360,
    "defaultDailyGrams": 520,
    "careHint": "Großrasse: langsame Fütterung gegen Magendrehung, Gelenk-Check."
  },
  {
    "id": "dog_jack",
    "title": "Jack Russell Terrier",
    "species": "DOG",
    "breed": "Jack Russell Terrier",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 7000,
    "defaultFoodType": "Trockenfutter",
    "defaultKcalPer100g": 370,
    "defaultDailyGrams": 140,
    "careHint": "Viel Bewegung & Kopfarbeit; Zähne & Krallen prüfen."
  },
  {
    "id": "rab_zwerg",
    "title": "Zwergkaninchen",
    "species": "RABBIT",
    "breed": "Zwergkaninchen",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 1800,
    "defaultFoodType": "Heu & Frischfutter",
    "defaultKcalPer100g": 75,
    "defaultDailyGrams": 180,
    "careHint": "Heu immer frei verfügbar; Myxomatose & RHD1/2 jährlich impfen!"
  },
  {
    "id": "rab_widder",
    "title": "Zwergwidder",
    "species": "RABBIT",
    "breed": "Zwergwidder",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 2100,
    "defaultFoodType": "Heu & Frischfutter",
    "defaultKcalPer100g": 75,
    "defaultDailyGrams": 200,
    "careHint": "Schlappohren regelmäßig kontrollieren; auf Zahnwachstum achten."
  },
  {
    "id": "gp_glatt",
    "title": "Meerschweinchen",
    "species": "GUINEA_PIG",
    "breed": "Glatthaar / Mix",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 1050,
    "defaultFoodType": "Heu & Gemüse",
    "defaultKcalPer100g": 65,
    "defaultDailyGrams": 140,
    "careHint": "Vitamin-C-Bedarf über Frischfutter; wöchentliches Wiegen sehr wichtig!"
  },
  {
    "id": "bird_welli",
    "title": "Wellensittich",
    "species": "BIRD",
    "breed": "Wellensittich",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 42,
    "defaultFoodType": "Körner & Frischkost",
    "defaultKcalPer100g": 330,
    "defaultDailyGrams": 8,
    "careHint": "Vogelkundigen Tierarzt hinterlegen; auf Gefieder & Kot achten."
  },
  {
    "id": "bird_nymphe",
    "title": "Nymphensittich",
    "species": "BIRD",
    "breed": "Nymphensittich",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 95,
    "defaultFoodType": "Saaten & Frischkost",
    "defaultKcalPer100g": 330,
    "defaultDailyGrams": 15,
    "careHint": "Staubarmes Umfeld, Freiflug & regelmäßige Gewichtskontrolle."
  },
  {
    "id": "rep_tortoise",
    "title": "Griechische Landschildkröte",
    "species": "REPTILE",
    "breed": "Testudo hermanni",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 650,
    "defaultFoodType": "Wildkräuter",
    "defaultKcalPer100g": 45,
    "defaultDailyGrams": 35,
    "careHint": "UVB-Licht, Winterstarre-Gewichtskontrolle & Kotprobe vor Starre."
  },
  {
    "id": "ferret_std",
    "title": "Frettchen",
    "species": "FERRET",
    "breed": "Frettchen",
    "sizeClass": "SMALL",
    "typicalWeightGrams": 1100,
    "defaultFoodType": "Fleisch / Spezialfutter",
    "defaultKcalPer100g": 210,
    "defaultDailyGrams": 110,
    "careHint": "Staupe- & Tollwut-Impfung prüfen; hoher Stoffwechsel."
  },
  {
    "id": "horse_wb",
    "title": "Warmblut / Freizeitpferd",
    "species": "HORSE",
    "breed": "Warmblut",
    "sizeClass": "GIANT",
    "typicalWeightGrams": 550000,
    "defaultFoodType": "Heu & Mineralfutter",
    "defaultKcalPer100g": 190,
    "defaultDailyGrams": 9500,
    "careHint": "Tetanus/Influenza/Herpes-Impfungen, Hufschmied- & Zahnintervalle."
  }
];

export const vaccineTemplates = [
  {
    "species": "DOG",
    "vaccineName": "SHP (Staupe, Hepatitis, Parvovirose)",
    "isCore": true,
    "defaultIntervalMonths": 36,
    "guidance": "Core-Impfung (STIKO Vet Orientierung): nach Grundimmunisierung meist alle 3 Jahre."
  },
  {
    "species": "DOG",
    "vaccineName": "Leptospirose (L4)",
    "isCore": true,
    "defaultIntervalMonths": 12,
    "guidance": "Core-Impfung: jährliche Auffrischung (besonders bei Pfützen-/Gewässerkontakt)."
  },
  {
    "species": "DOG",
    "vaccineName": "Tollwut (T)",
    "isCore": true,
    "defaultIntervalMonths": 36,
    "guidance": "Pflicht für EU-Auslandsreisen; Intervall gemäß Impfstoff-Eintrag im EU-Ausweis (meist 3 Jahre)."
  },
  {
    "species": "DOG",
    "vaccineName": "Zwingerhusten (Pi / Bb)",
    "isCore": false,
    "defaultIntervalMonths": 12,
    "guidance": "Non-Core: sinnvoll bei Hundeschule, Pension oder viel Hundekontakt."
  },
  {
    "species": "DOG",
    "vaccineName": "Borreliose / Leishmaniose",
    "isCore": false,
    "defaultIntervalMonths": 12,
    "guidance": "Non-Core: regional oder bei Süd-/Mittelmeerreisen tierärztlich abwägen."
  },
  {
    "species": "CAT",
    "vaccineName": "RCP (Katzenschnupfen & Katzenseuche)",
    "isCore": true,
    "defaultIntervalMonths": 12,
    "guidance": "Core-Impfung: Katzenseuche (P) oft alle 3 Jahre, Schnupfen (RC) je nach Risiko 1–3 Jahre."
  },
  {
    "species": "CAT",
    "vaccineName": "Tollwut (Freigänger / Reise)",
    "isCore": false,
    "defaultIntervalMonths": 36,
    "guidance": "Empfohlen für Freigänger und Pflicht für EU-Auslandsreisen."
  },
  {
    "species": "CAT",
    "vaccineName": "FeLV (Katzenleukämie)",
    "isCore": false,
    "defaultIntervalMonths": 12,
    "guidance": "Non-Core: vor allem für Freigänger nach vorherigem FeLV-Test."
  },
  {
    "species": "RABBIT",
    "vaccineName": "Myxomatose + RHD1 + RHD2 (Kombi)",
    "isCore": true,
    "defaultIntervalMonths": 12,
    "guidance": "Core-Impfung auch für Wohnungskaninchen (Übertragung über Mücken & Grünfutter)."
  },
  {
    "species": "FERRET",
    "vaccineName": "Staupe",
    "isCore": true,
    "defaultIntervalMonths": 12,
    "guidance": "Core-Impfung für Frettchen; jährliche Auffrischung nach Herstellerangabe."
  },
  {
    "species": "FERRET",
    "vaccineName": "Tollwut",
    "isCore": false,
    "defaultIntervalMonths": 12,
    "guidance": "Pflicht für EU-Auslandsreisen."
  },
  {
    "species": "HORSE",
    "vaccineName": "Tetanus",
    "isCore": true,
    "defaultIntervalMonths": 24,
    "guidance": "Core-Impfung: nach Grundimmunisierung meist alle 2–3 Jahre."
  },
  {
    "species": "HORSE",
    "vaccineName": "Equine Influenza",
    "isCore": true,
    "defaultIntervalMonths": 6,
    "guidance": "Core-Impfung: je nach Turnier-/Stallvorgabe alle 6–12 Monate."
  },
  {
    "species": "HORSE",
    "vaccineName": "Equines Herpesvirus (EHV-1/4)",
    "isCore": false,
    "defaultIntervalMonths": 6,
    "guidance": "Sinnvoll in größeren Ställen; Intervall alle 6 Monate."
  }
];

export const parasiteTemplates = [
  {
    "species": "DOG",
    "parasiteType": "TICKS",
    "defaultProductHint": "Zecken- & Flohschutz",
    "form": "Kautablette / Spot-on",
    "intervalDays": 30,
    "guidance": "Während Zeckensaison (März–Nov, mild auch ganzjährig) regelmäßig erneuern."
  },
  {
    "species": "DOG",
    "parasiteType": "WORMS",
    "defaultProductHint": "Entwurmung / Kotprobe",
    "form": "Tablette / 3-Tage-Kotprobe",
    "intervalDays": 90,
    "guidance": "Je nach Risikoprofil (ESCCAP-Orientierung) alle 1–3 Monate oder per Kotprobe."
  },
  {
    "species": "DOG",
    "parasiteType": "HEARTWORM",
    "defaultProductHint": "Reiseprophylaxe (Südeuropa)",
    "form": "Spot-on / Tablette",
    "intervalDays": 30,
    "guidance": "Vor und nach Mittelmeerreisen Sandmücken- & Herzwurmschutz mit Tierarzt planen."
  },
  {
    "species": "CAT",
    "parasiteType": "WORMS",
    "defaultProductHint": "Entwurmung (Freigänger / Wohnung)",
    "form": "Tablette / Spot-on",
    "intervalDays": 90,
    "guidance": "Freigänger häufiger (oft 1–3 Mon.), Wohnungskatzen seltener oder per Kotprobe."
  },
  {
    "species": "CAT",
    "parasiteType": "TICKS",
    "defaultProductHint": "Zecken- & Flohschutz (Katze)",
    "form": "Spot-on (katzengeeignet!)",
    "intervalDays": 30,
    "guidance": "WICHTIG: Niemals Permethrin-Hundepräparate bei Katzen anwenden (Lebensgefahr!)."
  },
  {
    "species": "CAT",
    "parasiteType": "MITES",
    "defaultProductHint": "Ohrmilben-Kontrolle",
    "form": "Kontrolle / Tropfen",
    "intervalDays": 60,
    "guidance": "Bei häufigem Kopfschütteln oder dunklem Ohrenschmalz tierärztlich prüfen."
  },
  {
    "species": "RABBIT",
    "parasiteType": "WORMS",
    "defaultProductHint": "Kotprobe (Kokzidien / Würmer)",
    "form": "3-Tage-Sammelkotprobe",
    "intervalDays": 180,
    "guidance": "Vor Impfungen oder bei weichem Kot beim Tierarzt prüfen lassen."
  }
];

export const defaultChecklists = [
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Zeckenzange / Zeckenhaken"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Digitales Fieberthermometer (mit Gleitgel)"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Sterile Kompressen, Mullbinden & selbsthaftende Bandage"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Wunddesinfektion (tiergeeignet, alkoholfrei)"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Physiologische Kochsalzlösung (Augen/Wunden spülen)"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Einmalspritzen ohne Nadel (für Wasser/Medikamente)"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Krallenschere & stumpfe Verbandschere"
  },
  {
    "groupKey": "HAUSAPOTHEKE",
    "title": "Notfallnummern Tierarzt & 24h-Tierklinik griffbereit"
  },
  {
    "groupKey": "TIERARZTBESUCH",
    "title": "Impfpass / EU-Heimtierausweis mitnehmen"
  },
  {
    "groupKey": "TIERARZTBESUCH",
    "title": "Aktuelle Medikamentenliste & Futterinfos bereithalten"
  },
  {
    "groupKey": "TIERARZTBESUCH",
    "title": "Symptome-Zeitlinie & Fotos/Videos aus TierAkte zeigen"
  },
  {
    "groupKey": "TIERARZTBESUCH",
    "title": "Transportbox sichern / Leine & Maulkorb (falls nötig)"
  },
  {
    "groupKey": "TIERARZTBESUCH",
    "title": "Rechnung direkt nach Besuch mit TierAkte-OCR scannen"
  },
  {
    "groupKey": "SITTER",
    "title": "Sitter-Übergabeplan aus TierAkte teilen"
  },
  {
    "groupKey": "SITTER",
    "title": "Futter, Leckerlis & genaue Gramm-Angaben bereitstellen"
  },
  {
    "groupKey": "SITTER",
    "title": "Medikamente mit Dosierungsplan & Ersatzvorrat legen"
  },
  {
    "groupKey": "SITTER",
    "title": "Haustierarzt + Vollmacht für Notfallbehandlung hinterlegen"
  },
  {
    "groupKey": "SITTER",
    "title": "Chipnummer & TASSO/FINDEFIX-Daten sichtbar bereitlegen"
  },
  {
    "groupKey": "NEUZUGANG",
    "title": "Mikrochip beim Tierarzt auslesen & bei TASSO/FINDEFIX melden"
  },
  {
    "groupKey": "NEUZUGANG",
    "title": "Erst-Checkup, Impfstatus & Parasitenplan anlegen"
  },
  {
    "groupKey": "NEUZUGANG",
    "title": "Giftpflanzen & giftige Lebensmittel in der Wohnung prüfen"
  },
  {
    "groupKey": "NEUZUGANG",
    "title": "Kranken-/OP-Versicherung & ggf. Hundehaftpflicht/Steuer klären"
  },
  {
    "groupKey": "SILVESTER",
    "title": "Hund doppelt sichern (Geschirr + Halsband) ab 28.12."
  },
  {
    "groupKey": "SILVESTER",
    "title": "Freigänger-Katzen rechtzeitig im Haus behalten"
  },
  {
    "groupKey": "SILVESTER",
    "title": "Rückzugsort abdunkeln, ruhige Geräuschkulisse vorbereiten"
  },
  {
    "groupKey": "SILVESTER",
    "title": "Chip-Registrierung & Notfall-Steckbrief aktualisieren"
  }
];

export const checklistGroupLabels = {
  "HAUSAPOTHEKE": "Tier-Hausapotheke",
  "TIERARZTBESUCH": "Vor dem Tierarztbesuch",
  "SITTER": "Urlaubs- & Sitter-Übergabe",
  "NEUZUGANG": "Neuzugang / Welpe / Kitten",
  "SILVESTER": "Silvester & Stress-Schutz"
};

export const toxicItems = [
  {
    "id": "food_choco",
    "name": "Schokolade & Kakao",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Theobromin & Koffein",
    "symptoms": "Erbrechen, Durchfall, Herzrasen, Zittern, Krampfanfälle.",
    "immediateAction": "Sofort Tierarzt anrufen; Kakaogehalt & Grammzahl im Theobromin-Rechner prüfen."
  },
  {
    "id": "food_xylitol",
    "name": "Xylit / Birkenzucker (E967)",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "FERRET"
    ],
    "toxicCompound": "Xylitol (starker Insulin-Ausstoß)",
    "symptoms": "Schwere Unterzuckerung binnen 30–60 Min., Schwäche, Krämpfe, Leberschaden.",
    "immediateAction": "SOFORT Notdienst / Tierklinik! Auch zuckerfreie Kaugummis & Backwaren prüfen."
  },
  {
    "id": "food_grapes",
    "name": "Weintrauben & Rosinen",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "FERRET"
    ],
    "toxicCompound": "Weinsäure / unbekannter Faktor",
    "symptoms": "Erbrechen, Apathie, akutes Nierenversagen (schon kleine Mengen kritisch!).",
    "immediateAction": "Sofort Tierarzt kontaktieren; niemals abwarten."
  },
  {
    "id": "food_onion",
    "name": "Zwiebeln, Lauch & Schnittlauch",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "N-Propyldisulfid / Allium-Sulfide",
    "symptoms": "Blutarmut (Hämolyse), blasse Schleimhäute, dunkler Urin, Schwäche (oft verzögert).",
    "immediateAction": "Tierarzt anrufen — gilt roh, gekocht, gebraten und als Pulver!"
  },
  {
    "id": "food_garlic",
    "name": "Knoblauch & Bärlauch",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Allium-Sulfide (konzentrierter als Zwiebel)",
    "symptoms": "Magen-Darm-Reizung, Schädigung roter Blutkörperchen, Schwäche.",
    "immediateAction": "Tierärztlich abklären, besonders bei Katzen und kleinen Hunden."
  },
  {
    "id": "food_macadamia",
    "name": "Macadamianüsse",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG"
    ],
    "toxicCompound": "Unbekanntes Toxin",
    "symptoms": "Schwäche der Hinterbeine, Zittern, Erbrechen, Fieber nach 6–12 Std.",
    "immediateAction": "Tierarzt anrufen; Ruhe & Kühlung bis zur Untersuchung."
  },
  {
    "id": "food_avocado",
    "name": "Avocado (Kern, Schale, Frucht)",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "BIRD",
      "RABBIT",
      "GUINEA_PIG",
      "HORSE",
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Persin & hoher Fettgehalt",
    "symptoms": "Bei Vögeln & Kleintieren oft tödlich (Herz/Atemnot); bei Hund/Katze Erbrechen/Pankreatitis.",
    "immediateAction": "Bei Vögeln/Kleintieren SOFORT Notdienst; bei Hund/Katze Tierarzt fragen."
  },
  {
    "id": "food_caffeine",
    "name": "Kaffee, Tee, Energy-Drinks",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Koffein & Methylxanthine",
    "symptoms": "Unruhe, Hecheln, Herzrasen, Bluthochdruck, Krampfanfälle.",
    "immediateAction": "Sofort Tierarzt kontaktieren; aufgenommene Menge schätzen."
  },
  {
    "id": "food_alcohol",
    "name": "Alkohol & roher Hefeteig",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Ethanol (entsteht auch im Magen bei Hefeteig)",
    "symptoms": "Taumeln, Unterkühlung, Atemdepression, schmerzhafte Magenaufgasung.",
    "immediateAction": "Sofort Notdienst! Roher Hefeteig gast weiter auf."
  },
  {
    "id": "food_raw_pork",
    "name": "Rohes Schweine- & Wildschweinfleisch",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "FERRET"
    ],
    "toxicCompound": "Aujeszky-Virus (Pseudowut)",
    "symptoms": "Heftiger Juckreiz, neurologische Ausfälle — verläuft bei Infektion tödlich.",
    "immediateAction": "Niemals roh verfüttern; nur gut durchgegart (> 60 °C Kerntemperatur)."
  },
  {
    "id": "food_stone_fruit",
    "name": "Obstkerne (Kirsche, Pflaume, Pfirsich, Apfel)",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Amygdalin (Blausäure) & Darmverschluss",
    "symptoms": "Erbrechen, Atemnot, erweiterte Pupillen; große Kerne blockieren den Darm.",
    "immediateAction": "Bei zerknackten Kernen oder großen verschluckten Kernen Tierarzt anrufen."
  },
  {
    "id": "food_green_potato",
    "name": "Rohe/grüne Kartoffeln & grüne Tomaten",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Solanin",
    "symptoms": "Speicheln, Erbrechen, Durchfall, Benommenheit, Herzrhythmusstörung.",
    "immediateAction": "Unreifes Nachtschattengewächs entfernen; bei Symptomen zum Tierarzt."
  },
  {
    "id": "food_nutmeg",
    "name": "Muskatnuss",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Myristicin",
    "symptoms": "Desorientierung, Zittern, Krampfanfälle, Bauchschmerzen.",
    "immediateAction": "Bei Aufnahme größerer Mengen (z. B. Gebäck) Tierarzt kontaktieren."
  },
  {
    "id": "food_salt",
    "name": "Stark salzige Speisen / Salzteig / Meerwasser",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Natrium-Überschuss (Kochsalzvergiftung)",
    "symptoms": "Extremer Durst, Erbrechen, Zittern, Hirnödem, Krämpfe.",
    "immediateAction": "SOFORT Tierarzt! Wasser nur in kleinen Schlucken anbieten."
  },
  {
    "id": "food_cooked_bones",
    "name": "Gekochte Geflügel- & Röhrenknochen",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Splittergefahr (mechanisch)",
    "symptoms": "Würgen, blutiger Kot, Bauchschmerzen, Darmperforation.",
    "immediateAction": "Kein Erbrechen auslösen! Bei Würgen oder Bauchschmerz sofort Tierarzt."
  },
  {
    "id": "food_milk",
    "name": "Kuhmilch & Sahne (Laktose)",
    "category": "FOOD",
    "severity": "IRRITANT",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Laktose (Laktasemangel bei erwachsenen Tieren)",
    "symptoms": "Durchfall, Blähungen, Bauchkrämpfe.",
    "immediateAction": "Absetzen, frisches Wasser bereitstellen; bei anhaltendem Durchfall Tierarzt."
  },
  {
    "id": "food_walnut_mold",
    "name": "Unreife / schimmelige Walnüsse",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "HORSE"
    ],
    "toxicCompound": "Roquefortin C (Schimmelpilztoxin)",
    "symptoms": "Starkes Zittern, Krampfanfälle, Erbrechen.",
    "immediateAction": "Sofort Tierarzt kontaktieren; Garten im Herbst absuchen."
  },
  {
    "id": "food_rhubarb",
    "name": "Rhabarber (besonders Blätter)",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Oxalsäure",
    "symptoms": "Speicheln, Erbrechen, Durchfall, Nierenbelastung.",
    "immediateAction": "Tierarzt anrufen, besonders bei Aufnahme von Blättern."
  },
  {
    "id": "food_hops",
    "name": "Hopfen (Bierbrauen / Garten)",
    "category": "FOOD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG"
    ],
    "toxicCompound": "Hopfenharze (maligne Hyperthermie)",
    "symptoms": "Extrem schnelles Fieber (> 40,5 °C), Hecheln, Herzrasen.",
    "immediateAction": "SOFORT Tierklinik! Kühlung auf dem Weg beginnen."
  },
  {
    "id": "food_blue_cheese",
    "name": "Schimmelkäse & verdorbene Lebensmittel",
    "category": "FOOD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Mykotoxine / Roquefortin",
    "symptoms": "Erbrechen, Zittern, Krämpfe, Fieber.",
    "immediateAction": "Bei Zittern oder Erbrechen umgehend Tierarzt anrufen."
  },
  {
    "id": "plant_lily",
    "name": "Lilien (alle echten Lilienarten)",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "CAT"
    ],
    "toxicCompound": "Nierentoxische Verbindungen (auch Blütenstaub & Vasenwasser!)",
    "symptoms": "Erbrechen, Speicheln, akutes Nierenversagen innerhalb 24–72 Std.",
    "immediateAction": "NOTFALL bei Katzen! Selbst abgeleckter Pollen erfordert sofortige Tierklinik."
  },
  {
    "id": "plant_dieffenbachia",
    "name": "Dieffenbachia (Schweigrohr)",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Calciumoxalat-Nadeln",
    "symptoms": "Starkes Brennen im Maul, Schwellung der Zunge, Atemnot, Speicheln.",
    "immediateAction": "Maul vorsichtig mit Wasser spülen, sofort Tierarzt bei Schwellung."
  },
  {
    "id": "plant_poinsettia",
    "name": "Weihnachtsstern",
    "category": "PLANT",
    "severity": "IRRITANT",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Diterpene im Milchsaft",
    "symptoms": "Speicheln, Schleimhautreizung, Erbrechen, Durchfall.",
    "immediateAction": "Meist mild, bei starkem Erbrechen oder Kleintieren Tierarzt fragen."
  },
  {
    "id": "plant_ivy",
    "name": "Efeu (Hedera helix)",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Triterpensaponine",
    "symptoms": "Erbrechen, Durchfall, Bauchkrämpfe, Unruhe.",
    "immediateAction": "Bei Aufnahme von Blättern/Beeren tierärztlich abklären."
  },
  {
    "id": "plant_oleander",
    "name": "Oleander",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET",
      "HORSE"
    ],
    "toxicCompound": "Herzglykoside (Oleandrin)",
    "symptoms": "Herzrhythmusstörungen, Erbrechen, Kreislaufkollaps.",
    "immediateAction": "SOFORT Notdienst! Alle Pflanzenteile sind hochgiftig."
  },
  {
    "id": "plant_yew",
    "name": "Eibe (Taxus baccata)",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET",
      "HORSE"
    ],
    "toxicCompound": "Taxin-Alkaloide",
    "symptoms": "Plötzlicher Kreislaufstillstand, Krämpfe, Atemnot.",
    "immediateAction": "AKUTER NOTFALL! Schon wenige Nadeln können tödlich sein."
  },
  {
    "id": "plant_lily_valley",
    "name": "Maiglöckchen",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Herzglykoside (Convallatoxin)",
    "symptoms": "Erbrechen, verlangsamter/unregelmäßiger Puls, Kollaps.",
    "immediateAction": "SOFORT Notdienst / Tierklinik."
  },
  {
    "id": "plant_tulip",
    "name": "Tulpen, Narzissen & Hyazinthen (v. a. Zwiebeln)",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Tuliposide / Lycorin",
    "symptoms": "Starkes Speicheln, Erbrechen, Durchfall, bei Zwiebeln Herz-/Kreislaufprobleme.",
    "immediateAction": "Bei gefressenen Blumenzwiebeln sofort Tierarzt kontaktieren."
  },
  {
    "id": "plant_monstera",
    "name": "Monstera & Philodendron",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Unlösliche Calciumoxalat-Kristalle",
    "symptoms": "Maulschmerz, Pfotenreiben am Maul, Speicheln, Erbrechen.",
    "immediateAction": "Pflanze sichern, Wasser anbieten, bei Atem-/Schluckproblemen Tierarzt."
  },
  {
    "id": "plant_aloe",
    "name": "Aloe Vera (Blattrinde)",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Aloin / Saponine",
    "symptoms": "Erbrechen, wässriger Durchfall, Zittern, verfärbter Urin.",
    "immediateAction": "Tierärztlich abklären, ausreichend Flüssigkeit sichern."
  },
  {
    "id": "plant_sago_palm",
    "name": "Palmfarn (Cycas revoluta)",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Cycasin",
    "symptoms": "Schweres Erbrechen, blutiger Durchfall, akutes Leberversagen.",
    "immediateAction": "SOFORT Tierklinik! Samen und Wedel sind hochgiftig."
  },
  {
    "id": "plant_azalea",
    "name": "Azalee & Rhododendron",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET",
      "HORSE"
    ],
    "toxicCompound": "Grayanotoxine",
    "symptoms": "Speicheln, Erbrechen, Schwäche, Blutdruckabfall, Herzstörung.",
    "immediateAction": "Sofort Tierarzt / Notdienst kontaktieren."
  },
  {
    "id": "plant_foxglove",
    "name": "Fingerhut (Digitalis)",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET",
      "HORSE"
    ],
    "toxicCompound": "Digitalis-Herzglykoside",
    "symptoms": "Herzrhythmusstörungen, Erbrechen, Zittern, Kollaps.",
    "immediateAction": "SOFORT Tierklinik!"
  },
  {
    "id": "plant_ficus",
    "name": "Birkenfeige (Ficus benjamina)",
    "category": "PLANT",
    "severity": "IRRITANT",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "BIRD"
    ],
    "toxicCompound": "Harze & Furocumarine im Milchsaft",
    "symptoms": "Erbrechen, Durchfall, Haut-/Schleimhautreizung.",
    "immediateAction": "Pflanze unzugänglich stellen; bei Symptomen Tierarzt fragen."
  },
  {
    "id": "plant_autumn_crocus",
    "name": "Herbstzeitlose (v. a. im Heu!)",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "HORSE",
      "RABBIT",
      "GUINEA_PIG",
      "DOG"
    ],
    "toxicCompound": "Colchicin",
    "symptoms": "Schwerer blutiger Durchfall, Kreislaufversagen, Organschäden.",
    "immediateAction": "SOFORT Tierklinik! Heu immer kontrollieren."
  },
  {
    "id": "plant_ragwort",
    "name": "Jakobskreuzkraut",
    "category": "PLANT",
    "severity": "LETHAL",
    "affectedSpecies": [
      "HORSE",
      "RABBIT",
      "GUINEA_PIG"
    ],
    "toxicCompound": "Pyrrolizidinalkaloide",
    "symptoms": "Schleichende bis akute schwere Leberschädigung.",
    "immediateAction": "Weide & Heu strikt freihalten; bei Verdacht Tierarzt hinzuziehen."
  },
  {
    "id": "plant_peace_lily",
    "name": "Einblatt (Spathiphyllum)",
    "category": "PLANT",
    "severity": "TOXIC",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Calciumoxalat-Kristalle",
    "symptoms": "Reizung in Maul & Rachen, Speicheln, Schluckbeschwerden.",
    "immediateAction": "Aus Reichweite stellen; bei Atemnot sofort Tierarzt."
  },
  {
    "id": "hh_permethrin",
    "name": "Permethrin (Hunde-Spot-on bei KATZEN!)",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "CAT"
    ],
    "toxicCompound": "Pyrethroide (Katzen fehlt Enzym zum Abbau)",
    "symptoms": "Starkes Zittern, Krampfanfälle, Speicheln, Überhitzung.",
    "immediateAction": "AKUTER NOTFALL! Sofort Tierklinik; auf dem Weg nicht warten."
  },
  {
    "id": "hh_paracetamol",
    "name": "Paracetamol (Human-Schmerzmittel)",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "CAT",
      "DOG"
    ],
    "toxicCompound": "Acetaminophen",
    "symptoms": "Bei Katzen schon Mini-Dosis tödlich! Braune/blaue Schleimhäute, Gesichtsschwellung, Leberschaden.",
    "immediateAction": "SOFORT Tierklinik! Niemals Human-Schmerzmittel geben."
  },
  {
    "id": "hh_ibuprofen",
    "name": "Ibuprofen, Diclofenac & Aspirin",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "NSAIDs (Humanpräparate)",
    "symptoms": "Magenblutungen, Geschwüre, akutes Nierenversagen, Erbrechen.",
    "immediateAction": "SOFORT Tierarzt / Tierklinik; Packung mitnehmen."
  },
  {
    "id": "hh_antifreeze",
    "name": "Frostschutzmittel (Ethylenglykol)",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT",
      "RABBIT",
      "GUINEA_PIG",
      "FERRET"
    ],
    "toxicCompound": "Ethylenglykol (schmeckt süßlich!)",
    "symptoms": "Taumeln wie betrunken, Erbrechen, bald darauf tödliches Nierenversagen.",
    "immediateAction": "JEDE MINUTE ZÄHLT! Sofort in die Tierklinik (Gegenmittel nur früh wirksam)."
  },
  {
    "id": "hh_rat_poison",
    "name": "Ratten- & Mäusegift (Cumarine)",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Blutgerinnungshemmer",
    "symptoms": "Oft erst nach 2–5 Tagen: blasse Schleimhäute, Nasenbluten, Schwäche, blaue Flecken.",
    "immediateAction": "Sofort Tierarzt (Packung/Foto mitnehmen — Vitamin K1 als Therapie)."
  },
  {
    "id": "hh_slug_pellets",
    "name": "Schneckenkorn (Metaldehyd)",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Metaldehyd",
    "symptoms": "Heftiges Zittern, Krämpfe, starkes Speicheln, Fieber binnen 1–3 Std.",
    "immediateAction": "SOFORT Tierklinik! Blaue Körner im Garten meiden."
  },
  {
    "id": "hh_essential_oils",
    "name": "Ätherische Öle (Teebaumöl, Eukalyptus, Pfefferminz)",
    "category": "HOUSEHOLD",
    "severity": "TOXIC",
    "affectedSpecies": [
      "CAT",
      "BIRD",
      "DOG"
    ],
    "toxicCompound": "Terpene & Phenole",
    "symptoms": "Speicheln, Taumeln, Leberschaden, Atemnot (v. a. Katzen & Vögel).",
    "immediateAction": "Duftdiffuser ausschalten, Fell abwaschen, Tierarzt anrufen."
  },
  {
    "id": "hh_batteries",
    "name": "Knopfzellen & Batterien",
    "category": "HOUSEHOLD",
    "severity": "LETHAL",
    "affectedSpecies": [
      "DOG",
      "CAT"
    ],
    "toxicCompound": "Verätzung & Stromfluss in Speiseröhre/Magen",
    "symptoms": "Speicheln, Würgen, Futterverweigerung, innere Verätzungen.",
    "immediateAction": "Kein Erbrechen auslösen! Sofort Tierklinik (Röntgen)."
  }
];

export const emergencyGuides = [
  {
    "id": "em_bloat",
    "title": "Verdacht auf Magendrehung (Hund)",
    "urgency": "AKUTER NOTFALL — Minuten zählen!",
    "warningSigns": "Unproduktives Würgen ohne Erbrechen, rasch aufgeblähter harter Bauch, starke Unruhe, Hecheln, blasse Schleimhäute.",
    "doSteps": [
      "Sofort nächste 24h-Tierklinik anrufen und voranmelden.",
      "Hund ruhig halten, möglichst tragen oder langsam ins Auto helfen.",
      "Keine Zeit verlieren — nur eine Not-OP rettet das Leben."
    ],
    "dontSteps": [
      "Kein Futter, kein Wasser und keine Medikamente geben.",
      "Nicht auf Besserung warten."
    ],
    "whenToClinic": "Sofort, ohne Verzögerung — auch nachts!"
  },
  {
    "id": "em_cat_urinary",
    "title": "Harnabsatzstörung / Verstopfte Harnröhre (Kater!)",
    "urgency": "AKUTER NOTFALL — Lebensgefahr binnen 24 Std.!",
    "warningSigns": "Häufiges Pressen im Katzenklo ohne oder mit nur wenigen Tropfen Urin, Jammern, Lecken im Genitalbereich, Apathie, Erbrechen.",
    "doSteps": [
      "Sofort Tierarzt oder Notdienst aufsuchen.",
      "Beobachten, wann zuletzt normal Urin abgesetzt wurde."
    ],
    "dontSteps": [
      "Nicht bis morgen warten — ein Harnstau führt rasch zu Nierenversagen & Herzstillstand.",
      "Nicht auf den Bauch drücken."
    ],
    "whenToClinic": "Sofort am selben Tag / Notdienst!"
  },
  {
    "id": "em_heatstroke",
    "title": "Hitzschlag / Überhitzung",
    "urgency": "AKUTER NOTFALL",
    "warningSigns": "Extremes Hecheln, dunkelrote oder blasse Zunge, Taumeln, Erbrechen, Körpertemperatur > 40,5 °C, Bewusstlosigkeit.",
    "doSteps": [
      "Sofort in den Schatten / kühlen Raum bringen.",
      "Mit KÜHLEM (nicht eiskaltem!) Wasser von Pfoten und Beinen her langsam kühlen.",
      "Kleine Schlucke Wasser anbieten, wenn Tier bei Bewusstsein ist.",
      "Sofort Tierarzt / Klinik anfahren."
    ],
    "dontSteps": [
      "Kein Eiswasser und keine nassen Handtücher über den Rücken legen (Hitzestau!)."
    ],
    "whenToClinic": "Sofort — auch wenn das Tier wieder aufsteht (Folgeschäden möglich)."
  },
  {
    "id": "em_poison",
    "title": "Verdacht auf Vergiftung",
    "urgency": "AKUTER NOTFALL",
    "warningSigns": "Plötzliches Erbrechen, starkes Speicheln, Zittern, Krämpfe, blasse Schleimhäute, Pupillenveränderung, Taumeln.",
    "doSteps": [
      "Sofort Tierarzt/Notdienst anrufen.",
      "Verpackung, Pflanzenrest oder Erbrochenes (Probe/Foto) mitnehmen.",
      "Zeitpunkt & geschätzte Menge notieren."
    ],
    "dontSteps": [
      "NIEMALS eigenständig Erbrechen auslösen (z. B. kein Salzwasser, keine Milch!)."
    ],
    "whenToClinic": "Sofort — je früher, desto besser kann behandelt werden."
  },
  {
    "id": "em_breathing",
    "title": "Akute Atemnot / Maulatmung bei Katze",
    "urgency": "AKUTER NOTFALL",
    "warningSigns": "Hecheln/Maulatmung bei Katzen, blaue/blasse Zunge, gestreckter Hals, starke Flankenatmung, pfeifende Geräusche.",
    "doSteps": [
      "Absoluten Stress vermeiden, ruhig und kühl lagern.",
      "Transportbox offen von oben bestücken, sofort in die Tierklinik fahren."
    ],
    "dontSteps": [
      "Tier nicht festhalten oder zwingen, auf der Seite zu liegen."
    ],
    "whenToClinic": "Sofort Notdienst!"
  },
  {
    "id": "em_seizure",
    "title": "Krampfanfall / Epileptischer Anfall",
    "urgency": "DRINGEND / NOTFALL (> 3 Min. oder Serienanfälle)",
    "warningSigns": "Umfallen, steife Gliedmaßen, Ruderbewegungen, Speicheln, unkontrollierter Urin-/Kotabsatz.",
    "doSteps": [
      "Gefährliche Gegenstände wegräumen, Raum abdunkeln, Ruhe bewahren.",
      "Dauer auf der Uhr stoppen (wichtig für den Tierarzt!).",
      "Wenn sicher möglich, kurzes Video für den Tierarzt aufnehmen."
    ],
    "dontSteps": [
      "Niemals ins Maul fassen (unbewusste Bissgefahr!).",
      "Tier während des Anfalls nicht schütteln."
    ],
    "whenToClinic": "Sofort bei Dauer > 3 Minuten, mehreren Anfällen in 24 Std. oder Erst-Anfall."
  },
  {
    "id": "em_bleeding",
    "title": "Starke Blutung / Pfotenverletzung",
    "urgency": "DRINGEND",
    "warningSigns": "Stark blutende Schnittwunde (Glasscherbe), pulsierende Blutung, tief klaffende Wunde.",
    "doSteps": [
      "Sterile Kompresse fest auf die Wunde drücken.",
      "Bei Pfote: Polster zwischen die Zehen legen, Druckverband anlegen.",
      "Mit Kochsalzlösung nur oberflächlich spülen, Fremdkörper ggf. belassen."
    ],
    "dontSteps": [
      "Tief steckende Gegenstände (Glas/Ast) nicht selbst herausziehen.",
      "Keine alkoholhaltigen Sprays oder Salben in tiefe Wunden."
    ],
    "whenToClinic": "Sofort bei nicht stoppender Blutung oder klaffender Wunde (Nahtfenster ~6 Std.)."
  },
  {
    "id": "em_rabbit_gi",
    "title": "Fressunlust / Bauchgluckern bei Kaninchen & Meerschweinchen",
    "urgency": "AKUTER NOTFALL (Stopfdarm!)",
    "warningSigns": "Verweigert Lieblingsfutter, sitzt zusammengekauert, Zähneknirschen, keine oder winzige Köttel, harter Bauch.",
    "doSteps": [
      "Sofort kleintierkundigen Tierarzt / Notdienst kontaktieren.",
      "Warm halten (Untertemperatur prüfen), gewohntes Futter/Heu anbieten."
    ],
    "dontSteps": [
      "Niemals bis zum nächsten Tag warten! Zwangsernährung nur nach tierärztlichem Ausschluss eines Verschlusses."
    ],
    "whenToClinic": "Sofort nach wenigen Stunden Fressverweigerung!"
  },
  {
    "id": "em_tick",
    "title": "Zeckenbiss richtig versorgen",
    "urgency": "ROUTINE / BEOBACHTEN",
    "warningSigns": "Festgesaugte Zecke, ggf. kleine Rötung nach Entfernung.",
    "doSteps": [
      "Zecke mit Zeckenhaken/-karte hautnah greifen und langsam gerade herausziehen.",
      "Stelle desinfizieren und Datum in TierAkte notieren.",
      "Stelle 1–2 Wochen beobachten (Schwellung, Fieber, Lahmheit)."
    ],
    "dontSteps": [
      "Kein Öl, Kleber, Nagellack oder Alkohol auf die Zecke geben!",
      "Körper der Zecke nicht quetschen."
    ],
    "whenToClinic": "Bei Fieber, Apathie, Lahmheit oder stark entzündeter Bissstelle."
  },
  {
    "id": "em_eye",
    "title": "Augenverletzung / zugekniffenes Auge",
    "urgency": "DRINGEND (gleicher Tag)",
    "warningSigns": "Starkes Blinzeln, zugekniffenes Auge, Trübung, Rötung, Pfotenreiben am Auge.",
    "doSteps": [
      "Reiben verhindern (falls vorhanden Halskragen).",
      "Nur bei Staub/Sand vorsichtig mit steriler Kochsalzlösung spülen.",
      "Zeitnah zum Tierarzt (Hornhautverletzungen verschlimmern sich rasch)."
    ],
    "dontSteps": [
      "Kein Kamillentee (reizt & trocknet aus) und keine alten Augentropfen mit Kortison!"
    ],
    "whenToClinic": "Noch am selben Tag, bei sichtbarer Verletzung sofort."
  },
  {
    "id": "em_choking",
    "title": "Fremdkörper / Ersticken / Verschlucktes Spielzeug",
    "urgency": "AKUTER NOTFALL",
    "warningSigns": "Panisches Pfotenreiben am Maul, starkes Würgen, kein Ton/keine Luft, blaue Zunge.",
    "doSteps": [
      "Vorsichtig ins Maul schauen, nur gut sichtbare, greifbare Objekte entfernen.",
      "Sofort Tierklinik anrufen und losfahren."
    ],
    "dontSteps": [
      "Fäden (z. B. Geschenkband bei Katzen!) NIEMALS herausziehen — Darm-Einschnittgefahr!"
    ],
    "whenToClinic": "Sofort Notdienst!"
  },
  {
    "id": "em_insect",
    "title": "Insektenstich (Biene / Wespe)",
    "urgency": "JE NACH ORT DRINGEND",
    "warningSigns": "Lokale Schwellung an Pfote/Schnauze; NOTFALL bei Stich im Maul/Rachen, Atemnot oder Quaddeln am ganzen Körper.",
    "doSteps": [
      "Bienenstachel vorsichtig seitlich abschaben (nicht quetschen).",
      "Stelle mit eingewickeltem Kühlpack sanft kühlen.",
      "Bei Stich im Maul/Hals oder allergischer Reaktion sofort zum Tierarzt."
    ],
    "dontSteps": [
      "Keine Human-Antihistaminika ohne tierärztliche Anweisung."
    ],
    "whenToClinic": "Sofort bei Stich im Maul/Rachen, Gesichtsschwellung oder Atemnot."
  },
  {
    "id": "em_vomit_diarrhea",
    "title": "Erbrechen & Durchfall",
    "urgency": "BEOBACHTEN BIS DRINGEND",
    "warningSigns": "Wiederholtes Erbrechen, wässriger oder blutiger Kot, Fieber, Apathie, eingefallene Augen.",
    "doSteps": [
      "Trinkverhalten beobachten (kleine Portionen Wasser).",
      "Häufigkeit, Aussehen und Zeitpunkte im TierAkte-Tagebuch festhalten.",
      "Bei Welpen, Kitten, Senioren oder Blut im Kot sofort zum Tierarzt."
    ],
    "dontSteps": [
      "Katzen niemals länger als 24 Std. hungern lassen (Leber-Risiko!)."
    ],
    "whenToClinic": "Sofort bei Blut, Apathie, Welpen/Kitten oder Anhalten > 24 Stunden."
  },
  {
    "id": "em_hypothermia",
    "title": "Unterkühlung (Kälte / Nässe / Schock)",
    "urgency": "DRINGEND",
    "warningSigns": "Starkes Zittern (oder Aufhören des Zitterns!), kalte Pfoten/Ohren, Temperatur < 37,5 °C, Apathie.",
    "doSteps": [
      "Trocken rubbeln, in vorgewärmte Decken hüllen.",
      "Wärmflasche gut in Handtuch wickeln (Verbrennungsgefahr vermeiden).",
      "Langsam aufwärmen und Tierarzt kontaktieren."
    ],
    "dontSteps": [
      "Kein heißes Bad und keinen heißen Föhn direkt ans Tier!"
    ],
    "whenToClinic": "Sofort bei Apathie, Temperatur < 37,0 °C oder nach Unfall/Einbruch ins Eis."
  },
  {
    "id": "em_shock",
    "title": "Unfall / Sturz / Kreislaufschock",
    "urgency": "AKUTER NOTFALL",
    "warningSigns": "Blasse/weiße Schleimhäute, rasender schwacher Puls, schnelle flache Atmung, kalte Gliedmaßen, Apathie.",
    "doSteps": [
      "Eigene Sicherheit sichern (verletzte Tiere können vor Schmerz beißen).",
      "Auf stabiler Unterlage / Decke warm lagern, Kopf leicht strecken.",
      "Sofort Tierklinik anrufen und transportieren."
    ],
    "dontSteps": [
      "Keine Schmerzmittel aus der Hausapotheke geben."
    ],
    "whenToClinic": "Sofort nach jedem Verkehrsunfall oder Fenstersturz — innere Blutungen sind unsichtbar!"
  },
  {
    "id": "em_claw",
    "title": "Abgerissene oder blutende Kralle",
    "urgency": "ZEITNAH ZUM TIERARZT",
    "warningSigns": "Blutung an der Zehe, Humpeln, dauerndes Lecken, lose hängende Krallenhülse.",
    "doSteps": [
      "Saubere Kompresse leicht andrücken bis Blutung nachlässt.",
      "Pfote mit sauberem Verband/Socke vor Lecken schützen.",
      "Beim Tierarzt lose Kralle schmerzarm entfernen lassen."
    ],
    "dontSteps": [
      "Lose Kralle nicht selbst abreißen."
    ],
    "whenToClinic": "Am selben oder nächsten Tag; sofort bei starker Blutung."
  },
  {
    "id": "em_ear",
    "title": "Akute Ohrenentzündung / Kopfschiefhaltung",
    "urgency": "ZEITNAH (1–2 Tage)",
    "warningSigns": "Häufiges Kopfschütteln, Kratzen, unangenehmer Geruch, dunkler Belag, Berührungsempfindlichkeit.",
    "doSteps": [
      "Ohr von außen sauber halten, Auffälligkeiten notieren.",
      "Beim Tierarzt Trommelfell spiegeln lassen (wichtig vor Tropfengabe!)."
    ],
    "dontSteps": [
      "Keine Wattestäbchen in den Gehörgang einführen!",
      "Keine alten Ohrentropfen ohne Untersuchung anwenden."
    ],
    "whenToClinic": "Zeitnah; sofort bei plötzlicher Gleichgewichtsstörung oder starkem Schmerz."
  },
  {
    "id": "em_burn",
    "title": "Verbrennung / Verbrühung / Streusalz-Pfoten",
    "urgency": "DRINGEND",
    "warningSigns": "Rötung, Blasen, verbranntes Fell, starkes Schmerzverhalten, Wundlecken an Pfotenballen.",
    "doSteps": [
      "Bei frischer Verbrennung: 10–15 Min. mit handwarmem/kühlem Wasser spülen.",
      "Steril und locker abdecken; bei Streusalz Pfoten lauwarm abwaschen."
    ],
    "dontSteps": [
      "Kein Mehl, Öl, Butter oder Hausmittel auf Brandwunden!"
    ],
    "whenToClinic": "Sofort bei größeren Flächen, Blasen oder Verbrennungen im Gesicht/Pfoten."
  }
];

export const euTravelRules = [
  {
    "title": "1. Mikrochip (ISO 11784 / 11785)",
    "details": "15-stellige Transpondernummer ist Pflicht für Hunde, Katzen & Frettchen bei EU-Grenzübertritt und muss VOR der Tollwutimpfung gesetzt werden."
  },
  {
    "title": "2. Blauer EU-Heimtierausweis",
    "details": "Vom ermächtigten Tierarzt ausgestellt; enthält Chipnummer, Tierdaten und gültigen Tollwut-Eintrag."
  },
  {
    "title": "3. Tollwutimpfung & 21-Tage-Frist",
    "details": "Erstimpfung ab 12. Lebenswoche; Einreise erst frühestens 21 Tage nach Erstimpfung erlaubt (Wiederholung innerhalb der Gültigkeit ohne Wartezeit)."
  },
  {
    "title": "4. Besondere Zielländer (Bandwurm / Titer)",
    "details": "Für Irland, Malta, Finnland, Norwegen & Nordirland ist oft eine tierärztliche Bandwurmbehandlung (Echinococcus) 24–120 Std. vor Einreise vorgeschrieben."
  },
  {
    "title": "5. Südeuropa-Parasiten & Rasse-Regeln",
    "details": "Vor Reisen ans Mittelmeer Sandmücken-/Herzwurmschutz planen und lokale Leinen-/Maulkorb- sowie Rassevorschriften prüfen. Alle Angaben ohne Gewähr — vor Abreise amtliche Einreisebestimmungen prüfen!"
  }
];

export const countryOrientations = [
  {
    "country": "Österreich",
    "euPassportAndChip": true,
    "specialRequirement": "Maulkorb & Leine in öffentlichen Verkehrsmitteln/Bergbahnen meist Pflicht; lokale Hundegesetze beachten.",
    "parasiteRiskHint": "Zecken (FSME/Babesiose) im Frühjahr bis Herbst."
  },
  {
    "country": "Schweiz",
    "euPassportAndChip": true,
    "specialRequirement": "EU-Heimtierausweis + Mikrochip + gültige Tollwut; kantonale Rasse-Regeln vorab prüfen.",
    "parasiteRiskHint": "Zecken; bei Süd-Tessin auch Herzwurm/Sandmücken."
  },
  {
    "country": "Niederlande",
    "euPassportAndChip": true,
    "specialRequirement": "Sehr hundefreundlich; Strand-Leinenzeiten je Gemeinde saisonal unterschiedlich.",
    "parasiteRiskHint": "Zecken, geringe Süd-Parasiten-Gefahr."
  },
  {
    "country": "Dänemark",
    "euPassportAndChip": true,
    "specialRequirement": "STRENGE Rasse-Regeln (13 gelistete Rassen & Mischlinge verboten!) — vor Abreise unbedingt amtlich prüfen!",
    "parasiteRiskHint": "Zecken; entspannte Sommer-Temperaturen."
  },
  {
    "country": "Frankreich",
    "euPassportAndChip": true,
    "specialRequirement": "Strenge Regeln für Kategorie-1/2-Hunde; teils Maulkorbpflicht im Zug/ÖPNV.",
    "parasiteRiskHint": "Im Süden: Sandmücken (Leishmaniose) & Herzwurm-Prophylaxe planen!"
  },
  {
    "country": "Italien",
    "euPassportAndChip": true,
    "specialRequirement": "Leine (max. 1,5 m) und Maulkorb immer mitführen (Mitführpflicht!).",
    "parasiteRiskHint": "Mittelmeer-Risiko: Sandmücken, Herzwurm, Babesiose — vorher Tierarzt fragen."
  },
  {
    "country": "Spanien",
    "euPassportAndChip": true,
    "specialRequirement": "Regionale Strand- & ÖPNV-Regeln; teils Rasselisten (PPP).",
    "parasiteRiskHint": "Hohes Leishmaniose- & Herzwurm-Risiko — konsequenter Repellent-Schutz!"
  },
  {
    "country": "Kroatien",
    "euPassportAndChip": true,
    "specialRequirement": "EU-Pass, Chip, Tollwut; teils Einschränkungen für nicht-FCI-gelistete Listenhunde.",
    "parasiteRiskHint": "Sandmücken, Herzwurm & Babesiose in Küstenregionen."
  },
  {
    "country": "Schweden",
    "euPassportAndChip": true,
    "specialRequirement": "Einreise mit Haustier online beim schwedischen Zoll (Tullverket) anmelden!",
    "parasiteRiskHint": "Zecken; im Norden Mücken."
  },
  {
    "country": "Norwegen",
    "euPassportAndChip": true,
    "specialRequirement": "PFLICHT: Tierärztliche Bandwurmbehandlung (Echinococcus) 24–120 Std. vor Einreise im EU-Pass dokumentiert! Zoll-Anmeldung!",
    "parasiteRiskHint": "Geringes Süd-Risiko; Zecken im Süden."
  },
  {
    "country": "Polen & Tschechien",
    "euPassportAndChip": true,
    "specialRequirement": "EU-Heimtierausweis, Mikrochip & gültige Tollwut; Maulkorb für ÖPNV einpacken.",
    "parasiteRiskHint": "Babesiose-Zecken regional stark verbreitet — guten Zeckenschutz nutzen."
  },
  {
    "country": "Irland / Finnland / Malta",
    "euPassportAndChip": true,
    "specialRequirement": "PFLICHT: Dokumentierte tierärztliche Bandwurmbehandlung 24–120 Std. vor Einreise!",
    "parasiteRiskHint": "Amtliche Einreisebedingungen vor Buchung tagesaktuell prüfen."
  }
];

