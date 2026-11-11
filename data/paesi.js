// popolazione: milioni, Eurostat 1 gennaio 2025 (arrotondata); ue: membro dell'Unione.
// Dati politici per paese, aggiornati all'11 novembre 2026. Fonti per paese nel campo "fonti".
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
   "note": "Governo stabile al quarto anno; FdI al 28-29%. Novità del 2026: Futuro Nazionale di Vannacci (scissione dalla Lega) al 5-6%, che erode la Lega ma allarga l'area di destra. L'8 ottobre 2026 la Camera ha approvato in via definitiva la nuova legge elettorale (227 sì, 164 no); i ricorsi delle opposizioni alla Consulta dovrebbero essere decisi tra gennaio e febbraio 2027 (il nuovo presidente della Corte, Francesco Viganò, si insedia il 14 novembre). La manovra 2027 (circa 26 miliardi) è alla Camera: il 10 novembre l'ABI ha chiesto un 'profondo ripensamento' del contributo delle banche (22 miliardi in tre leggi di bilancio) mentre la Lega ventila un prelievo ulteriore e le opposizioni chiedono di riscriverla. Nel sondaggio SWG del 4-9 novembre FdI sale al 28,9% e la Lega (5,7%) torna davanti a Futuro Nazionale (5,5%). Il voto anticipato a maggio 2027 resta un retroscena smentito dal governo.",
   "note_en": "A stable government in its fourth year; FdI at 28-29%. New in 2026: Vannacci's Futuro Nazionale (a split from the Lega) at 5-6%, eroding the Lega but widening the right-wing camp. On 8 October 2026 the Chamber gave final approval to the new electoral law (227 to 164); the opposition's challenges before the Constitutional Court should be decided between January and February 2027 (the Court's new president, Francesco Viganò, takes office on 14 November). The 2027 budget (about EUR 26 billion) is before the Chamber: on 10 November the banking association ABI called for a 'thorough rethink' of the banks' contribution (EUR 22 billion across three budget laws) while the Lega floats a further levy and the opposition wants the bill rewritten. In the SWG poll of 4-9 November FdI rises to 28.9% and the Lega (5.7%) moves back ahead of Futuro Nazionale (5.5%). A snap election in May 2027 remains a rumour denied by the government.",
   "note_de": "Stabile Regierung im vierten Jahr; FdI bei 28-29 %. Neu 2026: Vannaccis Futuro Nazionale (Abspaltung von der Lega) bei 5-6 %, die die Lega schwächt, aber das rechte Lager verbreitert. Am 8. Oktober 2026 hat die Abgeordnetenkammer das neue Wahlgesetz endgültig verabschiedet (227 Ja, 164 Nein); über die Klagen der Opposition vor dem Verfassungsgericht soll zwischen Januar und Februar 2027 entschieden werden (der neue Gerichtspräsident Francesco Viganò tritt sein Amt am 14. November an). Der Haushalt 2027 (rund 26 Milliarden) liegt in der Kammer: Am 10. November forderte der Bankenverband ABI ein 'grundlegendes Umdenken' beim Beitrag der Banken (22 Milliarden in drei Haushaltsgesetzen), während die Lega eine weitere Abgabe ins Spiel bringt und die Opposition eine Neufassung verlangt. In der SWG-Umfrage vom 4.-9. November steigt FdI auf 28,9 %, und die Lega (5,7 %) liegt wieder vor Futuro Nazionale (5,5 %). Eine Neuwahl im Mai 2027 bleibt ein von der Regierung dementiertes Gerücht."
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
   "data": "2026-11",
   "fonte": "SWG per TgLa7 (4-9 novembre 2026)",
   "partiti": [
    {
     "partito": "FdI",
     "pct": 28.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PD",
     "pct": 20.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M5S",
     "pct": 12.6,
     "famiglia": "sinistra"
    },
    {
     "partito": "FI",
     "pct": 7.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AVS",
     "pct": 6.2,
     "famiglia": "sinistra"
    },
    {
     "partito": "Lega",
     "pct": 5.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Futuro Nazionale",
     "pct": 5.5,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "SWG for TgLa7 (4-9 November 2026)",
   "fonte_de": "SWG für TgLa7 (4.-9. November 2026)"
  },
  "destra_principale": {
   "partito": "FdI",
   "leader": "Giorgia Meloni",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 28.9,
   "pct_ultime_elezioni": 26,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Il centrodestra a guida FdI vale circa il 43% e resterebbe maggioranza anche senza Vannacci; nella Supermedia Youtrend del 15 ottobre 2026 il campo largo (PD-M5S-AVS e alleati) lo tallona al 43,1% contro 42,9%, ma è competitivo solo se pienamente unito. La destra nazionalista governa già e, salvo crolli, è favorita per il 2027.",
   "commento_coalizione_en": "The FdI-led centre-right is worth about 43% and would keep its majority even without Vannacci; in the Youtrend poll average of 15 October 2026 the broad progressive field (PD-M5S-AVS and allies) is close behind at 43.1% to 42.9%, but it is competitive only if fully united. The nationalist right already governs and, barring a collapse, is the favourite for 2027.",
   "commento_coalizione_de": "Das von FdI geführte Mitte-rechts-Lager liegt bei rund 43% und bliebe auch ohne Vannacci in der Mehrheit; im Youtrend-Umfragemittel vom 15. Oktober 2026 folgt das breite Mitte-links-Bündnis (PD-M5S-AVS und Verbündete) mit 43,1% zu 42,9% dicht dahinter, ist aber nur geschlossen konkurrenzfähig. Die nationalistische Rechte regiert bereits und ist, von einem Einbruch abgesehen, für 2027 Favoritin."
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
   "note": "Governo Lecornu II (dal 10 ottobre 2025), di minoranza, sopravvive grazie alla non-censura del PS e ha usato il 49.3 per il bilancio 2026. Il 4 novembre 2026 l'Assemblée nationale ha respinto all'unanimità (458 contrari, nessun favorevole) la parte entrate del bilancio 2027, chiudendo la prima lettura senza esaminare le spese: secondo il governo il testo emendato avrebbe portato il deficit al 5,9% del PIL. Il bilancio passa al Senato nella versione iniziale del governo (entrate dal 20 novembre, voto il 9 dicembre), mentre la legge di bilancio della sicurezza sociale, respinta 115-1 il 23 ottobre, è al Senato dal 9 al 18 novembre. Lecornu non esclude il 49.3 al ritorno del testo all'Assemblée e conta sulla non-censura del RN (Le Pen preferisce un bilancio 'imperfetto' alla censura), mentre il PS si dice ormai orientato a votare la censura; in alternativa restano le ordinanze dopo il 17 dicembre o una legge speciale. Nei sondaggi presidenziali di inizio novembre Le Pen è al 34-37% al primo turno (Ifop 35-37%, Harris Interactive 34-36%) e vincerebbe ogni ballottaggio (68-32 su Mélenchon, 58-42 su Philippe).",
   "note_en": "The Lecornu II minority government (since 10 October 2025) survives thanks to the PS not voting censure and used article 49.3 for the 2026 budget. On 4 November 2026 the National Assembly unanimously rejected (458 against, none in favour) the revenue part of the 2027 budget, closing the first reading without examining spending: according to the government the amended text would have pushed the deficit to 5.9% of GDP. The budget goes to the Senate in the government's original version (revenue from 20 November, vote on 9 December), while the social security budget, rejected 115-1 on 23 October, is before the Senate from 9 to 18 November. Lecornu does not rule out 49.3 when the text returns to the Assembly and counts on the RN not voting censure (Le Pen prefers an 'imperfect' budget to censure), while the PS now says it leans towards censure; the alternatives are ordinances after 17 December or a special law. In early-November presidential polls Le Pen is at 34-37% in the first round (Ifop 35-37%, Harris Interactive 34-36%) and would win every run-off (68-32 against Mélenchon, 58-42 against Philippe).",
   "note_de": "Die Minderheitsregierung Lecornu II (seit 10. Oktober 2025) überlebt dank der Nicht-Zensur der PS und nutzte für den Haushalt 2026 den Artikel 49.3. Am 4. November 2026 lehnte die Nationalversammlung den Einnahmenteil des Haushalts 2027 einstimmig ab (458 Nein, keine Ja-Stimme) und schloss die erste Lesung, ohne die Ausgaben zu prüfen: Laut Regierung hätte der geänderte Text das Defizit auf 5,9 % des BIP getrieben. Der Haushalt geht in der ursprünglichen Regierungsfassung an den Senat (Einnahmen ab 20. November, Abstimmung am 9. Dezember), während das am 23. Oktober mit 115 zu 1 abgelehnte Sozialversicherungsbudget vom 9. bis 18. November im Senat liegt. Lecornu schließt den 49.3 bei der Rückkehr des Textes in die Nationalversammlung nicht aus und setzt auf die Nicht-Zensur des RN (Le Pen zieht einen 'unvollkommenen' Haushalt dem Misstrauensvotum vor), während die PS inzwischen zur Zensur neigt; Alternativen sind Verordnungen nach dem 17. Dezember oder ein Sondergesetz. In den Präsidentschaftsumfragen von Anfang November liegt Le Pen im ersten Wahlgang bei 34-37 % (Ifop 35-37 %, Harris Interactive 34-36 %) und würde jede Stichwahl gewinnen (68-32 gegen Mélenchon, 58-42 gegen Philippe)."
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
   "note": "Presidenziali aprile-maggio 2027 (Le Pen favorita nei sondaggi, eleggibile dopo l'appello del 7/7/2026 ma con ricorso in Cassazione pendente); legislative entro giugno 2029 salvo nuovo scioglimento.",
   "note_en": "Presidential election April-May 2027 (Le Pen leads the polls, eligible after the appeal ruling of 7 July 2026 but with an appeal to the Court of Cassation pending); legislative elections by June 2029 unless parliament is dissolved again.",
   "note_de": "Präsidentschaftswahl April-Mai 2027 (Le Pen in den Umfragen Favoritin, nach dem Berufungsurteil vom 7.7.2026 wählbar, aber mit anhängiger Revision vor dem Kassationshof); Parlamentswahl bis Juni 2029, sofern keine erneute Auflösung erfolgt."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "PolitPro, media sondaggi legislative (11 novembre 2026)",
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
   "fonte_en": "PolitPro, polling average for legislative elections (11 November 2026)",
   "fonte_de": "PolitPro, Umfragedurchschnitt Parlamentswahl (11. November 2026)"
  },
  "destra_principale": {
   "partito": "RN",
   "leader": "Marine Le Pen / Jordan Bardella",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 35,
   "pct_ultime_elezioni": 29.3,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centro",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con il RN al 35% e Le Pen al 32-37% al primo turno delle presidenziali, la destra nazionalista è la favorita per guidare esecutivo ed Eliseo nel 2027; il fronte repubblicano è indebolito e il RN potrebbe governare da solo o con parte di LR.",
   "commento_coalizione_en": "With RN at 35% and Le Pen at 32-37% in the first round of the presidential election, the nationalist right is the favourite to lead both the government and the Élysée in 2027; the republican front is weakened and RN could govern alone or with part of LR.",
   "commento_coalizione_de": "Mit dem RN bei 35% und Le Pen bei 32-37% im ersten Wahlgang der Präsidentschaftswahl ist die nationalistische Rechte Favoritin für die Führung von Regierung und Élysée im Jahr 2027; die republikanische Front ist geschwächt, und der RN könnte allein oder mit einem Teil von LR regieren."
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
   "note": "Grande coalizione nero-rossa molto impopolare (circa 89% di insoddisfatti nel DeutschlandTrend di ottobre 2026) e logorata da liti su sanità, fisco e pensioni. Il 12 ottobre 2026 la ministra del Lavoro e co-presidente SPD Bärbel Bas si è dimessa da entrambe le cariche; la SPD rinnoverà l'intera dirigenza al congresso del 16-17 gennaio 2027 a Brema e Klingbeil non ha ancora deciso se ricandidarsi. Dal 9 novembre la coalizione negozia a oltranza sul bilancio 2027 (555,4 miliardi di spesa, 118,7 miliardi di nuovo debito, circa 204 con i fondi speciali): la Union chiede il taglio dell'imposta sull'elettricità per tutti, la compensazione della progressione fredda (circa 10 miliardi senza copertura) e una riduzione del Bürgergeld, Klingbeil si oppone; il 10 novembre la seduta conclusiva della commissione Bilancio è stata bloccata e il voto finale al Bundestag è previsto il 27 novembre. Merz esclude elezioni anticipate. L'AfD resta stabilmente prima: 28,5% in INSA (10 novembre), 27% in Forsa e Infratest dimap, con la Union al 19,5-20%.",
   "note_en": "A deeply unpopular black-red grand coalition (around 89% dissatisfied in the October 2026 DeutschlandTrend), worn down by rows over health, tax and pensions. On 12 October 2026 Labour Minister and SPD co-leader Bärbel Bas resigned from both posts; the SPD will renew its entire leadership at a congress on 16-17 January 2027 in Bremen and Klingbeil has not yet decided whether to run again. Since 9 November the coalition has been locked in talks on the 2027 budget (EUR 555.4 billion of spending, EUR 118.7 billion of new debt, about 204 billion including the special funds): the Union wants the electricity tax cut for everyone, compensation for fiscal drag (about EUR 10 billion with no funding) and lower Bürgergeld benefits, Klingbeil objects; on 10 November the budget committee's final session was blocked and the Bundestag's final vote is scheduled for 27 November. Merz rules out a snap election. The AfD remains firmly first: 28.5% with INSA (10 November), 27% with Forsa and Infratest dimap, with the Union at 19.5-20%.",
   "note_de": "Sehr unbeliebte schwarz-rote Große Koalition (rund 89 % Unzufriedene im DeutschlandTrend vom Oktober 2026), zermürbt von Streit über Gesundheit, Steuern und Rente. Am 12. Oktober 2026 trat Arbeitsministerin und SPD-Co-Vorsitzende Bärbel Bas von beiden Ämtern zurück; die SPD wählt auf dem Parteitag am 16./17. Januar 2027 in Bremen die gesamte Führung neu, Klingbeil hat noch nicht entschieden, ob er erneut antritt. Seit dem 9. November verhandelt die Koalition ohne Unterbrechung über den Haushalt 2027 (555,4 Milliarden Ausgaben, 118,7 Milliarden neue Schulden, rund 204 mit den Sondervermögen): Die Union fordert die Senkung der Stromsteuer für alle, den Ausgleich der kalten Progression (rund 10 Milliarden ohne Gegenfinanzierung) und ein niedrigeres Bürgergeld, Klingbeil lehnt ab; am 10. November wurde die Bereinigungssitzung des Haushaltsausschusses blockiert, die Schlussabstimmung im Bundestag ist für den 27. November geplant. Merz schließt Neuwahlen aus. Die AfD bleibt stabil vorn: 28,5 % bei INSA (10. November), 27 % bei Forsa und Infratest dimap, die Union bei 19,5-20 %."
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
   "data": "2026-11",
   "fonte": "INSA per Bild (pubblicato 10 novembre 2026)",
   "partiti": [
    {
     "partito": "AfD",
     "pct": 28.5,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "CDU/CSU",
     "pct": 19.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Grüne",
     "pct": 14.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SPD",
     "pct": 14,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Linke",
     "pct": 9.5,
     "famiglia": "sinistra"
    },
    {
     "partito": "FDP",
     "pct": 5,
     "famiglia": "centro"
    },
    {
     "partito": "BSW",
     "pct": 3.5,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "INSA for Bild (published 10 November 2026)",
   "fonte_de": "INSA für Bild (veröffentlicht am 10. November 2026)"
  },
  "destra_principale": {
   "partito": "AfD",
   "leader": "Alice Weidel",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 28.5,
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
   "nota": "Coalizione Merz senza maggioranza nei sondaggi e con l'89% di insoddisfatti: una crisi prima della scadenza del 2029 è lo sbocco più probabile.",
   "nota_en": "The Merz coalition has no majority in the polls and 89% dissatisfied: a crisis before the 2029 end of term is the most likely outcome.",
   "nota_de": "Koalition Merz ohne Mehrheit in den Umfragen und mit 89% Unzufriedenen: Eine Krise vor dem regulären Ende 2029 ist der wahrscheinlichste Ausgang."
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
   "tipo": "minoranza",
   "destra_nazionalista_al_governo": false,
   "note": "Dopo la rottura con Junts (ottobre 2025) e la bocciatura dei decreti sulla casa, Sánchez ha sciolto le Cortes il 5 ottobre 2026 e convocato elezioni anticipate per il 29 novembre 2026; il governo resta in carica fino all'insediamento del successivo. La campagna ufficiale va dal 13 al 27 novembre: il faccia a faccia Sánchez-Feijóo del 16 novembre su Mediaset è accettato da entrambi, ma dall'8 novembre il PSOE lo condiziona a un dibattito a quattro con Vox e Frente Amplio su RTVE il 26 novembre. L'11 novembre sciopero generale su casa e salario minimo; il 12 la Diputación Permanente vota il decreto casa che il PP promette di abrogare. Abascal pone a Feijóo tre condizioni per un patto (priorità nazionale, 'remigrazione', riduzione delle tasse). Nel sondaggio 40dB del 2-4 novembre il PP è al 31,9% (129 seggi), il PSOE risale al 29,9% (119) e Vox è al 18% (61): PP, Vox e UPN avrebbero 190 seggi; NC Report dà il PP al 32,6% e Vox al 19,3%, con PP e Vox a 203-207 seggi. Il CIS pubblicherà la macro-indagine preelettorale (45.000 interviste) a ridosso del voto.",
   "note_en": "After the break with Junts (October 2025) and the defeat of the housing decrees, Sánchez dissolved the Cortes on 5 October 2026 and called a snap election for 29 November 2026; the government stays in office until the next one is sworn in. The official campaign runs from 13 to 27 November: the Sánchez-Feijóo head-to-head on 16 November on Mediaset is accepted by both, but since 8 November the PSOE has made it conditional on a four-way debate with Vox and Frente Amplio on RTVE on 26 November. General strike on 11 November over housing and the minimum wage; on the 12th the Permanent Deputation votes on the housing decree, which the PP promises to repeal. Abascal sets Feijóo three conditions for a pact (national priority, 'remigration', tax cuts). In the 40dB poll of 2-4 November the PP is at 31.9% (129 seats), the PSOE recovers to 29.9% (119) and Vox is at 18% (61): PP, Vox and UPN would have 190 seats; NC Report puts the PP at 32.6% and Vox at 19.3%, with PP and Vox at 203-207 seats. The CIS will publish its pre-election mega-survey (45,000 interviews) shortly before the vote.",
   "note_de": "Nach dem Bruch mit Junts (Oktober 2025) und dem Scheitern der Wohnungsdekrete löste Sánchez am 5. Oktober 2026 die Cortes auf und setzte vorgezogene Wahlen für den 29. November 2026 an; die Regierung bleibt bis zur Vereidigung der nächsten im Amt. Der offizielle Wahlkampf läuft vom 13. bis 27. November: Das Duell Sánchez-Feijóo am 16. November bei Mediaset haben beide angenommen, doch seit dem 8. November knüpft die PSOE es an eine Vierer-Debatte mit Vox und Frente Amplio bei RTVE am 26. November. Am 11. November Generalstreik zu Wohnen und Mindestlohn; am 12. stimmt die Ständige Deputation über das Wohnungsdekret ab, dessen Aufhebung die PP verspricht. Abascal stellt Feijóo drei Bedingungen für einen Pakt (nationale Priorität, 'Remigration', Steuersenkungen). In der 40dB-Umfrage vom 2.-4. November liegt die PP bei 31,9 % (129 Sitze), die PSOE erholt sich auf 29,9 % (119) und Vox liegt bei 18 % (61): PP, Vox und UPN kämen auf 190 Sitze; NC Report sieht die PP bei 32,6 % und Vox bei 19,3 %, PP und Vox zusammen bei 203-207 Sitzen. Das CIS veröffentlicht seine Großumfrage (45.000 Interviews) kurz vor der Wahl."
  },
  "ultime_elezioni": {
   "data": "2023-07",
   "risultati": [
    {
     "partito": "PP",
     "pct": 33.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PSOE",
     "pct": 31.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Vox",
     "pct": 12.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Sumar",
     "pct": 12.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "ERC",
     "pct": 1.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Junts",
     "pct": 1.6,
     "famiglia": "centrodestra"
    }
   ]
  },
  "prossime_elezioni": {
   "data": "2026-11",
   "tipo": "legislative",
   "note": "Elezioni generali anticipate il 29 novembre 2026 (scadenza naturale era agosto 2027).",
   "note_en": "Snap general election on 29 November 2026 (the regular term would have ended in August 2027).",
   "note_de": "Vorgezogene Parlamentswahl am 29. November 2026 (reguläres Ende der Legislaturperiode wäre August 2027 gewesen)."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "40dB per El País e Cadena SER (2-4 novembre 2026)",
   "partiti": [
    {
     "partito": "PP",
     "pct": 31.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PSOE",
     "pct": 29.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Vox",
     "pct": 18,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Frente Amplio",
     "pct": 5,
     "famiglia": "sinistra"
    },
    {
     "partito": "Podemos",
     "pct": 1.2,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "40dB for El País and Cadena SER (2-4 November 2026)",
   "fonte_de": "40dB für El País und Cadena SER (2.-4. November 2026)"
  },
  "destra_principale": {
   "partito": "Vox",
   "leader": "Santiago Abascal",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 18,
   "pct_ultime_elezioni": 12.4,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "PP e Vox sommano 190-207 seggi nei sondaggi di novembre (maggioranza assoluta 176): il 29 novembre è molto probabile un governo Feijóo con Vox come partner o appoggio esterno. Vox, tra il 18% e il 19,3% (40dB 18%, NC Report 19,3%, picco di 19,5% in Sigma Dos a fine ottobre), detta già le condizioni ma resta junior partner; difficile che guidi da solo l'esecutivo entro il 2030.",
   "partner_primo": true,
   "commento_coalizione_en": "PP and Vox add up to 190-207 seats in the November polls (absolute majority 176): on 29 November a Feijóo government with Vox as partner or external support is very likely. Vox, between 18% and 19.3% (40dB 18%, NC Report 19.3%, a 19.5% peak with Sigma Dos in late October), is already setting conditions but remains the junior partner; it is unlikely to lead the executive on its own by 2030.",
   "commento_coalizione_de": "PP und Vox kommen in den November-Umfragen zusammen auf 190-207 Sitze (absolute Mehrheit 176): Am 29. November ist eine Regierung Feijóo mit Vox als Partner oder externer Stütze sehr wahrscheinlich. Vox, zwischen 18 % und 19,3 % (40dB 18 %, NC Report 19,3 %, Spitzenwert 19,5 % bei Sigma Dos Ende Oktober), stellt bereits Bedingungen, bleibt aber Juniorpartner; dass sie bis 2030 allein die Regierung führt, ist unwahrscheinlich."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_next_Spanish_general_election",
   "https://www.democrata.es/elecciones-generales-espana/herramientas/encuestas",
   "https://electomania.es/sanchez-disuelve-las-cortes-y-convoca-elecciones-generales-para-el-29-de-noviembre/",
   "https://en.wikipedia.org/wiki/Opinion_polling_for_the_2026_Spanish_general_election",
   "https://www.electografica.com/2026/11/encuesta-40db-261109.html",
   "https://www.moncloa.com/2026/11/09/encuestas-pp-vox-mayoria-absoluta-29n-3464532"
  ],
  "popolazione": 49.1,
  "ue": true,
  "nome_en": "Spain",
  "nome_de": "Spanien"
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
   "note": "Burnham ha sostituito Starmer il 20 luglio 2026 dopo le sue dimissioni (eletto leader senza avversari); ha rimosso Reeves e dato una svolta sociale. Il 'Burnham bounce' ha riportato il Labour davanti a Reform UK, indebolito anche dallo scandalo della donazione a Farage. Burnham rilancia l'avvicinamento all'UE: vertice della Comunità politica europea a Dublino il 12 novembre e vertice formale Regno Unito-UE il 20 novembre 2026, con allo studio una partnership economica su misura o un'unione doganale, mentre Bruxelles frena sulle aspettative. Il primo bilancio del cancelliere Healey (28 ottobre) non ha scalfito il Labour: nel tracker YouGov dell'8-9 novembre il Labour è al 27%, i Conservatori al 21% e Reform al 20%, il minimo dal riavvio del tracker nel gennaio 2025, con un vantaggio laburista di sei punti, il più ampio da allora; Deltapoll dà invece Reform al 24%.",
   "note_en": "Burnham replaced Starmer on 20 July 2026 after his resignation (elected leader unopposed); he removed Reeves and shifted to the left on social policy. The 'Burnham bounce' put Labour back ahead of Reform UK, which was also weakened by the scandal over a donation to Farage. Burnham is pushing closer ties with the EU: European Political Community summit in Dublin on 12 November and a formal UK-EU summit on 20 November 2026, with a bespoke economic partnership or a customs union under study while Brussels plays down expectations. Chancellor Healey's first Budget (28 October) has not dented Labour: in the YouGov tracker of 8-9 November Labour is at 27%, the Conservatives at 21% and Reform at 20%, its lowest since the tracker restarted in January 2025, with a six-point Labour lead, the widest since then; Deltapoll instead puts Reform at 24%.",
   "note_de": "Burnham löste Starmer am 20. Juli 2026 nach dessen Rücktritt ab (ohne Gegenkandidat zum Parteichef gewählt); er entließ Reeves und schlug einen sozialeren Kurs ein. Der 'Burnham-Bounce' brachte Labour wieder vor Reform UK, das zudem durch den Skandal um eine Spende an Farage geschwächt ist. Burnham treibt die Annäherung an die EU voran: Gipfel der Europäischen Politischen Gemeinschaft in Dublin am 12. November und formeller Gipfel Vereinigtes Königreich-EU am 20. November 2026, geprüft werden eine maßgeschneiderte Wirtschaftspartnerschaft oder eine Zollunion, während Brüssel die Erwartungen dämpft. Das erste Budget von Schatzkanzler Healey (28. Oktober) hat Labour nicht geschadet: Im YouGov-Tracker vom 8./9. November liegt Labour bei 27 %, die Konservativen bei 21 % und Reform bei 20 %, dem tiefsten Wert seit dem Neustart des Trackers im Januar 2025, mit einem Labour-Vorsprung von sechs Punkten, dem größten seither; Deltapoll sieht Reform dagegen bei 24 %."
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
   "fonte": "YouGov per The Times e Sky News (8-9 novembre 2026)",
   "partiti": [
    {
     "partito": "Labour",
     "pct": 27,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Conservative",
     "pct": 21,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Reform UK",
     "pct": 20,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lib Dem",
     "pct": 12,
     "famiglia": "centro"
    },
    {
     "partito": "Green",
     "pct": 10,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SNP",
     "pct": 3,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "YouGov for The Times and Sky News (8-9 November 2026)",
   "fonte_de": "YouGov für The Times und Sky News (8.-9. November 2026)"
  },
  "destra_principale": {
   "partito": "Reform UK",
   "leader": "Nigel Farage",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 20,
   "pct_ultime_elezioni": 14.3,
   "trend": "in_calo"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrosinistra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Assunzione editoriale della piattaforma: Reform UK vince le elezioni del 2029. Nei sondaggi di novembre 2026 Reform è tra il 20% e il 24% (YouGov 8-9 novembre: Labour 27%, Tory 21%, Reform 20%, minimo del tracker; Deltapoll: Reform 24%), dopo aver guidato per oltre un anno sopra il 30%: qui si assume che torni a quei livelli e che il maggioritario trasformi il plateau in una maggioranza di seggi per Farage.",
   "primo": "destra_nazionalista",
   "commento_coalizione_en": "Editorial assumption of the platform: Reform UK wins the 2029 election. In the November 2026 polls Reform is between 20% and 24% (YouGov 8-9 November: Labour 27%, Tories 21%, Reform 20%, the tracker's low; Deltapoll: Reform 24%), after leading for more than a year above 30%: here it is assumed that it returns to those levels and that first-past-the-post turns the plateau into a majority of seats for Farage.",
   "commento_coalizione_de": "Redaktionelle Annahme der Plattform: Reform UK gewinnt die Wahl 2029. In den Umfragen vom November 2026 liegt Reform zwischen 20 % und 24 % (YouGov 8./9. November: Labour 27 %, Tories 21 %, Reform 20 %, Tiefstwert des Trackers; Deltapoll: Reform 24 %), nachdem die Partei über ein Jahr lang mit über 30 % geführt hatte: Hier wird angenommen, dass sie zu diesen Werten zurückkehrt und das Mehrheitswahlrecht das Plateau in eine Sitzmehrheit für Farage verwandelt."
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
   "note": "Primo gabinetto di minoranza dal 1945 (66 seggi su 150), insediato il 23 febbraio 2026 dopo quattro mesi di formazione; cerca maggioranze variabili. Il nodo è il pacchetto fiscale 2027: dopo il fallimento dei colloqui con sette partiti d'opposizione il 31 ottobre, il governo ha aggiunto 95 milioni per la sicurezza e mantenuto la deduzione per le spese sanitarie per ottenere i voti di ChristenUnie e 50Plus; con loro e con i sette deputati del Gruppo Markuszower (ex PVV) la coalizione arriverebbe a 78 seggi alla Camera, dove il voto è previsto il 12 novembre, ma non ha ancora i numeri al Senato, dove mancano almeno dodici voti e SGP, BBB e JA21 chiedono concessioni su azoto, migrazione ed etica medica. La mozione di sfiducia del Gruppo Markuszower è stata respinta (a favore solo PVV e FvD) e l'emendamento PRO-Volt da 1,5 miliardi sui grandi patrimoni è stato bocciato dalla VVD; una mozione approvata chiede, in caso di crisi, di cercare prima una nuova maggioranza invece di andare subito al voto. Nel Peil.nl del 6 novembre la coalizione vale 38 seggi: PRO 31, PVV 21, JA21 18, D66 14, VVD 13, FvD 12.",
   "note_en": "The first minority cabinet since 1945 (66 of 150 seats), sworn in on 23 February 2026 after four months of formation; it seeks shifting majorities. The crux is the 2027 tax package: after talks with seven opposition parties collapsed on 31 October, the government added EUR 95 million for security and kept the deduction for healthcare costs to win the votes of ChristenUnie and 50Plus; with them and the seven MPs of the Markuszower Group (ex-PVV) the coalition would reach 78 seats in the House, where the vote is scheduled for 12 November, but it still lacks the numbers in the Senate, where at least twelve votes are missing and SGP, BBB and JA21 demand concessions on nitrogen, migration and medical ethics. The Markuszower Group's no-confidence motion was rejected (only PVV and FvD in favour) and the PRO-Volt amendment for EUR 1.5 billion from large fortunes was voted down by the VVD; an adopted motion asks that, in a crisis, a new majority be sought first rather than going straight to an election. In the Peil.nl poll of 6 November the coalition is worth 38 seats: PRO 31, PVV 21, JA21 18, D66 14, VVD 13, FvD 12.",
   "note_de": "Erstes Minderheitskabinett seit 1945 (66 von 150 Sitzen), vereidigt am 23. Februar 2026 nach vier Monaten Regierungsbildung; es sucht wechselnde Mehrheiten. Knackpunkt ist das Steuerpaket 2027: Nach dem Scheitern der Gespräche mit sieben Oppositionsparteien am 31. Oktober hat die Regierung 95 Millionen für Sicherheit hinzugefügt und den Abzug für Krankheitskosten beibehalten, um die Stimmen von ChristenUnie und 50Plus zu gewinnen; mit ihnen und den sieben Abgeordneten der Gruppe Markuszower (Ex-PVV) käme die Koalition in der Zweiten Kammer, wo die Abstimmung am 12. November geplant ist, auf 78 Sitze, hat aber noch keine Mehrheit im Senat, wo mindestens zwölf Stimmen fehlen und SGP, BBB und JA21 Zugeständnisse bei Stickstoff, Migration und Medizinethik verlangen. Der Misstrauensantrag der Gruppe Markuszower wurde abgelehnt (nur PVV und FvD dafür), der PRO-Volt-Änderungsantrag über 1,5 Milliarden aus großen Vermögen scheiterte an der VVD; ein angenommener Antrag verlangt, im Krisenfall zuerst eine neue Mehrheit zu suchen statt sofort zu wählen. Im Peil.nl vom 6. November kommt die Koalition auf 38 Sitze: PRO 31, PVV 21, JA21 18, D66 14, VVD 13, FvD 12."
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
   "note": "Coalizione 'Arizona' di maggioranza impegnata in austerità e riforme (pensioni, lavoro) contestate dai sindacati. In autunno 2026 è entrata in crisi sul bilancio: dopo due scioperi nazionali, il ritiro dell'aumento generale dell'IVA e il fallimento del 'kern' nella notte del 1° novembre (obiettivo: 10 miliardi di risparmi entro il 2029), il 2 novembre De Wever ha presentato al re Filippo le dimissioni del governo. Il 6 novembre, dopo aver consultato i partiti della maggioranza, il re le ha respinte ottenendo dai cinque presidenti di partito l'impegno formale a fare concessioni; i negoziati sono ripresi con bilaterali tra De Wever e i vicepremier (9-11 novembre) e un 'kern' plenario atteso nel fine settimana, e De Wever riferirà al re il 16 novembre. Il nodo resta la quota dello sforzo da nuove entrate: il MR tiene al tetto dell'accordo di governo (circa 1,1 miliardi), Vooruit e Les Engagés chiedono 1,5 miliardi dai grandi patrimoni. Il governo ha confermato i 'dodicesimi provvisori' per i primi mesi del 2027, secondo anno di fila; PS e Vlaams Belang chiedono elezioni anticipate, nessun partito di maggioranza le vuole. De Wever resta popolare e N-VA è l'unico partito di governo premiato nei sondaggi, mentre il Vlaams Belang lo supera in diverse rilevazioni fiamminghe.",
   "note_en": "A majority 'Arizona' coalition pursuing austerity and reforms (pensions, labour) contested by the unions. In autumn 2026 it fell into a budget crisis: after two national strikes, the withdrawal of the general VAT rise and the failure of the inner cabinet in the night of 1 November (target: EUR 10 billion of savings by 2029), on 2 November De Wever offered King Philippe the government's resignation. On 6 November, after consulting the majority parties, the King refused it and obtained from the five party leaders a formal commitment to make concessions; talks resumed with bilaterals between De Wever and the deputy prime ministers (9-11 November) and a full inner cabinet expected at the weekend, and De Wever reports back to the King on 16 November. The sticking point remains the share of the effort from new revenue: the MR holds to the coalition agreement's ceiling (about EUR 1.1 billion), Vooruit and Les Engagés want EUR 1.5 billion from large fortunes. The government has confirmed 'provisional twelfths' for the first months of 2027, the second year in a row; the PS and Vlaams Belang call for a snap election, no majority party wants one. De Wever remains popular and the N-VA is the only governing party rewarded in the polls, while Vlaams Belang overtakes it in several Flemish surveys.",
   "note_de": "Mehrheitskoalition 'Arizona' mit Sparkurs und von den Gewerkschaften bekämpften Reformen (Renten, Arbeit). Im Herbst 2026 geriet sie in eine Haushaltskrise: Nach zwei nationalen Streiks, der Rücknahme der allgemeinen Mehrwertsteuererhöhung und dem Scheitern des Kernkabinetts in der Nacht zum 1. November (Ziel: 10 Milliarden Einsparungen bis 2029) bot De Wever König Philippe am 2. November den Rücktritt der Regierung an. Am 6. November lehnte der König ihn nach Konsultation der Mehrheitsparteien ab und erhielt von den fünf Parteivorsitzenden die förmliche Zusage von Zugeständnissen; die Verhandlungen wurden mit bilateralen Gesprächen zwischen De Wever und den Vizepremiers (9.-11. November) wieder aufgenommen, ein Kernkabinett in voller Besetzung wird am Wochenende erwartet, und De Wever berichtet dem König am 16. November. Streitpunkt bleibt der Anteil des Sparpakets aus neuen Einnahmen: Die MR hält an der Obergrenze des Koalitionsvertrags fest (rund 1,1 Milliarden), Vooruit und Les Engagés verlangen 1,5 Milliarden von großen Vermögen. Die Regierung hat 'vorläufige Zwölftel' für die ersten Monate 2027 bestätigt, das zweite Jahr in Folge; PS und Vlaams Belang fordern Neuwahlen, keine Mehrheitspartei will sie. De Wever bleibt beliebt und die N-VA ist die einzige Regierungspartei mit Zugewinnen in den Umfragen, während der Vlaams Belang sie in mehreren flämischen Erhebungen überholt."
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
   "note": "Scadenza fissa quinquennale (giugno 2029, insieme a regionali ed europee). Il 2 novembre 2026 De Wever ha offerto le dimissioni del governo, respinte dal re il 6 novembre: i negoziati sul bilancio sono ripresi e un voto anticipato resta improbabile ma non escluso.",
   "note_en": "Fixed five-year term (June 2029, alongside regional and European elections). On 2 November 2026 De Wever offered the government's resignation, which the King refused on 6 November: budget talks have resumed and a snap election remains unlikely but not ruled out.",
   "note_de": "Feste fünfjährige Wahlperiode (Juni 2029, zusammen mit Regional- und Europawahl). Am 2. November 2026 bot De Wever den Rücktritt der Regierung an, den der König am 6. November ablehnte: Die Haushaltsverhandlungen laufen wieder, eine vorgezogene Wahl bleibt unwahrscheinlich, ist aber nicht ausgeschlossen."
  },
  "sondaggi": {
   "data": "2026-10",
   "fonte": "PolitPro, medie regionali (15 ottobre 2026): cifre per regione, non nazionali",
   "partiti": [
    {
     "partito": "Vlaams Belang (Fiandre)",
     "pct": 27.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "N-VA (Fiandre)",
     "pct": 23,
     "famiglia": "centrodestra"
    },
    {
     "partito": "CD&V (Fiandre)",
     "pct": 13.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Vooruit (Fiandre)",
     "pct": 12.9,
     "famiglia": "centrosinistra"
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
   "fonte_en": "PolitPro, regional averages (15 October 2026): figures by region, not national",
   "fonte_de": "PolitPro, regionale Durchschnitte (15. Oktober 2026): Werte je Region, nicht landesweit"
  },
  "destra_principale": {
   "partito": "Vlaams Belang",
   "leader": "Tom Van Grieken",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 27.8,
   "pct_ultime_elezioni": 13.8,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Il Vlaams Belang è primo partito nelle Fiandre (26-28%) ma resta escluso dal cordone sanitario: con i numeri attuali un nuovo esecutivo verrebbe ancora formato da N-VA e MR. Solo se N-VA rompesse il cordone dopo il 2029 (ipotesi che De Wever esclude) la destra nazionalista potrebbe entrare al governo federale o fiammingo.",
   "commento_coalizione_en": "Vlaams Belang is the largest party in Flanders (26-28%) but remains excluded by the cordon sanitaire: on current numbers a new government would still be formed by N-VA and MR. Only if N-VA broke the cordon after 2029 (a possibility De Wever rules out) could the nationalist right enter the federal or Flemish government.",
   "commento_coalizione_de": "Der Vlaams Belang ist in Flandern stärkste Partei (26-28%), bleibt aber durch die Brandmauer ausgeschlossen: Mit den aktuellen Zahlen würde eine neue Regierung weiterhin von N-VA und MR gebildet. Nur wenn die N-VA nach 2029 die Brandmauer aufgäbe (was De Wever ausschließt), könnte die nationalistische Rechte in die föderale oder die flämische Regierung einziehen."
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
   "note": "Coalizione tripartita nero-rosso-rosa in forte difficoltà: FPÖ al 39% e coalizione al 41% nei sondaggi. Dopo il ritiro annunciato da Babler, l'8 ottobre 2026 la SPÖ ha nominato Holzleitner e Kucher co-presidenti ad interim; Marterbauer dovrebbe diventare vicecancelliere a inizio 2027 e il congresso straordinario è previsto in primavera. Il 15 ottobre il Nationalrat ha respinto la mozione di sfiducia della FPÖ; Stocker esclude elezioni anticipate. Il 1° novembre, dopo un'intervista in cui ha definito la FPÖ 'vicina all'autocrazia' ed escluso imposte su patrimoni e successioni, la FPÖ ne ha chiesto le dimissioni immediate e il voto anticipato; dal 2 novembre Stocker è in visita in Cina, la prima di un cancelliere dal 1996. Nella Lazarsfeld del 23 ottobre-2 novembre la FPÖ sale al 39% (+2) e la SPÖ scende al 14%, minimo storico; nella domanda sul cancelliere Kickl è al 33% contro il 15% di Stocker.",
   "note_en": "A three-party black-red-pink coalition in deep trouble: FPÖ at 39% and the coalition at 41% in the polls. After Babler's announced withdrawal, on 8 October 2026 the SPÖ appointed Holzleitner and Kucher as interim co-leaders; Marterbauer should become vice-chancellor in early 2027 and an extraordinary congress is planned for spring. On 15 October the Nationalrat rejected the FPÖ's no-confidence motion; Stocker rules out a snap election. On 1 November, after an interview in which he called the FPÖ 'close to autocracy' and ruled out wealth and inheritance taxes, the FPÖ demanded his immediate resignation and a snap election; since 2 November Stocker has been visiting China, the first chancellor to do so since 1996. In the Lazarsfeld poll of 23 October-2 November the FPÖ rises to 39% (+2) and the SPÖ falls to 14%, an all-time low; on the chancellor question Kickl is at 33% against 15% for Stocker.",
   "note_de": "Schwarz-rot-pinke Dreierkoalition in großen Schwierigkeiten: FPÖ bei 39 % und Koalition bei 41 % in den Umfragen. Nach dem angekündigten Rückzug Bablers ernannte die SPÖ am 8. Oktober 2026 Holzleitner und Kucher zu interimistischen Co-Vorsitzenden; Marterbauer soll Anfang 2027 Vizekanzler werden, ein Sonderparteitag ist für das Frühjahr geplant. Am 15. Oktober lehnte der Nationalrat den Misstrauensantrag der FPÖ ab; Stocker schließt Neuwahlen aus. Am 1. November forderte die FPÖ nach einem Interview, in dem er die FPÖ als 'nahe an der Autokratie' bezeichnete und Vermögens- und Erbschaftssteuern ausschloss, seinen sofortigen Rücktritt und Neuwahlen; seit dem 2. November ist Stocker in China, der erste Kanzlerbesuch seit 1996. In der Lazarsfeld-Umfrage vom 23. Oktober bis 2. November steigt die FPÖ auf 39 % (+2) und die SPÖ fällt auf 14 %, ein historisches Tief; in der Kanzlerfrage liegt Kickl bei 33 % gegenüber 15 % für Stocker."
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
   "data": "2026-11",
   "fonte": "Lazarsfeld per oe24 (23 ottobre - 2 novembre 2026)",
   "partiti": [
    {
     "partito": "FPÖ",
     "pct": 39,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "ÖVP",
     "pct": 21,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPÖ",
     "pct": 14,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Grüne",
     "pct": 12,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NEOS",
     "pct": 6,
     "famiglia": "centro"
    },
    {
     "partito": "KPÖ",
     "pct": 4,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Lazarsfeld for oe24 (23 October - 2 November 2026)",
   "fonte_de": "Lazarsfeld für oe24 (23. Oktober - 2. November 2026)"
  },
  "destra_principale": {
   "partito": "FPÖ",
   "leader": "Herbert Kickl",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 39,
   "pct_ultime_elezioni": 28.8,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con la FPÖ vicina al 40% e la coalizione sotto il 50%, alle prossime elezioni Kickl sarebbe quasi certamente incaricato e potrebbe governare con la ÖVP come junior partner o persino sfiorare la maggioranza assoluta in seggi. È il caso più maturo in Europa per un governo guidato dalla destra nazionalista.",
   "commento_coalizione_en": "With the FPÖ close to 40% and the coalition below 50%, at the next election Kickl would almost certainly be asked to form a government and could govern with the ÖVP as junior partner or even come close to an absolute majority of seats. It is the most advanced case in Europe for a government led by the nationalist right.",
   "commento_coalizione_de": "Mit der FPÖ nahe 40% und der Koalition unter 50% würde Kickl bei der nächsten Wahl fast sicher den Regierungsauftrag erhalten und könnte mit der ÖVP als Juniorpartner regieren oder sogar nahe an eine absolute Mandatsmehrheit herankommen. Es ist der reifste Fall in Europa für eine von der nationalistischen Rechten geführte Regierung."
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
   "note": "Coalizione pro-UE di Tusk a un anno dal voto del 2027, con il presidente Karol Nawrocki (area PiS) che usa il veto (il 15 ottobre 2026 ha bloccato altre tre leggi). Polska 2050 è crollata nei sondaggi (circa 1%) e la sua leader ha lasciato governo e partito il 22 ottobre; la destra è frammentata tra PiS, Konfederacja, Korona (KKP) e Rozwój Plus di Morawiecki. Lo scontro sul Tribunale costituzionale si è aggravato: il 10 novembre la Corte suprema ha annullato le ordinanze del 30 ottobre che sospendevano il presidente del Tribunale Święczkowski e il suo vice, ma la sera stessa è stata pubblicata la delibera dell'assemblea dei giudici che cambia il regolamento del Tribunale riducendo il presidente a 'primus inter pares'; Tusk parla di 'nuova era', la cancelleria di Nawrocki e il PiS di 'colpo di Stato' e presentano denunce in procura. Il procuratore generale Żurek ha chiesto la revoca dell'immunità di Święczkowski, che l'assemblea esaminerà il 17 novembre; Nawrocki ha convocato il Consiglio di sicurezza nazionale e Tusk gli ha offerto un incontro a due. Nei sondaggi il PiS cede a Konfederacja: CBOS (2-4 novembre) KO 28,1%, PiS 15,8% (-2,4), Konfederacja 15,4% (+2,6); Opinia24 KO 31,8%, PiS 20,1%.",
   "note_en": "Tusk's pro-EU coalition a year before the 2027 election, with President Karol Nawrocki (PiS camp) using his veto (on 15 October 2026 he blocked three more laws). Polska 2050 has collapsed in the polls (about 1%) and its leader left the government and the party on 22 October; the right is fragmented between PiS, Konfederacja, Korona (KKP) and Morawiecki's Rozwój Plus. The clash over the Constitutional Tribunal has escalated: on 10 November the Supreme Court annulled the 30 October orders suspending Tribunal president Święczkowski and his deputy, but the same evening the judges' assembly published a resolution changing the Tribunal's rules and reducing the president to 'first among equals'; Tusk speaks of a 'new era', Nawrocki's chancellery and PiS of a 'coup' and have filed complaints with prosecutors. Prosecutor general Żurek has asked to lift Święczkowski's immunity, which the assembly will examine on 17 November; Nawrocki convened the National Security Council and Tusk offered him a one-to-one meeting. In the polls PiS is losing ground to Konfederacja: CBOS (2-4 November) KO 28.1%, PiS 15.8% (-2.4), Konfederacja 15.4% (+2.6); Opinia24 KO 31.8%, PiS 20.1%.",
   "note_de": "Tusks proeuropäische Koalition ein Jahr vor der Wahl 2027, mit Präsident Karol Nawrocki (PiS-Lager), der sein Veto einsetzt (am 15. Oktober 2026 blockierte er drei weitere Gesetze). Polska 2050 ist in den Umfragen eingebrochen (rund 1 %), die Vorsitzende verließ am 22. Oktober Regierung und Partei; die Rechte ist zersplittert zwischen PiS, Konfederacja, Korona (KKP) und Morawieckis Rozwój Plus. Der Streit um das Verfassungsgericht hat sich verschärft: Am 10. November hob das Oberste Gericht die Anordnungen vom 30. Oktober auf, die Gerichtspräsident Święczkowski und seinen Stellvertreter suspendierten, doch am selben Abend wurde der Beschluss der Richterversammlung veröffentlicht, der die Geschäftsordnung ändert und den Präsidenten zum 'Ersten unter Gleichen' macht; Tusk spricht von einer 'neuen Ära', Nawrockis Kanzlei und die PiS von einem 'Staatsstreich' und haben Anzeige erstattet. Generalstaatsanwalt Żurek hat die Aufhebung der Immunität Święczkowskis beantragt, worüber die Versammlung am 17. November berät; Nawrocki berief den Nationalen Sicherheitsrat ein, Tusk bot ihm ein Vieraugengespräch an. In den Umfragen verliert die PiS an die Konfederacja: CBOS (2.-4. November) KO 28,1 %, PiS 15,8 % (-2,4), Konfederacja 15,4 % (+2,6); Opinia24 KO 31,8 %, PiS 20,1 %."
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
   "data": "2026-11",
   "fonte": "PolitPro, media ponderata (11 nov 2026)",
   "partiti": [
    {
     "partito": "KO",
     "pct": 32.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PiS",
     "pct": 21.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Konfederacja",
     "pct": 13.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKP",
     "pct": 9.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lewica",
     "pct": 7.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Rozwój Plus",
     "pct": 4.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Razem",
     "pct": 4.3,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "PolitPro, weighted average (11 Nov 2026)",
   "fonte_de": "PolitPro, gewichteter Durchschnitt (11. Nov. 2026)"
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
   "note": "Alle elezioni del 12 aprile 2026 Tisza ha ottenuto 141 seggi su 199 (maggioranza dei due terzi), ponendo fine a 16 anni di governo Orbán; Magyar è premier dal 9 maggio 2026. Orbán è stato rieletto presidente di Fidesz a giugno 2026 e resta leader dell'opposizione. Il 12 ottobre Magyar ha annunciato che la nuova costituzione sarà sottoposta a referendum (processo di almeno un anno). Il 4 novembre il governo ha aperto online l'archivio di oltre 50.000 informatori dell'era comunista (Orbán nega di esserlo stato) e il 9-11 novembre la polizia ha perquisito immobili legati ad Áron Orbán, fratello dell'ex premier, in un'inchiesta per traffico di influenze con quattro fermi. Il 10 novembre a Berlino Magyar ha detto a Merz di essere contrario a legare il bilancio UE al finanziamento dell'Ucraina; Budapest non partecipa al nuovo prestito e blocca ancora gli ultimi due cluster di adesione di Kiev. Nel Medián del 29 ottobre-4 novembre Tisza è al 68% tra i votanti certi contro il 20% di Fidesz (-7) e l'11% di Mi Hazánk; Republikon dà 66% contro 25%; il 61% approva il lavoro di Magyar (INSA).",
   "note_en": "In the election of 12 April 2026 Tisza won 141 of 199 seats (a two-thirds majority), ending 16 years of Orbán government; Magyar has been prime minister since 9 May 2026. Orbán was re-elected Fidesz president in June 2026 and remains leader of the opposition. On 12 October Magyar announced that the new constitution will be put to a referendum (a process of at least a year). On 4 November the government opened online the files of more than 50,000 communist-era informants (Orbán denies having been one) and on 9-11 November police searched properties linked to Áron Orbán, the former prime minister's brother, in an influence-peddling investigation with four arrests. On 10 November in Berlin Magyar told Merz he opposes linking the EU budget to Ukraine funding; Budapest is not taking part in the new loan and still blocks Kyiv's last two accession clusters. In the Medián poll of 29 October-4 November Tisza is at 68% among certain voters against 20% for Fidesz (-7) and 11% for Mi Hazánk; Republikon has 66% against 25%; 61% approve of Magyar's work (INSA).",
   "note_de": "Bei der Wahl am 12. April 2026 gewann Tisza 141 von 199 Sitzen (Zweidrittelmehrheit) und beendete 16 Jahre Regierung Orbán; Magyar ist seit dem 9. Mai 2026 Ministerpräsident. Orbán wurde im Juni 2026 erneut zum Fidesz-Vorsitzenden gewählt und bleibt Oppositionsführer. Am 12. Oktober kündigte Magyar an, die neue Verfassung werde einem Referendum unterworfen (Prozess von mindestens einem Jahr). Am 4. November stellte die Regierung das Archiv von über 50.000 Informanten der kommunistischen Ära online (Orbán bestreitet, einer gewesen zu sein), und am 9.-11. November durchsuchte die Polizei Immobilien mit Verbindung zu Áron Orbán, dem Bruder des Ex-Premiers, in einem Verfahren wegen Einflussnahme mit vier Festnahmen. Am 10. November sagte Magyar in Berlin zu Merz, er lehne eine Verknüpfung des EU-Haushalts mit der Ukraine-Finanzierung ab; Budapest beteiligt sich nicht am neuen Kredit und blockiert weiterhin die letzten beiden Beitrittscluster Kiews. Im Medián vom 29. Oktober bis 4. November liegt Tisza unter den sicheren Wählern bei 68 % gegenüber 20 % für Fidesz (-7) und 11 % für Mi Hazánk; Republikon misst 66 % zu 25 %; 61 % bewerten Magyars Arbeit positiv (INSA)."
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
   "fonte": "Medián per hvg360 (29 ottobre - 4 novembre 2026), votanti certi",
   "partiti": [
    {
     "partito": "Tisza",
     "pct": 68,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fidesz-KDNP",
     "pct": 20,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Mi Hazánk",
     "pct": 11,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Medián for hvg360 (29 October - 4 November 2026), certain voters",
   "fonte_de": "Medián für hvg360 (29. Oktober - 4. November 2026), sichere Wähler"
  },
  "destra_principale": {
   "partito": "Fidesz-KDNP",
   "leader": "Viktor Orbán",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 20,
   "pct_ultime_elezioni": 38.6,
   "trend": "in_calo"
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
   "note": "Terzo governo Babiš (ANO 9 ministri, Motoristé 4, SPD 3), nominato il 9 dicembre 2025; Tomio Okamura (SPD) è presidente della Camera. ANO è classificato qui come destra nazionalista perché membro di Patrioti per l'Europa e alleato di SPD, pur restando un partito populista a vocazione tecnocratica. Il governo ha superato una mozione di sfiducia il 1° ottobre 2026, ma alle amministrative e senatoriali di ottobre ha perso Praga, Brno e tutti i ballottaggi per il Senato. La legge che abolisce il canone di Česká televize e Český rozhlas, passata in prima lettura il 24 ottobre, ha provocato lo sciopero delle due emittenti il 3 novembre e proteste studentesche il 9-10 novembre; la coalizione proporrà in seconda lettura un canone 'volontario'. Il bilancio 2027 (deficit di 386 miliardi di corone) ha superato la prima lettura con 93 voti. Babiš salterà le celebrazioni del 17 novembre per una visita in Israele. Nei sondaggi di ottobre-novembre ANO è al 29-32% e STAN sale al 18-23% (Kantar per ČT 23,5%); i Motoristé sono sotto la soglia del 5% in Kantar e Median.",
   "note_en": "Third Babiš government (ANO 9 ministers, Motoristé 4, SPD 3), appointed on 9 December 2025; Tomio Okamura (SPD) is Speaker of the Chamber. ANO is classified here as nationalist right because it belongs to Patriots for Europe and is allied with the SPD, while remaining a populist party with a technocratic bent. The government survived a no-confidence motion on 1 October 2026, but in October's local and Senate elections it lost Prague, Brno and every Senate run-off. The law abolishing the licence fee of Česká televize and Český rozhlas, passed at first reading on 24 October, triggered a strike by both broadcasters on 3 November and student protests on 9-10 November; at second reading the coalition will propose a 'voluntary' fee. The 2027 budget (deficit of CZK 386 billion) passed its first reading with 93 votes. Babiš will skip the 17 November commemorations for a visit to Israel. In the October-November polls ANO is at 29-32% and STAN rises to 18-23% (Kantar for ČT 23.5%); the Motoristé are below the 5% threshold with Kantar and Median.",
   "note_de": "Dritte Regierung Babiš (ANO 9 Minister, Motoristé 4, SPD 3), ernannt am 9. Dezember 2025; Tomio Okamura (SPD) ist Parlamentspräsident. ANO wird hier als nationalistische Rechte eingestuft, weil sie Mitglied der Patrioten für Europa und mit der SPD verbündet ist, obwohl sie eine populistische Partei mit technokratischer Ausrichtung bleibt. Die Regierung überstand am 1. Oktober 2026 einen Misstrauensantrag, verlor aber bei den Kommunal- und Senatswahlen im Oktober Prag, Brünn und alle Senats-Stichwahlen. Das Gesetz zur Abschaffung der Rundfunkgebühr von Česká televize und Český rozhlas, in erster Lesung am 24. Oktober angenommen, löste am 3. November einen Streik der beiden Sender und am 9./10. November Studentenproteste aus; in zweiter Lesung will die Koalition eine 'freiwillige' Gebühr vorschlagen. Der Haushalt 2027 (Defizit 386 Milliarden Kronen) passierte die erste Lesung mit 93 Stimmen. Babiš lässt die Feiern zum 17. November für einen Israel-Besuch ausfallen. In den Umfragen von Oktober-November liegt ANO bei 29-32 %, STAN steigt auf 18-23 % (Kantar für ČT 23,5 %); die Motoristé liegen bei Kantar und Median unter der 5-%-Hürde."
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
   "data": "2026-11",
   "fonte": "PolitPro, media ponderata (11 nov 2026)",
   "partiti": [
    {
     "partito": "ANO",
     "pct": 29.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "STAN",
     "pct": 19.2,
     "famiglia": "centro"
    },
    {
     "partito": "ODS",
     "pct": 11.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Piráti",
     "pct": 7,
     "famiglia": "centro"
    },
    {
     "partito": "SPD",
     "pct": 6.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Motoristé",
     "pct": 5.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KDU-ČSL",
     "pct": 3.8,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "PolitPro, weighted average (11 Nov 2026)",
   "fonte_de": "PolitPro, gewichteter Durchschnitt (11. Nov. 2026)"
  },
  "destra_principale": {
   "partito": "ANO",
   "leader": "Andrej Babiš",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 29.6,
   "pct_ultime_elezioni": 34.5,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "ANO resta primo ma è sceso al 29-30% (minimo da febbraio) e l'attuale maggioranza ANO-SPD-Motoristé sarebbe a rischio: i Motoristé oscillano attorno alla soglia del 5% e l'opposizione (STAN, ODS, Piráti) cresce, come confermano comunali e senatoriali di ottobre 2026. La destra radicale (SPD) governa già oggi come partner minore e potrebbe restarlo, ma dipende dalla tenuta di ANO.",
   "commento_coalizione_en": "ANO is still first but has slipped to 29-30% (its lowest since February) and the current ANO-SPD-Motoristé majority would be at risk: the Motoristé hover around the 5% threshold and the opposition (STAN, ODS, Pirates) is growing, as the October 2026 local and Senate elections confirm. The radical right (SPD) already governs as junior partner and could remain so, but it depends on ANO holding up.",
   "commento_coalizione_de": "ANO bleibt vorn, ist aber auf 29-30% gefallen (Tiefstand seit Februar), und die aktuelle Mehrheit ANO-SPD-Motoristé wäre gefährdet: Die Motoristé pendeln um die 5%-Hürde, und die Opposition (STAN, ODS, Piraten) wächst, wie Kommunal- und Senatswahlen im Oktober 2026 bestätigen. Die radikale Rechte (SPD) regiert schon heute als Juniorpartner und könnte es bleiben, doch das hängt vom Halt von ANO ab."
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
   "note": "Smer è nominalmente socialdemocratico ma ha compiuto una svolta nazional-populista e filo-russa. Dopo la rimozione del vicepremier Taraba (29 settembre 2026) e l'uscita del deputato Malatinec (3 novembre) la coalizione Smer-Hlas-SNS è scesa a 75 seggi su 150, uno sotto la maggioranza. Il 10 novembre, al primo voto in aula, la novella sui 'pentiti' voluta da Smer si è fermata a 75 sì e 75 no (ne servivano 76) perché i tre deputati di Taraba hanno votato con l'opposizione; la ripetizione del voto è stata fissata per l'11 novembre e Hlas ha chiesto a Fico di trattare personalmente con il gruppo Taraba, che nega di volere un ministero. Fico non minaccia più le elezioni anticipate, che il presidente Pellegrini dice possibili 'solo se lo decide Fico', e ammette che alcune leggi non passeranno; la SNS (al 3%) non voterà mai l'abbreviazione della legislatura, mentre PS insiste per il voto. Alle regionali del 24 ottobre tutti gli otto governatori uscenti sono stati rieletti e la coalizione non ha la maggioranza in nessun consiglio regionale. Nei sondaggi di novembre Republika sale al 12,8% (ixactly) e al 13% (NMS, 5-8 novembre), con PS e Smer appaiati intorno al 17%.",
   "note_en": "Smer is nominally social democratic but has taken a national-populist, pro-Russian turn. After the removal of deputy prime minister Taraba (29 September 2026) and the departure of MP Malatinec (3 November) the Smer-Hlas-SNS coalition has fallen to 75 of 150 seats, one short of a majority. On 10 November, in the first floor vote since, the Smer-backed amendment on 'cooperating witnesses' stalled at 75 yes and 75 no (76 were needed) because Taraba's three MPs voted with the opposition; the repeat vote was set for 11 November and Hlas asked Fico to negotiate personally with the Taraba group, which denies wanting a ministry. Fico no longer threatens a snap election, which President Pellegrini says is possible 'only if Fico decides so', and admits that some laws will not pass; the SNS (at 3%) will never vote to shorten the term, while PS insists on an election. In the regional elections of 24 October all eight incumbent governors were re-elected and the coalition holds no majority in any regional council. In November polls Republika rises to 12.8% (ixactly) and 13% (NMS, 5-8 November), with PS and Smer level at around 17%.",
   "note_de": "Smer ist nominell sozialdemokratisch, hat aber einen national-populistischen, prorussischen Kurs eingeschlagen. Nach der Abberufung von Vizepremier Taraba (29. September 2026) und dem Abgang des Abgeordneten Malatinec (3. November) ist die Koalition Smer-Hlas-SNS auf 75 von 150 Sitzen gesunken, einen unter der Mehrheit. Am 10. November blieb bei der ersten Abstimmung im Plenum die von Smer gewollte Novelle zu den 'Kronzeugen' bei 75 Ja und 75 Nein stecken (76 waren nötig), weil die drei Abgeordneten Tarabas mit der Opposition stimmten; die Wiederholung wurde für den 11. November angesetzt, und Hlas forderte Fico auf, persönlich mit der Gruppe Taraba zu verhandeln, die bestreitet, ein Ministerium zu wollen. Fico droht nicht mehr mit Neuwahlen, die Präsident Pellegrini 'nur, wenn Fico es entscheidet' für möglich hält, und räumt ein, dass manche Gesetze nicht durchkommen werden; die SNS (bei 3 %) wird einer Verkürzung der Legislaturperiode nie zustimmen, während PS auf Wahlen drängt. Bei den Regionalwahlen am 24. Oktober wurden alle acht amtierenden Gouverneure wiedergewählt, und die Koalition hat in keinem Regionalrat eine Mehrheit. In den November-Umfragen steigt Republika auf 12,8 % (ixactly) und 13 % (NMS, 5.-8. November), PS und Smer liegen gleichauf bei rund 17 %."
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
   "note": "Scadenza naturale; possibili anticipate a gennaio 2027 secondo Fico (richiede maggioranza qualificata).",
   "note_en": "End of the regular term; a possible snap election in January 2027 according to Fico (requires a qualified majority).",
   "note_de": "Reguläres Ende der Legislaturperiode; laut Fico mögliche Neuwahl im Januar 2027 (erfordert qualifizierte Mehrheit)."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "ixactly per TV Markíza (ottobre 2026, pubblicato 9 novembre)",
   "partiti": [
    {
     "partito": "Smer-SD",
     "pct": 17.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "PS",
     "pct": 17.1,
     "famiglia": "centro"
    },
    {
     "partito": "Republika",
     "pct": 12.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Slovensko",
     "pct": 10.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Hlas-SD",
     "pct": 9.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SaS",
     "pct": 8.5,
     "famiglia": "centro"
    },
    {
     "partito": "Demokrati",
     "pct": 5.7,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "ixactly for TV Markíza (October 2026, published 9 November)",
   "fonte_de": "ixactly für TV Markíza (Oktober 2026, veröffentlicht am 9. November)"
  },
  "destra_principale": {
   "partito": "Republika",
   "leader": "Milan Uhrík",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 12.8,
   "pct_ultime_elezioni": 4.7,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "sinistra",
   "status_quo": "sinistra",
   "partner_trend": true,
   "coalizione": "centro",
   "commento_coalizione": "Le opposizioni (PS, SaS, KDH, Slovensko, Demokrati) sommano circa il 47% contro il 40% di Smer-Hlas-Republika, con SNS sotto soglia: con i numeri attuali guiderebbe PS. Se la crescita di Republika (12-13% a novembre) continua, lo scenario alternativo è un governo Smer-Republika a guida Fico, nazional-populista pur se nominalmente di sinistra.",
   "commento_coalizione_en": "The opposition parties (PS, SaS, KDH, Slovensko, Demokrati) add up to about 47% against 40% for Smer-Hlas-Republika, with the SNS below the threshold: on current numbers PS would lead. If Republika's growth (12-13% in November) continues, the alternative scenario is a Fico-led Smer-Republika government, national-populist though nominally left-wing.",
   "commento_coalizione_de": "Die Oppositionsparteien (PS, SaS, KDH, Slovensko, Demokrati) kommen zusammen auf rund 47 % gegenüber 40 % für Smer-Hlas-Republika, die SNS liegt unter der Hürde: Nach den aktuellen Zahlen würde PS führen. Setzt sich das Wachstum von Republika (12-13 % im November) fort, ist das Alternativszenario eine Regierung Smer-Republika unter Fico, national-populistisch, wenn auch nominell links."
  },
  "fonti": [
   "https://politpro.eu/en/slovakia",
   "https://spectator.sme.sk/politics-and-society/c/fico-january-early-election-coalition-crisis",
   "https://newsnow.tasr.sk/official-results-all-eight-regions-re-elect-incumbent-governors/",
   "https://www.pravda.sk/spravy/domace/clanok/2071471-koalicia-stratila-vacsinu-parlament-odklada-rokovanie-taraba-ziskal-huliakovho-poslanca-ficovi-chyba-jeden-hlas",
   "https://www.noviny.sk/slovensko/1284780-parlament-zatial-neschvalil-novelu-o-kajucnikoch-koalicii-chybal-jediny-hlas",
   "https://www.pravda.sk/spravy/domace/clanok/2075511-prieskum-smer-o-kusok-pred-ps-kdh-posledne-nad-hranicou-sme-rodina-s-kollarom-a-sulikom-tesne-pod-nou"
  ],
  "anticipate": {
   "data": "2027-01",
   "nota": "Fico aveva evocato elezioni anticipate a gennaio 2027 dopo la rottura con la SNS; dal 6 novembre 2026 non le minaccia più, ma la coalizione a 75 seggi dipende dal gruppo Taraba e le opposizioni chiedono il voto.",
   "nota_en": "Fico had floated a snap election in January 2027 after the break with the SNS; since 6 November 2026 he no longer threatens one, but the 75-seat coalition depends on the Taraba group and the opposition is calling for a vote.",
   "nota_de": "Fico hatte nach dem Bruch mit der SNS eine Neuwahl im Januar 2027 ins Spiel gebracht; seit dem 6. November 2026 droht er nicht mehr damit, doch die Koalition mit 75 Sitzen hängt von der Gruppe Taraba ab, und die Opposition fordert Wahlen."
  },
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
   "note": "Il PSD è uscito dalla grande coalizione il 23 aprile 2026 e il 5 maggio il governo Bolojan è caduto con una mozione PSD-AUR. Dopo cinque mesi di stallo, il 20 ottobre 2026 il Parlamento ha votato la fiducia al governo del diplomatico indipendente Luca Niculescu con 280 sì e 58 no: un esecutivo di minoranza con ministri del PSD e indipendenti, sostenuto dall'esterno per almeno sei mesi da PNL e UDMR, mentre USR e AUR sono all'opposizione. L'11 novembre il Senato ha respinto la mozione semplice dell'AUR contro il ministro delle Finanze Nazare (21 sì, 46 no, 13 astenuti), non votata da PSD e PNL; il deficit dopo dieci mesi è a 59 miliardi di lei, una seconda rettifica del bilancio 2026 è attesa entro il 30 novembre (obiettivo di deficit confermato al 6,2% del PIL) e il bilancio 2027, senza nuove tasse, entro fine anno. Secondo INSCOP (novembre) l'AUR scende per la prima volta al 34-35% dal 38-40%, il PSD risale al 22-24% e un'alleanza PNL-USR attorno a Bolojan varrebbe il 32%.",
   "note_en": "The PSD left the grand coalition on 23 April 2026 and on 5 May the Bolojan government fell to a PSD-AUR motion. After five months of deadlock, on 20 October 2026 Parliament gave its confidence to the government of independent diplomat Luca Niculescu with 280 yes and 58 no: a minority executive with PSD ministers and independents, backed from outside for at least six months by the PNL and UDMR, while USR and AUR are in opposition. On 11 November the Senate rejected AUR's simple motion against Finance Minister Nazare (21 yes, 46 no, 13 abstentions), which the PSD and PNL did not support; the deficit after ten months stands at 59 billion lei, a second revision of the 2026 budget is expected by 30 November (deficit target confirmed at 6.2% of GDP) and the 2027 budget, with no new taxes, by the end of the year. According to INSCOP (November) AUR falls for the first time to 34-35% from 38-40%, the PSD recovers to 22-24% and a PNL-USR alliance around Bolojan would be worth 32%.",
   "note_de": "Die PSD verließ die Große Koalition am 23. April 2026, am 5. Mai stürzte die Regierung Bolojan durch einen Antrag von PSD und AUR. Nach fünf Monaten Stillstand sprach das Parlament am 20. Oktober 2026 der Regierung des parteilosen Diplomaten Luca Niculescu mit 280 Ja und 58 Nein das Vertrauen aus: eine Minderheitsregierung mit PSD-Ministern und Parteilosen, für mindestens sechs Monate von PNL und UDMR von außen gestützt, während USR und AUR in der Opposition sind. Am 11. November lehnte der Senat den einfachen Misstrauensantrag der AUR gegen Finanzminister Nazare ab (21 Ja, 46 Nein, 13 Enthaltungen), PSD und PNL stimmten nicht dafür; das Defizit nach zehn Monaten liegt bei 59 Milliarden Lei, eine zweite Korrektur des Haushalts 2026 wird bis zum 30. November erwartet (Defizitziel bei 6,2 % des BIP bestätigt) und der Haushalt 2027 ohne neue Steuern bis Jahresende. Laut INSCOP (November) fällt die AUR erstmals von 38-40 % auf 34-35 %, die PSD erholt sich auf 22-24 %, und ein Bündnis PNL-USR um Bolojan käme auf 32 %."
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
   "fonte": "Avangarde (21-26 ottobre 2026, pubblicato 1° novembre)",
   "partiti": [
    {
     "partito": "AUR",
     "pct": 35,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PSD",
     "pct": 26,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PNL",
     "pct": 15,
     "famiglia": "centrodestra"
    },
    {
     "partito": "USR",
     "pct": 10,
     "famiglia": "centro"
    },
    {
     "partito": "UDMR",
     "pct": 5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SENS",
     "pct": 4,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Avangarde (21-26 October 2026, published 1 November)",
   "fonte_de": "Avangarde (21.-26. Oktober 2026, veröffentlicht am 1. November)"
  },
  "destra_principale": {
   "partito": "AUR",
   "leader": "George Simion",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 35,
   "pct_ultime_elezioni": 18,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "AUR è stabilmente primo attorno al 36-40% (il doppio del 2024) e con i partiti sovranisti minori sfiorerebbe la maggioranza assoluta; i partiti tradizionali resistono grazie al cordone sanitario del presidente Dan ma la lunga crisi, chiusa solo il 20 ottobre 2026 con un governo di minoranza PSD-tecnici, li logora. La destra radicale potrebbe realisticamente governare dopo il 2028, da sola o con il PSD.",
   "commento_coalizione_en": "AUR is consistently first at around 36-40% (double its 2024 result) and, together with the smaller sovereignist parties, would come close to an absolute majority; the mainstream parties hold on thanks to President Dan's cordon sanitaire but the long crisis, closed only on 20 October 2026 with a minority PSD-technocrat government, is wearing them down. The radical right could realistically govern after 2028, alone or with the PSD.",
   "commento_coalizione_de": "Die AUR liegt stabil mit rund 36-40% vorn (doppelt so viel wie 2024) und würde mit den kleineren souveränistischen Parteien knapp an die absolute Mehrheit herankommen; die traditionellen Parteien halten dank der Brandmauer von Präsident Dan stand, doch die Regierungskrise zermürbt sie. Die radikale Rechte könnte nach 2028 realistisch regieren, allein oder mit der PSD."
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
   "note": "L'ex presidente Radev ha vinto le anticipate del 19 aprile 2026 (settime dal 2021) con il 44,6% e 131 seggi su 240: primo governo monocolore con maggioranza assoluta dal 1997. Bulgaria Progressista è un movimento populista-sovranista di matrice sociale, con posizioni ambigue su Russia e Ucraina; classificazione centrosinistra indicativa. La presidente uscente Iliana Iotova, ex vice di Radev, ha vinto il ballottaggio presidenziale del 1° novembre 2026 con il 57,6% contro il 39,5% di Gyurov, con un'affluenza del 23% al primo turno, la più bassa di sempre; è la prima donna eletta presidente, si insedierà il 22 gennaio 2027 e promette un 'reset' nei rapporti con la Russia. Il 6 novembre il governo ha presentato il progetto di bilancio 2027 (deficit al 3,5% del PIL, crescita al 2,5%, pensioni +8%, stipendi pubblici +5%, salario minimo a 660 euro, contributo una tantum sugli extraprofitti di banche, assicurazioni, grande distribuzione e telecomunicazioni): GERB lo definisce 'bilancio dell'inerzia', DB stima il deficit reale al 4,2-4,3% e Vazrazhdane non lo voterà.",
   "note_en": "Former president Radev won the snap election of 19 April 2026 (the seventh since 2021) with 44.6% and 131 of 240 seats: the first single-party government with an absolute majority since 1997. Progressive Bulgaria is a populist-sovereignist movement with a social bent and ambiguous positions on Russia and Ukraine; the centre-left classification is indicative. Outgoing President Iliana Iotova, Radev's former deputy, won the presidential run-off of 1 November 2026 with 57.6% against 39.5% for Gyurov, after a first-round turnout of 23%, the lowest ever; she is the first woman elected president, takes office on 22 January 2027 and promises a 'reset' in relations with Russia. On 6 November the government presented its draft 2027 budget (deficit at 3.5% of GDP, growth at 2.5%, pensions +8%, public pay +5%, minimum wage at EUR 660, a one-off levy on the excess profits of banks, insurers, retail chains and telecoms): GERB calls it a 'budget of inertia', DB puts the real deficit at 4.2-4.3% and Vazrazhdane will vote against.",
   "note_de": "Ex-Präsident Radew gewann die vorgezogene Wahl am 19. April 2026 (die siebte seit 2021) mit 44,6 % und 131 von 240 Sitzen: die erste Alleinregierung mit absoluter Mehrheit seit 1997. Progressives Bulgarien ist eine populistisch-souveränistische Bewegung mit sozialem Profil und unklaren Positionen zu Russland und der Ukraine; die Einstufung als Mitte-links ist indikativ. Die scheidende Präsidentin Iliana Iotowa, Radews frühere Stellvertreterin, gewann die Stichwahl am 1. November 2026 mit 57,6 % gegen 39,5 % für Gjurow, nach einer Wahlbeteiligung von 23 % im ersten Wahlgang, der niedrigsten je gemessenen; sie ist die erste gewählte Präsidentin, tritt ihr Amt am 22. Januar 2027 an und verspricht einen 'Neustart' der Beziehungen zu Russland. Am 6. November legte die Regierung den Haushaltsentwurf 2027 vor (Defizit 3,5 % des BIP, Wachstum 2,5 %, Renten +8 %, Gehälter im öffentlichen Dienst +5 %, Mindestlohn 660 Euro, einmalige Abgabe auf Übergewinne von Banken, Versicherungen, Handelsketten und Telekommunikation): GERB nennt ihn 'Haushalt der Trägheit', DB schätzt das reale Defizit auf 4,2-4,3 %, Wasraschdane wird dagegen stimmen."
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
   "data": "2026-10",
   "fonte": "Gallup International (pubblicato 22 ottobre 2026), via PolitPro",
   "partiti": [
    {
     "partito": "Bulgaria Progressista",
     "pct": 36.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "GERB-SDS",
     "pct": 15,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PP",
     "pct": 12.5,
     "famiglia": "centro"
    },
    {
     "partito": "DPS",
     "pct": 7.1,
     "famiglia": "centro"
    },
    {
     "partito": "DB",
     "pct": 6.8,
     "famiglia": "centro"
    },
    {
     "partito": "Vazrazhdane",
     "pct": 6.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "BSP",
     "pct": 3.2,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Gallup International (published 22 October 2026), via PolitPro",
   "fonte_de": "Gallup International (veröffentlicht 22. Oktober 2026), via PolitPro"
  },
  "destra_principale": {
   "partito": "Vazrazhdane",
   "leader": "Kostadin Kostadinov",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 6.4,
   "pct_ultime_elezioni": 4.3,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrosinistra",
   "status_quo": "centrosinistra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Bulgaria Progressista resta dominante (36-42%) ma in calo; Vazrazhdane, crollato dal 13% del 2024 al 4% del 2026, recupera leggermente. La destra radicale non è in grado di governare; il vero nodo è la deriva sovranista dello stesso governo Radev.",
   "commento_coalizione_en": "Progressive Bulgaria remains dominant (36-42%) but is slipping; Vazrazhdane, which collapsed from 13% in 2024 to 4% in 2026, is recovering slightly. The radical right is in no position to govern; the real issue is the sovereignist drift of the Radev government itself.",
   "commento_coalizione_de": "Progressives Bulgarien bleibt dominant (36-42%), verliert aber an Zustimmung; Wasraschdane, von 13% im Jahr 2024 auf 4% im Jahr 2026 eingebrochen, erholt sich leicht. Die radikale Rechte ist nicht regierungsfähig; der eigentliche Knackpunkt ist der souveränistische Kurs der Regierung Radev selbst."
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
   "note": "Terzo governo Plenković: HDZ con il Movimento Patriottico (DP) di Penava e il sostegno dei deputati delle minoranze. Rapporti tesi con DP nel 2026, ma Plenković non ha alternative. Il 21 ottobre il Sabor ha respinto (55 sì, 79 no) la mozione di revoca del premier presentata dall'SDP per lo scandalo dei rifiuti pericolosi in Lika, il 44° tentativo dell'opposizione, tornato al centro del question time del 10 novembre. Nel CRO Demoskop di novembre HDZ scende al 24,9%, minimo del terzo mandato (-5 punti in un anno), con SDP al 17,5%, Možemo al 13,6% e Most al 9,4%; la fiducia nel governo è al 25%. HDZ ha convocato il congresso generale a Šibenik per il 28 novembre, dove è atteso un rimpasto con quattro-cinque ministri in uscita.",
   "note_en": "Third Plenković government: HDZ with Penava's Homeland Movement (DP) and the support of minority MPs. Relations with the DP were tense in 2026, but Plenković has no alternative. On 21 October the Sabor rejected (55 yes, 79 no) the SDP's motion to remove the prime minister over the hazardous-waste scandal in Lika, the opposition's 44th attempt, which returned to the centre of question time on 10 November. In November's CRO Demoskop the HDZ falls to 24.9%, the low of its third term (-5 points in a year), with the SDP at 17.5%, Možemo at 13.6% and Most at 9.4%; trust in the government is at 25%. The HDZ has called its general congress in Šibenik for 28 November, where a reshuffle with four or five ministers leaving is expected.",
   "note_de": "Dritte Regierung Plenković: HDZ mit Penavas Heimatbewegung (DP) und der Unterstützung der Minderheitenabgeordneten. Die Beziehungen zur DP waren 2026 angespannt, doch Plenković hat keine Alternative. Am 21. Oktober lehnte der Sabor (55 Ja, 79 Nein) den Abberufungsantrag der SDP gegen den Premier wegen des Giftmüllskandals in Lika ab, den 44. Versuch der Opposition, der in der Fragestunde am 10. November erneut im Mittelpunkt stand. Im CRO Demoskop vom November fällt die HDZ auf 24,9 %, den Tiefstwert der dritten Amtszeit (-5 Punkte in einem Jahr), die SDP liegt bei 17,5 %, Možemo bei 13,6 % und Most bei 9,4 %; das Vertrauen in die Regierung liegt bei 25 %. Die HDZ hat ihren Generalparteitag für den 28. November in Šibenik einberufen, wo eine Kabinettsumbildung mit vier bis fünf scheidenden Ministern erwartet wird."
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
   "data": "2026-10",
   "fonte": "PolitPro, media ponderata (15 ott 2026)",
   "partiti": [
    {
     "partito": "HDZ",
     "pct": 30.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDP",
     "pct": 22.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Možemo!",
     "pct": 17,
     "famiglia": "sinistra"
    },
    {
     "partito": "Most",
     "pct": 11,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Domovinski pokret",
     "pct": 3.4,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "PolitPro, weighted average (15 Oct 2026)",
   "fonte_de": "PolitPro, gewichteter Durchschnitt (15. Okt. 2026)"
  },
  "destra_principale": {
   "partito": "Most",
   "leader": "Božo Petrov",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 11,
   "pct_ultime_elezioni": 8,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "HDZ resta primo ma in calo; DP è crollato sotto la soglia del 5% e il voto di destra si sposta su Most (conservatore-sovranista, 11%). Un governo HDZ-Most è lo sbocco più probabile; la sinistra (SDP+Možemo, circa 39%) cresce ma senza alleati sufficienti. La destra radicale può governare solo come partner minore di HDZ.",
   "partner_primo": true,
   "commento_coalizione_en": "HDZ remains first but is declining; DP has collapsed below the 5% threshold and the right-wing vote is shifting to Most (conservative-sovereignist, 11%). An HDZ-Most government is the most likely outcome; the left (SDP+Možemo, around 39%) is growing but lacks sufficient allies. The radical right can govern only as a junior partner of HDZ.",
   "commento_coalizione_de": "Die HDZ bleibt stärkste Partei, verliert aber; die DP ist unter die 5%-Hürde gefallen, und die rechten Stimmen wandern zu Most (konservativ-souveränistisch, 11%). Eine Regierung HDZ-Most ist der wahrscheinlichste Ausgang; die Linke (SDP+Možemo, rund 39%) wächst, aber ohne ausreichende Verbündete. Die radikale Rechte kann nur als Juniorpartner der HDZ regieren."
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
   "note": "Dopo le elezioni del 22 marzo 2026 (Svoboda di Golob primo di misura ma senza maggioranza), Janša è stato eletto premier per la quarta volta il 22 maggio e il governo è entrato in carica il 4 giugno. La coalizione conta 43 seggi su 90 e si regge sull'appoggio esterno del partito populista Resni.ca (5 seggi). SDS siede nel PPE a Strasburgo pur essendo nazional-conservatore. In autunno i Demokrati di Logar hanno perso una deputata e la coalizione ha perso un referendum sulla commissione d'inchiesta. I bilanci 2027-2028 (deficit al 2,9% e al 2% del PIL, nessuna nuova tassa) vanno al voto finale del Državni zbor il 16 novembre; Janša annuncia una riforma fiscale e una riorganizzazione del pubblico impiego preceduta da un referendum consultivo, mentre il 6 novembre è partita la campagna per il referendum sulla legge di intervento chiesto dai sindacati. Nel Mediana per Delo del 2-5 novembre SDS sale al 29,4% tra i decisi contro il 24% di Svoboda, con Demokrati al 4,9% e Resni.ca al 2,3%, sotto soglia; il 47% giudica negativamente il governo.",
   "note_en": "After the election of 22 March 2026 (Golob's Svoboda narrowly first but without a majority), Janša was elected prime minister for the fourth time on 22 May and the government took office on 4 June. The coalition has 43 of 90 seats and relies on the external support of the populist party Resni.ca (5 seats). The SDS sits with the EPP in Strasbourg despite being national-conservative. In the autumn Logar's Demokrati lost an MP and the coalition lost a referendum on the inquiry committee. The 2027-2028 budgets (deficits of 2.9% and 2% of GDP, no new taxes) go to the final vote in the National Assembly on 16 November; Janša announces a tax reform and a reorganisation of the public sector preceded by a consultative referendum, while on 6 November the campaign began for the referendum on the intervention law requested by the unions. In the Mediana poll for Delo of 2-5 November the SDS rises to 29.4% among decided voters against 24% for Svoboda, with the Demokrati at 4.9% and Resni.ca at 2.3%, below the threshold; 47% rate the government negatively.",
   "note_de": "Nach der Wahl vom 22. März 2026 (Golobs Svoboda knapp vorn, aber ohne Mehrheit) wurde Janša am 22. Mai zum vierten Mal zum Ministerpräsidenten gewählt, die Regierung trat am 4. Juni ihr Amt an. Die Koalition hat 43 von 90 Sitzen und stützt sich auf die externe Unterstützung der populistischen Partei Resni.ca (5 Sitze). Die SDS sitzt in Straßburg bei der EVP, obwohl sie nationalkonservativ ist. Im Herbst verloren Logars Demokrati eine Abgeordnete und die Koalition ein Referendum zum Untersuchungsausschuss. Die Haushalte 2027-2028 (Defizit 2,9 % und 2 % des BIP, keine neuen Steuern) kommen am 16. November zur Schlussabstimmung in der Staatsversammlung; Janša kündigt eine Steuerreform und eine Umstrukturierung des öffentlichen Dienstes nach einem konsultativen Referendum an, während am 6. November der Wahlkampf zum von den Gewerkschaften verlangten Referendum über das Interventionsgesetz begann. In der Mediana-Umfrage für Delo vom 2.-5. November steigt die SDS unter den Entschlossenen auf 29,4 % gegenüber 24 % für Svoboda, die Demokrati liegen bei 4,9 % und Resni.ca bei 2,3 %, unter der Hürde; 47 % bewerten die Regierung negativ."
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
   "fonte": "Mediana per Delo (2-5 novembre 2026), elettori decisi",
   "partiti": [
    {
     "partito": "SDS",
     "pct": 29.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Svoboda (GS)",
     "pct": 24,
     "famiglia": "centro"
    },
    {
     "partito": "NSi-SLS-Fokus",
     "pct": 12.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SD",
     "pct": 9.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Levica-Vesna",
     "pct": 8.7,
     "famiglia": "sinistra"
    },
    {
     "partito": "Demokrati",
     "pct": 4.9,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Resni.ca",
     "pct": 2.3,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Mediana for Delo (2-5 November 2026), decided voters",
   "fonte_de": "Mediana für Delo (2.-5. November 2026), entschlossene Wähler"
  },
  "destra_principale": {
   "partito": "SDS",
   "leader": "Janez Janša",
   "gruppo_pe": "PPE",
   "pct_sondaggio": 29.4,
   "pct_ultime_elezioni": 27.9,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "destra_nazionalista",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "SDS è primo partito con cinque punti di vantaggio su Svoboda e il blocco di destra sfiora il 47% contro il 42% del centrosinistra: la destra nazionalista governa già e manterrebbe la guida. La fragilità sta nella maggioranza relativa (43 seggi) e nella dipendenza da Resni.ca, oggi sotto soglia nei sondaggi.",
   "commento_coalizione_en": "The SDS is the largest party with a five-point lead over Svoboda and the right-wing bloc is close to 47% against 42% for the centre-left: the nationalist right already governs and would keep the lead. The weakness lies in the relative majority (43 seats) and the dependence on Resni.ca, now below the threshold in the polls.",
   "commento_coalizione_de": "Die SDS ist stärkste Partei mit fünf Punkten Vorsprung vor Svoboda, und der rechte Block kommt auf fast 47 % gegenüber 42 % für Mitte-links: Die nationalistische Rechte regiert bereits und würde die Führung behalten. Die Schwäche liegt in der relativen Mehrheit (43 Sitze) und der Abhängigkeit von Resni.ca, die in den Umfragen inzwischen unter der Hürde liegt."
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
     "partito": "KD",
     "famiglia": "centrodestra"
    },
    {
     "partito": "L",
     "famiglia": "centro"
    },
    {
     "partito": "SD (appoggio esterno, accordo di Tidö)",
     "famiglia": "destra_nazionalista"
    }
   ],
   "dal": "2022-10",
   "tipo": "ad_interim",
   "destra_nazionalista_al_governo": true,
   "note": "Il blocco di centrosinistra (S, V, C, MP) ha vinto le elezioni del 13 settembre 2026 con 176 seggi su 349 contro i 173 dei partiti di Tidö; Kristersson si è dimesso il 17 settembre e resta in carica per gli affari correnti. Il Riksdag ha bocciato Magdalena Andersson (S) il 15 ottobre (99-248) e la leader del Centro Thand Ringqvist il 3 novembre (25-324): sono stati usati due dei quattro voti possibili prima di elezioni straordinarie. Il 10 novembre il presidente del Riksdag Norlén ha prorogato fino al 17 novembre il mandato esplorativo di Kristersson (M), senza fissare un terzo voto. Il 6 novembre Åkesson (SD) si è detto pronto ad appoggiare un governo M-C-KD-L senza ministeri, astenendosi nel voto sul premier, ma il Centro mantiene il veto sia sulla Sinistra al governo sia su qualsiasi dipendenza dagli SD e ha chiesto a Kristersson e Andersson un programma entro il 13 novembre; l'8 novembre Andersson ha proposto un governo S-C-MP con la Sinistra come 'partner di stretta collaborazione', respinto da Dadgostar (V) come un 'tradimento'. Il 12 novembre il governo di transizione deposita un bilancio 2027 ai livelli del 2026. Nel SVT/Verian del 26 ottobre-8 novembre i socialdemocratici scendono al 26,1%, minimo dal 2021, e i partiti di Tidö sono al 50,6% contro il 47,7% dei rosso-verdi.",
   "note_en": "The centre-left bloc (S, V, C, MP) won the election of 13 September 2026 with 176 of 349 seats against 173 for the Tidö parties; Kristersson resigned on 17 September and stays on as caretaker. The Riksdag rejected Magdalena Andersson (S) on 15 October (99-248) and Centre leader Thand Ringqvist on 3 November (25-324): two of the four possible votes before an extraordinary election have been used. On 10 November Speaker Norlén extended Kristersson's (M) exploratory mandate to 17 November without setting a third vote. On 6 November Åkesson (SD) said he was ready to back an M-C-KD-L government without ministries, abstaining in the prime-minister vote, but the Centre keeps its veto both on the Left in government and on any dependence on the SD and asked Kristersson and Andersson for a programme by 13 November; on 8 November Andersson proposed an S-C-MP government with the Left as a 'close cooperation partner', which Dadgostar (V) rejected as a 'betrayal'. On 12 November the caretaker government tables a 2027 budget at 2026 levels. In the SVT/Verian poll of 26 October-8 November the Social Democrats fall to 26.1%, their lowest since 2021, and the Tidö parties stand at 50.6% against 47.7% for the red-greens.",
   "note_de": "Der Mitte-links-Block (S, V, C, MP) gewann die Wahl am 13. September 2026 mit 176 von 349 Sitzen gegen 173 für die Tidö-Parteien; Kristersson trat am 17. September zurück und bleibt geschäftsführend im Amt. Der Reichstag lehnte Magdalena Andersson (S) am 15. Oktober (99-248) und Zentrumschefin Thand Ringqvist am 3. November (25-324) ab: Zwei der vier möglichen Abstimmungen vor einer außerordentlichen Wahl sind verbraucht. Am 10. November verlängerte Reichstagspräsident Norlén den Sondierungsauftrag Kristerssons (M) bis zum 17. November, ohne eine dritte Abstimmung anzusetzen. Am 6. November erklärte sich Åkesson (SD) bereit, eine Regierung M-C-KD-L ohne Ministerien zu stützen und sich bei der Wahl des Ministerpräsidenten zu enthalten, doch das Zentrum hält an seinem Veto gegen die Linke in der Regierung und gegen jede Abhängigkeit von den SD fest und verlangte von Kristersson und Andersson ein Programm bis zum 13. November; am 8. November schlug Andersson eine Regierung S-C-MP mit der Linken als 'enger Kooperationspartner' vor, was Dadgostar (V) als 'Verrat' zurückwies. Am 12. November legt die Übergangsregierung einen Haushalt 2027 auf dem Niveau von 2026 vor. Im SVT/Verian vom 26. Oktober bis 8. November fallen die Sozialdemokraten auf 26,1 %, den tiefsten Wert seit 2021, und die Tidö-Parteien liegen bei 50,6 % gegenüber 47,7 % für Rot-Grün."
  },
  "transizione": {
   "data": "2026-12",
   "nota": "Formazione del nuovo governo dopo il voto di settembre 2026: respinte Andersson (15 ottobre) e Thand Ringqvist (3 novembre, 25-324); mandato esplorativo a Kristersson prorogato fino al 17 novembre; restano due voti sul premier prima di elezioni straordinarie",
   "nota_en": "Formation of the new government after the September 2026 election: Andersson (15 October) and Thand Ringqvist (3 November, 25-324) rejected; Kristersson's exploratory mandate extended to 17 November; two prime-minister votes left before an extraordinary election",
   "nota_de": "Regierungsbildung nach der Wahl vom September 2026: Andersson (15. Oktober) und Thand Ringqvist (3. November, 25-324) abgelehnt; Sondierungsauftrag für Kristersson bis zum 17. November verlängert; zwei Abstimmungen über den Ministerpräsidenten bleiben vor einer außerordentlichen Wahl"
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
   "note": "Scadenza ordinaria settembre 2030; possibili elezioni straordinarie se il Riksdag respinge quattro candidati premier.",
   "note_en": "Regular term ends September 2030; an extraordinary election is possible if the Riksdag rejects four candidates for prime minister.",
   "note_de": "Reguläre Wahl im September 2030; außerordentliche Wahlen möglich, falls der Riksdag vier Kandidaten für das Amt des Ministerpräsidenten ablehnt."
  },
  "sondaggi": {
   "data": "2026-11",
   "fonte": "PolitPro, media sondaggi (11 novembre 2026)",
   "partiti": [
    {
     "partito": "S",
     "pct": 27.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M",
     "pct": 24.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SD",
     "pct": 17.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "V",
     "pct": 7.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "MP",
     "pct": 6.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "C",
     "pct": 6.1,
     "famiglia": "centro"
    },
    {
     "partito": "KD",
     "pct": 5.4,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "PolitPro, polling average (11 November 2026)",
   "fonte_de": "PolitPro, Umfragedurchschnitt (11. November 2026)"
  },
  "destra_principale": {
   "partito": "Sverigedemokraterna (SD)",
   "leader": "Jimmie Åkesson",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 17.6,
   "pct_ultime_elezioni": 17.5,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrosinistra",
   "commento_coalizione": "Il blocco rosso-verde ha la maggioranza in seggi ma non riesce a formare un governo per l'impasse fra C e V, e nei sondaggi di novembre 2026 il vantaggio è passato ai partiti di Tidö (SVT/Verian: 50,6% contro 47,7%, con S al 26,1%, minimo dal 2021). Gli SD sono scesi dal 20,5% del 2022 al 17-18% e restano confinati al ruolo di partner esterno di un centrodestra a guida M; un governo a guida SD non è realistico.",
   "commento_coalizione_en": "The red-green bloc has a majority of seats but cannot form a government because of the deadlock between C and V, and in the November 2026 polls the lead has passed to the Tidö parties (SVT/Verian: 50.6% against 47.7%, with S at 26.1%, its lowest since 2021). The SD have fallen from 20.5% in 2022 to 17-18% and remain confined to the role of external partner of an M-led centre-right; an SD-led government is not realistic.",
   "commento_coalizione_de": "Der rot-grüne Block hat die Sitzmehrheit, kann aber wegen der Blockade zwischen C und V keine Regierung bilden, und in den Umfragen vom November 2026 ist der Vorsprung an die Tidö-Parteien übergegangen (SVT/Verian: 50,6 % gegen 47,7 %, S bei 26,1 %, dem tiefsten Wert seit 2021). Die SD sind von 20,5 % im Jahr 2022 auf 17-18 % gefallen und bleiben auf die Rolle des externen Partners einer von M geführten Mitte-rechts-Regierung beschränkt; eine von den SD geführte Regierung ist nicht realistisch."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Swedish_general_election",
   "https://www.veriangroup.com/sv/news-and-insights/valjarbarometer-oktober-2026",
   "https://www.altinget.se/artikel/thand-ringqvist-finns-ingen-majoritet-for-en-mittenregering",
   "https://www.riksdagen.se/sv/aktuellt/aktuelltnotiser/2026/nov/3/nej-till-elisabeth-thand-ringqvist-c-som_cms6afacb7c-be00-432a-b75e-37e169872323sv/",
   "https://www.svt.se/nyheter/inrikes/svtverian-s-sjunker-i-opinionen-lagsta-siffran-under-andersson",
   "https://hurbra.se/kristersson-sondering-17-november-2026/"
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
   "note": "Dopo le elezioni anticipate del 24 marzo 2026 (convocate sull'onda della crisi con Trump sulla Groenlandia) i socialdemocratici hanno perso 12 seggi ma Frederiksen ha formato il 3 giugno 2026 un governo di minoranza a quattro (82 seggi su 179) sostenuto dall'esterno da Enhedslisten e Alternativet. La finanziaria 2027 (abolizione di due scaglioni fiscali, taglio di 3 punti dell'imposta sulle società, tagli al sussidio di studio) è in seconda lettura il 12 novembre, con voto finale il 9-10 dicembre: il governo ha già ritirato la stretta sulla pensione anticipata per mancanza di sostegno, Enhedslisten chiede una tassa sui sovraprofitti che divide la coalizione (Moderaterne contrari, SF favorevole) e Venstre non si aspetta di far parte dell'accordo. Nel Voxmeter dell'8 novembre i socialdemocratici sono al 19,9% e DF al 13,4%, con il blocco rosso di nuovo davanti.",
   "note_en": "After the snap election of 24 March 2026 (called on the back of the Greenland crisis with Trump) the Social Democrats lost 12 seats but on 3 June 2026 Frederiksen formed a four-party minority government (82 of 179 seats) backed from outside by Enhedslisten and Alternativet. The 2027 budget (abolition of two tax bands, a 3-point cut in corporation tax, cuts to student grants) has its second reading on 12 November, with the final vote on 9-10 December: the government has already dropped the tightening of early retirement for lack of support, Enhedslisten demands a windfall tax that divides the coalition (Moderaterne against, SF in favour) and Venstre does not expect to be part of the deal. In the Voxmeter poll of 8 November the Social Democrats are at 19.9% and the DF at 13.4%, with the red bloc back in front.",
   "note_de": "Nach der vorgezogenen Wahl am 24. März 2026 (angesetzt im Zuge der Grönland-Krise mit Trump) verloren die Sozialdemokraten 12 Sitze, doch Frederiksen bildete am 3. Juni 2026 eine Vierparteien-Minderheitsregierung (82 von 179 Sitzen), die von Enhedslisten und Alternativet von außen gestützt wird. Der Haushalt 2027 (Abschaffung von zwei Steuerstufen, Senkung der Körperschaftsteuer um 3 Punkte, Kürzungen beim Studienzuschuss) ist am 12. November in zweiter Lesung, die Schlussabstimmung folgt am 9./10. Dezember: Die Regierung hat die Verschärfung der Frührente mangels Unterstützung bereits zurückgezogen, Enhedslisten fordert eine Übergewinnsteuer, die die Koalition spaltet (Moderaterne dagegen, SF dafür), und Venstre rechnet nicht damit, Teil der Einigung zu sein. Im Voxmeter vom 8. November liegen die Sozialdemokraten bei 19,9 % und die DF bei 13,4 %, der rote Block liegt wieder vorn."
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
   "data": "2026-11",
   "fonte": "Voxmeter per Ritzau (pubblicato 8 novembre 2026)",
   "partiti": [
    {
     "partito": "S",
     "pct": 19.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DF",
     "pct": 13.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "K",
     "pct": 10.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SF",
     "pct": 10.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "LA",
     "pct": 9.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Enhedslisten",
     "pct": 8.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "RV",
     "pct": 6.4,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Voxmeter for Ritzau (published 8 November 2026)",
   "fonte_de": "Voxmeter für Ritzau (veröffentlicht am 8. November 2026)"
  },
  "destra_principale": {
   "partito": "Dansk Folkeparti (DF)",
   "leader": "Morten Messerschmidt",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 13.4,
   "pct_ultime_elezioni": 9.1,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "partner_trend": true,
   "coalizione": "centrosinistra",
   "commento_coalizione": "Nei sondaggi il blocco rosso resta intorno al 53% e conserverebbe la maggioranza, mentre DF è risalito al 13% diventando il primo partito del blocco blu. Un ritorno al potere del centrodestra passerebbe per un governo Venstre/Konservative/LA con DF e Danmarksdemokraterne come partner di sostegno, non per un premier di destra radicale.",
   "commento_coalizione_en": "In the polls the red bloc remains around 53% and would keep its majority, while DF has climbed back to 13%, becoming the largest party in the blue bloc. A return to power for the centre-right would come through a Venstre/Konservative/LA government with DF and Danmarksdemokraterne as supporting partners, not through a radical-right prime minister.",
   "commento_coalizione_de": "In den Umfragen liegt der rote Block weiterhin bei rund 53 % und würde die Mehrheit behalten, während die DF auf 13 % gestiegen ist und damit stärkste Partei des blauen Blocks wurde. Eine Rückkehr von Mitte-rechts an die Macht würde über eine Regierung aus Venstre, Konservative und LA mit DF und Danmarksdemokraterne als Stützpartnern führen, nicht über einen rechtsradikalen Ministerpräsidenten."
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
   "note": "Il governo Orpo (Kokoomus, Veri Finlandesi, RKP, Cristianodemocratici) è in carica dal giugno 2023 con politiche di austerità e stretta sull'immigrazione. A cinque mesi dal voto del 18 aprile 2027 i partiti di governo sono in calo: nel sondaggio Yle/Taloustutkimus pubblicato il 5 novembre Kokoomus scende al 15,4%, minimo da oltre trent'anni, e viene superato dai Veri Finlandesi (16,7%), mentre la SDP di Lindtman guida con il 22,9%. Orpo ha confermato il 7 novembre che guiderà Kokoomus alle elezioni ('cambiare rotta ora sarebbe un grave errore') tra crescenti attriti con i Veri Finlandesi.",
   "note_en": "The Orpo government (Kokoomus, Finns Party, RKP, Christian Democrats) has been in office since June 2023 with austerity policies and a tougher line on immigration. Five months before the vote of 18 April 2027 the governing parties are sliding: in the Yle/Taloustutkimus poll published on 5 November Kokoomus falls to 15.4%, its lowest in more than thirty years, and is overtaken by the Finns Party (16.7%), while Lindtman's SDP leads with 22.9%. On 7 November Orpo confirmed he will lead Kokoomus into the election ('changing course now would be a major mistake') amid growing friction with the Finns Party.",
   "note_de": "Die Regierung Orpo (Kokoomus, Wahre Finnen, RKP, Christdemokraten) ist seit Juni 2023 im Amt, mit Sparpolitik und verschärfter Einwanderungspolitik. Fünf Monate vor der Wahl am 18. April 2027 verlieren die Regierungsparteien: In der am 5. November veröffentlichten Yle/Taloustutkimus-Umfrage fällt Kokoomus auf 15,4 %, den tiefsten Wert seit über dreißig Jahren, und wird von den Wahren Finnen (16,7 %) überholt, während Lindtmans SDP mit 22,9 % führt. Orpo bestätigte am 7. November, dass er Kokoomus in die Wahl führen wird ('jetzt den Kurs zu ändern wäre ein schwerer Fehler'), bei wachsenden Spannungen mit den Wahren Finnen."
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
   "data": "2026-11",
   "fonte": "Yle / Taloustutkimus (12 ottobre - 3 novembre 2026)",
   "partiti": [
    {
     "partito": "SDP",
     "pct": 22.9,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PS",
     "pct": 16.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Kok",
     "pct": 15.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Vas",
     "pct": 12.6,
     "famiglia": "sinistra"
    },
    {
     "partito": "Kesk",
     "pct": 12.2,
     "famiglia": "centro"
    },
    {
     "partito": "Vihr",
     "pct": 8.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "RKP",
     "pct": 4.1,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Yle / Taloustutkimus (12 October - 3 November 2026)",
   "fonte_de": "Yle / Taloustutkimus (12. Oktober - 3. November 2026)"
  },
  "destra_principale": {
   "partito": "Perussuomalaiset (PS)",
   "leader": "Riikka Purra",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 16.7,
   "pct_ultime_elezioni": 20.1,
   "trend": "in_crescita"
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
   "note": "Il Partito Laburista governa da solo in minoranza (53 seggi su 169) dopo l'uscita del Senterpartiet a inizio 2025; alle elezioni dell'8 settembre 2025 il blocco rosso-verde ha conservato la maggioranza (88 seggi). Il Fremskrittspartiet di Sylvi Listhaug ha più che raddoppiato i seggi (47) ed è primo partito in tutti i sondaggi: 31-32% a novembre 2026 (Opinion 31%, Respons 31,7%) dopo il record del 35,3% in Sentio a ottobre, mentre Ap scende al 19-23% e Høyre tocca il minimo dal 2009 (13,1% in Verian). Il 6 novembre sono iniziati nello Storting i negoziati sul bilancio 2027 tra Ap, Sp, SV, Rødt e MDG, con scadenza fissata al 20 novembre e voto finale il 15 dicembre: Sp minaccia la rottura senza un taglio delle accise sui carburanti, Rødt chiede 34 miliardi di corone di tasse in più e MDG un aumento di 2,50 corone al litro sul carburante.",
   "note_en": "The Labour Party governs alone in a minority (53 of 169 seats) after the Centre Party left in early 2025; in the election of 8 September 2025 the red-green bloc kept its majority (88 seats). Sylvi Listhaug's Progress Party more than doubled its seats (47) and leads every poll: 31-32% in November 2026 (Opinion 31%, Respons 31.7%) after a record 35.3% with Sentio in October, while Labour falls to 19-23% and Høyre hits its lowest since 2009 (13.1% with Verian). On 6 November talks on the 2027 budget began in the Storting between Ap, Sp, SV, Rødt and MDG, with a deadline of 20 November and the final vote on 15 December: Sp threatens to walk out without a cut in fuel duties, Rødt wants NOK 34 billion more in taxes and MDG a NOK 2.50 per litre rise in fuel prices.",
   "note_de": "Die Arbeiterpartei regiert nach dem Austritt der Zentrumspartei Anfang 2025 allein in der Minderheit (53 von 169 Sitzen); bei der Wahl am 8. September 2025 behielt der rot-grüne Block seine Mehrheit (88 Sitze). Die Fortschrittspartei von Sylvi Listhaug hat ihre Sitze mehr als verdoppelt (47) und führt in allen Umfragen: 31-32 % im November 2026 (Opinion 31 %, Respons 31,7 %) nach dem Rekord von 35,3 % bei Sentio im Oktober, während Ap auf 19-23 % fällt und Høyre den tiefsten Wert seit 2009 erreicht (13,1 % bei Verian). Am 6. November begannen im Storting die Verhandlungen über den Haushalt 2027 zwischen Ap, Sp, SV, Rødt und MDG, mit Frist am 20. November und Schlussabstimmung am 15. Dezember: Sp droht mit Abbruch ohne Senkung der Kraftstoffabgaben, Rødt verlangt 34 Milliarden Kronen mehr Steuern und MDG eine Erhöhung um 2,50 Kronen pro Liter Kraftstoff."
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
   "data": "2026-11",
   "fonte": "Opinion per Dagsavisen/FriFagbevegelse/ANB (2-7 novembre 2026)",
   "partiti": [
    {
     "partito": "FrP",
     "pct": 31,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Ap",
     "pct": 19.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Høyre",
     "pct": 15.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Rødt",
     "pct": 10,
     "famiglia": "sinistra"
    },
    {
     "partito": "MDG",
     "pct": 5.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SV",
     "pct": 4.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Sp",
     "pct": 4.8,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Opinion for Dagsavisen/FriFagbevegelse/ANB (2-7 November 2026)",
   "fonte_de": "Opinion für Dagsavisen/FriFagbevegelse/ANB (2.-7. November 2026)"
  },
  "destra_principale": {
   "partito": "Fremskrittspartiet (FrP)",
   "leader": "Sylvi Listhaug",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 31,
   "pct_ultime_elezioni": 23.9,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrosinistra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con il FrP al 31-32% e Høyre al 14-16%, i sondaggi di novembre 2026 danno al blocco borghese la maggioranza (92 mandati in Respons), anche se FrP e Høyre da soli avrebbero ora bisogno dei cristiano-democratici: Sylvi Listhaug sarebbe la prima premier di destra populista della Scandinavia, con Høyre come partner junior. È lo scenario più concreto di governo a guida nazional-populista tra i paesi analizzati.",
   "commento_coalizione_en": "With the FrP at 31-32% and Høyre at 14-16%, the November 2026 polls give the bourgeois bloc a majority (92 seats with Respons), although FrP and Høyre alone would now need the Christian Democrats: Sylvi Listhaug would be Scandinavia's first populist-right prime minister, with Høyre as junior partner. It is the most concrete scenario of a national-populist-led government among the countries analysed.",
   "commento_coalizione_de": "Mit der FrP bei 31-32 % und Høyre bei 14-16 % geben die Umfragen vom November 2026 dem bürgerlichen Block die Mehrheit (92 Mandate bei Respons), auch wenn FrP und Høyre allein jetzt die Christdemokraten bräuchten: Sylvi Listhaug wäre die erste rechtspopulistische Regierungschefin Skandinaviens, mit Høyre als Juniorpartner. Es ist das konkreteste Szenario einer national-populistisch geführten Regierung unter den untersuchten Ländern."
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
   "note": "Governo FF-FG con l'appoggio di un gruppo di deputati indipendenti, insediato il 23 gennaio 2025. Accordo di rotazione: Simon Harris (FG) dovrebbe diventare Taoiseach nel novembre 2027. Catherine Connolly (sostenuta dalla sinistra) è presidente dal novembre 2025. L'11 novembre 2026 governo e sindacati hanno firmato l'accordo salariale del pubblico impiego (+10,75% in 33 mesi, 5,2 miliardi), evitando lo sciopero nazionale del 12 novembre, giorno del vertice della Comunità politica europea a Dublino; il 6 novembre Martin ha annunciato un organismo governativo sul 'futuro costituzionale', unità irlandese compresa.",
   "note_en": "An FF-FG government with the support of a group of independent TDs, sworn in on 23 January 2025. Rotation agreement: Simon Harris (FG) is due to become Taoiseach in November 2027. Catherine Connolly (backed by the left) has been president since November 2025. On 11 November 2026 the government and unions signed the public-sector pay deal (+10.75% over 33 months, EUR 5.2 billion), averting the national strike of 12 November, the day of the European Political Community summit in Dublin; on 6 November Martin announced a government body on the 'constitutional future', Irish unity included.",
   "note_de": "Regierung FF-FG mit Unterstützung einer Gruppe unabhängiger Abgeordneter, vereidigt am 23. Januar 2025. Rotationsabkommen: Simon Harris (FG) soll im November 2027 Taoiseach werden. Catherine Connolly (von der Linken unterstützt) ist seit November 2025 Präsidentin. Am 11. November 2026 unterzeichneten Regierung und Gewerkschaften den Tarifabschluss für den öffentlichen Dienst (+10,75 % in 33 Monaten, 5,2 Milliarden) und wendeten den landesweiten Streik am 12. November ab, dem Tag des Gipfels der Europäischen Politischen Gemeinschaft in Dublin; am 6. November kündigte Martin ein Regierungsgremium zur 'verfassungsrechtlichen Zukunft' an, die irische Einheit eingeschlossen."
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
   "data": "2026-10",
   "fonte": "Ireland Thinks / Sunday Independent (pubblicato 31 ottobre 2026)",
   "partiti": [
    {
     "partito": "Sinn Féin",
     "pct": 21,
     "famiglia": "sinistra"
    },
    {
     "partito": "FG",
     "pct": 18,
     "famiglia": "centrodestra"
    },
    {
     "partito": "FF",
     "pct": 16,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SocDem",
     "pct": 11,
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
   "fonte_en": "Ireland Thinks / Sunday Independent (published 31 October 2026)",
   "fonte_de": "Ireland Thinks / Sunday Independent (veröffentlicht 31. Oktober 2026)"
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
   "commento_coalizione": "Il quadro è frammentato: Sinn Féin è primo partito ma intorno al 20% e senza alleati sufficienti, mentre FF e FG insieme restano la combinazione più probabile, magari con Aontú o Independent Ireland come stampelle. La destra nazional-conservatrice (Aontú stabile al record dell'8%, Independent Ireland salito dal 5% all'8% in Red C) cresce ma non ha alcuna prospettiva di guidare il governo.",
   "commento_coalizione_en": "The picture is fragmented: Sinn Féin is the largest party but at around 20% and without sufficient allies, while FF and FG together remain the most likely combination, perhaps propped up by Aontú or Independent Ireland. The national-conservative right (Aontú steady at a record 8%, Independent Ireland up from 5% to 8% in Red C) is growing but has no prospect whatsoever of leading the government.",
   "commento_coalizione_de": "Das Bild ist zersplittert: Sinn Féin ist stärkste Partei, liegt aber bei rund 20 % und hat nicht genügend Verbündete, während FF und FG zusammen die wahrscheinlichste Kombination bleiben, möglicherweise mit Aontú oder Independent Ireland als Stützen. Die nationalkonservative Rechte (Aontú stabil beim Rekordwert von 8 %, Independent Ireland bei Red C von 5 % auf 8 % gestiegen) wächst, hat aber keinerlei Aussicht, die Regierung zu führen."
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
   "note": "Governo AD di minoranza (91 seggi su 230) in carica dal 5 giugno 2025 dopo le terze elezioni in tre anni. Montenegro esclude accordi con Chega; il socialista António José Seguro ha vinto le presidenziali di febbraio 2026 battendo André Ventura al ballottaggio (66,8%-33,2%). Il bilancio 2027, passato in prima lettura il 28 ottobre con l'astensione del PS e il voto contrario di Chega, è in discussione in specialità fino al voto finale del 24 novembre: Chega ha depositato circa 600 proposte di modifica (IVA sui carburanti, età pensionabile congelata) e il PS non ha ancora annunciato il voto finale, con l'astensione attesa. Nel tracking Pitagórica del 9 novembre l'approvazione del governo è al 33% contro il 62% di disapprovazione, con PS al 29,6%, Chega al 27,3% e AD al 22,7%; per Aximage (26 ottobre-2 novembre) Chega e PS sono in parità tecnica al primo posto.",
   "note_en": "A minority AD government (91 of 230 seats) in office since 5 June 2025 after the third election in three years. Montenegro rules out deals with Chega; the socialist António José Seguro won the February 2026 presidential election, beating André Ventura in the run-off (66.8%-33.2%). The 2027 budget, passed at first reading on 28 October with the PS abstaining and Chega voting against, is in committee stage until the final vote on 24 November: Chega has tabled about 600 amendments (VAT on fuel, retirement age frozen) and the PS has not yet announced its final vote, with abstention expected. In the Pitagórica tracking poll of 9 November government approval is at 33% against 62% disapproval, with the PS at 29.6%, Chega at 27.3% and the AD at 22.7%; for Aximage (26 October-2 November) Chega and the PS are in a technical tie for first place.",
   "note_de": "Minderheitsregierung der AD (91 von 230 Sitzen), im Amt seit dem 5. Juni 2025 nach der dritten Wahl in drei Jahren. Montenegro schließt Absprachen mit Chega aus; der Sozialist António José Seguro gewann die Präsidentschaftswahl im Februar 2026 in der Stichwahl gegen André Ventura (66,8 % zu 33,2 %). Der Haushalt 2027, am 28. Oktober in erster Lesung mit Enthaltung der PS und Gegenstimme von Chega angenommen, wird bis zur Schlussabstimmung am 24. November im Detail beraten: Chega hat rund 600 Änderungsanträge eingebracht (Mehrwertsteuer auf Kraftstoffe, eingefrorenes Rentenalter), die PS hat ihr Abstimmungsverhalten noch nicht angekündigt, erwartet wird Enthaltung. Im Pitagórica-Tracking vom 9. November liegt die Zustimmung zur Regierung bei 33 % gegenüber 62 % Ablehnung, PS bei 29,6 %, Chega bei 27,3 % und AD bei 22,7 %; bei Aximage (26. Oktober bis 2. November) liegen Chega und PS technisch gleichauf an der Spitze."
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
   "data": "2026-11",
   "fonte": "PolitPro, media ponderata (11 nov 2026)",
   "partiti": [
    {
     "partito": "PS",
     "pct": 28.7,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Chega",
     "pct": 26.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "AD",
     "pct": 23.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "IL",
     "pct": 5.4,
     "famiglia": "centro"
    },
    {
     "partito": "Livre",
     "pct": 3.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "CDU",
     "pct": 2.8,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "PolitPro, weighted average (11 Nov 2026)",
   "fonte_de": "PolitPro, gewichteter Durchschnitt (11. Nov. 2026)"
  },
  "destra_principale": {
   "partito": "Chega",
   "leader": "André Ventura",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 26.6,
   "pct_ultime_elezioni": 22.8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "PS e Chega sono appaiati intorno al 28% con l'AD scesa sotto il 24%, e in Aximage Chega è già primo (30,7%): se si votasse oggi il PS sarebbe il candidato più probabile a un governo di minoranza, ma la somma AD+Chega+IL resta maggioritaria. Se la crescita di Chega continua, Ventura diventerebbe primo partito e renderebbe difficile al PSD mantenere il cordone sanitario.",
   "commento_coalizione_en": "PS and Chega are level around 28% with AD below 24%, and in Aximage Chega is already first (30.7%): if a vote were held today the PS would be the most likely candidate for a minority government, but AD+Chega+IL together still hold a majority. If Chega keeps growing, Ventura would become the largest party and make it hard for the PSD to maintain the cordon sanitaire.",
   "commento_coalizione_de": "PS und Chega liegen gleichauf bei rund 28%, die AD ist unter 24% gefallen, und bei Aximage liegt Chega bereits vorn (30,7%): Würde heute gewählt, wäre die PS der wahrscheinlichste Kandidat für eine Minderheitsregierung, doch AD+Chega+IL haben zusammen weiterhin die Mehrheit. Wächst Chega weiter, würde Ventura stärkste Kraft und es der PSD schwer machen, die Brandmauer aufrechtzuerhalten."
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
   "note": "Nea Dimokratia governa da sola con maggioranza assoluta (156 seggi) dal giugno 2023. Il consenso è crollato dal 40,6% a circa il 30% per caro-vita, scandalo OPEKEPE e strage di Tempi; l'opposizione è frammentata tra il nuovo partito di Tsipras (ELAS), PASOK, Elliniki Lysi e il movimento di Maria Karystianou. Il 10 novembre Mitsotakis ha dichiarato che si assumerebbe 'le proprie responsabilità' se ND scendesse sotto il 25%, ha escluso ogni collaborazione con Tsipras e con i partiti alla sua destra e ha indicato nel PASOK l'unico partner possibile in mancanza di una maggioranza autonoma, definendo lo scandalo OPEKEPE il suo 'errore più grande'; la stampa parla di un possibile mini-rimpasto. Elezioni anticipate escluse: si vota a scadenza nella primavera 2027. Nel sondaggio Interview del 5-7 novembre ND è al 29,4%, ELAS al 15,7%, PASOK al 14,5% e Elliniki Lysi al 7,3%.",
   "note_en": "New Democracy has governed alone with an absolute majority (156 seats) since June 2023. Its support has collapsed from 40.6% to about 30% over the cost of living, the OPEKEPE scandal and the Tempi rail disaster; the opposition is fragmented between Tsipras's new party (ELAS), PASOK, Elliniki Lysi and Maria Karystianou's movement. On 10 November Mitsotakis said he would 'take responsibility' if ND fell below 25%, ruled out any cooperation with Tsipras and with the parties to his right and named PASOK as the only possible partner if there is no outright majority, calling the OPEKEPE scandal his 'biggest mistake'; the press reports a possible mini-reshuffle. A snap election is ruled out: the vote is due at the end of the term in spring 2027. In the Interview poll of 5-7 November ND is at 29.4%, ELAS at 15.7%, PASOK at 14.5% and Elliniki Lysi at 7.3%.",
   "note_de": "Nea Dimokratia regiert seit Juni 2023 allein mit absoluter Mehrheit (156 Sitze). Die Zustimmung ist wegen Lebenshaltungskosten, OPEKEPE-Skandal und Zugunglück von Tempi von 40,6 % auf rund 30 % eingebrochen; die Opposition ist zersplittert zwischen Tsipras' neuer Partei (ELAS), PASOK, Elliniki Lysi und der Bewegung von Maria Karystianou. Am 10. November erklärte Mitsotakis, er werde 'die Verantwortung übernehmen', falls ND unter 25 % falle, schloss jede Zusammenarbeit mit Tsipras und mit den Parteien rechts von ND aus und nannte PASOK den einzig möglichen Partner, falls die eigene Mehrheit fehlt; den OPEKEPE-Skandal bezeichnete er als seinen 'größten Fehler'; die Presse berichtet über eine mögliche kleine Kabinettsumbildung. Neuwahlen sind ausgeschlossen: Gewählt wird regulär im Frühjahr 2027. In der Interview-Umfrage vom 5.-7. November liegt ND bei 29,4 %, ELAS bei 15,7 %, PASOK bei 14,5 % und Elliniki Lysi bei 7,3 %."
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
   "data": "2026-11",
   "fonte": "Interview per Political (5-7 novembre 2026), stima di voto",
   "partiti": [
    {
     "partito": "ND",
     "pct": 29.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "ELAS (Tsipras)",
     "pct": 15.7,
     "famiglia": "sinistra"
    },
    {
     "partito": "PASOK",
     "pct": 14.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Elliniki Lysi",
     "pct": 7.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKE",
     "pct": 5.4,
     "famiglia": "sinistra"
    },
    {
     "partito": "Elpida (Karystianou)",
     "pct": 4.6,
     "famiglia": "centro"
    },
    {
     "partito": "Foni Logikis",
     "pct": 3.8,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Interview for Political (5-7 November 2026), vote estimate",
   "fonte_de": "Interview für Political (5.-7. November 2026), Stimmenschätzung"
  },
  "destra_principale": {
   "partito": "Elliniki Lysi",
   "leader": "Kyriakos Velopoulos",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 7.3,
   "pct_ultime_elezioni": 4.4,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "ND resta prima con 12-15 punti di vantaggio ma intorno al 30% non otterrebbe la maggioranza assoluta: probabile un secondo turno elettorale o una coalizione con PASOK. La destra radicale è frammentata (Elliniki Lysi, Foni Logikis, Niki) e sommata non supera il 12-13%: può al più condizionare ND, non guidare il governo.",
   "commento_coalizione_en": "ND remains first with a 12-15 point lead but at around 30% would not win an absolute majority: a second round of elections or a coalition with PASOK is likely. The radical right is fragmented (Elliniki Lysi, Foni Logikis, Niki) and combined does not exceed 12-13%: at most it can influence ND, not lead the government.",
   "commento_coalizione_de": "Die ND bleibt mit 12-15 Punkten Vorsprung vorn, würde aber bei rund 30 % keine absolute Mehrheit erreichen: Wahrscheinlich sind ein zweiter Wahlgang oder eine Koalition mit der PASOK. Die radikale Rechte ist zersplittert (Elliniki Lysi, Foni Logikis, Niki) und kommt zusammen nicht über 12-13 %: Sie kann die ND allenfalls beeinflussen, aber nicht die Regierung führen."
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
   "note": "Governo di concordanza permanente a sette membri (formula 2-2-2-1 dal 2008). La presidenza ruota ogni anno: nel 2026 spetta a Guy Parmelin dell'UDC, che è il primo partito con 62 seggi al Consiglio nazionale. Nessun partito 'guida' l'esecutivo. Parmelin ha annunciato a inizio ottobre 2026 le dimissioni dal Consiglio federale per fine anno: l'Assemblea federale eleggerà il successore il 9 dicembre 2026. Le candidature UDC sono otto (Céline Amaudruz, Thomas Aeschi, che ha confermato l'8 novembre, Marco Chiesa, Pierre Alain Schnegg, Rémy Wyssmann, Jean-Pierre Gallati, Michael Graber e Franz Ruppen); la commissione di selezione presieduta da Caspar Baader le audisce fino al 13 novembre e presenta la proposta al gruppo, che sceglierà il ticket il 20 novembre; la formula 2-2-2-1 non è in discussione. Il 29 novembre si vota su quattro oggetti federali, tra cui l'aumento dell'IVA di 0,4 punti per finanziare la tredicesima AVS (46% sì e 49% no nel primo sondaggio SRG).",
   "note_en": "A permanent seven-member consensus government (2-2-2-1 formula since 2008). The presidency rotates every year: in 2026 it falls to Guy Parmelin of the SVP, the largest party with 62 seats in the National Council. No party 'leads' the executive. In early October 2026 Parmelin announced his resignation from the Federal Council at the end of the year: the Federal Assembly will elect his successor on 9 December 2026. There are eight SVP candidates (Céline Amaudruz, Thomas Aeschi, who confirmed on 8 November, Marco Chiesa, Pierre Alain Schnegg, Rémy Wyssmann, Jean-Pierre Gallati, Michael Graber and Franz Ruppen); the selection committee chaired by Caspar Baader is hearing them until 13 November and will present its proposal to the parliamentary group, which picks the ticket on 20 November; the 2-2-2-1 formula is not in question. On 29 November four federal votes are held, including a 0.4-point VAT rise to fund the 13th pension payment (46% yes and 49% no in the first SRG poll).",
   "note_de": "Ständige Konkordanzregierung mit sieben Mitgliedern (Formel 2-2-2-1 seit 2008). Das Präsidium wechselt jährlich: 2026 hat es Guy Parmelin von der SVP inne, der stärksten Partei mit 62 Sitzen im Nationalrat. Keine Partei 'führt' die Exekutive. Parmelin kündigte Anfang Oktober 2026 seinen Rücktritt aus dem Bundesrat auf Jahresende an: Die Bundesversammlung wählt die Nachfolge am 9. Dezember 2026. Die SVP hat acht Kandidaturen (Céline Amaudruz, Thomas Aeschi, der am 8. November zusagte, Marco Chiesa, Pierre Alain Schnegg, Rémy Wyssmann, Jean-Pierre Gallati, Michael Graber und Franz Ruppen); die Findungskommission unter Caspar Baader hört sie bis zum 13. November an und legt der Fraktion ihren Vorschlag vor, die am 20. November das Ticket bestimmt; die Formel 2-2-2-1 steht nicht zur Debatte. Am 29. November wird über vier eidgenössische Vorlagen abgestimmt, darunter die Erhöhung der Mehrwertsteuer um 0,4 Punkte zur Finanzierung der 13. AHV-Rente (46 % Ja und 49 % Nein in der ersten SRG-Umfrage)."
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
   "note": "Coalizione Reform-Eesti 200 (SDE espulsa a marzo 2025) ridotta a 50 seggi su 101 dopo le defezioni di due deputati nel 2026; governo molto impopolare: i due partiti di coalizione sommano il 12,7% contro il 77,7% dell'opposizione nel Norstat del 12 ottobre-8 novembre, dove Keskerakond (24,9%) supera Isamaa (22%) e Reform scende all'11,6%. La mozione di sfiducia del 19 ottobre è fallita (34 sì su 51 necessari) perché la SDE non l'ha votata. A quattro mesi dal voto del 7 marzo 2027 l'ex ministro Pevkur (Reform) ha lasciato la politica, Vseviov è il candidato premier della SDE ed EKRE ha approvato l'8 novembre un programma centrato su energia a basso costo e prezzi alimentari; il bilancio 2027 è in seconda lettura dall'11 novembre.",
   "note_en": "A Reform-Eesti 200 coalition (SDE expelled in March 2025) reduced to 50 of 101 seats after two MPs defected in 2026; a deeply unpopular government: the two coalition parties add up to 12.7% against 77.7% for the opposition in the Norstat poll of 12 October-8 November, where Keskerakond (24.9%) overtakes Isamaa (22%) and Reform falls to 11.6%. The no-confidence motion of 19 October failed (34 yes out of 51 needed) because the SDE did not back it. Four months before the vote of 7 March 2027 former minister Pevkur (Reform) has left politics, Vseviov is the SDE's candidate for prime minister and EKRE adopted on 8 November a platform centred on cheap energy and food prices; the 2027 budget has been at second reading since 11 November.",
   "note_de": "Koalition Reform-Eesti 200 (SDE im März 2025 ausgeschlossen), nach dem Abgang zweier Abgeordneter 2026 auf 50 von 101 Sitzen geschrumpft; sehr unbeliebte Regierung: Die beiden Koalitionsparteien kommen im Norstat vom 12. Oktober bis 8. November zusammen auf 12,7 % gegenüber 77,7 % für die Opposition, wo Keskerakond (24,9 %) Isamaa (22 %) überholt und Reform auf 11,6 % fällt. Der Misstrauensantrag vom 19. Oktober scheiterte (34 Ja von 51 nötigen), weil die SDE nicht dafür stimmte. Vier Monate vor der Wahl am 7. März 2027 hat Ex-Minister Pevkur (Reform) die Politik verlassen, Vseviov ist Spitzenkandidat der SDE, und EKRE beschloss am 8. November ein Programm mit Schwerpunkt auf billiger Energie und Lebensmittelpreisen; der Haushalt 2027 ist seit dem 11. November in zweiter Lesung."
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
   "fonte": "Norstat / Institute for Societal Studies (12 ott - 8 nov 2026), via ERR",
   "partiti": [
    {
     "partito": "Keskerakond",
     "pct": 24.9,
     "famiglia": "centro"
    },
    {
     "partito": "Isamaa",
     "pct": 22,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDE",
     "pct": 17.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "EKRE",
     "pct": 13,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Reform",
     "pct": 11.6,
     "famiglia": "centro"
    },
    {
     "partito": "Parempoolsed",
     "pct": 6.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Eesti 200",
     "pct": 1.1,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Norstat / Institute for Societal Studies (12 Oct - 8 Nov 2026), via ERR",
   "fonte_de": "Norstat / Institute for Societal Studies (12. Okt. - 8. Nov. 2026), via ERR"
  },
  "destra_principale": {
   "partito": "EKRE",
   "leader": "Martin Helme",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 13,
   "pct_ultime_elezioni": 16.1,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centro",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "commento_coalizione": "Con i sondaggi attuali Keskerakond e Isamaa, appaiati al 22-25%, si contenderebbero la guida del prossimo governo, probabilmente con la SDE; EKRE, scissa nel 2024 e ferma al 13-14%, non è in grado di guidare un governo ma potrebbe entrare come partner minore di Isamaa (come nel 2019-21), scenario possibile se il centrodestra preferisse una coalizione di destra.",
   "commento_coalizione_en": "On current polls Keskerakond and Isamaa, level at 22-25%, would compete to lead the next government, probably with the SDE; EKRE, split in 2024 and stuck at 13-14%, cannot lead a government but could join as Isamaa's junior partner (as in 2019-21), a possible scenario if the centre-right preferred a right-wing coalition.",
   "commento_coalizione_de": "Nach den aktuellen Umfragen würden Keskerakond und Isamaa, gleichauf bei 22-25 %, um die Führung der nächsten Regierung konkurrieren, wahrscheinlich mit der SDE; EKRE, 2024 gespalten und bei 13-14 % festgefahren, kann keine Regierung führen, könnte aber als Juniorpartner von Isamaa einsteigen (wie 2019-21), ein mögliches Szenario, falls Mitte-rechts eine Rechtskoalition vorzieht."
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
     "partito": "Jaunā Vienotība",
     "famiglia": "centrodestra"
    },
    {
     "partito": "Nacionālā apvienība",
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "ZZS",
     "famiglia": "centro"
    }
   ],
   "dal": "2026-05",
   "tipo": "ad_interim",
   "destra_nazionalista_al_governo": true,
   "note": "Governo nato il 28/5/2026 dopo la caduta di Siliņa (JV). Alle elezioni del 3/10/2026 AS ha stravinto: 41 seggi su 100, contro 17 di LPV, 15 di SV-AJ, 10 di NA, 10 dei Progresīvie e 7 di JV, mentre ZZS resta fuori dalla Saeima per la prima volta in 24 anni. Il 3 novembre si è insediata la nuova Saeima, che ha rieletto presidente Edvards Smiltēns (AS); il governo Kulbergs si è dimesso e resta in carica per gli affari correnti. Il 4 novembre il presidente Rinkēvičs ha incaricato formalmente Kulbergs, con l'obiettivo di un nuovo governo entro il 18 novembre, già giudicato ottimistico dallo stesso AS. Non ci sarà un accordo di coalizione scritto ma un 'piano di riforme': gli scenari sono AS-NA-JV, AS-NA o un monocolore AS di minoranza con l'appoggio esterno di LPV, che Šlesers continua a offrire. Il 10 novembre Kulbergs ha presentato un piano di austerità (revisione immediata di 600 milioni, risparmi di 3 miliardi in quattro anni, revisione di oltre 200 agevolazioni fiscali) e l'11 ha annunciato la riduzione del numero dei ministeri dal 2027; il bilancio 2027 slitta a gennaio.",
   "note_en": "A government formed on 28 May 2026 after the fall of Siliņa (JV). In the election of 3 October 2026 the AS won by a landslide: 41 of 100 seats, against 17 for LPV, 15 for SV-AJ, 10 for NA, 10 for the Progresīvie and 7 for JV, while the ZZS is out of the Saeima for the first time in 24 years. The new Saeima convened on 3 November and re-elected Edvards Smiltēns (AS) as Speaker; the Kulbergs government resigned and stays on as caretaker. On 4 November President Rinkēvičs formally tasked Kulbergs with forming a government, aiming for a new cabinet by 18 November, a target the AS itself already calls optimistic. There will be no written coalition agreement but a 'reform plan': the scenarios are AS-NA-JV, AS-NA or an AS single-party minority government with external support from LPV, which Šlesers keeps offering. On 10 November Kulbergs presented an austerity plan (an immediate EUR 600 million review, EUR 3 billion of savings over four years, a review of more than 200 tax breaks) and on the 11th announced a cut in the number of ministries from 2027; the 2027 budget slips to January.",
   "note_de": "Regierung gebildet am 28.5.2026 nach dem Sturz von Siliņa (JV). Bei der Wahl am 3.10.2026 siegte die AS haushoch: 41 von 100 Sitzen, gegen 17 für LPV, 15 für SV-AJ, 10 für NA, 10 für die Progresīvie und 7 für JV, während die ZZS erstmals seit 24 Jahren nicht in der Saeima vertreten ist. Am 3. November trat die neue Saeima zusammen und wählte Edvards Smiltēns (AS) erneut zum Präsidenten; die Regierung Kulbergs trat zurück und bleibt geschäftsführend im Amt. Am 4. November beauftragte Präsident Rinkēvičs Kulbergs förmlich mit der Regierungsbildung, Ziel ist ein neues Kabinett bis zum 18. November, was die AS selbst schon als optimistisch bezeichnet. Es wird keinen schriftlichen Koalitionsvertrag geben, sondern einen 'Reformplan': Die Szenarien sind AS-NA-JV, AS-NA oder eine AS-Minderheitsregierung mit externer Unterstützung durch LPV, die Šlesers weiterhin anbietet. Am 10. November stellte Kulbergs einen Sparplan vor (sofortige Überprüfung von 600 Millionen, Einsparungen von 3 Milliarden in vier Jahren, Überprüfung von über 200 Steuervergünstigungen) und kündigte am 11. die Verringerung der Zahl der Ministerien ab 2027 an; der Haushalt 2027 verschiebt sich auf Januar."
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
   "data": "2026-09",
   "fonte": "SKDS/LTV (4-16 set 2026, ultimo sondaggio pre-elettorale)",
   "partiti": [
    {
     "partito": "AS",
     "pct": 22.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SV-AJ",
     "pct": 14.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "LPV",
     "pct": 13.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Progresīvie",
     "pct": 10.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "NA",
     "pct": 8.7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "JV",
     "pct": 6.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "ZZS",
     "pct": 6.5,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "SKDS/LTV (4-16 Sep 2026, last pre-election poll)",
   "fonte_de": "SKDS/LTV (4.-16. Sept. 2026, letzte Umfrage vor der Wahl)"
  },
  "destra_principale": {
   "partito": "Latvija pirmajā vietā (LPV)",
   "leader": "Ainārs Šlesers",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 13.3,
   "pct_ultime_elezioni": 13.3,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "partner_trend": true,
   "coalizione": "centrodestra",
   "partner_coalizione": true,
   "commento_coalizione": "Il voto di ottobre 2026 ha consegnato ad AS una posizione dominante: la Lista Unita guiderà un governo di centrodestra con la nazional-conservatrice NA e JV. LPV di Šlesers e la populista SV-AJ sommano il 25% ma restano isolate: la destra radicale governa solo tramite NA come partner minore.",
   "partner_primo": true,
   "commento_coalizione_en": "The October 2026 vote handed AS a dominant position: the United List will lead a centre-right government with the national-conservative NA and JV. Šlesers's LPV and the populist SV-AJ together total 25% but remain isolated: the radical right governs only through NA as a junior partner.",
   "commento_coalizione_de": "Die Wahl vom Oktober 2026 hat AS eine dominante Position verschafft: Die Vereinigte Liste wird eine Mitte-rechts-Regierung mit der nationalkonservativen NA und JV führen. LPV von Šlesers und die populistische SV-AJ kommen zusammen auf 25 %, bleiben aber isoliert: Die radikale Rechte regiert nur über die NA als Juniorpartner mit."
  },
  "fonti": [
   "https://en.wikipedia.org/wiki/2026_Latvian_parliamentary_election",
   "https://eng.lsm.lv/article/politics/politics/06.10.2026-president-asks-kulbergs-to-form-next-latvian-government.a666382/",
   "https://politpro.eu/en/latvia",
   "https://diena.lv/raksts/latvija/politika/kulbergs-valdibas-veidosanas-sarunas-turpinas-ar-lpv",
   "https://bnn-news.com/politics/latvian-president-officially-tasks-kulbergs-with-forming-new-government-d3vktup",
   "https://eng.lsm.lv/article/politics/politics/10.11.2026-kulbergs-signals-austerity-intentions-with-lengthy-presentation.a671345/"
  ],
  "popolazione": 1.9,
  "ue": true,
  "nome_en": "Latvia",
  "nome_de": "Lettland",
  "transizione": {
   "data": "2026-12",
   "nota": "Formazione del governo dopo il voto del 3 ottobre 2026: Kulbergs (AS) incaricato il 4 novembre, obiettivo 18 novembre ma ritardo probabile; governo uscente in carica per gli affari correnti",
   "nota_en": "Government formation after the vote of 3 October 2026: Kulbergs (AS) tasked on 4 November, target 18 November but a delay is likely; outgoing government in office as caretaker",
   "nota_de": "Regierungsbildung nach der Wahl vom 3. Oktober 2026: Kulbergs (AS) am 4. November beauftragt, Ziel 18. November, Verzögerung aber wahrscheinlich; scheidende Regierung geschäftsführend im Amt"
  }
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
   "note": "A giugno 2026 i socialdemocratici hanno rotto con la populista Nemuno aušra; la premier Ruginienė si è dimessa e il leader LSDP Sinkevičius è stato insediato il 14/7 alla guida di una coalizione con maggioranza risicata (circa 76 seggi su 141). Il governo resta impopolare e i conservatori TS-LKD guidano i sondaggi. Il bilancio 2027 (deficit al 3,8% del PIL) è al Seimas con voto atteso a dicembre e Sinkevičius ha detto che 'deciderà il futuro del governo', mentre il partner DSVL chiede di giustificare il deficit e le associazioni imprenditoriali fanno campagna contro gli aumenti fiscali. Nello Spinter per Delfi del 23-30 ottobre il governo ha il 17,6% di giudizi positivi e Nemuno aušra scende dall'8,3% al 5% degli intervistati, dietro TS-LKD (16,4%) e LSDP (8,9%).",
   "note_en": "In June 2026 the Social Democrats broke with the populist Nemuno aušra; Prime Minister Ruginienė resigned and LSDP leader Sinkevičius was sworn in on 14 July at the head of a coalition with a slim majority (about 76 of 141 seats). The government remains unpopular and the conservative TS-LKD leads the polls. The 2027 budget (deficit of 3.8% of GDP) is before the Seimas with a vote expected in December and Sinkevičius has said it 'will decide the government's future', while coalition partner DSVL asks for the deficit to be justified and business associations campaign against the tax rises. In the Spinter poll for Delfi of 23-30 October the government has 17.6% positive ratings and Nemuno aušra falls from 8.3% to 5% of respondents, behind TS-LKD (16.4%) and the LSDP (8.9%).",
   "note_de": "Im Juni 2026 brachen die Sozialdemokraten mit der populistischen Nemuno aušra; Ministerpräsidentin Ruginienė trat zurück, und LSDP-Chef Sinkevičius wurde am 14.7. an die Spitze einer Koalition mit knapper Mehrheit (rund 76 von 141 Sitzen) vereidigt. Die Regierung bleibt unbeliebt, die konservative TS-LKD führt die Umfragen an. Der Haushalt 2027 (Defizit 3,8 % des BIP) liegt im Seimas, die Abstimmung wird im Dezember erwartet, und Sinkevičius sagte, sie werde 'über die Zukunft der Regierung entscheiden', während der Koalitionspartner DSVL eine Begründung des Defizits verlangt und die Wirtschaftsverbände gegen die Steuererhöhungen mobilisieren. Im Spinter für Delfi vom 23.-30. Oktober hat die Regierung 17,6 % positive Bewertungen, und Nemuno aušra fällt von 8,3 % auf 5 % der Befragten, hinter TS-LKD (16,4 %) und LSDP (8,9 %)."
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
   "note": "Abela (premier dal gennaio 2020) ha vinto le elezioni anticipate del 30/5/2026, quarta vittoria consecutiva del Labour. Maggioranza ridotta (42 seggi contro 37 del PN di Alex Borg) e vantaggio di voti quasi dimezzato rispetto al 2022. Nel primo sondaggio post-elettorale (MaltaToday, 11 ottobre 2026) PL e PN sono in pareggio statistico (48,2% contro 48,0%), con il Labour che perde soprattutto verso l'astensione; Abela resta avanti a Borg nella fiducia (44,4% contro 35,1%). Il bilancio 2027 (26 ottobre, con un bonus di 1.000 euro ai lavoratori) divide il Labour sulle misure restrittive per i lavoratori extra-UE, che il ministro Caruana definisce 'scolpite nella pietra'; il 10 novembre Abela ha difeso il ministro della Cultura Agius Galea, di cui gli artisti chiedono le dimissioni.",
   "note_en": "Abela (prime minister since January 2020) won the snap election of 30 May 2026, Labour's fourth consecutive victory. A reduced majority (42 seats against 37 for Alex Borg's PN) and a vote lead almost halved compared with 2022. In the first post-election poll (MaltaToday, 11 October 2026) PL and PN are in a statistical tie (48.2% against 48.0%), with Labour losing mainly to abstention; Abela stays ahead of Borg on trust (44.4% against 35.1%). The 2027 budget (26 October, with a EUR 1,000 bonus for workers) divides Labour over the restrictive measures for non-EU workers, which minister Caruana calls 'set in stone'; on 10 November Abela defended Culture Minister Agius Galea, whose resignation artists are demanding.",
   "note_de": "Abela (Premier seit Januar 2020) gewann die vorgezogene Wahl am 30.5.2026, der vierte Sieg von Labour in Folge. Verringerte Mehrheit (42 Sitze gegen 37 für die PN von Alex Borg) und ein gegenüber 2022 fast halbierter Stimmenvorsprung. In der ersten Umfrage nach der Wahl (MaltaToday, 11. Oktober 2026) liegen PL und PN statistisch gleichauf (48,2 % gegen 48,0 %), Labour verliert vor allem an die Nichtwähler; Abela liegt beim Vertrauen weiter vor Borg (44,4 % gegen 35,1 %). Der Haushalt 2027 (26. Oktober, mit einem Bonus von 1.000 Euro für Arbeitnehmer) spaltet Labour bei den restriktiven Maßnahmen für Nicht-EU-Arbeitskräfte, die Minister Caruana als 'in Stein gemeißelt' bezeichnet; am 10. November verteidigte Abela Kulturminister Agius Galea, dessen Rücktritt die Künstler fordern."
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
   "data": "2026-10",
   "fonte": "MaltaToday (22 set - 2 ott 2026)",
   "partiti": [
    {
     "partito": "PL",
     "pct": 48.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "PN",
     "pct": 48,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "MaltaToday (22 Sep - 2 Oct 2026)",
   "fonte_de": "MaltaToday (22. Sep. - 2. Okt. 2026)"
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
   "commento_coalizione": "Sistema bipartitico senza una destra radicale rilevante: il Labour ha appena rinnovato il mandato fino al 2031 ma a cinque mesi dal voto il suo vantaggio è già evaporato (pareggio PL-PN nel sondaggio di ottobre 2026); l'unica alternativa è il PN di centrodestra e non esiste alcuno scenario di governo per la destra nazionalista.",
   "commento_coalizione_en": "Two-party system without a relevant radical right: Labour has just renewed its mandate until 2031 but five months after the vote its lead has already evaporated (PL-PN tie in the October 2026 poll); the only alternative is the centre-right PN and there is no government scenario for the nationalist right.",
   "commento_coalizione_de": "Zweiparteiensystem ohne relevante radikale Rechte: Labour hat gerade sein Mandat bis 2031 erneuert, doch fünf Monate nach der Wahl ist sein Vorsprung bereits verflogen (Gleichstand PL-PN in der Umfrage vom Oktober 2026); die einzige Alternative ist die Mitte-rechts-PN, und es gibt kein Regierungsszenario für die nationalistische Rechte."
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
   "note": "Repubblica presidenziale senza primo ministro: il gabinetto è nominato dal presidente Christodoulides (indipendente, ex DISY). Dopo le legislative del 24/5/2026 EDEK e DIPA hanno perso tutti i seggi e il governo si regge in Parlamento solo su DIKO (8 seggi su 56). Nel sondaggio RAI per Alpha (21 settembre-5 ottobre, pubblicato l'8 novembre) il 64% è insoddisfatto di Christodoulides e il 59% ritiene che il paese vada nella direzione sbagliata. Per le presidenziali del 2028 DISY sceglierà il candidato con un voto degli iscritti il 28 novembre tra Averof Neophytou (54% tra i membri) e Giorgos Pamboridis, dopo il ritiro di Annita Demetriou; Christodoulides giudica 'prematuro' il dibattito sulla sua ricandidatura.",
   "note_en": "A presidential republic without a prime minister: the cabinet is appointed by President Christodoulides (independent, ex-DISY). After the parliamentary election of 24 May 2026 EDEK and DIPA lost all their seats and the government relies in Parliament only on DIKO (8 of 56 seats). In the RAI poll for Alpha (21 September-5 October, published 8 November) 64% are dissatisfied with Christodoulides and 59% think the country is heading in the wrong direction. For the 2028 presidential election DISY will choose its candidate in a members' vote on 28 November between Averof Neophytou (54% among members) and Giorgos Pamboridis, after Annita Demetriou withdrew; Christodoulides calls the debate on his own re-election bid 'premature'.",
   "note_de": "Präsidialrepublik ohne Premierminister: Das Kabinett wird von Präsident Christodoulides (parteilos, Ex-DISY) ernannt. Nach der Parlamentswahl vom 24.5.2026 verloren EDEK und DIPA alle Sitze, die Regierung stützt sich im Parlament nur auf DIKO (8 von 56 Sitzen). In der RAI-Umfrage für Alpha (21. September bis 5. Oktober, veröffentlicht am 8. November) sind 64 % mit Christodoulides unzufrieden, 59 % sehen das Land auf dem falschen Weg. Für die Präsidentschaftswahl 2028 wählt DISY ihren Kandidaten am 28. November in einer Mitgliederabstimmung zwischen Averof Neophytou (54 % unter den Mitgliedern) und Giorgos Pamboridis, nachdem Annita Demetriou zurückgezogen hat; Christodoulides nennt die Debatte über seine erneute Kandidatur 'verfrüht'."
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
   "coalizione": "centrodestra",
   "commento_coalizione": "Nel sistema presidenziale conta il voto del 2028: DISY è tornato primo partito e i partiti centristi che sostengono Christodoulides sono crollati, quindi il prossimo presidente verrebbe probabilmente dall'area di centrodestra. ELAM, terza forza all'11%, può pesare come ago della bilancia al ballottaggio ma non ha la massa per esprimere un presidente entro il 2030.",
   "commento_coalizione_en": "In the presidential system the 2028 vote is what counts: DISY is back as the largest party and the centrist parties backing Christodoulides have collapsed, so the next president would probably come from the centre-right camp. ELAM, the third force at 11%, can act as kingmaker in the run-off but lacks the critical mass to produce a president by 2030.",
   "commento_coalizione_de": "Im Präsidialsystem zählt die Wahl 2028: DISY ist wieder stärkste Partei, und die zentristischen Parteien, die Christodoulides stützen, sind eingebrochen; der nächste Präsident käme daher wahrscheinlich aus dem Mitte-rechts-Lager. ELAM, drittstärkste Kraft mit 11 %, kann in der Stichwahl als Zünglein an der Waage wirken, hat aber nicht das Gewicht, bis 2030 einen Präsidenten zu stellen."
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
