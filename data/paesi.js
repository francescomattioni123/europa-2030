// popolazione: milioni, Eurostat 1 gennaio 2025 (arrotondata); ue: membro dell'Unione.
// Dati politici per paese, aggiornati al 30 novembre 2026. Fonti per paese nel campo "fonti".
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
   "note": "Governo stabile al quarto anno; FdI al 28-29%. Novità del 2026: Futuro Nazionale di Vannacci (scissione dalla Lega) al 5-6%, che erode la Lega ma allarga l'area di destra. L'8 ottobre 2026 la Camera ha approvato in via definitiva la nuova legge elettorale (227 sì, 164 no); i ricorsi delle opposizioni (una trentina, via tribunali ordinari) arrivano alla prima udienza il 16 dicembre a Trento e una decisione della Consulta è attesa tra gennaio e febbraio 2027. La manovra 2027 (circa 26 miliardi) è in commissione Bilancio alla Camera con oltre 6.500 emendamenti: votazioni dal 3 dicembre, chiusura in commissione il 16, aula dal 18 e approvazione finale al Senato entro il 29 dicembre; Giorgetti difende il contributo di banche e assicurazioni (circa 5 miliardi) ed esclude un prelievo maggiore, mentre la Lega presenta emendamenti per un contributo aggiuntivo. Nel sondaggio SWG del 18-23 novembre FdI scende al 28,4% (-0,5 in due settimane), con Lega e Futuro Nazionale appaiati al 5,9% e il centrosinistra al 45% contro il 43,4% del centrodestra. I retroscena su un voto anticipato nella seconda metà di aprile 2027, legato all'esito alla Consulta, restano smentiti dalla linea di Meloni (fine legislatura).",
   "note_en": "Stable government in its fourth year; FdI at 28-29%. New in 2026: Vannacci's Futuro Nazionale (a split from the Lega) at 5-6%, eroding the Lega but widening the right-wing camp. On 8 October 2026 the Chamber gave final approval to the new electoral law (227 to 164); the opposition's appeals (around thirty, via ordinary courts) reach a first hearing on 16 December in Trento and a Constitutional Court ruling is expected between January and February 2027. The 2027 budget (about EUR 26 billion) is in the Chamber's Budget Committee with over 6,500 amendments: votes from 3 December, committee stage closing on the 16th, floor from the 18th and final approval in the Senate by 29 December; Giorgetti defends the contribution from banks and insurers (about EUR 5 billion) and rules out a larger levy, while the Lega tables amendments for an additional contribution. In the SWG poll of 18-23 November FdI slips to 28.4% (-0.5 in two weeks), with Lega and Futuro Nazionale level at 5.9% and the centre-left at 45% against 43.4% for the centre-right. Background reports of an early election in the second half of April 2027, tied to the Constitutional Court outcome, remain contradicted by Meloni's line (full term).",
   "note_de": "Stabile Regierung im vierten Jahr; FdI bei 28-29 %. Neu 2026: Vannaccis Futuro Nazionale (Abspaltung von der Lega) bei 5-6 %, die die Lega schwächt, aber das rechte Lager verbreitert. Am 8. Oktober 2026 verabschiedete die Abgeordnetenkammer endgültig das neue Wahlgesetz (227 zu 164); die Klagen der Opposition (rund dreißig, über ordentliche Gerichte) kommen am 16. Dezember in Trient zur ersten Anhörung, eine Entscheidung des Verfassungsgerichts wird zwischen Januar und Februar 2027 erwartet. Der Haushalt 2027 (rund 26 Milliarden Euro) liegt mit über 6.500 Änderungsanträgen im Haushaltsausschuss der Kammer: Abstimmungen ab dem 3. Dezember, Abschluss im Ausschuss am 16., Plenum ab dem 18. und endgültige Verabschiedung im Senat bis zum 29. Dezember; Giorgetti verteidigt den Beitrag von Banken und Versicherungen (rund 5 Milliarden) und schließt eine höhere Abgabe aus, während die Lega Änderungsanträge für einen Zusatzbeitrag einbringt. In der SWG-Umfrage vom 18.-23. November fällt FdI auf 28,4 % (-0,5 in zwei Wochen), Lega und Futuro Nazionale liegen gleichauf bei 5,9 % und Mitte-links bei 45 % gegenüber 43,4 % für Mitte-rechts. Hintergrundberichte über eine vorgezogene Wahl in der zweiten Aprilhälfte 2027, verknüpft mit dem Ausgang vor dem Verfassungsgericht, bleiben durch Melonis Linie (volle Legislaturperiode) dementiert."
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
   "fonte": "SWG per TgLa7 (18-23 novembre 2026)",
   "partiti": [
    {
     "partito": "FdI",
     "pct": 28.4,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "PD",
     "pct": 20.5,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "M5S",
     "pct": 12.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "FI",
     "pct": 7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "AVS",
     "pct": 6.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "Futuro Nazionale",
     "pct": 5.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lega",
     "pct": 5.9,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "SWG for TgLa7 (18-23 November 2026)",
   "fonte_de": "SWG für TgLa7 (18.-23. November 2026)"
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
   "note": "Governo Lecornu II (dal 10 ottobre 2025), di minoranza, sopravvive grazie alla non-censura del PS e ha usato il 49.3 per il bilancio 2026. Dopo la bocciatura all'unanimità (458-0) della parte entrate del bilancio 2027 all'Assemblée il 4 novembre, il Senato ha adottato il 29 novembre la propria versione delle entrate (194 sì, 119 no) rinunciando a tagliare l'abbattimento del 10% sulle pensioni e alleggerendo di 3 miliardi lo sforzo chiesto agli enti locali; il governo stima ora il deficit 2027 al 5,1% del PIL. L'esame delle spese inizia il 30 novembre con voto finale il 9 dicembre, poi la commissione mista. Sulla legge di bilancio della sicurezza sociale la commissione mista è fallita il 26 novembre e il testo torna all'Assemblée dal 7 dicembre. Lecornu, secondo la stampa, si orienta verso il 49.3 per approvare il bilancio in tempo: la sinistra promette la censura, il PS si dice pronto a votarla e il RN (Chenu) esclude di votare il bilancio senza chiudere alla censura; in alternativa restano le ordinanze o una legge speciale. Nei sondaggi presidenziali di novembre Le Pen è al 31-33% al primo turno (Ifop 32%, Elabe 33%, Harris 31%, OpinionWay 33%, Cluster17 28,5%), Mélenchon al 16-20%, mentre Philippe crolla all'8-10% e il sindaco di Cannes David Lisnard emerge come 'terzo uomo' al 8-12%; nei ballottaggi Le Pen batte Mélenchon 63-37 e 65-35. La Cassazione sulla sua ineleggibilità deciderà al più tardi all'inizio di aprile 2027.",
   "note_en": "Lecornu II government (since 10 October 2025), a minority government that survives thanks to the PS not censuring it and used article 49.3 for the 2026 budget. After the unanimous rejection (458-0) of the revenue part of the 2027 budget in the National Assembly on 4 November, the Senate adopted its own version of the revenue side on 29 November (194 to 119), dropping the cut to the 10% pension allowance and easing by EUR 3 billion the effort asked of local authorities; the government now forecasts the 2027 deficit at 5.1% of GDP. Examination of spending starts on 30 November with a final vote on 9 December, then the joint committee. On the social-security budget the joint committee failed on 26 November and the text returns to the Assembly from 7 December. According to the press Lecornu is leaning towards 49.3 to pass the budget on time: the left promises censure, the PS says it is ready to vote for it and the RN (Chenu) rules out voting for the budget without ruling out censure; ordinances or a special law remain the fallback. In November presidential polls Le Pen is at 31-33% in the first round (Ifop 32%, Elabe 33%, Harris 31%, OpinionWay 33%, Cluster17 28.5%), Mélenchon at 16-20%, while Philippe collapses to 8-10% and Cannes mayor David Lisnard emerges as the 'third man' at 8-12%; in run-offs Le Pen beats Mélenchon 63-37 and 65-35. The Court of Cassation will rule on her ineligibility by early April 2027 at the latest.",
   "note_de": "Regierung Lecornu II (seit 10. Oktober 2025), eine Minderheitsregierung, die dank des Verzichts der PS auf ein Misstrauensvotum überlebt und für den Haushalt 2026 den Artikel 49.3 nutzte. Nach der einstimmigen Ablehnung (458-0) des Einnahmenteils des Haushalts 2027 in der Nationalversammlung am 4. November nahm der Senat am 29. November seine eigene Fassung der Einnahmen an (194 zu 119), verzichtete auf die Kürzung des Rentenfreibetrags von 10 % und senkte den von den Kommunen verlangten Beitrag um 3 Milliarden; die Regierung schätzt das Defizit 2027 nun auf 5,1 % des BIP. Die Beratung der Ausgaben beginnt am 30. November mit Schlussabstimmung am 9. Dezember, danach der Vermittlungsausschuss. Beim Sozialversicherungshaushalt scheiterte der Vermittlungsausschuss am 26. November, der Text geht ab dem 7. Dezember zurück in die Nationalversammlung. Lecornu neigt laut Presse zum 49.3, um den Haushalt rechtzeitig zu verabschieden: Die Linke kündigt ein Misstrauensvotum an, die PS erklärt sich bereit, dafür zu stimmen, und der RN (Chenu) schließt eine Zustimmung zum Haushalt aus, ohne das Misstrauensvotum auszuschließen; als Alternativen bleiben Verordnungen oder ein Sondergesetz. In den Präsidentschaftsumfragen vom November liegt Le Pen im ersten Wahlgang bei 31-33 % (Ifop 32 %, Elabe 33 %, Harris 31 %, OpinionWay 33 %, Cluster17 28,5 %), Mélenchon bei 16-20 %, während Philippe auf 8-10 % einbricht und der Bürgermeister von Cannes David Lisnard als 'dritter Mann' mit 8-12 % aufsteigt; in den Stichwahlen schlägt Le Pen Mélenchon 63-37 und 65-35. Der Kassationshof entscheidet über ihre Unwählbarkeit spätestens Anfang April 2027."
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
   "commento_coalizione": "Con il RN al 35% e Le Pen al 31-33% al primo turno delle presidenziali (vincente in ogni ballottaggio testato), la destra nazionalista è la favorita per guidare esecutivo ed Eliseo nel 2027; il fronte repubblicano è indebolito, Philippe è crollato sotto il 10% e il RN potrebbe governare da solo o con parte di LR.",
   "commento_coalizione_en": "With the RN at 35% and Le Pen at 31-33% in the first round of the presidential election (winning every run-off tested), the nationalist right is the favourite to lead both the executive and the Élysée in 2027; the republican front is weakened, Philippe has collapsed below 10% and the RN could govern alone or with part of LR.",
   "commento_coalizione_de": "Mit dem RN bei 35 % und Le Pen bei 31-33 % im ersten Wahlgang der Präsidentschaftswahl (Siegerin in jeder getesteten Stichwahl) ist die nationalistische Rechte Favoritin für Regierung und Élysée 2027; die republikanische Front ist geschwächt, Philippe ist unter 10 % eingebrochen und der RN könnte allein oder mit einem Teil der LR regieren."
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
   "note": "Grande coalizione nero-rossa molto impopolare (86% di insoddisfatti in Forsa a novembre 2026) e logorata da liti su sanità, fisco e pensioni. Il 12 ottobre 2026 la ministra del Lavoro e co-presidente SPD Bärbel Bas si è dimessa da entrambe le cariche; la SPD rinnoverà l'intera dirigenza al congresso del 16-17 gennaio 2027 a Brema. Dopo tre settimane di trattative a oltranza, il 27 novembre il Bundestag ha approvato il bilancio 2027 con 316 sì e 260 no: 555,9 miliardi di spesa e 123 miliardi di nuovo debito nel bilancio ordinario (circa 210 con i fondi speciali), con la legge di accompagnamento che riduce l'imposta sull'elettricità al minimo UE per le famiglie dal 2027 e introduce una tassa sulle bevande zuccherate dal 2028; Merz lo definisce 'sostenibile', Klingbeil 'impegnativo'. Merz esclude elezioni anticipate. L'AfD resta stabilmente prima: 28% in INSA (23-27 novembre), Forschungsgruppe Wahlen e Verian, 26% in Forsa e Allensbach, 29% in YouGov, con la Union al 19-22%.",
   "note_en": "Deeply unpopular black-red grand coalition (86% dissatisfied in Forsa in November 2026), worn down by rows over health, tax and pensions. On 12 October 2026 Labour Minister and SPD co-leader Bärbel Bas resigned from both posts; the SPD will renew its entire leadership at the congress of 16-17 January 2027 in Bremen. After three weeks of marathon talks, on 27 November the Bundestag passed the 2027 budget by 316 votes to 260: EUR 555.9 billion in spending and EUR 123 billion of new core borrowing (about 210 including the special funds), with an accompanying law cutting electricity tax to the EU minimum for households from 2027 and introducing a sugary-drinks tax from 2028; Merz called it 'defensible', Klingbeil 'challenging'. Merz rules out a snap election. The AfD remains firmly first: 28% in INSA (23-27 November), Forschungsgruppe Wahlen and Verian, 26% in Forsa and Allensbach, 29% in YouGov, with the Union at 19-22%.",
   "note_de": "Sehr unbeliebte schwarz-rote Große Koalition (86 % Unzufriedene bei Forsa im November 2026), zermürbt von Streit über Gesundheit, Steuern und Rente. Am 12. Oktober 2026 trat Arbeitsministerin und SPD-Co-Vorsitzende Bärbel Bas von beiden Ämtern zurück; die SPD erneuert ihre gesamte Führung auf dem Parteitag am 16.-17. Januar 2027 in Bremen. Nach drei Wochen Dauerverhandlungen verabschiedete der Bundestag am 27. November den Haushalt 2027 mit 316 Ja- und 260 Nein-Stimmen: 555,9 Milliarden Euro Ausgaben und 123 Milliarden neue Schulden im Kernhaushalt (rund 210 mit den Sondervermögen), dazu das Begleitgesetz mit der Senkung der Stromsteuer auf das EU-Minimum für Haushalte ab 2027 und einer Zuckersteuer auf Getränke ab 2028; Merz nennt ihn 'vertretbar', Klingbeil 'herausfordernd'. Merz schließt Neuwahlen aus. Die AfD bleibt stabil vorn: 28 % bei INSA (23.-27. November), Forschungsgruppe Wahlen und Verian, 26 % bei Forsa und Allensbach, 29 % bei YouGov, die Union bei 19-22 %."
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
   "fonte": "INSA per Bild am Sonntag (23-27 novembre 2026)",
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
     "pct": 14,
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
   "fonte_en": "INSA for Bild am Sonntag (23-27 November 2026)",
   "fonte_de": "INSA für Bild am Sonntag (23.-27. November 2026)"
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
   "nota": "Coalizione Merz senza maggioranza nei sondaggi e con l'86% di insoddisfatti: il bilancio 2027 è passato, ma una crisi prima della scadenza del 2029 resta lo sbocco più probabile.",
   "nota_en": "The Merz coalition has no majority in the polls and 86% dissatisfied: the 2027 budget passed, but a crisis before the 2029 end of term remains the most likely outcome.",
   "nota_de": "Koalition Merz ohne Mehrheit in den Umfragen und mit 86 % Unzufriedenen: Der Haushalt 2027 ist verabschiedet, doch eine Krise vor dem regulären Ende 2029 bleibt der wahrscheinlichste Ausgang."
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
   "note": "Alle elezioni anticipate del 29 novembre 2026 (affluenza più alta dal 1982) il PP di Feijóo ha vinto con il 32,5% e 132 seggi (-5 rispetto al 2023), il PSOE di Sánchez è sceso al 28,9% e 116 seggi (-5), Vox è salito dal 12,4% al 16,1% e da 33 a 52 seggi, mentre il Frente Amplio di Colau (erede di Sumar) si è fermato al 5,1% e 10 seggi e Podemos, in corsa da solo, non ha eletto nessuno; ERC 11 seggi, EH Bildu 7, Junts 5, PNV 3, BNG 3, Adelante Andalucía 4, Compromís 3, UPN 2. PP e Vox sommano 184 seggi (186 con UPN), sopra la maggioranza assoluta di 176, e il PP ha la maggioranza assoluta al Senato. Feijóo ha rivendicato il diritto a governare ('gestione, non rivincita') e ha annunciato che negozierà con Vox; Abascal ha parlato di 'missione compiuta' e si è detto decisivo per portare Feijóo alla Moncloa; Sánchez ha riconosciuto la sconfitta ('una notte triste per il paese') e porta il PSOE all'opposizione. Il CIS aveva dato il PSOE avanti di quasi dieci punti (34,4% contro 24,7%) fino a due settimane dal voto. Sánchez resta in carica per gli affari correnti: scrutinio definitivo il 4-7 dicembre, Cortes insediate il 23 dicembre 2026, poi consultazioni del re e investitura di Feijóo, realisticamente a gennaio 2027.",
   "note_en": "In the snap election of 29 November 2026 (highest turnout since 1982) Feijóo's PP won with 32.5% and 132 seats (-5 on 2023), Sánchez's PSOE fell to 28.9% and 116 seats (-5), Vox rose from 12.4% to 16.1% and from 33 to 52 seats, while Colau's Frente Amplio (Sumar's successor) stopped at 5.1% and 10 seats and Podemos, running alone, won nothing; ERC 11 seats, EH Bildu 7, Junts 5, PNV 3, BNG 3, Adelante Andalucía 4, Compromís 3, UPN 2. PP and Vox add up to 184 seats (186 with UPN), above the absolute majority of 176, and the PP holds an absolute majority in the Senate. Feijóo claimed the right to govern ('management, not revenge') and announced he will negotiate with Vox; Abascal spoke of 'mission accomplished' and said Vox is decisive in taking Feijóo to the Moncloa; Sánchez conceded ('a sad night for the country') and takes the PSOE into opposition. The CIS had put the PSOE almost ten points ahead (34.4% to 24.7%) as late as two weeks before the vote. Sánchez stays on as caretaker: final count on 4-7 December, the Cortes convene on 23 December 2026, then the King's consultations and Feijóo's investiture, realistically in January 2027.",
   "note_de": "Bei der vorgezogenen Wahl am 29. November 2026 (höchste Beteiligung seit 1982) gewann Feijóos PP mit 32,5 % und 132 Sitzen (-5 gegenüber 2023), Sánchez' PSOE fiel auf 28,9 % und 116 Sitze (-5), Vox stieg von 12,4 % auf 16,1 % und von 33 auf 52 Sitze, während Colaus Frente Amplio (Nachfolger von Sumar) bei 5,1 % und 10 Sitzen blieb und Podemos, allein angetreten, leer ausging; ERC 11 Sitze, EH Bildu 7, Junts 5, PNV 3, BNG 3, Adelante Andalucía 4, Compromís 3, UPN 2. PP und Vox kommen zusammen auf 184 Sitze (186 mit UPN), über der absoluten Mehrheit von 176, und die PP hat die absolute Mehrheit im Senat. Feijóo beanspruchte das Recht zu regieren ('Verwaltung, keine Rache') und kündigte Verhandlungen mit Vox an; Abascal sprach von 'Mission erfüllt' und nannte Vox entscheidend, um Feijóo in die Moncloa zu bringen; Sánchez räumte die Niederlage ein ('eine traurige Nacht für das Land') und führt die PSOE in die Opposition. Das CIS hatte die PSOE noch zwei Wochen vor der Wahl fast zehn Punkte vorn gesehen (34,4 % zu 24,7 %). Sánchez bleibt geschäftsführend im Amt: endgültige Auszählung am 4.-7. Dezember, Konstituierung der Cortes am 23. Dezember 2026, dann Konsultationen des Königs und Investitur Feijóos, realistisch im Januar 2027."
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
   "fonte": "Risultati delle elezioni del 29 novembre 2026 (scrutinio provvisorio; nessun sondaggio successivo)",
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
   "fonte_en": "Results of the election of 29 November 2026 (provisional count; no later poll)",
   "fonte_de": "Ergebnisse der Wahl vom 29. November 2026 (vorläufige Auszählung; keine spätere Umfrage)"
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
   "commento_coalizione": "Il voto del 29 novembre 2026 ha dato a PP e Vox 184 seggi su 350 (186 con UPN): il prossimo governo sarà guidato da Feijóo con Vox come partner di coalizione o appoggio esterno, investitura attesa a gennaio 2027. Vox, salito al 16,1% e a 52 seggi (+19) ma sotto il 18-19% dei sondaggi, detta le condizioni (priorità nazionale, 'remigrazione', tasse) ma resta junior partner; difficile che guidi da solo l'esecutivo entro il 2030.",
   "partner_primo": true,
   "commento_coalizione_en": "The vote of 29 November 2026 gave PP and Vox 184 of 350 seats (186 with UPN): the next government will be led by Feijóo with Vox as coalition partner or external support, with the investiture expected in January 2027. Vox, up to 16.1% and 52 seats (+19) but below the 18-19% of the polls, sets the conditions (national priority, 'remigration', taxes) but remains the junior partner; it is unlikely to lead the executive on its own by 2030.",
   "commento_coalizione_de": "Die Wahl vom 29. November 2026 brachte PP und Vox 184 von 350 Sitzen (186 mit UPN): Die nächste Regierung führt Feijóo mit Vox als Koalitionspartner oder externer Stütze, Investitur im Januar 2027 erwartet. Vox, auf 16,1 % und 52 Sitze (+19) gestiegen, aber unter den 18-19 % der Umfragen, stellt die Bedingungen (nationale Priorität, 'Remigration', Steuern), bleibt aber Juniorpartner; dass sie bis 2030 allein die Regierung führt, ist unwahrscheinlich."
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
   "nota": "Dopo il voto del 29 novembre 2026 Sánchez resta in carica per gli affari correnti; Cortes insediate il 23 dicembre, investitura di Feijóo (PP, con Vox) attesa a gennaio 2027",
   "nota_en": "After the vote of 29 November 2026 Sánchez stays on as caretaker; the Cortes convene on 23 December, Feijóo's investiture (PP, with Vox) expected in January 2027",
   "nota_de": "Nach der Wahl vom 29. November 2026 bleibt Sánchez geschäftsführend im Amt; Konstituierung der Cortes am 23. Dezember, Investitur Feijóos (PP, mit Vox) im Januar 2027 erwartet"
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
   "note": "Burnham ha sostituito Starmer il 20 luglio 2026 dopo le sue dimissioni (eletto leader senza avversari); ha rimosso Reeves e dato una svolta sociale. Il 'Burnham bounce' ha riportato il Labour davanti a Reform UK, indebolito anche dallo scandalo della donazione a Farage. Al vertice Regno Unito-UE di Bruxelles del 20 novembre 2026 sono stati chiusi tre accordi: l'intesa sanitaria e fitosanitaria sull'agroalimentare (applicazione dal 2028, con allineamento dinamico), il collegamento dei sistemi ETS con esenzione reciproca dai dazi alla frontiera sul carbonio e un programma di mobilità giovanile da 100.000 persone per parte fino a tre anni, mentre la questione delle tasse universitarie è rinviata di sei mesi; secondo il Tesoro vale fino allo 0,5% di PIL entro il 2040. Farage attacca l'accordo ('avanti con Farage o indietro con Burnham') e promette di riportare la battaglia sulla Brexit in tutto il paese. Nel tracker YouGov del 22-23 novembre il Labour è al 25%, Conservatori e Reform appaiati al 22%, Lib Dem 12%, Verdi 10%; More in Common (13-15 novembre) dà Reform al 19%, minimo da oltre due anni, con il Labour al 29%.",
   "note_en": "Burnham replaced Starmer on 20 July 2026 after his resignation (elected leader unopposed); he removed Reeves and shifted the government leftwards. The 'Burnham bounce' put Labour back ahead of Reform UK, which was also weakened by the Farage donation scandal. At the UK-EU summit in Brussels on 20 November 2026 three agreements were concluded: the sanitary and phytosanitary deal on agri-food (to apply from 2028, with dynamic alignment), the linking of the two ETS schemes with mutual exemption from carbon border levies and a youth mobility scheme of 100,000 people each way for up to three years, while the tuition-fee question is deferred by six months; the Treasury puts the gain at up to 0.5% of GDP by 2040. Farage attacks the deal ('forwards with Farage or backwards with Burnham') and vows to take the Brexit fight nationwide. In the YouGov tracker of 22-23 November Labour is at 25%, Conservatives and Reform tied at 22%, Lib Dems 12%, Greens 10%; More in Common (13-15 November) has Reform at 19%, its lowest in over two years, with Labour at 29%.",
   "note_de": "Burnham ersetzte Starmer am 20. Juli 2026 nach dessen Rücktritt (ohne Gegenkandidaten zum Parteichef gewählt); er entließ Reeves und schwenkte sozialpolitisch um. Der 'Burnham-Bounce' brachte Labour wieder vor Reform UK, das auch durch den Spendenskandal um Farage geschwächt ist. Beim britisch-europäischen Gipfel in Brüssel am 20. November 2026 wurden drei Abkommen geschlossen: das sanitäre und phytosanitäre Abkommen für Agrar- und Lebensmittel (Anwendung ab 2028, mit dynamischer Angleichung), die Verknüpfung der beiden Emissionshandelssysteme mit gegenseitiger Befreiung vom CO2-Grenzausgleich und ein Jugendmobilitätsprogramm für 100.000 Personen je Seite für bis zu drei Jahre, während die Frage der Studiengebühren um sechs Monate verschoben wurde; das Finanzministerium rechnet mit bis zu 0,5 % BIP bis 2040. Farage attackiert das Abkommen ('vorwärts mit Farage oder rückwärts mit Burnham') und verspricht, den Brexit-Kampf ins ganze Land zu tragen. Im YouGov-Tracker vom 22.-23. November liegt Labour bei 25 %, Konservative und Reform gleichauf bei 22 %, Lib Dems 12 %, Grüne 10 %; More in Common (13.-15. November) sieht Reform bei 19 %, dem tiefsten Wert seit über zwei Jahren, Labour bei 29 %."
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
   "fonte": "YouGov per The Times e Sky News (22-23 novembre 2026)",
   "partiti": [
    {
     "partito": "Labour",
     "pct": 25,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Conservative",
     "pct": 22,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Reform UK",
     "pct": 22,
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
     "famiglia": "sinistra"
    },
    {
     "partito": "SNP",
     "pct": 2,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "YouGov for The Times and Sky News (22-23 November 2026)",
   "fonte_de": "YouGov für The Times und Sky News (22.-23. November 2026)"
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
   "commento_coalizione": "Assunzione editoriale della piattaforma: Reform UK vince le elezioni del 2029. Nei sondaggi di fine novembre 2026 Reform è tra il 19% e il 22% (YouGov 22-23 novembre: Labour 25%, Tory 22%, Reform 22%; More in Common: Reform 19%, Labour 29%), dopo aver guidato per oltre un anno sopra il 30%: qui si assume che torni a quei livelli e che il maggioritario trasformi il plateau in una maggioranza di seggi per Farage.",
   "primo": "destra_nazionalista",
   "commento_coalizione_en": "Editorial assumption of the platform: Reform UK wins the 2029 election. In late-November 2026 polls Reform is between 19% and 22% (YouGov 22-23 November: Labour 25%, Tories 22%, Reform 22%; More in Common: Reform 19%, Labour 29%), after leading for over a year above 30%: here it is assumed that it returns to those levels and that first-past-the-post turns the plateau into a seat majority for Farage.",
   "commento_coalizione_de": "Redaktionelle Annahme der Plattform: Reform UK gewinnt die Wahl 2029. In den Umfragen von Ende November 2026 liegt Reform zwischen 19 % und 22 % (YouGov 22.-23. November: Labour 25 %, Tories 22 %, Reform 22 %; More in Common: Reform 19 %, Labour 29 %), nachdem die Partei über ein Jahr lang mit über 30 % geführt hatte: Hier wird angenommen, dass sie zu diesen Werten zurückkehrt und das Mehrheitswahlrecht das Plateau in eine Sitzmehrheit für Farage verwandelt."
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
   "note": "Primo gabinetto di minoranza dal 1945 (66 seggi su 150), insediato il 23 febbraio 2026 dopo quattro mesi di formazione; cerca maggioranze variabili. Il 12 novembre il pacchetto fiscale 2027 è passato alla Camera per 76 voti a 74 grazie all'accordo di D66 e CDA con PRO e Volt, ma con il voto contrario della VVD, partner di coalizione: il 13 novembre Yeşilgöz ha definito il gabinetto di minoranza un 'esperimento fallito' e dopo due giorni di colloqui di crisi (14-15 novembre, a De Zwaluwenberg) il 17 novembre Jetten, Yeşilgöz e Van den Brink hanno annunciato che il governo prosegue, con la fiducia 'ripristinata' e l'incarico a Sybrand Buma di studiare come far funzionare meglio un gabinetto di minoranza. Il gruppo VVD al Senato ha poi annunciato il voto favorevole al pacchetto, che la Prima Camera discute il 7-8 dicembre con voto il 15 dicembre. Nei sondaggi di fine novembre la coalizione vale 38-43 seggi: Verian (20-23 novembre) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11; Peil.nl (20 novembre) PRO 31, PVV 22, JA21 18; per Ipsos I&O il 43% giudica fallito l'esperimento del governo di minoranza.",
   "note_en": "First minority cabinet since 1945 (66 of 150 seats), sworn in on 23 February 2026 after four months of formation; it seeks shifting majorities. On 12 November the 2027 tax package passed the House by 76 votes to 74 thanks to a deal between D66 and CDA with PRO and Volt, but with the VVD, a coalition partner, voting against: on 13 November Yeşilgöz called the minority cabinet a 'failed experiment' and after two days of crisis talks (14-15 November, at De Zwaluwenberg) Jetten, Yeşilgöz and Van den Brink announced on 17 November that the government continues, with trust 'restored' and Sybrand Buma tasked with studying how a minority cabinet can work better. The VVD group in the Senate then announced it will back the package, which the Senate debates on 7-8 December with a vote on 15 December. In late-November polls the coalition is worth 38-43 seats: Verian (20-23 November) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11; Peil.nl (20 November) PRO 31, PVV 22, JA21 18; for Ipsos I&O, 43% consider the minority-government experiment a failure.",
   "note_de": "Erstes Minderheitskabinett seit 1945 (66 von 150 Sitzen), am 23. Februar 2026 nach vier Monaten Regierungsbildung vereidigt; es sucht wechselnde Mehrheiten. Am 12. November passierte das Steuerpaket 2027 die Zweite Kammer mit 76 zu 74 Stimmen dank einer Einigung von D66 und CDA mit PRO und Volt, aber gegen die Stimmen des Koalitionspartners VVD: Am 13. November nannte Yeşilgöz das Minderheitskabinett ein 'gescheitertes Experiment', und nach zwei Tagen Krisengesprächen (14.-15. November in De Zwaluwenberg) verkündeten Jetten, Yeşilgöz und Van den Brink am 17. November, dass die Regierung weitermacht, mit 'wiederhergestelltem' Vertrauen und dem Auftrag an Sybrand Buma zu prüfen, wie ein Minderheitskabinett besser funktionieren kann. Die VVD-Fraktion im Senat kündigte danach ihre Zustimmung zum Paket an, das die Erste Kammer am 7.-8. Dezember berät und am 15. Dezember abstimmt. In den Umfragen von Ende November kommt die Koalition auf 38-43 Sitze: Verian (20.-23. November) PRO 29, PVV 21, JA21 16, D66 15, VVD 14, CDA 14, FvD 11; Peil.nl (20. November) PRO 31, PVV 22, JA21 18; laut Ipsos I&O halten 43 % das Experiment der Minderheitsregierung für gescheitert."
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
   "note": "Coalizione 'Arizona' di maggioranza impegnata in austerità e riforme (pensioni, lavoro) contestate dai sindacati. In autunno 2026 è entrata in crisi sul bilancio: dopo due scioperi nazionali, il ritiro dell'aumento generale dell'IVA e il fallimento del 'kern' nella notte del 1° novembre (obiettivo: 10 miliardi di risparmi entro il 2029), il 2 novembre De Wever ha presentato al re Filippo le dimissioni del governo, respinte il 6 novembre con l'impegno dei cinque presidenti di partito a fare concessioni. I negoziati ripresi non hanno però prodotto l'accordo: il 23 novembre il 'kern' si è sciolto senza intesa, con quattro partiti su cinque d'accordo e Vooruit contrario, e De Wever è tornato dal re fissando al 31 dicembre 2026 il termine per il bilancio 2027, oltre il quale il governo sarebbe finito. Il 25 novembre Rousseau (Vooruit) ha chiesto garanzie su un 'contributo dei milionari' e sulla difesa dell'indicizzazione, dicendosi leale all'accordo di governo 'finché non c'è una maggioranza alternativa' ma minacciando di non partecipare alla riunione dei presidenti del 30 novembre; gli analisti evocano tre scenari: rinegoziare, sostituire Vooruit o elezioni anticipate. I 'dodicesimi provvisori' per i primi mesi del 2027 sono confermati. De Wever resta popolare e N-VA è l'unico partito di governo premiato nei sondaggi, mentre il Vlaams Belang lo supera in diverse rilevazioni fiamminghe.",
   "note_en": "Majority 'Arizona' coalition committed to austerity and reforms (pensions, labour) contested by the unions. In autumn 2026 it ran into a budget crisis: after two national strikes, the withdrawal of the general VAT increase and the collapse of the 'kern' on the night of 1 November (target: EUR 10 billion of savings by 2029), on 2 November De Wever tendered the government's resignation to King Philippe, who rejected it on 6 November after the five party leaders pledged concessions. The resumed talks produced no deal: on 23 November the 'kern' broke up without agreement, with four of the five parties on board and Vooruit against, and De Wever went back to the King, setting 31 December 2026 as the deadline for a 2027 budget, beyond which the government would be finished. On 25 November Rousseau (Vooruit) demanded guarantees on a 'millionaires' contribution' and on protecting wage indexation, saying Vooruit stays loyal to the coalition agreement 'as long as there is no alternative majority' but threatening to skip the party leaders' meeting of 30 November; analysts outline three scenarios: renegotiate, replace Vooruit or early elections. 'Provisional twelfths' for the first months of 2027 are confirmed. De Wever remains popular and the N-VA is the only governing party gaining in the polls, while Vlaams Belang overtakes it in several Flemish surveys.",
   "note_de": "Mehrheitskoalition 'Arizona', die auf Sparkurs und von den Gewerkschaften bekämpfte Reformen (Renten, Arbeit) setzt. Im Herbst 2026 geriet sie in eine Haushaltskrise: Nach zwei landesweiten Streiks, der Rücknahme der allgemeinen Mehrwertsteuererhöhung und dem Scheitern des 'Kern' in der Nacht zum 1. November (Ziel: 10 Milliarden Euro Einsparungen bis 2029) reichte De Wever am 2. November bei König Philippe den Rücktritt der Regierung ein, den dieser am 6. November nach der Zusage von Zugeständnissen der fünf Parteichefs ablehnte. Die wieder aufgenommenen Verhandlungen brachten jedoch keine Einigung: Am 23. November löste sich der 'Kern' ohne Ergebnis auf, vier von fünf Parteien waren einig, Vooruit dagegen, und De Wever ging erneut zum König und setzte den 31. Dezember 2026 als Frist für den Haushalt 2027, nach der die Regierung am Ende wäre. Am 25. November forderte Rousseau (Vooruit) Garantien für einen 'Millionärsbeitrag' und den Schutz der Lohnindexierung, erklärte Vooruit loyal zum Koalitionsvertrag, 'solange es keine alternative Mehrheit gibt', drohte aber, dem Parteichef-Treffen am 30. November fernzubleiben; Beobachter nennen drei Szenarien: nachverhandeln, Vooruit ersetzen oder Neuwahlen. Die 'vorläufigen Zwölftel' für die ersten Monate 2027 sind bestätigt. De Wever bleibt beliebt und die N-VA ist die einzige Regierungspartei mit Zugewinnen in den Umfragen, während der Vlaams Belang sie in mehreren flämischen Erhebungen überholt."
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
   "note": "Scadenza fissa quinquennale (giugno 2029, insieme a regionali ed europee). Dimissioni del governo respinte dal re il 6 novembre 2026; dopo il nuovo fallimento del 23 novembre De Wever ha fissato al 31 dicembre il termine per il bilancio 2027: senza accordo il governo cade e un voto anticipato nel 2027 diventa possibile.",
   "note_en": "Fixed five-year term (June 2029, together with regional and European elections). The government's resignation was rejected by the King on 6 November 2026; after the renewed failure of 23 November De Wever set 31 December as the deadline for the 2027 budget: without a deal the government falls and an early election in 2027 becomes possible.",
   "note_de": "Feste fünfjährige Legislaturperiode (Juni 2029, zusammen mit Regional- und Europawahlen). Der Rücktritt der Regierung wurde vom König am 6. November 2026 abgelehnt; nach dem erneuten Scheitern am 23. November setzte De Wever den 31. Dezember als Frist für den Haushalt 2027: Ohne Einigung stürzt die Regierung und eine Neuwahl 2027 wird möglich."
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
   "note": "Coalizione tripartita nero-rosso-rosa in forte difficoltà: FPÖ al 39-40% e coalizione al 42% nei sondaggi. Dopo il ritiro annunciato da Babler, l'8 ottobre 2026 la SPÖ ha nominato Holzleitner e Kucher co-presidenti ad interim; Marterbauer dovrebbe diventare vicecancelliere a inizio 2027, salute permettendo, e il congresso straordinario non si terrà prima di fine marzo-inizio aprile 2027, con Kucher favorito se Marterbauer rinuncia alla presidenza. Il 15 ottobre il Nationalrat ha respinto la mozione di sfiducia della FPÖ; Stocker esclude elezioni anticipate e insiste che la coalizione 'funziona', mentre la FPÖ chiede le sue dimissioni e Kickl definisce 'possibile' un voto anticipato nel 2027. Nella Lazarsfeld del 16-25 novembre la FPÖ è al 39% (40% nelle due rilevazioni precedenti), la ÖVP scende al 19% e la SPÖ risale al 17% dal minimo storico del 14%.",
   "note_en": "Three-party black-red-pink coalition in deep trouble: FPÖ at 39-40% and the coalition at 42% in the polls. After Babler's announced withdrawal, on 8 October 2026 the SPÖ appointed Holzleitner and Kucher as interim co-leaders; Marterbauer is due to become vice-chancellor in early 2027, health permitting, and the special congress will not be held before late March or early April 2027, with Kucher the favourite if Marterbauer declines the party chair. On 15 October the Nationalrat rejected the FPÖ's no-confidence motion; Stocker rules out a snap election and insists the coalition 'works', while the FPÖ demands his resignation and Kickl calls a snap election in 2027 'possible'. In the Lazarsfeld poll of 16-25 November the FPÖ is at 39% (40% in the two previous waves), the ÖVP falls to 19% and the SPÖ recovers to 17% from its all-time low of 14%.",
   "note_de": "Schwarz-rot-pinke Dreierkoalition in großen Schwierigkeiten: FPÖ bei 39-40 % und Koalition bei 42 % in den Umfragen. Nach dem angekündigten Rückzug Bablers ernannte die SPÖ am 8. Oktober 2026 Holzleitner und Kucher zu interimistischen Co-Vorsitzenden; Marterbauer soll Anfang 2027 Vizekanzler werden, sofern seine Gesundheit es erlaubt, und der Sonderparteitag findet nicht vor Ende März/Anfang April 2027 statt, mit Kucher als Favorit, falls Marterbauer auf den Parteivorsitz verzichtet. Am 15. Oktober lehnte der Nationalrat den Misstrauensantrag der FPÖ ab; Stocker schließt Neuwahlen aus und beharrt darauf, dass die Koalition 'funktioniert', während die FPÖ seinen Rücktritt fordert und Kickl eine Neuwahl 2027 für 'möglich' hält. In der Lazarsfeld-Umfrage vom 16.-25. November liegt die FPÖ bei 39 % (40 % in den beiden Wellen davor), die ÖVP fällt auf 19 % und die SPÖ erholt sich vom historischen Tief von 14 % auf 17 %."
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
   "fonte": "Lazarsfeld per oe24 (16-25 novembre 2026)",
   "partiti": [
    {
     "partito": "FPÖ",
     "pct": 39,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "ÖVP",
     "pct": 19,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPÖ",
     "pct": 17,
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
     "pct": 3,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "Lazarsfeld for oe24 (16-25 November 2026)",
   "fonte_de": "Lazarsfeld für oe24 (16.-25. November 2026)"
  },
  "destra_principale": {
   "partito": "FPÖ",
   "leader": "Herbert Kickl",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 39,
   "pct_ultime_elezioni": 28.8,
   "trend": "stabile"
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
   "note": "Coalizione pro-UE di Tusk a un anno dal voto del 2027, con il presidente Karol Nawrocki (area PiS) che usa il veto a raffica: il 13 novembre ha bloccato la legge sul blocco dei contenuti illegali online (attuazione del DSA), il 27 novembre la riforma delle soglie PIT/CIT per circa 3,5 milioni di contribuenti e la legge sulla salute pubblica, dichiarando che il Tribunale costituzionale va 'ricostruito' prima di potergli inviare leggi. Polska 2050 è crollata nei sondaggi (circa 1%) e la destra è frammentata tra PiS, Konfederacja, Korona (KKP) e Rozwój Plus di Morawiecki. Lo scontro sul Tribunale costituzionale si è aggravato: il 17 novembre l'assemblea dei giudici ha revocato l'immunità del presidente Święczkowski in quattro procedimenti e del vice Sochański in uno, con sospensione prolungata e stipendio dimezzato; il procuratore generale Żurek può ora formulare le accuse (Pegasus, blocco dei nuovi giudici), mentre il PiS e la cancelleria di Nawrocki parlano di 'colpo di Stato'. Nei sondaggi il PiS resta ai minimi: United Surveys (20-22 novembre) KO 30,9%, PiS 17,7%, Konfederacja 13,9%, KKP 10%; nell'aggregato Atlas Polityczny del 29 novembre KO 32,1%, PiS 22,2%, Konfederacja 14,2%, KKP 8,8%, Lewica 7,4%.",
   "note_en": "Tusk's pro-EU coalition a year before the 2027 vote, with President Karol Nawrocki (PiS camp) wielding the veto repeatedly: on 13 November he blocked the law on blocking illegal online content (DSA implementation), on 27 November the reform of PIT/CIT thresholds for about 3.5 million taxpayers and the public-health law, declaring that the Constitutional Tribunal must be 'rebuilt' before bills can be sent to it. Polska 2050 has collapsed in the polls (about 1%) and the right is fragmented between PiS, Konfederacja, Korona (KKP) and Morawiecki's Rozwój Plus. The clash over the Constitutional Tribunal has escalated: on 17 November the general assembly of judges lifted the immunity of president Święczkowski in four proceedings and of vice-president Sochański in one, with his suspension extended and pay halved; Prosecutor General Żurek can now bring charges (Pegasus, blocking of new judges), while PiS and Nawrocki's chancellery speak of a 'coup'. In the polls PiS remains at its lows: United Surveys (20-22 November) KO 30.9%, PiS 17.7%, Konfederacja 13.9%, KKP 10%; in the Atlas Polityczny aggregate of 29 November KO 32.1%, PiS 22.2%, Konfederacja 14.2%, KKP 8.8%, Lewica 7.4%.",
   "note_de": "Tusks pro-europäische Koalition ein Jahr vor der Wahl 2027, mit Präsident Karol Nawrocki (PiS-Lager), der sein Veto in Serie einsetzt: Am 13. November blockierte er das Gesetz zur Sperrung illegaler Online-Inhalte (DSA-Umsetzung), am 27. November die Reform der PIT/CIT-Schwellen für rund 3,5 Millionen Steuerzahler und das Gesetz zur öffentlichen Gesundheit, mit der Erklärung, das Verfassungsgericht müsse 'wiederaufgebaut' werden, bevor man ihm Gesetze vorlegen könne. Polska 2050 ist in den Umfragen eingebrochen (rund 1 %), und die Rechte ist zersplittert zwischen PiS, Konfederacja, Korona (KKP) und Morawieckis Rozwój Plus. Der Streit um das Verfassungsgericht hat sich verschärft: Am 17. November hob die Richterversammlung die Immunität von Präsident Święczkowski in vier Verfahren und von Vizepräsident Sochański in einem auf, mit verlängerter Suspendierung und halbiertem Gehalt; Generalstaatsanwalt Żurek kann nun Anklage erheben (Pegasus, Blockade neuer Richter), während PiS und Nawrockis Kanzlei von einem 'Staatsstreich' sprechen. In den Umfragen bleibt die PiS auf Tiefstwerten: United Surveys (20.-22. November) KO 30,9 %, PiS 17,7 %, Konfederacja 13,9 %, KKP 10 %; im Aggregat Atlas Polityczny vom 29. November KO 32,1 %, PiS 22,2 %, Konfederacja 14,2 %, KKP 8,8 %, Lewica 7,4 %."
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
   "fonte": "Atlas Polityczny, media sondaggi (29 novembre 2026)",
   "partiti": [
    {
     "partito": "KO",
     "pct": 32.1,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PiS",
     "pct": 22.2,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Konfederacja",
     "pct": 14.2,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKP",
     "pct": 8.8,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Lewica",
     "pct": 7.4,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Atlas Polityczny, polling average (29 November 2026)",
   "fonte_de": "Atlas Polityczny, Umfragedurchschnitt (29. November 2026)"
  },
  "destra_principale": {
   "partito": "PiS",
   "leader": "Jarosław Kaczyński",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 22.2,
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
   "note": "Alle elezioni del 12 aprile 2026 Tisza ha ottenuto 141 seggi su 199 (maggioranza dei due terzi), ponendo fine a 16 anni di governo Orbán; Magyar è premier dal 9 maggio 2026. Orbán è stato rieletto presidente di Fidesz a giugno 2026 e resta leader dell'opposizione. Il 12 ottobre Magyar ha annunciato che la nuova costituzione sarà sottoposta a referendum (processo di almeno un anno). Il Parlamento ha approvato a novembre un pacchetto fiscale e sociale (credito d'imposta per i redditi bassi, assegno familiare raddoppiato, imposta patrimoniale) e l'uscita graduale dai tetti ai margini commerciali, che Fidesz attacca. In politica europea Budapest ha sbloccato il 20 novembre lo screening dei cluster 4 e 5 dell'adesione di Ucraina e Moldova, ma al vertice V4 di Bratislava del 23 novembre Magyar ha definito 'inaccettabile' la proposta di bilancio 2028-2034 e chiede che il finanziamento dell'Ucraina resti fuori dal bilancio UE; il 24 novembre ha compiuto la prima visita in Ucraina da premier incontrando Zelensky in Transcarpazia (aiuti umanitari per 2 miliardi di fiorini, intesa in dieci punti sulle minoranze). Nei sondaggi Tisza resta tra il 59% e il 68% dei votanti certi: 21 Kutató (5-12 novembre) Tisza 68%, Fidesz 24%, Mi Hazánk 6%; Medián (29 ottobre-4 novembre) 68-20-11.",
   "note_en": "In the election of 12 April 2026 Tisza won 141 of 199 seats (a two-thirds majority), ending 16 years of Orbán government; Magyar has been prime minister since 9 May 2026. Orbán was re-elected Fidesz president in June 2026 and remains leader of the opposition. On 12 October Magyar announced that the new constitution will be put to a referendum (a process of at least a year). In November parliament passed a tax and welfare package (income-tax credit for low earners, doubled family allowance, wealth tax) and the phase-out of retail margin caps, which Fidesz attacks. On the European front Budapest unblocked on 20 November the screening of clusters 4 and 5 of Ukraine's and Moldova's accession, but at the V4 summit in Bratislava on 23 November Magyar called the 2028-2034 budget proposal 'unacceptable' and wants Ukraine financing kept out of the EU budget; on 24 November he made his first visit to Ukraine as prime minister, meeting Zelensky in Transcarpathia (HUF 2 billion in humanitarian aid, a ten-point understanding on minorities). In the polls Tisza stays between 59% and 68% of certain voters: 21 Kutató (5-12 November) Tisza 68%, Fidesz 24%, Mi Hazánk 6%; Medián (29 October-4 November) 68-20-11.",
   "note_de": "Bei der Wahl vom 12. April 2026 gewann Tisza 141 von 199 Sitzen (Zweidrittelmehrheit) und beendete 16 Jahre Orbán-Regierung; Magyar ist seit dem 9. Mai 2026 Ministerpräsident. Orbán wurde im Juni 2026 erneut zum Fidesz-Vorsitzenden gewählt und bleibt Oppositionsführer. Am 12. Oktober kündigte Magyar an, dass die neue Verfassung einem Referendum unterzogen wird (Prozess von mindestens einem Jahr). Im November verabschiedete das Parlament ein Steuer- und Sozialpaket (Steuergutschrift für Geringverdiener, verdoppeltes Kindergeld, Vermögenssteuer) und den schrittweisen Ausstieg aus den Handelsmargen-Deckeln, den Fidesz angreift. Europapolitisch gab Budapest am 20. November das Screening der Cluster 4 und 5 für den Beitritt der Ukraine und Moldaus frei, doch beim V4-Gipfel in Bratislava am 23. November nannte Magyar den Haushaltsvorschlag 2028-2034 'unannehmbar' und verlangt, die Ukraine-Finanzierung aus dem EU-Haushalt herauszuhalten; am 24. November reiste er zum ersten Mal als Ministerpräsident in die Ukraine und traf Selenskyj in Transkarpatien (humanitäre Hilfe von 2 Milliarden Forint, Zehn-Punkte-Verständigung zu Minderheiten). In den Umfragen bleibt Tisza zwischen 59 % und 68 % der sicheren Wähler: 21 Kutató (5.-12. November) Tisza 68 %, Fidesz 24 %, Mi Hazánk 6 %; Medián (29. Oktober - 4. November) 68-20-11."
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
   "fonte": "21 Kutatóközpont (5-12 novembre 2026), votanti certi",
   "partiti": [
    {
     "partito": "Tisza",
     "pct": 68,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Fidesz-KDNP",
     "pct": 24,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Mi Hazánk",
     "pct": 6,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "21 Kutatóközpont (5-12 November 2026), certain voters",
   "fonte_de": "21 Kutatóközpont (5.-12. November 2026), sichere Wähler"
  },
  "destra_principale": {
   "partito": "Fidesz-KDNP",
   "leader": "Viktor Orbán",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 24,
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
   "note": "Terzo governo Babiš (ANO 9 ministri, Motoristé 4, SPD 3), nominato il 9 dicembre 2025; Tomio Okamura (SPD) è presidente della Camera. ANO è classificato qui come destra nazionalista perché membro di Patrioti per l'Europa e alleato di SPD, pur restando un partito populista a vocazione tecnocratica. Il governo ha superato una mozione di sfiducia il 1° ottobre 2026, ma alle amministrative e senatoriali di ottobre ha perso Praga, Brno e tutti i ballottaggi per il Senato. La legge che abolisce il canone di Česká televize e Český rozhlas, passata in prima lettura il 24 ottobre, ha provocato lo sciopero delle due emittenti il 3 novembre e proteste studentesche; la seconda lettura, con il canone 'volontario' promesso da Babiš, non arriverà prima di fine dicembre-gennaio. Il 17 novembre, anniversario della Rivoluzione di velluto, Babiš era in visita in Israele mentre a Praga Milion chvilek manifestava per la rimozione di Okamura dalla presidenza della Camera. Il bilancio 2027 (deficit di 386 miliardi di corone, il secondo più alto di sempre) ha concluso la seconda lettura nella notte del 26 novembre con circa 150 emendamenti; terza lettura in arrivo. Nel NMS del 30 ottobre-3 novembre ANO è al 29,9%, STAN al 17,8%, ODS al 10,5%, SPD al 7%, Motoristé al 5,9%, appena sopra la soglia.",
   "note_en": "Third Babiš government (ANO 9 ministers, Motoristé 4, SPD 3), appointed on 9 December 2025; Tomio Okamura (SPD) is Speaker of the Chamber. ANO is classed here as nationalist right because it belongs to Patriots for Europe and is allied with the SPD, while remaining a populist party with a technocratic bent. The government survived a no-confidence motion on 1 October 2026 but lost Prague, Brno and every Senate run-off in the October local and Senate elections. The bill abolishing the licence fee of Česká televize and Český rozhlas, passed at first reading on 24 October, triggered a strike by the two broadcasters on 3 November and student protests; the second reading, with the 'voluntary' fee promised by Babiš, will not come before late December or January. On 17 November, the anniversary of the Velvet Revolution, Babiš was on a visit to Israel while in Prague Milion chvilek demonstrated for Okamura's removal as Speaker. The 2027 budget (deficit of CZK 386 billion, the second-highest ever) completed its second reading in the night of 26 November with around 150 amendments; third reading to come. In the NMS poll of 30 October-3 November ANO is at 29.9%, STAN at 17.8%, ODS at 10.5%, SPD at 7%, Motoristé at 5.9%, just above the threshold.",
   "note_de": "Dritte Regierung Babiš (ANO 9 Minister, Motoristé 4, SPD 3), ernannt am 9. Dezember 2025; Tomio Okamura (SPD) ist Präsident des Abgeordnetenhauses. ANO wird hier als nationalistische Rechte eingeordnet, weil sie zu den Patrioten für Europa gehört und mit der SPD verbündet ist, bleibt aber eine populistische Partei mit technokratischer Ausrichtung. Die Regierung überstand am 1. Oktober 2026 einen Misstrauensantrag, verlor aber bei den Kommunal- und Senatswahlen im Oktober Prag, Brünn und alle Senats-Stichwahlen. Das Gesetz zur Abschaffung der Rundfunkgebühr für Česká televize und Český rozhlas, am 24. Oktober in erster Lesung angenommen, löste am 3. November einen Streik der beiden Sender und Studentenproteste aus; die zweite Lesung mit der von Babiš versprochenen 'freiwilligen' Gebühr kommt nicht vor Ende Dezember oder Januar. Am 17. November, dem Jahrestag der Samtenen Revolution, war Babiš zu Besuch in Israel, während in Prag Milion chvilek für die Abberufung Okamuras als Parlamentspräsident demonstrierte. Der Haushalt 2027 (Defizit von 386 Milliarden Kronen, das zweithöchste je) schloss in der Nacht zum 26. November die zweite Lesung mit rund 150 Änderungsanträgen ab; dritte Lesung steht an. In der NMS-Umfrage vom 30. Oktober bis 3. November liegt ANO bei 29,9 %, STAN bei 17,8 %, ODS bei 10,5 %, SPD bei 7 %, Motoristé bei 5,9 %, knapp über der Hürde."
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
   "fonte": "NMS Market Research (30 ottobre - 3 novembre 2026, pubblicato 6 novembre)",
   "partiti": [
    {
     "partito": "ANO",
     "pct": 29.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "STAN",
     "pct": 17.8,
     "famiglia": "centro"
    },
    {
     "partito": "ODS",
     "pct": 10.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SPD",
     "pct": 7,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Piráti",
     "pct": 6.6,
     "famiglia": "centro"
    },
    {
     "partito": "Motoristé",
     "pct": 5.9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KDU-ČSL",
     "pct": 4.2,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "NMS Market Research (30 October - 3 November 2026, published 6 November)",
   "fonte_de": "NMS Market Research (30. Oktober - 3. November 2026, veröffentlicht am 6. November)"
  },
  "destra_principale": {
   "partito": "ANO",
   "leader": "Andrej Babiš",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 29.9,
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
   "note": "Smer è nominalmente socialdemocratico ma ha compiuto una svolta nazional-populista e filo-russa. Dopo la rimozione del vicepremier Taraba (29 settembre 2026) e il passaggio dei deputati Malatinec e Slyško al suo progetto 'Taraba - Rozvoj Slovenska' (3 novembre), la coalizione Smer-Hlas-SNS è scesa a 75 seggi su 150, uno sotto la maggioranza. La novella sui 'pentiti' voluta da Smer si è fermata a 75 voti il 10 novembre e l'11 novembre, nella ripetizione, è stata definitivamente respinta perché i tre deputati del gruppo Taraba hanno votato con l'opposizione. Fico ha detto che negozierà personalmente con il gruppo Taraba legge per legge ('voteremo ogni buona legge', dice Taraba), non minaccia più le elezioni anticipate, che il presidente Pellegrini dice possibili 'solo se lo decide Fico' e che Huliak definisce 'non convenienti per nessuno'; la SNS (al 2-3%) non voterà mai l'abbreviazione della legislatura. Il governo prosegue quindi come maggioranza di fatto relativa, con il bilancio 2027 già approvato il 14 ottobre con 76 voti; il 25 novembre Fico ha confermato in Parlamento che la Slovacchia resterà fuori dal nuovo prestito UE all'Ucraina. Nei sondaggi di novembre PS e Demokrati, ora rilevati come lista comune, sono primi: Focus (16-24 novembre) PS+Demokrati 22,2%, Smer 17,3%, Republika 11,2%, Slovensko 10,4%, Hlas 8,8%; NMS (5-8 novembre) PS 19,2%, Smer 17,9%, Republika 13%.",
   "note_en": "Smer is nominally social-democratic but has taken a national-populist, pro-Russian turn. After the removal of deputy prime minister Taraba (29 September 2026) and the switch of MPs Malatinec and Slyško to his 'Taraba - Rozvoj Slovenska' project (3 November), the Smer-Hlas-SNS coalition fell to 75 of 150 seats, one short of a majority. Smer's 'cooperating witnesses' amendment stalled at 75 votes on 10 November and on 11 November, in the repeat vote, was definitively rejected because the three MPs of the Taraba group voted with the opposition. Fico said he will negotiate personally with the Taraba group bill by bill ('we will vote for every good law', says Taraba), no longer threatens a snap election, which President Pellegrini says is possible 'only if Fico decides so' and which Huliak calls 'convenient for nobody'; the SNS (at 2-3%) will never vote to shorten the term. The government therefore carries on as a de facto minority, with the 2027 budget already passed on 14 October with 76 votes; on 25 November Fico confirmed in parliament that Slovakia will stay out of the new EU loan to Ukraine. In November polls PS and Demokrati, now polled as a joint list, come first: Focus (16-24 November) PS+Demokrati 22.2%, Smer 17.3%, Republika 11.2%, Slovensko 10.4%, Hlas 8.8%; NMS (5-8 November) PS 19.2%, Smer 17.9%, Republika 13%.",
   "note_de": "Smer ist nominell sozialdemokratisch, hat aber eine nationalpopulistische, russlandfreundliche Wende vollzogen. Nach der Absetzung von Vizepremier Taraba (29. September 2026) und dem Wechsel der Abgeordneten Malatinec und Slyško zu seinem Projekt 'Taraba - Rozvoj Slovenska' (3. November) schrumpfte die Koalition Smer-Hlas-SNS auf 75 von 150 Sitzen, einen unter der Mehrheit. Die von Smer gewollte Novelle zu den 'Kronzeugen' blieb am 10. November bei 75 Stimmen stecken und wurde am 11. November in der Wiederholung endgültig abgelehnt, weil die drei Abgeordneten der Gruppe Taraba mit der Opposition stimmten. Fico erklärte, er werde persönlich Gesetz für Gesetz mit der Gruppe Taraba verhandeln ('wir stimmen für jedes gute Gesetz', sagt Taraba), droht nicht mehr mit Neuwahlen, die Präsident Pellegrini 'nur wenn Fico es entscheidet' für möglich hält und die Huliak als 'für niemanden günstig' bezeichnet; die SNS (bei 2-3 %) wird einer Verkürzung der Legislaturperiode nie zustimmen. Die Regierung macht also als faktische Minderheit weiter, der Haushalt 2027 wurde bereits am 14. Oktober mit 76 Stimmen verabschiedet; am 25. November bestätigte Fico im Parlament, dass die Slowakei beim neuen EU-Kredit für die Ukraine außen vor bleibt. In den November-Umfragen liegen PS und Demokrati, jetzt als gemeinsame Liste erhoben, vorn: Focus (16.-24. November) PS+Demokrati 22,2 %, Smer 17,3 %, Republika 11,2 %, Slovensko 10,4 %, Hlas 8,8 %; NMS (5.-8. November) PS 19,2 %, Smer 17,9 %, Republika 13 %."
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
   "fonte": "Focus (16-24 novembre 2026, pubblicato 25 novembre)",
   "partiti": [
    {
     "partito": "PS + Demokrati",
     "pct": 22.2,
     "famiglia": "centro"
    },
    {
     "partito": "Smer-SD",
     "pct": 17.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "Republika",
     "pct": 11.2,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Slovensko",
     "pct": 10.4,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Hlas-SD",
     "pct": 8.8,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "SaS",
     "pct": 6.6,
     "famiglia": "centro"
    },
    {
     "partito": "KDH",
     "pct": 6.1,
     "famiglia": "centrodestra"
    }
   ],
   "fonte_en": "Focus (16-24 November 2026, published 25 November)",
   "fonte_de": "Focus (16.-24. November 2026, veröffentlicht am 25. November)"
  },
  "destra_principale": {
   "partito": "Republika",
   "leader": "Milan Uhrík",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 11.2,
   "pct_ultime_elezioni": 4.7,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "sinistra",
   "status_quo": "sinistra",
   "partner_trend": true,
   "coalizione": "centro",
   "commento_coalizione": "Le opposizioni (PS con i Demokrati, SaS, KDH, Slovensko) sommano circa il 45-47% contro il 37-40% di Smer-Hlas-Republika, con SNS sotto soglia: con i numeri attuali guiderebbe PS. Republika, all'11-13% a novembre, resta la terza forza e lo scenario alternativo è un governo Smer-Republika a guida Fico, nazional-populista pur se nominalmente di sinistra.",
   "commento_coalizione_en": "The opposition (PS with the Demokrati, SaS, KDH, Slovensko) adds up to about 45-47% against 37-40% for Smer-Hlas-Republika, with the SNS below the threshold: on current numbers PS would lead. Republika, at 11-13% in November, remains the third force and the alternative scenario is a Fico-led Smer-Republika government, national-populist though nominally left-wing.",
   "commento_coalizione_de": "Die Opposition (PS mit den Demokrati, SaS, KDH, Slovensko) kommt auf rund 45-47 % gegenüber 37-40 % für Smer-Hlas-Republika, die SNS liegt unter der Hürde: Nach aktuellen Zahlen würde PS führen. Republika, im November bei 11-13 %, bleibt dritte Kraft, und das Alternativszenario ist eine von Fico geführte Regierung Smer-Republika, nationalpopulistisch, wenn auch nominell links."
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
   "note": "Il PSD è uscito dalla grande coalizione il 23 aprile 2026 e il 5 maggio il governo Bolojan è caduto con una mozione PSD-AUR. Dopo cinque mesi di stallo, il 20 ottobre 2026 il Parlamento ha votato la fiducia al governo del diplomatico indipendente Luca Niculescu con 280 sì e 58 no: un esecutivo di minoranza con ministri del PSD e indipendenti, sostenuto dall'esterno per almeno sei mesi da PNL e UDMR, mentre USR e AUR sono all'opposizione. L'11 novembre il Senato ha respinto la mozione semplice dell'AUR contro il ministro delle Finanze Nazare (21 sì, 46 no, 13 astenuti), ma l'AUR si è detta pronta a votare una mozione di censura se la presentassero PNL e USR. Il deficit dopo dieci mesi è al 3,92% del PIL; la seconda rettifica del bilancio 2026, dovuta entro il 30 novembre, è ancora in sospeso (richieste dei ministeri per circa 60 miliardi di lei) e potrebbe essere sostituita da riallocazioni entro il 10 dicembre, mentre il bilancio 2027 è in preparazione e Nazare avverte del 'cartellino rosso' delle agenzie di rating. Nell'INSCOP del 26 ottobre-2 novembre l'AUR scende al 34,6% (-5,1 da settembre), il PSD risale al 24,6% (+5,9), PNL 15,1%, USR 11,9%; un'alleanza PNL-USR varrebbe il 28%.",
   "note_en": "The PSD left the grand coalition on 23 April 2026 and on 5 May the Bolojan government fell to a PSD-AUR motion. After five months of deadlock, on 20 October 2026 parliament voted confidence in the government of the independent diplomat Luca Niculescu by 280 to 58: a minority executive with PSD and independent ministers, backed from outside for at least six months by PNL and UDMR, while USR and AUR are in opposition. On 11 November the Senate rejected AUR's simple motion against Finance Minister Nazare (21 for, 46 against, 13 abstentions), but AUR said it is ready to vote for a censure motion if PNL and USR table one. The deficit after ten months is 3.92% of GDP; the second revision of the 2026 budget, due by 30 November, is still pending (ministries' requests of about RON 60 billion) and may be replaced by reallocations by 10 December, while the 2027 budget is being prepared and Nazare warns of a 'red card' from rating agencies. In the INSCOP poll of 26 October-2 November AUR falls to 34.6% (-5.1 since September), the PSD recovers to 24.6% (+5.9), PNL 15.1%, USR 11.9%; a PNL-USR alliance would be worth 28%.",
   "note_de": "Die PSD verließ am 23. April 2026 die große Koalition, und am 5. Mai stürzte die Regierung Bolojan über einen Antrag von PSD und AUR. Nach fünf Monaten Stillstand sprach das Parlament am 20. Oktober 2026 der Regierung des parteilosen Diplomaten Luca Niculescu mit 280 zu 58 Stimmen das Vertrauen aus: eine Minderheitsregierung mit PSD- und unabhängigen Ministern, für mindestens sechs Monate von außen gestützt von PNL und UDMR, während USR und AUR in der Opposition sind. Am 11. November lehnte der Senat den einfachen Antrag der AUR gegen Finanzminister Nazare ab (21 dafür, 46 dagegen, 13 Enthaltungen), doch die AUR erklärte sich bereit, einen Misstrauensantrag mitzutragen, falls PNL und USR ihn einbringen. Das Defizit nach zehn Monaten liegt bei 3,92 % des BIP; die zweite Korrektur des Haushalts 2026, fällig bis zum 30. November, steht noch aus (Forderungen der Ministerien von rund 60 Milliarden Lei) und könnte bis zum 10. Dezember durch Umschichtungen ersetzt werden, während der Haushalt 2027 in Vorbereitung ist und Nazare vor der 'roten Karte' der Ratingagenturen warnt. In der INSCOP-Umfrage vom 26. Oktober bis 2. November fällt die AUR auf 34,6 % (-5,1 seit September), die PSD erholt sich auf 24,6 % (+5,9), PNL 15,1 %, USR 11,9 %; ein Bündnis PNL-USR käme auf 28 %."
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
   "note": "L'ex presidente Radev ha vinto le anticipate del 19 aprile 2026 (settime dal 2021) con il 44,6% e 131 seggi su 240: primo governo monocolore con maggioranza assoluta dal 1997. Bulgaria Progressista è un movimento populista-sovranista di matrice sociale, con posizioni ambigue su Russia e Ucraina; classificazione centrosinistra indicativa. La presidente uscente Iliana Iotova, ex vice di Radev, ha vinto il ballottaggio presidenziale del 1° novembre 2026 con il 57,6% contro il 39,5% di Gyurov; si insedierà il 22 gennaio 2027. Il 16 novembre il governo ha approvato il bilancio 2027 (deficit al 3,5% del PIL, 4,2% con le spese straordinarie per la difesa, entrate 51,1 e spese 56 miliardi di euro, pensioni +8%, salario minimo a 660 euro, contributo una tantum sugli extraprofitti) e il 25 novembre il Parlamento lo ha approvato in prima lettura con i soli 126 voti di Bulgaria Progressista contro 81; seconda lettura entro fine anno. Il 26 novembre Radev ha definito 'ingiusta' la proposta della Commissione di multare la Bulgaria per il deficit eccessivo. Nel Trend per 24 Chasa del 14-21 novembre Bulgaria Progressista è al 38,3%, GERB-SDS al 14,2%, PP al 9,7%, Vazrazhdane risale all'8,6%, DB 6,9%, DPS 6,2%; il 50% vuole che il governo continui, il 26% elezioni anticipate.",
   "note_en": "Former president Radev won the snap election of 19 April 2026 (the seventh since 2021) with 44.6% and 131 of 240 seats: the first single-party government with an absolute majority since 1997. Progressive Bulgaria is a populist-sovereignist movement with a social bent and ambiguous positions on Russia and Ukraine; the centre-left classification is indicative. Outgoing vice-president Iliana Iotova, Radev's former deputy, won the presidential run-off of 1 November 2026 with 57.6% against 39.5% for Gyurov; she takes office on 22 January 2027. On 16 November the government approved the 2027 budget (deficit 3.5% of GDP, 4.2% including extraordinary defence spending, revenue EUR 51.1 billion and spending 56 billion, pensions +8%, minimum wage EUR 660, one-off windfall levy) and on 25 November parliament passed it at first reading with only Progressive Bulgaria's 126 votes against 81; second reading by year-end. On 26 November Radev called the Commission's proposal to fine Bulgaria over its excessive deficit 'unfair'. In the Trend poll for 24 Chasa of 14-21 November Progressive Bulgaria is at 38.3%, GERB-SDS at 14.2%, PP at 9.7%, Vazrazhdane recovers to 8.6%, DB 6.9%, DPS 6.2%; 50% want the government to continue, 26% a snap election.",
   "note_de": "Ex-Präsident Radev gewann die vorgezogene Wahl vom 19. April 2026 (die siebte seit 2021) mit 44,6 % und 131 von 240 Sitzen: die erste Einparteienregierung mit absoluter Mehrheit seit 1997. Progressives Bulgarien ist eine populistisch-souveränistische Bewegung mit sozialer Ausrichtung und zweideutigen Positionen zu Russland und der Ukraine; die Einordnung als Mitte-links ist indikativ. Die scheidende Vizepräsidentin Iliana Iotova, Radevs frühere Stellvertreterin, gewann die Präsidentschaftsstichwahl am 1. November 2026 mit 57,6 % gegen 39,5 % für Gjurow; sie tritt am 22. Januar 2027 an. Am 16. November billigte die Regierung den Haushalt 2027 (Defizit 3,5 % des BIP, 4,2 % mit den außerordentlichen Verteidigungsausgaben, Einnahmen 51,1 und Ausgaben 56 Milliarden Euro, Renten +8 %, Mindestlohn 660 Euro, einmalige Übergewinnabgabe), und am 25. November nahm das Parlament ihn in erster Lesung mit nur den 126 Stimmen von Progressives Bulgarien gegen 81 an; zweite Lesung bis Jahresende. Am 26. November nannte Radev den Vorschlag der Kommission, Bulgarien wegen des übermäßigen Defizits zu bestrafen, 'ungerecht'. In der Trend-Umfrage für 24 Tschasa vom 14.-21. November liegt Progressives Bulgarien bei 38,3 %, GERB-SDS bei 14,2 %, PP bei 9,7 %, Vazrazhdane erholt sich auf 8,6 %, DB 6,9 %, DPS 6,2 %; 50 % wollen, dass die Regierung weitermacht, 26 % Neuwahlen."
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
   "fonte": "Trend per 24 Chasa (14-21 novembre 2026)",
   "partiti": [
    {
     "partito": "Bulgaria Progressista",
     "pct": 38.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "GERB-SDS",
     "pct": 14.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "PP",
     "pct": 9.7,
     "famiglia": "centro"
    },
    {
     "partito": "Vazrazhdane",
     "pct": 8.6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "DB",
     "pct": 6.9,
     "famiglia": "centro"
    },
    {
     "partito": "DPS",
     "pct": 6.2,
     "famiglia": "centro"
    },
    {
     "partito": "BSP",
     "pct": 3.8,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Trend for 24 Chasa (14-21 November 2026)",
   "fonte_de": "Trend für 24 Tschasa (14.-21. November 2026)"
  },
  "destra_principale": {
   "partito": "Vazrazhdane",
   "leader": "Kostadin Kostadinov",
   "gruppo_pe": "ESN",
   "pct_sondaggio": 8.6,
   "pct_ultime_elezioni": 4.3,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "centrosinistra",
   "status_quo": "centrosinistra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "Bulgaria Progressista resta dominante (36-42%) e governa da sola; Vazrazhdane, crollato dal 13% del 2024 al 4% del 2026, risale all'8-9% ma resta lontano dal poter governare. Il vero nodo è la deriva sovranista dello stesso governo Radev.",
   "commento_coalizione_en": "Progressive Bulgaria remains dominant (36-42%) and governs alone; Vazrazhdane, down from 13% in 2024 to 4% in 2026, recovers to 8-9% but remains far from being able to govern. The real issue is the sovereignist drift of the Radev government itself.",
   "commento_coalizione_de": "Progressives Bulgarien bleibt dominant (36-42 %) und regiert allein; Vazrazhdane, von 13 % 2024 auf 4 % 2026 eingebrochen, erholt sich auf 8-9 %, ist aber weit davon entfernt, regieren zu können. Der eigentliche Knackpunkt ist die souveränistische Drift der Regierung Radev selbst."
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
   "note": "Terzo governo Plenković: HDZ con il Movimento Patriottico (DP) di Penava e il sostegno dei deputati delle minoranze. Rapporti tesi con DP nel 2026, ma Plenković non ha alternative. Il 21 ottobre il Sabor ha respinto (55 sì, 79 no) la mozione di revoca del premier presentata dall'SDP per lo scandalo dei rifiuti pericolosi in Lika, il 44° tentativo dell'opposizione. Il 28 novembre il 22° congresso generale di HDZ a Šibenik (oltre 1.200 delegati) ha lanciato la corsa al quarto mandato nel 2028: Plenković ha rivendicato dieci punti di vantaggio nei sondaggi e messo al centro sviluppo regionale, casa e difesa, ma il rimpasto atteso non è stato annunciato. Nel Crobarometar per Nova TV di fine novembre HDZ risale al 26,2%, SDP al 16,4%, Možemo al 14,1% e Most al 10,5%; nel CRO Demoskop di inizio novembre HDZ era al 24,9%, minimo del terzo mandato.",
   "note_en": "Third Plenković government: HDZ with Penava's Homeland Movement (DP) and the support of the minority MPs. Relations with DP were tense in 2026, but Plenković has no alternative. On 21 October the Sabor rejected (55 to 79) the SDP's motion to remove the prime minister over the hazardous-waste scandal in Lika, the opposition's 44th attempt. On 28 November HDZ's 22nd general assembly in Šibenik (over 1,200 delegates) launched the race for a fourth term in 2028: Plenković claimed a ten-point lead in the polls and put regional development, housing and defence at the centre, but the expected reshuffle was not announced. In the late-November Crobarometar for Nova TV HDZ recovers to 26.2%, SDP 16.4%, Možemo 14.1% and Most 10.5%; in the early-November CRO Demoskop HDZ was at 24.9%, its lowest of the third term.",
   "note_de": "Dritte Regierung Plenković: HDZ mit der Heimatbewegung (DP) von Penava und der Unterstützung der Minderheitenabgeordneten. Angespanntes Verhältnis zur DP 2026, doch Plenković hat keine Alternative. Am 21. Oktober lehnte der Sabor den Antrag der SDP auf Abberufung des Premiers wegen des Giftmüllskandals in Lika ab (55 zu 79), den 44. Versuch der Opposition. Am 28. November eröffnete der 22. Parteitag der HDZ in Šibenik (über 1.200 Delegierte) den Lauf auf eine vierte Amtszeit 2028: Plenković beanspruchte zehn Punkte Vorsprung in den Umfragen und stellte Regionalentwicklung, Wohnen und Verteidigung in den Mittelpunkt, doch die erwartete Kabinettsumbildung wurde nicht verkündet. Im Crobarometar für Nova TV von Ende November erholt sich die HDZ auf 26,2 %, SDP 16,4 %, Možemo 14,1 % und Most 10,5 %; im CRO Demoskop von Anfang November lag die HDZ bei 24,9 %, dem Tiefstwert der dritten Amtszeit."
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
   "data": "2026-11",
   "fonte": "Crobarometar (Ipsos per Nova TV, pubblicato 25 novembre 2026)",
   "partiti": [
    {
     "partito": "HDZ",
     "pct": 26.2,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDP",
     "pct": 16.4,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Možemo!",
     "pct": 14.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "Most",
     "pct": 10.5,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Crobarometar (Ipsos for Nova TV, published 25 November 2026)",
   "fonte_de": "Crobarometar (Ipsos für Nova TV, veröffentlicht am 25. November 2026)"
  },
  "destra_principale": {
   "partito": "Most",
   "leader": "Božo Petrov",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 10.5,
   "pct_ultime_elezioni": 8,
   "trend": "stabile"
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
   "note": "Dopo le elezioni del 22 marzo 2026 (Svoboda di Golob primo di misura ma senza maggioranza), Janša è stato eletto premier per la quarta volta il 22 maggio e il governo è entrato in carica il 4 giugno. La coalizione conta 43 seggi su 90 e si regge sull'appoggio esterno del partito populista Resni.ca (5 seggi). SDS siede nel PPE a Strasburgo pur essendo nazional-conservatore. In autunno i Demokrati di Logar hanno perso una deputata e la coalizione ha perso un referendum sulla commissione d'inchiesta. Il 20 novembre il Državni zbor ha approvato il bilancio rivisto 2027 e il bilancio 2028 (deficit al 2,9% e al 2% del PIL, spesa 2027 di 19,4 miliardi, difesa a 1,9 e 2,2 miliardi, nessuna nuova tassa) con i voti della coalizione, di Resni.ca, dei deputati delle minoranze e dell'indipendente Štorek. Il 6 dicembre si vota nel referendum abrogativo sulla legge di intervento per lo sviluppo (ZIURS), chiesto dai sindacati con oltre 40.000 firme, insieme a tre referendum consultivi voluti dalla coalizione. Nel Mediana per Delo del 2-5 novembre SDS è al 29,4% tra i decisi contro il 24% di Svoboda; nel Mediana per POP TV del 16-19 novembre (dati grezzi con indecisi) SDS 23,1%, Svoboda 20,6%, Resni.ca 2%, con il 47% che giudica negativamente il governo.",
   "note_en": "After the election of 22 March 2026 (Golob's Svoboda narrowly first but without a majority), Janša was elected prime minister for the fourth time on 22 May and the government took office on 4 June. The coalition holds 43 of 90 seats and relies on the external support of the populist Resni.ca party (5 seats). SDS sits with the EPP in Strasbourg despite being national-conservative. In the autumn Logar's Demokrati lost an MP and the coalition lost a referendum on the inquiry committee. On 20 November the National Assembly adopted the revised 2027 budget and the 2028 budget (deficits of 2.9% and 2% of GDP, 2027 spending of EUR 19.4 billion, defence at 1.9 and 2.2 billion, no new taxes) with the votes of the coalition, Resni.ca, the minority MPs and independent Štorek. On 6 December voters decide in the referendum on the Development Intervention Act (ZIURS), requested by the unions with over 40,000 signatures, together with three consultative referendums tabled by the coalition. In the Mediana poll for Delo of 2-5 November SDS is at 29.4% among decided voters against 24% for Svoboda; in Mediana for POP TV of 16-19 November (raw figures including undecided) SDS 23.1%, Svoboda 20.6%, Resni.ca 2%, with 47% rating the government negatively.",
   "note_de": "Nach der Wahl vom 22. März 2026 (Golobs Svoboda knapp vorn, aber ohne Mehrheit) wurde Janša am 22. Mai zum vierten Mal zum Ministerpräsidenten gewählt, die Regierung trat am 4. Juni an. Die Koalition hat 43 von 90 Sitzen und stützt sich auf die externe Unterstützung der populistischen Partei Resni.ca (5 Sitze). Die SDS sitzt in Straßburg in der EVP, obwohl sie nationalkonservativ ist. Im Herbst verloren Logars Demokrati eine Abgeordnete und die Koalition ein Referendum über den Untersuchungsausschuss. Am 20. November verabschiedete die Staatsversammlung den revidierten Haushalt 2027 und den Haushalt 2028 (Defizite von 2,9 % und 2 % des BIP, Ausgaben 2027 von 19,4 Milliarden Euro, Verteidigung 1,9 und 2,2 Milliarden, keine neuen Steuern) mit den Stimmen der Koalition, von Resni.ca, der Minderheitenabgeordneten und des Unabhängigen Štorek. Am 6. Dezember wird im Referendum über das Interventionsgesetz für die Entwicklung (ZIURS) abgestimmt, von den Gewerkschaften mit über 40.000 Unterschriften erzwungen, zusammen mit drei von der Koalition angesetzten Konsultativreferenden. In der Mediana-Umfrage für Delo vom 2.-5. November liegt die SDS bei 29,4 % der Entschlossenen gegenüber 24 % für Svoboda; bei Mediana für POP TV vom 16.-19. November (Rohdaten mit Unentschlossenen) SDS 23,1 %, Svoboda 20,6 %, Resni.ca 2 %, 47 % bewerten die Regierung negativ."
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
   "note": "Il blocco di centrosinistra (S, V, C, MP) ha vinto le elezioni del 13 settembre 2026 con 176 seggi su 349 contro i 173 dei partiti di Tidö, ma non è riuscito a formare un governo: il Riksdag ha bocciato Magdalena Andersson (S) il 15 ottobre (99-248) e la leader del Centro Thand Ringqvist il 3 novembre (25-324). Kristersson (M), dimissionario dal 17 settembre e in carica per gli affari correnti, ha consegnato il 17 novembre il suo rapporto esplorativo e il 24 novembre il presidente Norlén lo ha proposto come premier di un governo a quattro M-C-KD-L, con voto fissato per il 30 novembre alle 13. Il 29 novembre il consiglio di fiducia del Centro ha approvato l'ingresso nella coalizione con 36 voti a 23, nonostante il no annunciato da almeno tre deputati (Ådahl, Ohlsson, Lasses); il 30 novembre il Riksdag lo ha approvato con 158 sì, 127 no e 63 astenuti (gli Sverigedemokraterna si sono astenuti; 7 deputati del Centro, tra cui il vicepresidente Nordin, hanno votato no o giallo) dopo 78 giorni di formazione: la 'samarbetsregeringen' M-C-KD-L si insedia nella stessa settimana con il consiglio di cambio di governo. Andersson parla di governo 'storicamente debole' voluto dagli SD, Hallengren di 'governo dei sogni di Åkesson'. Il nuovo esecutivo avrebbe 136 seggi e dipenderebbe dagli SD o dalla sinistra per bilancio e leggi. Nei sondaggi di novembre S e M sono appaiati (Indikator 4-22 novembre: S 25,4%, M 25,3%, SD 16,7%; Novus 18 novembre: M 26,5%, S 24,9%, SD 17,3%).",
   "note_en": "The centre-left bloc (S, V, C, MP) won the election of 13 September 2026 with 176 of 349 seats against 173 for the Tidö parties, but failed to form a government: the Riksdag rejected Magdalena Andersson (S) on 15 October (99-248) and Centre leader Thand Ringqvist on 3 November (25-324). Kristersson (M), who resigned on 17 September and stays on as caretaker, delivered his exploratory report on 17 November and on 24 November Speaker Norlén proposed him as prime minister of a four-party M-C-KD-L government, with the vote set for 30 November at 13:00. On 29 November the Centre Party's council of trust approved joining the coalition by 36 votes to 23, despite at least three MPs (Ådahl, Ohlsson, Lasses) announcing a no vote; on 30 November the Riksdag approved him by 158 votes to 127 with 63 abstentions (the Sweden Democrats abstained; 7 Centre MPs, including deputy leader Nordin, voted no or abstained) after 78 days of formation: the M-C-KD-L 'cooperation government' takes office the same week at the change-of-government council. Andersson calls it a 'historically weak' government wanted by the SD, Hallengren 'Åkesson's dream government'. The new cabinet would hold 136 seats and depend on the SD or the left for budgets and legislation. In November polls S and M are level (Indikator 4-22 November: S 25.4%, M 25.3%, SD 16.7%; Novus 18 November: M 26.5%, S 24.9%, SD 17.3%).",
   "note_de": "Der Mitte-links-Block (S, V, C, MP) gewann die Wahl vom 13. September 2026 mit 176 von 349 Sitzen gegen 173 für die Tidö-Parteien, konnte aber keine Regierung bilden: Der Riksdag lehnte Magdalena Andersson (S) am 15. Oktober (99-248) und die Zentrumschefin Thand Ringqvist am 3. November (25-324) ab. Kristersson (M), seit dem 17. September zurückgetreten und geschäftsführend im Amt, legte am 17. November seinen Sondierungsbericht vor, und am 24. November schlug Reichstagspräsident Norlén ihn als Ministerpräsidenten einer Vierparteienregierung M-C-KD-L vor, Abstimmung am 30. November um 13 Uhr. Am 29. November billigte der Vertrauensrat der Zentrumspartei den Eintritt in die Koalition mit 36 zu 23 Stimmen, obwohl mindestens drei Abgeordnete (Ådahl, Ohlsson, Lasses) ein Nein ankündigten; am 30. November billigte ihn der Riksdag mit 158 Ja, 127 Nein und 63 Enthaltungen (die Schwedendemokraten enthielten sich; 7 Zentrumsabgeordnete, darunter Vizechef Nordin, stimmten mit Nein oder enthielten sich) nach 78 Tagen Regierungsbildung: Die 'Kooperationsregierung' M-C-KD-L tritt noch in derselben Woche beim Regierungswechselkonseil an. Andersson spricht von einer 'historisch schwachen', von den SD gewollten Regierung, Hallengren von 'Åkessons Traumregierung'. Die neue Regierung hätte 136 Sitze und wäre bei Haushalt und Gesetzen von den SD oder der Linken abhängig. In den November-Umfragen liegen S und M gleichauf (Indikator 4.-22. November: S 25,4 %, M 25,3 %, SD 16,7 %; Novus 18. November: M 26,5 %, S 24,9 %, SD 17,3 %)."
  },
  "transizione": {
   "data": "2026-12",
   "nota": "Formazione del governo dopo il voto di settembre 2026: respinte Andersson (15 ottobre) e Thand Ringqvist (3 novembre); il 30 novembre il Riksdag ha approvato Kristersson (M) alla guida di un governo M-C-KD-L con 158 sì, 127 no e 63 astenuti; insediamento formale nella stessa settimana",
   "nota_en": "Government formation after the September 2026 election: Andersson (15 October) and Thand Ringqvist (3 November) rejected; on 30 November the Riksdag approved Kristersson (M) to lead an M-C-KD-L government by 158 to 127 with 63 abstentions; formal swearing-in the same week",
   "nota_de": "Regierungsbildung nach der Wahl vom September 2026: Andersson (15. Oktober) und Thand Ringqvist (3. November) abgelehnt; am 30. November billigte der Riksdag Kristersson (M) an der Spitze einer M-C-KD-L-Regierung mit 158 Ja, 127 Nein und 63 Enthaltungen; formeller Amtsantritt in derselben Woche"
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
   "note": "Scadenza ordinaria settembre 2030; il rischio di elezioni straordinarie è rientrato con l'approvazione di Kristersson al terzo voto (30 novembre 2026).",
   "note_en": "Regular election in September 2030; the risk of an extraordinary election receded with Kristersson's approval at the third vote (30 November 2026).",
   "note_de": "Reguläre Wahl im September 2030; das Risiko einer außerordentlichen Wahl ist mit der Billigung Kristerssons in der dritten Abstimmung (30. November 2026) gebannt."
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
   "coalizione": "centrodestra",
   "commento_coalizione": "Il blocco rosso-verde ha vinto in seggi ma si è spaccato: il 30 novembre 2026 il Riksdag ha approvato (158-127-63) un governo M-C-KD-L guidato da Kristersson (136 seggi su 349), tollerato dagli Sverigedemokraterna che si sono astenuti. La coalizione probabile è quindi un centrodestra di minoranza, dipendente dagli SD o dalla sinistra per il bilancio. Gli SD, al 17% nei sondaggi, restano fuori dal governo e senza ministeri; un governo a guida SD non è realistico.",
   "commento_coalizione_en": "The red-green bloc won on seats but split: on 30 November 2026 the Riksdag approved (158-127-63) an M-C-KD-L government led by Kristersson (136 of 349 seats), tolerated by the Sweden Democrats, who abstained. The likely coalition is therefore a centre-right minority government, dependent on the SD or the left for the budget. The SD, at 17% in the polls, stay outside the government and without ministries; an SD-led government is not realistic.",
   "commento_coalizione_de": "Der rot-grüne Block gewann nach Sitzen, zerbrach aber: Am 30. November 2026 billigte der Riksdag (158-127-63) eine von Kristersson geführte M-C-KD-L-Regierung (136 von 349 Sitzen), toleriert von den Schwedendemokraten, die sich enthielten. Die wahrscheinliche Koalition ist damit eine Mitte-rechts-Minderheitsregierung, die beim Haushalt von den SD oder der Linken abhängt. Die SD, in den Umfragen bei 17 %, bleiben außerhalb der Regierung und ohne Ministerien; eine SD-geführte Regierung ist nicht realistisch.",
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
   "note": "Dopo le elezioni anticipate del 24 marzo 2026 (convocate sull'onda della crisi con Trump sulla Groenlandia) i socialdemocratici hanno perso 12 seggi ma Frederiksen ha formato il 3 giugno 2026 un governo di minoranza a quattro (82 seggi su 179) sostenuto dall'esterno da Enhedslisten e Alternativet. Il 29 novembre il governo ha chiuso l'accordo sulla finanziaria 2027 con Enhedslisten e Alternativet (+1.000 corone al mese per i pensionati a basso reddito, trasporto pubblico gratuito sotto i 22 anni, cure dentistiche gratuite per le fasce vulnerabili, pacchetto anti-povertà) e un accordo fiscale separato con il Dansk Folkeparti che abolisce lo scaglione intermedio e il 'top-top' dell'imposta sul reddito e taglia temporaneamente le accise su benzina e diesel nel 2027 di circa 2 corone al litro; voto finale il 9-10 dicembre. Nel Voxmeter del 16-22 novembre i socialdemocratici sono al 20,0% e DF al 12,3%, con il blocco rosso al 47,0% e il blu al 46,4%.",
   "note_en": "After the snap election of 24 March 2026 (called on the back of the Greenland crisis with Trump) the Social Democrats lost 12 seats but Frederiksen formed a four-party minority government (82 of 179 seats) on 3 June 2026, backed from outside by Enhedslisten and Alternativet. On 29 November the government concluded the 2027 budget agreement with Enhedslisten and Alternativet (+DKK 1,000 a month for low-income pensioners, free public transport under 22, free dental care for vulnerable groups, an anti-poverty package) and a separate tax deal with the Danish People's Party abolishing the middle and 'top-top' income-tax brackets and temporarily cutting petrol and diesel duties in 2027 by about DKK 2 per litre; final vote on 9-10 December. In the Voxmeter poll of 16-22 November the Social Democrats are at 20.0% and DF at 12.3%, with the red bloc at 47.0% and the blue at 46.4%.",
   "note_de": "Nach der vorgezogenen Wahl vom 24. März 2026 (ausgerufen im Zuge der Grönland-Krise mit Trump) verloren die Sozialdemokraten 12 Sitze, doch Frederiksen bildete am 3. Juni 2026 eine Vierparteien-Minderheitsregierung (82 von 179 Sitzen), von außen gestützt von Enhedslisten und Alternativet. Am 29. November schloss die Regierung die Vereinbarung zum Haushalt 2027 mit Enhedslisten und Alternativet (+1.000 Kronen monatlich für einkommensschwache Rentner, kostenloser Nahverkehr unter 22, kostenlose Zahnbehandlung für Bedürftige, Anti-Armuts-Paket) sowie eine separate Steuervereinbarung mit der Dänischen Volkspartei, die die mittlere und die 'Top-Top'-Stufe der Einkommensteuer abschafft und die Abgaben auf Benzin und Diesel 2027 vorübergehend um rund 2 Kronen je Liter senkt; Schlussabstimmung am 9.-10. Dezember. Im Voxmeter vom 16.-22. November liegen die Sozialdemokraten bei 20,0 % und die DF bei 12,3 %, der rote Block bei 47,0 % und der blaue bei 46,4 %."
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
   "fonte": "Voxmeter per Ritzau (16-22 novembre 2026)",
   "partiti": [
    {
     "partito": "S",
     "pct": 20,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "DF",
     "pct": 12.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "K",
     "pct": 10.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "LA",
     "pct": 10.5,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SF",
     "pct": 10.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "Enhedslisten",
     "pct": 8.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Danmarksdemokraterne",
     "pct": 6.6,
     "famiglia": "destra_nazionalista"
    }
   ],
   "fonte_en": "Voxmeter for Ritzau (16-22 November 2026)",
   "fonte_de": "Voxmeter für Ritzau (16.-22. November 2026)"
  },
  "destra_principale": {
   "partito": "Dansk Folkeparti (DF)",
   "leader": "Morten Messerschmidt",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 12.3,
   "pct_ultime_elezioni": 9.1,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrosinistra",
   "partner_trend": true,
   "coalizione": "centrosinistra",
   "commento_coalizione": "Nei sondaggi i due blocchi sono appaiati (rosso 47%, blu 46% nel Voxmeter di fine novembre) e il blocco rosso conserverebbe di poco la maggioranza, mentre DF, al 12-14%, è il primo partito del blocco blu. Un ritorno al potere del centrodestra passerebbe per un governo Venstre/Konservative/LA con DF e Danmarksdemokraterne come partner di sostegno, non per un premier di destra radicale.",
   "commento_coalizione_en": "In the polls the two blocs are level (red 47%, blue 46% in the late-November Voxmeter) and the red bloc would narrowly keep its majority, while DF, at 12-14%, is the largest party of the blue bloc. A return to power of the centre-right would come through a Venstre/Conservative/LA government with DF and the Denmark Democrats as supporting partners, not through a radical-right prime minister.",
   "commento_coalizione_de": "In den Umfragen liegen die beiden Blöcke gleichauf (Rot 47 %, Blau 46 % im Voxmeter von Ende November), der rote Block behielte knapp die Mehrheit, während die DF mit 12-14 % stärkste Partei des blauen Blocks ist. Eine Rückkehr von Mitte-rechts an die Macht führte über eine Regierung Venstre/Konservative/LA mit DF und Dänemarkdemokraten als Stützpartnern, nicht über einen rechtspopulistischen Ministerpräsidenten."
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
   "note": "Il governo Orpo (Kokoomus, Veri Finlandesi, RKP, Cristianodemocratici) è in carica dal giugno 2023 con politiche di austerità e stretta sull'immigrazione. Il 4 novembre 2026 ha superato con 95 voti a 77 la mozione di sfiducia dell'opposizione sul costo della vita. A cinque mesi dal voto del 18 aprile 2027 i partiti di governo sono in calo: nel sondaggio Yle/Taloustutkimus del 5 novembre Kokoomus scende al 15,4%, minimo da oltre trent'anni, superato dai Veri Finlandesi (16,7%), mentre la SDP di Lindtman guida con il 22,9%; nell'HS-gallup pubblicato il 18 novembre la SDP è al 23%, Kokoomus al 15,6% (minimo dal 1991) e i Veri Finlandesi al 15,4%. Orpo ha confermato il 7 novembre che guiderà Kokoomus alle elezioni tra crescenti attriti con i Veri Finlandesi.",
   "note_en": "The Orpo government (Kokoomus, Finns Party, RKP, Christian Democrats) has been in office since June 2023 with austerity policies and a crackdown on immigration. On 4 November 2026 it survived the opposition's no-confidence motion on the cost of living by 95 votes to 77. Five months before the vote of 18 April 2027 the governing parties are falling: in the Yle/Taloustutkimus poll of 5 November Kokoomus drops to 15.4%, its lowest in over thirty years, overtaken by the Finns Party (16.7%), while Lindtman's SDP leads with 22.9%; in the HS-gallup published on 18 November the SDP is at 23%, Kokoomus at 15.6% (lowest since 1991) and the Finns Party at 15.4%. Orpo confirmed on 7 November that he will lead Kokoomus into the election amid growing friction with the Finns Party.",
   "note_de": "Die Regierung Orpo (Kokoomus, Basisfinnen, RKP, Christdemokraten) ist seit Juni 2023 im Amt mit Sparpolitik und verschärfter Einwanderungspolitik. Am 4. November 2026 überstand sie den Misstrauensantrag der Opposition zu den Lebenshaltungskosten mit 95 zu 77 Stimmen. Fünf Monate vor der Wahl am 18. April 2027 verlieren die Regierungsparteien: In der Yle/Taloustutkimus-Umfrage vom 5. November fällt Kokoomus auf 15,4 %, den tiefsten Wert seit über dreißig Jahren, überholt von den Basisfinnen (16,7 %), während Lindtmans SDP mit 22,9 % führt; im am 18. November veröffentlichten HS-Gallup liegt die SDP bei 23 %, Kokoomus bei 15,6 % (Tiefstwert seit 1991) und die Basisfinnen bei 15,4 %. Orpo bestätigte am 7. November, dass er Kokoomus in die Wahl führt, bei wachsenden Spannungen mit den Basisfinnen."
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
   "note": "Il Partito Laburista governa da solo in minoranza (53 seggi su 169) dopo l'uscita del Senterpartiet a inizio 2025; alle elezioni dell'8 settembre 2025 il blocco rosso-verde ha conservato la maggioranza (88 seggi). Il Fremskrittspartiet di Sylvi Listhaug è primo partito in tutti i sondaggi e tocca nuovi record: 33% nel Norstat per NRK del 17 novembre (massimo dal 2008) e 35,7% nel Sentio del 22 novembre, con Ap al 20-21% e Høyre al 12,8-13,5%, minimo dal 2009; la media di novembre di Pollofpolls dà FrP 32,5%, Ap 21,3%, Høyre 13,7% e una netta maggioranza borghese. Il 25 novembre, tre settimane dopo la scadenza informale del 20 novembre, Ap, Sp, SV e Rødt hanno presentato l'accordo sul bilancio 2027 (abbonamento nazionale ai trasporti a 499 corone, taglio di 1,25 corone al litro sul diesel chiesto da Sp, rimborso del 75% delle cure dentistiche sopra i 75 anni, Norgespris a 45 øre/kWh), ma l'MDG si è rifiutato di firmare perché le emissioni salirebbero nel 2027: senza i suoi 8 seggi i quattro partiti hanno 84 mandati su 169, uno sotto la maggioranza. I colloqui Ap-MDG sono proseguiti il 26-27 novembre con le cifre 'bloccate'; la commissione Finanze deposita la relazione il 30 novembre e il voto in aula è fissato per il 7 dicembre: una sconfitta costringerebbe il governo alle dimissioni.",
   "note_en": "The Labour Party governs alone in minority (53 of 169 seats) after the Centre Party left in early 2025; in the election of 8 September 2025 the red-green bloc kept its majority (88 seats). Sylvi Listhaug's Progress Party is the largest party in every poll and keeps setting records: 33% in Norstat for NRK on 17 November (highest since 2008) and 35.7% in Sentio on 22 November, with Labour at 20-21% and Høyre at 12.8-13.5%, its lowest since 2009; Pollofpolls' November average gives FrP 32.5%, Labour 21.3%, Høyre 13.7% and a clear non-socialist majority. On 25 November, three weeks after the informal deadline of 20 November, Labour, Sp, SV and Rødt presented the 2027 budget agreement (national transport pass at NOK 499, a NOK 1.25 per litre diesel-tax cut demanded by Sp, 75% reimbursement of dental care over 75, Norgespris at 45 øre/kWh), but the Greens (MDG) refused to sign because emissions would rise in 2027: without their 8 seats the four parties hold 84 of 169 seats, one short of a majority. Labour-MDG talks continued on 26-27 November with the figures 'locked'; the Finance Committee tables its report on 30 November and the floor vote is set for 7 December: a defeat would force the government to resign.",
   "note_de": "Die Arbeiterpartei regiert nach dem Austritt der Zentrumspartei Anfang 2025 allein in der Minderheit (53 von 169 Sitzen); bei der Wahl vom 8. September 2025 behielt der rot-grüne Block die Mehrheit (88 Sitze). Die Fortschrittspartei von Sylvi Listhaug ist in allen Umfragen stärkste Partei und erreicht neue Rekorde: 33 % bei Norstat für NRK am 17. November (Höchstwert seit 2008) und 35,7 % bei Sentio am 22. November, bei Ap mit 20-21 % und Høyre mit 12,8-13,5 %, dem Tiefstwert seit 2009; der November-Durchschnitt von Pollofpolls ergibt FrP 32,5 %, Ap 21,3 %, Høyre 13,7 % und eine klare bürgerliche Mehrheit. Am 25. November, drei Wochen nach der informellen Frist vom 20. November, legten Ap, Sp, SV und Rødt die Vereinbarung zum Haushalt 2027 vor (landesweite Monatskarte für 499 Kronen, von Sp geforderte Dieselsteuersenkung um 1,25 Kronen je Liter, 75 % Erstattung der Zahnbehandlung über 75, Norgespris bei 45 Øre/kWh), doch die Grünen (MDG) weigerten sich zu unterschreiben, weil die Emissionen 2027 steigen würden: Ohne ihre 8 Sitze haben die vier Parteien 84 von 169 Mandaten, eines unter der Mehrheit. Die Gespräche Ap-MDG gingen am 26.-27. November bei 'festgezurrten' Zahlen weiter; der Finanzausschuss legt seinen Bericht am 30. November vor, die Plenarabstimmung ist für den 7. Dezember angesetzt: Eine Niederlage würde die Regierung zum Rücktritt zwingen."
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
   "fonte": "Norstat per NRK, Dagbladet e Vårt Land (pubblicato 17 novembre 2026)",
   "partiti": [
    {
     "partito": "FrP",
     "pct": 33,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Ap",
     "pct": 21.1,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Høyre",
     "pct": 12.8,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Rødt",
     "pct": 8.2,
     "famiglia": "sinistra"
    },
    {
     "partito": "SV",
     "pct": 5.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Sp",
     "pct": 4.8,
     "famiglia": "centro"
    },
    {
     "partito": "Venstre",
     "pct": 4.2,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Norstat for NRK, Dagbladet and Vårt Land (published 17 November 2026)",
   "fonte_de": "Norstat für NRK, Dagbladet und Vårt Land (veröffentlicht am 17. November 2026)"
  },
  "destra_principale": {
   "partito": "Fremskrittspartiet (FrP)",
   "leader": "Sylvi Listhaug",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 33,
   "pct_ultime_elezioni": 23.9,
   "trend": "in_crescita"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrosinistra",
   "coalizione": "destra_nazionalista",
   "commento_coalizione": "Con il FrP al 33-36% (record dal 2008 in Norstat, 35,7% in Sentio) e Høyre al 13-14%, i sondaggi di novembre 2026 danno al blocco borghese una netta maggioranza, anche se FrP e Høyre da soli avrebbero bisogno dei cristiano-democratici o dei liberali: Sylvi Listhaug sarebbe la prima premier di destra populista della Scandinavia, con Høyre come partner junior. È lo scenario più concreto di governo a guida nazional-populista tra i paesi analizzati, e la crisi di bilancio di dicembre potrebbe anticipare i tempi.",
   "commento_coalizione_en": "With the FrP at 33-36% (a record since 2008 in Norstat, 35.7% in Sentio) and Høyre at 13-14%, the November 2026 polls give the non-socialist bloc a clear majority, even if FrP and Høyre alone would need the Christian Democrats or the Liberals: Sylvi Listhaug would be Scandinavia's first right-populist prime minister, with Høyre as junior partner. It is the most concrete scenario of a national-populist-led government among the countries analysed, and December's budget crisis could bring it forward.",
   "commento_coalizione_de": "Mit der FrP bei 33-36 % (Rekord seit 2008 bei Norstat, 35,7 % bei Sentio) und Høyre bei 13-14 % geben die Umfragen vom November 2026 dem bürgerlichen Block eine klare Mehrheit, auch wenn FrP und Høyre allein die Christdemokraten oder die Liberalen bräuchten: Sylvi Listhaug wäre die erste rechtspopulistische Regierungschefin Skandinaviens, mit Høyre als Juniorpartner. Es ist das konkreteste Szenario einer nationalpopulistisch geführten Regierung unter den untersuchten Ländern, und die Haushaltskrise im Dezember könnte es beschleunigen."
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
   "note": "Governo FF-FG con l'appoggio di un gruppo di deputati indipendenti, insediato il 23 gennaio 2025. Accordo di rotazione: Simon Harris (FG) dovrebbe diventare Taoiseach verso la fine del 2027, dopo la presidenza irlandese dell'UE, come Martin ha confermato a novembre 2026 escludendo un passo indietro anticipato. Catherine Connolly (sostenuta dalla sinistra) è presidente dal novembre 2025. L'11 novembre 2026 governo e sindacati hanno firmato l'accordo salariale del pubblico impiego (+10,75% in 33 mesi, 5,2 miliardi). Nell'Ireland Thinks del 28 novembre il Sinn Féin scende al 20%, FG sale al 19%, FF è al 16%, i Socialdemocratici toccano il record del 12%, Independent Ireland è al 9% e Aontú scende al 6%; Red C (29 novembre) dà SF 22%, FG 17%, FF 15%, Aontú 7%.",
   "note_en": "FF-FG government backed by a group of independent TDs, sworn in on 23 January 2025. Rotation agreement: Simon Harris (FG) is due to become Taoiseach towards the end of 2027, after Ireland's EU presidency, as Martin confirmed in November 2026 while ruling out stepping aside early. Catherine Connolly (backed by the left) has been president since November 2025. On 11 November 2026 government and unions signed the public-sector pay deal (+10.75% over 33 months, EUR 5.2 billion). In the Ireland Thinks poll of 28 November Sinn Féin falls to 20%, FG rises to 19%, FF is at 16%, the Social Democrats hit a record 12%, Independent Ireland is at 9% and Aontú drops to 6%; Red C (29 November) has SF 22%, FG 17%, FF 15%, Aontú 7%.",
   "note_de": "FF-FG-Regierung mit Unterstützung einer Gruppe unabhängiger Abgeordneter, vereidigt am 23. Januar 2025. Rotationsvereinbarung: Simon Harris (FG) soll gegen Ende 2027, nach der irischen EU-Ratspräsidentschaft, Taoiseach werden, wie Martin im November 2026 bestätigte und einen früheren Rückzug ausschloss. Catherine Connolly (von der Linken unterstützt) ist seit November 2025 Präsidentin. Am 11. November 2026 unterzeichneten Regierung und Gewerkschaften den Tarifabschluss für den öffentlichen Dienst (+10,75 % in 33 Monaten, 5,2 Milliarden Euro). In der Ireland-Thinks-Umfrage vom 28. November fällt Sinn Féin auf 20 %, FG steigt auf 19 %, FF liegt bei 16 %, die Sozialdemokraten erreichen mit 12 % einen Rekord, Independent Ireland liegt bei 9 % und Aontú sinkt auf 6 %; Red C (29. November) sieht SF bei 22 %, FG 17 %, FF 15 %, Aontú 7 %."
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
   "data": "2026-11",
   "fonte": "Ireland Thinks / Sunday Independent (pubblicato 28 novembre 2026)",
   "partiti": [
    {
     "partito": "Sinn Féin",
     "pct": 20,
     "famiglia": "sinistra"
    },
    {
     "partito": "FG",
     "pct": 19,
     "famiglia": "centrodestra"
    },
    {
     "partito": "FF",
     "pct": 16,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SocDem",
     "pct": 12,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Independent Ireland",
     "pct": 9,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Aontú",
     "pct": 6,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Labour",
     "pct": 3,
     "famiglia": "centrosinistra"
    }
   ],
   "fonte_en": "Ireland Thinks / Sunday Independent (published 28 November 2026)",
   "fonte_de": "Ireland Thinks / Sunday Independent (veröffentlicht am 28. November 2026)"
  },
  "destra_principale": {
   "partito": "Aontú",
   "leader": "Peadar Tóibín",
   "gruppo_pe": "n/a",
   "pct_sondaggio": 6,
   "pct_ultime_elezioni": 3.9,
   "trend": "in_calo"
  },
  "scenario": {
   "trend": "centrodestra",
   "status_quo": "centrodestra",
   "coalizione": "centrodestra",
   "commento_coalizione": "Il quadro è frammentato: Sinn Féin è primo partito ma intorno al 20-22% e senza alleati sufficienti, mentre FF e FG insieme restano la combinazione più probabile, magari con Aontú o Independent Ireland come stampelle. La destra nazional-conservatrice (Aontú sceso al 6-7%, Independent Ireland al 5-9%) non ha alcuna prospettiva di guidare il governo.",
   "commento_coalizione_en": "The picture is fragmented: Sinn Féin is the largest party but at around 20-22% and without enough allies, while FF and FG together remain the most likely combination, perhaps propped up by Aontú or Independent Ireland. The national-conservative right (Aontú down to 6-7%, Independent Ireland at 5-9%) has no prospect of leading the government.",
   "commento_coalizione_de": "Das Bild ist zersplittert: Sinn Féin ist stärkste Partei, aber nur bei 20-22 % und ohne ausreichende Verbündete, während FF und FG zusammen die wahrscheinlichste Kombination bleiben, womöglich gestützt von Aontú oder Independent Ireland. Die nationalkonservative Rechte (Aontú auf 6-7 % gefallen, Independent Ireland bei 5-9 %) hat keine Aussicht, die Regierung zu führen."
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
   "note": "Governo AD di minoranza (91 seggi su 230) in carica dal 5 giugno 2025 dopo le terze elezioni in tre anni. Montenegro esclude accordi con Chega; il socialista António José Seguro ha vinto le presidenziali di febbraio 2026 battendo André Ventura al ballottaggio (66,8%-33,2%). Il 24 novembre 2026 il bilancio 2027 è passato nel voto finale con i voti di PSD e CDS, l'astensione di PS e JPP e il voto contrario di Chega, IL, Livre, PCP, BE e PAN; gli emendamenti approvati costano circa 800 milioni e portano il saldo 2027 da +0,1% a -0,2% del PIL. Subito dopo il PS ha fatto approvare, con i voti di Chega, l'IVA zero su un paniere di alimentari essenziali da gennaio a marzo 2027 finanziata abolendo l'aliquota IRS del 10% sugli affitti fino a 2.300 euro: Montenegro dice che il governo non la applicherà, Carneiro assicura che 'dal PS non verrà alcuna crisi politica' e Ventura sfida il premier a chiedere la fiducia. Nel tracking Pitagórica chiuso il 23 novembre il PS è al 30,3%, Chega al 27,5% e l'AD al 23,5%, con il 60% di disapprovazione del governo; la Católica (13-19 novembre) è l'unica a dare l'AD prima (26% contro 25% del PS e 23% di Chega).",
   "note_en": "AD minority government (91 of 230 seats) in office since 5 June 2025 after the third election in three years. Montenegro rules out deals with Chega; the socialist António José Seguro won the February 2026 presidential election, beating André Ventura in the run-off (66.8%-33.2%). On 24 November 2026 the 2027 budget passed its final vote with the votes of PSD and CDS, the abstention of PS and JPP and Chega, IL, Livre, PCP, BE and PAN against; the approved amendments cost about EUR 800 million and move the 2027 balance from +0.1% to -0.2% of GDP. Right afterwards the PS, with Chega's votes, passed zero VAT on a basket of essential foods from January to March 2027, funded by scrapping the 10% income-tax rate on rents up to EUR 2,300: Montenegro says the government will not implement it, Carneiro insists 'there will be no political crisis from the PS' and Ventura challenges the prime minister to seek a confidence vote. In the Pitagórica tracker closed on 23 November the PS is at 30.3%, Chega at 27.5% and the AD at 23.5%, with 60% disapproving of the government; Católica (13-19 November) is the only pollster putting the AD first (26% to 25% for the PS and 23% for Chega).",
   "note_de": "AD-Minderheitsregierung (91 von 230 Sitzen), seit dem 5. Juni 2025 im Amt nach der dritten Wahl in drei Jahren. Montenegro schließt Absprachen mit Chega aus; der Sozialist António José Seguro gewann die Präsidentschaftswahl im Februar 2026 gegen André Ventura in der Stichwahl (66,8 % zu 33,2 %). Am 24. November 2026 passierte der Haushalt 2027 die Schlussabstimmung mit den Stimmen von PSD und CDS, der Enthaltung von PS und JPP und den Gegenstimmen von Chega, IL, Livre, PCP, BE und PAN; die angenommenen Änderungen kosten rund 800 Millionen Euro und drücken den Saldo 2027 von +0,1 % auf -0,2 % des BIP. Gleich danach setzte die PS mit den Stimmen von Chega eine Nullsteuer auf einen Korb von Grundnahrungsmitteln von Januar bis März 2027 durch, finanziert durch die Abschaffung des Einkommensteuersatzes von 10 % auf Mieten bis 2.300 Euro: Montenegro erklärt, die Regierung werde sie nicht umsetzen, Carneiro versichert, 'von der PS wird keine politische Krise kommen', und Ventura fordert den Premier auf, die Vertrauensfrage zu stellen. Im Pitagórica-Tracking bis zum 23. November liegt die PS bei 30,3 %, Chega bei 27,5 % und die AD bei 23,5 %, bei 60 % Ablehnung der Regierung; die Católica (13.-19. November) ist das einzige Institut, das die AD vorn sieht (26 % gegenüber 25 % für die PS und 23 % für Chega)."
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
   "fonte": "PolitPro, media ponderata (24 novembre 2026)",
   "partiti": [
    {
     "partito": "PS",
     "pct": 28.2,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Chega",
     "pct": 25.3,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "AD",
     "pct": 23.7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "IL",
     "pct": 7,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Livre",
     "pct": 4.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "CDU",
     "pct": 3.3,
     "famiglia": "sinistra"
    },
    {
     "partito": "BE",
     "pct": 2.2,
     "famiglia": "sinistra"
    }
   ],
   "fonte_en": "PolitPro, weighted average (24 November 2026)",
   "fonte_de": "PolitPro, gewichteter Durchschnitt (24. November 2026)"
  },
  "destra_principale": {
   "partito": "Chega",
   "leader": "André Ventura",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 25.3,
   "pct_ultime_elezioni": 22.8,
   "trend": "stabile"
  },
  "scenario": {
   "trend": "destra_nazionalista",
   "status_quo": "centrodestra",
   "coalizione": "centrosinistra",
   "commento_coalizione": "PS e Chega restano i primi due partiti (28-30% e 25-28%) con l'AD al 23-26%, salvo la Católica che a novembre dà l'AD prima di un punto: se si votasse oggi il PS sarebbe il candidato più probabile a un governo di minoranza, ma la somma AD+Chega+IL resta maggioritaria. Il bilancio 2027 approvato il 24 novembre allontana la crisi; se la crescita di Chega riprende, Ventura renderebbe difficile al PSD mantenere il cordone sanitario.",
   "commento_coalizione_en": "PS and Chega remain the top two parties (28-30% and 25-28%) with the AD at 23-26%, except for Católica, which in November puts the AD first by one point: if the vote were held today the PS would be the most likely candidate for a minority government, but AD+Chega+IL together still hold a majority. The 2027 budget approved on 24 November pushes a crisis further away; if Chega's growth resumes, Ventura would make it hard for the PSD to maintain the cordon sanitaire.",
   "commento_coalizione_de": "PS und Chega bleiben die beiden stärksten Parteien (28-30 % und 25-28 %), die AD liegt bei 23-26 %, außer bei der Católica, die die AD im November um einen Punkt vorn sieht: Würde heute gewählt, wäre die PS der wahrscheinlichste Kandidat für eine Minderheitsregierung, doch AD+Chega+IL haben zusammen weiterhin die Mehrheit. Der am 24. November verabschiedete Haushalt 2027 rückt eine Krise in die Ferne; nimmt das Wachstum von Chega wieder Fahrt auf, würde Ventura es der PSD schwer machen, den Cordon sanitaire zu halten."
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
   "note": "Nea Dimokratia governa da sola con maggioranza assoluta (156 seggi) dal giugno 2023. Il consenso è crollato dal 40,6% a circa il 30% per caro-vita, scandalo OPEKEPE e strage di Tempi; l'opposizione è frammentata tra il nuovo partito di Tsipras (ELAS), PASOK, Elliniki Lysi e il movimento di Maria Karystianou. Il 10 novembre Mitsotakis ha dichiarato che si assumerebbe 'le proprie responsabilità' se ND scendesse sotto il 25%, ha escluso ogni collaborazione con Tsipras e con i partiti alla sua destra e ha indicato nel PASOK l'unico partner possibile in mancanza di una maggioranza autonoma. Elezioni anticipate escluse: si vota a scadenza nella primavera 2027. I sondaggi di novembre sono stabili: Opinion Poll (10-13 novembre) ND 30,3%, ELAS 15,9%, PASOK 12,6%, Elliniki Lysi 7,2%, KKE 7,1%, Plefsi 5,8%, Elpida 4,5%; Pulse (11-14 novembre) ND 30%, ELAS 16%; Metron Analysis (19 novembre) ND 29,5%, ELAS 15,3%, PASOK 13,3%; un ipotetico partito di Samaras raccoglierebbe il 14% di interesse 'certo o probabile' (Pulse).",
   "note_en": "New Democracy governs alone with an absolute majority (156 seats) since June 2023. Its support has collapsed from 40.6% to about 30% over the cost of living, the OPEKEPE scandal and the Tempi rail disaster; the opposition is fragmented between Tsipras' new party (ELAS), PASOK, Elliniki Lysi and Maria Karystianou's movement. On 10 November Mitsotakis said he would 'take responsibility' if ND fell below 25%, ruled out any cooperation with Tsipras and with the parties to his right and named PASOK as the only possible partner failing an outright majority. Snap election ruled out: the vote is due at term in spring 2027. November polls are stable: Opinion Poll (10-13 November) ND 30.3%, ELAS 15.9%, PASOK 12.6%, Elliniki Lysi 7.2%, KKE 7.1%, Plefsi 5.8%, Elpida 4.5%; Pulse (11-14 November) ND 30%, ELAS 16%; Metron Analysis (19 November) ND 29.5%, ELAS 15.3%, PASOK 13.3%; a hypothetical Samaras party would draw 14% 'certain or likely' interest (Pulse).",
   "note_de": "Nea Dimokratia regiert seit Juni 2023 allein mit absoluter Mehrheit (156 Sitze). Die Zustimmung ist wegen Lebenshaltungskosten, OPEKEPE-Skandal und Zugunglück von Tempi von 40,6 % auf rund 30 % eingebrochen; die Opposition ist zersplittert zwischen Tsipras' neuer Partei (ELAS), PASOK, Elliniki Lysi und der Bewegung von Maria Karystianou. Am 10. November erklärte Mitsotakis, er werde 'Verantwortung übernehmen', falls die ND unter 25 % fiele, schloss jede Zusammenarbeit mit Tsipras und den Parteien rechts von ihm aus und nannte die PASOK als einzigen möglichen Partner ohne eigene Mehrheit. Neuwahlen ausgeschlossen: Gewählt wird regulär im Frühjahr 2027. Die November-Umfragen sind stabil: Opinion Poll (10.-13. November) ND 30,3 %, ELAS 15,9 %, PASOK 12,6 %, Elliniki Lysi 7,2 %, KKE 7,1 %, Plefsi 5,8 %, Elpida 4,5 %; Pulse (11.-14. November) ND 30 %, ELAS 16 %; Metron Analysis (19. November) ND 29,5 %, ELAS 15,3 %, PASOK 13,3 %; eine hypothetische Samaras-Partei fände bei 14 % 'sicheres oder wahrscheinliches' Interesse (Pulse)."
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
   "fonte": "Opinion Poll per Action24 (10-13 novembre 2026), stima di voto",
   "partiti": [
    {
     "partito": "ND",
     "pct": 30.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "ELAS (Tsipras)",
     "pct": 15.9,
     "famiglia": "sinistra"
    },
    {
     "partito": "PASOK",
     "pct": 12.6,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Elliniki Lysi",
     "pct": 7.2,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "KKE",
     "pct": 7.1,
     "famiglia": "sinistra"
    },
    {
     "partito": "Plefsi Eleftherias",
     "pct": 5.8,
     "famiglia": "sinistra"
    },
    {
     "partito": "Elpida (Karystianou)",
     "pct": 4.5,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Opinion Poll for Action24 (10-13 November 2026), vote estimate",
   "fonte_de": "Opinion Poll für Action24 (10.-13. November 2026), Stimmenschätzung"
  },
  "destra_principale": {
   "partito": "Elliniki Lysi",
   "leader": "Kyriakos Velopoulos",
   "gruppo_pe": "ECR",
   "pct_sondaggio": 7.2,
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
   "note": "Governo di concordanza permanente a sette membri (formula 2-2-2-1 dal 2008). La presidenza ruota ogni anno: nel 2026 spetta a Guy Parmelin dell'UDC, che è il primo partito con 62 seggi al Consiglio nazionale. Nessun partito 'guida' l'esecutivo. Parmelin lascia il Consiglio federale a fine anno: il 20 novembre il gruppo UDC ha scelto il ticket Thomas Aeschi (Zugo) e Michael Graber (Vallese), escludendo la romanda Céline Amaudruz, una scelta criticata persino da Blocher ('incidente') e definita dalla stampa 'ticket dei duri'; i Verdi presentano un proprio candidato e si parla di Mauro Poggia (MCG) come candidato esterno. L'Assemblea federale elegge il successore il 9 dicembre 2026; la formula 2-2-2-1 non è in discussione. Nelle votazioni federali del 29 novembre è stato respinto l'aumento dell'IVA di 0,4 punti per finanziare la tredicesima AVS (44,8% di sì, solo Basilea Città e Neuchâtel favorevoli), lasciando aperto il finanziamento; approvate l'iniziativa contro i fuochi d'artificio (59,8%) e la revisione della legge sul materiale bellico (54,3%), respinta l'iniziativa del Centro sulla tassazione delle coppie (41,1%).",
   "note_en": "Permanent seven-member consensus government (2-2-2-1 formula since 2008). The presidency rotates every year: in 2026 it falls to Guy Parmelin of the SVP, the largest party with 62 seats in the National Council. No party 'leads' the executive. Parmelin leaves the Federal Council at the end of the year: on 20 November the SVP group chose the ticket of Thomas Aeschi (Zug) and Michael Graber (Valais), leaving out the French-speaking Céline Amaudruz, a choice criticised even by Blocher ('an accident') and dubbed the 'hardliners' ticket' by the press; the Greens are fielding their own candidate and Mauro Poggia (MCG) is discussed as an outside candidate. The Federal Assembly elects the successor on 9 December 2026; the 2-2-2-1 formula is not in question. In the federal votes of 29 November the 0.4-point VAT increase to fund the 13th AHV pension was rejected (44.8% yes, only Basel-Stadt and Neuchâtel in favour), leaving the financing unresolved; the fireworks initiative (59.8%) and the revision of the War Material Act (54.3%) were approved, the Centre's initiative on couples' taxation rejected (41.1%).",
   "note_de": "Dauerhafte Konkordanzregierung mit sieben Mitgliedern (Zauberformel 2-2-2-1 seit 2008). Das Präsidium wechselt jährlich: 2026 hat es Guy Parmelin von der SVP, der stärksten Partei mit 62 Sitzen im Nationalrat. Keine Partei 'führt' die Exekutive. Parmelin verlässt den Bundesrat Ende Jahr: Am 20. November wählte die SVP-Fraktion das Ticket Thomas Aeschi (Zug) und Michael Graber (Wallis) und ließ die Romande Céline Amaudruz aus, eine selbst von Blocher ('Betriebsunfall') kritisierte Wahl, die die Presse 'Hardliner-Ticket' nennt; die Grünen stellen einen eigenen Kandidaten, und Mauro Poggia (MCG) wird als Sprengkandidat gehandelt. Die Bundesversammlung wählt den Nachfolger am 9. Dezember 2026; die Formel 2-2-2-1 steht nicht zur Debatte. Bei den eidgenössischen Abstimmungen vom 29. November wurde die Mehrwertsteuererhöhung um 0,4 Punkte zur Finanzierung der 13. AHV-Rente abgelehnt (44,8 % Ja, nur Basel-Stadt und Neuenburg dafür), womit die Finanzierung offen bleibt; angenommen wurden die Feuerwerksinitiative (59,8 %) und die Revision des Kriegsmaterialgesetzes (54,3 %), abgelehnt die Mitte-Initiative zur Ehepaarbesteuerung (41,1 %)."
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
   "note": "Coalizione Reform-Eesti 200 (SDE espulsa a marzo 2025) ridotta a 50 seggi su 101 dopo le defezioni di due deputati nel 2026; governo molto impopolare: i due partiti di coalizione sommano il 13,2% nell'aggregato Norstat del 26 ottobre-21 novembre, dove Keskerakond (26%) resta primo davanti a Isamaa (21,3%) e alla SDE (18,3%), mentre Reform scende al 12,5% ed Eesti 200 allo 0,7%; nella rilevazione settimanale del 16-21 novembre la SDE tocca il record del 19,7%, appaiata a Isamaa, e Kantar Emor (9-18 novembre) la dà già seconda al 20,5%. La mozione di sfiducia del 19 ottobre è fallita (34 sì su 51 necessari). A quattro mesi dal voto del 7 marzo 2027 il bilancio 2027 (entrate 19,4 miliardi, spese 20,2) ha superato la seconda lettura l'11 novembre (mozione di rinvio respinta 47-50) e va al voto finale il 9 dicembre; Vseviov è il candidato premier della SDE ed EKRE punta su energia a basso costo e prezzi alimentari.",
   "note_en": "Reform-Eesti 200 coalition (SDE expelled in March 2025) reduced to 50 of 101 seats after two MPs defected in 2026; a deeply unpopular government: the two coalition parties add up to 13.2% in the Norstat aggregate of 26 October-21 November, where Keskerakond (26%) stays first ahead of Isamaa (21.3%) and the SDE (18.3%), while Reform falls to 12.5% and Eesti 200 to 0.7%; in the weekly wave of 16-21 November the SDE hits a record 19.7%, level with Isamaa, and Kantar Emor (9-18 November) already has it second at 20.5%. The no-confidence motion of 19 October failed (34 votes of the 51 needed). Four months before the vote of 7 March 2027 the 2027 budget (revenue EUR 19.4 billion, spending 20.2) passed its second reading on 11 November (motion to interrupt rejected 47-50) and goes to the final vote on 9 December; Vseviov is the SDE's candidate for prime minister and EKRE campaigns on cheap energy and food prices.",
   "note_de": "Koalition Reform-Eesti 200 (SDE im März 2025 ausgeschlossen), nach dem Abgang zweier Abgeordneter 2026 auf 50 von 101 Sitzen geschrumpft; sehr unbeliebte Regierung: Die beiden Koalitionsparteien kommen im Norstat-Aggregat vom 26. Oktober bis 21. November zusammen auf 13,2 %, Keskerakond (26 %) bleibt vorn vor Isamaa (21,3 %) und der SDE (18,3 %), während Reform auf 12,5 % und Eesti 200 auf 0,7 % fallen; in der Wochenerhebung vom 16.-21. November erreicht die SDE mit 19,7 % einen Rekord, gleichauf mit Isamaa, und Kantar Emor (9.-18. November) sieht sie mit 20,5 % bereits auf Platz zwei. Der Misstrauensantrag vom 19. Oktober scheiterte (34 von 51 nötigen Stimmen). Vier Monate vor der Wahl am 7. März 2027 passierte der Haushalt 2027 (Einnahmen 19,4 Milliarden, Ausgaben 20,2) am 11. November die zweite Lesung (Vertagungsantrag mit 47-50 abgelehnt) und kommt am 9. Dezember zur Schlussabstimmung; Vseviov ist der Spitzenkandidat der SDE, EKRE setzt auf billige Energie und Lebensmittelpreise."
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
   "fonte": "Norstat / Institute for Societal Studies (26 ott - 21 nov 2026, aggregato di quattro settimane), via ERR",
   "partiti": [
    {
     "partito": "Keskerakond",
     "pct": 26,
     "famiglia": "centro"
    },
    {
     "partito": "Isamaa",
     "pct": 21.3,
     "famiglia": "centrodestra"
    },
    {
     "partito": "SDE",
     "pct": 18.3,
     "famiglia": "centrosinistra"
    },
    {
     "partito": "Reform",
     "pct": 12.5,
     "famiglia": "centro"
    },
    {
     "partito": "EKRE",
     "pct": 12.1,
     "famiglia": "destra_nazionalista"
    },
    {
     "partito": "Parempoolsed",
     "pct": 5.6,
     "famiglia": "centrodestra"
    },
    {
     "partito": "Eesti 200",
     "pct": 0.7,
     "famiglia": "centro"
    }
   ],
   "fonte_en": "Norstat / Institute for Societal Studies (26 Oct - 21 Nov 2026, four-week aggregate), via ERR",
   "fonte_de": "Norstat / Institute for Societal Studies (26. Okt. - 21. Nov. 2026, Vier-Wochen-Aggregat), via ERR"
  },
  "destra_principale": {
   "partito": "EKRE",
   "leader": "Martin Helme",
   "gruppo_pe": "PfE",
   "pct_sondaggio": 12.1,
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
   "note": "Alle elezioni del 3/10/2026 Apvienotais saraksts (AS) ha stravinto: 41 seggi su 100, contro 17 di LPV, 15 di SV-AJ, 10 di NA, 10 dei Progresīvie e 7 di JV, mentre ZZS resta fuori dalla Saeima per la prima volta in 24 anni. Dopo l'insediamento della nuova Saeima (3 novembre) e l'incarico del presidente Rinkēvičs (4 novembre), il 15 novembre Kulbergs ha chiuso l'accordo con la nazional-conservatrice Nacionālā apvienība e il 17 novembre la Saeima ha approvato il secondo governo Kulbergs con 57 voti a 34: 50 deputati della coalizione AS-NA (51 seggi) più i 7 di Latvija pirmajā vietā di Šlesers, che sostiene il governo dall'esterno senza farne parte. Al posto di un accordo di coalizione classico c'è un 'piano di riforme'; NA ha gli Interni (Dombrava), il Welfare (Indriksone) e la Cultura (Puntulis), le Finanze vanno all'economista indipendente Kārlis Purgailis e il ministero del Clima e dell'energia sarà soppresso. Il programma prevede una revisione immediata di 600 milioni di spesa, 3 miliardi di risparmi in quattro anni e meno ministeri dal 2027; il bilancio 2027 slitta a gennaio. L'opposizione critica l'approvazione in un solo giorno e i 'regali a Šlesers'.",
   "note_en": "In the election of 3 October 2026 the United List (AS) won by a landslide: 41 of 100 seats, against 17 for LPV, 15 for SV-AJ, 10 for NA, 10 for the Progressives and 7 for JV, while ZZS is out of the Saeima for the first time in 24 years. After the new Saeima convened (3 November) and President Rinkēvičs issued the mandate (4 November), on 15 November Kulbergs sealed a deal with the national-conservative National Alliance and on 17 November the Saeima approved the second Kulbergs government by 57 votes to 34: 50 MPs of the AS-NA coalition (51 seats) plus the 7 of Šlesers' Latvia First, which backs the government from outside without joining it. Instead of a classic coalition agreement there is a 'reform plan'; NA holds the Interior (Dombrava), Welfare (Indriksone) and Culture (Puntulis) ministries, Finance goes to the independent economist Kārlis Purgailis and the Climate and Energy Ministry will be abolished. The programme foresees an immediate review of EUR 600 million of spending, EUR 3 billion of savings over four years and fewer ministries from 2027; the 2027 budget slips to January. The opposition criticises the one-day approval and the 'gifts to Šlesers'.",
   "note_de": "Bei der Wahl vom 3. Oktober 2026 gewann die Vereinigte Liste (AS) haushoch: 41 von 100 Sitzen gegenüber 17 für LPV, 15 für SV-AJ, 10 für NA, 10 für die Progressiven und 7 für JV, während ZZS zum ersten Mal seit 24 Jahren nicht in der Saeima vertreten ist. Nach der Konstituierung der neuen Saeima (3. November) und dem Auftrag von Präsident Rinkēvičs (4. November) schloss Kulbergs am 15. November die Einigung mit der nationalkonservativen Nationalen Allianz, und am 17. November bestätigte die Saeima die zweite Regierung Kulbergs mit 57 zu 34 Stimmen: 50 Abgeordnete der Koalition AS-NA (51 Sitze) plus die 7 von Šlesers' Lettland zuerst, das die Regierung von außen stützt, ohne ihr anzugehören. Statt eines klassischen Koalitionsvertrags gibt es einen 'Reformplan'; NA hält Inneres (Dombrava), Soziales (Indriksone) und Kultur (Puntulis), die Finanzen gehen an den parteilosen Ökonomen Kārlis Purgailis, das Ministerium für Klima und Energie wird abgeschafft. Das Programm sieht eine sofortige Überprüfung von 600 Millionen Euro Ausgaben, 3 Milliarden Einsparungen in vier Jahren und weniger Ministerien ab 2027 vor; der Haushalt 2027 rutscht auf Januar. Die Opposition kritisiert die Bestätigung an einem einzigen Tag und die 'Geschenke an Šlesers'."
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
   "note": "A giugno 2026 i socialdemocratici hanno rotto con la populista Nemuno aušra; la premier Ruginienė si è dimessa e il leader LSDP Sinkevičius è stato insediato il 14/7 alla guida di una coalizione con maggioranza risicata (circa 76 seggi su 141). Il governo resta impopolare e i conservatori TS-LKD guidano i sondaggi. Il 19 novembre, dopo la prima lettura, il Seimas ha rinviato al governo il bilancio 2027 (deficit al 3,8% del PIL, debito al 48,2%) per la revisione: due commissioni lo hanno respinto e le critiche vengono anche dalla coalizione, con il leader dei Democratici Virginijus Sinkevičius che 'non può sostenere il testo attuale' e attriti sul ministro delle Finanze Valys; la seconda lettura è fissata per il 1° dicembre. Nel Baltijos tyrimai per ELTA del 23 ottobre-9 novembre (quote sul totale degli intervistati, 25,8% di indecisi) TS-LKD è al 13%, LSDP al 10,9%, LVŽS e Nemuno aušra al 10,1%, i liberali al 7,2%.",
   "note_en": "In June 2026 the Social Democrats broke with the populist Nemuno aušra; prime minister Ruginienė resigned and LSDP leader Sinkevičius was sworn in on 14 July at the head of a coalition with a razor-thin majority (about 76 of 141 seats). The government remains unpopular and the conservative TS-LKD leads the polls. On 19 November, after the first reading, the Seimas sent the 2027 budget (deficit 3.8% of GDP, debt 48.2%) back to the government for revision: two committees rejected it and criticism also comes from within the coalition, with Democrats leader Virginijus Sinkevičius saying his group 'cannot support the current draft' and friction over Finance Minister Valys; the second reading is set for 1 December. In the Baltijos tyrimai poll for ELTA of 23 October-9 November (shares of all respondents, 25.8% undecided) TS-LKD is at 13%, LSDP at 10.9%, LVŽS and Nemuno aušra at 10.1%, the Liberals at 7.2%.",
   "note_de": "Im Juni 2026 brachen die Sozialdemokraten mit der populistischen Nemuno aušra; Ministerpräsidentin Ruginienė trat zurück, und LSDP-Chef Sinkevičius wurde am 14. Juli an der Spitze einer Koalition mit hauchdünner Mehrheit (rund 76 von 141 Sitzen) vereidigt. Die Regierung bleibt unbeliebt, die konservative TS-LKD führt die Umfragen an. Am 19. November verwies der Seimas den Haushalt 2027 (Defizit 3,8 % des BIP, Schulden 48,2 %) nach der ersten Lesung zur Überarbeitung an die Regierung zurück: Zwei Ausschüsse lehnten ihn ab, und Kritik kommt auch aus der Koalition, Demokraten-Chef Virginijus Sinkevičius 'kann den aktuellen Entwurf nicht unterstützen', dazu Spannungen um Finanzminister Valys; die zweite Lesung ist für den 1. Dezember angesetzt. In der Baltijos-tyrimai-Umfrage für ELTA vom 23. Oktober bis 9. November (Anteile aller Befragten, 25,8 % Unentschlossene) liegt TS-LKD bei 13 %, LSDP bei 10,9 %, LVŽS und Nemuno aušra bei 10,1 %, die Liberalen bei 7,2 %."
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
   "note": "Repubblica presidenziale senza primo ministro: il gabinetto è nominato dal presidente Christodoulides (indipendente, ex DISY). Dopo le legislative del 24/5/2026 EDEK e DIPA hanno perso tutti i seggi e il governo si regge in Parlamento solo su DIKO (8 seggi su 56). Nel sondaggio RAI per Alpha (21 settembre-5 ottobre, pubblicato l'8 novembre) il 64% è insoddisfatto di Christodoulides e il 59% ritiene che il paese vada nella direzione sbagliata. Il 28 novembre gli iscritti di DISY hanno scelto Averof Neophytou come candidato alle presidenziali del 2028 con circa il 71% (10.518 voti) contro il 29% di Giorgos Pamboridis, con un'affluenza del 30,9%; Pamboridis ha riconosciuto la sconfitta senza promettere sostegno, Harris Georgiades ha annunciato che non appoggerà Neophytou e la leader Annita Demetriou chiede unità. Christodoulides giudica 'prematuro' il dibattito sulla sua ricandidatura.",
   "note_en": "Presidential republic without a prime minister: the cabinet is appointed by President Christodoulides (independent, ex-DISY). After the parliamentary election of 24 May 2026 EDEK and DIPA lost all their seats and the government relies in parliament only on DIKO (8 of 56 seats). In the RAI poll for Alpha (21 September-5 October, published 8 November) 64% are dissatisfied with Christodoulides and 59% think the country is heading in the wrong direction. On 28 November DISY members chose Averof Neophytou as candidate for the 2028 presidential election with about 71% (10,518 votes) against 29% for Giorgos Pamboridis, on a 30.9% turnout; Pamboridis conceded without pledging support, Harris Georgiades announced he will not back Neophytou and leader Annita Demetriou calls for unity. Christodoulides considers the debate on his own re-election bid 'premature'.",
   "note_de": "Präsidialrepublik ohne Ministerpräsidenten: Das Kabinett wird von Präsident Christodoulides (parteilos, ex-DISY) ernannt. Nach der Parlamentswahl vom 24. Mai 2026 verloren EDEK und DIPA alle Sitze, und die Regierung stützt sich im Parlament nur auf DIKO (8 von 56 Sitzen). In der RAI-Umfrage für Alpha (21. September - 5. Oktober, veröffentlicht am 8. November) sind 64 % mit Christodoulides unzufrieden und 59 % meinen, das Land gehe in die falsche Richtung. Am 28. November wählten die DISY-Mitglieder Averof Neophytou mit rund 71 % (10.518 Stimmen) gegen 29 % für Giorgos Pamboridis zum Kandidaten für die Präsidentschaftswahl 2028, bei 30,9 % Beteiligung; Pamboridis räumte die Niederlage ein, ohne Unterstützung zuzusagen, Harris Georgiades kündigte an, Neophytou nicht zu unterstützen, und die Vorsitzende Annita Demetriou mahnt zur Einheit. Christodoulides hält die Debatte über seine eigene Wiederkandidatur für 'verfrüht'."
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
   "commento_coalizione": "Nel sistema presidenziale conta il voto del 2028: DISY è tornato primo partito, ha scelto Averof Neophytou come candidato (28 novembre 2026) e i partiti centristi che sostengono Christodoulides sono crollati, quindi il prossimo presidente verrebbe probabilmente dall'area di centrodestra, se DISY resta unito. ELAM, terza forza all'11%, può pesare come ago della bilancia al ballottaggio ma non ha la massa per esprimere un presidente entro il 2030.",
   "commento_coalizione_en": "In the presidential system the 2028 vote is what counts: DISY is back as the largest party, has chosen Averof Neophytou as its candidate (28 November 2026) and the centrist parties backing Christodoulides have collapsed, so the next president would probably come from the centre-right, if DISY stays united. ELAM, the third force at 11%, can tip the balance in the run-off but lacks the mass to produce a president by 2030.",
   "commento_coalizione_de": "Im Präsidialsystem zählt die Wahl 2028: DISY ist wieder stärkste Partei, hat Averof Neophytou als Kandidaten gewählt (28. November 2026), und die Christodoulides stützenden Zentrumsparteien sind eingebrochen, der nächste Präsident käme also wahrscheinlich aus dem Mitte-rechts-Lager, sofern DISY geeint bleibt. ELAM, dritte Kraft bei 11 %, kann in der Stichwahl das Zünglein an der Waage sein, hat aber nicht die Masse, bis 2030 einen Präsidenten zu stellen."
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
