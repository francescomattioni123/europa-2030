// popolazione: milioni, Eurostat 1 gennaio 2025 (arrotondata); ue: membro dell'Unione.
// Dati politici per paese, aggiornati al 7 dicembre 2026. Fonti per paese nel campo "fonti".
// scenario.coalizione = coalizione più probabile secondo i sondaggi (valutazione); scenario.trend = se la crescita della destra nazionalista continua.
// I campi *_en e *_de sono le versioni inglese e tedesca dei testi (nome, note, nota, fonte, commento_coalizione): vanno aggiornati insieme a quelli italiani.
// Lo scenario "primo nei sondaggi" è calcolato in pagina dal primo partito in sondaggi.partiti (override con scenario.primo).
window.PAESI = [
 {
  "iso": "380",
  "sigla": "IT",
  "nome": "Italia",
  "governo": {
   "premier": "Giorgia Meloni",
   "partito": "FdI",
   "famiglia": "destra_nazionalista",
   "coalizione": [
    {
     "partito": "FdI",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lega",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "FI",
     "famiglia": "centrodestra"
    },
    {
     "partito": "NM",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2022-10",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Governo stabile al quarto anno; FdI al 28%. Novità del 2026: Futuro Nazionale di Vannacci (scissione dalla Lega) al 5-6%. L'8 ottobre 2026 la Camera ha approvato in via definitiva la nuova legge elettorale (227 sì, 164 no); i ricorsi delle opposizioni arrivano alla prima udienza il 16 dicembre a Trento e una decisione della Consulta è attesa tra gennaio e febbraio 2027. La manovra 2027 (circa 26 miliardi) è in commissione Bilancio alla Camera: emendamenti di governo e relatori entro il 10 dicembre, chiusura in commissione il 16, aula dal 18 e approvazione finale al Senato entro il 29 dicembre; il governo ha depositato 20 emendamenti (Difesa 525 milioni, Zes, Ape sociale) e si discute del condono edilizio proposto dalla Lega (gettito stimato 8,6 miliardi, FdI divisa), di 600 milioni in più per la sanità e di 2,5 miliardi contro il caro bollette. Ad Atreju (5-6 dicembre) Meloni ha detto che 'mancano mesi alle elezioni' senza fissare una data, Tajani indica il voto a scadenza naturale dopo l'estate 2027 e Marine Le Pen è intervenuta introdotta da Salvini, mentre Vannacci non è stato invitato. Nel sondaggio SWG del 7 dicembre FdI è al 28,4% (+0,3), con Futuro Nazionale (5,9%) e Lega (5,8%) appaiate; nella Supermedia Youtrend del 3 dicembre il campo largo è al 45% contro il 41,9% del centrodestra, il distacco più ampio da mesi.",
   "note_en": "Stable government in its fourth year; FdI at 28%. New in 2026: Vannacci's Futuro Nazionale (a split from the League) at 5-6%. On 8 October 2026 the Chamber gave final approval to the new electoral law (227 to 164); the opposition's court challenges have their first hearing on 16 December in Trento, with a Constitutional Court ruling expected between January and February 2027. The 2027 budget (about 26 billion) is in the Chamber's Budget Committee: government and rapporteur amendments by 10 December, committee stage closing on the 16th, floor from the 18th and final Senate approval by 29 December; the government has tabled 20 amendments (Defence 525 million, special economic zones, early-retirement scheme) and debate centres on the building amnesty proposed by the League (estimated yield 8.6 billion, FdI divided), an extra 600 million for health and 2.5 billion against energy bills. At Atreju (5-6 December) Meloni said 'the elections are months away' without setting a date, Tajani points to a vote at the natural end of the term after summer 2027 and Marine Le Pen spoke, introduced by Salvini, while Vannacci was not invited. In the SWG poll of 7 December FdI is at 28.4% (+0.3), with Futuro Nazionale (5.9%) and the League (5.8%) level; in the Youtrend Supermedia of 3 December the broad centre-left camp is at 45% against 43.4% for the centre-right in SWG and 41.9% in the Supermedia, the widest gap in months.",
   "note_de": "Stabile Regierung im vierten Jahr; FdI bei 28 %. Neu 2026: Vannaccis Futuro Nazionale (Abspaltung von der Lega) bei 5-6 %. Am 8. Oktober 2026 verabschiedete die Abgeordnetenkammer endgültig das neue Wahlgesetz (227 zu 164); die Klagen der Opposition haben am 16. Dezember in Trient ihre erste Anhörung, eine Entscheidung des Verfassungsgerichts wird zwischen Januar und Februar 2027 erwartet. Der Haushalt 2027 (rund 26 Milliarden) liegt im Haushaltsausschuss der Kammer: Änderungsanträge von Regierung und Berichterstattern bis 10. Dezember, Abschluss im Ausschuss am 16., Plenum ab 18. und endgültige Verabschiedung im Senat bis 29. Dezember; die Regierung hat 20 Änderungsanträge eingebracht (Verteidigung 525 Millionen, Sonderwirtschaftszonen, Frühverrentung), diskutiert werden die von der Lega vorgeschlagene Bauamnestie (geschätzter Ertrag 8,6 Milliarden, FdI gespalten), 600 Millionen mehr für die Gesundheit und 2,5 Milliarden gegen hohe Energierechnungen. Bei Atreju (5.-6. Dezember) sagte Meloni, 'bis zur Wahl fehlen Monate', ohne einen Termin zu nennen, Tajani verweist auf eine Wahl zum regulären Ende nach dem Sommer 2027, und Marine Le Pen trat, von Salvini eingeführt, auf, während Vannacci nicht eingeladen war. In der SWG-Umfrage vom 7. Dezember liegt FdI bei 28,4 % (+0,3), Futuro Nazionale (5,9 %) und Lega (5,8 %) gleichauf; in der Youtrend-Supermedia vom 3. Dezember liegt das Mitte-links-Lager bei 45 % gegenüber 41,9 % für Mitte-rechts, der größte Abstand seit Monaten."
  },
  "ultime_elezioni": {
   "data": "2022-09",
   "risultati": [
    {
     "partito": "FdI",
     "pct": 26,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PD",
     "pct": 19.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M5S",
     "pct": 15.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "Lega",
     "pct": 8.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "FI",
     "pct": 8.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Azione-IV",
     "pct": 7.8,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-12",
   "tipo": "legislative",
   "note": "Scadenza naturale della legislatura (entro il 22 dicembre 2027); si discute di un voto anticipato in primavera 2027.",
   "note_en": "End of the regular parliamentary term (by 22 December 2027); a snap election in spring 2027 is under discussion.",
   "note_de": "Reguläres Ende der Legislaturperiode (bis zum 22. Dezember 2027); eine Neuwahl im Frühjahr 2027 wird diskutiert."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "SWG per TgLa7 (pubblicato 7 dicembre 2026)",
   "partiti": [
    {
     "partito": "FdI",
     "pct": 28.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PD",
     "pct": 20.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M5S",
     "pct": 13.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "FI",
     "pct": 7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AVS",
     "pct": 6.2,
     "famiglia": "sinistra"
    },
    {
     "partito": "Futuro Nazionale",
     "pct": 5.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lega",
     "pct": 5.8,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "SWG for TgLa7 (published 7 December 2026)",
   "fonte_de": "SWG für TgLa7 (veröffentlicht am 7. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "FdI",
   "leader": "Giorgia Meloni",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 28.4,
   "pct_ultime_elezioni": 26,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Il centrodestra a guida FdI vale circa il 43% e resterebbe maggioranza anche senza Vannacci; nella Supermedia Youtrend del 3 dicembre 2026 il campo largo (PD-M5S-AVS e alleati) è però avanti 45% a 41,9%, il distacco più ampio da mesi, e in SWG 45% a 43,4%. La destra nazionalista governa già e, grazie al nuovo sistema elettorale maggioritario, resta favorita per il 2027, ma il vantaggio si è assottigliato.",
   "commento_coalizione_en": "The FdI-led centre-right is worth about 43% and would keep a majority even without Vannacci; in the Youtrend Supermedia of 3 December 2026, however, the broad centre-left camp (PD-M5S-AVS and allies) leads 45% to 41.9%, the widest gap in months, and 45% to 43.4% in SWG. The nationalist right already governs and, thanks to the new majority-bonus electoral system, remains the favourite for 2027, but its lead has narrowed.",
   "commento_coalizione_de": "Das von FdI geführte Mitte-rechts-Lager liegt bei rund 43 % und behielte auch ohne Vannacci die Mehrheit; in der Youtrend-Supermedia vom 3. Dezember 2026 führt jedoch das Mitte-links-Lager (PD-M5S-AVS und Verbündete) mit 45 % zu 41,9 %, der größte Abstand seit Monaten, bei SWG mit 45 % zu 43,4 %. Die nationalistische Rechte regiert bereits und bleibt dank des neuen Mehrheitswahlsystems für 2027 Favoritin, doch der Vorsprung ist geschmolzen."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Italian_general_election",
   "https://sondaggibidimedia.com/sondaggio-eumetra-7-ottobre-2026/",
   "https://www.stampaparlamento.it/2026/10/13/sondaggi-meloni-allunga-su-schlein-il-pd-scivola-verso-il-20-centrodestra-oltre-il-42/",
   "https://www.secoloditalia.it/2026/10/sondaggi-regalo-per-meloni-nei-4-anni-di-governo-fdi-vola-al-279-e-resta-il-partito-preferito-dagli-italiani-crollano-m5s-e-vannacci/",
   "https://www.youtrend.it/2026/11/02/supermedia-youtrend-agi-fdi-sale-al-279-cala-futuro-nazionale/",
   "https://www.ilpoliticoweb.it/sondaggi-swg-lega-supera-vannacci/"
  ],
  "popolazione": 58.9,
  "ue": true,
  "nome_en": "Italy",
  "nome_de": "Italien"
 },
 {
  "iso": "250",
  "sigla": "FR",
  "nome": "Francia",
  "governo": {
   "premier": "Sébastien Lecornu",
   "partito": "Renaissance",
   "famiglia": "centro",
   "coalizione": [
    {
     "partito": "Renaissance",
     "famiglia": "centro"
    },
    {
     "partito": "MoDem",
     "famiglia": "centro"
    },
    {
     "partito": "Horizons",
     "famiglia": "centro"
    }
   ],
   "dal": "2025-10",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Governo Lecornu II (dal 10 ottobre 2025), di minoranza, sopravvive grazie alla non-censura del PS e ha usato il 49.3 per il bilancio 2026. Per il bilancio 2027 il Consiglio dei ministri ha autorizzato il 2 dicembre il ricorso all'articolo 49.3: calendario previsto con il primo 49.3 sulla legge di finanziamento della sicurezza sociale l'8 dicembre, commissione mista sul bilancio dello Stato il 9-10, voto sulla mozione di censura di LFI l'11 dicembre, 49.3 sul bilancio dello Stato l'11-12 e adozione definitiva attesa il 19 dicembre, con fino a sette ricorsi al 49.3; il Senato vota l'intero bilancio il 9 dicembre. Il PS (Faure: 'non vedo come non censurare') si dice pronto alla censura, il RN non vota il bilancio e deciderà sulla censura in base al testo finale, con la disindicizzazione delle pensioni come 'linea rossa'; il governo stima il deficit 2027 al 5,1% del PIL. La Cassazione esamina il 16 dicembre le questioni di costituzionalità sull'ineleggibilità di Le Pen (decisione finale entro inizio aprile 2027). Nei sondaggi presidenziali di inizio dicembre Le Pen è al 29,5-34% al primo turno (Ipsos-Cevipof per Le Monde 29,5-34 secondo le ipotesi, Ifop 34, Harris 31, Odoxa 30,5), Mélenchon al 17-19,5%, il sindaco di Cannes David Lisnard sale al 13,5-17,5% e supera Philippe (6-9%); nei ballottaggi Le Pen batte Lisnard 53-47 per Ifop, ma Harris li dà alla pari 50-50.",
   "note_en": "The Lecornu II government (since 10 October 2025), a minority one, survives thanks to the PS not censuring it and used article 49.3 for the 2026 budget. For the 2027 budget the Council of Ministers authorised on 2 December recourse to article 49.3: the expected timetable has the first 49.3 on the social-security financing bill on 8 December, the joint committee on the state budget on 9-10 December, the vote on LFI's censure motion on 11 December, a 49.3 on the state budget on 11-12 December and final adoption expected on 19 December, with up to seven uses of 49.3; the Senate votes on the whole budget on 9 December. The PS (Faure: 'I cannot see how we would not censure') says it is ready to censure, the RN will not vote for the budget and will decide on censure on the final text, with pension de-indexation as its 'red line'; the government now puts the 2027 deficit at 5.1% of GDP. On 16 December the Court of Cassation examines the constitutional questions on Le Pen's ineligibility (final ruling by early April 2027). In early-December presidential polls Le Pen is at 29.5-34% in the first round (Ipsos-Cevipof for Le Monde 29.5-34 depending on the scenario, Ifop 34, Harris 31, Odoxa 30.5), Mélenchon at 17-19.5%, Cannes mayor David Lisnard rises to 13.5-17.5% and overtakes Philippe (6-9%); in run-offs Le Pen beats Lisnard 53-47 for Ifop, but Harris has them level at 50-50.",
   "note_de": "Die Minderheitsregierung Lecornu II (seit 10. Oktober 2025) überlebt dank der Nicht-Zensur durch die PS und nutzte Artikel 49.3 für den Haushalt 2026. Für den Haushalt 2027 hat der Ministerrat am 2. Dezember den Rückgriff auf Artikel 49.3 genehmigt: Der erwartete Fahrplan sieht den ersten 49.3 zum Sozialversicherungshaushalt am 8. Dezember vor, den Vermittlungsausschuss zum Staatshaushalt am 9.-10., die Abstimmung über den Misstrauensantrag von LFI am 11. Dezember, einen 49.3 zum Staatshaushalt am 11.-12. und die endgültige Annahme am 19. Dezember, mit bis zu sieben Rückgriffen auf 49.3; der Senat stimmt am 9. Dezember über den gesamten Haushalt ab. Die PS (Faure: 'Ich sehe nicht, wie wir nicht zensieren sollten') erklärt sich zur Zensur bereit, der RN stimmt dem Haushalt nicht zu und entscheidet über die Zensur anhand des Schlusstextes, mit der Entkoppelung der Renten vom Preisindex als 'roter Linie'; die Regierung schätzt das Defizit 2027 nun auf 5,1 % des BIP. Der Kassationshof prüft am 16. Dezember die Verfassungsfragen zu Le Pens Unwählbarkeit (endgültige Entscheidung bis Anfang April 2027). In den Präsidentschaftsumfragen von Anfang Dezember liegt Le Pen im ersten Wahlgang bei 29,5-34 % (Ipsos-Cevipof für Le Monde 29,5-34 je nach Szenario, Ifop 34, Harris 31, Odoxa 30,5), Mélenchon bei 17-19,5 %, der Bürgermeister von Cannes David Lisnard steigt auf 13,5-17,5 % und überholt Philippe (6-9 %); in den Stichwahlen schlägt Le Pen Lisnard bei Ifop 53-47, bei Harris liegen beide 50-50 gleichauf."
  },
  "ultime_elezioni": {
   "data": "2024-07",
   "risultati": [
    {
     "partito": "RN",
     "pct": 29.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NFP",
     "pct": 28,
     "famiglia": "sinistra"
    },
    {
     "partito": "Ensemble",
     "pct": 20,
     "famiglia": "centro"
    },
    {
     "partito": "LR",
     "pct": 6.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "UXD (alleati RN)",
     "pct": 4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Reconquête",
     "pct": 0.7,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-04",
   "tipo": "presidenziali",
   "note": "Presidenziali aprile-maggio 2027 (Le Pen favorita nei sondaggi, eleggibile dopo l'appello del 7/7/2026 ma con ricorso in Cassazione pendente, decisione attesa entro inizio aprile 2027); legislative entro giugno 2029 salvo nuovo scioglimento.",
   "note_en": "Presidential election in April-May 2027 (Le Pen the favourite in the polls, eligible after the appeal ruling of 7 July 2026 but with a Cassation appeal pending, decision expected by early April 2027); legislative election by June 2029 unless parliament is dissolved again.",
   "note_de": "Präsidentschaftswahl April-Mai 2027 (Le Pen in den Umfragen favorisiert, nach dem Berufungsurteil vom 7.7.2026 wählbar, aber mit anhängiger Kassationsbeschwerde, Entscheidung bis Anfang April 2027 erwartet); Parlamentswahl bis Juni 2029, sofern keine erneute Auflösung."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "PolitPro, media sondaggi legislative (6 dicembre 2026)",
   "partiti": [
    {
     "partito": "RN",
     "pct": 35,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NFP (LFI/PS/EELV)",
     "pct": 24,
     "famiglia": "sinistra"
    },
    {
     "partito": "Ensemble",
     "pct": 14,
     "famiglia": "centro"
    },
    {
     "partito": "LR",
     "pct": 12,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Reconquête",
     "pct": 4,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "PolitPro, average of legislative polls (6 December 2026)",
   "fonte_de": "PolitPro, Umfragedurchschnitt Parlamentswahl (6. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "RN",
   "leader": "Marine Le Pen / Jordan Bardella",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 35,
   "pct_ultime_elezioni": 29.3,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centro",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con il RN al 35% e Le Pen al 30-34% al primo turno delle presidenziali, la destra nazionalista resta la favorita per guidare esecutivo ed Eliseo nel 2027; la novità di dicembre è l'emergere di Lisnard (13-17%) come possibile avversario al ballottaggio, dove Le Pen vince 53-47 per Ifop ma è alla pari per Harris. Il fronte repubblicano è indebolito, Philippe è sotto il 10% e il RN potrebbe governare da solo o con parte di LR.",
   "commento_coalizione_en": "With the RN at 35% and Le Pen at 30-34% in the first round of the presidential election, the nationalist right remains the favourite to lead both the executive and the Élysée in 2027; December's novelty is the emergence of Lisnard (13-17%) as a possible run-off opponent, where Le Pen wins 53-47 for Ifop but is level for Harris. The republican front is weakened, Philippe is below 10% and the RN could govern alone or with part of LR.",
   "commento_coalizione_de": "Mit dem RN bei 35 % und Le Pen bei 30-34 % im ersten Wahlgang der Präsidentschaftswahl bleibt die nationalistische Rechte Favoritin für Regierung und Élysée 2027; neu im Dezember ist das Aufkommen Lisnards (13-17 %) als möglicher Gegner in der Stichwahl, in der Le Pen bei Ifop 53-47 gewinnt, bei Harris aber gleichauf liegt. Die republikanische Front ist geschwächt, Philippe liegt unter 10 %, und der RN könnte allein oder mit Teilen der LR regieren."
  },
  "fonti": [
   "https://politpro.eu/en/france",
   "https://fr.wikipedia.org/wiki/Gouvernement_Lecornu_II",
   "https://www.rts.ch/info/monde/2026/article/condamnee-en-appel-marine-le-pen-pourra-se-presenter-en-2027-29296439.html",
   "https://nosparlementaires.fr/actualites/budget-2027-calendrier-assemblee-cinq-semaines",
   "https://www.franceinfo.fr/politique/gouvernement-de-sebastien-lecornu/budget-2027-sebastien-lecornu-face-au-defi-de-trouver-une-majorite-a-l-assemblee_8171324.html",
   "https://lcp.fr/actualites/budget-2027-l-assemblee-rejette-a-l-unanimite-la-partie-recettes-le-projet-de-loi-de",
   "https://epocinfo.fr/ep2027.php"
  ],
  "capo_stato": {
   "nome": "Emmanuel Macron",
   "partito": "Renaissance",
   "famiglia": "centro",
   "dal": "2017-05",
   "nota": "Nella Quinta Repubblica è il presidente a guidare l'esecutivo: il primo ministro Lecornu gestisce un governo di minoranza fino alle presidenziali del 2027.",
   "nota_en": "In the Fifth Republic the president leads the executive: Prime Minister Lecornu runs a minority government until the 2027 presidential election.",
   "nota_de": "In der Fünften Republik führt der Präsident die Exekutive: Premierminister Lecornu leitet bis zur Präsidentschaftswahl 2027 eine Minderheitsregierung."
  },
  "popolazione": 68.6,
  "ue": true,
  "nome_en": "France",
  "nome_de": "Frankreich"
 },
 {
  "iso": "276",
  "sigla": "DE",
  "nome": "Germania",
  "governo": {
   "premier": "Friedrich Merz",
   "partito": "CDU",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "CDU/CSU",
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPD",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2025-05",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Grande coalizione nero-rossa molto impopolare: nel DeutschlandTrend ARD del 4 dicembre 2026 l'85% è insoddisfatto di Merz (11% di giudizi positivi) e il 48% è 'per niente soddisfatto' del governo. Il 12 ottobre la ministra del Lavoro e co-presidente SPD Bärbel Bas si è dimessa da entrambe le cariche; la SPD rinnoverà l'intera dirigenza al congresso del 16-17 gennaio 2027 a Brema. Il 27 novembre il Bundestag ha approvato il bilancio 2027 (316 sì, 260 no; 123 miliardi di nuovo debito). Il 30 novembre i vertici dei gruppi hanno trovato un'intesa sulla riforma delle pensioni (la pensione senza decurtazioni dopo 45 anni di contributi resta ma viene ridotta gradualmente dal 2030), subito contestata dalla Junge Union e con la delibera di gabinetto prevista per il 9 o il 16 dicembre; lo stesso giorno è arrivato il compromesso sulla riforma dell'EEG e del pacchetto reti, che la SPD ha attaccato il 7 dicembre accusando la ministra Reiche sui conti. Merz esclude elezioni anticipate. L'AfD resta stabilmente prima: 28% in INSA (30 novembre-4 dicembre), 27% in Infratest dimap, 26% in Forsa, 29% in pollytix, con la Union al 19-21%.",
   "note_en": "A deeply unpopular black-red grand coalition: in the ARD DeutschlandTrend of 4 December 2026, 85% are dissatisfied with Merz (11% positive) and 48% are 'not at all satisfied' with the government. On 12 October Labour Minister and SPD co-leader Bärbel Bas resigned from both posts; the SPD will renew its entire leadership at the congress of 16-17 January 2027 in Bremen. On 27 November the Bundestag passed the 2027 budget (316 to 260; 123 billion in new debt). On 30 November the parliamentary leaders reached an understanding on pension reform (the full pension after 45 years of contributions stays but is phased down from 2030), immediately contested by the Junge Union, with the cabinet decision due on 9 or 16 December; the same day brought the compromise on the EEG and grid-package reform, which the SPD attacked on 7 December over Minister Reiche's costings. Merz rules out early elections. The AfD remains firmly first: 28% in INSA (30 November-4 December), 27% in Infratest dimap, 26% in Forsa, 29% in pollytix, with the Union at 19-21%.",
   "note_de": "Sehr unbeliebte schwarz-rote Koalition: Im ARD-DeutschlandTrend vom 4. Dezember 2026 sind 85 % mit Merz unzufrieden (11 % zufrieden) und 48 % 'gar nicht zufrieden' mit der Regierung. Am 12. Oktober trat Arbeitsministerin und SPD-Co-Vorsitzende Bärbel Bas von beiden Ämtern zurück; die SPD wählt auf dem Parteitag am 16.-17. Januar 2027 in Bremen eine neue Führung. Am 27. November verabschiedete der Bundestag den Haushalt 2027 (316 Ja, 260 Nein; 123 Milliarden neue Schulden). Am 30. November einigten sich die Fraktionsspitzen auf die Rentenreform (die abschlagsfreie Rente nach 45 Beitragsjahren bleibt, wird aber ab 2030 schrittweise reduziert), was die Junge Union sofort kritisierte; der Kabinettsbeschluss ist für den 9. oder 16. Dezember vorgesehen. Am selben Tag kam der Kompromiss zur EEG-Reform und zum Netzpaket, den die SPD am 7. Dezember mit Angriffen auf Ministerin Reiche wegen der Kostenrechnung attackierte. Merz schließt Neuwahlen aus. Die AfD bleibt stabil vorn: 28 % bei INSA (30. November-4. Dezember), 27 % bei Infratest dimap, 26 % bei Forsa, 29 % bei pollytix, die Union bei 19-21 %."
  },
  "ultime_elezioni": {
   "data": "2025-02",
   "risultati": [
    {
     "partito": "CDU/CSU",
     "pct": 28.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AfD",
     "pct": 20.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "SPD",
     "pct": 16.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Grüne",
     "pct": 11.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Linke",
     "pct": 8.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "BSW",
     "pct": 5,
     "famiglia": "sinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-03",
   "tipo": "legislative",
   "note": "Scadenza naturale (entro il 26 marzo 2029); coalizione senza maggioranza nei sondaggi ma Merz esclude il voto anticipato.",
   "note_en": "End of the regular term (by 26 March 2029); the coalition has no majority in the polls but Merz rules out a snap election.",
   "note_de": "Reguläres Ende der Legislaturperiode (bis zum 26. März 2029); Koalition ohne Mehrheit in den Umfragen, aber Merz schließt eine Neuwahl aus."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "INSA per Bild am Sonntag (30 novembre - 4 dicembre 2026)",
   "partiti": [
    {
     "partito": "AfD",
     "pct": 28,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "CDU/CSU",
     "pct": 20,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPD",
     "pct": 15,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Grüne",
     "pct": 15,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Linke",
     "pct": 10,
     "famiglia": "sinistra"
    },
    {
     "partito": "FDP",
     "pct": 4,
     "famiglia": "centro"
    },
    {
     "partito": "BSW",
     "pct": 3,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "INSA for Bild am Sonntag (30 November - 4 December 2026)",
   "fonte_de": "INSA für Bild am Sonntag (30. November - 4. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "AfD",
   "leader": "Alice Weidel",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 28,
   "pct_ultime_elezioni": 20.8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "L'AfD è primo partito al 26-30% e Union, SPD e Verdi insieme non arrivano al 50%: dopo un voto anticipato una maggioranza senza l'AfD non esiste nei numeri, e il cordone (Brandmauer) regge solo finché la CDU accetta di governare con tutta la sinistra. Qui si assume che ceda: governo a guida AfD o AfD-Union.",
   "commento_coalizione_en": "The AfD is the largest party at 26-30% and the Union, SPD and Greens together fall short of 50%: after a snap election no majority without the AfD exists in the numbers, and the firewall (Brandmauer) holds only as long as the CDU is willing to govern with the entire left. The assumption here is that it gives way: an AfD-led or AfD-Union government.",
   "commento_coalizione_de": "Die AfD ist mit 26-30% stärkste Partei, und Union, SPD und Grüne kommen zusammen nicht auf 50%: Nach einer Neuwahl gibt es rechnerisch keine Mehrheit ohne die AfD, und die Brandmauer hält nur, solange die CDU bereit ist, mit der gesamten Linken zu regieren. Hier wird angenommen, dass sie fällt: Regierung unter Führung der AfD oder AfD-Union."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_German_federal_election",
   "https://dawum.de/Bundestag/INSA/",
   "https://www.finanznachrichten.de/nachrichten-2026-10/69733921-ard-deutschlandtrend-afd-weiter-in-der-sonntagsfrage-deutlich-vor-der-union-007.htm",
   "https://dawum.de/Bundestag/",
   "https://www.wahlrecht.de/umfragen/"
  ],
  "anticipate": {
   "data": "2028-03",
   "nota": "Coalizione Merz senza maggioranza nei sondaggi e con l'85% di insoddisfatti del cancelliere: il bilancio 2027 è passato, ma una crisi prima della scadenza del 2029 resta lo sbocco più probabile.",
   "nota_en": "The Merz coalition has no majority in the polls and 85% are dissatisfied with the chancellor: the 2027 budget passed, but a crisis before the 2029 end of term remains the most likely outcome.",
   "nota_de": "Koalition Merz ohne Mehrheit in den Umfragen und mit 85 % Unzufriedenen mit dem Kanzler: Der Haushalt 2027 ist verabschiedet, doch eine Krise vor dem regulären Ende 2029 bleibt der wahrscheinlichste Ausgang."
  },
  "popolazione": 83.6,
  "ue": true,
  "nome_en": "Germany",
  "nome_de": "Deutschland"
 },
 {
  "iso": "724",
  "sigla": "ES",
  "nome": "Spagna",
  "governo": {
   "premier": "Pedro Sánchez",
   "partito": "PSOE",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "PSOE",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Sumar",
     "famiglia": "sinistra"
    }
   ],
   "dal": "2023-11",
   "tipo": "ad_interim",
   "destra_nazionalista_al_governo": false,
   "note": "Alle elezioni anticipate del 29 novembre 2026 (affluenza più alta dal 1982) il PP di Feijóo ha vinto con il 32,5% e 132 seggi, il PSOE è sceso al 28,9%, Vox è salito dal 12,4% al 16,1% e da 33 a 52 seggi, il Frente Amplio di Colau si è fermato al 5,1% e 10 seggi e Podemos non ha eletto nessuno; ERC 11 seggi, EH Bildu 7, Junts 5, PNV 3, Adelante Andalucía 4, Compromís 3, UPN 2. Lo scrutinio del voto dall'estero (3-7 dicembre) ha spostato un solo seggio, dal BNG al PSOE ad A Coruña: PSOE 117, PP 132, Vox 52, in attesa della proclamazione della Junta Electoral Central dopo i tre giorni per i ricorsi. PP e Vox sommano 184 seggi (186 con UPN) su 350, sopra la maggioranza assoluta di 176, e il PP ha la maggioranza assoluta al Senato. Il 30 novembre Sánchez si è dimesso da segretario generale del PSOE, dal seggio di deputato e dalla presidenza dell'Internazionale Socialista, restando in carica per gli affari correnti; il 5 dicembre il Comité Federal ha nominato all'unanimità una gestora presieduta da Francina Armengol, con il congresso straordinario da convocare entro due settimane. PP e Vox hanno aperto il negoziato il 1° dicembre e il 6 dicembre hanno designato le squadre per il programma: Abascal voterà sì all'investitura con o senza coalizione, Feijóo parla di trattative 'fruttuose e rapide' ma giudica difficile l'investitura prima del 6 gennaio; nodi immigrazione (Ceuta e Melilla), tagli alla spesa (Vox chiede 112 miliardi), Europa e ministeri. Cortes insediate il 23 dicembre, consultazioni del re nella settimana del 28 dicembre, investitura a gennaio 2027.",
   "note_en": "In the snap election of 29 November 2026 (highest turnout since 1982) Feijóo's PP won with 32.5% and 132 seats, the PSOE fell to 28.9%, Vox rose from 12.4% to 16.1% and from 33 to 52 seats, Colau's Frente Amplio stopped at 5.1% and 10 seats and Podemos elected nobody; ERC 11 seats, EH Bildu 7, Junts 5, PNV 3, Adelante Andalucía 4, Compromís 3, UPN 2. The count of the overseas vote (3-7 December) moved a single seat, from the BNG to the PSOE in A Coruña: PSOE 117, PP 132, Vox 52, pending proclamation by the Central Electoral Board after the three days for appeals. PP and Vox total 184 seats (186 with UPN) out of 350, above the absolute majority of 176, and the PP has an absolute majority in the Senate. On 30 November Sánchez resigned as PSOE general secretary, as an MP and as president of the Socialist International, staying on as caretaker; on 5 December the Federal Committee unanimously appointed a caretaker executive chaired by Francina Armengol, with an extraordinary congress to be called within two weeks. PP and Vox opened talks on 1 December and on 6 December named their programme teams: Abascal will vote for the investiture with or without a coalition, Feijóo speaks of 'fruitful and quick' talks but considers an investiture before 6 January difficult; sticking points are immigration (Ceuta and Melilla), spending cuts (Vox asks for 112 billion), Europe and ministries. Cortes convene on 23 December, the King's consultations in the week of 28 December, investiture in January 2027.",
   "note_de": "Bei der vorgezogenen Wahl vom 29. November 2026 (höchste Beteiligung seit 1982) gewann Feijóos PP mit 32,5 % und 132 Sitzen, die PSOE fiel auf 28,9 %, Vox stieg von 12,4 % auf 16,1 % und von 33 auf 52 Sitze, Colaus Frente Amplio blieb bei 5,1 % und 10 Sitzen, Podemos zog nicht ein; ERC 11 Sitze, EH Bildu 7, Junts 5, PNV 3, Adelante Andalucía 4, Compromís 3, UPN 2. Die Auszählung der Auslandsstimmen (3.-7. Dezember) verschob nur einen Sitz, vom BNG zur PSOE in A Coruña: PSOE 117, PP 132, Vox 52, vorbehaltlich der Verkündung durch die Zentrale Wahlkommission nach der dreitägigen Einspruchsfrist. PP und Vox kommen zusammen auf 184 Sitze (186 mit UPN) von 350, über der absoluten Mehrheit von 176, und die PP hat die absolute Mehrheit im Senat. Am 30. November trat Sánchez als PSOE-Generalsekretär, Abgeordneter und Präsident der Sozialistischen Internationale zurück und bleibt geschäftsführend im Amt; am 5. Dezember ernannte das Comité Federal einstimmig eine Übergangsführung unter Francina Armengol, der Sonderparteitag wird binnen zwei Wochen einberufen. PP und Vox nahmen am 1. Dezember Verhandlungen auf und benannten am 6. Dezember ihre Programmteams: Abascal stimmt der Investitur mit oder ohne Koalition zu, Feijóo spricht von 'fruchtbaren und schnellen' Gesprächen, hält eine Investitur vor dem 6. Januar aber für schwierig; Streitpunkte sind Migration (Ceuta und Melilla), Ausgabenkürzungen (Vox fordert 112 Milliarden), Europa und Ministerien. Konstituierung der Cortes am 23. Dezember, Konsultationen des Königs in der Woche vom 28. Dezember, Investitur im Januar 2027."
  },
  "ultime_elezioni": {
   "data": "2026-11",
   "risultati": [
    {
     "partito": "PP",
     "pct": 32.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PSOE",
     "pct": 28.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Vox",
     "pct": 16.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Frente Amplio",
     "pct": 5.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "ERC",
     "pct": 3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "EH Bildu",
     "pct": 1.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Junts",
     "pct": 1.5,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-11",
   "tipo": "legislative",
   "note": "Scadenza naturale della legislatura eletta il 29 novembre 2026 (entro fine 2030); prima l'investitura di Feijóo, attesa a gennaio 2027.",
   "note_en": "Regular end of the legislature elected on 29 November 2026 (by late 2030); first Feijóo's investiture, expected in January 2027.",
   "note_de": "Reguläres Ende der am 29. November 2026 gewählten Legislaturperiode (bis Ende 2030); zuvor die Investitur Feijóos, erwartet im Januar 2027."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Risultati delle elezioni del 29 novembre 2026 (scrutinio incluso il voto dall'estero; nessun sondaggio successivo)",
   "partiti": [
    {
     "partito": "PP",
     "pct": 32.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PSOE",
     "pct": 28.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Vox",
     "pct": 16.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Frente Amplio",
     "pct": 5.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "ERC",
     "pct": 3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "EH Bildu",
     "pct": 1.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Junts",
     "pct": 1.5,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "Results of the election of 29 November 2026 (count including the overseas vote; no poll published since)",
   "fonte_de": "Ergebnisse der Wahl vom 29. November 2026 (Auszählung einschließlich Auslandsstimmen; seither keine Umfrage)"
  },
  "destra_principale": {
   "partito": "Vox",
   "leader": "Santiago Abascal",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 16.1,
   "pct_ultime_elezioni": 16.1,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "Il voto del 29 novembre 2026 ha dato a PP e Vox 184 seggi su 350 (186 con UPN): il prossimo governo sarà guidato da Feijóo con Vox come partner di coalizione o appoggio esterno, negoziato aperto dal 1° dicembre e investitura attesa a gennaio 2027. Vox, salito al 16,1% e a 52 seggi (+19) ma sotto il 18-19% dei sondaggi, detta le condizioni (priorità nazionale, 'remigrazione', tagli da 112 miliardi) ma resta junior partner; difficile che guidi da solo l'esecutivo entro il 2030.",
   "partner_primo": true,
   "commento_coalizione_en": "The vote of 29 November 2026 gave PP and Vox 184 of 350 seats (186 with UPN): the next government will be led by Feijóo with Vox as coalition partner or external support, with talks open since 1 December and the investiture expected in January 2027. Vox, up to 16.1% and 52 seats (+19) but below the 18-19% of the polls, sets conditions (national priority, 'remigration', 112 billion in cuts) but remains the junior partner; it is unlikely to lead the executive on its own by 2030.",
   "commento_coalizione_de": "Die Wahl vom 29. November 2026 brachte PP und Vox 184 von 350 Sitzen (186 mit UPN): Die nächste Regierung führt Feijóo mit Vox als Koalitionspartner oder externer Stütze, Verhandlungen seit 1. Dezember, Investitur im Januar 2027 erwartet. Vox, auf 16,1 % und 52 Sitze (+19) gestiegen, aber unter den 18-19 % der Umfragen, stellt Bedingungen (nationale Priorität, 'Remigration', Kürzungen von 112 Milliarden), bleibt aber Juniorpartner; eine alleinige Regierungsführung bis 2030 ist unwahrscheinlich."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Spanish_general_election",
   "https://www.democrata.es/elecciones-generales-espana/herramientas/encuestas",
   "https://electomania.es/sanchez-disuelve-las-cortes-y-convoca-elecciones-generales-para-el-29-de-noviembre/",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_2026_Spanish_general_election",
   "https://www.electografica.com/2026/11/encuesta-40db-261109.html",
   "https://www.moncloa.com/2026/11/09/encuestas-pp-vox-mayoria-absoluta-29n-3464532",
   "https://www.lisanews.org/elecciones-generales-2026/resultados-elecciones-generales-29n/",
   "https://theobjective.com/espana/politica/2026-11-29/resultados-elecciones-generales-espana-escanos-votos-29-n/"
  ],
  "popolazione": 49.1,
  "ue": true,
  "nome_en": "Spain",
  "nome_de": "Spanien",
  "transizione": {
   "data": "2027-01",
   "nota": "Dopo il voto del 29 novembre 2026 Sánchez, dimessosi da leader del PSOE il 30 novembre, resta in carica per gli affari correnti; Cortes insediate il 23 dicembre, investitura di Feijóo (PP, con Vox) attesa a gennaio 2027",
   "nota_en": "After the vote of 29 November 2026 Sánchez, who resigned as PSOE leader on 30 November, stays on as caretaker; the Cortes convene on 23 December, Feijóo's investiture (PP, with Vox) expected in January 2027",
   "nota_de": "Nach der Wahl vom 29. November 2026 bleibt Sánchez, der am 30. November als PSOE-Chef zurücktrat, geschäftsführend im Amt; Konstituierung der Cortes am 23. Dezember, Investitur Feijóos (PP, mit Vox) im Januar 2027 erwartet"
  }
 },
 {
  "iso": "826",
  "sigla": "GB",
  "nome": "Regno Unito",
  "governo": {
   "premier": "Andy Burnham",
   "partito": "Labour",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "Labour",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2026-07",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Burnham ha sostituito Starmer il 20 luglio 2026 dopo le sue dimissioni (eletto leader senza avversari), ha rimosso Reeves e dato una svolta sociale; il 'Burnham bounce' ha riportato il Labour davanti a Reform UK, indebolito anche dallo scandalo della donazione a Farage. Al vertice Regno Unito-UE del 20 novembre 2026 sono stati chiusi tre accordi: intesa agroalimentare con allineamento dinamico dal 2028, collegamento dei sistemi ETS e mobilità giovanile da 100.000 persone per parte. L'European Partnership Bill che li attua è arrivato in seconda lettura ai Comuni il 7 dicembre, con i Conservatori che hanno presentato un emendamento di rigetto ('cessione di sovranità inaccettabile') e Reform contrario, mentre Farage promette di combattere 'questo tradimento' dentro e fuori l'aula; alcuni laburisti brexiteer minacciano l'astensione, ma la maggioranza laburista è ampia. Burnham pubblicherà prima di Natale il 'piano a dieci anni' per il paese. Nel tracker YouGov del 29-30 novembre il Labour è al 25%, i Conservatori al 23% e Reform al 22%, Lib Dem 11%, Verdi 10%; More in Common (27 novembre-1° dicembre) dà Labour 31%, Tory 23%, Reform 20%; Deltapoll Labour 33%, Tory 22%, Reform 22%; Find Out Now (3 dicembre) Labour 24%, Tory 23%, Reform 22%. Media Britpolls del 7 dicembre: Labour 28,2%, Tory 22,2%, Reform 21,2%.",
   "note_en": "Burnham replaced Starmer on 20 July 2026 after his resignation (elected leader unopposed), removed Reeves and shifted to the left on social policy; the 'Burnham bounce' put Labour back ahead of Reform UK, also weakened by the Farage donation scandal. The UK-EU summit of 20 November 2026 closed three agreements: an agrifood deal with dynamic alignment from 2028, linking of the ETS systems and a youth mobility scheme of 100,000 people each way. The European Partnership Bill implementing them had its second reading in the Commons on 7 December, with the Conservatives tabling a reasoned amendment ('an unacceptable surrender of sovereignty') and Reform opposed, while Farage vows to fight 'this betrayal' inside and outside the chamber; some Brexiteer Labour MPs threaten to abstain, but the Labour majority is large. Burnham will publish his 'ten-year plan' for the country before Christmas. In the YouGov tracker of 29-30 November Labour is at 25%, the Conservatives at 23% and Reform at 22%, Lib Dems 11%, Greens 10%; More in Common (27 November-1 December) has Labour 31%, Tories 23%, Reform 20%; Deltapoll Labour 33%, Tories 22%, Reform 22%; Find Out Now (3 December) Labour 24%, Tories 23%, Reform 22%. Britpolls average on 7 December: Labour 28.2%, Tories 22.2%, Reform 21.2%.",
   "note_de": "Burnham ersetzte Starmer am 20. Juli 2026 nach dessen Rücktritt (ohne Gegenkandidaten zum Parteichef gewählt), entließ Reeves und schwenkte sozialpolitisch nach links; der 'Burnham-Bounce' brachte Labour wieder vor Reform UK, das auch durch den Spendenskandal um Farage geschwächt ist. Beim Gipfel Vereinigtes Königreich-EU am 20. November 2026 wurden drei Abkommen geschlossen: ein Agrar- und Lebensmittelabkommen mit dynamischer Angleichung ab 2028, die Verknüpfung der ETS-Systeme und ein Jugendmobilitätsprogramm für 100.000 Personen je Seite. Die European Partnership Bill zu ihrer Umsetzung hatte am 7. Dezember ihre zweite Lesung im Unterhaus; die Konservativen brachten einen Ablehnungsantrag ein ('inakzeptable Aufgabe der Souveränität'), Reform ist dagegen, und Farage verspricht, 'diesen Verrat' innerhalb und außerhalb des Parlaments zu bekämpfen; einige Brexit-Befürworter bei Labour drohen mit Enthaltung, doch die Labour-Mehrheit ist groß. Burnham will vor Weihnachten seinen 'Zehnjahresplan' für das Land vorlegen. Im YouGov-Tracker vom 29.-30. November liegt Labour bei 25 %, die Konservativen bei 23 % und Reform bei 22 %, Lib Dems 11 %, Grüne 10 %; More in Common (27. November-1. Dezember) sieht Labour 31 %, Tories 23 %, Reform 20 %; Deltapoll Labour 33 %, Tories 22 %, Reform 22 %; Find Out Now (3. Dezember) Labour 24 %, Tories 23 %, Reform 22 %. Britpolls-Durchschnitt am 7. Dezember: Labour 28,2 %, Tories 22,2 %, Reform 21,2 %."
  },
  "ultime_elezioni": {
   "data": "2024-07",
   "risultati": [
    {
     "partito": "Labour",
     "pct": 33.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Conservative",
     "pct": 23.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Reform UK",
     "pct": 14.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lib Dem",
     "pct": 12.2,
     "famiglia": "centro"
    },
    {
     "partito": "Green",
     "pct": 6.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SNP",
     "pct": 2.5,
     "famiglia": "centrosinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-08",
   "tipo": "legislative",
   "note": "Scadenza legale 15 agosto 2029; Burnham ha una larga maggioranza e non ha annunciato voto anticipato.",
   "note_en": "Statutory deadline 15 August 2029; Burnham has a large majority and has not announced a snap election.",
   "note_de": "Gesetzliche Frist 15. August 2029; Burnham verfügt über eine breite Mehrheit und hat keine Neuwahl angekündigt."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "YouGov, tracker settimanale (29-30 novembre 2026, pubblicato 1° dicembre)",
   "partiti": [
    {
     "partito": "Labour",
     "pct": 25,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Conservative",
     "pct": 23,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Reform UK",
     "pct": 22,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lib Dem",
     "pct": 11,
     "famiglia": "centro"
    },
    {
     "partito": "Green",
     "pct": 10,
     "famiglia": "sinistra"
    },
    {
     "partito": "SNP",
     "pct": 3,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "YouGov weekly tracker (29-30 November 2026, published 1 December)",
   "fonte_de": "YouGov-Wochentracker (29.-30. November 2026, veröffentlicht am 1. Dezember)"
  },
  "destra_principale": {
   "partito": "Reform UK",
   "leader": "Nigel Farage",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 22,
   "pct_ultime_elezioni": 14.3,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrosinistra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Assunzione editoriale della piattaforma: Reform UK vince le elezioni del 2029. Nei sondaggi di inizio dicembre 2026 Reform è tra il 20% e il 22%, terzo o appaiato ai Tory (YouGov 29-30 novembre: Labour 25%, Tory 23%, Reform 22%; More in Common: Reform 20%, Labour 31%; media Britpolls Reform 21,2%), dopo aver guidato per oltre un anno sopra il 30%: qui si assume che torni a quei livelli e che il maggioritario trasformi il plateau in una maggioranza di seggi per Farage.",
   "primo": "destra_nazionalista",
   "commento_coalizione_en": "Editorial assumption of the platform: Reform UK wins the 2029 election. In early-December 2026 polls Reform is between 20% and 22%, third or level with the Tories (YouGov 29-30 November: Labour 25%, Tories 23%, Reform 22%; More in Common: Reform 20%, Labour 31%; Britpolls average Reform 21.2%), after leading for over a year above 30%: the assumption here is that it returns to those levels and that first-past-the-post turns the plateau into a seat majority for Farage.",
   "commento_coalizione_de": "Redaktionelle Annahme der Plattform: Reform UK gewinnt die Wahl 2029. In den Umfragen von Anfang Dezember 2026 liegt Reform zwischen 20 % und 22 %, an dritter Stelle oder gleichauf mit den Tories (YouGov 29.-30. November: Labour 25 %, Tories 23 %, Reform 22 %; More in Common: Reform 20 %, Labour 31 %; Britpolls-Durchschnitt Reform 21,2 %), nachdem es über ein Jahr lang mit über 30 % geführt hatte: Hier wird angenommen, dass es auf dieses Niveau zurückkehrt und das Mehrheitswahlrecht das Plateau in eine Sitzmehrheit für Farage verwandelt."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_United_Kingdom_general_election",
   "https://en.wikipedia.org/wiki/Andy_Burnham",
   "https://www.aljazeera.com/news/2026/9/30/burnham-bounce-why-labours-rising-again-reforms-slipping",
   "https://yougov.com/en-gb/articles/55928-voting-intention-8-9-november-2026-lab-27-con-21-ref-20-ld-12-grn-10"
  ],
  "popolazione": 69.3,
  "ue": false,
  "nome_en": "United Kingdom",
  "nome_de": "Vereinigtes Königreich"
 },
 {
  "iso": "528",
  "sigla": "NL",
  "nome": "Paesi Bassi",
  "governo": {
   "premier": "Rob Jetten",
   "partito": "D66",
   "famiglia": "centro",
   "coalizione": [
    {
     "partito": "D66",
     "famiglia": "centro"
    },
    {
     "partito": "VVD",
     "famiglia": "centrodestra"
    },
    {
     "partito": "CDA",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2026-02",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Primo gabinetto di minoranza dal 1945 (66 seggi su 150), insediato il 23 febbraio 2026 dopo quattro mesi di formazione; cerca maggioranze variabili. Il 12 novembre il pacchetto fiscale 2027 è passato alla Camera per 76 voti a 74 grazie all'accordo di D66 e CDA con PRO e Volt, ma con il voto contrario della VVD, partner di coalizione; dopo i colloqui di crisi del 14-17 novembre il governo è proseguito con la fiducia 'ripristinata' e l'incarico a Sybrand Buma di studiare come far funzionare meglio un gabinetto di minoranza (relazione attesa a metà dicembre). Al congresso VVD del 28 novembre a Den Bosch sono emerse pressioni per un addio di Yeşilgöz alla guida del partito, che secondo Peil.nl il 51% degli elettori vorrebbe dimissionaria; Jetten dice di non temere instabilità. La Prima Camera ha iniziato il 7 dicembre l'esame del pacchetto fiscale, con voto il 15 dicembre e il gruppo VVD del Senato orientato al sì. Nel Peil.nl del 30 novembre la coalizione vale 42 seggi (PRO 30, PVV 22, JA21 16, D66 15, VVD 14, CDA 13, FvD 9) e il 30% vuole elezioni anticipate (era il 40%); Verian (20-23 novembre) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11.",
   "note_en": "First minority cabinet since 1945 (66 of 150 seats), sworn in on 23 February 2026 after four months of formation; it seeks shifting majorities. On 12 November the 2027 tax package passed the House by 76 votes to 74 thanks to a deal between D66 and CDA with PRO and Volt, but with coalition partner VVD voting against; after the crisis talks of 14-17 November the government carried on with trust 'restored' and a mandate to Sybrand Buma to study how to make a minority cabinet work better (report expected in mid-December). The VVD congress of 28 November in Den Bosch saw pressure for Yeşilgöz to step down as party leader, which 51% of voters want according to Peil.nl; Jetten says he does not fear instability. The Senate began examining the tax package on 7 December, with the vote on 15 December and the VVD Senate group leaning towards yes. In the Peil.nl poll of 30 November the coalition is worth 42 seats (PRO 30, PVV 22, JA21 16, D66 15, VVD 14, CDA 13, FvD 9) and 30% want early elections (down from 40%); Verian (20-23 November) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11.",
   "note_de": "Erstes Minderheitskabinett seit 1945 (66 von 150 Sitzen), am 23. Februar 2026 nach vier Monaten Regierungsbildung vereidigt; es sucht wechselnde Mehrheiten. Am 12. November passierte das Steuerpaket 2027 die Zweite Kammer mit 76 zu 74 Stimmen dank einer Einigung von D66 und CDA mit PRO und Volt, aber gegen die Stimmen des Koalitionspartners VVD; nach den Krisengesprächen vom 14.-17. November machte die Regierung mit 'wiederhergestelltem' Vertrauen weiter und beauftragte Sybrand Buma zu prüfen, wie ein Minderheitskabinett besser funktionieren kann (Bericht Mitte Dezember erwartet). Auf dem VVD-Parteitag am 28. November in Den Bosch wuchs der Druck auf Yeşilgöz, den Parteivorsitz abzugeben, was laut Peil.nl 51 % der Wähler wünschen; Jetten sagt, er fürchte keine Instabilität. Die Erste Kammer begann am 7. Dezember mit der Beratung des Steuerpakets, Abstimmung am 15. Dezember, die VVD-Fraktion im Senat neigt zum Ja. In der Peil.nl-Umfrage vom 30. November kommt die Koalition auf 42 Sitze (PRO 30, PVV 22, JA21 16, D66 15, VVD 14, CDA 13, FvD 9), 30 % wollen Neuwahlen (zuvor 40 %); Verian (20.-23. November) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11."
  },
  "ultime_elezioni": {
   "data": "2025-10",
   "risultati": [
    {
     "partito": "D66",
     "pct": 16.9,
     "famiglia": "centro"
    },
    {
     "partito": "PVV",
     "pct": 16.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "VVD",
     "pct": 14.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "GL-PvdA",
     "pct": 12.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "CDA",
     "pct": 11.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "JA21",
     "pct": 6,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-03",
   "tipo": "legislative",
   "note": "Scadenza regolare (data da confermare). Gabinetto di minoranza molto fragile: elezioni anticipate probabili ben prima.",
   "note_en": "Regular end of term (date to be confirmed). Very fragile minority cabinet: a snap election is likely well before then.",
   "note_de": "Reguläres Ende der Legislaturperiode (Datum noch zu bestätigen). Sehr fragiles Minderheitskabinett: Eine Neuwahl ist deutlich früher wahrscheinlich."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "PolitPro, media sondaggi (11 novembre 2026)",
   "partiti": [
    {
     "partito": "PRO (ex GL-PvdA)",
     "pct": 19.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PVV",
     "pct": 12.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "JA21",
     "pct": 12.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "VVD",
     "pct": 9.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "D66",
     "pct": 9.5,
     "famiglia": "centro"
    },
    {
     "partito": "CDA",
     "pct": 8.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "FvD",
     "pct": 8.1,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "PolitPro, polling average (11 November 2026)",
   "fonte_de": "PolitPro, Umfragedurchschnitt (11. November 2026)"
  },
  "destra_principale": {
   "partito": "PVV",
   "leader": "Geert Wilders",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 12.5,
   "pct_ultime_elezioni": 16.7,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centro",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Il PVV si è stabilizzato intorno al 12% ma la destra nazionalista nel complesso (PVV+JA21+FvD circa 31-32%) cresce, trainata da JA21 di Eerdmans, ormai appaiata al PVV e più accettabile come partner per VVD e CDA. Con i numeri attuali guiderebbe PRO (Klaver), ma un governo VVD-CDA-JA21 (eventualmente con PVV) è uno scenario realistico se la coalizione Jetten cade.",
   "commento_coalizione_en": "The PVV has stabilised around 12% but the nationalist right as a whole (PVV+JA21+FvD, about 31-32%) is growing, driven by Eerdmans' JA21, now level with the PVV and more acceptable as a partner for VVD and CDA. On current numbers PRO (Klaver) would lead, but a VVD-CDA-JA21 government (possibly with the PVV) is a realistic scenario if the Jetten coalition falls.",
   "commento_coalizione_de": "Die PVV hat sich bei rund 12% stabilisiert, doch die nationalistische Rechte insgesamt (PVV+JA21+FvD, etwa 31-32%) wächst, getragen von Eerdmans' JA21, das inzwischen gleichauf mit der PVV liegt und für VVD und CDA als Partner eher akzeptabel ist. Nach den aktuellen Zahlen würde PRO (Klaver) führen, doch eine Regierung VVD-CDA-JA21 (eventuell mit PVV) ist ein realistisches Szenario, falls die Koalition Jetten stürzt."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Dutch_general_election",
   "https://politpro.eu/en/netherlands",
   "https://www.parlement.com/kabinet-jetten-2026-heden",
   "https://nos.nl/artikel/2636518-kabinet-nodigt-zeven-oppositiepartijen-uit-voor-onderhandelingen-belastingplan",
   "https://nltimes.nl/2026/11/03/2027-tax-plan-eu15-bil-purchasing-power-freedom-contribution-scrapped",
   "https://nos.nl/liveblog/2638870-debat-eindigt-zonder-duidelijkheid-over-meerderheden-heinen-wil-het-stap-voor-stap-aanpakken"
  ],
  "anticipate": {
   "data": "2027-09",
   "nota": "Primo gabinetto di minoranza dal 1945, soddisfazione al 24%: caduta e voto anticipato probabili ben prima del 2030.",
   "nota_en": "First minority cabinet since 1945, approval at 24%: a collapse and a snap election are likely well before 2030.",
   "nota_de": "Erstes Minderheitskabinett seit 1945, Zufriedenheit bei 24%: Sturz und Neuwahl deutlich vor 2030 wahrscheinlich."
  },
  "popolazione": 18,
  "ue": true,
  "nome_en": "Netherlands",
  "nome_de": "Niederlande"
 },
 {
  "iso": "056",
  "sigla": "BE",
  "nome": "Belgio",
  "governo": {
   "premier": "Bart De Wever",
   "partito": "N-VA",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "N-VA",
     "famiglia": "centrodestra"
    },
    {
     "partito": "MR",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Les Engagés",
     "famiglia": "centro"
    },
    {
     "partito": "CD&V",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Vooruit",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2025-02",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Coalizione 'Arizona' di maggioranza impegnata in austerità e riforme (pensioni, lavoro) contestate dai sindacati, in crisi sul bilancio 2027 dall'autunno 2026: dopo il fallimento del 'kern' del 1° novembre De Wever ha presentato al re le dimissioni del governo, respinte il 6 novembre; il 23 novembre il 'kern' si è sciolto di nuovo senza intesa, con Vooruit contrario, e il premier ha fissato al 31 dicembre il termine per il bilancio, oltre il quale il governo cadrebbe. Il 30 novembre la riunione dei presidenti si è tenuta senza Rousseau, che chiedeva garanzie preventive su un 'contributo dei milionari' e sull'indicizzazione; il 2 dicembre il Comitato di monitoraggio ha stimato in almeno 8,4 miliardi i risparmi necessari entro il 2029; il 3 dicembre De Wever ha annunciato in Camera un conclave 'fino al traguardo' con tutti e cinque i partiti, mentre il vicepremier Vandenbroucke (Vooruit) rifiutava di negoziare sulle tabelle attuali. Il conclave è iniziato il 7 dicembre al Lambermont con Vooruit presente e prosegue l'8 dicembre, senza rotture né accordo; i dodicesimi provvisori per i primi mesi del 2027 sono in approvazione. Il 4 dicembre la ministra della Giustizia Verlinden (CD&V) è finita sotto pressione per un'inchiesta della procura di Bruxelles su un suo ex vice capo di gabinetto e sulla nomina del presidente del ministero, con l'opposizione che ne chiede le dimissioni. Nel sondaggio flash HLN/VTM (Ipsos, 26 novembre) il Vlaams Belang è al 28,5% nelle Fiandre, N-VA al 21,9%, Vooruit al 13,2%, CD&V al 12,4%; in Vallonia l'ultimo Ipsos (settembre) dà PS 29%, MR 20,3%, PTB 18,9%.",
   "note_en": "The 'Arizona' majority coalition is pursuing austerity and reforms (pensions, labour) contested by the unions and has been in crisis over the 2027 budget since autumn 2026: after the failure of the 'kern' on 1 November De Wever offered the government's resignation to the King, refused on 6 November; on 23 November the 'kern' broke up again without agreement, with Vooruit opposed, and the prime minister set 31 December as the deadline for the budget, beyond which the government would fall. On 30 November the party presidents met without Rousseau, who demanded prior guarantees on a 'millionaires' contribution' and on indexation; on 2 December the Monitoring Committee put the savings needed by 2029 at no less than 8.4 billion; on 3 December De Wever announced in the Chamber a conclave 'to the finish' with all five parties, while Deputy Prime Minister Vandenbroucke (Vooruit) refused to negotiate on the current tables. The conclave began on 7 December at the Lambermont with Vooruit present and continues on 8 December, with neither a break nor a deal; provisional twelfths for the first months of 2027 are being approved. On 4 December Justice Minister Verlinden (CD&V) came under pressure over a Brussels prosecutors' investigation into a former deputy chief of staff and the appointment of the ministry's head, with the opposition demanding her resignation. In the HLN/VTM flash poll (Ipsos, 26 November) Vlaams Belang is at 28.5% in Flanders, N-VA 21.9%, Vooruit 13.2%, CD&V 12.4%; in Wallonia the latest Ipsos (September) has PS 29%, MR 20.3%, PTB 18.9%.",
   "note_de": "Die Mehrheitskoalition 'Arizona' betreibt von den Gewerkschaften bekämpfte Sparpolitik und Reformen (Renten, Arbeit) und steckt seit Herbst 2026 in einer Krise um den Haushalt 2027: Nach dem Scheitern des 'Kern' am 1. November bot De Wever dem König den Rücktritt der Regierung an, der am 6. November abgelehnt wurde; am 23. November löste sich der 'Kern' erneut ohne Einigung auf, Vooruit dagegen, und der Premier setzte den 31. Dezember als Frist für den Haushalt, nach der die Regierung stürzen würde. Am 30. November trafen sich die Parteivorsitzenden ohne Rousseau, der vorab Garantien für einen 'Millionärsbeitrag' und die Indexierung verlangte; am 2. Dezember bezifferte das Monitoringkomitee den Sparbedarf bis 2029 auf mindestens 8,4 Milliarden; am 3. Dezember kündigte De Wever in der Kammer ein Konklave 'bis zum Ziel' mit allen fünf Parteien an, während Vizepremier Vandenbroucke (Vooruit) Verhandlungen auf Basis der aktuellen Tabellen ablehnte. Das Konklave begann am 7. Dezember im Lambermont mit Vooruit und wird am 8. Dezember fortgesetzt, ohne Bruch und ohne Einigung; vorläufige Zwölftel für die ersten Monate 2027 werden verabschiedet. Am 4. Dezember geriet Justizministerin Verlinden (CD&V) wegen Ermittlungen der Brüsseler Staatsanwaltschaft gegen einen früheren stellvertretenden Kabinettschef und zur Ernennung des Ministeriumschefs unter Druck, die Opposition fordert ihren Rücktritt. In der HLN/VTM-Blitzumfrage (Ipsos, 26. November) liegt der Vlaams Belang in Flandern bei 28,5 %, N-VA 21,9 %, Vooruit 13,2 %, CD&V 12,4 %; in der Wallonie sieht die letzte Ipsos-Umfrage (September) PS 29 %, MR 20,3 %, PTB 18,9 %."
  },
  "ultime_elezioni": {
   "data": "2024-06",
   "risultati": [
    {
     "partito": "N-VA",
     "pct": 16.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Vlaams Belang",
     "pct": 13.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "MR",
     "pct": 10.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PTB-PVDA",
     "pct": 9.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "Vooruit",
     "pct": 8.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PS",
     "pct": 8,
     "famiglia": "centrosinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-06",
   "tipo": "legislative",
   "note": "Scadenza fissa quinquennale (giugno 2029, insieme a regionali ed europee). Dimissioni del governo respinte dal re il 6 novembre 2026; dopo il nuovo fallimento del 23 novembre De Wever ha fissato al 31 dicembre il termine per il bilancio 2027, con un conclave dei cinque partiti dal 7 dicembre: senza accordo il governo cade e un voto anticipato nel 2027 diventa possibile.",
   "note_en": "Fixed five-year term (June 2029, together with regional and European elections). The government's resignation was refused by the King on 6 November 2026; after the new failure of 23 November De Wever set 31 December as the deadline for the 2027 budget, with a five-party conclave from 7 December: without a deal the government falls and a snap election in 2027 becomes possible.",
   "note_de": "Feste fünfjährige Legislaturperiode (Juni 2029, zusammen mit Regional- und Europawahlen). Der Rücktritt der Regierung wurde vom König am 6. November 2026 abgelehnt; nach dem erneuten Scheitern am 23. November setzte De Wever den 31. Dezember als Frist für den Haushalt 2027, mit einem Konklave der fünf Parteien ab 7. Dezember: Ohne Einigung stürzt die Regierung und eine Neuwahl 2027 wird möglich."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Ipsos per HLN/VTM (Fiandre, 26 novembre 2026) e Ipsos per Le Soir/RTL (Vallonia, 8-15 settembre 2026): cifre per regione, non nazionali",
   "partiti": [
    {
     "partito": "Vlaams Belang (Fiandre)",
     "pct": 28.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "N-VA (Fiandre)",
     "pct": 21.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Vooruit (Fiandre)",
     "pct": 13.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "CD&V (Fiandre)",
     "pct": 12.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PS (Vallonia)",
     "pct": 29,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "MR (Vallonia)",
     "pct": 20.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PTB (Vallonia)",
     "pct": 18.9,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Ipsos for HLN/VTM (Flanders, 26 November 2026) and Ipsos for Le Soir/RTL (Wallonia, 8-15 September 2026): regional figures, not national",
   "fonte_de": "Ipsos für HLN/VTM (Flandern, 26. November 2026) und Ipsos für Le Soir/RTL (Wallonien, 8.-15. September 2026): regionale Zahlen, nicht national"
  },
  "destra_principale": {
   "partito": "Vlaams Belang",
   "leader": "Tom Van Grieken",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 28.5,
   "pct_ultime_elezioni": 13.8,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Il Vlaams Belang è primo partito nelle Fiandre (28,5% nel flash Ipsos del 26 novembre) ma resta escluso dal cordone sanitario: con i numeri attuali un nuovo esecutivo verrebbe ancora formato da N-VA e MR, anche se la crisi di bilancio potrebbe portare a un voto anticipato nel 2027. Solo se N-VA rompesse il cordone (ipotesi che De Wever esclude) la destra nazionalista potrebbe entrare al governo federale o fiammingo.",
   "commento_coalizione_en": "Vlaams Belang is the largest party in Flanders (28.5% in the Ipsos flash poll of 26 November) but remains excluded by the cordon sanitaire: on current numbers a new executive would still be formed by N-VA and MR, even if the budget crisis could lead to a snap election in 2027. Only if N-VA broke the cordon (which De Wever rules out) could the nationalist right enter the federal or Flemish government.",
   "commento_coalizione_de": "Der Vlaams Belang ist in Flandern stärkste Partei (28,5 % in der Ipsos-Blitzumfrage vom 26. November), bleibt aber durch den Cordon sanitaire ausgeschlossen: Mit den aktuellen Zahlen würde eine neue Regierung weiterhin von N-VA und MR gebildet, auch wenn die Haushaltskrise zu einer Neuwahl 2027 führen könnte. Nur wenn die N-VA den Cordon bräche (was De Wever ausschließt), könnte die nationalistische Rechte in die föderale oder flämische Regierung einziehen."
  },
  "fonti": [
   "https://politpro.eu/nl/belgie",
   "https://www.vrt.be/vrtnws/nl/2026/05/26/de-stemming-peiling/",
   "https://en.wikipedia.org/wiki/2024_Belgian_federal_election",
   "https://www.vrt.be/vrtnws/nl/liveblog/geen-state-of-the-union-in-kamer-burger-kijkt-met-open-mond-na~1790599460224/",
   "https://vrt.be/vrtnws/nl/liveblog/federale-kern-uiteen-zonder-akkoord-premier-de-wever-trekt-naar~1793247532380",
   "https://www.vrt.be/vrtnws/nl/2026/11/06/de-wever-begroting-koning-ontslag/"
  ],
  "popolazione": 11.8,
  "ue": true,
  "nome_en": "Belgium",
  "nome_de": "Belgien"
 },
 {
  "iso": "040",
  "sigla": "AT",
  "nome": "Austria",
  "governo": {
   "premier": "Christian Stocker",
   "partito": "ÖVP",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "ÖVP",
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPÖ",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NEOS",
     "famiglia": "centro"
    }
   ],
   "dal": "2025-03",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Coalizione tripartita nero-rosso-rosa in forte difficoltà: FPÖ al 39-40% e coalizione al 40% nei sondaggi. Dopo il ritiro annunciato da Babler, l'8 ottobre 2026 la SPÖ ha nominato Holzleitner e Kucher co-presidenti ad interim; Marterbauer dovrebbe diventare vicecancelliere a gennaio 2027 e il congresso straordinario non si terrà prima di fine marzo-inizio aprile 2027. Il 15 ottobre il Nationalrat ha respinto la mozione di sfiducia della FPÖ; Stocker esclude elezioni anticipate e insiste che la coalizione 'funziona', mentre Kickl definisce 'possibile' un voto anticipato nel 2027. La 'Reformpartnerschaft' tra Stato federale, Länder e Comuni è nella fase finale dei negoziati e la FPÖ porta il caro-energia nella plenaria del Nationalrat della settimana del 9 dicembre. Nella Lazarsfeld del 23 novembre-1° dicembre la FPÖ torna al 40%, pari alla somma dei tre partiti di coalizione: ÖVP 19%, SPÖ 16%, NEOS 5%; i tre scenderebbero da 109 a 78 mandati su 183 (maggioranza 92).",
   "note_en": "The three-party black-red-pink coalition is in deep trouble: FPÖ at 39-40% and the coalition at 40% in the polls. After Babler's announced withdrawal, on 8 October 2026 the SPÖ appointed Holzleitner and Kucher as interim co-leaders; Marterbauer is expected to become vice-chancellor in January 2027 and the extraordinary congress will not be held before late March-early April 2027. On 15 October the Nationalrat rejected the FPÖ's no-confidence motion; Stocker rules out early elections and insists the coalition 'works', while Kickl calls a snap election in 2027 'possible'. The 'reform partnership' between the federal state, the Länder and municipalities is in the final stretch of negotiations and the FPÖ is bringing energy prices to the Nationalrat plenary in the week of 9 December. In the Lazarsfeld poll of 23 November-1 December the FPÖ is back at 40%, equal to the three coalition parties combined: ÖVP 19%, SPÖ 16%, NEOS 5%; the three would fall from 109 to 78 of 183 seats (majority 92).",
   "note_de": "Die schwarz-rot-pinke Dreierkoalition steckt tief in Schwierigkeiten: FPÖ bei 39-40 % und Koalition bei 40 % in den Umfragen. Nach Bablers angekündigtem Rückzug ernannte die SPÖ am 8. Oktober 2026 Holzleitner und Kucher zu interimistischen Co-Vorsitzenden; Marterbauer soll im Januar 2027 Vizekanzler werden, der Sonderparteitag findet nicht vor Ende März-Anfang April 2027 statt. Am 15. Oktober lehnte der Nationalrat den Misstrauensantrag der FPÖ ab; Stocker schließt Neuwahlen aus und betont, die Koalition 'funktioniert', während Kickl eine Neuwahl 2027 für 'möglich' hält. Die 'Reformpartnerschaft' von Bund, Ländern und Gemeinden ist im Endspurt der Verhandlungen, und die FPÖ bringt die Energiepreise in der Plenarwoche des Nationalrats ab 9. Dezember auf die Tagesordnung. In der Lazarsfeld-Umfrage vom 23. November-1. Dezember liegt die FPÖ wieder bei 40 %, so viel wie die drei Koalitionsparteien zusammen: ÖVP 19 %, SPÖ 16 %, NEOS 5 %; die drei fielen von 109 auf 78 von 183 Mandaten (Mehrheit 92)."
  },
  "ultime_elezioni": {
   "data": "2024-09",
   "risultati": [
    {
     "partito": "FPÖ",
     "pct": 28.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "ÖVP",
     "pct": 26.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPÖ",
     "pct": 21.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NEOS",
     "pct": 9.1,
     "famiglia": "centro"
    },
    {
     "partito": "Grüne",
     "pct": 8.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "KPÖ",
     "pct": 2.4,
     "famiglia": "sinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-09",
   "tipo": "legislative",
   "note": "Scadenza naturale (autunno 2029); pressione crescente per il voto anticipato data la crisi della coalizione.",
   "note_en": "End of the regular term (autumn 2029); growing pressure for a snap election given the coalition crisis.",
   "note_de": "Reguläres Ende der Legislaturperiode (Herbst 2029); angesichts der Koalitionskrise wachsender Druck in Richtung Neuwahl."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Lazarsfeld per oe24 (23 novembre - 1° dicembre 2026)",
   "partiti": [
    {
     "partito": "FPÖ",
     "pct": 40,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "ÖVP",
     "pct": 19,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPÖ",
     "pct": 16,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Grüne",
     "pct": 13,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NEOS",
     "pct": 5,
     "famiglia": "centro"
    },
    {
     "partito": "KPÖ",
     "pct": 3,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Lazarsfeld for oe24 (23 November - 1 December 2026)",
   "fonte_de": "Lazarsfeld für oe24 (23. November - 1. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "FPÖ",
   "leader": "Herbert Kickl",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 40,
   "pct_ultime_elezioni": 28.8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con la FPÖ al 40% e i tre partiti di coalizione al 40% complessivo (78 seggi su 183 secondo Lazarsfeld), alle prossime elezioni Kickl sarebbe quasi certamente incaricato e potrebbe governare con la ÖVP come junior partner o persino sfiorare la maggioranza assoluta in seggi. È il caso più maturo in Europa per un governo guidato dalla destra nazionalista.",
   "commento_coalizione_en": "With the FPÖ at 40% and the three coalition parties at 40% combined (78 of 183 seats according to Lazarsfeld), Kickl would almost certainly be asked to form a government after the next election and could govern with the ÖVP as junior partner or even come close to an absolute majority of seats. It is the most mature case in Europe for a government led by the nationalist right.",
   "commento_coalizione_de": "Mit der FPÖ bei 40 % und den drei Koalitionsparteien bei zusammen 40 % (78 von 183 Sitzen laut Lazarsfeld) würde Kickl nach der nächsten Wahl fast sicher den Regierungsauftrag erhalten und könnte mit der ÖVP als Juniorpartner regieren oder sogar an eine absolute Sitzmehrheit heranreichen. Es ist der reifste Fall in Europa für eine von der nationalistischen Rechten geführte Regierung."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Austrian_legislative_election",
   "https://www.boerse-express.com/news/articles/fpoe-bei-38-prozent-umfrage-sieht-oesterreichs-koalition-ohne-mehrheit-951673",
   "https://orf.at/stories/3444111/",
   "https://www.oe24.at/a/aktuelle-umfrage-spoe-ist-wieder-auf-rekord-tiefstand-900130629"
  ],
  "anticipate": {
   "data": "2027-09",
   "nota": "Coalizione tripartita sotto il 50% nei sondaggi e in crisi di leadership: il voto anticipato è più probabile della scadenza naturale del 2029.",
   "nota_en": "Three-party coalition below 50% in the polls and in a leadership crisis: a snap election is more likely than the regular end of term in 2029.",
   "nota_de": "Dreierkoalition unter 50% in den Umfragen und in einer Führungskrise: Eine Neuwahl ist wahrscheinlicher als das reguläre Ende der Legislaturperiode 2029."
  },
  "popolazione": 9.2,
  "ue": true,
  "nome_en": "Austria",
  "nome_de": "Österreich"
 },
 {
  "iso": "616",
  "sigla": "PL",
  "nome": "Polonia",
  "governo": {
   "premier": "Donald Tusk",
   "partito": "KO",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "KO",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Polska 2050",
     "famiglia": "centro"
    },
    {
     "partito": "PSL",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Lewica",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2023-12",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Coalizione pro-UE di Tusk a un anno dal voto del 2027, con il presidente Karol Nawrocki (area PiS) che usa il veto a raffica: il 13 novembre ha bloccato la legge sul blocco dei contenuti illegali online (attuazione del DSA), il 27 novembre la riforma delle soglie PIT/CIT e la legge sulla salute pubblica, il 30 novembre le due leggi che liberalizzavano l'aborto (depenalizzazione dell'aiuto e ripristino dell'aborto per gravi malformazioni) invocando l'articolo 38 della Costituzione; Tusk: 'troveremo un'altra strada', il maresciallo del Sejm Czarzasty annuncia ricorsi al Tribunale costituzionale. Secondo la stampa (3 dicembre) la cancelleria presidenziale non riconoscerà le sentenze del Tribunale guidato da Korwin-Piotrowska, non invierà più leggi al Tribunale e userà i veti fino alle elezioni del 2027, considerando Święczkowski (sospeso e privato dell'immunità il 17 novembre) presidente legittimo. Polska 2050 è crollata (circa 1%) e la destra è frammentata tra PiS, Konfederacja, Korona (KKP) e Rozwój Plus di Morawiecki. Nei sondaggi il PiS resta ai minimi: IBRiS per Onet (27-29 novembre) KO 30,3%, PiS 17,5%, Konfederacja 12,8%, KKP 9%, Lewica 7,1%, Rozwój Plus 6%, PSL 5,3%; Social Changes dà il PiS al 26%; nell'aggregato Atlas Polityczny del 7 dicembre KO 33%, PiS 21,9%, Konfederacja 13,5%, KKP 8,6%, Lewica 7,2%.",
   "note_en": "Tusk's pro-EU coalition is a year from the 2027 vote, with President Karol Nawrocki (PiS camp) vetoing at will: on 13 November he blocked the law on blocking illegal online content (DSA implementation), on 27 November the reform of PIT/CIT thresholds and the public-health law, and on 30 November the two laws liberalising abortion (decriminalising assistance and restoring abortion for severe foetal defects), citing article 38 of the Constitution; Tusk: 'we will find another way', Sejm Marshal Czarzasty announces referrals to the Constitutional Tribunal. According to the press (3 December) the presidential chancellery will not recognise rulings of the Tribunal led by Korwin-Piotrowska, will no longer send laws to the Tribunal and will use vetoes until the 2027 election, regarding Święczkowski (suspended and stripped of immunity on 17 November) as the legitimate president. Polska 2050 has collapsed (about 1%) and the right is fragmented between PiS, Konfederacja, Korona (KKP) and Morawiecki's Rozwój Plus. In the polls PiS remains at its lows: IBRiS for Onet (27-29 November) KO 30.3%, PiS 17.5%, Konfederacja 12.8%, KKP 9%, Lewica 7.1%, Rozwój Plus 6%, PSL 5.3%; Social Changes has PiS at 26%; in the Atlas Polityczny aggregate of 7 December KO 33%, PiS 21.9%, Konfederacja 13.5%, KKP 8.6%, Lewica 7.2%.",
   "note_de": "Tusks pro-europäische Koalition steht ein Jahr vor der Wahl 2027, während Präsident Karol Nawrocki (PiS-Lager) Vetos in Serie einlegt: Am 13. November blockierte er das Gesetz zur Sperrung illegaler Online-Inhalte (DSA-Umsetzung), am 27. November die Reform der PIT/CIT-Schwellen und das Gesetz zur öffentlichen Gesundheit, am 30. November die beiden Gesetze zur Liberalisierung der Abtreibung (Entkriminalisierung der Beihilfe und Wiederzulassung bei schweren Fehlbildungen) unter Berufung auf Artikel 38 der Verfassung; Tusk: 'Wir finden einen anderen Weg', Sejm-Marschall Czarzasty kündigt Anträge beim Verfassungsgericht an. Laut Presse (3. Dezember) wird die Präsidialkanzlei Urteile des von Korwin-Piotrowska geführten Gerichts nicht anerkennen, keine Gesetze mehr dorthin schicken und bis zur Wahl 2027 auf Vetos setzen; Święczkowski (am 17. November suspendiert und der Immunität enthoben) gilt ihr weiter als rechtmäßiger Präsident. Polska 2050 ist eingebrochen (rund 1 %), die Rechte zersplittert zwischen PiS, Konfederacja, Korona (KKP) und Morawieckis Rozwój Plus. In den Umfragen bleibt die PiS auf Tiefstwerten: IBRiS für Onet (27.-29. November) KO 30,3 %, PiS 17,5 %, Konfederacja 12,8 %, KKP 9 %, Lewica 7,1 %, Rozwój Plus 6 %, PSL 5,3 %; Social Changes sieht die PiS bei 26 %; im Atlas-Polityczny-Aggregat vom 7. Dezember KO 33 %, PiS 21,9 %, Konfederacja 13,5 %, KKP 8,6 %, Lewica 7,2 %."
  },
  "ultime_elezioni": {
   "data": "2023-10",
   "risultati": [
    {
     "partito": "PiS",
     "pct": 35.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KO",
     "pct": 30.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Trzecia Droga",
     "pct": 14.4,
     "famiglia": "centro"
    },
    {
     "partito": "Lewica",
     "pct": 8.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Konfederacja",
     "pct": 7.2,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-10",
   "tipo": "legislative",
   "note": "Scadenza naturale della legislatura (autunno 2027).",
   "note_en": "End of the regular parliamentary term (autumn 2027).",
   "note_de": "Reguläres Ende der Legislaturperiode (Herbst 2027)."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Atlas Polityczny, media sondaggi (7 dicembre 2026)",
   "partiti": [
    {
     "partito": "KO",
     "pct": 33,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PiS",
     "pct": 21.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Konfederacja",
     "pct": 13.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKP",
     "pct": 8.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lewica",
     "pct": 7.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Rozwój Plus",
     "pct": 5.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PSL",
     "pct": 4,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "Atlas Polityczny, polling average (7 December 2026)",
   "fonte_de": "Atlas Polityczny, Umfragedurchschnitt (7. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "PiS",
   "leader": "Jarosław Kaczyński",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 21.9,
   "pct_ultime_elezioni": 35.4,
   "trend": "in_calo"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "KO è primo partito ma la coalizione di governo è stimata attorno al 45% dei seggi; PiS, Konfederacja e KKP (più Rozwój Plus) sommano circa il 50% e potrebbero formare una maggioranza di destra, anche se PiS perde consensi a favore di Konfederacja e Korona. La destra radicale può realisticamente governare nel 2027 in coalizione a guida PiS.",
   "commento_coalizione_en": "KO is the largest party but the governing coalition is estimated at around 45% of seats; PiS, Konfederacja and KKP (plus Rozwój Plus) total around 50% and could form a right-wing majority, even though PiS is losing support to Konfederacja and Korona. The radical right can realistically govern in 2027 in a PiS-led coalition.",
   "commento_coalizione_de": "KO ist stärkste Partei, aber die Regierungskoalition wird auf rund 45% der Sitze geschätzt; PiS, Konfederacja und KKP (plus Rozwój Plus) kommen zusammen auf rund 50% und könnten eine rechte Mehrheit bilden, auch wenn die PiS Stimmen an Konfederacja und Korona verliert. Die radikale Rechte kann 2027 realistisch in einer Koalition unter Führung der PiS regieren."
  },
  "fonti": [
   "https://politpro.eu/en/poland",
   "https://notesfrompoland.com/2026/10/15/everything-you-need-to-know-one-year-ahead-of-polands-parliamentary-elections/",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Polish_parliamentary_election",
   "https://www.rp.pl/sady-i-trybunaly/art45423931-co-dzieje-sie-w-trybunale-konstytucyjnym-policja-i-zawieszenie-swieczkowskiego",
   "https://www.pap.pl/aktualnosci/cbos-ko-281-proc-pis-158-proc-konfederacja-154-proc",
   "https://tvn24.pl/polska/premier-donald-tusk-o-decyzji-w-sprawie-trybunalu-konstytucyjnego-st9331844"
  ],
  "popolazione": 36.6,
  "ue": true,
  "nome_en": "Poland",
  "nome_de": "Polen"
 },
 {
  "iso": "348",
  "sigla": "HU",
  "nome": "Ungheria",
  "governo": {
   "premier": "Péter Magyar",
   "partito": "Tisza",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "Tisza",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2026-05",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Alle elezioni del 12 aprile 2026 Tisza ha ottenuto 141 seggi su 199 (maggioranza dei due terzi), ponendo fine a 16 anni di governo Orbán; Magyar è premier dal 9 maggio 2026, Orbán resta leader dell'opposizione. Il 4 dicembre il governo ha avviato la consultazione pubblica sul processo costituente: bozza di legge sulla procedura (osservazioni entro il 12 dicembre), questionario online fino al 15 gennaio 2027, legge quadro in Parlamento a febbraio, un organo costituente con politici, giuristi e società civile, poi voto parlamentare e referendum confermativo. Il bilancio 2027 (deficit al 4,9%) va al voto finale il 13-14 dicembre; la Corte costituzionale ha annullato la legge sul controllo del patrimonio statale, che il governo ripresenterà in forma più forte; annunciate le uscite del presidente della Curia Varga entro febbraio e del presidente della Corte dei conti Windisch; dall'8 dicembre finiscono i tetti ai margini commerciali. Nella seduta straordinaria del 7 dicembre Tisza ha proposto di far cessare dal 1° gennaio i mandati dei vertici dell'autorità per la concorrenza e Magyar ha denunciato 'abusi sistemici' dei servizi segreti sotto il governo precedente. In Europa Budapest ha sbloccato il 20 novembre i cluster 4 e 5 di Ucraina e Moldova, ma giudica 'inaccettabile' la proposta di bilancio 2028-2034 e vuole il finanziamento dell'Ucraina fuori dal bilancio UE. Nei sondaggi Tisza resta tra il 59% e il 68% dei votanti certi: Republikon (19-24 novembre) Tisza 67%, Fidesz 23%, Mi Hazánk 7%; Nézőpont (10-13 novembre) 62-27-9; 21 Kutató 68-24-6.",
   "note_en": "In the election of 12 April 2026 Tisza won 141 of 199 seats (a two-thirds majority), ending 16 years of Orbán government; Magyar has been prime minister since 9 May 2026 and Orbán remains opposition leader. On 4 December the government launched the public consultation on the constitution-making process: a draft law on the procedure (comments by 12 December), an online questionnaire until 15 January 2027, a framework law in Parliament in February, a constituent body of politicians, lawyers and civil society, then a parliamentary vote and a confirmatory referendum. The 2027 budget (deficit 4.9%) goes to its final vote on 13-14 December; the Constitutional Court struck down the law on scrutiny of state assets, which the government will resubmit in stronger form; the departures of Curia president Varga by February and of Court of Auditors president Windisch were announced; price-margin caps end on 8 December. In the extraordinary sitting of 7 December Tisza proposed ending the mandates of the competition authority's leadership from 1 January and Magyar denounced 'systemic abuses' by the secret services under the previous government. In Europe Budapest unblocked clusters 4 and 5 for Ukraine and Moldova on 20 November, but calls the 2028-2034 budget proposal 'unacceptable' and wants Ukraine funding kept outside the EU budget. In the polls Tisza stays between 59% and 68% of certain voters: Republikon (19-24 November) Tisza 67%, Fidesz 23%, Mi Hazánk 7%; Nézőpont (10-13 November) 62-27-9; 21 Kutató 68-24-6.",
   "note_de": "Bei der Wahl vom 12. April 2026 gewann Tisza 141 von 199 Sitzen (Zweidrittelmehrheit) und beendete 16 Jahre Orbán-Regierung; Magyar ist seit 9. Mai 2026 Ministerpräsident, Orbán bleibt Oppositionsführer. Am 4. Dezember startete die Regierung die öffentliche Konsultation zum Verfassungsprozess: Gesetzentwurf zum Verfahren (Stellungnahmen bis 12. Dezember), Online-Fragebogen bis 15. Januar 2027, Rahmengesetz im Parlament im Februar, ein verfassungsgebendes Gremium aus Politikern, Juristen und Zivilgesellschaft, dann Parlamentsabstimmung und bestätigendes Referendum. Der Haushalt 2027 (Defizit 4,9 %) kommt am 13.-14. Dezember zur Schlussabstimmung; das Verfassungsgericht kippte das Gesetz zur Kontrolle des Staatsvermögens, das die Regierung verschärft neu einbringen will; angekündigt wurden der Abgang von Kurienpräsident Varga bis Februar und von Rechnungshofpräsident Windisch; am 8. Dezember enden die Margenobergrenzen im Handel. In der Sondersitzung am 7. Dezember schlug Tisza vor, die Mandate der Spitze der Wettbewerbsbehörde zum 1. Januar zu beenden, und Magyar prangerte 'systematischen Missbrauch' der Geheimdienste unter der Vorgängerregierung an. In Europa gab Budapest am 20. November die Cluster 4 und 5 für die Ukraine und Moldau frei, nennt den Haushaltsvorschlag 2028-2034 aber 'inakzeptabel' und will die Ukraine-Finanzierung außerhalb des EU-Haushalts. In den Umfragen bleibt Tisza bei 59-68 % der sicheren Wähler: Republikon (19.-24. November) Tisza 67 %, Fidesz 23 %, Mi Hazánk 7 %; Nézőpont (10.-13. November) 62-27-9; 21 Kutató 68-24-6."
  },
  "ultime_elezioni": {
   "data": "2026-04",
   "risultati": [
    {
     "partito": "Tisza",
     "pct": 53.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fidesz-KDNP",
     "pct": 38.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Mi Hazánk",
     "pct": 5.6,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-04",
   "tipo": "legislative",
   "note": "Scadenza naturale della legislatura.",
   "note_en": "End of the regular parliamentary term.",
   "note_de": "Reguläres Ende der Legislaturperiode."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Republikon Intézet (19-24 novembre 2026, pubblicato 28 novembre), votanti certi",
   "partiti": [
    {
     "partito": "Tisza",
     "pct": 67,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fidesz-KDNP",
     "pct": 23,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Mi Hazánk",
     "pct": 7,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Republikon Institute (19-24 November 2026, published 28 November), certain voters",
   "fonte_de": "Republikon-Institut (19.-24. November 2026, veröffentlicht am 28. November), sichere Wähler"
  },
  "destra_principale": {
   "partito": "Fidesz-KDNP",
   "leader": "Viktor Orbán",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 23,
   "pct_ultime_elezioni": 38.6,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Tisza domina con oltre il 60% nei sondaggi; Fidesz è crollato dal 38,6% al 20-25% tra i votanti certi, mentre Mi Hazánk (ESN) cresce all'8-11%. Un ritorno della destra nazionalista al governo entro il 2030 appare oggi improbabile.",
   "commento_coalizione_en": "Tisza dominates with more than 60% in the polls; Fidesz has collapsed from 38.6% to 20-25% among certain voters, while Mi Hazánk (ESN) grows to 8-11%. A return of the nationalist right to government by 2030 looks unlikely today.",
   "commento_coalizione_de": "Tisza dominiert mit über 60 % in den Umfragen; Fidesz ist von 38,6 % auf 20-25 % unter den sicheren Wählern eingebrochen, während Mi Hazánk (ESN) auf 8-11 % wächst. Eine Rückkehr der nationalistischen Rechten an die Regierung bis 2030 erscheint derzeit unwahrscheinlich."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Hungarian_parliamentary_election",
   "https://politpro.eu/en/hungary",
   "https://index.hu/belfold/2026/10/22/publicus-felmeres-tisza-part-fidesz-tamogatas-magyar-peter-orban-viktor",
   "https://m.echo24.cz/a/H5eMj/zpravy-domov-babis-s-magyarem-ozivuji-v4",
   "https://telex.hu/belfold/2026/11/09/median-partpreferenciak-november-felmeres-tisza-part-fidesz"
  ],
  "popolazione": 9.6,
  "ue": true,
  "nome_en": "Hungary",
  "nome_de": "Ungarn"
 },
 {
  "iso": "203",
  "sigla": "CZ",
  "nome": "Repubblica Ceca",
  "governo": {
   "premier": "Andrej Babiš",
   "partito": "ANO",
   "famiglia": "destra_nazionalista",
   "coalizione": [
    {
     "partito": "ANO",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "SPD",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Motoristé",
     "famiglia": "destra_nazionalista"
    }
   ],
   "dal": "2025-12",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Terzo governo Babiš (ANO 9 ministri, Motoristé 4, SPD 3), nominato il 9 dicembre 2025; Tomio Okamura (SPD) è presidente della Camera. ANO è classificato qui come destra nazionalista perché membro di Patrioti per l'Europa e alleato di SPD, pur restando un partito populista a vocazione tecnocratica. Il governo ha superato una mozione di sfiducia il 1° ottobre 2026, ma alle amministrative e senatoriali di ottobre ha perso Praga, Brno e tutti i ballottaggi per il Senato. Il 2 dicembre la Camera ha approvato in terza lettura il bilancio 2027 (deficit di 386 miliardi di corone, il secondo più alto di sempre) con 104 sì e 88 no, respingendo tutti gli emendamenti dell'opposizione, e la novella sulle pensioni (assegno una tantum di 2.000 corone a 2,8 milioni di pensionati, maggiorazioni per gli ultraottantenni). La legge che abolisce il canone di Česká televize e Český rozhlas, dopo lo sciopero delle emittenti del 3 novembre, tornerà in seconda lettura verso metà gennaio con il canone 'volontario' promesso da Babiš. Nello STEM per CNN Prima News del 23 novembre-1° dicembre ANO risale al 31,6%, STAN 17,2%, ODS 10,7%, SPD 7,7%, Piráti 6,4%, KDU-ČSL 5,4%, mentre i Motoristé scendono al 3,5%, sotto la soglia del 5%.",
   "note_en": "Third Babiš government (ANO 9 ministers, Motoristé 4, SPD 3), appointed on 9 December 2025; Tomio Okamura (SPD) is Speaker of the Chamber. ANO is classified here as nationalist right because it belongs to Patriots for Europe and is allied with the SPD, while remaining a populist party with a technocratic streak. The government survived a no-confidence motion on 1 October 2026, but lost Prague, Brno and every Senate run-off in the October local and Senate elections. On 2 December the Chamber passed the 2027 budget at third reading (a deficit of 386 billion crowns, the second-largest ever) by 104 to 88, rejecting all opposition amendments, and the pension amendment (a one-off 2,000-crown payment to 2.8 million pensioners, top-ups for the over-80s). The law abolishing the licence fee for Czech Television and Czech Radio, after the broadcasters' strike of 3 November, returns for second reading around mid-January with the 'voluntary' fee promised by Babiš. In the STEM poll for CNN Prima News of 23 November-1 December ANO recovers to 31.6%, STAN 17.2%, ODS 10.7%, SPD 7.7%, Pirates 6.4%, KDU-ČSL 5.4%, while the Motorists fall to 3.5%, below the 5% threshold.",
   "note_de": "Dritte Regierung Babiš (ANO 9 Minister, Motoristé 4, SPD 3), ernannt am 9. Dezember 2025; Tomio Okamura (SPD) ist Präsident der Abgeordnetenkammer. ANO wird hier als nationalistische Rechte eingestuft, weil sie Mitglied der Patrioten für Europa und mit der SPD verbündet ist, obwohl sie eine populistische Partei mit technokratischer Ausrichtung bleibt. Die Regierung überstand am 1. Oktober 2026 einen Misstrauensantrag, verlor aber bei den Kommunal- und Senatswahlen im Oktober Prag, Brünn und alle Senatsstichwahlen. Am 2. Dezember verabschiedete die Kammer in dritter Lesung den Haushalt 2027 (Defizit 386 Milliarden Kronen, das zweithöchste je) mit 104 zu 88 Stimmen, lehnte alle Änderungsanträge der Opposition ab und billigte die Rentennovelle (Einmalzahlung von 2.000 Kronen an 2,8 Millionen Rentner, Zuschläge für über 80-Jährige). Das Gesetz zur Abschaffung der Rundfunkgebühr für Česká televize und Český rozhlas kommt nach dem Senderstreik vom 3. November um Mitte Januar mit der von Babiš versprochenen 'freiwilligen' Gebühr in zweite Lesung. In der STEM-Umfrage für CNN Prima News vom 23. November-1. Dezember erholt sich ANO auf 31,6 %, STAN 17,2 %, ODS 10,7 %, SPD 7,7 %, Piraten 6,4 %, KDU-ČSL 5,4 %, während die Motoristé auf 3,5 % fallen, unter die 5-Prozent-Hürde."
  },
  "ultime_elezioni": {
   "data": "2025-10",
   "risultati": [
    {
     "partito": "ANO",
     "pct": 34.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "SPOLU",
     "pct": 23.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "STAN",
     "pct": 11.2,
     "famiglia": "centro"
    },
    {
     "partito": "Piráti",
     "pct": 9,
     "famiglia": "centro"
    },
    {
     "partito": "SPD",
     "pct": 7.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Motoristé",
     "pct": 6.8,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-10",
   "tipo": "legislative",
   "note": "Scadenza naturale; presidenziali a gennaio 2028.",
   "note_en": "End of the regular term; presidential election in January 2028.",
   "note_de": "Reguläres Ende der Legislaturperiode; Präsidentschaftswahl im Januar 2028."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "STEM per CNN Prima News (23 novembre - 1° dicembre 2026, pubblicato 6 dicembre)",
   "partiti": [
    {
     "partito": "ANO",
     "pct": 31.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "STAN",
     "pct": 17.2,
     "famiglia": "centro"
    },
    {
     "partito": "ODS",
     "pct": 10.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPD",
     "pct": 7.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Piráti",
     "pct": 6.4,
     "famiglia": "centro"
    },
    {
     "partito": "KDU-ČSL",
     "pct": 5.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Motoristé",
     "pct": 3.5,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "STEM for CNN Prima News (23 November - 1 December 2026, published 6 December)",
   "fonte_de": "STEM für CNN Prima News (23. November - 1. Dezember 2026, veröffentlicht am 6. Dezember)"
  },
  "destra_principale": {
   "partito": "ANO",
   "leader": "Andrej Babiš",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 31.6,
   "pct_ultime_elezioni": 34.5,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "ANO resta primo ed è risalito al 31,6% in STEM, ma l'attuale maggioranza ANO-SPD-Motoristé sarebbe a rischio: i Motoristé sono scesi al 3,5%, sotto la soglia del 5%, e l'opposizione (STAN, ODS, Piráti) cresce, come confermano comunali e senatoriali di ottobre 2026. La destra radicale (SPD) governa già oggi come partner minore e potrebbe restarlo, ma dipende dalla tenuta di ANO.",
   "commento_coalizione_en": "ANO remains first and has recovered to 31.6% in STEM, but the current ANO-SPD-Motorists majority would be at risk: the Motorists have fallen to 3.5%, below the 5% threshold, and the opposition (STAN, ODS, Pirates) is growing, as the October 2026 local and Senate elections confirmed. The radical right (SPD) already governs as a junior partner and could remain one, but it depends on ANO holding up.",
   "commento_coalizione_de": "ANO bleibt vorn und hat sich bei STEM auf 31,6 % erholt, doch die aktuelle Mehrheit ANO-SPD-Motoristé wäre in Gefahr: Die Motoristé sind auf 3,5 % gefallen, unter die 5-Prozent-Hürde, und die Opposition (STAN, ODS, Piraten) wächst, wie die Kommunal- und Senatswahlen vom Oktober 2026 bestätigten. Die radikale Rechte (SPD) regiert bereits als Juniorpartner und könnte es bleiben, hängt aber von der Stärke von ANO ab."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2025_Czech_parliamentary_election",
   "https://politpro.eu/en/czechia",
   "https://balkaninsight.com/2026/10/12/czech-local-elections-deliver-warning-to-babiss-governing-coalition/rd/",
   "https://m.echo24.cz/a/HUFFb/babis-poplatky-televize-rozhlas-studenti-protesty-stavka-media-financovani-vlada-snemovna-opozice-demokracie-obstrukce-nku",
   "https://www.blesk.cz/clanek/zpravy-politika/852386/pruzkum-ano-a-stan-posilily-motoriste-by-se-do-snemovny-nedostali.html"
  ],
  "popolazione": 10.9,
  "ue": true,
  "nome_en": "Czech Republic",
  "nome_de": "Tschechien"
 },
 {
  "iso": "703",
  "sigla": "SK",
  "nome": "Slovacchia",
  "governo": {
   "premier": "Robert Fico",
   "partito": "Smer-SD",
   "famiglia": "sinistra",
   "coalizione": [
    {
     "partito": "Smer-SD",
     "famiglia": "sinistra"
    },
    {
     "partito": "Hlas-SD",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SNS",
     "famiglia": "destra_nazionalista"
    }
   ],
   "dal": "2023-10",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": true,
   "note": "Smer è nominalmente socialdemocratico ma ha compiuto una svolta nazional-populista e filo-russa. Dopo la rimozione del vicepremier Taraba (29 settembre 2026) e il passaggio di due deputati al suo gruppo, la coalizione Smer-Hlas-SNS è scesa a 75 seggi su 150, uno sotto la maggioranza, e l'11 novembre la novella sui 'pentiti' è stata respinta. Fico governa legge per legge: il 1° dicembre ha dichiarato che 'il Parlamento funziona e il governo ha la maggioranza necessaria' e la richiesta del gruppo Taraba di rinviare il voto sulla novella penale è stata respinta (73 voti su 75 necessari); il 2 dicembre il Parlamento ha approvato con 76 voti, i 75 della coalizione più l'indipendente Ferenčák (lui stesso imputato per uno dei reati aboliti), la modifica del Codice di procedura penale che cancella i reati di 'vantaggio indebito' e 'piegamento del diritto', con l'opposizione che parla di scandalo; decide ora il presidente Pellegrini. Le elezioni anticipate non sono più minacciate: Pellegrini le dice possibili 'solo se lo decide Fico' e la SNS (al 4%) non voterebbe l'abbreviazione della legislatura. Il 25 novembre Fico ha confermato che la Slovacchia resterà fuori dal nuovo prestito UE all'Ucraina. Nei sondaggi PS e Demokrati, in lista comune, sono primi: AKO (17-28 novembre) PS+Demokrati 24,2%, Smer 17,2%, Republika 10,7%, Slovensko 8,7%, SaS 8,4%, Hlas 8,1%, KDH 7,9%, SNS 4,4%; Ipsos (16-20 novembre) PS+Demokrati 24,1%, Smer 17,2%, Republika 12,3%.",
   "note_en": "Smer is nominally social-democratic but has taken a national-populist, pro-Russian turn. After the removal of Deputy Prime Minister Taraba (29 September 2026) and the move of two MPs to his group, the Smer-Hlas-SNS coalition fell to 75 of 150 seats, one short of a majority, and on 11 November the 'cooperating witness' amendment was rejected. Fico governs law by law: on 1 December he declared that 'Parliament works and the government has the necessary majority' and the Taraba group's request to postpone the vote on the criminal-law amendment was rejected (73 votes of the 75 needed); on 2 December Parliament passed with 76 votes, the coalition's 75 plus the independent Ferenčák (himself charged with one of the abolished offences), the amendment to the Code of Criminal Procedure abolishing the offences of 'undue advantage' and 'bending the law', with the opposition calling it a scandal; President Pellegrini now decides. Early elections are no longer threatened: Pellegrini says they are possible 'only if Fico decides so' and the SNS (at 4%) would not vote to shorten the term. On 25 November Fico confirmed that Slovakia will stay out of the new EU loan to Ukraine. In the polls PS and the Democrats, running as a joint list, are first: AKO (17-28 November) PS+Democrats 24.2%, Smer 17.2%, Republika 10.7%, Slovensko 8.7%, SaS 8.4%, Hlas 8.1%, KDH 7.9%, SNS 4.4%; Ipsos (16-20 November) PS+Democrats 24.1%, Smer 17.2%, Republika 12.3%.",
   "note_de": "Smer ist nominell sozialdemokratisch, hat aber eine nationalpopulistische, russlandfreundliche Wende vollzogen. Nach der Entlassung von Vizepremier Taraba (29. September 2026) und dem Wechsel zweier Abgeordneter in seine Gruppe fiel die Koalition Smer-Hlas-SNS auf 75 von 150 Sitzen, einen unter der Mehrheit, und am 11. November scheiterte die Novelle zu den 'Kronzeugen'. Fico regiert Gesetz für Gesetz: Am 1. Dezember erklärte er, 'das Parlament funktioniert und die Regierung hat die nötige Mehrheit', und der Antrag der Taraba-Gruppe, die Abstimmung über die Strafrechtsnovelle zu verschieben, scheiterte (73 von 75 nötigen Stimmen); am 2. Dezember verabschiedete das Parlament mit 76 Stimmen, den 75 der Koalition plus dem Unabhängigen Ferenčák (selbst wegen eines der abgeschafften Delikte angeklagt), die Änderung der Strafprozessordnung, die die Straftatbestände 'unzulässiger Vorteil' und 'Rechtsbeugung' streicht; die Opposition spricht von einem Skandal, nun entscheidet Präsident Pellegrini. Neuwahlen stehen nicht mehr im Raum: Pellegrini hält sie 'nur wenn Fico es entscheidet' für möglich, und die SNS (bei 4 %) würde einer Verkürzung der Legislaturperiode nicht zustimmen. Am 25. November bestätigte Fico, dass die Slowakei beim neuen EU-Kredit für die Ukraine außen vor bleibt. In den Umfragen liegen PS und Demokraten als gemeinsame Liste vorn: AKO (17.-28. November) PS+Demokraten 24,2 %, Smer 17,2 %, Republika 10,7 %, Slovensko 8,7 %, SaS 8,4 %, Hlas 8,1 %, KDH 7,9 %, SNS 4,4 %; Ipsos (16.-20. November) PS+Demokraten 24,1 %, Smer 17,2 %, Republika 12,3 %."
  },
  "ultime_elezioni": {
   "data": "2023-09",
   "risultati": [
    {
     "partito": "Smer-SD",
     "pct": 22.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "PS",
     "pct": 18,
     "famiglia": "centro"
    },
    {
     "partito": "Hlas-SD",
     "pct": 14.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "OĽaNO (Slovensko)",
     "pct": 8.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "KDH",
     "pct": 6.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SaS",
     "pct": 6.3,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-09",
   "tipo": "legislative",
   "note": "Scadenza naturale (settembre 2027). Fico non minaccia più le elezioni anticipate evocate per gennaio 2027: la coalizione a 75 seggi governa legge per legge con il gruppo Taraba e la SNS non voterebbe l'abbreviazione della legislatura.",
   "note_en": "Regular end of term (September 2027). Fico no longer threatens the snap election he had floated for January 2027: the 75-seat coalition governs bill by bill with the Taraba group and the SNS would not vote to shorten the term.",
   "note_de": "Reguläres Ende der Legislaturperiode (September 2027). Fico droht nicht mehr mit der für Januar 2027 ins Spiel gebrachten Neuwahl: Die Koalition mit 75 Sitzen regiert Gesetz für Gesetz mit der Gruppe Taraba, und die SNS würde einer Verkürzung der Legislaturperiode nicht zustimmen."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "AKO per Joj 24 (17-28 novembre 2026, pubblicato 1° dicembre)",
   "partiti": [
    {
     "partito": "PS + Demokrati",
     "pct": 24.2,
     "famiglia": "centro"
    },
    {
     "partito": "Smer-SD",
     "pct": 17.2,
     "famiglia": "sinistra"
    },
    {
     "partito": "Republika",
     "pct": 10.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Slovensko",
     "pct": 8.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SaS",
     "pct": 8.4,
     "famiglia": "centro"
    },
    {
     "partito": "Hlas-SD",
     "pct": 8.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "KDH",
     "pct": 7.9,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "AKO for Joj 24 (17-28 November 2026, published 1 December)",
   "fonte_de": "AKO für Joj 24 (17.-28. November 2026, veröffentlicht am 1. Dezember)"
  },
  "destra_principale": {
   "partito": "Republika",
   "leader": "Milan Uhrík",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 10.7,
   "pct_ultime_elezioni": 4.7,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "sinistra",
   "status_quo": "sinistra",
   "partner_trend": true,
   "coalizione": "centro",
   "commento_coalizione": "Le opposizioni (PS con i Demokrati, SaS, KDH, Slovensko) sommano circa il 49% contro il 36-37% di Smer-Hlas-Republika, con SNS sotto soglia: con i numeri attuali guiderebbe PS. Republika, all'11-12% a novembre, resta la terza forza e lo scenario alternativo è un governo Smer-Republika a guida Fico, nazional-populista pur se nominalmente di sinistra.",
   "commento_coalizione_en": "The opposition parties (PS with the Democrats, SaS, KDH, Slovensko) total about 49% against 36-37% for Smer-Hlas-Republika, with the SNS below the threshold: on current numbers PS would lead. Republika, at 11-12% in November, remains the third force and the alternative scenario is a Fico-led Smer-Republika government, national-populist though nominally left-wing.",
   "commento_coalizione_de": "Die Oppositionsparteien (PS mit den Demokraten, SaS, KDH, Slovensko) kommen zusammen auf rund 49 % gegenüber 36-37 % für Smer-Hlas-Republika, die SNS liegt unter der Hürde: Mit den aktuellen Zahlen würde PS führen. Republika, im November bei 11-12 %, bleibt dritte Kraft, und das Alternativszenario ist eine von Fico geführte Regierung Smer-Republika, nationalpopulistisch, wenn auch nominell links."
  },
  "fonti": [
   "https://politpro.eu/en/slovakia",
   "https://spectator.sme.sk/politics-and-society/c/fico-january-early-election-coalition-crisis",
   "https://newsnow.tasr.sk/official-results-all-eight-regions-re-elect-incumbent-governors/",
   "https://www.pravda.sk/spravy/domace/clanok/2071471-koalicia-stratila-vacsinu-parlament-odklada-rokovanie-taraba-ziskal-huliakovho-poslanca-ficovi-chyba-jeden-hlas",
   "https://www.noviny.sk/slovensko/1284780-parlament-zatial-neschvalil-novelu-o-kajucnikoch-koalicii-chybal-jediny-hlas",
   "https://www.pravda.sk/spravy/domace/clanok/2075511-prieskum-smer-o-kusok-pred-ps-kdh-posledne-nad-hranicou-sme-rodina-s-kollarom-a-sulikom-tesne-pod-nou"
  ],
  "popolazione": 5.4,
  "ue": true,
  "nome_en": "Slovakia",
  "nome_de": "Slowakei"
 },
 {
  "iso": "642",
  "sigla": "RO",
  "nome": "Romania",
  "governo": {
   "premier": "Luca Niculescu",
   "partito": "Indipendente (PSD)",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "PSD",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Indipendenti/tecnici",
     "famiglia": "tecnico"
    }
   ],
   "dal": "2026-10",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Il PSD è uscito dalla grande coalizione il 23 aprile 2026 e il 5 maggio il governo Bolojan è caduto con una mozione PSD-AUR. Dopo cinque mesi di stallo, il 20 ottobre 2026 il Parlamento ha votato la fiducia al governo del diplomatico indipendente Luca Niculescu con 280 sì e 58 no: un esecutivo di minoranza con ministri del PSD e indipendenti, sostenuto dall'esterno per almeno sei mesi da PNL e UDMR, mentre USR e AUR sono all'opposizione. L'11 novembre il Senato ha respinto la mozione semplice dell'AUR contro il ministro delle Finanze Nazare. Il 7 dicembre l'AUR ha dato al governo una settimana, fino al 14 dicembre, per ritirare l'ordinanza sulle imposte locali (che non scenderanno sotto i livelli 2026 e saranno indicizzate all'inflazione) e chiarire l'indicizzazione del punto pensione (la legge prevede +11,35% dal 1° gennaio 2027, il governo annuncia +7,3%), minacciando altrimenti una mozione di censura di cui non ha ancora le firme, mentre il PNL si è impegnato a non votare mozioni fino a marzo; Niculescu: 'saremo pronti a rispondere'. Il governo si prepara ad adottare il bilancio 2027 con l'assunzione di responsabilità in Parlamento, che l'AUR definisce una fuga dal voto. Il deficit dopo dieci mesi è al 3,92% del PIL; la seconda rettifica del bilancio 2026 è rinviata in attesa della sesta richiesta di pagamento del PNRR. Nell'INSCOP del 26 ottobre-2 novembre l'AUR scende al 34,6% (-5,1 da settembre), il PSD risale al 24,6%, PNL 15,1%, USR 11,9%; nessun sondaggio nuovo a dicembre.",
   "note_en": "The PSD left the grand coalition on 23 April 2026 and on 5 May the Bolojan government fell to a PSD-AUR motion. After five months of deadlock, on 20 October 2026 Parliament gave its confidence to the government of independent diplomat Luca Niculescu by 280 to 58: a minority executive of PSD ministers and independents, backed from outside for at least six months by PNL and UDMR, with USR and AUR in opposition. On 11 November the Senate rejected AUR's simple motion against Finance Minister Nazare. On 7 December AUR gave the government a week, until 14 December, to withdraw the ordinance on local taxes (which will not fall below 2026 levels and will be indexed to inflation) and clarify the indexation of the pension point (the law provides +11.35% from 1 January 2027, the government announces +7.3%), otherwise threatening a censure motion for which it does not yet have the signatures, while the PNL has committed not to vote for motions until March; Niculescu: 'we will be ready to respond'. The government is preparing to adopt the 2027 budget by assuming responsibility before Parliament, which AUR calls an escape from a vote. The deficit after ten months is 3.92% of GDP; the second 2026 budget revision is postponed pending the sixth recovery-plan payment request. In the INSCOP poll of 26 October-2 November AUR falls to 34.6% (-5.1 since September), the PSD recovers to 24.6%, PNL 15.1%, USR 11.9%; no new poll in December.",
   "note_de": "Die PSD verließ am 23. April 2026 die große Koalition, am 5. Mai stürzte die Regierung Bolojan über einen Antrag von PSD und AUR. Nach fünf Monaten Stillstand sprach das Parlament am 20. Oktober 2026 der Regierung des unabhängigen Diplomaten Luca Niculescu mit 280 zu 58 Stimmen das Vertrauen aus: eine Minderheitsregierung aus PSD-Ministern und Unabhängigen, für mindestens sechs Monate von PNL und UDMR von außen gestützt, während USR und AUR in der Opposition sind. Am 11. November lehnte der Senat den einfachen Antrag der AUR gegen Finanzminister Nazare ab. Am 7. Dezember gab die AUR der Regierung eine Woche bis zum 14. Dezember, um die Verordnung zu den Kommunalsteuern zurückzuziehen (die nicht unter das Niveau von 2026 sinken und an die Inflation gekoppelt werden) und die Anpassung des Rentenpunkts zu klären (das Gesetz sieht +11,35 % ab 1. Januar 2027 vor, die Regierung kündigt +7,3 % an); andernfalls droht sie mit einem Misstrauensantrag, für den ihr noch die Unterschriften fehlen, während sich die PNL verpflichtet hat, bis März keine Anträge zu unterstützen; Niculescu: 'Wir werden bereit sein zu antworten.' Die Regierung will den Haushalt 2027 per Verantwortungsübernahme vor dem Parlament verabschieden, was die AUR als Flucht vor der Abstimmung bezeichnet. Das Defizit nach zehn Monaten liegt bei 3,92 % des BIP; die zweite Haushaltskorrektur 2026 wurde bis zum sechsten Auszahlungsantrag des Aufbauplans verschoben. In der INSCOP-Umfrage vom 26. Oktober-2. November fällt die AUR auf 34,6 % (-5,1 seit September), die PSD erholt sich auf 24,6 %, PNL 15,1 %, USR 11,9 %; im Dezember keine neue Umfrage."
  },
  "ultime_elezioni": {
   "data": "2024-12",
   "risultati": [
    {
     "partito": "PSD",
     "pct": 22,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "AUR",
     "pct": 18,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PNL",
     "pct": 13.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "USR",
     "pct": 12.4,
     "famiglia": "centro"
    },
    {
     "partito": "SOS România",
     "pct": 7.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "POT",
     "pct": 6.5,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2028-12",
   "tipo": "legislative",
   "note": "Scadenza naturale; AUR chiede elezioni anticipate ma presidente e partiti tradizionali le escludono.",
   "note_en": "End of the regular term; AUR is calling for a snap election but the president and the mainstream parties rule it out.",
   "note_de": "Reguläres Ende der Legislaturperiode; die AUR fordert eine Neuwahl, aber Präsident und traditionelle Parteien schließen sie aus."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "INSCOP Research (26 ottobre - 2 novembre 2026, pubblicato 16 novembre)",
   "partiti": [
    {
     "partito": "AUR",
     "pct": 34.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PSD",
     "pct": 24.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PNL",
     "pct": 15.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "USR",
     "pct": 11.9,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "INSCOP Research (26 October - 2 November 2026, published 16 November)",
   "fonte_de": "INSCOP Research (26. Oktober - 2. November 2026, veröffentlicht am 16. November)"
  },
  "destra_principale": {
   "partito": "AUR",
   "leader": "George Simion",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 34.6,
   "pct_ultime_elezioni": 18,
   "trend": "in_calo"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "AUR resta primo partito al 34-35%, in calo dal 38-40% dell'estate ma ancora al doppio del 2024, e con i partiti sovranisti minori resterebbe vicino alla maggioranza; i partiti tradizionali resistono grazie al cordone sanitario del presidente Dan ma la lunga crisi, chiusa solo il 20 ottobre 2026 con un governo di minoranza PSD-tecnici, li logora e l'AUR si dice pronta a votare la censura. La destra radicale potrebbe realisticamente governare dopo il 2028, da sola o con il PSD.",
   "commento_coalizione_en": "AUR remains the largest party at 34-35%, down from 38-40% in the summer but still double its 2024 score, and with the smaller sovereignist parties it would stay close to a majority; the traditional parties hold out thanks to President Dan's cordon sanitaire, but the long crisis, closed only on 20 October 2026 with a PSD-technocrat minority government, wears them down and AUR says it is ready to vote for censure. The radical right could realistically govern after 2028, alone or with the PSD.",
   "commento_coalizione_de": "Die AUR bleibt mit 34-35 % stärkste Partei, gesunken von 38-40 % im Sommer, aber noch doppelt so stark wie 2024, und läge mit den kleineren souveränistischen Parteien weiter nahe der Mehrheit; die traditionellen Parteien halten dank des Cordon sanitaire von Präsident Dan stand, doch die lange Krise, erst am 20. Oktober 2026 mit einer Minderheitsregierung aus PSD und Technokraten beendet, zermürbt sie, und die AUR erklärt sich bereit, ein Misstrauensvotum mitzutragen. Die radikale Rechte könnte nach 2028 realistisch regieren, allein oder mit der PSD."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Romanian_political_crisis",
   "https://politpro.eu/en/romania",
   "https://agerpres.ro/english/2026/10/20/decree-appointing-niculescu-government-published-in-romania-s-official-gazette--1605099",
   "https://en.wikipedia.org/wiki/Next_Romanian_parliamentary_election",
   "https://www.gandul.ro/politica/motiunea-simpla-depusa-de-aur-impotriva-ministrului-finantelor-alexandru-nazare-a-fost-respinsa-in-senat-21061131",
   "https://jurnaluldemedia.ro/sondaj-avangarde-aur-conduce-cu-35-iar-psd-reduce-diferenta-la-noua-puncte/"
  ],
  "anticipate": {
   "data": "2027-06",
   "nota": "Governo di minoranza appoggiato dall'esterno solo per sei mesi e AUR che chiede il voto: elezioni anticipate plausibili nel 2027.",
   "nota_en": "A minority government backed from outside for only six months and AUR calling for a vote: a snap election is plausible in 2027.",
   "nota_de": "Eine nur für sechs Monate von außen gestützte Minderheitsregierung und eine AUR, die Wahlen fordert: Eine Neuwahl 2027 ist plausibel."
  },
  "popolazione": 19.1,
  "ue": true,
  "nome_en": "Romania",
  "nome_de": "Rumänien"
 },
 {
  "iso": "100",
  "sigla": "BG",
  "nome": "Bulgaria",
  "governo": {
   "premier": "Rumen Radev",
   "partito": "Bulgaria Progressista",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "Bulgaria Progressista",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2026-05",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "L'ex presidente Radev ha vinto le anticipate del 19 aprile 2026 (settime dal 2021) con il 44,6% e 131 seggi su 240: primo governo monocolore con maggioranza assoluta dal 1997. Bulgaria Progressista è un movimento populista-sovranista di matrice sociale, con posizioni ambigue su Russia e Ucraina; classificazione centrosinistra indicativa. Iliana Iotova, ex vice di Radev, ha vinto il ballottaggio presidenziale del 1° novembre 2026 (57,6%) e si insedierà il 22 gennaio 2027. Il bilancio 2027 (deficit al 3,5% del PIL, entrate 51,1 e spese 56 miliardi di euro, pensioni +7-8% dal 1° luglio, salario minimo a 660 euro) è passato in prima lettura il 25 novembre con i soli 126 voti di Bulgaria Progressista; il 7 dicembre la commissione Bilancio lo ha esaminato in seduta straordinaria in seconda lettura con parametri invariati e il voto finale in plenaria è atteso entro la settimana. Il 26 novembre Radev ha definito 'ingiusta' la proposta di multa UE per il deficit eccessivo; il 3 dicembre, dopo il caos all'aeroporto di Sofia, ha chiesto le dimissioni dei vertici dell'aviazione civile. Nell'Alpha Research del 16-30 novembre il governo ha per la prima volta un bilancio negativo (31% positivo, 40% negativo, -11 punti in tre mesi) e Bulgaria Progressista è al 38,6%, GERB-SDS 12,7%, PP 7,4%, DB 7,1%, Vazrazhdane 5,8%, DPS 5,4%; il Trend del 14-21 novembre dava Vazrazhdane all'8,6%.",
   "note_en": "Former president Radev won the snap election of 19 April 2026 (the seventh since 2021) with 44.6% and 131 of 240 seats: the first single-party government with an absolute majority since 1997. Progressive Bulgaria is a populist-sovereigntist movement with a social agenda and ambiguous positions on Russia and Ukraine; its centre-left classification is indicative. Iliana Iotova, Radev's former deputy, won the presidential run-off of 1 November 2026 (57.6%) and takes office on 22 January 2027. The 2027 budget (deficit 3.5% of GDP, revenue 51.1 and spending 56 billion euros, pensions +7-8% from 1 July, minimum wage 660 euros) passed first reading on 25 November with only the 126 votes of Progressive Bulgaria; on 7 December the Budget Committee examined it at second reading in an extraordinary sitting with unchanged parameters, and the final plenary vote is expected within the week. On 26 November Radev called the EU's proposed excessive-deficit fine 'unfair'; on 3 December, after chaos at Sofia airport, he demanded the resignation of the civil-aviation leadership. In the Alpha Research poll of 16-30 November the government has a negative balance for the first time (31% positive, 40% negative, -11 points in three months) and Progressive Bulgaria is at 38.6%, GERB-SDS 12.7%, PP 7.4%, DB 7.1%, Vazrazhdane 5.8%, DPS 5.4%; the Trend poll of 14-21 November had Vazrazhdane at 8.6%.",
   "note_de": "Ex-Präsident Radev gewann die vorgezogene Wahl vom 19. April 2026 (die siebte seit 2021) mit 44,6 % und 131 von 240 Sitzen: erste Alleinregierung mit absoluter Mehrheit seit 1997. Progressives Bulgarien ist eine populistisch-souveränistische Bewegung mit sozialem Profil und unklaren Positionen zu Russland und der Ukraine; die Einstufung als Mitte-links ist indikativ. Iliana Iotova, Radevs frühere Stellvertreterin, gewann die Präsidentschaftsstichwahl am 1. November 2026 (57,6 %) und tritt am 22. Januar 2027 an. Der Haushalt 2027 (Defizit 3,5 % des BIP, Einnahmen 51,1 und Ausgaben 56 Milliarden Euro, Renten +7-8 % ab 1. Juli, Mindestlohn 660 Euro) passierte die erste Lesung am 25. November mit nur den 126 Stimmen von Progressives Bulgarien; am 7. Dezember beriet der Haushaltsausschuss ihn in einer Sondersitzung in zweiter Lesung mit unveränderten Eckwerten, die Schlussabstimmung im Plenum wird noch in dieser Woche erwartet. Am 26. November nannte Radev die vorgeschlagene EU-Strafe wegen des übermäßigen Defizits 'ungerecht'; am 3. Dezember forderte er nach dem Chaos am Flughafen Sofia den Rücktritt der Führung der Zivilluftfahrtbehörde. In der Alpha-Research-Umfrage vom 16.-30. November hat die Regierung erstmals eine negative Bilanz (31 % positiv, 40 % negativ, -11 Punkte in drei Monaten); Progressives Bulgarien liegt bei 38,6 %, GERB-SDS 12,7 %, PP 7,4 %, DB 7,1 %, Vazrazhdane 5,8 %, DPS 5,4 %; Trend sah Vazrazhdane am 14.-21. November bei 8,6 %."
  },
  "ultime_elezioni": {
   "data": "2026-04",
   "risultati": [
    {
     "partito": "Bulgaria Progressista",
     "pct": 44.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "GERB-SDS",
     "pct": 13.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PP-DB",
     "pct": 12.6,
     "famiglia": "centro"
    },
    {
     "partito": "DPS",
     "pct": 7.1,
     "famiglia": "centro"
    },
    {
     "partito": "Vazrazhdane",
     "pct": 4.3,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-04",
   "tipo": "legislative",
   "note": "Legislative a scadenza naturale nel 2030; Iotova eletta presidente al ballottaggio del 1° novembre 2026 (57,6% contro 39,5% per Gyurov), insediamento il 22 gennaio 2027.",
   "note_en": "Parliamentary election at the end of the regular term in 2030; Iotova elected president in the run-off on 1 November 2026 (57.6% against 39.5% for Gyurov), taking office on 22 January 2027.",
   "note_de": "Parlamentswahl zum regulären Ende der Legislaturperiode 2030; Iotova in der Stichwahl am 1. November 2026 zur Präsidentin gewählt (57,6% gegen 39,5% für Gyurov), Amtsantritt am 22. Januar 2027."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Alpha Research (16-30 novembre 2026, pubblicato 3 dicembre)",
   "partiti": [
    {
     "partito": "Bulgaria Progressista",
     "pct": 38.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "GERB-SDS",
     "pct": 12.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PP",
     "pct": 7.4,
     "famiglia": "centro"
    },
    {
     "partito": "DB",
     "pct": 7.1,
     "famiglia": "centro"
    },
    {
     "partito": "Vazrazhdane",
     "pct": 5.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DPS",
     "pct": 5.4,
     "famiglia": "centro"
    },
    {
     "partito": "BSP",
     "pct": 3.2,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Alpha Research (16-30 November 2026, published 3 December)",
   "fonte_de": "Alpha Research (16.-30. November 2026, veröffentlicht am 3. Dezember)"
  },
  "destra_principale": {
   "partito": "Vazrazhdane",
   "leader": "Kostadin Kostadinov",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 5.8,
   "pct_ultime_elezioni": 4.3,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrosinistra",
   "status_quo": "centrosinistra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Bulgaria Progressista resta dominante (33-39% a seconda dell'istituto) e governa da sola, anche se a dicembre il giudizio sul governo è diventato negativo per la prima volta; Vazrazhdane, crollato dal 13% del 2024 al 4% del 2026, oscilla tra il 6% e il 9% e resta lontano dal poter governare. Il vero nodo è la deriva sovranista dello stesso governo Radev.",
   "commento_coalizione_en": "Progressive Bulgaria remains dominant (33-39% depending on the pollster) and governs alone, even though in December the government's rating turned negative for the first time; Vazrazhdane, down from 13% in 2024 to 4% in 2026, hovers between 6% and 9% and remains far from being able to govern. The real issue is the sovereigntist drift of the Radev government itself.",
   "commento_coalizione_de": "Progressives Bulgarien bleibt dominant (33-39 % je nach Institut) und regiert allein, auch wenn die Bewertung der Regierung im Dezember erstmals negativ ausfiel; Vazrazhdane, von 13 % 2024 auf 4 % 2026 abgestürzt, schwankt zwischen 6 % und 9 % und bleibt weit von einer Regierungsbeteiligung entfernt. Der eigentliche Knackpunkt ist der souveränistische Kurs der Regierung Radev selbst."
  },
  "fonti": [
   "https://politpro.eu/en/bulgaria",
   "https://en.wikipedia.org/wiki/Radev_government",
   "https://tvpworld.com/96129494/bulgaria-iliana-iotova-andrey-gyurov-set-for-presidential-election-runoff",
   "https://www.nbcnews.com/world/europe/iliana-yotova-wins-runoff-become-bulgarias-first-elected-female-presid-rcna606969",
   "https://www.bta.bg/bg/news/bulgaria/1241690-sled-kato-pravitelstvoto-predstavi-v-unss-proekta-na-byudzhet-za-2027-g-v-parl"
  ],
  "popolazione": 6.4,
  "ue": true,
  "nome_en": "Bulgaria",
  "nome_de": "Bulgarien"
 },
 {
  "iso": "191",
  "sigla": "HR",
  "nome": "Croazia",
  "governo": {
   "premier": "Andrej Plenković",
   "partito": "HDZ",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "HDZ",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Domovinski pokret",
     "famiglia": "destra_nazionalista"
    }
   ],
   "dal": "2024-05",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Terzo governo Plenković: HDZ con il Movimento Patriottico (DP) di Penava e il sostegno dei deputati delle minoranze. Rapporti tesi con DP nel 2026, ma Plenković non ha alternative. Il 21 ottobre il Sabor ha respinto (55 sì, 79 no) la mozione di revoca del premier presentata dall'SDP per lo scandalo dei rifiuti pericolosi in Lika. Il 28 novembre il congresso di HDZ a Šibenik ha lanciato la corsa al quarto mandato nel 2028 senza annunciare il rimpasto atteso. Il 1° dicembre il Sabor ha approvato il bilancio 2027 (entrate 37,3 e spese 41,5 miliardi di euro, deficit 4,2 miliardi, crescita stimata al 2,1%) con 82 sì, 63 no e 4 astenuti, con il voto favorevole anche di tre deputati d'opposizione, mentre è fallita l'elezione di tre giudici costituzionali: nessuno dei quattro candidati ha raggiunto i 101 voti dei due terzi. Nel CRO Demoskop dell'1-3 dicembre HDZ scende al 24,7%, minimo del terzo mandato, SDP 18,2%, Možemo 11,8%, Most 10,2%, con il 73% che giudica sbagliata la direzione del paese; nel Crobarometar di fine novembre HDZ era al 26,2%.",
   "note_en": "Third Plenković government: HDZ with Penava's Homeland Movement (DP) and the support of the minority MPs. Relations with DP were tense in 2026, but Plenković has no alternative. On 21 October the Sabor rejected (55 to 79) the SDP's motion to remove the prime minister over the hazardous-waste scandal in Lika. On 28 November the HDZ congress in Šibenik launched the run for a fourth term in 2028 without announcing the expected reshuffle. On 1 December the Sabor passed the 2027 budget (revenue 37.3 and spending 41.5 billion euros, deficit 4.2 billion, growth forecast 2.1%) by 82 to 63 with 4 abstentions, with three opposition MPs also voting in favour, while the election of three constitutional judges failed: none of the four candidates reached the two-thirds threshold of 101 votes. In the CRO Demoskop poll of 1-3 December HDZ falls to 24.7%, the low of its third term, SDP 18.2%, Možemo 11.8%, Most 10.2%, with 73% saying the country is heading in the wrong direction; the late-November Crobarometar had HDZ at 26.2%.",
   "note_de": "Dritte Regierung Plenković: HDZ mit Penavas Heimatbewegung (DP) und der Unterstützung der Minderheitenabgeordneten. Angespanntes Verhältnis zur DP im Jahr 2026, doch Plenković hat keine Alternative. Am 21. Oktober lehnte der Sabor (55 zu 79) den Antrag der SDP auf Abberufung des Premiers wegen des Giftmüllskandals in Lika ab. Am 28. November eröffnete der HDZ-Parteitag in Šibenik den Wahlkampf für eine vierte Amtszeit 2028, ohne die erwartete Kabinettsumbildung anzukündigen. Am 1. Dezember verabschiedete der Sabor den Haushalt 2027 (Einnahmen 37,3 und Ausgaben 41,5 Milliarden Euro, Defizit 4,2 Milliarden, Wachstumsprognose 2,1 %) mit 82 Ja, 63 Nein und 4 Enthaltungen, auch mit den Stimmen dreier Oppositionsabgeordneter, während die Wahl dreier Verfassungsrichter scheiterte: Keiner der vier Kandidaten erreichte die Zweidrittelmehrheit von 101 Stimmen. Im CRO Demoskop vom 1.-3. Dezember fällt die HDZ auf 24,7 %, den Tiefstwert der dritten Amtszeit, SDP 18,2 %, Možemo 11,8 %, Most 10,2 %; 73 % halten die Richtung des Landes für falsch; im Crobarometar von Ende November lag die HDZ bei 26,2 %."
  },
  "ultime_elezioni": {
   "data": "2024-04",
   "risultati": [
    {
     "partito": "HDZ",
     "pct": 34.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDP",
     "pct": 25.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Domovinski pokret",
     "pct": 9.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Možemo!",
     "pct": 9.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "Most",
     "pct": 8,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2028-04",
   "tipo": "legislative",
   "note": "Scadenza naturale della legislatura.",
   "note_en": "End of the regular parliamentary term.",
   "note_de": "Reguläres Ende der Legislaturperiode."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "CRO Demoskop (Promocija plus per RTL, 1-3 dicembre 2026)",
   "partiti": [
    {
     "partito": "HDZ",
     "pct": 24.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDP",
     "pct": 18.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Možemo!",
     "pct": 11.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Most",
     "pct": 10.2,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DP",
     "pct": 1.4,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "CRO Demoskop (Promocija plus for RTL, 1-3 December 2026)",
   "fonte_de": "CRO Demoskop (Promocija plus für RTL, 1.-3. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "Most",
   "leader": "Božo Petrov",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 10.2,
   "pct_ultime_elezioni": 8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "HDZ resta primo ma in calo (24,7% nel CRO Demoskop di dicembre, minimo del terzo mandato); DP è crollato sotto la soglia del 5% e il voto di destra si sposta su Most (conservatore-sovranista, 10%). Un governo HDZ-Most è lo sbocco più probabile; la sinistra (SDP+Možemo, circa 30%) cresce ma senza alleati sufficienti. La destra radicale può governare solo come partner minore di HDZ.",
   "partner_primo": true,
   "commento_coalizione_en": "HDZ remains first but is slipping (24.7% in the December CRO Demoskop, the low of its third term); DP has collapsed below the 5% threshold and the right-wing vote is shifting to Most (conservative-sovereigntist, 10%). An HDZ-Most government is the most likely outcome; the left (SDP+Možemo, about 30%) is growing but lacks sufficient allies. The radical right can govern only as HDZ's junior partner.",
   "commento_coalizione_de": "Die HDZ bleibt vorn, verliert aber (24,7 % im CRO Demoskop vom Dezember, Tiefstwert der dritten Amtszeit); die DP ist unter die 5-Prozent-Hürde gefallen, und die rechte Wählerschaft wandert zu Most (konservativ-souveränistisch, 10 %). Eine Regierung HDZ-Most ist der wahrscheinlichste Ausgang; die Linke (SDP+Možemo, rund 30 %) wächst, hat aber nicht genug Verbündete. Die radikale Rechte kann nur als Juniorpartner der HDZ regieren."
  },
  "fonti": [
   "https://politpro.eu/en/croatia",
   "https://en.wikipedia.org/wiki/Cabinet_of_Andrej_Plenkovi%C4%87_III",
   "https://www.novilist.hr/?p=1782520",
   "https://www.telegram.hr/politika-kriminal/veliki-pad-sdp-a-u-novom-crodemoskopu-izgubio-dva-posto-u-mjesec-dana-ni-plenkovicu-se-ne-pise-dobro/"
  ],
  "popolazione": 3.9,
  "ue": true,
  "nome_en": "Croatia",
  "nome_de": "Kroatien"
 },
 {
  "iso": "705",
  "sigla": "SI",
  "nome": "Slovenia",
  "governo": {
   "premier": "Janez Janša",
   "partito": "SDS",
   "famiglia": "destra_nazionalista",
   "coalizione": [
    {
     "partito": "SDS",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NSi",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Demokrati",
     "famiglia": "centrodestra"
    },
    {
     "partito": "SLS",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fokus",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2026-06",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": true,
   "note": "Dopo le elezioni del 22 marzo 2026 (Svoboda di Golob primo di misura ma senza maggioranza), Janša è stato eletto premier per la quarta volta il 22 maggio e il governo è entrato in carica il 4 giugno. La coalizione conta 43 seggi su 90 e si regge sull'appoggio esterno del partito populista Resni.ca (5 seggi). SDS siede nel PPE a Strasburgo pur essendo nazional-conservatore. L'11 ottobre la coalizione ha perso un referendum consultivo sulla commissione d'inchiesta; il 20 novembre il Državni zbor ha approvato il bilancio rivisto 2027 e il bilancio 2028 (deficit al 2,9% e al 2% del PIL). Il 6 dicembre il governo ha perso nettamente il referendum abrogativo sulla legge di intervento per lo sviluppo (ZIURS), chiesto dai sindacati: 58,7% di no contro 41,3% di sì, con oltre 488.000 voti contrari (quorum di 339.525 superato), affluenza vicina al 49% e il no vincente in tutte le otto unità elettorali. Janša ha definito il risultato 'chiaro e atteso', ha escluso le dimissioni ('il governo resta ancora molto a lungo') e parla di 'mani legate' per un anno su prezzi di cibo ed energia; Golob sostiene che il governo 'non ha più mandato' e chiede elezioni anticipate in primavera o al più tardi in autunno, Levica chiede le dimissioni di Janša e l'opposizione prepara un'interpellanza contro il ministro della Salute Ostrc. Nel Mediana per POP TV del 16-19 novembre (elettori decisi) SDS è al 28,7%, Svoboda al 25,6%, Levica 10,5%, SD 10,4%, NSi-SLS-Fokus 9,4%, Demokrati 4,3%, Resni.ca 2,5%; Ninamedia (16-18 novembre) SDS 28,7%, Svoboda 21,4%.",
   "note_en": "After the election of 22 March 2026 (Golob's Svoboda narrowly first but without a majority), Janša was elected prime minister for the fourth time on 22 May and the government took office on 4 June. The coalition has 43 of 90 seats and relies on the external support of the populist Resni.ca party (5 seats). SDS sits with the EPP in Strasbourg despite being national-conservative. On 11 October the coalition lost a consultative referendum on the inquiry committee; on 20 November the National Assembly passed the revised 2027 budget and the 2028 budget (deficits of 2.9% and 2% of GDP). On 6 December the government clearly lost the abrogative referendum on the development intervention law (ZIURS), called by the unions: 58.7% no to 41.3% yes, with over 488,000 votes against (the quorum of 339,525 exceeded), turnout close to 49% and the no prevailing in all eight electoral units. Janša called the result 'clear and expected', ruled out resigning ('the government stays for a long time yet') and speaks of 'tied hands' for a year on food and energy prices; Golob says the government 'no longer has a mandate' and demands early elections in spring or by autumn at the latest, Levica calls for Janša's resignation and the opposition is preparing an interpellation against Health Minister Ostrc. In the Mediana poll for POP TV of 16-19 November (decided voters) SDS is at 28.7%, Svoboda 25.6%, Levica 10.5%, SD 10.4%, NSi-SLS-Fokus 9.4%, Demokrati 4.3%, Resni.ca 2.5%; Ninamedia (16-18 November) SDS 28.7%, Svoboda 21.4%.",
   "note_de": "Nach der Wahl vom 22. März 2026 (Golobs Svoboda knapp vorn, aber ohne Mehrheit) wurde Janša am 22. Mai zum vierten Mal Ministerpräsident, die Regierung trat am 4. Juni an. Die Koalition hat 43 von 90 Sitzen und stützt sich auf die externe Unterstützung der populistischen Partei Resni.ca (5 Sitze). Die SDS sitzt in Straßburg in der EVP, obwohl sie nationalkonservativ ist. Am 11. Oktober verlor die Koalition ein konsultatives Referendum zum Untersuchungsausschuss; am 20. November verabschiedete die Staatsversammlung den revidierten Haushalt 2027 und den Haushalt 2028 (Defizite von 2,9 % und 2 % des BIP). Am 6. Dezember verlor die Regierung deutlich das von den Gewerkschaften erzwungene Referendum über das Interventionsgesetz zur Entwicklung (ZIURS): 58,7 % Nein zu 41,3 % Ja, über 488.000 Nein-Stimmen (Quorum von 339.525 übertroffen), Beteiligung nahe 49 %, Nein-Mehrheit in allen acht Wahleinheiten. Janša nannte das Ergebnis 'klar und erwartet', schloss einen Rücktritt aus ('die Regierung bleibt noch sehr lange') und spricht von 'gebundenen Händen' bei Lebensmittel- und Energiepreisen für ein Jahr; Golob meint, die Regierung habe 'kein Mandat mehr', und fordert Neuwahlen im Frühjahr oder spätestens im Herbst, Levica verlangt Janšas Rücktritt, und die Opposition bereitet eine Interpellation gegen Gesundheitsminister Ostrc vor. In der Mediana-Umfrage für POP TV vom 16.-19. November (entschiedene Wähler) liegt die SDS bei 28,7 %, Svoboda 25,6 %, Levica 10,5 %, SD 10,4 %, NSi-SLS-Fokus 9,4 %, Demokrati 4,3 %, Resni.ca 2,5 %; Ninamedia (16.-18. November) SDS 28,7 %, Svoboda 21,4 %."
  },
  "ultime_elezioni": {
   "data": "2026-03",
   "risultati": [
    {
     "partito": "Svoboda (GS)",
     "pct": 28.7,
     "famiglia": "centro"
    },
    {
     "partito": "SDS",
     "pct": 27.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NSi-SLS-Fokus",
     "pct": 9.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SD",
     "pct": 6.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Levica-Vesna",
     "pct": 6.7,
     "famiglia": "sinistra"
    },
    {
     "partito": "Demokrati",
     "pct": 5.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Resni.ca",
     "pct": 5.5,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-03",
   "tipo": "legislative",
   "note": "Scadenza naturale; presidenziali a fine 2027.",
   "note_en": "End of the regular term; presidential election in late 2027.",
   "note_de": "Reguläres Ende der Legislaturperiode; Präsidentschaftswahl Ende 2027."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Mediana per POP TV (16-19 novembre 2026), elettori decisi",
   "partiti": [
    {
     "partito": "SDS",
     "pct": 28.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Svoboda (GS)",
     "pct": 25.6,
     "famiglia": "centro"
    },
    {
     "partito": "Levica",
     "pct": 10.5,
     "famiglia": "sinistra"
    },
    {
     "partito": "SD",
     "pct": 10.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NSi-SLS-Fokus",
     "pct": 9.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Demokrati",
     "pct": 4.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Resni.ca",
     "pct": 2.5,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Mediana for POP TV (16-19 November 2026), decided voters",
   "fonte_de": "Mediana für POP TV (16.-19. November 2026), entschiedene Wähler"
  },
  "destra_principale": {
   "partito": "SDS",
   "leader": "Janez Janša",
   "gruppo_pe": "PPE",
   "pct_sondaggio": 28.7,
   "pct_ultime_elezioni": 27.9,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "SDS è primo partito con 3-7 punti di vantaggio su Svoboda e il blocco di destra resta avanti sul centrosinistra: la destra nazionalista governa già e manterrebbe la guida. La sconfitta nel referendum del 6 dicembre 2026 (58,7% contro la legge di intervento) e la richiesta di elezioni anticipate dell'opposizione aumentano la fragilità di una maggioranza relativa (43 seggi) dipendente da Resni.ca, oggi sotto soglia, ma in Parlamento non esiste una maggioranza alternativa.",
   "commento_coalizione_en": "SDS is the largest party, 3-7 points ahead of Svoboda, and the right-wing bloc stays ahead of the centre-left: the nationalist right already governs and would keep the lead. The defeat in the referendum of 6 December 2026 (58.7% against the intervention law) and the opposition's call for early elections add to the fragility of a relative majority (43 seats) dependent on Resni.ca, now below the threshold, but there is no alternative majority in Parliament.",
   "commento_coalizione_de": "Die SDS ist mit 3-7 Punkten Vorsprung vor Svoboda stärkste Partei, und der rechte Block bleibt vor Mitte-links: Die nationalistische Rechte regiert bereits und behielte die Führung. Die Niederlage im Referendum vom 6. Dezember 2026 (58,7 % gegen das Interventionsgesetz) und die Forderung der Opposition nach Neuwahlen erhöhen die Fragilität einer relativen Mehrheit (43 Sitze), die von der heute unter der Hürde liegenden Resni.ca abhängt, doch im Parlament gibt es keine alternative Mehrheit."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Slovenian_parliamentary_election",
   "https://politpro.eu/en/slovenia",
   "https://www.rtvslo.si/slovenija/anketa-razlika-med-sds-om-in-gibanjem-svoboda-vecja-resni-ca-v-primeru-volitev-ne-bi-prisla-v-dz/799557"
  ],
  "popolazione": 2.1,
  "ue": true,
  "nome_en": "Slovenia",
  "nome_de": "Slowenien"
 },
 {
  "iso": "752",
  "sigla": "SE",
  "nome": "Svezia",
  "governo": {
   "premier": "Ulf Kristersson",
   "partito": "M",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "M",
     "famiglia": "centrodestra"
    },
    {
     "partito": "C",
     "famiglia": "centro"
    },
    {
     "partito": "KD",
     "famiglia": "centrodestra"
    },
    {
     "partito": "L",
     "famiglia": "centro"
    }
   ],
   "dal": "2026-12",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Il blocco di centrosinistra (S, V, C, MP) ha vinto le elezioni del 13 settembre 2026 con 176 seggi su 349 contro i 173 dei partiti di Tidö, ma non è riuscito a formare un governo: il Riksdag ha bocciato Magdalena Andersson (S) il 15 ottobre e la leader del Centro Thand Ringqvist il 3 novembre. Il 30 novembre il Riksdag ha approvato Kristersson (M) alla guida di un governo a quattro M-C-KD-L con 158 sì, 127 no e 63 astenuti (Sverigedemokraterna astenuti, sette centristi contrari) e il 4 dicembre, 82 giorni dopo il voto, il governo Kristersson II è entrato in carica con la dichiarazione di governo al Riksdag e il consiglio di cambio di governo a palazzo reale: 25 ministri (11 M, 5 KD, 5 C, 4 L), con Ebba Busch (KD) agli Esteri, Svantesson alle Finanze, Jonson alla Difesa, Strömmer alla Giustizia e Thand Ringqvist (C) vicepremier e ministra delle Imprese. È un governo di minoranza con 136 seggi: il 3 dicembre Åkesson ha annunciato che gli SD non sosterranno il bilancio e saranno un'opposizione 'costruttiva ma dura', definendo la dichiarazione di governo 'vaga'; Andersson parla di governo 'storicamente debole'. L'accordo di Tidö è quindi finito e il governo dipende da maggioranze variabili. Nei sondaggi di fine novembre-inizio dicembre S e M sono appaiati e Centro e Liberali sono sotto la soglia del 4%: Infostat (25 novembre-2 dicembre) S 26%, M 25,9%, SD 18%, V 8,6%, MP 8,4%, KD 5,4%, C 3,6%, L 3,2%; Ipsos (10-23 novembre) S 26, M 25, SD 18, C 6, L 3.",
   "note_en": "The centre-left bloc (S, V, C, MP) won the election of 13 September 2026 with 176 of 349 seats against 173 for the Tidö parties but failed to form a government: the Riksdag rejected Magdalena Andersson (S) on 15 October and Centre leader Thand Ringqvist on 3 November. On 30 November the Riksdag approved Kristersson (M) to lead a four-party M-C-KD-L government by 158 to 127 with 63 abstentions (Sweden Democrats abstaining, seven Centre MPs against) and on 4 December, 82 days after the vote, the Kristersson II government took office with the statement of government policy in the Riksdag and the council of state at the Royal Palace: 25 ministers (11 M, 5 KD, 5 C, 4 L), with Ebba Busch (KD) as foreign minister, Svantesson at Finance, Jonson at Defence, Strömmer at Justice and Thand Ringqvist (C) as deputy prime minister and enterprise minister. It is a minority government with 136 seats: on 3 December Åkesson announced that the SD will not back the budget and will be a 'constructive but tough' opposition, calling the government statement 'vague'; Andersson speaks of a 'historically weak' government. The Tidö agreement is thus over and the government depends on shifting majorities. In polls from late November-early December S and M are level and the Centre and Liberals are below the 4% threshold: Infostat (25 November-2 December) S 26%, M 25.9%, SD 18%, V 8.6%, MP 8.4%, KD 5.4%, C 3.6%, L 3.2%; Ipsos (10-23 November) S 26, M 25, SD 18, C 6, L 3.",
   "note_de": "Der Mitte-links-Block (S, V, C, MP) gewann die Wahl vom 13. September 2026 mit 176 von 349 Sitzen gegen 173 der Tidö-Parteien, konnte aber keine Regierung bilden: Der Riksdag lehnte Magdalena Andersson (S) am 15. Oktober und Zentrumschefin Thand Ringqvist am 3. November ab. Am 30. November billigte der Riksdag Kristersson (M) an der Spitze einer Viererregierung M-C-KD-L mit 158 Ja, 127 Nein und 63 Enthaltungen (Schwedendemokraten enthielten sich, sieben Zentrumsabgeordnete dagegen), und am 4. Dezember, 82 Tage nach der Wahl, trat die Regierung Kristersson II mit der Regierungserklärung im Riksdag und dem Regierungswechsel-Konseil im Königlichen Schloss ihr Amt an: 25 Minister (11 M, 5 KD, 5 C, 4 L), mit Ebba Busch (KD) als Außenministerin, Svantesson im Finanz-, Jonson im Verteidigungs-, Strömmer im Justizministerium und Thand Ringqvist (C) als Vizepremierministerin und Wirtschaftsministerin. Es ist eine Minderheitsregierung mit 136 Sitzen: Am 3. Dezember kündigte Åkesson an, die SD würden den Haushalt nicht mittragen und eine 'konstruktive, aber harte' Opposition sein, und nannte die Regierungserklärung 'vage'; Andersson spricht von einer 'historisch schwachen' Regierung. Das Tidö-Abkommen ist damit Geschichte, die Regierung hängt von wechselnden Mehrheiten ab. In den Umfragen von Ende November-Anfang Dezember liegen S und M gleichauf, Zentrum und Liberale unter der 4-Prozent-Hürde: Infostat (25. November-2. Dezember) S 26 %, M 25,9 %, SD 18 %, V 8,6 %, MP 8,4 %, KD 5,4 %, C 3,6 %, L 3,2 %; Ipsos (10.-23. November) S 26, M 25, SD 18, C 6, L 3."
  },
  "ultime_elezioni": {
   "data": "2026-09",
   "risultati": [
    {
     "partito": "S",
     "pct": 28,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M",
     "pct": 19.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SD",
     "pct": 17.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "V",
     "pct": 8.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "C",
     "pct": 7,
     "famiglia": "centro"
    },
    {
     "partito": "KD",
     "pct": 6.2,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-09",
   "tipo": "legislative",
   "note": "Scadenza ordinaria settembre 2030; il governo di minoranza M-C-KD-L in carica dal 4 dicembre 2026 (136 seggi su 349) non ha un accordo di bilancio con gli SD e cerca maggioranze variabili.",
   "note_en": "Regular term ends in September 2030; the M-C-KD-L minority government in office since 4 December 2026 (136 of 349 seats) has no budget agreement with the SD and seeks shifting majorities.",
   "note_de": "Reguläres Ende September 2030; die seit 4. Dezember 2026 amtierende Minderheitsregierung M-C-KD-L (136 von 349 Sitzen) hat keine Haushaltsvereinbarung mit den SD und sucht wechselnde Mehrheiten."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Infostat (25 novembre - 2 dicembre 2026)",
   "partiti": [
    {
     "partito": "S",
     "pct": 26,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M",
     "pct": 25.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SD",
     "pct": 18,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "V",
     "pct": 8.6,
     "famiglia": "sinistra"
    },
    {
     "partito": "MP",
     "pct": 8.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "KD",
     "pct": 5.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "C",
     "pct": 3.6,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Infostat (25 November - 2 December 2026)",
   "fonte_de": "Infostat (25. November - 2. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "Sverigedemokraterna (SD)",
   "leader": "Jimmie Åkesson",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 18,
   "pct_ultime_elezioni": 17.5,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "commento_coalizione": "Il blocco rosso-verde ha vinto in seggi ma si è spaccato: dal 4 dicembre 2026 governa Kristersson con un esecutivo M-C-KD-L di minoranza (136 seggi su 349), approvato il 30 novembre con l'astensione degli Sverigedemokraterna, che però non voteranno il bilancio. La coalizione probabile è quindi un centrodestra di minoranza dipendente da maggioranze variabili, con Centro e Liberali sotto la soglia del 4% nei sondaggi. Gli SD, al 18%, restano fuori dal governo e senza ministeri; un governo a guida SD non è realistico.",
   "commento_coalizione_en": "The red-green bloc won in seats but split: since 4 December 2026 Kristersson governs with a minority M-C-KD-L executive (136 of 349 seats), approved on 30 November with the Sweden Democrats abstaining, though they will not vote for the budget. The likely coalition is therefore a minority centre-right dependent on shifting majorities, with the Centre and Liberals below the 4% threshold in the polls. The SD, at 18%, stay out of government and without ministries; an SD-led government is not realistic.",
   "commento_coalizione_de": "Der rot-grüne Block gewann nach Sitzen, zerbrach aber: Seit 4. Dezember 2026 regiert Kristersson mit einer Minderheitsregierung M-C-KD-L (136 von 349 Sitzen), am 30. November mit Enthaltung der Schwedendemokraten gebilligt, die den Haushalt jedoch nicht mittragen. Die wahrscheinliche Koalition ist damit ein Mitte-rechts-Minderheitskabinett, abhängig von wechselnden Mehrheiten, mit Zentrum und Liberalen unter der 4-Prozent-Hürde in den Umfragen. Die SD bleiben mit 18 % außerhalb der Regierung und ohne Ministerien; eine SD-geführte Regierung ist nicht realistisch.",
   "partner_coalizione": false
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Swedish_general_election",
   "https://www.veriangroup.com/sv/news-and-insights/valjarbarometer-oktober-2026",
   "https://www.altinget.se/artikel/thand-ringqvist-finns-ingen-majoritet-for-en-mittenregering",
   "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/3/nej-till-elisabeth-thand-ringqvist-c-som_cms6afacb7c-be00-432a-b75e-37e169872323sv/",
   "https://www.svt.se/nyheter/inrikes/svtverian-s-sjunker-i-opinionen-lagsta-siffran-under-andersson",
   "https://hurbra.se/kristersson-sondering-17-november-2026/",
   "https://www.svt.se/nyheter/inrikes/senaste-nytt-om-val-2026"
  ],
  "popolazione": 10.6,
  "ue": true,
  "nome_en": "Sweden",
  "nome_de": "Schweden"
 },
 {
  "iso": "208",
  "sigla": "DK",
  "nome": "Danimarca",
  "governo": {
   "premier": "Mette Frederiksen",
   "partito": "S",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "S",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SF",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Moderaterne",
     "famiglia": "centro"
    },
    {
     "partito": "Radikale",
     "famiglia": "centro"
    }
   ],
   "dal": "2026-06",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Dopo le elezioni anticipate del 24 marzo 2026 (convocate sull'onda della crisi con Trump sulla Groenlandia) i socialdemocratici hanno perso 12 seggi ma Frederiksen ha formato il 3 giugno 2026 un governo di minoranza a quattro (82 seggi su 179) sostenuto dall'esterno da Enhedslisten e Alternativet. Il 29 novembre il governo ha chiuso l'accordo sulla finanziaria 2027 con Enhedslisten e Alternativet (+1.000 corone al mese per i pensionati a basso reddito, trasporto pubblico gratuito sotto i 22 anni, cure dentistiche gratuite per le fasce vulnerabili) e un accordo fiscale separato con il Dansk Folkeparti che abolisce lo scaglione intermedio dell'imposta sul reddito e taglia le accise su benzina e diesel nel 2027; la terza lettura della legge finanziaria è stata spostata al 16-17 dicembre. Nel Voxmeter del 30 novembre-6 dicembre il blocco blu è avanti per la prima volta, 48,2% contro 45,1%: i socialdemocratici scendono al 19,6%, minimo da un anno, e il DF sale al 14,9%, il valore più alto dall'aprile 2019 (26 seggi), con LA al 9,8%, Konservative al 9,7%, SF al 9,3%, Enhedslisten all'8%, Venstre al 6,8%, Moderaterne al 6,5% e Danmarksdemokraterne al 6,4%.",
   "note_en": "After the snap election of 24 March 2026 (called on the back of the Greenland crisis with Trump) the Social Democrats lost 12 seats but on 3 June 2026 Frederiksen formed a four-party minority government (82 of 179 seats) backed from outside by the Red-Green Alliance and the Alternative. On 29 November the government closed the 2027 budget deal with the Red-Green Alliance and the Alternative (+1,000 kroner a month for low-income pensioners, free public transport under 22, free dental care for vulnerable groups) and a separate tax deal with the Danish People's Party abolishing the middle income-tax bracket and cutting petrol and diesel duties in 2027; the third reading of the budget bill has been moved to 16-17 December. In the Voxmeter poll of 30 November-6 December the blue bloc is ahead for the first time, 48.2% to 45.1%: the Social Democrats fall to 19.6%, a one-year low, and the DF rises to 14.9%, its highest since April 2019 (26 seats), with LA at 9.8%, the Conservatives 9.7%, SF 9.3%, the Red-Green Alliance 8%, Venstre 6.8%, the Moderates 6.5% and the Denmark Democrats 6.4%.",
   "note_de": "Nach der vorgezogenen Wahl vom 24. März 2026 (im Zuge der Grönland-Krise mit Trump einberufen) verloren die Sozialdemokraten 12 Sitze, doch Frederiksen bildete am 3. Juni 2026 eine Vierer-Minderheitsregierung (82 von 179 Sitzen), von Enhedslisten und Alternativet von außen gestützt. Am 29. November schloss die Regierung mit Enhedslisten und Alternativet die Einigung zum Haushalt 2027 (+1.000 Kronen monatlich für Rentner mit niedrigem Einkommen, kostenloser Nahverkehr unter 22, kostenlose Zahnbehandlung für Bedürftige) und eine separate Steuervereinbarung mit der Dansk Folkeparti, die die mittlere Einkommensteuerstufe abschafft und 2027 die Abgaben auf Benzin und Diesel senkt; die dritte Lesung des Haushaltsgesetzes wurde auf den 16.-17. Dezember verschoben. Im Voxmeter vom 30. November-6. Dezember liegt der blaue Block erstmals vorn, 48,2 % zu 45,1 %: Die Sozialdemokraten fallen auf 19,6 %, den tiefsten Wert seit einem Jahr, die DF steigt auf 14,9 %, den höchsten Wert seit April 2019 (26 Sitze), LA 9,8 %, Konservative 9,7 %, SF 9,3 %, Enhedslisten 8 %, Venstre 6,8 %, Moderaterne 6,5 %, Danmarksdemokraterne 6,4 %."
  },
  "ultime_elezioni": {
   "data": "2026-03",
   "risultati": [
    {
     "partito": "S",
     "pct": 21.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SF",
     "pct": 11.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "V",
     "pct": 10.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "LA",
     "pct": 9.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "DF",
     "pct": 9.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "M",
     "pct": 7.7,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-03",
   "tipo": "legislative",
   "note": "Scadenza legale entro il 23 marzo 2030.",
   "note_en": "Legal deadline by 23 March 2030.",
   "note_de": "Gesetzliche Frist: spätestens 23. März 2030."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Voxmeter per Ritzau (30 novembre - 6 dicembre 2026, pubblicato 7 dicembre)",
   "partiti": [
    {
     "partito": "S",
     "pct": 19.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DF",
     "pct": 14.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "LA",
     "pct": 9.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "K",
     "pct": 9.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SF",
     "pct": 9.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "Enhedslisten",
     "pct": 8,
     "famiglia": "sinistra"
    },
    {
     "partito": "V",
     "pct": 6.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Danmarksdemokraterne",
     "pct": 6.4,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Voxmeter for Ritzau (30 November - 6 December 2026, published 7 December)",
   "fonte_de": "Voxmeter für Ritzau (30. November - 6. Dezember 2026, veröffentlicht am 7. Dezember)"
  },
  "destra_principale": {
   "partito": "Dansk Folkeparti (DF)",
   "leader": "Morten Messerschmidt",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 14.9,
   "pct_ultime_elezioni": 9.1,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "partner_trend": true,
   "coalizione": "centrosinistra",
   "commento_coalizione": "Nel Voxmeter del 30 novembre-6 dicembre 2026 il blocco blu è per la prima volta avanti (48,2% contro 45,1%) e il DF, al 14,9%, è al massimo dal 2019 e primo partito del blocco blu; nelle medie i due blocchi restano appaiati e lo scenario resta centrosinistra finché il vantaggio blu non si consolida. Un ritorno al potere del centrodestra passerebbe per un governo Venstre/Konservative/LA con DF e Danmarksdemokraterne come partner di sostegno, non per un premier di destra radicale.",
   "commento_coalizione_en": "In the Voxmeter poll of 30 November-6 December 2026 the blue bloc is ahead for the first time (48.2% to 45.1%) and the DF, at 14.9%, is at its highest since 2019 and the largest party in the blue bloc; in the averages the two blocs remain level and the scenario stays centre-left until the blue lead is consolidated. A return to power of the centre-right would come through a Venstre/Conservative/LA government with DF and the Denmark Democrats as support partners, not through a radical-right prime minister.",
   "commento_coalizione_de": "Im Voxmeter vom 30. November-6. Dezember 2026 liegt der blaue Block erstmals vorn (48,2 % zu 45,1 %), und die DF ist mit 14,9 % auf dem höchsten Stand seit 2019 und stärkste Partei des blauen Blocks; in den Durchschnitten liegen beide Blöcke weiter gleichauf, und das Szenario bleibt Mitte-links, bis sich der blaue Vorsprung verfestigt. Eine Rückkehr von Mitte-rechts an die Macht liefe über eine Regierung Venstre/Konservative/LA mit DF und Danmarksdemokraterne als Stützpartner, nicht über einen rechtsradikalen Regierungschef."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Danish_general_election",
   "https://politpro.eu/en/denmark",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Danish_general_election",
   "https://voxmeter.dk/ugentligt-nyhedsbrev/"
  ],
  "popolazione": 6,
  "ue": true,
  "nome_en": "Denmark",
  "nome_de": "Dänemark"
 },
 {
  "iso": "246",
  "sigla": "FI",
  "nome": "Finlandia",
  "governo": {
   "premier": "Petteri Orpo",
   "partito": "Kok",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "Kokoomus",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Perussuomalaiset",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "RKP",
     "famiglia": "centro"
    },
    {
     "partito": "KD",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2023-06",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Il governo Orpo (Kokoomus, Veri Finlandesi, RKP, Cristianodemocratici) è in carica dal giugno 2023 con politiche di austerità e stretta sull'immigrazione. Il 4 novembre 2026 ha superato con 95 voti a 77 la mozione di sfiducia dell'opposizione sul costo della vita. A quattro mesi dal voto del 18 aprile 2027 i partiti di governo restano in calo ma Kokoomus risale leggermente: nel sondaggio Yle/Taloustutkimus pubblicato il 3 dicembre (rilevazione 4 novembre-1° dicembre) la SDP di Lindtman scende al 21,7% (-1,2), i Veri Finlandesi sono al 16,9% (+0,2), Kokoomus al 16% (+0,6), il Centro al 14% (+1,8), la Sinistra al 12,4%, i Verdi all'8,2%; nell'HS-gallup del 18 novembre la SDP era al 23%, Kokoomus al 15,6% e i Veri Finlandesi al 15,4%. Orpo ha confermato il 7 novembre che guiderà Kokoomus alle elezioni tra crescenti attriti con i Veri Finlandesi.",
   "note_en": "The Orpo government (Kokoomus, Finns Party, RKP, Christian Democrats) has been in office since June 2023 with austerity policies and a crackdown on immigration. On 4 November 2026 it survived the opposition's no-confidence motion on the cost of living by 95 to 77. Four months from the vote of 18 April 2027 the governing parties remain down but Kokoomus recovers slightly: in the Yle/Taloustutkimus poll published on 3 December (fieldwork 4 November-1 December) Lindtman's SDP falls to 21.7% (-1.2), the Finns Party is at 16.9% (+0.2), Kokoomus 16% (+0.6), the Centre 14% (+1.8), the Left Alliance 12.4%, the Greens 8.2%; in the HS-gallup of 18 November the SDP was at 23%, Kokoomus 15.6% and the Finns Party 15.4%. Orpo confirmed on 7 November that he will lead Kokoomus into the election amid growing friction with the Finns Party.",
   "note_de": "Die Regierung Orpo (Kokoomus, Finnenpartei, RKP, Christdemokraten) ist seit Juni 2023 mit Sparpolitik und einer harten Migrationslinie im Amt. Am 4. November 2026 überstand sie mit 95 zu 77 Stimmen den Misstrauensantrag der Opposition zu den Lebenshaltungskosten. Vier Monate vor der Wahl am 18. April 2027 bleiben die Regierungsparteien im Minus, Kokoomus erholt sich aber leicht: In der am 3. Dezember veröffentlichten Yle/Taloustutkimus-Umfrage (Erhebung 4. November-1. Dezember) fällt Lindtmans SDP auf 21,7 % (-1,2), die Finnenpartei liegt bei 16,9 % (+0,2), Kokoomus bei 16 % (+0,6), das Zentrum bei 14 % (+1,8), das Linksbündnis bei 12,4 %, die Grünen bei 8,2 %; im HS-Gallup vom 18. November lag die SDP bei 23 %, Kokoomus bei 15,6 % und die Finnenpartei bei 15,4 %. Orpo bestätigte am 7. November, dass er Kokoomus in die Wahl führen wird, bei wachsenden Spannungen mit der Finnenpartei."
  },
  "ultime_elezioni": {
   "data": "2023-04",
   "risultati": [
    {
     "partito": "Kok",
     "pct": 20.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PS",
     "pct": 20.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "SDP",
     "pct": 19.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Kesk",
     "pct": 11.3,
     "famiglia": "centro"
    },
    {
     "partito": "Vas",
     "pct": 7.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "Vihr",
     "pct": 7,
     "famiglia": "centrosinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-04",
   "tipo": "legislative",
   "note": "Elezioni parlamentari fissate per il 18 aprile 2027.",
   "note_en": "Parliamentary election scheduled for 18 April 2027.",
   "note_de": "Parlamentswahl angesetzt für den 18. April 2027."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Yle / Taloustutkimus (4 novembre - 1° dicembre 2026, pubblicato 3 dicembre)",
   "partiti": [
    {
     "partito": "SDP",
     "pct": 21.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PS",
     "pct": 16.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Kok",
     "pct": 16,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Kesk",
     "pct": 14,
     "famiglia": "centro"
    },
    {
     "partito": "Vas",
     "pct": 12.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "Vihr",
     "pct": 8.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "RKP",
     "pct": 3.9,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Yle / Taloustutkimus (4 November - 1 December 2026, published 3 December)",
   "fonte_de": "Yle / Taloustutkimus (4. November - 1. Dezember 2026, veröffentlicht am 3. Dezember)"
  },
  "destra_principale": {
   "partito": "Perussuomalaiset (PS)",
   "leader": "Riikka Purra",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 16.9,
   "pct_ultime_elezioni": 20.1,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrosinistra",
   "status_quo": "centrodestra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Con la SDP al 22-23% e i partiti di governo in calo, nel 2027 è probabile un governo a guida socialdemocratica con Centro e sinistra. I Veri Finlandesi, risaliti al 16,7% e di nuovo secondi davanti a Kokoomus, restano ben sotto il 20,1% del 2023 e difficilmente potrebbero guidare un esecutivo.",
   "commento_coalizione_en": "With the SDP at 22-23% and the governing parties falling, a Social Democrat-led government with the Centre and the left is likely in 2027. The Finns Party, back up to 16.7% and second again ahead of Kokoomus, remains well below its 20.1% of 2023 and could hardly lead a government.",
   "commento_coalizione_de": "Mit der SDP bei 22-23 % und sinkenden Regierungsparteien ist 2027 eine sozialdemokratisch geführte Regierung mit Zentrum und Linken wahrscheinlich. Die Wahren Finnen, wieder bei 16,7 % und erneut auf Platz zwei vor Kokoomus, bleiben deutlich unter den 20,1 % von 2023 und könnten kaum eine Regierung führen."
  },
  "fonti": [
   "https://politpro.eu/en/finland",
   "https://en.wikipedia.org/wiki/2027_Finnish_parliamentary_election",
   "https://www.sss.fi/2026/10/hs-gallup-perussuomalaiset-kirii-kokoomusta-entisestaan/",
   "https://yle.fi/a/74-20255728"
  ],
  "popolazione": 5.6,
  "ue": true,
  "nome_en": "Finland",
  "nome_de": "Finnland"
 },
 {
  "iso": "578",
  "sigla": "NO",
  "nome": "Norvegia",
  "governo": {
   "premier": "Jonas Gahr Støre",
   "partito": "Ap",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "Arbeiderpartiet",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2021-10",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Il Partito Laburista governa da solo in minoranza (53 seggi su 169) dopo l'uscita del Senterpartiet a inizio 2025; alle elezioni dell'8 settembre 2025 il blocco rosso-verde ha conservato la maggioranza (88 seggi). Il Fremskrittspartiet di Sylvi Listhaug è primo partito in tutti i sondaggi: 33% nel Norstat del 17 novembre e 35,7% nel Sentio del 22 novembre (record), 32,9% nel Norfakta dell'1-2 dicembre, 34% in InFact, 31,2% in Verian, con Ap al 20,6-24,1% (23,5% in Norfakta, +4 dopo l'accordo di bilancio) e Høyre al 13,4-14,8%; la media Pollofpolls di dicembre dà FrP 32,7%, Ap 22,7%, Høyre 14% e una netta maggioranza borghese. L'accordo sul bilancio 2027 del 25 novembre tra Ap, Sp, SV e Rødt (84 seggi, uno sotto la maggioranza) era stato respinto dall'MDG per le emissioni; dopo una notte di negoziati, la mattina del 7 dicembre il governo ha chiuso l'intesa anche con l'MDG, che ottiene lo spostamento verso sud del limite dei ghiacci per le esplorazioni petrolifere, oltre 4 miliardi di corone in più per il clima e una commissione sui tagli alle emissioni 2027; la sera del 7 dicembre lo Storting ha approvato il bilancio e il governo Støre è salvo ('il paese non ha bisogno di una crisi di governo'), mentre Listhaug parla di 'caos' e promette di rovesciare la decisione sul limite dei ghiacci.",
   "note_en": "The Labour Party governs alone in a minority (53 of 169 seats) after the Centre Party left in early 2025; in the election of 8 September 2025 the red-green bloc kept its majority (88 seats). Sylvi Listhaug's Progress Party is the largest party in every poll: 33% in Norstat on 17 November and a record 35.7% in Sentio on 22 November, 32.9% in Norfakta on 1-2 December, 34% in InFact, 31.2% in Verian, with Labour at 20.6-24.1% (23.5% in Norfakta, +4 after the budget deal) and Høyre at 13.4-14.8%; the December Pollofpolls average has FrP 32.7%, Labour 22.7%, Høyre 14% and a clear bourgeois majority. The 2027 budget deal of 25 November between Labour, Sp, SV and Rødt (84 seats, one short of a majority) had been rejected by the Greens (MDG) over emissions; after a night of talks, on the morning of 7 December the government reached agreement with the MDG too, which secures a southward shift of the ice-edge limit for oil exploration, over 4 billion kroner more for climate measures and a commission on 2027 emission cuts; on the evening of 7 December the Storting passed the budget and the Støre government is safe ('the country does not need a government crisis'), while Listhaug speaks of 'chaos' and vows to reverse the ice-edge decision.",
   "note_de": "Die Arbeiterpartei regiert allein in der Minderheit (53 von 169 Sitzen), seit die Zentrumspartei Anfang 2025 ausschied; bei der Wahl vom 8. September 2025 behielt der rot-grüne Block die Mehrheit (88 Sitze). Die Fortschrittspartei von Sylvi Listhaug ist in allen Umfragen stärkste Kraft: 33 % bei Norstat am 17. November und Rekordwert 35,7 % bei Sentio am 22. November, 32,9 % bei Norfakta am 1.-2. Dezember, 34 % bei InFact, 31,2 % bei Verian, mit Ap bei 20,6-24,1 % (23,5 % bei Norfakta, +4 nach der Haushaltseinigung) und Høyre bei 13,4-14,8 %; der Pollofpolls-Durchschnitt für Dezember sieht FrP 32,7 %, Ap 22,7 %, Høyre 14 % und eine klare bürgerliche Mehrheit. Die Haushaltseinigung 2027 vom 25. November zwischen Ap, Sp, SV und Rødt (84 Sitze, einer unter der Mehrheit) war von den Grünen (MDG) wegen der Emissionen abgelehnt worden; nach einer Verhandlungsnacht schloss die Regierung am Morgen des 7. Dezember auch mit der MDG ab, die eine Verschiebung der Eiskante für Ölexploration nach Süden, über 4 Milliarden Kronen zusätzlich für Klimamaßnahmen und eine Kommission zu den Emissionsminderungen 2027 erhält; am Abend des 7. Dezember verabschiedete das Storting den Haushalt, die Regierung Støre ist gerettet ('das Land braucht keine Regierungskrise'), während Listhaug von 'Chaos' spricht und verspricht, die Eiskanten-Entscheidung zu kippen."
  },
  "ultime_elezioni": {
   "data": "2025-09",
   "risultati": [
    {
     "partito": "Ap",
     "pct": 28,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "FrP",
     "pct": 23.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Høyre",
     "pct": 14.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SV",
     "pct": 5.6,
     "famiglia": "sinistra"
    },
    {
     "partito": "Sp",
     "pct": 5.6,
     "famiglia": "centro"
    },
    {
     "partito": "Rødt",
     "pct": 5.3,
     "famiglia": "sinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-09",
   "tipo": "legislative",
   "note": "Legislatura fissa di quattro anni; prossime elezioni allo Storting nel settembre 2029.",
   "note_en": "Fixed four-year term; next Storting election in September 2029.",
   "note_de": "Feste vierjährige Legislaturperiode; nächste Storting-Wahl im September 2029."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Norfakta per Nationen e Klassekampen (1-2 dicembre 2026)",
   "partiti": [
    {
     "partito": "FrP",
     "pct": 32.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Ap",
     "pct": 23.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Høyre",
     "pct": 13.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Rødt",
     "pct": 6.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "Sp",
     "pct": 5.6,
     "famiglia": "centro"
    },
    {
     "partito": "SV",
     "pct": 4.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "Venstre",
     "pct": 4.1,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Norfakta for Nationen and Klassekampen (1-2 December 2026)",
   "fonte_de": "Norfakta für Nationen und Klassekampen (1.-2. Dezember 2026)"
  },
  "destra_principale": {
   "partito": "Fremskrittspartiet (FrP)",
   "leader": "Sylvi Listhaug",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 32.9,
   "pct_ultime_elezioni": 23.9,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrosinistra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con il FrP al 31-36% (record del 35,7% in Sentio, 32,9% in Norfakta a dicembre) e Høyre al 13-15%, i sondaggi danno al blocco borghese una netta maggioranza e a FrP e Høyre da soli 84-90 seggi su 169: Sylvi Listhaug sarebbe la prima premier di destra populista della Scandinavia, con Høyre come partner junior. È lo scenario più concreto di governo a guida nazional-populista tra i paesi analizzati; la crisi di bilancio di dicembre si è chiusa il 7 dicembre con l'accordo con l'MDG, quindi il governo Støre arriva al 2027 e il voto resta fissato al settembre 2029.",
   "commento_coalizione_en": "With FrP at 31-36% (a record 35.7% in Sentio, 32.9% in Norfakta in December) and Høyre at 13-15%, the polls give the bourgeois bloc a clear majority and FrP and Høyre alone 84-90 of 169 seats: Sylvi Listhaug would be Scandinavia's first right-wing populist prime minister, with Høyre as junior partner. It is the most concrete scenario for a national-populist-led government among the countries analysed; the December budget crisis ended on 7 December with the deal with the Greens, so the Støre government reaches 2027 and the election stays set for September 2029.",
   "commento_coalizione_de": "Mit der FrP bei 31-36 % (Rekord 35,7 % bei Sentio, 32,9 % bei Norfakta im Dezember) und Høyre bei 13-15 % geben die Umfragen dem bürgerlichen Block eine klare Mehrheit und FrP und Høyre allein 84-90 von 169 Sitzen: Sylvi Listhaug wäre die erste rechtspopulistische Regierungschefin Skandinaviens, mit Høyre als Juniorpartner. Es ist das konkreteste Szenario einer nationalpopulistisch geführten Regierung unter den untersuchten Ländern; die Haushaltskrise im Dezember endete am 7. Dezember mit der Einigung mit den Grünen, die Regierung Støre erreicht also 2027 und die Wahl bleibt für September 2029 angesetzt."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2025_Norwegian_parliamentary_election",
   "https://www.pollofpolls.no/?cmd=Stortinget&do=snitt&yw=202610",
   "https://www.document.no/2026/10/26/ny-maling-frp-setter-rekord-med-353-prosent",
   "https://www.pollofpolls.no/?cmd=Maling&gallupid=5737",
   "https://inyheter.no/10/11/2026/ny-maling-frp-og-hoyre-trenger-krf-for-a-fa-flertall/"
  ],
  "popolazione": 5.6,
  "ue": false,
  "nome_en": "Norway",
  "nome_de": "Norwegen"
 },
 {
  "iso": "372",
  "sigla": "IE",
  "nome": "Irlanda",
  "governo": {
   "premier": "Micheál Martin",
   "partito": "FF",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "Fianna Fáil",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fine Gael",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Indipendenti (RIG)",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2025-01",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Governo FF-FG con l'appoggio di un gruppo di deputati indipendenti, insediato il 23 gennaio 2025. Accordo di rotazione: Simon Harris (FG) dovrebbe diventare Taoiseach verso la fine del 2027, dopo la presidenza irlandese dell'UE. Catherine Connolly (sostenuta dalla sinistra) è presidente dal novembre 2025. L'11 novembre 2026 governo e sindacati hanno firmato l'accordo salariale del pubblico impiego (+10,75% in 33 mesi). Il 3 dicembre i Socialdemocratici hanno presentato una mozione di sfiducia contro la ministra della Sanità Jennifer Carroll MacNeill (FG), dopo che la direttrice dell'ospedale universitario di Cork aveva dichiarato in commissione di essersi sentita 'minacciata e intimidita' da lei; Martin e Harris le hanno confermato la fiducia pur chiedendole di scusarsi, gli indipendenti Moran e Lowry voteranno con il governo e il voto al Dáil è previsto l'8-9 dicembre, mentre il 7 dicembre è emersa una nuova accusa di aver cercato un trattamento preferenziale per un paziente. Nell'Ireland Thinks del 4 dicembre il Sinn Féin scende al 20-19% (19%, -2), FF sale al 18%, FG scende al 17% (minimo da maggio), Socialdemocratici 12%, indipendenti 10%, Aontú 9% (+3), Independent Ireland 7%, Labour 3%; il 64% non ha fiducia nella ministra. Red C (26 novembre): SF 22%, FG 17%, FF 15%, Aontú 7%.",
   "note_en": "FF-FG government backed by a group of independent TDs, in office since 23 January 2025. Rotation agreement: Simon Harris (FG) is due to become Taoiseach towards the end of 2027, after the Irish EU presidency. Catherine Connolly (backed by the left) has been president since November 2025. On 11 November 2026 the government and unions signed the public-sector pay deal (+10.75% over 33 months). On 3 December the Social Democrats tabled a motion of no confidence in Health Minister Jennifer Carroll MacNeill (FG), after the CEO of Cork University Hospital told a committee she had felt 'threatened and intimidated' by her; Martin and Harris reaffirmed their confidence while asking her to apologise, independents Moran and Lowry will vote with the government and the Dáil vote is expected on 8-9 December, while on 7 December a new allegation emerged that she sought preferential treatment for a patient. In the Ireland Thinks poll of 4 December Sinn Féin falls to 19% (-2), FF rises to 18%, FG falls to 17% (its lowest since May), Social Democrats 12%, independents 10%, Aontú 9% (+3), Independent Ireland 7%, Labour 3%; 64% have no confidence in the minister. Red C (26 November): SF 22%, FG 17%, FF 15%, Aontú 7%.",
   "note_de": "FF-FG-Regierung mit Unterstützung einer Gruppe unabhängiger Abgeordneter, im Amt seit 23. Januar 2025. Rotationsvereinbarung: Simon Harris (FG) soll gegen Ende 2027, nach der irischen EU-Ratspräsidentschaft, Taoiseach werden. Catherine Connolly (von der Linken unterstützt) ist seit November 2025 Präsidentin. Am 11. November 2026 unterzeichneten Regierung und Gewerkschaften den Tarifabschluss für den öffentlichen Dienst (+10,75 % in 33 Monaten). Am 3. Dezember brachten die Sozialdemokraten einen Misstrauensantrag gegen Gesundheitsministerin Jennifer Carroll MacNeill (FG) ein, nachdem die Direktorin des Universitätsklinikums Cork vor einem Ausschuss erklärt hatte, sie habe sich von ihr 'bedroht und eingeschüchtert' gefühlt; Martin und Harris bekräftigten ihr Vertrauen, forderten aber eine Entschuldigung, die Unabhängigen Moran und Lowry stimmen mit der Regierung, die Abstimmung im Dáil wird am 8.-9. Dezember erwartet, während am 7. Dezember ein neuer Vorwurf auftauchte, sie habe für einen Patienten eine Vorzugsbehandlung gesucht. In der Ireland-Thinks-Umfrage vom 4. Dezember fällt Sinn Féin auf 19 % (-2), FF steigt auf 18 %, FG fällt auf 17 % (tiefster Wert seit Mai), Sozialdemokraten 12 %, Unabhängige 10 %, Aontú 9 % (+3), Independent Ireland 7 %, Labour 3 %; 64 % haben kein Vertrauen in die Ministerin. Red C (26. November): SF 22 %, FG 17 %, FF 15 %, Aontú 7 %."
  },
  "ultime_elezioni": {
   "data": "2024-11",
   "risultati": [
    {
     "partito": "FF",
     "pct": 21.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "FG",
     "pct": 20.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Sinn Féin",
     "pct": 19,
     "famiglia": "sinistra"
    },
    {
     "partito": "Indipendenti",
     "pct": 13.2,
     "famiglia": "centro"
    },
    {
     "partito": "SocDem",
     "pct": 4.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Labour",
     "pct": 4.7,
     "famiglia": "centrosinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-01",
   "tipo": "legislative",
   "note": "Il Dáil deve essere sciolto entro il 17 dicembre 2029; elezioni entro gennaio 2030.",
   "note_en": "The Dáil must be dissolved by 17 December 2029; election by January 2030.",
   "note_de": "Der Dáil muss bis zum 17. Dezember 2029 aufgelöst werden; Wahl bis Januar 2030."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Ireland Thinks / Sunday Independent (rilevazione fino al 4 dicembre 2026, pubblicato 6 dicembre)",
   "partiti": [
    {
     "partito": "Sinn Féin",
     "pct": 19,
     "famiglia": "sinistra"
    },
    {
     "partito": "FF",
     "pct": 18,
     "famiglia": "centrodestra"
    },
    {
     "partito": "FG",
     "pct": 17,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SocDem",
     "pct": 12,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Aontú",
     "pct": 9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Independent Ireland",
     "pct": 7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Labour",
     "pct": 3,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Ireland Thinks / Sunday Independent (fieldwork to 4 December 2026, published 6 December)",
   "fonte_de": "Ireland Thinks / Sunday Independent (Erhebung bis 4. Dezember 2026, veröffentlicht am 6. Dezember)"
  },
  "destra_principale": {
   "partito": "Aontú",
   "leader": "Peadar Tóibín",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 9,
   "pct_ultime_elezioni": 3.9,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Il quadro è frammentato: Sinn Féin è primo partito ma intorno al 19-22% e senza alleati sufficienti, mentre FF e FG insieme restano la combinazione più probabile, magari con Aontú o Independent Ireland come stampelle. La destra nazional-conservatrice (Aontú al 7-9%, Independent Ireland al 5-9%) non ha alcuna prospettiva di guidare il governo.",
   "commento_coalizione_en": "The picture is fragmented: Sinn Féin is the largest party but at around 19-22% and without sufficient allies, while FF and FG together remain the most likely combination, perhaps propped up by Aontú or Independent Ireland. The national-conservative right (Aontú at 7-9%, Independent Ireland at 5-9%) has no prospect of leading the government.",
   "commento_coalizione_de": "Das Bild ist zersplittert: Sinn Féin ist stärkste Partei, aber bei rund 19-22 % und ohne ausreichende Verbündete, während FF und FG zusammen die wahrscheinlichste Kombination bleiben, womöglich mit Aontú oder Independent Ireland als Stützen. Die nationalkonservative Rechte (Aontú bei 7-9 %, Independent Ireland bei 5-9 %) hat keine Aussicht, die Regierung zu führen."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Next_Irish_general_election",
   "https://www.irishtimes.com/politics/2026/09/24/poll-indicates-irish-political-landscape-continuing-to-fragment/",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Irish_general_election",
   "https://www.irishtimes.com/ireland/2026/11/11/public-sector-strike-set-to-be-called-off-after-pay-deal-agreed-with-unions/"
  ],
  "popolazione": 5.4,
  "ue": true,
  "nome_en": "Ireland",
  "nome_de": "Irland"
 },
 {
  "iso": "620",
  "sigla": "PT",
  "nome": "Portogallo",
  "governo": {
   "premier": "Luís Montenegro",
   "partito": "PSD",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "PSD",
     "famiglia": "centrodestra"
    },
    {
     "partito": "CDS-PP",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2025-06",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Governo AD di minoranza (91 seggi su 230) in carica dal 5 giugno 2025 dopo le terze elezioni in tre anni. Montenegro esclude accordi con Chega; il socialista Seguro ha vinto le presidenziali di febbraio 2026 battendo Ventura al ballottaggio (66,8%-33,2%). Il 24 novembre 2026 il bilancio 2027 è passato nel voto finale con i voti di PSD e CDS e l'astensione del PS; subito dopo il PS ha fatto approvare, con i voti di Chega, l'IVA zero su un paniere di alimentari essenziali da gennaio a marzo 2027, che Montenegro ha annunciato di non applicare giudicandola incostituzionale. Nel dibattito d'urgenza chiesto da Chega il 3 dicembre Ventura ha definito il rifiuto 'un tradimento del paese' e il 4 dicembre ha sfidato Seguro a chiarire se abbia 'dato copertura' al premier; il PS si dice disponibile a parlare col governo ed esclude crisi. Il decreto di bilancio arriva al presidente il 9 dicembre: Seguro si orienta a non chiedere il controllo preventivo di costituzionalità, con promulgazione attesa intorno al 21-22 dicembre, senza escludere un ricorso successivo. Nel tracking Pitagórica del 7 dicembre il PS è al 29% (-0,7), Chega al 25,9% (-1,3) e l'AD al 25,8% (+1,7, sesta settimana di crescita, a un decimo da Chega), con il governo ancora a circa -20 punti netti di approvazione; la settimana precedente PS 29,7%, Chega 27,2%, AD 24,1%, IL 4,8%.",
   "note_en": "Minority AD government (91 of 230 seats) in office since 5 June 2025 after the third election in three years. Montenegro rules out deals with Chega; the socialist Seguro won the February 2026 presidential election, beating Ventura in the run-off (66.8%-33.2%). On 24 November 2026 the 2027 budget passed its final vote with PSD and CDS votes and the PS abstaining; immediately afterwards the PS, with Chega's votes, pushed through zero VAT on a basket of essential foods from January to March 2027, which Montenegro announced he will not apply, deeming it unconstitutional. In the urgent debate requested by Chega on 3 December Ventura called the refusal 'a betrayal of the country' and on 4 December challenged Seguro to say whether he had 'given cover' to the prime minister; the PS says it is open to talks with the government and rules out a crisis. The budget decree reaches the president on 9 December: Seguro is inclined not to request a preventive constitutionality review, with promulgation expected around 21-22 December, without ruling out a later referral. In the Pitagórica tracking poll of 7 December the PS is at 29% (-0.7), Chega at 25.9% (-1.3) and the AD at 25.8% (+1.7, its sixth week of growth, one tenth behind Chega), with the government still at about -20 net approval; the previous week PS 29.7%, Chega 27.2%, AD 24.1%, IL 4.8%.",
   "note_de": "Minderheitsregierung der AD (91 von 230 Sitzen), seit 5. Juni 2025 nach der dritten Wahl in drei Jahren im Amt. Montenegro schließt Absprachen mit Chega aus; der Sozialist Seguro gewann die Präsidentschaftswahl im Februar 2026 in der Stichwahl gegen Ventura (66,8 %-33,2 %). Am 24. November 2026 passierte der Haushalt 2027 die Schlussabstimmung mit den Stimmen von PSD und CDS und der Enthaltung der PS; unmittelbar danach setzte die PS mit den Stimmen von Chega den Nullsatz der Mehrwertsteuer auf einen Korb von Grundnahrungsmitteln von Januar bis März 2027 durch, den Montenegro als verfassungswidrig nicht anwenden will. In der von Chega beantragten Dringlichkeitsdebatte am 3. Dezember nannte Ventura die Weigerung 'einen Verrat am Land' und forderte Seguro am 4. Dezember auf, zu klären, ob er dem Premier 'Rückendeckung' gegeben habe; die PS zeigt sich gesprächsbereit und schließt eine Krise aus. Das Haushaltsdekret erreicht den Präsidenten am 9. Dezember: Seguro neigt dazu, keine vorbeugende Verfassungsprüfung zu beantragen, die Ausfertigung wird um den 21.-22. Dezember erwartet, eine spätere Anrufung des Verfassungsgerichts bleibt möglich. Im Pitagórica-Tracking vom 7. Dezember liegt die PS bei 29 % (-0,7), Chega bei 25,9 % (-1,3) und die AD bei 25,8 % (+1,7, sechste Woche mit Zuwachs, ein Zehntel hinter Chega), die Regierung weiter bei rund -20 Punkten Nettozustimmung; in der Vorwoche PS 29,7 %, Chega 27,2 %, AD 24,1 %, IL 4,8 %."
  },
  "ultime_elezioni": {
   "data": "2025-05",
   "risultati": [
    {
     "partito": "AD (PSD/CDS)",
     "pct": 31.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Chega",
     "pct": 22.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PS",
     "pct": 22.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "IL",
     "pct": 5.4,
     "famiglia": "centro"
    },
    {
     "partito": "Livre",
     "pct": 4.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "CDU",
     "pct": 2.9,
     "famiglia": "sinistra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2029-10",
   "tipo": "legislative",
   "note": "Scadenza legale entro il 14 ottobre 2029, salvo scioglimento anticipato (frequente in Portogallo).",
   "note_en": "Legal deadline by 14 October 2029, barring early dissolution (frequent in Portugal).",
   "note_de": "Gesetzliche Frist: spätestens 14. Oktober 2029, vorbehaltlich einer vorzeitigen Auflösung (in Portugal häufig)."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Pitagórica, tracking settimanale (30 novembre - 6 dicembre 2026, pubblicato 7 dicembre; partiti minori dalla rilevazione precedente del 30 novembre)",
   "partiti": [
    {
     "partito": "PS",
     "pct": 29,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Chega",
     "pct": 25.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "AD",
     "pct": 25.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "IL",
     "pct": 4.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Livre",
     "pct": 3.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "CDU",
     "pct": 2.5,
     "famiglia": "sinistra"
    },
    {
     "partito": "BE",
     "pct": 1.5,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Pitagórica weekly tracking poll (30 November - 6 December 2026, published 7 December; smaller parties from the previous wave of 30 November)",
   "fonte_de": "Pitagórica-Wochentracking (30. November - 6. Dezember 2026, veröffentlicht am 7. Dezember; kleinere Parteien aus der Vorwelle vom 30. November)"
  },
  "destra_principale": {
   "partito": "Chega",
   "leader": "André Ventura",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 25.9,
   "pct_ultime_elezioni": 22.8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "PS e Chega restano i primi due partiti (29% e 25,9% nel tracking Pitagórica del 7 dicembre) ma l'AD è risalita al 25,8%, a un decimo da Chega, dopo sei settimane di crescita: se si votasse oggi il PS sarebbe il candidato più probabile a un governo di minoranza, ma la somma AD+Chega+IL resta maggioritaria. Il bilancio 2027 approvato il 24 novembre allontana la crisi; se la crescita di Chega riprende, Ventura renderebbe difficile al PSD mantenere il cordone sanitario.",
   "commento_coalizione_en": "PS and Chega remain the top two parties (29% and 25.9% in the Pitagórica tracking poll of 7 December) but the AD has climbed back to 25.8%, one tenth behind Chega, after six weeks of growth: if the vote were held today the PS would be the most likely candidate for a minority government, but AD+Chega+IL together still hold a majority. The 2027 budget passed on 24 November pushes a crisis further away; if Chega's growth resumes, Ventura would make it hard for the PSD to keep the cordon sanitaire.",
   "commento_coalizione_de": "PS und Chega bleiben die beiden stärksten Parteien (29 % und 25,9 % im Pitagórica-Tracking vom 7. Dezember), doch die AD ist nach sechs Wochen Zuwachs auf 25,8 % geklettert, ein Zehntel hinter Chega: Würde heute gewählt, wäre die PS die wahrscheinlichste Kandidatin für eine Minderheitsregierung, doch AD+Chega+IL hätten zusammen weiter die Mehrheit. Der am 24. November verabschiedete Haushalt 2027 rückt eine Krise in die Ferne; sollte Chega wieder wachsen, würde Ventura es der PSD schwer machen, den Cordon sanitaire zu halten."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Next_Portuguese_legislative_election",
   "https://politpro.eu/en/portugal",
   "https://www.rtp.pt/noticias/politica/oe2027-foi-aprovado-na-generalidade-com-votos-do-psd-e-cds-ps-abstem-se_e1774900",
   "https://observador.pt/2026/11/09/tracking-poll-ad-aumenta-intencoes-de-voto-mas-continua-longe-do-ps-e-do-chega/"
  ],
  "anticipate": {
   "data": "2028-03",
   "nota": "Terzo governo di minoranza in tre anni e scioglimenti frequenti: difficile arrivare al 2029.",
   "nota_en": "Third minority government in three years and frequent dissolutions: reaching 2029 will be difficult.",
   "nota_de": "Dritte Minderheitsregierung in drei Jahren und häufige Parlamentsauflösungen: Ein Durchhalten bis 2029 ist schwierig."
  },
  "popolazione": 10.7,
  "ue": true,
  "nome_en": "Portugal",
  "nome_de": "Portugal"
 },
 {
  "iso": "300",
  "sigla": "GR",
  "nome": "Grecia",
  "governo": {
   "premier": "Kyriakos Mitsotakis",
   "partito": "ND",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "Nea Dimokratia",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2023-06",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Nea Dimokratia governa da sola con maggioranza assoluta (156 seggi) dal giugno 2023. Il consenso è crollato dal 40,6% a circa il 28-30% per caro-vita, scandalo OPEKEPE e strage di Tempi; l'opposizione è frammentata tra il partito di Tsipras (ELAS), PASOK, Elliniki Lysi, Foni Logikis e il movimento Elpida di Karystianou. Il 10 novembre Mitsotakis ha dichiarato che si assumerebbe 'le proprie responsabilità' se ND scendesse sotto il 25%, ha escluso collaborazioni con Tsipras e con i partiti alla sua destra e ha indicato nel PASOK l'unico partner possibile; elezioni anticipate escluse, si vota a scadenza nella primavera 2027. Il partito annunciato dall'ex premier Samaras non è stato ancora lanciato: la data del 29 novembre è passata senza annuncio e Samaras rinvia il lancio 'il più vicino possibile alle elezioni'; il 6% voterebbe per lui (Prorata). Sondaggi di inizio dicembre: Prorata per Efsyn (25 novembre-2 dicembre, stima) ND 28,4%, ELAS 16,5%, PASOK 12,5%, Elliniki Lysi 8,5%, KKE 7,4%, Foni Logikis 6,3%, Plefsi 4%, Elpida 3,4%; MRB per Real (20-27 novembre) ND 28,6%, ELAS 15,9%, PASOK 13,2%, Elliniki Lysi 8,2%; ALCO per Alpha (7 dicembre, intenzione grezza) ND 23,3%, ELAS 13,8%, PASOK 11,4%; media PolitPro ND 29,7%, ELAS 15,5%, PASOK 13,1%.",
   "note_en": "New Democracy has governed alone with an absolute majority (156 seats) since June 2023. Its support has collapsed from 40.6% to about 28-30% over the cost of living, the OPEKEPE scandal and the Tempi rail disaster; the opposition is fragmented between Tsipras's party (ELAS), PASOK, Elliniki Lysi, Foni Logikis and Karystianou's Elpida movement. On 10 November Mitsotakis said he would 'take responsibility' if ND fell below 25%, ruled out cooperation with Tsipras and with the parties to his right and named PASOK as the only possible partner; early elections are ruled out, with the vote due in spring 2027. The party announced by former prime minister Samaras has not yet been launched: the 29 November date passed without an announcement and Samaras is postponing the launch 'as close to the elections as possible'; 6% would vote for him (Prorata). Early-December polls: Prorata for Efsyn (25 November-2 December, estimate) ND 28.4%, ELAS 16.5%, PASOK 12.5%, Elliniki Lysi 8.5%, KKE 7.4%, Foni Logikis 6.3%, Plefsi 4%, Elpida 3.4%; MRB for Real (20-27 November) ND 28.6%, ELAS 15.9%, PASOK 13.2%, Elliniki Lysi 8.2%; ALCO for Alpha (7 December, raw intention) ND 23.3%, ELAS 13.8%, PASOK 11.4%; PolitPro average ND 29.7%, ELAS 15.5%, PASOK 13.1%.",
   "note_de": "Die Nea Dimokratia regiert seit Juni 2023 allein mit absoluter Mehrheit (156 Sitze). Ihre Zustimmung ist wegen Lebenshaltungskosten, OPEKEPE-Skandal und Zugunglück von Tempi von 40,6 % auf rund 28-30 % eingebrochen; die Opposition ist zersplittert zwischen Tsipras' Partei (ELAS), PASOK, Elliniki Lysi, Foni Logikis und Karystianous Bewegung Elpida. Am 10. November erklärte Mitsotakis, er werde 'Verantwortung übernehmen', falls die ND unter 25 % fiele, schloss eine Zusammenarbeit mit Tsipras und den Parteien rechts von ihm aus und nannte die PASOK als einzig möglichen Partner; Neuwahlen sind ausgeschlossen, gewählt wird regulär im Frühjahr 2027. Die vom Ex-Premier Samaras angekündigte Partei ist noch nicht gegründet: Der 29. November verstrich ohne Ankündigung, Samaras verschiebt den Start 'so nah wie möglich an die Wahl'; 6 % würden ihn wählen (Prorata). Umfragen Anfang Dezember: Prorata für Efsyn (25. November-2. Dezember, Schätzung) ND 28,4 %, ELAS 16,5 %, PASOK 12,5 %, Elliniki Lysi 8,5 %, KKE 7,4 %, Foni Logikis 6,3 %, Plefsi 4 %, Elpida 3,4 %; MRB für Real (20.-27. November) ND 28,6 %, ELAS 15,9 %, PASOK 13,2 %, Elliniki Lysi 8,2 %; ALCO für Alpha (7. Dezember, Rohwerte) ND 23,3 %, ELAS 13,8 %, PASOK 11,4 %; PolitPro-Durchschnitt ND 29,7 %, ELAS 15,5 %, PASOK 13,1 %."
  },
  "ultime_elezioni": {
   "data": "2023-06",
   "risultati": [
    {
     "partito": "ND",
     "pct": 40.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SYRIZA",
     "pct": 17.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "PASOK",
     "pct": 11.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "KKE",
     "pct": 7.7,
     "famiglia": "sinistra"
    },
    {
     "partito": "Spartiates",
     "pct": 4.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Elliniki Lysi",
     "pct": 4.4,
     "famiglia": "destra_nazionalista"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-07",
   "tipo": "legislative",
   "note": "Scadenza della legislatura: elezioni entro l'estate 2027; Mitsotakis esclude il voto anticipato.",
   "note_en": "End of the parliamentary term: election by summer 2027; Mitsotakis rules out a snap election.",
   "note_de": "Reguläres Ende der Legislaturperiode: Wahl bis Sommer 2027; Mitsotakis schließt eine Neuwahl aus."
  },
  "sondaggi": {
   "data": "2026-12",
   "fonte": "Prorata per Efsyn (25 novembre - 2 dicembre 2026), stima di voto",
   "partiti": [
    {
     "partito": "ND",
     "pct": 28.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "ELAS (Tsipras)",
     "pct": 16.5,
     "famiglia": "sinistra"
    },
    {
     "partito": "PASOK",
     "pct": 12.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Elliniki Lysi",
     "pct": 8.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKE",
     "pct": 7.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "Foni Logikis",
     "pct": 6.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Plefsi Eleftherias",
     "pct": 4,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Prorata for Efsyn (25 November - 2 December 2026), vote estimate",
   "fonte_de": "Prorata für Efsyn (25. November - 2. Dezember 2026), Stimmenschätzung"
  },
  "destra_principale": {
   "partito": "Elliniki Lysi",
   "leader": "Kyriakos Velopoulos",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 8.5,
   "pct_ultime_elezioni": 4.4,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "ND resta prima con 12-13 punti di vantaggio ma intorno al 28-30% non otterrebbe la maggioranza assoluta: probabile un secondo turno elettorale o una coalizione con PASOK. La destra radicale è frammentata (Elliniki Lysi 7-8,5%, Foni Logikis 3-6%, Niki) e sommata vale il 13-15%: può al più condizionare ND, non guidare il governo.",
   "commento_coalizione_en": "ND remains first with a 12-13 point lead but at around 28-30% would not win an absolute majority: a second electoral round or a coalition with PASOK is likely. The radical right is fragmented (Elliniki Lysi 7-8.5%, Foni Logikis 3-6%, Niki) and totals 13-15%: at most it can constrain ND, not lead the government.",
   "commento_coalizione_de": "Die ND bleibt mit 12-13 Punkten Vorsprung vorn, würde aber bei rund 28-30 % keine absolute Mehrheit erreichen: Ein zweiter Wahlgang oder eine Koalition mit der PASOK ist wahrscheinlich. Die radikale Rechte ist zersplittert (Elliniki Lysi 7-8,5 %, Foni Logikis 3-6 %, Niki) und kommt zusammen auf 13-15 %: Sie kann die ND höchstens unter Druck setzen, nicht die Regierung führen."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Greek_parliamentary_election",
   "https://politpro.eu/en/greece",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Greek_legislative_election",
   "https://www.enikos.gr/politics/dimoskopisi-interview-stis-122-monades-i-diafora-nd-el-a-s-trito-me-13-to-pasok-i-katanomi-ton-edron-ta-ellinotourkika-kai-ta-megala-agkathia/2674242/"
  ],
  "popolazione": 10.4,
  "ue": true,
  "nome_en": "Greece",
  "nome_de": "Griechenland"
 },
 {
  "iso": "756",
  "sigla": "CH",
  "nome": "Svizzera",
  "governo": {
   "premier": "Guy Parmelin (presidente della Confederazione 2026)",
   "partito": "UDC/SVP",
   "famiglia": "tecnico",
   "coalizione": [
    {
     "partito": "UDC/SVP (2 seggi)",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PS/SP (2 seggi)",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PLR/FDP (2 seggi)",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Il Centro (1 seggio)",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2025-04",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Governo di concordanza permanente a sette membri (formula 2-2-2-1 dal 2008). La presidenza ruota ogni anno: nel 2026 spetta a Guy Parmelin dell'UDC, che è il primo partito con 62 seggi al Consiglio nazionale. Nessun partito 'guida' l'esecutivo. Parmelin lascia il Consiglio federale a fine anno e l'Assemblea federale elegge il successore il 9 dicembre 2026: il gruppo UDC aveva scelto il 20 novembre il ticket Thomas Aeschi (Zugo) e Michael Graber (Vallese), escludendo la romanda Céline Amaudruz, ma il 6 dicembre Graber ha ritirato la candidatura dopo la diffusione di un video di una rissa familiare e il 7 dicembre il gruppo ha eletto al terzo turno (44 voti) il consigliere agli Stati ticinese Marco Chiesa come secondo candidato, primo ticinese UDC in corsa per il governo; i Verdi candidano Delphine Klopfenstein Broggini e i commentatori considerano Aeschi indebolito. La formula 2-2-2-1 non è in discussione. Nelle votazioni federali del 29 novembre è stato respinto l'aumento dell'IVA di 0,4 punti per finanziare la tredicesima AVS (44,8% di sì), approvate l'iniziativa contro i fuochi d'artificio (59,8%) e la revisione della legge sul materiale bellico (54,3%), respinta l'iniziativa del Centro sulla tassazione delle coppie (41,1%).",
   "note_en": "Permanent seven-member consensus government (2-2-2-1 formula since 2008). The presidency rotates every year: in 2026 it falls to Guy Parmelin of the SVP, the largest party with 62 seats in the National Council. No party 'leads' the executive. Parmelin leaves the Federal Council at the end of the year and the Federal Assembly elects his successor on 9 December 2026: on 20 November the SVP group had chosen the ticket Thomas Aeschi (Zug) and Michael Graber (Valais), excluding French-speaking Céline Amaudruz, but on 6 December Graber withdrew after a video of a family brawl surfaced and on 7 December the group elected on the third ballot (44 votes) Ticino senator Marco Chiesa as second candidate, the first SVP politician from Ticino to run for government; the Greens are fielding Delphine Klopfenstein Broggini and commentators see Aeschi weakened. The 2-2-2-1 formula is not in question. In the federal votes of 29 November the 0.4-point VAT increase to fund the 13th pension payment was rejected (44.8% yes), the initiative against fireworks (59.8%) and the revision of the war-materiel law (54.3%) were approved, and the Centre's initiative on couples' taxation was rejected (41.1%).",
   "note_de": "Dauerhafte Konkordanzregierung mit sieben Mitgliedern (Formel 2-2-2-1 seit 2008). Das Präsidium rotiert jährlich: 2026 hat es Guy Parmelin von der SVP, der mit 62 Sitzen im Nationalrat stärksten Partei. Keine Partei 'führt' die Exekutive. Parmelin verlässt den Bundesrat zum Jahresende, die Bundesversammlung wählt am 9. Dezember 2026 die Nachfolge: Die SVP-Fraktion hatte am 20. November das Ticket Thomas Aeschi (Zug) und Michael Graber (Wallis) nominiert und die Romande Céline Amaudruz ausgeschlossen, doch am 6. Dezember zog Graber nach einem Video einer Familienschlägerei seine Kandidatur zurück, und am 7. Dezember wählte die Fraktion im dritten Wahlgang (44 Stimmen) den Tessiner Ständerat Marco Chiesa zum zweiten Kandidaten, den ersten Tessiner SVP-Bundesratskandidaten; die Grünen stellen Delphine Klopfenstein Broggini auf, Kommentatoren sehen Aeschi geschwächt. Die Formel 2-2-2-1 steht nicht zur Debatte. Bei den eidgenössischen Abstimmungen vom 29. November wurde die Mehrwertsteuererhöhung um 0,4 Punkte zur Finanzierung der 13. AHV-Rente abgelehnt (44,8 % Ja), die Initiative gegen Feuerwerk (59,8 %) und die Revision des Kriegsmaterialgesetzes (54,3 %) angenommen und die Initiative der Mitte zur Ehepaarbesteuerung abgelehnt (41,1 %)."
  },
  "ultime_elezioni": {
   "data": "2023-10",
   "risultati": [
    {
     "partito": "UDC/SVP",
     "pct": 27.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PS/SP",
     "pct": 18.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PLR/FDP",
     "pct": 14.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Il Centro",
     "pct": 14.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Verdi",
     "pct": 9.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PVL/GLP",
     "pct": 7.6,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-10",
   "tipo": "legislative",
   "note": "Elezioni federali il 24 ottobre 2027; il Consiglio federale viene poi eletto dall'Assemblea federale a dicembre 2027.",
   "note_en": "Federal election on 24 October 2027; the Federal Council is then elected by the Federal Assembly in December 2027.",
   "note_de": "Eidgenössische Wahlen am 24. Oktober 2027; der Bundesrat wird anschließend im Dezember 2027 von der Bundesversammlung gewählt."
  },
  "sondaggi": {
   "data": "2026-10",
   "fonte": "SRG/Sotomo Wahlbarometer 2026 (campo 10-23 settembre, pubblicato 16 ottobre 2026)",
   "partiti": [
    {
     "partito": "UDC/SVP",
     "pct": 29.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PS/SP",
     "pct": 19.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PLR/FDP",
     "pct": 13.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Il Centro",
     "pct": 12.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Verdi",
     "pct": 10.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PVL/GLP",
     "pct": 7.1,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "SRG/Sotomo election barometer 2026 (fieldwork 10-23 September, published 16 October 2026)",
   "fonte_de": "SRG/Sotomo Wahlbarometer 2026 (Erhebung 10.-23. September, veröffentlicht 16. Oktober 2026)"
  },
  "destra_principale": {
   "partito": "UDC/SVP",
   "leader": "Marcel Dettling",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 29.9,
   "pct_ultime_elezioni": 27.9,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "tecnico",
   "status_quo": "tecnico",
   "partner_trend": true,
   "coalizione": "tecnico",
   "partner_coalizione": true,
   "commento_coalizione": "Il sistema di concordanza impedisce a qualsiasi partito di 'guidare' il governo: anche con l'UDC al 29,9% nel barometro SRG 2026 (+2 punti sul 2023, sopra il record del 2015) la composizione 2-2-2-1 del Consiglio federale non cambierebbe. L'influenza della destra nazionalista passa per le iniziative popolari (es. 'No a una Svizzera da 10 milioni') più che per la guida dell'esecutivo.",
   "primo": "tecnico",
   "partner_primo": true,
   "commento_coalizione_en": "The consensus system prevents any party from 'leading' the government: even with the SVP at 29.9% in the 2026 SRG barometer (up 2 points on 2023, above the 2015 record) the 2-2-2-1 composition of the Federal Council would not change. The nationalist right's influence runs through popular initiatives (e.g. 'No to a 10-million Switzerland') rather than through leadership of the executive.",
   "commento_coalizione_de": "Das Konkordanzsystem verhindert, dass eine Partei die Regierung 'führt': Selbst mit der SVP bei 29,9% im SRG-Barometer 2026 (+2 Punkte gegenüber 2023, über dem Rekord von 2015) würde sich die Zusammensetzung 2-2-2-1 des Bundesrats nicht ändern. Der Einfluss der nationalistischen Rechten läuft eher über Volksinitiativen (z. B. 'Nein zu einer 10-Millionen-Schweiz') als über die Führung der Exekutive."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2023_Swiss_federal_election",
   "https://www.srf.ch/news/schweiz/zwei-jahre-vor-den-wahlen-wahlbarometer-zeigt-svp-mit-historischem-hoch-liberale-im-tief-1",
   "https://www.srf.ch/news/schweiz/nachfolge-von-guy-parmelin-bundesratswahl-marco-chiesa-und-pierre-alain-schnegg-kandidieren",
   "https://www.bluewin.ch/en/news/switzerland/everyone-against-amaudruz-the-svp-power-struggle-in-5-points-li.3654308",
   "https://www.svp.ch/aktuell/publikationen/medienmitteilungen/bundesratsersatzwahl-vom-9-dezember-2026/"
  ],
  "popolazione": 9,
  "ue": false,
  "nome_en": "Switzerland",
  "nome_de": "Schweiz"
 },
 {
  "iso": "233",
  "sigla": "EE",
  "nome": "Estonia",
  "governo": {
   "premier": "Kristen Michal",
   "partito": "Reform",
   "famiglia": "centro",
   "coalizione": [
    {
     "partito": "Reform",
     "famiglia": "centro"
    },
    {
     "partito": "Eesti 200",
     "famiglia": "centro"
    }
   ],
   "dal": "2024-07",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Coalizione Reform-Eesti 200 (SDE espulsa a marzo 2025) ridotta a 50 seggi su 101 dopo le defezioni di due deputati nel 2026; governo molto impopolare: i due partiti di coalizione sommano il 13,5% nell'aggregato Norstat di novembre (2-29 novembre), dove Keskerakond (25,5%) resta primo davanti a Isamaa (20,4%) e alla SDE (18,8%), con EKRE al 12,7%, Reform al 12,6% ed Eesti 200 allo 0,9%; nell'ultima settimana di novembre la SDE (20,6%) ha superato Isamaa (19,2%) per la prima volta in Norstat, come già in Kantar Emor. La mozione di sfiducia del 19 ottobre è fallita (34 sì su 51 necessari). Il 7 dicembre il premier Michal ha designato l'ex sindaco di Pärnu Romek Kosenkranius (Reform) ministro degli Affari sociali al posto di Karmen Joller, dimessasi il 23 novembre; lo stesso giorno la commissione Finanze ha chiuso la terza lettura del bilancio 2027 (entrate 19,4 miliardi, spese 20,2, difesa 2,33 miliardi, oltre il 5% del PIL) con voto finale il 9 dicembre, per il quale la coalizione a 50 seggi ha bisogno di deputati non affiliati. Il 4 dicembre la procura ha rinviato a giudizio il caso di finanziamento illecito di Isamaa (donazioni vietate per oltre 313.000 euro nel 2020-2023; il partito non è imputato). A tre mesi dal voto del 7 marzo 2027 Vseviov è il candidato premier della SDE ed EKRE punta su energia a basso costo e prezzi alimentari.",
   "note_en": "The Reform-Eesti 200 coalition (SDE expelled in March 2025) is down to 50 of 101 seats after two MPs defected in 2026; the government is deeply unpopular: the two coalition parties total 13.5% in the November Norstat aggregate (2-29 November), where the Centre Party (25.5%) stays first ahead of Isamaa (20.4%) and the SDE (18.8%), with EKRE at 12.7%, Reform 12.6% and Eesti 200 0.9%; in the last week of November the SDE (20.6%) overtook Isamaa (19.2%) for the first time in Norstat, as already in Kantar Emor. The no-confidence motion of 19 October failed (34 votes of 51 needed). On 7 December Prime Minister Michal nominated former Pärnu mayor Romek Kosenkranius (Reform) as social affairs minister to replace Karmen Joller, who resigned on 23 November; the same day the Finance Committee concluded the third reading of the 2027 budget (revenue 19.4 billion, spending 20.2, defence 2.33 billion, over 5% of GDP) with the final vote on 9 December, for which the 50-seat coalition needs unaffiliated MPs. On 4 December prosecutors sent the Isamaa illegal party-financing case to court (banned donations of over 313,000 euros in 2020-2023; the party itself is not charged). Three months from the vote of 7 March 2027 Vseviov is the SDE's candidate for prime minister and EKRE is campaigning on cheap energy and food prices.",
   "note_de": "Die Koalition Reform-Eesti 200 (SDE im März 2025 ausgeschlossen) ist nach dem Abgang zweier Abgeordneter 2026 auf 50 von 101 Sitzen geschrumpft; die Regierung ist sehr unbeliebt: Die beiden Koalitionsparteien kommen im Norstat-Aggregat für November (2.-29. November) zusammen auf 13,5 %, wo die Zentrumspartei (25,5 %) vor Isamaa (20,4 %) und SDE (18,8 %) vorn bleibt, EKRE bei 12,7 %, Reform bei 12,6 % und Eesti 200 bei 0,9 %; in der letzten Novemberwoche überholte die SDE (20,6 %) Isamaa (19,2 %) erstmals bei Norstat, wie zuvor bei Kantar Emor. Der Misstrauensantrag vom 19. Oktober scheiterte (34 von 51 nötigen Stimmen). Am 7. Dezember nominierte Premier Michal den früheren Bürgermeister von Pärnu Romek Kosenkranius (Reform) als Sozialminister anstelle von Karmen Joller, die am 23. November zurückgetreten war; am selben Tag schloss der Finanzausschuss die dritte Lesung des Haushalts 2027 ab (Einnahmen 19,4 Milliarden, Ausgaben 20,2, Verteidigung 2,33 Milliarden, über 5 % des BIP), Schlussabstimmung am 9. Dezember, für die die 50-Sitze-Koalition fraktionslose Abgeordnete braucht. Am 4. Dezember erhob die Staatsanwaltschaft Anklage im Fall illegaler Parteienfinanzierung von Isamaa (verbotene Spenden von über 313.000 Euro 2020-2023; die Partei selbst ist nicht angeklagt). Drei Monate vor der Wahl am 7. März 2027 ist Vseviov Spitzenkandidat der SDE, EKRE setzt auf billige Energie und Lebensmittelpreise."
  },
  "ultime_elezioni": {
   "data": "2023-03",
   "risultati": [
    {
     "partito": "Reform",
     "pct": 31.2,
     "famiglia": "centro"
    },
    {
     "partito": "EKRE",
     "pct": 16.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Keskerakond",
     "pct": 15.3,
     "famiglia": "centro"
    },
    {
     "partito": "Eesti 200",
     "pct": 13.3,
     "famiglia": "centro"
    },
    {
     "partito": "SDE",
     "pct": 9.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Isamaa",
     "pct": 8.2,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2027-03",
   "tipo": "legislative",
   "note": "Elezioni del Riigikogu entro il 7 marzo 2027.",
   "note_en": "Riigikogu election by 7 March 2027.",
   "note_de": "Wahl zum Riigikogu bis zum 7. März 2027."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "Norstat / Institute for Societal Studies (2-29 novembre 2026, aggregato di quattro settimane), via ERR",
   "partiti": [
    {
     "partito": "Keskerakond",
     "pct": 25.5,
     "famiglia": "centro"
    },
    {
     "partito": "Isamaa",
     "pct": 20.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDE",
     "pct": 18.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "EKRE",
     "pct": 12.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Reform",
     "pct": 12.6,
     "famiglia": "centro"
    },
    {
     "partito": "Parempoolsed",
     "pct": 5.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Eesti 200",
     "pct": 0.9,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Norstat / Institute for Societal Studies (2-29 November 2026, four-week aggregate), via ERR",
   "fonte_de": "Norstat / Institut für Gesellschaftsstudien (2.-29. November 2026, Vier-Wochen-Aggregat), via ERR"
  },
  "destra_principale": {
   "partito": "EKRE",
   "leader": "Martin Helme",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 12.7,
   "pct_ultime_elezioni": 16.1,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centro",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "commento_coalizione": "Con i sondaggi attuali Keskerakond, al 25-28%, guiderebbe il prossimo governo, probabilmente con Isamaa o con la SDE, che a novembre si contendono il secondo posto al 19-21%; EKRE, scissa nel 2024 e scesa al 11-14%, non è in grado di guidare un governo ma potrebbe entrare come partner minore di Isamaa (come nel 2019-21), scenario possibile se il centrodestra preferisse una coalizione di destra.",
   "commento_coalizione_en": "On current polls Keskerakond, at 25-28%, would lead the next government, probably with Isamaa or with the SDE, which in November contest second place at 19-21%; EKRE, split in 2024 and down to 11-14%, cannot lead a government but could join as Isamaa's junior partner (as in 2019-21), a possible scenario if the centre-right preferred a right-wing coalition.",
   "commento_coalizione_de": "Nach aktuellen Umfragen würde Keskerakond mit 25-28 % die nächste Regierung führen, wahrscheinlich mit Isamaa oder der SDE, die sich im November mit 19-21 % um den zweiten Platz streiten; EKRE, 2024 gespalten und auf 11-14 % gefallen, kann keine Regierung führen, könnte aber als Juniorpartner von Isamaa einsteigen (wie 2019-21), ein mögliches Szenario, falls Mitte-rechts eine Rechtskoalition bevorzugt."
  },
  "fonti": [
   "https://news.err.ee/1610165908/norstat-isamaa-extends-lead-in-front-of-center-again",
   "https://en.wikipedia.org/wiki/Next_Estonian_parliamentary_election",
   "https://news.err.ee/1610171887/poll-reform-party-s-rating-slips",
   "https://www.err.ee/1610170441/valitsuse-umbusaldamine-ei-leidnud-riigikogu-toetust",
   "https://news.err.ee/1610192203/ratings-center-extends-lead-over-isamaa-as-reform-slides"
  ],
  "popolazione": 1.4,
  "ue": true,
  "nome_en": "Estonia",
  "nome_de": "Estland"
 },
 {
  "iso": "428",
  "sigla": "LV",
  "nome": "Lettonia",
  "governo": {
   "premier": "Andris Kulbergs",
   "partito": "Apvienotais saraksts (AS)",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "AS",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Nacionālā apvienība",
     "famiglia": "destra_nazionalista"
    }
   ],
   "dal": "2026-11",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": true,
   "note": "Alle elezioni del 3 ottobre 2026 Apvienotais saraksts (AS) ha stravinto: 41 seggi su 100, contro 17 di LPV, 15 di SV-AJ, 10 di NA, 10 dei Progresīvie e 7 di JV, mentre ZZS resta fuori dalla Saeima per la prima volta in 24 anni. Il 17 novembre la Saeima ha approvato il secondo governo Kulbergs con 57 voti a 34: coalizione AS-NA (51 seggi) con l'appoggio esterno dei 7 deputati di Latvija pirmajā vietā di Šlesers; NA ha Interni, Welfare e Cultura, le Finanze vanno all'indipendente Purgailis e il ministero del Clima sarà soppresso. Il 1° dicembre il governo ha fissato il calendario del bilancio 2027: quadro e revisione della spesa (284,8 milioni riallocabili) il 22 dicembre, prima lettura in Saeima il 19 febbraio e voto finale l'11 marzo 2027, quindi il 2027 inizia con un bilancio provvisorio; stipendi pubblici congelati ai livelli 2026 e salario minimo da 780 a 820 euro. Il 4 dicembre Evika Siliņa si è dimessa dalla presidenza di Jaunā Vienotība ('serve un nuovo inizio') e il 7 dicembre la deputata Linda Liepiņa ha lasciato il gruppo LPV (sceso a 16) annunciando che non sosterrà il governo. Nel primo sondaggio SKDS post-elettorale (13-23 novembre, quote sul totale degli intervistati) AS è al 21,4%, SV-AJ 9,4%, LPV 9,3%, NA 6,7%, Progresīvie 6,7%, JV 4,2%, ZZS 2,9%, con il 32% di indecisi o astenuti.",
   "note_en": "In the election of 3 October 2026 the United List (AS) won by a landslide: 41 of 100 seats, against 17 for LPV, 15 for SV-AJ, 10 for NA, 10 for the Progressives and 7 for JV, while the ZZS is out of the Saeima for the first time in 24 years. On 17 November the Saeima approved the second Kulbergs government by 57 to 34: an AS-NA coalition (51 seats) with the external support of the 7 MPs of Šlesers's Latvia First; NA holds Interior, Welfare and Culture, Finance goes to the independent Purgailis and the Climate ministry will be abolished. On 1 December the government set the 2027 budget timetable: framework and spending review (284.8 million reallocable) on 22 December, first reading in the Saeima on 19 February and final vote on 11 March 2027, so 2027 starts with a provisional budget; public-sector pay frozen at 2026 levels and the minimum wage raised from 780 to 820 euros. On 4 December Evika Siliņa resigned as chair of New Unity ('a restart is needed') and on 7 December MP Linda Liepiņa left the LPV group (down to 16), announcing she will not support the government. In the first post-election SKDS poll (13-23 November, shares of all respondents) AS is at 21.4%, SV-AJ 9.4%, LPV 9.3%, NA 6.7%, Progressives 6.7%, JV 4.2%, ZZS 2.9%, with 32% undecided or abstaining.",
   "note_de": "Bei der Wahl vom 3. Oktober 2026 gewann die Vereinigte Liste (AS) haushoch: 41 von 100 Sitzen, gegen 17 für LPV, 15 für SV-AJ, 10 für NA, 10 für die Progressiven und 7 für JV, während die ZZS zum ersten Mal seit 24 Jahren aus der Saeima fliegt. Am 17. November billigte die Saeima die zweite Regierung Kulbergs mit 57 zu 34 Stimmen: eine Koalition AS-NA (51 Sitze) mit externer Unterstützung der 7 Abgeordneten von Šlesers' Lettland zuerst; NA hält Inneres, Soziales und Kultur, die Finanzen gehen an den Unabhängigen Purgailis, das Klimaministerium wird aufgelöst. Am 1. Dezember legte die Regierung den Fahrplan für den Haushalt 2027 fest: Rahmen und Ausgabenüberprüfung (284,8 Millionen umschichtbar) am 22. Dezember, erste Lesung in der Saeima am 19. Februar, Schlussabstimmung am 11. März 2027, 2027 beginnt also mit einem vorläufigen Haushalt; Gehälter im öffentlichen Dienst auf dem Niveau von 2026 eingefroren, Mindestlohn von 780 auf 820 Euro. Am 4. Dezember trat Evika Siliņa als Vorsitzende von Jaunā Vienotība zurück ('ein Neustart ist nötig'), und am 7. Dezember verließ die Abgeordnete Linda Liepiņa die LPV-Fraktion (nun 16) mit der Ankündigung, die Regierung nicht zu unterstützen. In der ersten SKDS-Umfrage nach der Wahl (13.-23. November, Anteile an allen Befragten) liegt AS bei 21,4 %, SV-AJ 9,4 %, LPV 9,3 %, NA 6,7 %, Progressive 6,7 %, JV 4,2 %, ZZS 2,9 %, bei 32 % Unentschlossenen oder Nichtwählern."
  },
  "ultime_elezioni": {
   "data": "2026-10",
   "risultati": [
    {
     "partito": "AS",
     "pct": 35.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "LPV",
     "pct": 13.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "SV-AJ",
     "pct": 11.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NA",
     "pct": 9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Progresīvie",
     "pct": 8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "JV",
     "pct": 6.5,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2030-10",
   "tipo": "legislative",
   "note": "Prossima Saeima a ottobre 2030; nel 2027 la Saeima elegge il presidente della Repubblica.",
   "note_en": "Next Saeima election in October 2030; in 2027 the Saeima elects the President of the Republic.",
   "note_de": "Nächste Saeima-Wahl im Oktober 2030; 2027 wählt die Saeima den Staatspräsidenten."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "SKDS per LSM/LTV (13-23 novembre 2026), quote sul totale degli intervistati (32% indecisi o astenuti)",
   "partiti": [
    {
     "partito": "AS",
     "pct": 21.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SV-AJ",
     "pct": 9.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "LPV",
     "pct": 9.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "NA",
     "pct": 6.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Progresīvie",
     "pct": 6.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "JV",
     "pct": 4.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "ZZS",
     "pct": 2.9,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "SKDS for LSM/LTV (13-23 November 2026), shares of all respondents (32% undecided or abstaining)",
   "fonte_de": "SKDS für LSM/LTV (13.-23. November 2026), Anteile an allen Befragten (32 % Unentschlossene oder Nichtwähler)"
  },
  "destra_principale": {
   "partito": "Latvija pirmajā vietā (LPV)",
   "leader": "Ainārs Šlesers",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 9.3,
   "pct_ultime_elezioni": 13.3,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "Il voto di ottobre 2026 ha consegnato ad AS una posizione dominante e dal 17 novembre la Lista Unita governa con la nazional-conservatrice NA (51 seggi su 100), con l'appoggio esterno di LPV. LPV di Šlesers e la populista SV-AJ sommano il 25% ma restano fuori dall'esecutivo: la destra radicale governa solo tramite NA come partner minore, e il peso di Šlesers come stampella esterna è il nodo della legislatura.",
   "partner_primo": true,
   "commento_coalizione_en": "The October 2026 vote handed AS a dominant position and since 17 November the United List governs with the national-conservative NA (51 of 100 seats), with external support from LPV. Šlesers' LPV and the populist SV-AJ add up to 25% but stay out of the executive: the radical right governs only through NA as junior partner, and Šlesers' weight as an outside prop is the crux of the legislature.",
   "commento_coalizione_de": "Die Wahl vom Oktober 2026 verschaffte der AS eine dominante Position, und seit dem 17. November regiert die Vereinigte Liste mit der nationalkonservativen NA (51 von 100 Sitzen), von außen gestützt von LPV. Šlesers' LPV und die populistische SV-AJ kommen zusammen auf 25 %, bleiben aber außerhalb der Regierung: Die radikale Rechte regiert nur über die NA als Juniorpartner, und Šlesers' Gewicht als externe Stütze ist der Knackpunkt der Legislaturperiode."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Latvian_parliamentary_election",
   "https://eng.lsm.lv/article/politics/politics/06.10.2026-president-asks-kulbergs-to-form-next-latvian-government.a666382/",
   "https://politpro.eu/en/latvia",
   "https://diena.lv/raksts/latvija/politika/kulbergs-valdibas-veidosanas-sarunas-turpinas-ar-lpv",
   "https://bnn-news.com/politics/latvian-president-officially-tasks-kulbergs-with-forming-new-government-d3vktup",
   "https://eng.lsm.lv/article/politics/politics/10.11.2026-kulbergs-signals-austerity-intentions-with-lengthy-presentation.a671345/",
   "https://eng.lsm.lv/article/politics/saeima/17.11.2026-saeima-approves-second-kulbergs-government.a618497/"
  ],
  "popolazione": 1.9,
  "ue": true,
  "nome_en": "Latvia",
  "nome_de": "Lettland"
 },
 {
  "iso": "440",
  "sigla": "LT",
  "nome": "Lituania",
  "governo": {
   "premier": "Mindaugas Sinkevičius",
   "partito": "LSDP",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "LSDP",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DSVL",
     "famiglia": "centro"
    },
    {
     "partito": "LVŽS",
     "famiglia": "centrodestra"
    },
    {
     "partito": "LLRA-KŠS",
     "famiglia": "centrodestra"
    }
   ],
   "dal": "2026-07",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "A giugno 2026 i socialdemocratici hanno rotto con la populista Nemuno aušra; la premier Ruginienė si è dimessa e il leader LSDP Sinkevičius è stato insediato il 14 luglio alla guida di una coalizione con maggioranza risicata (circa 76 seggi su 141). Il governo resta impopolare e i conservatori TS-LKD guidano i sondaggi. Il 19 novembre il Seimas aveva rinviato al governo il bilancio 2027 dopo la prima lettura; il 1° dicembre ha svolto la seconda lettura del testo rivisto (deficit salito dal 3,8% al 3,9% del PIL, debito al 48,2%, 140 milioni di spese aggiuntive per energia e trasporti, tagli al pacchetto famiglia) e ha fissato il voto finale al 22 dicembre; il ministro delle Finanze Valys promette un piano di rientro entro il 2034, ma il leader dei Democratici Virginijus Sinkevičius avverte che i voti del suo partito 'non sono garantiti'. Il 7 dicembre Žemaitaitis (Nemuno aušra) ha annunciato la candidatura a sindaco di Vilnius alle comunali del 7 marzo 2027. Nel Baltijos tyrimai per ELTA del 23 ottobre-9 novembre (quote sul totale, 25,8% di indecisi) TS-LKD è al 13%, LSDP al 10,9%, LVŽS e Nemuno aušra al 10,1%; nessun sondaggio nuovo a dicembre; media PolitPro TS-LKD 19,5%, LSDP 13,9%, LVŽS 11,8%, Nemuno aušra 11,2%.",
   "note_en": "In June 2026 the Social Democrats broke with the populist Nemunas Dawn; Prime Minister Ruginienė resigned and LSDP leader Sinkevičius took office on 14 July at the head of a coalition with a slim majority (about 76 of 141 seats). The government remains unpopular and the conservative TS-LKD leads the polls. On 19 November the Seimas had sent the 2027 budget back to the government after first reading; on 1 December it held the second reading of the revised text (deficit up from 3.8% to 3.9% of GDP, debt at 48.2%, 140 million in extra spending on energy and transport, cuts to the family package) and set the final vote for 22 December; Finance Minister Valys promises a consolidation plan by 2034, but Democrats leader Virginijus Sinkevičius warns that his party's votes 'are not guaranteed'. On 7 December Žemaitaitis (Nemunas Dawn) announced his candidacy for mayor of Vilnius in the local elections of 7 March 2027. In the Baltijos tyrimai poll for ELTA of 23 October-9 November (shares of all respondents, 25.8% undecided) TS-LKD is at 13%, LSDP 10.9%, LVŽS and Nemunas Dawn 10.1%; no new poll in December; PolitPro average TS-LKD 19.5%, LSDP 13.9%, LVŽS 11.8%, Nemunas Dawn 11.2%.",
   "note_de": "Im Juni 2026 brachen die Sozialdemokraten mit der populistischen Nemuno aušra; Premierministerin Ruginienė trat zurück, und LSDP-Chef Sinkevičius trat am 14. Juli an die Spitze einer Koalition mit knapper Mehrheit (rund 76 von 141 Sitzen). Die Regierung bleibt unbeliebt, die konservative TS-LKD führt die Umfragen. Am 19. November hatte der Seimas den Haushalt 2027 nach der ersten Lesung an die Regierung zurückverwiesen; am 1. Dezember hielt er die zweite Lesung des überarbeiteten Entwurfs (Defizit von 3,8 % auf 3,9 % des BIP gestiegen, Schulden bei 48,2 %, 140 Millionen Mehrausgaben für Energie und Verkehr, Kürzungen beim Familienpaket) und setzte die Schlussabstimmung auf den 22. Dezember; Finanzminister Valys verspricht einen Konsolidierungsplan bis 2034, doch der Chef der Demokraten Virginijus Sinkevičius warnt, die Stimmen seiner Partei seien 'nicht garantiert'. Am 7. Dezember kündigte Žemaitaitis (Nemuno aušra) seine Kandidatur als Bürgermeister von Vilnius bei den Kommunalwahlen am 7. März 2027 an. In der Baltijos-tyrimai-Umfrage für ELTA vom 23. Oktober-9. November (Anteile an allen Befragten, 25,8 % Unentschlossene) liegt TS-LKD bei 13 %, LSDP bei 10,9 %, LVŽS und Nemuno aušra bei 10,1 %; im Dezember keine neue Umfrage; PolitPro-Durchschnitt TS-LKD 19,5 %, LSDP 13,9 %, LVŽS 11,8 %, Nemuno aušra 11,2 %."
  },
  "ultime_elezioni": {
   "data": "2024-10",
   "risultati": [
    {
     "partito": "LSDP",
     "pct": 19.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "TS-LKD",
     "pct": 18.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Nemuno aušra",
     "pct": 15.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DSVL",
     "pct": 9.4,
     "famiglia": "centro"
    },
    {
     "partito": "Liberalų sąjūdis",
     "pct": 7.9,
     "famiglia": "centro"
    },
    {
     "partito": "LVŽS",
     "pct": 7.2,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2028-10",
   "tipo": "legislative",
   "note": "Seimas a ottobre 2028; presidenziali a maggio 2029.",
   "note_en": "Seimas election in October 2028; presidential election in May 2029.",
   "note_de": "Seimas-Wahl im Oktober 2028; Präsidentschaftswahl im Mai 2029."
  },
  "sondaggi": {
   "data": "2026-10",
   "fonte": "Baltijos tyrimai per ELTA (23 set - 5 ott 2026), via PolitPro",
   "partiti": [
    {
     "partito": "TS-LKD",
     "pct": 20.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "LSDP",
     "pct": 16.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Nemuno aušra",
     "pct": 14.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "LVŽS",
     "pct": 13.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Liberalų sąjūdis",
     "pct": 7.7,
     "famiglia": "centro"
    },
    {
     "partito": "Nacionalinis susivienijimas",
     "pct": 6.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DSVL",
     "pct": 6.2,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Baltijos tyrimai for ELTA (23 Sep - 5 Oct 2026), via PolitPro",
   "fonte_de": "Baltijos tyrimai für ELTA (23. Sep. - 5. Okt. 2026), via PolitPro"
  },
  "destra_principale": {
   "partito": "Nemuno aušra",
   "leader": "Remigijus Žemaitaitis",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 14.1,
   "pct_ultime_elezioni": 15.3,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Se si votasse oggi TS-LKD sarebbe primo partito e guiderebbe un governo di centrodestra con i liberali; Nemuno aušra, espulsa dalla coalizione, è risalita al 14% ma resta isolata e potrebbe tornare al governo solo come partner di una LSDP indebolita, scenario oggi poco probabile.",
   "commento_coalizione_en": "If a vote were held today TS-LKD would be the largest party and would lead a centre-right government with the liberals; Nemuno aušra, expelled from the coalition, has climbed back to 14% but remains isolated and could return to government only as partner of a weakened LSDP, an unlikely scenario today.",
   "commento_coalizione_de": "Würde heute gewählt, wäre TS-LKD stärkste Partei und würde eine Mitte-rechts-Regierung mit den Liberalen führen; Nemuno aušra, aus der Koalition ausgeschlossen, ist wieder auf 14% gestiegen, bleibt aber isoliert und könnte nur als Partner einer geschwächten LSDP in die Regierung zurückkehren, ein derzeit wenig wahrscheinliches Szenario."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Sinkevi%C4%8Dius_Cabinet",
   "https://politpro.eu/en/lithuania",
   "https://www.lrt.lt/naujienos/lietuvoje/2/3111036/apklausa-smuktelejo-nemuno-ausros-reitingas"
  ],
  "popolazione": 2.9,
  "ue": true,
  "nome_en": "Lithuania",
  "nome_de": "Litauen"
 },
 {
  "iso": "442",
  "sigla": "LU",
  "nome": "Lussemburgo",
  "governo": {
   "premier": "Luc Frieden",
   "partito": "CSV",
   "famiglia": "centrodestra",
   "coalizione": [
    {
     "partito": "CSV",
     "famiglia": "centrodestra"
    },
    {
     "partito": "DP",
     "famiglia": "centro"
    }
   ],
   "dal": "2023-11",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Coalizione CSV-DP con 35 seggi su 60, stabile ma in calo nei consensi: nei sondaggi 2026 CSV, DP e LSAP sono quasi appaiati e la maggioranza uscente (circa 44-45%) non verrebbe riconfermata.",
   "note_en": "CSV-DP coalition with 35 of 60 seats, stable but losing support: in the 2026 polls CSV, DP and LSAP are almost level and the outgoing majority (around 44-45%) would not be renewed.",
   "note_de": "Koalition aus CSV und DP mit 35 von 60 Sitzen, stabil, aber mit sinkender Zustimmung: In den Umfragen 2026 liegen CSV, DP und LSAP fast gleichauf, und die amtierende Mehrheit (rund 44-45 %) würde nicht bestätigt."
  },
  "ultime_elezioni": {
   "data": "2023-10",
   "risultati": [
    {
     "partito": "CSV",
     "pct": 29.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "LSAP",
     "pct": 18.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DP",
     "pct": 18.7,
     "famiglia": "centro"
    },
    {
     "partito": "ADR",
     "pct": 9.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "déi gréng",
     "pct": 8.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Piraten",
     "pct": 6.7,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2028-10",
   "tipo": "legislative",
   "note": "Elezioni della Camera dei deputati entro l'8 ottobre 2028.",
   "note_en": "Chamber of Deputies election by 8 October 2028.",
   "note_de": "Wahl zur Abgeordnetenkammer bis zum 8. Oktober 2028."
  },
  "sondaggi": {
   "data": "2026-10",
   "fonte": "ILRES / RTL-Luxemburger Wort (22 set - 2 ott 2026)",
   "partiti": [
    {
     "partito": "CSV",
     "pct": 22.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "DP",
     "pct": 21.7,
     "famiglia": "centro"
    },
    {
     "partito": "LSAP",
     "pct": 18.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "ADR",
     "pct": 12.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "déi gréng",
     "pct": 10,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "déi Lénk",
     "pct": 5.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Piraten",
     "pct": 3.8,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "ILRES / RTL-Luxemburger Wort (22 Sep - 2 Oct 2026)",
   "fonte_de": "ILRES / RTL-Luxemburger Wort (22. Sept. - 2. Okt. 2026)"
  },
  "destra_principale": {
   "partito": "ADR",
   "leader": "Fred Keup (capogruppo)",
   "gruppo_pe": "NI",
   "pct_sondaggio": 12.8,
   "pct_ultime_elezioni": 9.3,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "CSV resta primo partito ma la perdita di consensi apre a una coalizione alternativa DP-LSAP-Verdi; l'ADR cresce (12-13%) ma anche con il CSV non raggiungerebbe la maggioranza e nessun partito la considera un partner: la destra radicale non può realisticamente governare entro il 2030.",
   "commento_coalizione_en": "CSV remains the largest party but its loss of support opens the way to an alternative DP-LSAP-Greens coalition; the ADR is growing (12-13%) but even with the CSV it would not reach a majority and no party regards it as a partner: the radical right cannot realistically govern by 2030.",
   "commento_coalizione_de": "Die CSV bleibt stärkste Partei, doch der Stimmenverlust eröffnet die Möglichkeit einer alternativen Koalition aus DP, LSAP und Grünen; die ADR legt zu (12-13 %), würde aber auch mit der CSV keine Mehrheit erreichen, und keine Partei betrachtet sie als Partner: Die radikale Rechte kann bis 2030 realistischerweise nicht regieren."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Next_Luxembourg_general_election",
   "https://politpro.eu/en/luxembourg"
  ],
  "popolazione": 0.68,
  "ue": true,
  "nome_en": "Luxembourg",
  "nome_de": "Luxemburg"
 },
 {
  "iso": "470",
  "sigla": "MT",
  "nome": "Malta",
  "governo": {
   "premier": "Robert Abela",
   "partito": "PL",
   "famiglia": "centrosinistra",
   "coalizione": [
    {
     "partito": "PL",
     "famiglia": "centrosinistra"
    }
   ],
   "dal": "2026-06",
   "tipo": "maggioranza",
   "destra_nazionalista_al_governo": false,
   "note": "Abela (premier dal gennaio 2020) ha vinto le elezioni anticipate del 30/5/2026, quarta vittoria consecutiva del Labour. Maggioranza ridotta (42 seggi contro 37 del PN di Alex Borg) e vantaggio di voti quasi dimezzato rispetto al 2022. Dopo il pareggio statistico di ottobre (48,2% contro 48%), il bilancio 2027 (bonus di 1.000 euro ai lavoratori, misure restrittive per i lavoratori extra-UE) ha ridato fiato al Labour: nel MaltaToday del 4-19 novembre il PL è al 50% e il PN al 45,8%, con Abela avanti a Borg nella fiducia (44,4% contro 36,2%). Abela definisce il bilancio 'l'unico progressista nell'UE'.",
   "note_en": "Abela (prime minister since January 2020) won the snap election of 30 May 2026, Labour's fourth consecutive victory. Reduced majority (42 seats against 37 for Alex Borg's PN) and a vote lead almost halved compared with 2022. After October's statistical tie (48.2% to 48%), the 2027 budget (a EUR 1,000 bonus for workers, restrictive measures for non-EU workers) gave Labour a boost: in the MaltaToday poll of 4-19 November the PL is at 50% and the PN at 45.8%, with Abela ahead of Borg on trust (44.4% to 36.2%). Abela calls the budget 'the only progressive one in the EU'.",
   "note_de": "Abela (Premier seit Januar 2020) gewann die vorgezogene Wahl vom 30. Mai 2026, der vierte Sieg von Labour in Folge. Geschrumpfte Mehrheit (42 Sitze gegen 37 für die PN von Alex Borg) und ein gegenüber 2022 fast halbierter Stimmenvorsprung. Nach dem statistischen Gleichstand im Oktober (48,2 % zu 48 %) gab der Haushalt 2027 (1.000-Euro-Bonus für Arbeitnehmer, restriktive Maßnahmen für Nicht-EU-Arbeitskräfte) Labour wieder Auftrieb: In der MaltaToday-Umfrage vom 4.-19. November liegt die PL bei 50 % und die PN bei 45,8 %, Abela liegt beim Vertrauen vor Borg (44,4 % zu 36,2 %). Abela nennt den Haushalt 'den einzigen progressiven in der EU'."
  },
  "ultime_elezioni": {
   "data": "2026-05",
   "risultati": [
    {
     "partito": "PL",
     "pct": 51.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PN",
     "pct": 44.7,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2031-06",
   "tipo": "legislative",
   "note": "Legislatura quinquennale: scadenza legale intorno all'estate 2031.",
   "note_en": "Five-year term: legal deadline around summer 2031.",
   "note_de": "Fünfjährige Legislaturperiode: gesetzliche Frist etwa im Sommer 2031."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "MaltaToday (4-19 novembre 2026)",
   "partiti": [
    {
     "partito": "PL",
     "pct": 50,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PN",
     "pct": 45.8,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "MaltaToday (4-19 November 2026)",
   "fonte_de": "MaltaToday (4.-19. November 2026)"
  },
  "destra_principale": {
   "partito": "Nessuna forza rilevante",
   "leader": ", ",
   "gruppo_pe": "n/a",
   "pct_sondaggio": null,
   "pct_ultime_elezioni": null,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrosinistra",
   "status_quo": "centrosinistra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Sistema bipartitico senza una destra radicale rilevante: il Labour ha rinnovato il mandato fino al 2031 e, dopo il pareggio di ottobre 2026, torna avanti di quattro punti nel sondaggio di novembre; l'unica alternativa è il PN di centrodestra e non esiste alcuno scenario di governo per la destra nazionalista.",
   "commento_coalizione_en": "Two-party system with no relevant radical right: Labour renewed its mandate until 2031 and, after the tie of October 2026, is back four points ahead in the November poll; the only alternative is the centre-right PN and there is no government scenario for the nationalist right.",
   "commento_coalizione_de": "Zweiparteiensystem ohne relevante radikale Rechte: Labour hat sein Mandat bis 2031 erneuert und liegt nach dem Gleichstand vom Oktober 2026 in der November-Umfrage wieder vier Punkte vorn; die einzige Alternative ist die Mitte-rechts-PN, und es gibt kein Regierungsszenario für die nationalistische Rechte."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Maltese_general_election",
   "https://www.maltatoday.com.mt/news/national/145564/watch__clyde_wont_budge_on_noneu_worker_measures"
  ],
  "popolazione": 0.56,
  "ue": true,
  "nome_en": "Malta",
  "nome_de": "Malta"
 },
 {
  "iso": "196",
  "sigla": "CY",
  "nome": "Cipro",
  "governo": {
   "premier": "Nikos Christodoulides (Presidente)",
   "partito": "Indipendente",
   "famiglia": "centro",
   "coalizione": [
    {
     "partito": "DIKO",
     "famiglia": "centro"
    },
    {
     "partito": "EDEK",
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DIPA",
     "famiglia": "centro"
    }
   ],
   "dal": "2023-03",
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Repubblica presidenziale senza primo ministro: il gabinetto è nominato dal presidente Christodoulides (indipendente, ex DISY). Dopo le legislative del 24 maggio 2026 EDEK e DIPA hanno perso tutti i seggi e il governo si regge in Parlamento solo su DIKO (8 seggi su 56). Il 28 novembre gli iscritti di DISY hanno scelto Averof Neophytou come candidato alle presidenziali del febbraio 2028 con circa il 71% contro Pamboridis, che non ha promesso sostegno, mentre Harris Georgiades ha annunciato che non lo appoggerà. Il 6 dicembre AKEL ha avviato colloqui con ALMA, Volt, Verdi e Democrazia Diretta per un candidato comune, escludendo DIKO e DISY (nomi in campo: Yasemides, Stylianides, Mavroyiannis, Demetriades); Christodoulides giudica 'prematuro' il dibattito sulla sua ricandidatura. Nel sondaggio IMR per Reporter del 30 novembre-3 dicembre il presidente in carica domina ogni scenario: al primo turno Christodoulides 36%, Neophytou 25%, candidato AKEL 25%; con Michaelides (ALMA, 8%) e Christou (ELAM, 4%) Christodoulides 34%, Neophytou 23%, AKEL 19%; al ballottaggio Christodoulides batte Neophytou 45-34 e l'AKEL 49-33, Neophytou batte l'AKEL 37-32. Nel RAI per Alpha di ottobre Christodoulides era al 28%, Mavroyiannis al 22% e Neophytou al 20%.",
   "note_en": "Presidential republic without a prime minister: the cabinet is appointed by President Christodoulides (independent, formerly DISY). After the parliamentary election of 24 May 2026 EDEK and DIPA lost all their seats and the government relies in Parliament only on DIKO (8 of 56 seats). On 28 November DISY members chose Averof Neophytou as candidate for the February 2028 presidential election with about 71% against Pamboridis, who did not promise support, while Harris Georgiades announced he will not back him. On 6 December AKEL opened talks with ALMA, Volt, the Greens and Direct Democracy on a joint candidate, excluding DIKO and DISY (names in play: Yasemides, Stylianides, Mavroyiannis, Demetriades); Christodoulides calls the debate on his re-election bid 'premature'. In the IMR poll for Reporter of 30 November-3 December the incumbent dominates every scenario: in the first round Christodoulides 36%, Neophytou 25%, AKEL candidate 25%; with Michaelides (ALMA, 8%) and Christou (ELAM, 4%) Christodoulides 34%, Neophytou 23%, AKEL 19%; in the run-off Christodoulides beats Neophytou 45-34 and AKEL 49-33, Neophytou beats AKEL 37-32. In the October RAI poll for Alpha Christodoulides was at 28%, Mavroyiannis 22% and Neophytou 20%.",
   "note_de": "Präsidialrepublik ohne Premierminister: Das Kabinett wird von Präsident Christodoulides (unabhängig, ehemals DISY) ernannt. Nach der Parlamentswahl vom 24. Mai 2026 verloren EDEK und DIPA alle Sitze, die Regierung stützt sich im Parlament nur noch auf DIKO (8 von 56 Sitzen). Am 28. November wählten die DISY-Mitglieder Averof Neophytou mit rund 71 % gegen Pamboridis zum Kandidaten für die Präsidentschaftswahl im Februar 2028; Pamboridis versprach keine Unterstützung, Harris Georgiades kündigte an, ihn nicht zu unterstützen. Am 6. Dezember nahm AKEL Gespräche mit ALMA, Volt, Grünen und Direkter Demokratie über einen gemeinsamen Kandidaten auf, unter Ausschluss von DIKO und DISY (im Gespräch: Yasemides, Stylianides, Mavroyiannis, Demetriades); Christodoulides hält die Debatte über seine erneute Kandidatur für 'verfrüht'. In der IMR-Umfrage für Reporter vom 30. November-3. Dezember dominiert der Amtsinhaber jedes Szenario: Im ersten Wahlgang Christodoulides 36 %, Neophytou 25 %, AKEL-Kandidat 25 %; mit Michaelides (ALMA, 8 %) und Christou (ELAM, 4 %) Christodoulides 34 %, Neophytou 23 %, AKEL 19 %; in der Stichwahl schlägt Christodoulides Neophytou 45-34 und AKEL 49-33, Neophytou schlägt AKEL 37-32. In der RAI-Umfrage für Alpha vom Oktober lag Christodoulides bei 28 %, Mavroyiannis bei 22 % und Neophytou bei 20 %."
  },
  "ultime_elezioni": {
   "data": "2026-05",
   "risultati": [
    {
     "partito": "DISY",
     "pct": 27.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AKEL",
     "pct": 23.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "ELAM",
     "pct": 10.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DIKO",
     "pct": 10,
     "famiglia": "centro"
    },
    {
     "partito": "ALMA",
     "pct": 5.8,
     "famiglia": "centro"
    },
    {
     "partito": "ADK (Fidias)",
     "pct": 5.4,
     "famiglia": "centro"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2028-02",
   "tipo": "presidenziali",
   "note": "Presidenziali a febbraio 2028; legislative a maggio 2031.",
   "note_en": "Presidential election in February 2028; parliamentary election in May 2031.",
   "note_de": "Präsidentschaftswahl im Februar 2028; Parlamentswahl im Mai 2031."
  },
  "sondaggi": {
   "data": "2026-05",
   "fonte": "Risultati legislative 24/5/2026 (nessun sondaggio partitico successivo reperito)",
   "partiti": [
    {
     "partito": "DISY",
     "pct": 27.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AKEL",
     "pct": 23.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "ELAM",
     "pct": 10.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DIKO",
     "pct": 10,
     "famiglia": "centro"
    },
    {
     "partito": "ALMA",
     "pct": 5.8,
     "famiglia": "centro"
    },
    {
     "partito": "ADK (Fidias)",
     "pct": 5.4,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Parliamentary election results 24/5/2026 (no subsequent party poll found)",
   "fonte_de": "Ergebnisse der Parlamentswahl vom 24.5.2026 (keine spätere Parteienumfrage gefunden)"
  },
  "destra_principale": {
   "partito": "ELAM",
   "leader": "Christos Christou",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 10.9,
   "pct_ultime_elezioni": 10.9,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centro",
   "coalizione": "centro",
   "commento_coalizione": "Nel sistema presidenziale conta il voto del febbraio 2028: nei due sondaggi di ottobre e dicembre 2026 il presidente in carica Christodoulides (indipendente, area centrista) è primo e vince ogni ballottaggio testato (45-34 su Neophytou nell'IMR del 3 dicembre), quindi lo scenario più probabile è una rielezione; DISY, tornato primo partito, ha scelto Neophytou ma è diviso, e AKEL cerca un candidato comune con ALMA e i piccoli partiti. ELAM, terza forza all'11% alle legislative, può pesare come ago della bilancia al ballottaggio ma non ha la massa per esprimere un presidente entro il 2030.",
   "commento_coalizione_en": "In the presidential system the February 2028 vote is what counts: in the two polls of October and December 2026 the incumbent Christodoulides (independent, centrist camp) is first and wins every run-off tested (45-34 over Neophytou in the IMR poll of 3 December), so the most likely scenario is his re-election; DISY, again the largest party, has chosen Neophytou but is divided, and AKEL is seeking a joint candidate with ALMA and the small parties. ELAM, the third force at 11% in the parliamentary election, can tip the balance in the run-off but lacks the mass to produce a president by 2030.",
   "commento_coalizione_de": "Im Präsidialsystem zählt die Wahl im Februar 2028: In den beiden Umfragen vom Oktober und Dezember 2026 liegt Amtsinhaber Christodoulides (unabhängig, Lager der Mitte) vorn und gewinnt jede getestete Stichwahl (45-34 gegen Neophytou in der IMR-Umfrage vom 3. Dezember), das wahrscheinlichste Szenario ist also seine Wiederwahl; die DISY, wieder stärkste Partei, hat Neophytou nominiert, ist aber gespalten, und AKEL sucht einen gemeinsamen Kandidaten mit ALMA und den kleinen Parteien. ELAM, bei der Parlamentswahl dritte Kraft mit 11 %, kann in der Stichwahl das Zünglein an der Waage sein, hat aber nicht die Masse, um bis 2030 einen Präsidenten zu stellen."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Cypriot_legislative_election",
   "https://en.wikipedia.org/wiki/2028_Cypriot_presidential_election",
   "https://www.alphanews.live/politics/dimoskopisi-alpha-safes-provadisma-averof-enanti-paboridi-pos-tha-kinithoun-oi-psifoforoi-christodoulidi/"
  ],
  "popolazione": 0.97,
  "ue": true,
  "nome_en": "Cyprus",
  "nome_de": "Zypern"
 }
];
