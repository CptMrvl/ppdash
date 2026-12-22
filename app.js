{
// ===== Textes =====
const TX = {
  fr: {
    mainTabs: ["Synthèse","Portefeuille","Analyse","Contrôle"],
    subTabs: {"1":["Allocation","Positions","Revenus et frais"],"2":["Risque","Backtest","Projection"]},
    settingsTitle: "Réglages",
    wBenchStale: "Les cours du benchmark s'arrêtent au {d} (titre inactif ou non mis à jour) : la comparaison est faussée après cette date. Choisis un autre benchmark.",
    fromLabel: "Depuis le",
    cRiskTx: "Risque par classification",
    cRiskTxSub: "Titres des Investissements rattachés à chaque classification de premier niveau, au prorata de leurs poids ; comptes de dépôt exclus. Chaque poche est mesurée sur ses propres détentions (TTWROR p.a. dès un an). Pas de ratio sous 26 semaines.",
    cCorr: "Corrélations entre classifications",
    cCorrSub: "Corrélation des rendements hebdomadaires sur la période choisie. Proche de 1 : les poches montent et baissent ensemble ; proche de 0 ou négative : elles se diversifient. Il faut 26 semaines communes.",
    outsideAlloc: "Hors allocation : {v} sans classification (crypto, espèces…), exclus de la base de calcul comme dans le rééquilibrage de PP.",
    days: "{n} jours",
    brand: "Tableau de bord pour Portfolio Performance",
    heroTitle: "Tes investissements, analysés sur ton appareil",
    heroText: "Ouvre ton fichier Portfolio Performance : la page calcule ta performance, ta composition, ton risque et un backtest, comparés au benchmark de ton choix.",
    fact1: "Rien n'est envoyé ni enregistré : le fichier est lu dans ton navigateur.",
    fact2: "Formats binaire et XML. Les fichiers chiffrés ne sont pas pris en charge.",
    fact3: "Benchmark au choix : saisis le ticker ou l'ISIN d'un titre de ton fichier.",
    indep: "Outil indépendant, non affilié au projet Portfolio Performance.",
    dropTitle: "Dépose ton fichier ici",
    dropSub: "ou touche pour le choisir (.portfolio ou .xml)",
    dropBtn: "Ouvrir un fichier",
    reading: "Lecture du fichier…",
    wealth: "Patrimoine total",
    benchLabel: "Benchmark (ticker, ISIN ou nom)",
    envLabel: "Filtrer",
    periodLabel: "Période",
    otherFile: "Autre fichier",
    settings: "Réglages de calcul",
    envIncl: "Comptes compris dans « Investissements » (chaque compte de titres avec son compte de référence ; les comptes de dépôt seuls, comme les livrets, sont exclus par défaut) :",
    outLabel: "Distributions (sortantes)",
    outFlow: "Retraits (comme PP)",
    outFee: "Frais",
    rfLabel: "Taux sans risque (Sharpe)",
    rfEcb: "Taux de dépôt BCE",
    rfFixed: "Taux fixe",
    rfRate: "Taux annuel (%)",
    methodTitle: "Méthode et limites",
    tabs: ["Performance","Composition","Risque","État des actifs","Paiements et frais","Backtest","Projection","Contrôle d'intégrité"],
    per: {"all":"Depuis le début","ytd":"YTD","custom":"Depuis le {d}","1y":"1 an","3y":"3 ans","5y":"5 ans"},
    total: "Total",
    invested: "{a} investis, {b} à côté (livrets, comptes non cochés)",
    since: "Depuis le {d}",
    findUp: "Depuis le {d}, tes investissements ont gagné {g}",
    findDown: "Depuis le {d}, tes investissements ont perdu {g}",
    vsBench: "Les mêmes dépôts dans {b} auraient gagné {g}.",
    noBenchFound: "Aucun titre trouvé : ajoute-le dans PP pour qu'il télécharge ses cours.",
    autoBench: "choisi automatiquement",
    benchNone: "Sans benchmark",
    kGain: "Gain net",
    kGainC: "{v} de dépôts nets sur la période",
    kGap: "Écart avec le benchmark",
    kGapC: "Gain en {b} : {v}",
    kTwr: "TTWROR : placements seuls",
    kTwrAn: "p.a., {b} : {v}",
    kTwrCum: "Cumul : {a} contre {b}",
    kTwrP: "{b} : {v}",
    kIrr: "TRI : dépôts compris",
    kIrrAn: "par an",
    kIrrP: "sur la période",
    vs: "{b} : {v}",
    cValue: "Valeur et dépôts",
    lValue: "Portefeuille",
    lBenchSame: "Mêmes dépôts dans le benchmark",
    lFlows: "Dépôts et retraits cumulés",
    cIdx: "Performance, base 100",
    cIdxSub: "Effet des dépôts et retraits retiré (TTWROR).",
    cMonths: "Rendement mensuel",
    cMonthsSub: "TTWROR, sur tout l'historique du filtre.",
    cYears: "Année par année",
    cYearsSub: "Investissements, TTWROR.",
    year: "Année",
    portfolio: "Portefeuille",
    gain: "Gain",
    cContrib: "Plus gros gains et pertes",
    cContribSub: "Par titre, depuis le début : plus-values réalisées et latentes, dividendes, frais et taxes. * = soldé.",
    cEnv: "Par compte",
    cEnvSub: "Sur la période choisie : Investissements, ensemble du portefeuille, chaque compte de titres avec son compte de référence, et tes comptes groupés.",
    envelope: "Compte",
    value: "Valeur du marché",
    gap: "Écart",
    months: ["Janv.","Févr.","Mars","Avr.","Mai","Juin","Juil.","Août","Sept.","Oct.","Nov.","Déc."],
    groupBy: "Regrouper par",
    byEnv: "Compte",
    bySec: "Titre",
    cActual: "Allocation actuelle",
    cActualSub: "Titres des Investissements.",
    cTarget: "Allocation cible",
    cTargetSub: "Tirée de la taxonomie si elle a des allocations cibles, modifiable ici.",
    cGaps: "Écart avec la cible",
    pocket: "Classification",
    share: "% réel",
    target: "Allocation",
    gapPts: "Delta %",
    gapEur: "Delta ({c})",
    noTarget: "Saisis des cibles pour voir les écarts.",
    unclassified: "Sans classification",
    targetSum: "Total des cibles : {v}",
    nextBuy: "Sans rien vendre, un versement de {i} réduirait le plus les écarts ainsi :",
    amount: "Montant",
    cWealth: "Patrimoine par compte",
    cWealthSub: "Tous les comptes, cochés ou non.",
    cash: "Espèces",
    rSharpe: "Sharpe",
    rSortino: "Sortino",
    rVol: "Volatilité",
    rDd: "Diminution maximale",
    rBeta: "Bêta au benchmark",
    rBetaC: "Corrélation : {v}",
    rWorst: "Pire mois",
    short: "Historique trop court",
    rNote: "Sharpe : rendement au-dessus du taux sans risque, divisé par la volatilité. Sortino : même calcul, mais seules les baisses comptent. Plus c'est élevé, mieux le risque a été payé.",
    cDd: "Baisse depuis le dernier sommet",
    cRoll: "Volatilité glissante sur 26 semaines",
    cEp: "Plus fortes baisses",
    cEpSub: "Sur tout l'historique du filtre, benchmark mesuré entre les mêmes dates.",
    peak: "Sommet",
    trough: "Creux",
    drop: "Baisse",
    recovered: "Récupéré le",
    ongoing: "En cours",
    cRiskEnv: "Risque par compte",
    cRiskEnvSub: "Sur la période choisie. Pas de ratio sous 26 semaines.",
    corr: "Corrélation",
    te: "Écart de suivi",
    pHeld: "En portefeuille",
    pHeldSub: "Touche un titre de colonne pour trier. Prix d'achat au coût moyen glissant (MG) ; il repart de zéro après un transfert vers un autre compte de titres.",
    allEnv: "Tous les comptes",
    asset: "Titre",
    weight: "Poids",
    pv: "Gains en capital (MG)",
    pvPct: "En %",
    perf1y: "Cours sur 1 an",
    pru: "Prix d'achat (MG)",
    price: "Cours",
    shares: "Parts",
    pSold: "Titres soldés",
    pSoldSub: "Résultat total, dividendes, frais et taxes compris.",
    result: "Résultat",
    stale: "cours ancien",
    btSetup: "Allocation à tester",
    btSec: "Titre",
    btW: "Poids (%)",
    btFee: "Frais/an (%)",
    btOrder: "Par ordre (%)",
    btAdd: "Ajouter un titre",
    btRemove: "Retirer",
    btBench: "Benchmark",
    btInit: "Montant initial",
    btMonthly: "Versement mensuel",
    btRebal: "Rééquilibrage",
    rebYear: "Chaque année",
    rebNone: "Jamais (versements vers les poches en retard)",
    btFrom: "Début",
    btEarliest: "Le plus tôt possible",
    btSub: "Cours réels de ton fichier, sans proxy. Les frais de gestion et d'ordre sont déduits ; les impôts sont ignorés.",
    btPeriod: "Période testée : {a} au {b}, soit {n}.",
    btShortWarn: " C'est trop court pour conclure.",
    years: "{n} ans",
    monthsN: "{n} mois",
    bReturn: "Rendement",
    bAn: "par an, benchmark : {v}",
    bCum: "sur la période, benchmark : {v}",
    bGain: "Gain",
    bFees: "Frais déduits : {v}",
    bEnd: "Valeur finale",
    bPaid: "pour {v} versés",
    btWeights: "Poids visés et à la fin",
    aimed: "Visé",
    atEnd: "À la fin",
    btErrShort: "Pas assez de cours communs à ces titres.",
    btErrPrices: "{n} n'a pas de cours dans ton fichier.",
    lTest: "Allocation testée",
    iTtm: "Dividendes, 12 derniers mois",
    iTtmC: "nets, {y} de rendement sur la valeur",
    iNext: "Dividendes attendus, 12 prochains mois",
    iNextC: "si chaque titre détenu reverse comme l'an dernier",
    iFees: "Frais et taxes payés, {y}",
    iFeesC: "{p} du capital moyen",
    iTer: "Frais courants",
    iTerC: "par an, soit {p} en moyenne pondérée",
    iTerMissing: "TER manquant pour {n} ligne(s)",
    iYears: "Année par année",
    iYearsSub: "Investissements. Les frais comprennent ceux des ordres, les droits de garde et les frais de contrat prélevés.",
    divNet: "Dividendes nets",
    divGross: "Bruts",
    interest: "Intérêts",
    fees: "Frais",
    taxes: "Impôts / Taxes",
    costPct: "Frais + taxes en %",
    iCal: "Calendrier attendu",
    iCalSub: "Dividendes des 12 prochains mois, d'après les versements des 12 derniers.",
    iCalNone: "Aucun dividende attendu : tes titres détenus n'ont rien versé ces 12 derniers mois.",
    iSec: "Dividendes par titre",
    iSecSub: "Depuis le début. Rendement : dividendes des 12 derniers mois rapportés à la valeur actuelle.",
    ttm: "12 derniers mois",
    yld: "Rendement",
    iTerT: "Frais courants (TER) des fonds détenus",
    iTerSub: "Lus dans l'attribut TER de PP ; saisis-les ici s'ils manquent. Ils sont déjà déduits du cours des fonds : ils ne s'ajoutent pas aux frais ci-dessus.",
    ter: "TER (%)",
    yearCost: "Coût par an",
    vendor: "Gestionnaire",
    iTerC2: "par an, dont {f} de fonds ({p}) et {e} de comptes de titres",
    iEnvFee: "Frais des comptes de titres",
    iEnvFeeSub: "Frais annuels des contrats (assurance-vie, plans), lus dans un attribut de compte de titres dont le nom contient « frais » ou « fee », ou saisis ici. Ils s'ajoutent au TER.",
    envFee: "Frais (%/an)",
    iEnv: "Frais et taxes par compte",
    iEnvSub: "Depuis le début.",
    cConc: "Concentration",
    cConcSub: "Par titre, tous comptes confondus. Un ETF compte pour une ligne, même s'il contient des milliers d'actions.",
    top1: "Première ligne",
    top5: "5 premières lignes",
    effN: "Nombre effectif de lignes",
    effNC: "{n} lignes détenues",
    hhi: "Indice de concentration (HHI)",
    pjBirth: "Année de naissance",
    pjAge: "Âge de liberté financière",
    pjAgeC: "{a} dans 1 cas sur 2 ; {b} dans 9 cas sur 10",
    pjAgeNone: "Saisis ton année de naissance",
    age: "Âge",
    yrsOld: "{n} ans",
    sumTitle: "Résumé",
    sumCopy: "Copier le résumé",
    sumCopied: "Copié",
    sumLines: ["Patrimoine total : {w}","Investissements : {v} ; gain depuis le début : {g} ; TTWROR p.a. : {r}","Sur 12 mois : gain {g1} ; TTWROR {r1}{b1}","Diminution maximale : {dd} ; volatilité : {vol}","Dividendes sur 12 mois : {d} ; frais et impôts sur l'année : {f}"],
    pjSetup: "Hypothèses",
    pjSub: "Simulation de {n} trajectoires de marché, mois par mois. Les rendements futurs sont inconnus : change les hypothèses pour voir leur effet.",
    pjCap: "Capital de départ",
    pjMonthly: "Versement mensuel",
    pjGrowth: "Hausse des versements (%/an)",
    pjYears: "Horizon (années)",
    pjMu: "Rendement annuel moyen (%)",
    pjSigma: "Volatilité annuelle (%)",
    pjFees: "Frais annuels (%)",
    pjInfl: "Inflation (%/an)",
    pjIncome: "Revenu annuel visé",
    pjRate: "Taux de retrait (%)",
    pjUnit: "Montants",
    pjReal: "En euros d'aujourd'hui",
    pjNominal: "En euros courants",
    pjHist: "Pour mémoire, ton portefeuille a fait {r} par an avec {v} de volatilité depuis le {d}, et ton benchmark {br} par an. Sur si peu d'années, ces chiffres ne prédisent pas l'avenir.",
    pjTarget: "Objectif : {c} de capital pour tirer {i} par an à {t} %.",
    pjMedian: "Capital médian dans {n} ans",
    pjRange: "1 chance sur 10 en dessous de {a}, 1 sur 10 au-dessus de {b}",
    pjProb: "Chance d'atteindre l'objectif dans {n} ans",
    pjYear: "Objectif atteint",
    pjYearC: "dans 1 cas sur 2 ; dans 9 cas sur 10 : {b}",
    pjNever: "pas dans l'horizon",
    pjPaid: "Total versé",
    pjPaidC: "capital de départ compris",
    pjFan: "Fourchette de patrimoine",
    pjFanSub: "Zone foncée : 1 cas sur 2. Zone claire : 8 cas sur 10. Ligne : médiane.",
    lMed: "Médiane",
    lPaid: "Total versé",
    lTarget: "Objectif",
    pjTable: "Étape par étape",
    pjIn: "Dans",
    pjYrs: "{n} ans",
    p10: "Défavorable (1/10)",
    p50: "Médian",
    p90: "Favorable (1/10)",
    pjChance: "Objectif atteint",
    pjNote: "Projection statistique, pas une prévision ni un conseil : les marchés réels ont des crises plus fortes et plus longues que ce modèle. Impôts non pris en compte.",
    errEncrypted: "Ce fichier est chiffré par mot de passe. Enregistre une copie non chiffrée dans PP (Fichier, Enregistrer sous).",
    errFormat: "Ce fichier n'est pas un fichier Portfolio Performance lisible.",
    errZip: "L'archive n'a pas pu être lue.",
    errOld: "Version de fichier trop ancienne : ouvre-le et enregistre-le dans une version récente de PP.",
    errEmpty: "Ce fichier ne contient aucune opération.",
    errShort: "Le fichier couvre moins de deux jours : pas assez d'historique.",
    errDecomp: "Ton navigateur ne sait pas décompresser ce fichier : enregistre-le en XML dans PP, ou utilise un navigateur récent.",
    wJump: "Saut de cours de ×{r} sur {n} le {d} : division d'actions non ajustée ? Corrige les cours dans PP.",
    wFx: "Titres ou comptes en {c} convertis aux taux de change de tes transactions : valeurs approximatives.",
    wNoFx: "Aucun taux de change trouvé pour {c} : les titres dans cette devise sont ignorés.",
    wBenchLate: "Le benchmark n'a des cours qu'à partir du {d} : la comparaison démarre là.",
    wStale: "Cours de plus de 10 jours pour : {n}.",
    method: ["Valorisation quotidienne avec les cours de ton fichier, prolongés jusqu'au cours suivant. Avant le premier cours d'un titre, la page utilise les prix de tes achats et ventes.","TTWROR : rendement des placements, sans l'effet des dépôts et retraits (comptés en début de journée). TRI : rendement de ton argent, dates des dépôts comprises, annualisé à partir d'un an.","Filtrer reprend le menu de PP : ensemble du portefeuille, chaque compte de titres avec son compte de référence, et les comptes groupés que tu as créés dans PP (avec leurs pondérations). Un flux entre deux comptes du filtre est interne ; un dépôt, un retrait, une distribution entrante ou sortante, ou un transfert avec un compte hors filtre est un flux. Dividendes, intérêts, frais et impôts font partie du gain.","Benchmark : le titre choisi, avec exactement les mêmes dépôts aux mêmes dates. Son cours comprend ses frais et, s'il est capitalisant, ses dividendes.","Risque : rendements hebdomadaires du vendredi, annualisés. Diminution maximale sur valeurs quotidiennes. Taux sans risque : taux de dépôt de la BCE depuis avril 2009 (sa première valeur avant), ou le taux fixe choisi.","Projection : rendements mensuels tirés au hasard selon une loi log-normale avec le rendement et la volatilité choisis, frais déduits. Le tirage est fixe, donc les mêmes hypothèses donnent les mêmes résultats.","Devises : sans taux de change dans le fichier, la page utilise ceux de tes transactions. Les montants sont avant impôts.","Tout est calculé dans ton navigateur : ton fichier n'est envoyé nulle part et rien n'est conservé après fermeture de la page. Seules les polices et la bibliothèque de graphiques sont téléchargées, sans aucune donnée."],
    selTotal: "Investissements",
    allPf: "Ensemble du portefeuille",
    grpUnits: "Comptes de titres et de dépôt",
    grpGroups: "Comptes groupés",
    notSel: " (hors investissements)",
    beta: "Bêta",
    rfAvg: "Taux sans risque moyen : ",
    january: "Janvier ",
    fact4: "Pour tout voir, renseigne quelques attributs dans PP (TER, frais des comptes de titres, allocations cibles). Une fois le fichier ouvert, l'onglet Contrôle d'intégrité liste les données manquantes ou incohérentes.",
    attrTitle: "Attributs et données lus dans ton fichier",
    attrSub: "Aucun n'est obligatoire : sans eux, la page fonctionne mais n'affiche pas ce qu'ils alimentent. Les attributs intégrés à PP sont reconnus par leur identifiant, donc quelle que soit la langue de PP ; un attribut personnalisé est reconnu par son nom, dans n'importe quelle langue de PP, s'il a le bon type.",
    attrCols: ["Donnée","Où la saisir dans PP","Type","Sert à","Dans ton fichier"],
    attrRows: {"tick":["Symbole ou ISIN","Titres : champs Symbole (ticker) et ISIN du titre","Texte","Choisir le benchmark"],"ter":["TER","Titres : attribut intégré « Total Expense Ratio (TER) ». Un attribut personnalisé nommé TER, Frais courants, OGC, Laufende Kosten… fonctionne aussi","Pourcentage","Frais courants des fonds (Paiements et frais, Projection)"],"vendor":["Gestionnaire","Titres : attribut intégré « Gestionnaire » (Vendor, Anbieter)","Texte","Nom du gestionnaire sous chaque fonds"],"fee":["Frais du compte de titres","Comptes de titres : attribut personnalisé à créer dans les Paramètres de PP, avec un nom contenant frais, fee, Gebühr, Kosten, commission…","Pourcentage","Frais annuels des contrats (assurance-vie, plans), ajoutés au TER"],"taxo":["Allocation cible","Taxonomies : poids de chaque classification, comme pour le rééquilibrage","Poids","Écart avec la cible (Composition)"],"groups":["Comptes groupés","Menu Filtrer de PP : Comptes groupés","—","Filtrer par groupe de comptes"]},
    attrNone: "Absent",
    attrOk: "{n} sur {of}",
    attrOkTx: "{n} taxonomie(s) avec allocations cibles",
    attrOkGr: "{n} groupe(s)",
    attrVia: "via « {a} »",
    attrWrong: "Trouvé sur des comptes de dépôt (« {a} ») : crée-le sur les comptes de titres.",
    attrAfter: "Ouvre un fichier pour voir ce qu'il contient.",
    attrPlain: "Pourcentage : en type Pourcentage (0,50 %) ou Pourcentage simple (0,50).",
    tabChk: "Contrôle d'intégrité",
    chkIntro: "La page vérifie ton fichier à la recherche de données manquantes ou incohérentes qui faussent les calculs. Ces contrôles complètent le contrôle d'intégrité que PP fait à l'ouverture du fichier.",
    chkErr: "Erreurs",
    chkErrC: "faussent les résultats",
    chkWarn: "Avertissements",
    chkWarnC: "à vérifier",
    chkInfo: "Remarques",
    chkInfoC: "pour information",
    chkAllOk: "Rien à signaler : aucune incohérence trouvée.",
    chkPassed: "Contrôles réussis ({n})",
    chkMore: "et {n} autre(s)",
    chkAlert: "{n} point(s) à vérifier : voir l'onglet Contrôle d'intégrité.",
    lvl: {"err":"Erreur","warn":"Avertissement","info":"Remarque"},
    ty: {"BUY":"Achat","SELL":"Vente","DEPOSIT":"Dépôt","REMOVAL":"Retrait","DIVIDEND":"Dividendes","INTEREST":"Intérêts","INTCHARGE":"Frais d'Intérêts","FEE":"Frais","FEEREFUND":"Remboursement de Frais","TAX":"Impôts / Taxes","TAXREFUND":"Remboursement Impôts / Taxes","IN":"Distribution (Entrante)","OUT":"Distribution (Sortante)","STRANSFER":"Transfert","CTRANSFER":"Transfert"},
    chk: {"negShares":["Parts négatives","En fin de journée, un compte de titres détient moins de zéro part : une vente, une distribution sortante ou un transfert dépasse ce qui a été acheté. Il manque souvent un achat, une distribution entrante ou une division d'actions."],"negCash":["Solde d'espèces négatif","En fin de journée, un compte de dépôt passe sous zéro (plus bas solde indiqué). Il manque souvent un dépôt ou un transfert entrant, ou un achat a été passé sur le mauvais compte. Normal seulement pour un compte à découvert."],"divNotHeld":["Dividende sans parts détenues","Un dividende est versé sur un titre qu'aucun compte de titres ne détenait ce jour-là. Vérifie la date de l'achat ou le titre choisi pour le dividende."],"dupTx":["Opérations en double","Plusieurs opérations identiques (même jour, même type, même titre ou compte, même montant). Elles viennent souvent d'un import fait deux fois. Si elles sont réelles, ignore ce point."],"futureTx":["Opérations dans le futur","Leur date est postérieure à aujourd'hui : elles sont exclues des calculs jusqu'à cette date."],"zeroTx":["Opérations vides","Opérations sans montant ou sans parts : souvent un import incomplet."],"priceOff":["Prix d'exécution éloigné du cours","Le prix payé ou reçu par part (frais et impôts retirés) s'écarte de plus de 20 % du cours du titre autour de cette date. Le nombre de parts ou le montant est peut-être faux, ou le cours de cette date est mauvais."],"spikes":["Cours aberrants","Un cours isolé s'écarte de plus de 30 % des cours de la veille et du lendemain, qui eux concordent. C'est presque toujours une erreur du fournisseur de cours : supprime ce cours dans l'onglet Cours historiques du titre."],"jumps":["Saut de cours non expliqué","Le cours change d'un coup et durablement : division ou regroupement d'actions non ajusté. Ajoute l'événement de division dans PP et ajuste les cours antérieurs."],"noFx":["Taux de change manquant","Aucun taux de change trouvé pour cette devise : les titres concernés sont ignorés. Ajoute la paire de devises dans PP."],"fxApprox":["Taux de change approximatif","Pas de série de taux de change dans le fichier pour cette devise : la page utilise les taux de tes opérations."],"noPrices":["Titres sans cours","Aucun cours dans le fichier : ils sont valorisés au prix de tes opérations. Configure un fournisseur de cours dans PP."],"stale":["Cours anciens","Le dernier cours date de plus de 10 jours. Mets à jour les cours dans PP ou vérifie le fournisseur de cours."],"gaps":["Trous dans les cours","Plus d'un mois sans cours alors que le titre était détenu : la valeur reste figée pendant le trou. Plus grand trou indiqué."],"retiredHeld":["Titres inactifs encore détenus","Ces titres sont marqués inactifs dans PP alors que des parts sont détenues : PP arrête alors de mettre à jour leurs cours."],"noId":["Titres sans symbole ni ISIN","Sans symbole ni ISIN, ils ne peuvent pas servir de benchmark et sont plus difficiles à retrouver."],"dupIsin":["ISIN en double","Plusieurs titres actifs portent le même ISIN : leurs parts et leurs cours sont séparés. Fusionne-les dans PP si c'est le même titre."],"divMissing":["Dividende pas encore reçu cette année","Le titre est toujours détenu et avait versé un dividende il y a un an, mais rien n'a été saisi depuis. Il manque peut-être un versement."],"noRef":["Compte de titres sans compte de référence","Ses achats et ventes n'ont pas de compte de dépôt associé."],"noInterest":["Compte de dépôt sans intérêts depuis plus d'un an","Compte de dépôt avec un solde positif mais aucun intérêt saisi depuis 13 mois. Normal pour un compte courant ; pour un livret, il manque peut-être les intérêts annuels."],"taxoPartial":["Titres non classés","Ces titres détenus ne sont pas classés, ou pas à 100 %, dans la taxonomie indiquée : ils apparaissent en « Sans classification »."],"taxoOver":["Titres classés à plus de 100 %","Dans la taxonomie indiquée, la somme des poids de ces titres dépasse 100 %."]},
    attrCardSub: "Données facultatives qui enrichissent la page.",
  },
  en: {
    mainTabs: ["Summary","Portfolio","Analysis","Checks"],
    subTabs: {"1":["Allocation","Holdings","Income & fees"],"2":["Risk","Backtest","Projection"]},
    settingsTitle: "Settings",
    wBenchStale: "The benchmark's prices stop on {d} (retired or not updated): the comparison is wrong after that date. Pick another benchmark.",
    fromLabel: "From",
    cRiskTx: "Risk by classification",
    cRiskTxSub: "Securities in Investments attached to each top-level classification, in proportion to their weights; deposit accounts left out. Each sleeve is measured on its own holdings (TTWROR p.a. from one year). No ratio under 26 weeks.",
    cCorr: "Correlations between classifications",
    cCorrSub: "Correlation of weekly returns over the chosen period. Close to 1: the sleeves rise and fall together; close to 0 or negative: they diversify. 26 common weeks needed.",
    outsideAlloc: "Outside the allocation: {v} without classification (crypto, cash…), left out of the base as in PP rebalancing.",
    days: "{n} days",
    brand: "Dashboard for Portfolio Performance",
    heroTitle: "Your investments, analysed on your device",
    heroText: "Open your Portfolio Performance file: the page works out your returns, allocation, risk and a backtest, compared with the benchmark of your choice.",
    fact1: "Nothing is uploaded or stored: the file is read in your browser.",
    fact2: "Binary and XML formats. Password-protected files are not supported.",
    fact3: "Any benchmark: type the ticker or ISIN of a security in your file.",
    indep: "Independent tool, not affiliated with the Portfolio Performance project.",
    dropTitle: "Drop your file here",
    dropSub: "or tap to choose it (.portfolio or .xml)",
    dropBtn: "Open a file",
    reading: "Reading the file…",
    wealth: "Total wealth",
    benchLabel: "Benchmark (ticker, ISIN or name)",
    envLabel: "Filter",
    periodLabel: "Period",
    otherFile: "Another file",
    settings: "Calculation settings",
    envIncl: "Accounts included in “Investments” (each securities account with its reference account; deposit accounts on their own, such as savings accounts, are left out by default):",
    outLabel: "Delivery (Outbound)",
    outFlow: "Withdrawals (as in PP)",
    outFee: "Fees",
    rfLabel: "Risk-free rate (Sharpe)",
    rfEcb: "ECB deposit rate",
    rfFixed: "Fixed rate",
    rfRate: "Annual rate (%)",
    methodTitle: "Method and limits",
    tabs: ["Performance","Allocation","Risk","Statement of Assets","Payments and fees","Backtest","Projection","Consistency check"],
    per: {"all":"Since inception","ytd":"YTD","custom":"From {d}","1y":"1 year","3y":"3 years","5y":"5 years"},
    total: "Total",
    invested: "{a} invested, {b} aside (savings, unticked accounts)",
    since: "Since {d}",
    findUp: "Since {d}, your investments have gained {g}",
    findDown: "Since {d}, your investments have lost {g}",
    vsBench: "The same deposits in {b} would have gained {g}.",
    noBenchFound: "No security found: add it in PP so it downloads its prices.",
    autoBench: "picked automatically",
    benchNone: "No benchmark",
    kGain: "Net gain",
    kGainC: "{v} net deposits over the period",
    kGap: "Gap with benchmark",
    kGapC: "Gain in {b}: {v}",
    kTwr: "TTWROR: investments only",
    kTwrAn: "p.a., {b}: {v}",
    kTwrCum: "Cumulative: {a} vs {b}",
    kTwrP: "{b}: {v}",
    kIrr: "IRR: deposits included",
    kIrrAn: "a year",
    kIrrP: "over the period",
    vs: "{b}: {v}",
    cValue: "Value and deposits",
    lValue: "Portfolio",
    lBenchSame: "Same deposits in benchmark",
    lFlows: "Net deposits, cumulative",
    cIdx: "Performance, base 100",
    cIdxSub: "Effect of deposits and withdrawals removed (TTWROR).",
    cMonths: "Monthly returns",
    cMonthsSub: "TTWROR, over the whole history of the filter.",
    cYears: "Year by year",
    cYearsSub: "Investments, TTWROR.",
    year: "Year",
    portfolio: "Portfolio",
    gain: "Gain",
    cContrib: "Biggest gains and losses",
    cContribSub: "By security, since inception: realised and unrealised gains, dividends, fees and taxes. * = sold.",
    cEnv: "By account",
    cEnvSub: "Over the chosen period: Investments, entire portfolio, each securities account with its reference account, and your grouped accounts.",
    envelope: "Account",
    value: "Market Value",
    gap: "Gap",
    months: ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],
    groupBy: "Group by",
    byEnv: "Account",
    bySec: "Security",
    cActual: "Current allocation",
    cActualSub: "Securities in Investments.",
    cTarget: "Target allocation",
    cTargetSub: "From the taxonomy when it has target allocations, editable here.",
    cGaps: "Gap with target",
    pocket: "Classification",
    share: "ACTUAL %",
    target: "Allocation",
    gapPts: "Delta %",
    gapEur: "Delta ({c})",
    noTarget: "Enter targets to see the gaps.",
    unclassified: "Without Classification",
    targetSum: "Targets add up to {v}",
    nextBuy: "Without selling anything, a contribution of {i} would narrow the gaps most like this:",
    amount: "Amount",
    cWealth: "Wealth by account",
    cWealthSub: "All accounts, selected or not.",
    cash: "Cash",
    rSharpe: "Sharpe",
    rSortino: "Sortino",
    rVol: "Volatility",
    rDd: "Maximum Drawdown",
    rBeta: "Beta to benchmark",
    rBetaC: "Correlation: {v}",
    rWorst: "Worst month",
    short: "History too short",
    rNote: "Sharpe: return above the risk-free rate, divided by volatility. Sortino: the same, counting only the falls. Higher means the risk was better paid.",
    cDd: "Fall from the last peak",
    cRoll: "Rolling 26-week volatility",
    cEp: "Largest falls",
    cEpSub: "Over the whole history of the filter; benchmark measured between the same dates.",
    peak: "Peak",
    trough: "Trough",
    drop: "Fall",
    recovered: "Recovered on",
    ongoing: "Ongoing",
    cRiskEnv: "Risk by account",
    cRiskEnvSub: "Over the chosen period. No ratio under 26 weeks.",
    corr: "Correlation",
    te: "Tracking error",
    pHeld: "Current holdings",
    pHeldSub: "Tap a column title to sort. Purchase price at moving average (MA); it restarts at zero after a transfer to another securities account.",
    allEnv: "All accounts",
    asset: "Security",
    weight: "Weight",
    pv: "Capital Gains (MA)",
    pvPct: "In %",
    perf1y: "Price, 1 year",
    pru: "Purchase Price (MA)",
    price: "Price",
    shares: "Shares",
    pSold: "Sold securities",
    pSoldSub: "Total result, dividends, fees and taxes included.",
    result: "Result",
    stale: "old price",
    btSetup: "Allocation to test",
    btSec: "Security",
    btW: "Weight (%)",
    btFee: "Fees/yr (%)",
    btOrder: "Per trade (%)",
    btAdd: "Add a security",
    btRemove: "Remove",
    btBench: "Benchmark",
    btInit: "Initial amount",
    btMonthly: "Monthly contribution",
    btRebal: "Rebalancing",
    rebYear: "Every year",
    rebNone: "Never (contributions go to underweight buckets)",
    btFrom: "Start",
    btEarliest: "As early as possible",
    btSub: "Real prices from your file, no proxies. Management and trading fees are deducted; taxes are ignored.",
    btPeriod: "Period tested: {a} to {b}, that is {n}.",
    btShortWarn: " Too short to draw conclusions.",
    years: "{n} years",
    monthsN: "{n} months",
    bReturn: "Return",
    bAn: "a year, benchmark: {v}",
    bCum: "over the period, benchmark: {v}",
    bGain: "Gain",
    bFees: "Fees deducted: {v}",
    bEnd: "Final value",
    bPaid: "for {v} paid in",
    btWeights: "Target and final weights",
    aimed: "Target",
    atEnd: "At the end",
    btErrShort: "Not enough common prices for these securities.",
    btErrPrices: "{n} has no prices in your file.",
    lTest: "Tested allocation",
    iTtm: "Dividends, last 12 months",
    iTtmC: "net, {y} yield on value",
    iNext: "Expected dividends, next 12 months",
    iNextC: "if each holding pays as it did last year",
    iFees: "Fees and taxes paid, {y}",
    iFeesC: "{p} of average capital",
    iTer: "Ongoing charges",
    iTerC: "a year, {p} weighted average",
    iTerMissing: "TER missing for {n} holding(s)",
    iYears: "Year by year",
    iYearsSub: "Investments. Fees include trading fees, custody fees and contract fees taken.",
    divNet: "Net dividends",
    divGross: "Gross",
    interest: "Interest",
    fees: "Fees",
    taxes: "Taxes",
    costPct: "Fees + taxes in %",
    iCal: "Expected calendar",
    iCalSub: "Dividends over the next 12 months, based on the last 12.",
    iCalNone: "No dividend expected: your holdings paid nothing in the last 12 months.",
    iSec: "Dividends by security",
    iSecSub: "Since inception. Yield: last 12 months of dividends over current value.",
    ttm: "Last 12 months",
    yld: "Yield",
    iTerT: "Ongoing charges (TER) of funds held",
    iTerSub: "Read from the TER attribute in PP; enter them here if missing. They are already deducted from fund prices: they do not add to the fees above.",
    ter: "TER (%)",
    yearCost: "Cost a year",
    vendor: "Manager",
    iTerC2: "a year: {f} for funds ({p}) and {e} for securities accounts",
    iEnvFee: "Securities account fees",
    iEnvFeeSub: "Annual contract fees (life insurance, plans), read from a securities account attribute whose name contains \"fee\", or entered here. They come on top of the TER.",
    envFee: "Fees (%/yr)",
    iEnv: "Fees and taxes by account",
    iEnvSub: "Since inception.",
    cConc: "Concentration",
    cConcSub: "By security, across all accounts. An ETF counts as one holding, even with thousands of shares inside.",
    top1: "Largest holding",
    top5: "Top 5 holdings",
    effN: "Effective number of holdings",
    effNC: "{n} holdings held",
    hhi: "Concentration index (HHI)",
    pjBirth: "Year of birth",
    pjAge: "Financial independence age",
    pjAgeC: "{a} in 1 case out of 2; {b} in 9 out of 10",
    pjAgeNone: "Enter your year of birth",
    age: "Age",
    yrsOld: "{n}",
    sumTitle: "Summary",
    sumCopy: "Copy summary",
    sumCopied: "Copied",
    sumLines: ["Total wealth: {w}","Investments: {v}; gain since inception: {g}; TTWROR p.a.: {r}","Over 12 months: gain {g1}; TTWROR {r1}{b1}","Maximum drawdown: {dd}; volatility: {vol}","Dividends over 12 months: {d}; fees and taxes this year: {f}"],
    pjSetup: "Assumptions",
    pjSub: "Simulation of {n} market paths, month by month. Future returns are unknown: change the assumptions to see their effect.",
    pjCap: "Starting capital",
    pjMonthly: "Monthly contribution",
    pjGrowth: "Contribution growth (%/yr)",
    pjYears: "Horizon (years)",
    pjMu: "Average annual return (%)",
    pjSigma: "Annual volatility (%)",
    pjFees: "Annual fees (%)",
    pjInfl: "Inflation (%/yr)",
    pjIncome: "Target annual income",
    pjRate: "Withdrawal rate (%)",
    pjUnit: "Amounts",
    pjReal: "In today's money",
    pjNominal: "In nominal money",
    pjHist: "For reference, your portfolio returned {r} a year with {v} volatility since {d}, and your benchmark {br} a year. Over so few years, these figures do not predict the future.",
    pjTarget: "Goal: {c} of capital to draw {i} a year at {t}%.",
    pjMedian: "Median wealth in {n} years",
    pjRange: "1 chance in 10 below {a}, 1 in 10 above {b}",
    pjProb: "Chance of reaching the goal in {n} years",
    pjYear: "Goal reached",
    pjYearC: "in 1 case out of 2; in 9 out of 10: {b}",
    pjNever: "not within the horizon",
    pjPaid: "Total paid in",
    pjPaidC: "starting capital included",
    pjFan: "Wealth range",
    pjFanSub: "Dark band: 1 case in 2. Light band: 8 cases in 10. Line: median.",
    lMed: "Median",
    lPaid: "Total paid in",
    lTarget: "Goal",
    pjTable: "Step by step",
    pjIn: "In",
    pjYrs: "{n} years",
    p10: "Poor (1/10)",
    p50: "Median",
    p90: "Good (1/10)",
    pjChance: "Goal reached",
    pjNote: "Statistical projection, not a forecast or advice: real markets have deeper and longer crises than this model. Taxes are ignored.",
    errEncrypted: "This file is password-protected. Save an unencrypted copy in PP (File, Save as).",
    errFormat: "This is not a readable Portfolio Performance file.",
    errZip: "The archive could not be read.",
    errOld: "File version too old: open and save it in a recent version of PP.",
    errEmpty: "This file has no transactions.",
    errShort: "The file covers less than two days: not enough history.",
    errDecomp: "Your browser cannot decompress this file: save it as XML in PP, or use a recent browser.",
    wJump: "Price jump of ×{r} on {n} on {d}: unadjusted stock split? Fix the prices in PP.",
    wFx: "Holdings or accounts in {c} converted at the exchange rates of your transactions: approximate values.",
    wNoFx: "No exchange rate found for {c}: holdings in that currency are ignored.",
    wBenchLate: "The benchmark only has prices from {d}: the comparison starts there.",
    wStale: "Prices older than 10 days for: {n}.",
    method: ["Daily valuation using the prices in your file, carried forward to the next price. Before a security's first price, the page uses the prices of your trades.","TTWROR: return of the investments, without the effect of deposits and withdrawals (counted at the start of the day). IRR: return on your money, deposit dates included, annualised from one year.","Filter follows the PP menu: entire portfolio, each securities account with its reference account, and the grouped accounts you created in PP (with their weights). A movement between two accounts of the filter is internal; a deposit, a withdrawal, an inbound or outbound delivery, or a transfer with an account outside the filter is a cash flow. Dividends, interest, fees and taxes are part of the gain.","Benchmark: the chosen security, with exactly the same deposits on the same dates. Its price includes its fees and, if accumulating, its dividends.","Risk: weekly Friday returns, annualised. Maximum drawdown on daily values. Risk-free rate: ECB deposit rate since April 2009 (its first value before), or the fixed rate chosen.","Projection: random monthly returns from a log-normal law with the chosen return and volatility, fees deducted. The draw is fixed, so the same assumptions give the same results.","Currencies: without exchange rates in the file, the page uses those of your transactions. Amounts are before tax.","Everything is computed in your browser: your file is sent nowhere and nothing is kept after the page is closed. Only the fonts and the charting library are downloaded, with no data."],
    selTotal: "Investments",
    allPf: "Entire portfolio",
    grpUnits: "Securities and deposit accounts",
    grpGroups: "Grouped Accounts",
    notSel: " (not in Investments)",
    beta: "Beta",
    rfAvg: "Average risk-free rate: ",
    january: "January ",
    fact4: "To see everything, fill in a few attributes in PP (TER, securities account fees, target allocations). Once the file is open, the Consistency check tab lists missing or inconsistent data.",
    attrTitle: "Attributes and data read from your file",
    attrSub: "None is mandatory: without them the page works but leaves out what they feed. Built-in PP attributes are recognised by their identifier, whatever the language of PP; a custom attribute is recognised by its name, in any PP language, if it has the right type.",
    attrCols: ["Data","Where to enter it in PP","Type","Used for","In your file"],
    attrRows: {"tick":["Symbol or ISIN","Securities: Symbol (ticker) and ISIN fields of the security","Text","Choosing the benchmark"],"ter":["TER","Securities: built-in attribute \"Total Expense Ratio (TER)\". A custom attribute named TER, Ongoing charges, OCF, Laufende Kosten… works too","Percentage","Ongoing charges of funds (Payments and fees, Projection)"],"vendor":["Vendor","Securities: built-in attribute \"Vendor\"","Text","Manager name under each fund"],"fee":["Securities account fees","Securities Accounts: custom attribute to create in PP Settings, with a name containing fee, frais, Gebühr, Kosten, commission…","Percentage","Annual contract fees (life insurance, plans), added to the TER"],"taxo":["Target allocation","Taxonomies: weight of each classification, as for rebalancing","Weight","Gap with target (Allocation)"],"groups":["Grouped Accounts","PP Filter menu: Grouped Accounts","—","Filtering by group of accounts"]},
    attrNone: "Missing",
    attrOk: "{n} of {of}",
    attrOkTx: "{n} taxonomy(ies) with target allocations",
    attrOkGr: "{n} group(s)",
    attrVia: "via \"{a}\"",
    attrWrong: "Found on deposit accounts (\"{a}\"): create it on the securities accounts.",
    attrAfter: "Open a file to see what it contains.",
    attrPlain: "Percentage: Percentage type (0.50%) or plain Percentage (0.50).",
    tabChk: "Consistency check",
    chkIntro: "The page checks your file for missing or inconsistent data that distort the figures. These checks complement the consistency check PP runs when it opens a file.",
    chkErr: "Errors",
    chkErrC: "distort the results",
    chkWarn: "Warnings",
    chkWarnC: "to check",
    chkInfo: "Notes",
    chkInfoC: "for information",
    chkAllOk: "Nothing to report: no inconsistency found.",
    chkPassed: "Checks passed ({n})",
    chkMore: "and {n} more",
    chkAlert: "{n} item(s) to check: see the Consistency check tab.",
    lvl: {"err":"Error","warn":"Warning","info":"Note"},
    ty: {"BUY":"Buy","SELL":"Sell","DEPOSIT":"Deposit","REMOVAL":"Withdrawal","DIVIDEND":"Dividend","INTEREST":"Interest","INTCHARGE":"Interest Charge","FEE":"Fees","FEEREFUND":"Fees Refund","TAX":"Taxes","TAXREFUND":"Tax Refund","IN":"Delivery (Inbound)","OUT":"Delivery (Outbound)","STRANSFER":"Transfer","CTRANSFER":"Transfer"},
    chk: {"negShares":["Negative shares","At the end of a day, a securities account holds fewer than zero shares: a sale, outbound delivery or transfer exceeds what was bought. Usually a purchase, inbound delivery or stock split is missing."],"negCash":["Negative cash balance","At the end of a day, a deposit account goes below zero (lowest balance shown). Usually a deposit or inbound transfer is missing, or a purchase was booked on the wrong account. Normal only for an overdraft account."],"divNotHeld":["Dividend without shares held","A dividend is paid on a security that no securities account held that day. Check the purchase date or the security chosen for the dividend."],"dupTx":["Duplicate transactions","Several identical transactions (same day, type, security or account, amount). They often come from an import done twice. If they are real, ignore this item."],"futureTx":["Transactions in the future","Dated after today: they are left out of the calculations until that date."],"zeroTx":["Empty transactions","Transactions with no amount or no shares: often an incomplete import."],"priceOff":["Trade price far from the quote","The price paid or received per share (fees and taxes removed) is more than 20% away from the quote around that date. The shares or the amount may be wrong, or the quote for that date is bad."],"spikes":["Outlier prices","A single price is more than 30% away from the prices of the day before and after, which agree. Almost always a price provider error: delete that price in the security's Historical Quotes tab."],"jumps":["Unexplained price jump","The price changes at once and for good: stock split or reverse split not adjusted. Add the split event in PP and adjust the earlier prices."],"noFx":["Missing exchange rate","No exchange rate found for this currency: the securities concerned are ignored. Add the currency pair in PP."],"fxApprox":["Approximate exchange rate","No exchange rate series in the file for this currency: the page uses the rates of your transactions."],"noPrices":["Securities without prices","No prices in the file: they are valued at the prices of your transactions. Set up a quote provider in PP."],"stale":["Old prices","The last price is more than 10 days old. Update the prices in PP or check the quote provider."],"gaps":["Gaps in prices","More than a month without prices while the security was held: the value stays frozen during the gap. Largest gap shown."],"retiredHeld":["Retired securities still held","These securities are marked retired in PP while shares are held: PP then stops updating their prices."],"noId":["Securities without symbol or ISIN","Without a symbol or ISIN they cannot be used as a benchmark and are harder to find."],"dupIsin":["Duplicate ISIN","Several active securities share the same ISIN: their shares and prices are kept apart. Merge them in PP if they are the same security."],"divMissing":["Dividend not yet received this year","The security is still held and paid a dividend a year ago, but nothing has been entered since. A payment may be missing."],"noRef":["Securities account without reference account","Its purchases and sales have no deposit account linked."],"noInterest":["Deposit account with no interest for over a year","Deposit account with a positive balance but no interest entered for 13 months. Normal for a current account; for a savings account, the annual interest may be missing."],"taxoPartial":["Unclassified securities","These securities held are not classified, or not at 100%, in the taxonomy shown: they appear under \"Without Classification\"."],"taxoOver":["Securities classified over 100%","In the taxonomy shown, the weights of these securities add up to more than 100%."]},
    attrCardSub: "Optional data that enrich the page.",
  },
  de: {
    mainTabs: ["Übersicht","Portfolio","Analyse","Prüfung"],
    subTabs: {"1":["Aufteilung","Bestand","Erträge & Gebühren"],"2":["Risiko","Backtest","Projektion"]},
    settingsTitle: "Einstellungen",
    wBenchStale: "Die Kurse des Benchmarks enden am {d} (inaktiv oder nicht aktualisiert): Danach ist der Vergleich verfälscht. Wähle einen anderen Benchmark.",
    fromLabel: "Ab",
    cRiskTx: "Risiko nach Klassifizierung",
    cRiskTxSub: "Wertpapiere der Anlagen je Kategorie der obersten Ebene, anteilig nach Gewichtung; Konten ausgenommen. Jede Kategorie wird an ihrem eigenen Bestand gemessen (TTWROR p.a. ab einem Jahr). Keine Kennzahl unter 26 Wochen.",
    cCorr: "Korrelationen zwischen Kategorien",
    cCorrSub: "Korrelation der Wochenrenditen im gewählten Zeitraum. Nahe 1: Die Kategorien steigen und fallen gemeinsam; nahe 0 oder negativ: Sie streuen das Risiko. 26 gemeinsame Wochen nötig.",
    outsideAlloc: "Außerhalb der Aufteilung: {v} ohne Klassifizierung (Krypto, Bargeld…), wie beim Rebalancing in PP nicht in der Basis.",
    days: "{n} Tage",
    brand: "Dashboard für Portfolio Performance",
    heroTitle: "Deine Geldanlagen, ausgewertet auf deinem Gerät",
    heroText: "Öffne deine Portfolio-Performance-Datei: Die Seite berechnet Performance, Vermögensaufteilung, Risiko und einen Backtest im Vergleich zu einem Benchmark deiner Wahl.",
    fact1: "Nichts wird hochgeladen oder gespeichert: Die Datei wird in deinem Browser gelesen.",
    fact2: "Binär- und XML-Format. Passwortgeschützte Dateien werden nicht unterstützt.",
    fact3: "Beliebiger Benchmark: Gib Ticker oder ISIN eines Wertpapiers aus deiner Datei ein.",
    indep: "Unabhängiges Werkzeug, nicht mit dem Projekt Portfolio Performance verbunden.",
    dropTitle: "Datei hier ablegen",
    dropSub: "oder tippen, um sie auszuwählen (.portfolio oder .xml)",
    dropBtn: "Datei öffnen",
    reading: "Datei wird gelesen…",
    wealth: "Gesamtvermögen",
    benchLabel: "Benchmark (Ticker, ISIN oder Name)",
    envLabel: "Filter",
    periodLabel: "Zeitraum",
    otherFile: "Andere Datei",
    settings: "Berechnungseinstellungen",
    envIncl: "In „Anlagen“ enthaltene Konten (jedes Depot mit seinem Referenzkonto; einzelne Konten ohne Depot, etwa Tagesgeld, sind standardmäßig ausgenommen):",
    outLabel: "Auslieferung",
    outFlow: "Entnahmen (wie PP)",
    outFee: "Gebühren",
    rfLabel: "Risikoloser Zins (Sharpe)",
    rfEcb: "EZB-Einlagesatz",
    rfFixed: "Fester Zins",
    rfRate: "Jahreszins (%)",
    methodTitle: "Methode und Grenzen",
    tabs: ["Performance","Vermögensaufteilung","Risiko","Vermögensaufstellung","Zahlungen und Gebühren","Backtest","Projektion","Konsistenzprüfung"],
    per: {"all":"Seit Beginn","ytd":"YTD","custom":"Ab {d}","1y":"1 Jahr","3y":"3 Jahre","5y":"5 Jahre"},
    selTotal: "Anlagen",
    allPf: "Gesamtportfolio",
    grpUnits: "Depots und Konten",
    grpGroups: "Gruppierte Konten",
    notSel: " (nicht in Anlagen)",
    invested: "{a} angelegt, {b} daneben (Tagesgeld, nicht ausgewählte Konten)",
    since: "Seit {d}",
    findUp: "Seit {d} haben deine Geldanlagen {g} gewonnen",
    findDown: "Seit {d} haben deine Geldanlagen {g} verloren",
    vsBench: "Dieselben Einlagen in {b} hätten {g} gewonnen.",
    noBenchFound: "Kein Wertpapier gefunden: Lege es in PP an, damit die Kurse geladen werden.",
    autoBench: "automatisch gewählt",
    benchNone: "Ohne Benchmark",
    kGain: "Nettogewinn",
    kGainC: "{v} Netto-Einlagen im Zeitraum",
    kGap: "Abstand zum Benchmark",
    kGapC: "Gewinn in {b}: {v}",
    kTwr: "TTWROR: nur die Anlagen",
    kTwrAn: "p.a., {b}: {v}",
    kTwrCum: "Kumuliert: {a} gegenüber {b}",
    kTwrP: "{b}: {v}",
    kIrr: "IZF: Einlagen eingerechnet",
    kIrrAn: "pro Jahr",
    kIrrP: "im Zeitraum",
    vs: "{b}: {v}",
    cValue: "Wert und Einlagen",
    lValue: "Portfolio",
    lBenchSame: "Dieselben Einlagen im Benchmark",
    lFlows: "Einlagen / Entnahmen, kumuliert",
    cIdx: "Performance, Basis 100",
    cIdxSub: "Wirkung der Einlagen und Entnahmen herausgerechnet (TTWROR).",
    cMonths: "Monatsrenditen",
    cMonthsSub: "TTWROR, über die gesamte Historie des Filters.",
    cYears: "Jahr für Jahr",
    cYearsSub: "Anlagen, TTWROR.",
    year: "Jahr",
    portfolio: "Portfolio",
    gain: "Gewinn",
    cContrib: "Größte Gewinne und Verluste",
    cContribSub: "Je Wertpapier, seit Beginn: realisierte und unrealisierte Kursgewinne, Dividenden, Gebühren und Steuern. * = verkauft.",
    cEnv: "Nach Konto",
    cEnvSub: "Im gewählten Zeitraum: Anlagen, Gesamtportfolio, jedes Depot mit seinem Referenzkonto und deine gruppierten Konten.",
    envelope: "Konto",
    value: "Marktwert",
    gap: "Abstand",
    months: ["Jan.","Feb.","März","Apr.","Mai","Juni","Juli","Aug.","Sep.","Okt.","Nov.","Dez."],
    groupBy: "Gruppieren nach",
    byEnv: "Konto",
    bySec: "Wertpapier",
    cActual: "Aktuelle Aufteilung",
    cActualSub: "Wertpapiere der Anlagen.",
    cTarget: "Soll-Aufteilung",
    cTargetSub: "Aus der Klassifizierung übernommen, wenn sie Soll-Gewichte hat; hier änderbar.",
    cGaps: "Abweichung vom Soll",
    pocket: "Klassifizierung",
    share: "IST-%",
    target: "Aufteilung",
    gapPts: "Delta %",
    gapEur: "Delta ({c})",
    noTarget: "Gib Soll-Werte ein, um die Abweichungen zu sehen.",
    unclassified: "Ohne Klassifizierung",
    targetSum: "Summe der Soll-Werte: {v}",
    nextBuy: "Ohne Verkauf würde eine Einzahlung von {i} die Abweichungen so am stärksten verringern:",
    amount: "Betrag",
    cWealth: "Vermögen nach Konto",
    cWealthSub: "Alle Konten, ausgewählt oder nicht.",
    cash: "Bargeld",
    rSharpe: "Sharpe",
    rSortino: "Sortino",
    rVol: "Volatilität",
    rDd: "Maximaler Drawdown",
    rBeta: "Beta zum Benchmark",
    rBetaC: "Korrelation: {v}",
    rWorst: "Schlechtester Monat",
    short: "Historie zu kurz",
    beta: "Beta",
    rfAvg: "Durchschnittlicher risikoloser Zins: ",
    rNote: "Sharpe: Rendite über dem risikolosen Zins, geteilt durch die Volatilität. Sortino: dieselbe Rechnung, nur Verluste zählen. Je höher, desto besser wurde das Risiko bezahlt.",
    cDd: "Rückgang vom letzten Höchststand",
    cRoll: "Rollierende Volatilität über 26 Wochen",
    cEp: "Größte Rückgänge",
    cEpSub: "Über die gesamte Historie des Filters; Benchmark zwischen denselben Daten gemessen.",
    peak: "Hoch",
    trough: "Tief",
    drop: "Rückgang",
    recovered: "Erholt am",
    ongoing: "Läuft noch",
    cRiskEnv: "Risiko nach Konto",
    cRiskEnvSub: "Im gewählten Zeitraum. Keine Kennzahl unter 26 Wochen.",
    corr: "Korrelation",
    te: "Tracking Error",
    pHeld: "Bestand",
    pHeldSub: "Tippe auf einen Spaltentitel zum Sortieren. Einstandskurs nach gleitendem Durchschnitt (GLD); er beginnt nach einer Umbuchung in ein anderes Depot neu.",
    allEnv: "Alle Konten",
    asset: "Wertpapier",
    weight: "Gewichtung",
    pv: "Kursgewinn (GLD)",
    pvPct: "In %",
    perf1y: "Kurs, 1 Jahr",
    pru: "Einstandskurs (GLD)",
    price: "Kurs",
    shares: "Stück",
    pSold: "Verkaufte Wertpapiere",
    pSoldSub: "Gesamtergebnis, inklusive Dividenden, Gebühren und Steuern.",
    result: "Ergebnis",
    stale: "alter Kurs",
    btSetup: "Zu testende Aufteilung",
    btSec: "Wertpapier",
    btW: "Gewicht (%)",
    btFee: "Kosten/Jahr (%)",
    btOrder: "Pro Order (%)",
    btAdd: "Wertpapier hinzufügen",
    btRemove: "Entfernen",
    btBench: "Benchmark",
    btInit: "Anfangsbetrag",
    btMonthly: "Monatliche Sparrate",
    btRebal: "Rebalancing",
    rebYear: "Jährlich",
    rebNone: "Nie (Sparraten gehen in untergewichtete Klassen)",
    btFrom: "Beginn",
    btEarliest: "So früh wie möglich",
    january: "Januar ",
    btSub: "Echte Kurse aus deiner Datei, ohne Ersatzwerte. Verwaltungs- und Ordergebühren werden abgezogen; Steuern bleiben unberücksichtigt.",
    btPeriod: "Getesteter Zeitraum: {a} bis {b}, also {n}.",
    btShortWarn: " Zu kurz für Schlussfolgerungen.",
    years: "{n} Jahre",
    monthsN: "{n} Monate",
    bReturn: "Rendite",
    bAn: "pro Jahr, Benchmark: {v}",
    bCum: "im Zeitraum, Benchmark: {v}",
    bGain: "Gewinn",
    bFees: "Abgezogene Gebühren: {v}",
    bEnd: "Endwert",
    bPaid: "bei {v} Einzahlungen",
    btWeights: "Soll- und Endgewichte",
    aimed: "Soll",
    atEnd: "Am Ende",
    btErrShort: "Zu wenige gemeinsame Kurse für diese Wertpapiere.",
    btErrPrices: "{n} hat keine Kurse in deiner Datei.",
    lTest: "Getestete Aufteilung",
    iTtm: "Dividenden, letzte 12 Monate",
    iTtmC: "netto, {y} Rendite auf den Marktwert",
    iNext: "Erwartete Dividenden, nächste 12 Monate",
    iNextC: "wenn jedes Wertpapier wie im Vorjahr ausschüttet",
    iFees: "Gezahlte Gebühren und Steuern, {y}",
    iFeesC: "{p} des durchschnittlichen Kapitals",
    iTer: "Laufende Kosten",
    iTerC: "pro Jahr, gewichtet {p}",
    iTerMissing: "TER fehlt für {n} Position(en)",
    iYears: "Jahr für Jahr",
    iYearsSub: "Anlagen. Gebühren umfassen Order-, Depot- und belastete Vertragsgebühren.",
    divNet: "Dividenden netto",
    divGross: "Brutto",
    interest: "Zinsen",
    fees: "Gebühren",
    taxes: "Steuern",
    costPct: "Gebühren + Steuern in %",
    iCal: "Erwarteter Kalender",
    iCalSub: "Dividenden der nächsten 12 Monate, auf Basis der letzten 12.",
    iCalNone: "Keine Dividende erwartet: Deine Wertpapiere haben in den letzten 12 Monaten nichts ausgeschüttet.",
    iSec: "Dividenden je Wertpapier",
    iSecSub: "Seit Beginn. Rendite: Dividenden der letzten 12 Monate geteilt durch den aktuellen Marktwert.",
    total: "Summe",
    ttm: "Letzte 12 Monate",
    yld: "Rendite",
    iTerT: "Laufende Kosten (TER) der gehaltenen Fonds",
    iTerSub: "Aus dem TER-Attribut in PP gelesen; trage fehlende Werte hier ein. Sie sind bereits im Fondskurs enthalten und kommen nicht zu den obigen Gebühren hinzu.",
    ter: "TER (%)",
    yearCost: "Kosten pro Jahr",
    vendor: "Anbieter",
    iTerC2: "pro Jahr: {f} Fonds ({p}) und {e} Depots",
    iEnvFee: "Depotgebühren",
    iEnvFeeSub: "Jährliche Vertragskosten (Versicherungen, Pläne), aus einem Depot-Attribut gelesen, dessen Name „Gebühr“, „Kosten“ oder „fee“ enthält, oder hier eingetragen. Sie kommen zur TER hinzu.",
    envFee: "Gebühr (%/Jahr)",
    iEnv: "Gebühren und Steuern nach Konto",
    iEnvSub: "Seit Beginn.",
    cConc: "Konzentration",
    cConcSub: "Je Wertpapier, über alle Konten. Ein ETF zählt als eine Position, auch mit Tausenden Aktien darin.",
    top1: "Größte Position",
    top5: "Top-5-Positionen",
    effN: "Effektive Anzahl Positionen",
    effNC: "{n} Positionen im Bestand",
    hhi: "Konzentrationsindex (HHI)",
    pjBirth: "Geburtsjahr",
    pjAge: "Alter der finanziellen Unabhängigkeit",
    pjAgeC: "{a} in 1 von 2 Fällen; {b} in 9 von 10",
    pjAgeNone: "Gib dein Geburtsjahr ein",
    age: "Alter",
    yrsOld: "{n} Jahre",
    sumTitle: "Zusammenfassung",
    sumCopy: "Zusammenfassung kopieren",
    sumCopied: "Kopiert",
    sumLines: ["Gesamtvermögen: {w}","Anlagen: {v}; Gewinn seit Beginn: {g}; TTWROR p.a.: {r}","12 Monate: Gewinn {g1}; TTWROR {r1}{b1}","Maximaler Drawdown: {dd}; Volatilität: {vol}","Dividenden in 12 Monaten: {d}; Gebühren und Steuern im Jahr: {f}"],
    pjSetup: "Annahmen",
    pjSub: "Simulation von {n} Marktverläufen, Monat für Monat. Künftige Renditen sind unbekannt: Ändere die Annahmen, um ihre Wirkung zu sehen.",
    pjCap: "Startkapital",
    pjMonthly: "Monatliche Sparrate",
    pjGrowth: "Steigerung der Sparrate (%/Jahr)",
    pjYears: "Horizont (Jahre)",
    pjMu: "Mittlere Jahresrendite (%)",
    pjSigma: "Jährliche Volatilität (%)",
    pjFees: "Jährliche Kosten (%)",
    pjInfl: "Inflation (%/Jahr)",
    pjIncome: "Angestrebtes Jahreseinkommen",
    pjRate: "Entnahmerate (%)",
    pjUnit: "Beträge",
    pjReal: "In heutigem Geld",
    pjNominal: "Nominal",
    pjHist: "Zum Vergleich: Dein Portfolio erzielte seit {d} {r} pro Jahr bei {v} Volatilität, dein Benchmark {br} pro Jahr. Über so wenige Jahre sagen diese Zahlen nichts über die Zukunft.",
    pjTarget: "Ziel: {c} Kapital, um bei {t} % jährlich {i} zu entnehmen.",
    pjMedian: "Medianvermögen in {n} Jahren",
    pjRange: "1 von 10 Fällen unter {a}, 1 von 10 über {b}",
    pjProb: "Chance, das Ziel in {n} Jahren zu erreichen",
    pjYear: "Ziel erreicht",
    pjYearC: "in 1 von 2 Fällen; in 9 von 10: {b}",
    pjNever: "nicht im Horizont",
    pjPaid: "Summe der Einzahlungen",
    pjPaidC: "inklusive Startkapital",
    pjFan: "Vermögensspanne",
    pjFanSub: "Dunkles Band: 1 von 2 Fällen. Helles Band: 8 von 10. Linie: Median.",
    lMed: "Median",
    lPaid: "Summe der Einzahlungen",
    lTarget: "Ziel",
    pjTable: "Schritt für Schritt",
    pjIn: "In",
    pjYrs: "{n} Jahren",
    p10: "Ungünstig (1/10)",
    p50: "Median",
    p90: "Günstig (1/10)",
    pjChance: "Ziel erreicht",
    pjNote: "Statistische Projektion, keine Prognose und keine Beratung: Echte Märkte haben tiefere und längere Krisen als dieses Modell. Steuern bleiben unberücksichtigt.",
    errEncrypted: "Diese Datei ist passwortgeschützt. Speichere in PP eine unverschlüsselte Kopie (Datei, Speichern unter).",
    errFormat: "Das ist keine lesbare Portfolio-Performance-Datei.",
    errZip: "Das Archiv konnte nicht gelesen werden.",
    errOld: "Dateiversion zu alt: Öffne und speichere sie in einer aktuellen PP-Version.",
    errEmpty: "Diese Datei enthält keine Buchungen.",
    errShort: "Die Datei umfasst weniger als zwei Tage: zu wenig Historie.",
    errDecomp: "Dein Browser kann diese Datei nicht entpacken: Speichere sie in PP als XML oder nutze einen aktuellen Browser.",
    wJump: "Kurssprung ×{r} bei {n} am {d}: Aktiensplit nicht angepasst? Korrigiere die Kurse in PP.",
    wFx: "Wertpapiere oder Konten in {c} zu den Wechselkursen deiner Buchungen umgerechnet: Werte sind Näherungen.",
    wNoFx: "Kein Wechselkurs für {c} gefunden: Wertpapiere in dieser Währung werden ignoriert.",
    wBenchLate: "Der Benchmark hat erst ab {d} Kurse: Der Vergleich beginnt dort.",
    wStale: "Kurse älter als 10 Tage für: {n}.",
    method: ["Tägliche Bewertung mit den Kursen deiner Datei, bis zum nächsten Kurs fortgeschrieben. Vor dem ersten Kurs eines Wertpapiers nutzt die Seite die Preise deiner Käufe und Verkäufe.","TTWROR: Rendite der Anlagen ohne die Wirkung von Einlagen und Entnahmen (zu Tagesbeginn gezählt). IZF: Rendite deines Geldes mit den Daten der Einlagen, ab einem Jahr annualisiert.","Filter folgt dem Menü von PP: Gesamtportfolio, jedes Depot mit seinem Referenzkonto und die gruppierten Konten, die du in PP angelegt hast (mit ihren Gewichtungen). Eine Buchung zwischen zwei Konten des Filters ist intern; Einlage, Entnahme, Ein- oder Auslieferung oder eine Umbuchung mit einem Konto außerhalb des Filters ist ein Zahlungsstrom. Dividenden, Zinsen, Gebühren und Steuern gehören zum Gewinn.","Benchmark: das gewählte Wertpapier mit genau denselben Einlagen zu denselben Daten. Sein Kurs enthält seine Kosten und, wenn thesaurierend, seine Dividenden.","Risiko: wöchentliche Freitagsrenditen, annualisiert. Maximaler Drawdown auf Tageswerten. Risikoloser Zins: EZB-Einlagesatz seit April 2009 (davor sein erster Wert) oder der gewählte feste Zins.","Projektion: zufällige Monatsrenditen aus einer Log-Normalverteilung mit der gewählten Rendite und Volatilität, nach Kosten. Die Ziehung ist fest, gleiche Annahmen ergeben also gleiche Ergebnisse.","Währungen: Ohne Wechselkurse in der Datei nutzt die Seite die deiner Buchungen. Beträge vor Steuern.","Alles wird in deinem Browser berechnet: Deine Datei wird nirgendwohin gesendet und nach dem Schließen der Seite bleibt nichts gespeichert. Nur die Schriften und die Diagrammbibliothek werden geladen, ohne Daten."],
    fact4: "Für alle Auswertungen pflege ein paar Attribute in PP (TER, Depotgebühren, Soll-Aufteilung). Nach dem Öffnen zeigt der Reiter Konsistenzprüfung fehlende oder widersprüchliche Daten.",
    attrTitle: "Aus deiner Datei gelesene Attribute und Daten",
    attrSub: "Keines ist Pflicht: Ohne sie funktioniert die Seite, lässt aber weg, wofür sie gebraucht werden. Eingebaute PP-Attribute werden an ihrer Kennung erkannt, unabhängig von der Sprache von PP; ein eigenes Attribut an seinem Namen, in jeder PP-Sprache, wenn es den richtigen Typ hat.",
    attrCols: ["Angabe","Wo in PP eintragen","Typ","Wofür","In deiner Datei"],
    attrRows: {"tick":["Symbol oder ISIN","Wertpapiere: Felder Symbol (Ticker) und ISIN des Wertpapiers","Text","Benchmark wählen"],"ter":["TER","Wertpapiere: eingebautes Attribut „Gesamtkostenquote (TER)“. Ein eigenes Attribut namens TER, Laufende Kosten, Frais courants… funktioniert auch","Prozent","Laufende Kosten der Fonds (Zahlungen und Gebühren, Projektion)"],"vendor":["Anbieter","Wertpapiere: eingebautes Attribut „Anbieter“","Text","Name des Anbieters unter jedem Fonds"],"fee":["Depotgebühren","Depots: eigenes Attribut, in den Einstellungen von PP anzulegen, mit einem Namen, der Gebühr, Kosten, fee, frais, Provision… enthält","Prozent","Jährliche Vertragskosten (Versicherungen, Pläne), zusätzlich zur TER"],"taxo":["Soll-Aufteilung","Klassifizierungen: Gewichtung jeder Kategorie, wie beim Rebalancing","Gewichtung","Abweichung vom Soll (Vermögensaufteilung)"],"groups":["Gruppierte Konten","Filter-Menü von PP: Gruppierte Konten","—","Nach Kontengruppe filtern"]},
    attrNone: "Fehlt",
    attrOk: "{n} von {of}",
    attrOkTx: "{n} Klassifizierung(en) mit Soll-Aufteilung",
    attrOkGr: "{n} Gruppe(n)",
    attrVia: "über „{a}“",
    attrWrong: "Auf Konten gefunden („{a}“): Lege es bei den Depots an.",
    attrAfter: "Öffne eine Datei, um zu sehen, was sie enthält.",
    attrPlain: "Prozent: Typ Prozent (0,50 %) oder Prozent einfach (0,50).",
    tabChk: "Konsistenzprüfung",
    chkIntro: "Die Seite prüft deine Datei auf fehlende oder widersprüchliche Daten, die die Berechnungen verfälschen. Diese Prüfungen ergänzen die Konsistenzprüfung, die PP beim Öffnen der Datei durchführt.",
    chkErr: "Fehler",
    chkErrC: "verfälschen die Ergebnisse",
    chkWarn: "Warnungen",
    chkWarnC: "bitte prüfen",
    chkInfo: "Hinweise",
    chkInfoC: "zur Information",
    chkAllOk: "Nichts zu melden: keine Unstimmigkeit gefunden.",
    chkPassed: "Bestandene Prüfungen ({n})",
    chkMore: "und {n} weitere",
    chkAlert: "{n} Punkt(e) zu prüfen: siehe Reiter Konsistenzprüfung.",
    lvl: {"err":"Fehler","warn":"Warnung","info":"Hinweis"},
    ty: {"BUY":"Kauf","SELL":"Verkauf","DEPOSIT":"Einlage","REMOVAL":"Entnahme","DIVIDEND":"Dividende","INTEREST":"Zinsen","INTCHARGE":"Zinsbelastung","FEE":"Gebühren","FEEREFUND":"Gebührenerstattung","TAX":"Steuern","TAXREFUND":"Steuerrückerstattung","IN":"Einlieferung","OUT":"Auslieferung","STRANSFER":"Umbuchung","CTRANSFER":"Umbuchung"},
    chk: {"negShares":["Negativer Bestand","Am Ende eines Tages hält ein Depot weniger als null Stück: Ein Verkauf, eine Auslieferung oder eine Umbuchung übersteigt den Kauf. Meist fehlt ein Kauf, eine Einlieferung oder ein Aktiensplit."],"negCash":["Negativer Kontostand","Am Ende eines Tages fällt ein Konto unter null (niedrigster Stand angezeigt). Meist fehlt eine Einlage oder Umbuchung, oder ein Kauf wurde auf dem falschen Konto gebucht. Nur bei einem Dispokonto normal."],"divNotHeld":["Dividende ohne Bestand","Eine Dividende wurde für ein Wertpapier gebucht, das an diesem Tag in keinem Depot lag. Prüfe das Kaufdatum oder das Wertpapier der Dividende."],"dupTx":["Doppelte Buchungen","Mehrere gleiche Buchungen (gleicher Tag, Typ, Wertpapier oder Konto, Betrag). Oft aus einem doppelten Import. Wenn sie echt sind, ignoriere diesen Punkt."],"futureTx":["Buchungen in der Zukunft","Ihr Datum liegt nach heute: Bis dahin fließen sie nicht in die Berechnung ein."],"zeroTx":["Leere Buchungen","Buchungen ohne Betrag oder ohne Stück: oft ein unvollständiger Import."],"priceOff":["Ausführungskurs weit vom Kurs entfernt","Der gezahlte oder erhaltene Preis je Stück (ohne Gebühren und Steuern) weicht um mehr als 20 % vom Kurs um dieses Datum ab. Stückzahl oder Betrag sind vielleicht falsch, oder der Kurs an diesem Tag ist fehlerhaft."],"spikes":["Ausreißer-Kurse","Ein einzelner Kurs weicht um mehr als 30 % vom Vortag und Folgetag ab, die übereinstimmen. Fast immer ein Fehler des Kursanbieters: Lösche diesen Kurs im Reiter Historische Kurse des Wertpapiers."],"jumps":["Unerklärter Kurssprung","Der Kurs ändert sich auf einmal und dauerhaft: Aktiensplit oder Zusammenlegung nicht angepasst. Lege das Split-Ereignis in PP an und passe die früheren Kurse an."],"noFx":["Wechselkurs fehlt","Kein Wechselkurs für diese Währung gefunden: Die betroffenen Wertpapiere werden ignoriert. Füge das Währungspaar in PP hinzu."],"fxApprox":["Ungefährer Wechselkurs","Keine Wechselkursreihe für diese Währung in der Datei: Die Seite nutzt die Kurse deiner Buchungen."],"noPrices":["Wertpapiere ohne Kurse","Keine Kurse in der Datei: Sie werden zu den Preisen deiner Buchungen bewertet. Richte in PP einen Kursanbieter ein."],"stale":["Alte Kurse","Der letzte Kurs ist älter als 10 Tage. Aktualisiere die Kurse in PP oder prüfe den Kursanbieter."],"gaps":["Lücken in den Kursen","Mehr als ein Monat ohne Kurs, während das Wertpapier gehalten wurde: Der Wert bleibt in der Lücke stehen. Größte Lücke angezeigt."],"retiredHeld":["Inaktive Wertpapiere im Bestand","Diese Wertpapiere sind in PP als inaktiv markiert, obwohl Stück gehalten werden: PP aktualisiert dann ihre Kurse nicht mehr."],"noId":["Wertpapiere ohne Symbol und ISIN","Ohne Symbol oder ISIN können sie nicht als Benchmark dienen und sind schwerer zu finden."],"dupIsin":["Doppelte ISIN","Mehrere aktive Wertpapiere haben dieselbe ISIN: Ihre Bestände und Kurse sind getrennt. Führe sie in PP zusammen, wenn es dasselbe Wertpapier ist."],"divMissing":["Dividende dieses Jahr noch nicht erhalten","Das Wertpapier ist noch im Bestand und hat vor einem Jahr eine Dividende gezahlt, seitdem wurde aber nichts gebucht. Vielleicht fehlt eine Zahlung."],"noRef":["Depot ohne Referenzkonto","Seine Käufe und Verkäufe haben kein verknüpftes Konto."],"noInterest":["Konto seit über einem Jahr ohne Zinsen","Konto mit positivem Stand, aber seit 13 Monaten ohne gebuchte Zinsen. Bei einem Girokonto normal; bei Tagesgeld fehlen vielleicht die Jahreszinsen."],"taxoPartial":["Nicht klassifizierte Wertpapiere","Diese Wertpapiere im Bestand sind in der angegebenen Klassifizierung nicht oder nicht zu 100 % zugeordnet: Sie erscheinen unter „Ohne Klassifizierung“."],"taxoOver":["Zu mehr als 100 % klassifiziert","In der angegebenen Klassifizierung ergeben die Gewichte dieser Wertpapiere mehr als 100 %."]},
    attrCardSub: "Optionale Angaben, die die Seite ergänzen.",
  },
};
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = { sub: {}, lang: 'fr', data: null, res: null, benchId: '', benchAuto: false, include: null, out: 'flux', rf: 'bce', rfFixed: 2, env: '__total', per: 'all', tab: 0, group: '', targets: {}, amount: 1000, sort: { k: 'value', d: -1 }, posEnv: '', bt: null };
const navLang = () => { const n = (navigator.language || '').toLowerCase(); return n.startsWith('fr') ? 'fr' : n.startsWith('de') ? 'de' : 'en'; };
try { const l = localStorage.getItem('ppdash-lang'); S.lang = TX[l] ? l : navLang(); } catch (e) { S.lang = navLang(); }
const T = () => TX[S.lang];
const t = (k, v = {}) => String(k.split('.').reduce((o, x) => o && o[x], T()) ?? k).replace(/\{(\w+)\}/g, (_, x) => v[x] ?? '');
const loc = () => ({ fr: 'fr-FR', de: 'de-DE' })[S.lang] || 'en-GB';
const nf = (o) => new Intl.NumberFormat(loc(), o);
const cur = () => (S.data && S.data.base) || 'EUR';
const has = (v) => v !== null && v !== undefined && !Number.isNaN(v);
const E0 = (v) => (has(v) ? nf({ style: 'currency', currency: cur(), maximumFractionDigits: 0 }).format(v) : '—');
const Es = (v) => (has(v) ? nf({ style: 'currency', currency: cur(), maximumFractionDigits: 0, signDisplay: 'exceptZero' }).format(v) : '—');
const P1 = (v) => (has(v) ? nf({ style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }).format(v) : '—');
const Ps = (v) => (has(v) ? nf({ style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(v) : '—');
const F2 = (v) => (has(v) ? nf({ minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) : '—');
const PX = (v) => (has(v) ? nf({ maximumFractionDigits: v >= 1000 ? 0 : v >= 10 ? 2 : 4 }).format(v) : '—');
const day = (d) => new Date(d * 864e5);
const D = (d) => (has(d) ? day(d).toLocaleDateString(loc(), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }) : '—');
const sg = (v) => (!has(v) || Math.abs(v) < 1e-9 ? '' : v > 0 ? 'ok' : 'bad');
const COL = ['var(--acc)', 'var(--c2)', 'var(--c3)', 'var(--c4)', 'var(--c5)', 'var(--c6)'];
function el(tag, a = {}, ...kids) {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(a)) { if (v === null || v === undefined || v === false) continue; if (k === 'class') e.className = v; else if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else e.setAttribute(k, v === true ? '' : v); }
  for (const k of kids.flat()) if (k !== null && k !== undefined && k !== false) e.append(k instanceof Node ? k : document.createTextNode(k));
  return e;
}
const card = (id, title, sub, ...body) => el('section', { class: 'card', id }, el('h2', { text: title }), sub ? el('p', { class: 'sub', text: sub }) : null, ...body);
const kpi = (label, value, cls, ...cmp) => el('div', { class: 'kpi' }, el('div', { class: 'l', text: label }), el('div', { class: 'big ' + (cls || ''), text: value }), el('div', { class: 'c' }, ...cmp));
function table(cols, rows, opts = {}) {
  const th = cols.map((c) => { const h = el('th', { scope: 'col' }); if (opts.sort && c.k) { h.setAttribute('aria-sort', S.sort.k === c.k ? (S.sort.d < 0 ? 'descending' : 'ascending') : 'none'); h.append(el('button', { type: 'button', text: c.l, onclick: () => opts.sort(c.k) })); } else h.textContent = c.l; return h; });
  const body = rows.map((r) => el('tr', {}, ...cols.map((c) => { const v = c.f(r); const td = el('td', { class: c.cls ? c.cls(r) : null }); if (v instanceof Node) td.append(v); else td.textContent = v; return td; })));
  return el('div', { class: 'scroll' }, el('table', {}, el('thead', {}, el('tr', {}, ...th)), el('tbody', {}, ...body)));
}

// ===== Graphiques =====
function lines(box, rows, keys, opt) {
  box.replaceChildren();
  if (!rows.length || !window.d3) return;
  const d3 = window.d3, W = box.clientWidth || 320, H = opt.h || 250;
  const svg = d3.select(box).append('svg').attr('height', H).attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', opt.aria);
  const vals = rows.flatMap((r) => keys.map((k) => r[k.k]).filter(has));
  let lo = d3.min(vals), hi = d3.max(vals);
  if (opt.zero) lo = Math.min(0, lo); if (opt.top0) hi = 0;
  if (lo === hi) { lo -= 1; hi += 1; }
  const y = d3.scaleLinear([lo, hi], [H - 26, 10]); if (!opt.top0) y.nice(5);
  const tk = y.ticks(5);
  const probe = svg.append('text'); let L = 24; tk.forEach((v) => { probe.text(opt.tick(v)); L = Math.max(L, probe.node().getComputedTextLength()); }); probe.remove(); L += 8;
  const ends = opt.ends !== false && W > 360 ? keys.map((k) => { for (let i = rows.length - 1; i >= 0; i--) if (has(rows[i][k.k])) return { k, v: rows[i][k.k] }; return null; }).filter(Boolean) : [];
  let RP = 10; if (ends.length) { const pr = svg.append('text').attr('class', 'endl'); ends.forEach((e) => { pr.text(opt.fmt(e.v)); RP = Math.max(RP, pr.node().getComputedTextLength() + 16); }); pr.remove(); }
  const x = d3.scaleUtc(d3.extent(rows, (r) => day(r.d)), [L, W - RP]);
  tk.forEach((v) => { svg.append('line').attr('x1', L).attr('x2', W - 4).attr('y1', y(v)).attr('y2', y(v)).attr('class', v === 0 ? 'g0' : 'g'); svg.append('text').attr('x', L - 8).attr('y', y(v)).attr('dy', '.32em').attr('text-anchor', 'end').text(opt.tick(v)); });
  const span = rows[rows.length - 1].d - rows[0].d;
  const xf = (d) => d.toLocaleDateString(loc(), span < 70 ? { day: 'numeric', month: 'short', timeZone: 'UTC' } : { month: 'short', year: '2-digit', timeZone: 'UTC' });
  let last = -99; x.ticks(Math.max(2, Math.floor((W - L) / 90))).forEach((d) => { const p = x(d); if (p < L + 20 || p > W - 30 || p - last < 64) return; last = p; svg.append('text').attr('x', p).attr('y', H - 6).attr('text-anchor', 'middle').text(xf(d)); });
  const main = keys[keys.length - 1], y0 = y(Math.max(lo, Math.min(hi, opt.top0 ? 0 : (lo <= 0 && hi >= 0 ? 0 : lo))));
  if (opt.area) { const id = 'g' + Math.random().toString(36).slice(2, 8), gr = svg.append('defs').append('linearGradient').attr('id', id).attr('x1', 0).attr('x2', 0).attr('y1', opt.top0 ? 1 : 0).attr('y2', opt.top0 ? 0 : 1);
    gr.append('stop').attr('offset', '0%').style('stop-color', main.c).style('stop-opacity', 0.22); gr.append('stop').attr('offset', '100%').style('stop-color', main.c).style('stop-opacity', 0);
    svg.append('path').attr('fill', `url(#${id})`).attr('d', d3.area().defined((r) => has(r[main.k])).x((r) => x(day(r.d))).y0(y0).y1((r) => y(r[main.k]))(rows)); }
  keys.forEach((k) => svg.append('path').attr('fill', 'none').style('stroke', k.c).attr('stroke-width', k.w || (k === main ? 2 : 1.4)).style('opacity', k === main ? 1 : 0.85).attr('stroke-linejoin', 'round').attr('d', d3.line().defined((r) => has(r[k.k])).x((r) => x(day(r.d))).y((r) => y(r[k.k]))(rows)));
  // étiquettes de fin de courbe, écartées pour ne pas se chevaucher
  const el2 = ends.map((e) => ({ ...e, y: y(e.v) })).sort((a, b) => a.y - b.y); for (let i = 1; i < el2.length; i++) if (el2[i].y - el2[i - 1].y < 15) el2[i].y = el2[i - 1].y + 15;
  el2.forEach((e) => { svg.append('circle').attr('cx', x.range()[1]).attr('cy', y(e.v)).attr('r', 2.5).style('fill', e.k.c); svg.append('text').attr('class', 'endl').attr('x', x.range()[1] + 7).attr('y', e.y).attr('dy', '.32em').style('fill', e.k.c).text(opt.fmt(e.v)); });
  const g = svg.append('g').style('display', 'none'); g.append('line').attr('y1', 10).attr('y2', H - 26).style('stroke', 'var(--soft)');
  const dots = keys.map((k) => g.append('circle').attr('r', 4).style('fill', k.c));
  const tip = el('div', { class: 'tip', style: 'display:none' }); box.append(tip);
  const bis = d3.bisector((r) => day(r.d)).center;
  svg.style('touch-action', 'pan-y').on('pointermove pointerdown', (ev) => {
    const r = rows[bis(rows, x.invert(d3.pointer(ev, svg.node())[0]))]; const px = x(day(r.d));
    g.style('display', null).attr('transform', `translate(${px},0)`); dots.forEach((c, i) => c.attr('cy', has(r[keys[i].k]) ? y(r[keys[i].k]) : -99));
    tip.replaceChildren(el('div', { text: D(r.d) }), ...keys.map((k) => el('div', { text: k.n + ' : ' + (has(r[k.k]) ? opt.fmt(r[k.k]) : '—') })));
    tip.style.display = 'block'; const tw = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(W - tw, px > W / 2 ? px - tw - 10 : px + 10)) + 'px'; tip.style.top = '8px';
  }).on('pointerleave', () => { g.style('display', 'none'); tip.style.display = 'none'; });
}
const legend = (...it) => el('div', { class: 'leg' }, ...it.map(([n, c]) => el('span', {}, el('i', { style: 'background:' + c }), n)));
function pie(box, rows, aria) {
  box.replaceChildren();
  const rs = rows.filter((r) => r.v > 0); if (!rs.length || !window.d3) return;
  // une barre empilée pour la vue d'ensemble, puis une ligne par élément avec sa barre : plus lisible qu'un camembert
  const M = Math.max(...rs.map((r) => r.p));
  box.append(el('div', { class: 'stack', role: 'img', 'aria-label': aria + ' : ' + rs.map((r) => r.n + ' ' + P1(r.p)).join(', ') }, ...rs.map((r) => el('i', { style: `flex:${r.v};background:${r.c}` }))),
    el('ul', { class: 'pl' }, ...rs.map((r) => el('li', {}, el('span', { class: 'n' }, el('i', { style: 'background:' + r.c }), r.n), el('span', { class: 'v' }, r.e ? el('span', { class: 'mut', text: r.e }) : null, el('b', { text: P1(r.p) })), el('span', { class: 'b' }, el('i', { style: `width:${(r.p / M) * 100}%;background:${r.c}` }))))));
}

// ===== Chargement =====
const drop = $('#drop'), input = $('#fichier');
['dragenter', 'dragover'].forEach((e) => drop.addEventListener(e, (ev) => { ev.preventDefault(); drop.classList.add('on'); }));
['dragleave', 'drop'].forEach((e) => drop.addEventListener(e, () => drop.classList.remove('on')));
drop.addEventListener('drop', (ev) => { ev.preventDefault(); const f = ev.dataTransfer.files[0]; if (f) charge(f); });
input.addEventListener('change', () => { if (input.files[0]) charge(input.files[0]); });
window.ppCharge = (f) => charge(f);
// accès pour la version installable (cours en direct) : données chargées, recalcul, langue
window.ppApi = { bench: () => S.benchId, data: () => S.data, recalc: () => { if (S.data) calcule(); }, lang: () => S.lang, end: () => S.res && S.res.dEnd };
async function charge(f) {
  const err = $('#erreur'); err.textContent = t('reading');
  try {
    if (typeof DecompressionStream === 'undefined') { const h = new Uint8Array(await f.slice(0, 2).arrayBuffer()); if (h[0] === 80 && h[1] === 75) throw Object.assign(new Error(), { code: 'decomp' }); }
    const data = await PP.read(await f.arrayBuffer());
    if (!data.tx.length) throw Object.assign(new Error(), { code: 'empty' });
    S.data = data; S.include = null; S.env = '__total'; S.per = 'all'; S.from = null; S.group = ''; S.targets = {}; S.bt = null; S.pj = null; S.posEnv = '';
    choisitReference(); calcule();
    err.textContent = ''; input.value = '';
    $('#accueil').hidden = true; $('#app').hidden = false; $('#panneaux').hidden = false;
    window.scrollTo(0, 0);
    if (window.ppOnLoad) window.ppOnLoad(f);
  } catch (e) {
    const code = e.code || e.message;
    err.textContent = t({ encrypted: 'errEncrypted', format: 'errFormat', zip: 'errZip', old: 'errOld', empty: 'errEmpty', short: 'errShort', decomp: 'errDecomp' }[code] || 'errFormat');
    input.value = '';
  }
}
$('#fermer').addEventListener('click', fermeReglages); $('#voile').addEventListener('click', fermeReglages);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') fermeReglages(); });
$('#autre').addEventListener('click', () => { fermeReglages(); S.data = null; S.res = null; $('#app').hidden = true; $('#panneaux').hidden = true; $('#accueil').hidden = false; input.value = ''; });

// ===== Référence =====
// titres avec cours, les actifs et à jour d'abord : un titre inactif a des cours figés
const lastQ = (s) => s.prices.length ? s.prices[s.prices.length - 1][0] : 0;
const priced = () => { const L = S.data.secs.filter((s) => s.prices.length > 1), m = Math.max(...L.map(lastQ)); return L.sort((a, b) => (!!a.retired - !!b.retired) || ((m - lastQ(a) > 10) - (m - lastQ(b) > 10))); };
function trouve(q) {
  q = (q || '').trim().toLowerCase(); if (!q) return null;
  const L = priced();
  return L.find((s) => s.tick.toLowerCase() === q || s.isin.toLowerCase() === q) || L.find((s) => s.name.toLowerCase() === q) || L.find((s) => s.name.toLowerCase().includes(q) || s.tick.toLowerCase().startsWith(q)) || null;
}
function choisitReference() {
  let saved = ''; try { saved = localStorage.getItem('ppdash-ref') || ''; } catch (e) {}
  const s = trouve(saved) || (() => { const L = priced(), m = Math.max(...L.map(lastQ)); return L.filter((x) => !x.retired && m - lastQ(x) <= 10 && /msci world|all[- ]world|acwi|ftse global all cap/i.test(x.name)).sort((a, b) => b.prices.length - a.prices.length)[0]; })() || null;
  S.benchId = s ? s.id : ''; S.benchAuto = !!s && !trouve(saved);
  $('#ref').value = s ? s.tick || s.isin || s.name : '';
  $('#titres').replaceChildren(...priced().map((x) => el('option', { value: x.tick || x.isin || x.name, label: x.name + (x.retired ? ' (inactif)' : '') })));
}
const benchName = () => { const s = S.data && S.data.secs.find((x) => x.id === S.benchId); return s ? s.name : ''; };
const benchShort = () => { const s = S.data && S.data.secs.find((x) => x.id === S.benchId); return s ? s.tick || shortName(s.name) : ''; };
const shortName = (n) => (n.length > 34 ? n.slice(0, 32) + '…' : n);
$('#ref').addEventListener('change', () => {
  const s = trouve($('#ref').value); S.benchId = s ? s.id : ''; S.benchAuto = false;
  try { localStorage.setItem('ppdash-ref', $('#ref').value.trim()); } catch (e) {}
  calcule();
});

// ===== Calcul et affichage =====
function calcule() {
  const r = Engine.analyse(S.data, { benchId: S.benchId, outAsFee: S.out === 'frais', include: S.include, rfMode: S.rf, rfFixed: S.rfFixed, from: S.from });
  S.res = r; S.include = new Set(r.envs.filter((e) => e.included).map((e) => e.key));
  if (!r.stats[S.env]) S.env = '__total';
  if (!r.stats[S.env][S.per]) S.per = 'all';
  if (!S.bt) initBt();
  rendu();
}
function filtres() { const r = S.res; return [['__total', t('selTotal')], ['__all', t('allPf')], ...r.envs.map((e) => [e.key, e.name]), ...r.groups.map((g) => [g.key, g.name])].filter(([k]) => r.stats[k] && r.stats[k][S.per]); }
function statsCourantes() { return S.res.stats[S.env][S.per]; }
function ouvreReglages() { document.body.classList.add('sheet'); setTimeout(() => $('#fermer').focus(), 50); }
function fermeReglages() { document.body.classList.remove('sheet'); }
function rendu() {
  if (!S.res) return;
  const r = S.res, st = r.stats.__total.all, bn = benchShort();
  document.documentElement.lang = S.lang;
  $('#soustitre').textContent = t('since', { d: D(st.from) }) + ' · ' + D(r.dEnd);
  $('#constat').textContent = t(st.gain >= 0 ? 'findUp' : 'findDown', { d: D(st.from), g: E0(Math.abs(st.gain)) }) + '.';
  $('#patrimoine').textContent = E0(r.wealth);
  $('#patrimoineDetail').textContent = t('invested', { a: E0(r.total), b: E0(r.wealth - r.total) });
  const h = $('#refHint'); h.className = 'hint' + (S.benchId ? '' : ' bad');
  h.textContent = S.benchId ? '→ ' + shortName(benchName()) + (S.benchAuto ? ' (' + t('autoBench') + ')' : '') : $('#ref').value.trim() ? t('noBenchFound') : t('benchNone');
  const env = $('#env'), og = (lab, xs) => (xs.length ? [el('optgroup', { label: lab }, ...xs.map((e) => el('option', { value: e.key, text: e.name })))] : []);
  env.replaceChildren(el('option', { value: '__total', text: t('selTotal') }), el('option', { value: '__all', text: t('allPf') }), ...og(t('grpUnits'), r.envs.filter((e) => r.stats[e.key])), ...og(t('grpGroups'), r.groups.filter((g) => r.stats[g.key]))); env.value = S.env;
  $('#periodes').replaceChildren(...Object.keys(r.stats[S.env]).map((p) => el('button', { type: 'button', 'aria-pressed': String(p === S.per), text: t('per.' + p, { y: new Date(r.dEnd * 864e5).getUTCFullYear(), d: has(S.from) ? D(S.from) : '' }), onclick: () => { S.per = p; rendu(); } })));
  // date de départ personnalisée
  { const iso2 = (d) => new Date(d * 864e5).toISOString().slice(0, 10), fi = $('#depart');
    fi.min = iso2(r.d0 + 1); fi.max = iso2(r.dEnd - 1); fi.value = has(S.from) ? iso2(S.from) : '';
    fi.onchange = () => { const v = fi.value ? Math.floor(Date.parse(fi.value) / 864e5) : null; S.from = v; if (v !== null) S.per = 'custom'; else if (S.per === 'custom') S.per = 'all'; calcule(); }; }
  $('#inclus').replaceChildren(...r.envs.map((e) => { const c = el('input', { type: 'checkbox', checked: S.include.has(e.key) }); c.addEventListener('change', () => { if (c.checked) S.include.add(e.key); else S.include.delete(e.key); if (!S.include.size) { S.include.add(e.key); c.checked = true; } calcule(); }); return el('label', { class: 'chip' }, c, e.name); }));
  const w = r.warn.map((x) => x[0] === 'jump' ? t('wJump', { r: F2(x[3]), n: x[1], d: D(x[2]) }) : x[0] === 'fx' ? t('wFx', { c: x[1] }) : x[0] === 'nofx' ? t('wNoFx', { c: x[1] }) : x[0] === 'benchlate' ? t('wBenchLate', { d: D(Math.floor(Date.parse(x[1]) / 864e5)) }) : x[0] === 'benchstale' ? t('wBenchStale', { d: D(Math.floor(Date.parse(x[1]) / 864e5)) }) : '');
  const stale = r.positions.filter((p) => p.stale).map((p) => shortName(p.name)); if (stale.length) w.push(t('wStale', { n: stale.join(', ') }));
  const nChk = controles().filter((c) => c.items.length && c.level !== 'info').reduce((a, c) => a + c.items.length, 0); if (nChk) w.push(t('chkAlert', { n: nChk }));
  $('#alertes').hidden = !w.length; $('#alertes').replaceChildren(...[...new Set(w)].filter(Boolean).map((x) => x === t('chkAlert', { n: nChk }) ? el('li', {}, el('button', { type: 'button', class: 'linkb', text: x + ' ›', onclick: () => { S.tab = 3; rendu(); window.scrollTo(0, 0); } })) : el('li', { text: x })));
  // 4 onglets principaux ; Portefeuille et Analyse ont des sous-onglets
  const go = (i) => { S.tab = i; rendu(); window.scrollTo(0, 0); };
  $('#onglets').replaceChildren(...T().mainTabs.map((n, i) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === S.tab), text: n + (i === 3 && nChk ? ' (' + nChk + ')' : ''), onclick: () => go(i) })));
  const SUBS = { 1: [1, 3, 4], 2: [2, 5, 6] }, sub = SUBS[S.tab], si = S.sub[S.tab] || 0, pi = S.tab === 0 ? 0 : S.tab === 3 ? 7 : sub[si];
  $('#sous').hidden = !sub;
  if (sub) $('#sous').replaceChildren(...T().subTabs[S.tab].map((n, i) => el('button', { type: 'button', role: 'tab', 'aria-pressed': String(i === si), text: n, onclick: () => { S.sub[S.tab] = i; rendu(); } })));
  $('.head').hidden = S.tab !== 0; $('#alertes').hidden = S.tab !== 0 || !w.length;
  // résumé des réglages (téléphone) : toucher ouvre le volet
  const envTxt = env.options[env.selectedIndex] ? env.options[env.selectedIndex].text : '';
  const perTxt = t('per.' + S.per, { y: new Date(r.dEnd * 864e5).getUTCFullYear(), d: has(S.from) ? D(S.from) : '' });
  $('#resume').replaceChildren(...[envTxt + ' ▾', perTxt + ' ▾', (S.benchId ? 'vs ' + bn : t('benchNone')) + ' ▾'].map((x) => el('button', { type: 'button', text: x, onclick: ouvreReglages })), el('button', { type: 'button', class: 'gear', 'aria-label': t('settingsTitle'), text: '⚙', onclick: ouvreReglages }));
  $$('.pan').forEach((p, i) => { p.hidden = i !== pi; });
  [perf, comp, risk, posi, incf, btest, proj, integ][pi]($$('.pan')[pi]);
  $('#methode').replaceChildren(...T().method.map((m) => el('li', { text: m })));
  attributs();
}
$('#env').addEventListener('change', (e) => { S.env = e.target.value; if (!S.res.stats[S.env][S.per]) S.per = 'all'; rendu(); });
$('#sortie').addEventListener('change', (e) => { S.out = e.target.value; calcule(); });
$('#rf').addEventListener('change', (e) => { S.rf = e.target.value; $('#rfFixeL').hidden = S.rf !== 'fixe'; calcule(); });
$('#rfFixe').addEventListener('change', (e) => { const v = parseFloat(e.target.value); if (has(v)) { S.rfFixed = v; calcule(); } });

const serie = () => { const s = statsCourantes(); return S.res.daily[S.env].filter((x) => x.d >= s.from - 1); };

function perf(p) {
  const s = statsCourantes(), b = !!S.benchId, bn = benchShort(), an = S.per === 'all' && has(s.twrAn);
  const k = el('div', { class: 'kpis' },
    kpi(t('kGain'), Es(s.gain), sg(s.gain), t('kGainC', { v: E0(s.flows) })),
    b ? kpi(t('kGap'), Es(s.value - s.bValue), sg(s.value - s.bValue), t('kGapC', { b: bn, v: Es(s.bGain) })) : null,
    kpi(t('kTwr'), Ps(an ? s.twrAn : s.twr), sg(s.twr), b ? (an ? t('kTwrAn', { b: bn, v: Ps(s.bTwrAn) }) : t('kTwrP', { b: bn, v: Ps(s.bTwr) })) : an ? t('kIrrAn') : '', an ? el('br') : null, an ? t('kTwrCum', { a: Ps(s.twr), b: b ? Ps(s.bTwr) : '' }) : null),
    kpi(t('kIrr'), Ps(s.irr), sg(s.irr), (s.days >= 365 ? t('kIrrAn') : t('kIrrP')) + (b ? ', ' + t('vs', { b: bn, v: Ps(s.bIrr) }) : '')));
  // sur une période, tout repart du même point : dépôts cumulés et benchmark partent de la valeur du portefeuille au début de la période
  const rows = S.per === 'all' ? serie() : (() => { const R = serie(); if (!R.length) return R; const v0 = R[0].v, i0 = R[0].inv; let u = null, pend = 0, pi = i0;
    return R.map((r) => { const f = r.inv - pi; pi = r.inv; let bv = null;
      if (b && has(r.bi) && r.bi > 0) { if (u === null) u = v0 / r.bi; u += (f + pend) / r.bi; pend = 0; bv = u * r.bi; } else pend += f;
      if (u === null && r === R[0]) pend = 0;
      return { ...r, inv: v0 + (r.inv - i0), bv }; }); })();
  const c1 = el('div', { class: 'ch' }), c2 = el('div', { class: 'ch' });
  const ks = [{ k: 'inv', n: t('lFlows'), c: 'var(--soft)', w: 1.5 }, ...(b ? [{ k: 'bv', n: bn, c: 'var(--c2)' }] : []), { k: 'v', n: t('lValue'), c: 'var(--acc)' }];
  const base = rows.length ? rows[0] : null;
  const idx = rows.map((r) => ({ d: r.d, a: (r.tw / base.tw) * 100, b: b && has(r.bi) && has(base.bi) ? (r.bi / base.bi) * 100 : b && has(r.bi) ? r.bi * 100 : null }));
  const months = S.res.monthly[S.env] || [], years = [...new Set(months.map((m) => m.y))];
  const heat = el('table', { class: 'heat' }, el('thead', {}, el('tr', {}, el('th'), ...years.map((y) => el('th', { text: y })))), el('tbody', {}, ...T().months.map((mn, i) => el('tr', {}, el('th', { text: mn }), ...years.map((y) => { const m = months.find((x) => x.y === y && x.m === i + 1); const td = el('td', { text: m ? Ps(m.x) : '' }); if (m) td.style.background = `color-mix(in srgb, var(${m.x >= 0 ? '--ok' : '--bad'}) ${Math.round(8 + Math.min(1, Math.abs(m.x) / 0.08) * 36)}%, transparent)`; return td; })))));
  const ct = S.res.contrib, top = [...ct.slice(0, 5), ...ct.slice(-5).filter((x) => !ct.slice(0, 5).includes(x))].filter((x) => Math.abs(x.gain) >= 1);
  const mx = Math.max(1, ...top.map((x) => Math.abs(x.gain))), mn = Math.min(0, ...top.map((x) => x.gain)), z = (-mn / (mx - mn)) * 100;
  const bars = el('div', { class: 'bars' }, ...top.map((x) => el('div', { class: 'r' }, el('span', { text: shortName(x.name) + (x.sold ? ' *' : '') }), el('span', { class: 't', style: '--z:' + z + '%' }, el('i', { style: `left:${x.gain >= 0 ? z : z - (Math.abs(x.gain) / (mx - mn)) * 100}%;width:${(Math.abs(x.gain) / (mx - mn)) * 100}%;background:${x.gain >= 0 ? 'var(--acc)' : 'var(--bad)'}` })), el('b', { class: sg(x.gain), text: Es(x.gain) }))));
  const envRows = filtres().map(([k, n]) => ({ n: n + (S.res.envs.some((e) => e.key === k) && !S.include.has(k) ? t('notSel') : ''), ...S.res.stats[k][S.per] }));
  const st0 = S.res.stats.__total, a0 = st0.all, y1 = st0['1y'] || a0, cyr = S.res.income.years.find((y) => y.y === new Date(S.res.dEnd * 864e5).getUTCFullYear()) || { fees: 0, taxes: 0 };
  const lines0 = T().sumLines.map((l) => l.replace(/\{(\w+)\}/g, (_, k2) => ({ w: E0(S.res.wealth), v: E0(S.res.total), g: Es(a0.gain), r: Ps(a0.twrAn ?? a0.twr), g1: Es(y1.gain), r1: Ps(y1.twr), b1: b ? ' (' + bn + ' ' + Ps(y1.bTwr) + ')' : '', dd: P1(a0.dd), vol: P1(a0.vol), d: E0(S.res.income.bySec.reduce((x, s) => x + s.ttm, 0)), f: E0(cyr.fees + cyr.taxes) })[k2] ?? ''));
  const copy = el('button', { type: 'button', class: 'add', text: t('sumCopy') });
  copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(t('sumTitle') + ' – ' + D(S.res.dEnd) + '\n' + lines0.join('\n')); copy.textContent = t('sumCopied'); } catch (e) { copy.textContent = '—'; } setTimeout(() => { copy.textContent = t('sumCopy'); }, 1600); });
  const resume = el('details', { class: 'card', id: 'resume' }, el('summary', { style: 'cursor:pointer;font-weight:500;min-height:32px' }, t('sumTitle') + ' – ' + D(S.res.dEnd)), el('ul', { style: 'margin:10px 0;padding-left:18px' }, ...lines0.map((l) => el('li', { text: l }))), copy);
  p.replaceChildren(k, resume,
    card('valeur', t('cValue'), null, legend(...ks.map((x) => [x.n, x.c])), c1),
    el('div', { class: 'two' }, card('indice', t('cIdx'), t('cIdxSub'), legend([t('lValue'), 'var(--acc)'], ...(b ? [[bn, 'var(--c2)']] : [])), c2), card('mois', t('cMonths'), t('cMonthsSub'), el('div', { class: 'scroll' }, heat))),
    el('div', { class: 'two' },
      card('annees', t('cYears'), t('cYearsSub'), table([{ l: t('year'), f: (r) => String(r.y) }, { l: t('portfolio'), f: (r) => Ps(r.twr), cls: (r) => sg(r.twr) }, ...(b ? [{ l: bn, f: (r) => Ps(r.b) }] : []), { l: t('gain'), f: (r) => Es(r.gain), cls: (r) => sg(r.gain) }], S.res.years)),
      card('contrib', t('cContrib'), t('cContribSub'), bars)),
    card('enveloppes', t('cEnv'), t('cEnvSub'), table([{ l: t('envelope'), f: (r) => r.n }, { l: t('value'), f: (r) => E0(r.value) }, { l: t('gain'), f: (r) => Es(r.gain), cls: (r) => sg(r.gain) }, { l: 'TTWROR', f: (r) => Ps(r.twr), cls: (r) => sg(r.twr) }, { l: ({ fr: 'TRI', de: 'IZF' })[S.lang] || 'IRR', f: (r) => Ps(r.irr) }, ...(b ? [{ l: bn, f: (r) => Ps(r.bTwr) }, { l: t('gap'), f: (r) => Es(r.value - r.bValue), cls: (r) => sg(r.value - r.bValue) }] : [])], envRows)));
  const big = rows.length && Math.max(...rows.map((r) => r.v)) > 20000;
  lines(c1, rows, ks, { zero: S.per === 'all', fmt: E0, tick: (v) => (big ? nf({ maximumFractionDigits: 0 }).format(v / 1000) + ' k' : E0(v)), aria: t('cValue') });
  lines(c2, idx, [...(b ? [{ k: 'b', n: bn, c: 'var(--c2)' }] : []), { k: 'a', n: t('lValue'), c: 'var(--acc)' }], { fmt: (v) => F2(v), tick: (v) => nf({ maximumFractionDigits: 0 }).format(v), aria: t('cIdx') });
}

// ===== Composition =====
function groupes() {
  const r = S.res, d = S.data, opts = [['env', t('byEnv')], ['sec', t('bySec')], ...d.taxos.map((x) => ['tx:' + x.id, x.name])];
  if (!S.group) { const firstTx = d.taxos.find((x) => { const c = Engine.composition(d, r, x.id); return c && c.targetsValid && c.rows.some((y) => y.target > 0 && y.target < 1); }); S.group = firstTx ? 'tx:' + firstTx.id : 'env'; }
  let rows;
  let outside = 0;
  if (S.group.startsWith('tx:')) {
    const c = Engine.composition(d, r, S.group.slice(3)); rows = c ? c.rows.map((x) => ({ id: x.id, name: x.name || t('unclassified'), value: x.value, share: x.share, def: x.target })) : [];
    // comme le rééquilibrage de PP : avec des cibles, « Sans classification » sort de la base de calcul
    if (c && c.targetsValid) { outside = rows.filter((x) => x.id === '__none').reduce((a, x) => a + x.value, 0); rows = rows.filter((x) => x.id !== '__none'); const tc = rows.reduce((a, x) => a + x.value, 0) || 1; for (const x of rows) x.share = x.value / tc; }
  }
  else {
    const m = new Map(), tot = r.positions.reduce((a, p) => a + p.value, 0);
    for (const p of r.positions) { const k = S.group === 'env' ? p.env : p.sec ? p.name : t('cash'); m.set(k, (m.get(k) || 0) + p.value); }
    rows = [...m].map(([k, v]) => ({ id: k, name: k, value: v, share: v / tot, def: null })).sort((a, b) => b.value - a.value);
  }
  const key = S.group;
  S.targets[key] ||= Object.fromEntries(rows.map((x) => [x.id, has(x.def) ? Math.round(x.def * 1000) / 10 : 0]));
  return { opts, rows, tg: S.targets[key], outside };
}
function comp(p) {
  const { opts, rows, tg, outside } = groupes(), tot = rows.reduce((a, x) => a + x.value, 0);
  const col = new Map(rows.map((x, i) => [x.id, i < 6 ? COL[i] : `color-mix(in srgb, var(--soft) ${100 - (i - 6) * 12}%, var(--ink))`]));
  const sum = rows.reduce((a, x) => a + (+tg[x.id] || 0), 0), anyT = sum > 0;
  const sel = el('select', { class: 'dash', style: 'border:1px solid var(--line);border-radius:10px;padding:9px 11px;min-height:44px;background:var(--bg)' }, ...opts.map(([v, n]) => el('option', { value: v, text: n })));
  sel.value = S.group; sel.addEventListener('change', () => { S.group = sel.value; rendu(); });
  const a1 = el('div', { class: 'pie' }), a2 = el('div', { class: 'pie' }), a3 = el('div', { class: 'pie' });
  const gapRows = rows.map((x) => ({ ...x, t: (+tg[x.id] || 0) / 100, gp: x.share - (+tg[x.id] || 0) / 100, ge: x.value - ((+tg[x.id] || 0) / 100) * tot }));
  const M = Math.max(0.001, ...gapRows.map((x) => Math.abs(x.gp)));
  const bars = el('div', { class: 'bars' }, ...gapRows.map((x) => el('div', { class: 'r' }, el('span', { text: x.name }), el('span', { class: 't', style: '--z:50%' }, el('i', { style: `left:${x.gp >= 0 ? 50 : 50 - (Math.abs(x.gp) / M) * 50}%;width:${(Math.abs(x.gp) / M) * 50}%;background:${col.get(x.id)}` })), el('b', { text: nf({ minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(x.gp * 100) + ' pts' }))));
  const tInputs = table([{ l: t('pocket'), f: (r) => r.name }, { l: t('value'), f: (r) => E0(r.value) }, { l: t('share'), f: (r) => P1(r.share) }, { l: t('target') + ' (%)', f: (r) => { const i = el('input', { type: 'number', min: 0, max: 100, step: 1, inputmode: 'decimal', value: tg[r.id], 'aria-label': t('target') + ' ' + r.name }); i.addEventListener('change', () => { tg[r.id] = Math.max(0, +i.value || 0); rendu(); }); return el('span', { class: 'tg' }, i); } }, { l: t('gapPts'), f: (r) => (anyT ? nf({ minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(r.gp * 100) + ' pts' : '—') }, { l: t('gapEur', { c: cur() }), f: (r) => (anyT ? Es(r.ge) : '—') }], gapRows);
  // versement : vers les poches les plus en retard
  const amt = el('input', { type: 'number', min: 0, step: 100, value: S.amount, inputmode: 'decimal', style: 'width:120px', 'aria-label': t('amount') }); amt.addEventListener('change', () => { S.amount = Math.max(0, +amt.value || 0); rendu(); });
  let split = [];
  if (anyT && S.amount > 0) { const v = tot + S.amount, g = gapRows.map((x) => Math.max(0, x.t * v - x.value)), s = g.reduce((a, b) => a + b, 0) || 1; split = gapRows.map((x, i) => ({ name: x.name, v: (S.amount * g[i]) / s })).filter((x) => x.v >= 0.5); }
  const envW = S.res.envs.map((e) => ({ n: e.name, v: S.res.envValue[e.key] })).filter((x) => x.v > 0.5).sort((a, b) => b.v - a.v), tw = envW.reduce((a, x) => a + x.v, 0);
  p.replaceChildren(
    el('div', { class: 'ctl', style: 'border:0;padding:0' }, el('label', {}, el('span', { text: t('groupBy') }), sel)),
    el('div', { class: 'two' }, card('actuelle', t('cActual'), t('cActualSub'), a1), card('cible', t('cTarget'), t('cTargetSub'), anyT ? a2 : el('p', { class: 'mut', text: t('noTarget') }))),
    card('ecarts', t('cGaps'), (anyT ? t('targetSum', { v: nf({ maximumFractionDigits: 1 }).format(sum) + ' %' }) : t('noTarget')) + (outside >= 0.5 ? ' ' + t('outsideAlloc', { v: E0(outside) }) : ''), anyT ? bars : null, tInputs,
      el('div', { style: 'margin-top:14px;display:grid;gap:8px' }, el('label', { class: 'sm mut', style: 'display:flex;gap:10px;align-items:center;flex-wrap:wrap' }, t('amount'), amt), anyT ? el('p', { style: 'margin:0', text: t('nextBuy', { i: E0(S.amount) }) }) : null, anyT ? el('div', { class: 'bars' }, ...split.map((x) => el('div', { class: 'r' }, el('span', { text: x.name }), el('span'), el('b', { text: E0(x.v) })))) : null)),
    card('patrimoine-env', t('cWealth'), t('cWealthSub'), a3), concentration());
  pie(a1, rows.map((x) => ({ n: x.name, v: x.value, p: x.share, e: E0(x.value), c: col.get(x.id) })), t('cActual'));
  if (anyT) pie(a2, rows.map((x) => ({ n: x.name, v: +tg[x.id] || 0, p: (+tg[x.id] || 0) / sum, c: col.get(x.id) })), t('cTarget'));
  pie(a3, envW.map((x, i) => ({ n: x.n, v: x.v, p: x.v / tw, e: E0(x.v), c: COL[i % 6] })), t('cWealth'));
}

function concentration() {
  const m = new Map(); for (const x of S.res.positions) if (x.sec) m.set(x.sec, (m.get(x.sec) || 0) + x.value);
  const v = [...m.values()].sort((a, b) => b - a), tot = v.reduce((a, b) => a + b, 0), w = v.map((x) => x / tot), h = w.reduce((a, x) => a + x * x, 0);
  return card('concentration', t('cConc'), t('cConcSub'), el('div', { class: 'kpis' }, kpi(t('top1'), P1(w[0]), ''), kpi(t('top5'), P1(w.slice(0, 5).reduce((a, b) => a + b, 0)), ''), kpi(t('effN'), nf({ maximumFractionDigits: 1 }).format(1 / h), '', t('effNC', { n: v.length })), kpi(t('hhi'), nf({ maximumFractionDigits: 0 }).format(h * 10000), '')));
}
// ===== Risque =====
function risk(p) {
  const s = statsCourantes(), b = !!S.benchId, bn = benchShort();
  const k = (lab, key, f) => kpi(lab, f(s[key]), '', has(s[key]) ? (b ? t('vs', { b: bn, v: f(s['b' + key[0].toUpperCase() + key.slice(1)]) }) : '') : t('short'));
  const c1 = el('div', { class: 'ch' }), c2 = el('div', { class: 'ch' });
  const eps = (S.res.drawdowns[S.env] || []).filter((e) => e.dd <= -0.01);
  const envRows = filtres().map(([k2, n]) => ({ n: n + (S.res.envs.some((e) => e.key === k2) && !S.include.has(k2) ? t('notSel') : ''), ...S.res.stats[k2][S.per] }));
  // regroupement : par compte (filtres) ou par classification d'une taxonomie
  const rg = S.riskGroup && S.riskGroup !== 'env' && S.res.classSeries[S.riskGroup.slice(3)] ? S.riskGroup : 'env';
  const gsel = el('select', { class: 'dash', style: 'border:1px solid var(--line);border-radius:9px;padding:7px 11px;min-height:40px;background:var(--surf)' }, el('option', { value: 'env', text: t('byEnv') }), ...S.data.taxos.filter((x) => (S.res.classSeries[x.id] || []).length).map((x) => el('option', { value: 'tx:' + x.id, text: x.name })));
  gsel.value = rg; gsel.addEventListener('change', () => { S.riskGroup = gsel.value; rendu(); });
  const cls = rg === 'env' ? [] : S.res.classSeries[rg.slice(3)].filter((c) => S.res.stats[c.key] && S.res.stats[c.key][S.per]);
  const totV = cls.reduce((a, c) => a + S.res.stats[c.key][S.per].value, 0) || 1;
  const clsRows = cls.map((c) => ({ n: c.name, w: S.res.stats[c.key][S.per].value / totV, ...S.res.stats[c.key][S.per] }));
  const cols = [{ l: rg === 'env' ? t('envelope') : t('pocket'), f: (r) => r.n }, ...(rg === 'env' ? [] : [{ l: t('weight'), f: (r) => P1(r.w) }, { l: 'TTWROR', f: (r) => Ps(has(r.twrAn) ? r.twrAn : r.twr), cls: (r) => sg(r.twr) }]), { l: 'Sharpe', f: (r) => F2(r.sharpe) }, ...(b && rg === 'env' ? [{ l: 'Sharpe ' + bn, f: (r) => F2(r.bSharpe) }] : []), { l: t('rVol'), f: (r) => P1(r.vol) }, { l: t('rDd'), f: (r) => P1(r.dd) }, ...(b ? [{ l: t('beta'), f: (r) => F2(r.beta) }, { l: t('corr'), f: (r) => F2(r.corr) }, { l: t('te'), f: (r) => P1(r.te) }] : [])];
  let corrCard = null;
  if (cls.length > 1) {
    const M = Engine.correlations(S.res, cls.map((c) => c.key), s.from), cc = (v) => (has(v) ? `color-mix(in srgb, ${v >= 0 ? 'var(--c2)' : 'var(--c3)'} ${Math.round(Math.abs(v) * 55)}%, transparent)` : 'transparent');
    corrCard = card('correlations', t('cCorr'), t('cCorrSub'), el('div', { class: 'scroll' }, el('table', { class: 'heat corr' }, el('thead', {}, el('tr', {}, el('th', {}), ...cls.map((c) => el('th', { text: c.name })))),
      el('tbody', {}, ...cls.map((c, i) => el('tr', {}, el('th', { text: c.name }), ...cls.map((_, j) => el('td', { style: 'background:' + cc(i === j ? null : M[i][j]), text: i === j ? '' : has(M[i][j]) ? F2(M[i][j]) : '—' }))))))));
  }
  p.replaceChildren(
    el('div', { class: 'kpis' }, k(t('rSharpe'), 'sharpe', F2), k(t('rSortino'), 'sortino', F2), k(t('rVol'), 'vol', P1), k(t('rDd'), 'dd', P1),
      b ? kpi(t('rBeta'), F2(s.beta), '', has(s.beta) ? t('rBetaC', { v: F2(s.corr) }) : t('short')) : null, k(t('rWorst'), 'worstMonth', Ps)),
    el('p', { class: 'sub', style: 'margin:0', text: t('rNote') + (has(s.rf) ? ' ' + t('rfAvg') + P1(s.rf) + '.' : '') }),
    card('drawdown', t('cDd'), null, legend([t('lValue'), 'var(--acc)'], ...(b ? [[bn, 'var(--c2)']] : [])), c1),
    el('div', { class: 'two' }, card('vol', t('cRoll'), null, legend([t('lValue'), 'var(--acc)'], ...(b ? [[bn, 'var(--c2)']] : [])), c2),
      card('episodes', t('cEp'), t('cEpSub'), table([{ l: t('peak'), f: (r) => D(r.peak) }, { l: t('trough'), f: (r) => D(r.trough) }, { l: t('drop'), f: (r) => P1(r.dd), cls: () => 'bad' }, ...(b ? [{ l: bn, f: (r) => Ps(r.b) }] : []), { l: t('recovered'), f: (r) => (r.rec ? D(r.rec) : t('ongoing')) }], eps))),
    el('div', { class: 'ctl', style: 'border:0;padding:0' }, el('label', {}, el('span', { text: t('groupBy') }), gsel)),
    card('risque-env', rg === 'env' ? t('cRiskEnv') : t('cRiskTx'), rg === 'env' ? t('cRiskEnvSub') : t('cRiskTxSub'), table(cols, rg === 'env' ? envRows : clsRows)),
    corrCard);
  const rows = serie(); let a = 0, bb = 0;
  const base = rows[0];
  lines(c1, rows.map((r) => { const x = r.tw / base.tw, y = b && has(r.bi) ? r.bi : null; a = Math.max(a, x); if (has(y)) bb = Math.max(bb, y); return { d: r.d, a: x / a - 1, b: has(y) ? y / bb - 1 : null }; }), [...(b ? [{ k: 'b', n: bn, c: 'var(--c2)' }] : []), { k: 'a', n: t('lValue'), c: 'var(--acc)' }], { top0: true, fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('cDd') });
  const roll = (S.res.rolling[S.env] || []).filter((r) => r.d >= s.from);
  if (roll.length > 1) lines(c2, roll.map((r) => ({ d: r.d, a: r.v, b: r.b })), [...(b ? [{ k: 'b', n: bn, c: 'var(--c2)' }] : []), { k: 'a', n: t('lValue'), c: 'var(--acc)' }], { zero: true, fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('cRoll') });
  else c2.replaceChildren(el('p', { class: 'mut', text: t('short') }));
}

// ===== Actifs =====
function posi(p) {
  const r = S.res, envs = [...new Set(r.positions.map((x) => x.env))];
  const sel = el('select', { style: 'border:1px solid var(--line);border-radius:10px;padding:9px 11px;min-height:44px;background:var(--bg)', 'aria-label': t('envelope') }, el('option', { value: '', text: t('allEnv') }), ...envs.map((e) => el('option', { value: e, text: e })));
  sel.value = S.posEnv; sel.addEventListener('change', () => { S.posEnv = sel.value; rendu(); });
  const k = S.sort.k, rows = r.positions.filter((x) => Math.abs(x.value) >= 1 && (!S.posEnv || x.env === S.posEnv)).map((x) => ({ ...x, label: x.sec ? x.name : t('cash') }))
    .sort((a, b) => { const x = a[k], y = b[k]; if (!has(x)) return 1; if (!has(y)) return -1; return S.sort.d * (typeof x === 'string' ? x.localeCompare(y, loc()) : x - y); });
  const sortBy = (key) => { if (S.sort.k === key) S.sort.d *= -1; else S.sort = { k: key, d: key === 'label' ? 1 : -1 }; rendu(); };
  const name = (x) => el('span', {}, x.label, el('small', { text: [x.env, x.tick || x.isin, x.stale ? t('stale') : ''].filter(Boolean).join(' · ') }));
  p.replaceChildren(
    card('positions', t('pHeld'), t('pHeldSub'), el('div', { style: 'margin-bottom:8px' }, sel),
      table([{ k: 'label', l: t('asset'), f: name }, { k: 'value', l: t('value'), f: (x) => E0(x.value) }, { k: 'weight', l: t('weight'), f: (x) => P1(x.weight) }, { k: 'pv', l: t('pv'), f: (x) => (x.sec ? Es(x.pv) : '—'), cls: (x) => sg(x.pv) }, { k: 'pvPct', l: t('pvPct'), f: (x) => (x.sec ? Ps(x.pvPct) : '—'), cls: (x) => sg(x.pvPct) }, { k: 'perf1y', l: t('perf1y'), f: (x) => Ps(x.perf1y), cls: (x) => sg(x.perf1y) }, { k: 'pru', l: t('pru'), f: (x) => PX(x.pru) }, { k: 'price', l: t('price'), f: (x) => PX(x.price) }, { k: 'shares', l: t('shares'), f: (x) => (x.sec ? nf({ maximumFractionDigits: x.shares < 10 ? 4 : 2 }).format(x.shares) : '—') }], rows, { sort: sortBy })),
    card('soldes', t('pSold'), t('pSoldSub'), table([{ l: t('asset'), f: (x) => x.name }, { l: t('result'), f: (x) => Es(x.gain), cls: (x) => sg(x.gain) }], r.contrib.filter((x) => x.sold && Math.abs(x.gain) >= 0.5))));
}

// ===== Backtest =====
function initBt() {
  const r = S.res, held = r.positions.filter((x) => x.sec && S.data.secs.find((s) => s.id === x.sec).prices.length > 1);
  const agg = new Map(); held.forEach((x) => agg.set(x.sec, (agg.get(x.sec) || 0) + x.value));
  const top = [...agg].sort((a, b) => b[1] - a[1]).slice(0, 4), tot = top.reduce((a, x) => a + x[1], 0) || 1;
  S.bt = { rows: top.map(([id, v]) => ({ id, w: Math.round((v / tot) * 100), fee: 0, order: 0 })), bench: { fee: 0, order: 0 }, initial: 10000, monthly: 0, rebal: 'year', from: '' };
  if (!S.bt.rows.length && priced().length) S.bt.rows = [{ id: priced()[0].id, w: 100, fee: 0, order: 0 }];
}
function btest(p) {
  const B = S.bt, secs = [...priced()].sort((a, b) => a.name.localeCompare(b.name, loc()));
  const num = (v, on, a = {}) => { const i = el('input', { type: 'number', value: v, inputmode: 'decimal', step: a.step || 'any', min: 0, ...a }); i.addEventListener('change', () => { on(Math.max(0, +i.value || 0)); rendu(); }); return i; };
  const secSel = (v, on) => { const s = el('select', {}, ...secs.map((x) => el('option', { value: x.id, text: x.name }))); s.value = v; s.addEventListener('change', () => { on(s.value); rendu(); }); return s; };
  const rowsUI = B.rows.map((r, i) => el('div', { class: 'row' },
    el('label', {}, t('btSec'), secSel(r.id, (v) => { r.id = v; })), el('label', {}, t('btW'), num(r.w, (v) => { r.w = v; }, { step: 1 })), el('label', {}, t('btFee'), num(r.fee, (v) => { r.fee = v; }, { step: 0.05 })), el('label', {}, t('btOrder'), num(r.order, (v) => { r.order = v; }, { step: 0.05 })),
    el('button', { type: 'button', class: 'x', 'aria-label': t('btRemove'), text: '×', onclick: () => { B.rows.splice(i, 1); rendu(); } })));
  const add = el('button', { type: 'button', class: 'add', text: '+ ' + t('btAdd'), onclick: () => { const used = new Set(B.rows.map((x) => x.id)); const s = secs.find((x) => !used.has(x.id)) || secs[0]; if (s) B.rows.push({ id: s.id, w: 10, fee: 0, order: 0 }); rendu(); } });
  const benchRow = S.benchId ? el('div', { class: 'row' }, el('label', {}, t('btBench'), el('span', { style: 'min-height:44px;display:flex;align-items:center;color:var(--ink)', text: benchName() })), el('span'), el('label', {}, t('btFee'), num(B.bench.fee, (v) => { B.bench.fee = v; }, { step: 0.05 })), el('label', {}, t('btOrder'), num(B.bench.order, (v) => { B.bench.order = v; }, { step: 0.05 })), el('span')) : null;
  const yearsAvail = []; { const y0 = new Date(Math.min(...secs.map((s) => s.prices[0] ? s.prices.reduce((a, x) => Math.min(a, x[0]), Infinity) : Infinity)) * 864e5).getUTCFullYear(), y1 = new Date(S.res.dEnd * 864e5).getUTCFullYear(); for (let y = Math.max(y0 + 1, y1 - 30); y <= y1; y++) yearsAvail.push(y); }
  const from = el('select', {}, el('option', { value: '', text: t('btEarliest') }), ...yearsAvail.map((y) => el('option', { value: String(y), text: t('january') + y }))); from.value = B.from; from.addEventListener('change', () => { B.from = from.value; rendu(); });
  const reb = el('select', {}, el('option', { value: 'year', text: t('rebYear') }), el('option', { value: 'none', text: t('rebNone') })); reb.value = B.rebal; reb.addEventListener('change', () => { B.rebal = reb.value; rendu(); });
  const setup = el('section', { class: 'card bt', id: 'bt-setup' }, el('h2', { text: t('btSetup') }), el('p', { class: 'sub', text: t('btSub') }), el('div', { class: 'rows' }, ...rowsUI, el('div', {}, add), benchRow),
    el('div', { class: 'ctl', style: 'border:0;padding-bottom:0' }, el('label', {}, t('btInit'), num(B.initial, (v) => { B.initial = v; }, { step: 1000, style: 'width:140px' })), el('label', {}, t('btMonthly'), num(B.monthly, (v) => { B.monthly = v; }, { step: 100, style: 'width:140px' })), el('label', {}, t('btRebal'), reb), el('label', {}, t('btFrom'), from)));
  const rows = B.rows.filter((r) => r.w > 0);
  const res = rows.length ? Engine.backtest(S.data, rows, { id: S.benchId, fee: B.bench.fee, order: B.bench.order }, { initial: B.initial, monthly: B.monthly, rebal: B.rebal, from: B.from ? Math.floor(Date.UTC(+B.from, 0, 1) / 864e5) : null, rfMode: S.rf, rfFixed: S.rfFixed }) : null;
  if (!res || res.err) { p.replaceChildren(setup, res && res.err ? el('p', { class: 'bad', text: res.err === 'short' ? t('btErrShort') : t('btErrPrices', { n: res.name }) }) : null); return; }
  const a = res.a, b = res.b, bn = benchShort(), n = res.d1 - res.d0, yrs = n / 365.25;
  const c1 = el('div', { class: 'ch' }), c2 = el('div', { class: 'ch' });
  const ck = [...(b ? [{ k: 'b', n: bn, c: 'var(--c2)' }] : []), { k: 'a', n: t('lTest'), c: 'var(--acc)' }];
  p.replaceChildren(setup,
    el('p', { style: 'margin:0;font-size:17px' }, t('btPeriod', { a: D(res.d0), b: D(res.d1), n: yrs >= 2 ? t('years', { n: nf({ maximumFractionDigits: 1 }).format(yrs) }) : t('monthsN', { n: Math.round(n / 30.44) }) }) + (yrs < 5 ? t('btShortWarn') : '')),
    el('div', { class: 'kpis' }, kpi(t('bReturn'), Ps(has(a.perfAn) ? a.perfAn : a.perf), sg(a.perf), b ? (has(a.perfAn) ? t('bAn', { v: Ps(b.perfAn) }) : t('bCum', { v: Ps(b.perf) })) : ''),
      kpi(t('bGain'), Es(a.gain), sg(a.gain), b ? t('vs', { b: bn, v: Es(b.gain) }) : '', el('br'), t('bFees', { v: E0(a.fees) })),
      kpi(t('rVol'), P1(a.vol), '', b ? t('vs', { b: bn, v: P1(b.vol) }) : ''), kpi(t('rSharpe'), F2(a.sharpe), '', b ? t('vs', { b: bn, v: F2(b.sharpe) }) : ''),
      kpi(t('rDd'), P1(a.dd), '', b ? t('vs', { b: bn, v: P1(b.dd) }) : ''), kpi(t('bEnd'), E0(a.end), '', t('bPaid', { v: E0(a.verse) }))),
    card('bt-courbe', t('cIdx'), null, legend(...ck.slice().reverse().map((x) => [x.n, x.c])), c1),
    el('div', { class: 'two' }, card('bt-baisse', t('cDd'), null, c2),
      card('bt-annees', t('cYears'), null, table([{ l: t('year'), f: (r) => r.y }, { l: t('lTest'), f: (r) => Ps(r.a), cls: (r) => sg(r.a) }, ...(b ? [{ l: bn, f: (r) => Ps(r.b), cls: (r) => sg(r.b) }] : [])], res.years))),
    card('bt-poids', t('btWeights'), null, table([{ l: t('btSec'), f: (r) => S.data.secs.find((s) => s.id === r.id).name }, { l: t('aimed'), f: (r) => P1(r.target) }, { l: t('atEnd'), f: (r) => P1(r.end) }], res.weights)));
  lines(c1, res.curve, ck, { fmt: F2, tick: (v) => nf({ maximumFractionDigits: 0 }).format(v), aria: t('cIdx') });
  let ha = 0, hb = 0;
  lines(c2, res.curve.map((r) => { ha = Math.max(ha, r.a); if (has(r.b)) hb = Math.max(hb, r.b); return { d: r.d, a: r.a / ha - 1, b: has(r.b) ? r.b / hb - 1 : null }; }), ck, { top0: true, fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('cDd') });
}


// ===== Revenus et frais =====
function incf(p) {
  const I = S.res.income, now = new Date(S.res.dEnd * 864e5).getUTCFullYear(), cy = I.years.find((y) => y.y === now) || { fees: 0, taxes: 0, avgCap: null };
  const ttm = I.bySec.reduce((a, x) => a + x.ttm, 0), next = I.forecast.reduce((a, x) => a + x.v, 0);
  S.ter ||= {};
  const funds = []; { const m = new Map(); for (const x of S.res.positions) if (x.sec) { const o = m.get(x.sec) || m.set(x.sec, { sec: x.sec, name: x.name, vendor: x.vendor, ter: x.ter, value: 0 }).get(x.sec); o.value += x.value; } funds.push(...[...m.values()].sort((a, b) => b.value - a.value)); }
  const terOf = (f) => (has(S.ter[f.sec]) ? S.ter[f.sec] / 100 : f.ter);
  const known = funds.filter((f) => has(terOf(f))), cost = known.reduce((a, f) => a + f.value * terOf(f), 0), kv = known.reduce((a, f) => a + f.value, 0);
  S.envFee ||= {};
  const envs = S.res.envs.filter((e) => e.included && S.res.envValue[e.key] > 0.5 && !e.cash).map((e) => ({ ...e, value: S.res.envValue[e.key], rate: has(S.envFee[e.key]) ? S.envFee[e.key] / 100 : e.fee }));
  const ecost = envs.reduce((x, e) => x + (has(e.rate) ? e.value * e.rate : 0), 0);
  const feeIn = (e) => { const i = el('input', { type: 'number', step: 0.05, min: 0, inputmode: 'decimal', style: 'width:84px;text-align:right', value: has(e.rate) ? +(e.rate * 100).toFixed(3) : '', 'aria-label': t('envFee') + ' ' + e.name }); i.addEventListener('change', () => { const v = parseFloat(i.value); if (has(v)) S.envFee[e.key] = v; else delete S.envFee[e.key]; rendu(); }); return i; };
  const cal = el('div', { class: 'cal', role: 'img', 'aria-label': t('iCal') });
  const months = []; { const d = new Date(S.res.dEnd * 864e5); for (let i = 1; i <= 12; i++) { const x = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + i, 1)); months.push(x.toISOString().slice(0, 7)); } }
  const mx = Math.max(1, ...I.forecast.map((x) => x.v));
  cal.append(...months.map((m) => { const v = (I.forecast.find((x) => x.m === m) || {}).v || 0; return el('div', { title: m }, v ? el('span', { style: 'color:var(--ink)', text: E0(v) }) : null, el('i', { style: 'height:' + (v / mx) * 110 + 'px' }), T().months[+m.slice(5) - 1].replace('.', '')); }));
  const terIn = (f) => { const i = el('input', { type: 'number', step: 0.01, min: 0, inputmode: 'decimal', style: 'width:84px;text-align:right', value: has(S.ter[f.sec]) ? S.ter[f.sec] : has(f.ter) ? +(f.ter * 100).toFixed(3) : '', 'aria-label': 'TER ' + f.name }); i.addEventListener('change', () => { const v = parseFloat(i.value); if (has(v)) S.ter[f.sec] = v; else delete S.ter[f.sec]; rendu(); }); return i; };
  p.replaceChildren(
    el('div', { class: 'kpis' },
      kpi(t('iTtm'), E0(ttm), '', t('iTtmC', { y: P1(ttm / S.res.total) })),
      kpi(t('iNext'), E0(next), '', t('iNextC')),
      kpi(t('iFees', { y: now }), E0(cy.fees + cy.taxes), '', t('iFeesC', { p: cy.avgCap ? nf({ style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((cy.fees + cy.taxes) / cy.avgCap) : '—' })),
      kpi(t('iTer'), E0(cost + ecost), '', t('iTerC2', { f: E0(cost), p: kv ? nf({ style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(cost / kv) : '—', e: E0(ecost) }), funds.length - known.length ? el('br') : null, funds.length - known.length ? t('iTerMissing', { n: funds.length - known.length }) : null)),
    card('inc-annees', t('iYears'), t('iYearsSub'), table([{ l: t('year'), f: (r) => String(r.y) }, { l: t('divNet'), f: (r) => E0(r.div) }, { l: t('divGross'), f: (r) => E0(r.divGross) }, { l: t('interest'), f: (r) => E0(r.int) }, { l: t('fees'), f: (r) => E0(r.fees) }, { l: t('taxes'), f: (r) => E0(r.taxes) }, { l: t('costPct'), f: (r) => (r.avgCap ? nf({ style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format((r.fees + r.taxes) / r.avgCap) : '—') }], I.years)),
    el('div', { class: 'two' },
      card('inc-cal', t('iCal'), t('iCalSub'), next > 0 ? cal : el('p', { class: 'mut', text: t('iCalNone') })),
      card('inc-env', t('iEnv'), t('iEnvSub'), table([{ l: t('envelope'), f: (r) => r.name }, { l: t('fees'), f: (r) => E0(r.fees) }, { l: t('taxes'), f: (r) => E0(r.taxes) }, { l: t('divNet'), f: (r) => E0(r.div) }], I.byEnv.filter((r) => Math.abs(r.fees) + Math.abs(r.taxes) + Math.abs(r.div) >= 0.5)))),
    card('inc-envfee', t('iEnvFee'), t('iEnvFeeSub'), table([{ l: t('envelope'), f: (e) => e.name }, { l: t('value'), f: (e) => E0(e.value) }, { l: t('envFee'), f: (e) => feeIn(e) }, { l: t('yearCost'), f: (e) => (has(e.rate) ? E0(e.value * e.rate) : '—') }], envs)),
    card('inc-ter', t('iTerT'), t('iTerSub'), table([{ l: t('asset'), f: (f) => el('span', {}, f.name, f.vendor ? el('small', { text: f.vendor }) : null) }, { l: t('value'), f: (f) => E0(f.value) }, { l: t('ter'), f: (f) => terIn(f) }, { l: t('yearCost'), f: (f) => (has(terOf(f)) ? E0(f.value * terOf(f)) : '—') }], funds)),
    card('inc-sec', t('iSec'), t('iSecSub'), table([{ l: t('asset'), f: (x) => x.name + (x.held ? '' : ' *') }, { l: t('total'), f: (x) => E0(x.total) }, { l: t('ttm'), f: (x) => E0(x.ttm) }, { l: t('yld'), f: (x) => (x.value > 0 ? P1(x.ttm / x.value) : '—') }], I.bySec)));
}

// ===== Projection (Monte-Carlo) =====
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
function initPj() {
  const st = S.res.stats.__total, y1 = st['1y'] || st.all, months = Math.max(1, Math.min(12, y1.days / 30.44));
  const m = Math.max(0, Math.round(y1.flows / months / 50) * 50);
  let birth = ''; try { birth = localStorage.getItem('ppdash-birth') || ''; } catch (e) {}
  S.pj = { birth: birth ? +birth : '', cap: Math.round(S.res.total / 1000) * 1000, monthly: m, growth: 0, years: 25, mu: 6, sigma: Math.round((st.all.vol || 0.15) * 100), fees: 0.2, infl: 2, income: 30000, rate: 3.5, real: true };
}
function simule(o, N) {
  const months = o.years * 12, rr = (1 + o.mu / 100) / (1 + o.infl / 100) - 1 - o.fees / 100; // rendement réel net
  const sm = o.sigma / 100 / Math.sqrt(12), drift = Math.log(1 + rr) / 12 - (sm * sm) / 2;
  const target = o.rate > 0 ? o.income / (o.rate / 100) : Infinity;
  const R = rng(20261222), gauss = () => { let u = 0, v = 0; while (!u) u = R(); v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const vals = Array.from({ length: o.years + 1 }, () => new Float64Array(N)), first = new Float64Array(N).fill(Infinity);
  const paid = [o.cap];
  for (let k = 0; k < N; k++) {
    let v = o.cap; vals[0][k] = v; if (v >= target) first[k] = 0;
    for (let mo = 1; mo <= months; mo++) {
      const y = Math.ceil(mo / 12), c = o.monthly * (1 + o.growth / 100) ** (y - 1);
      v = v * Math.exp(drift + sm * gauss()) + c;
      if (first[k] === Infinity && v >= target) first[k] = mo / 12;
      if (mo % 12 === 0) vals[y][k] = v;
    }
  }
  for (let y = 1; y <= o.years; y++) paid.push(paid[y - 1] + 12 * o.monthly * (1 + o.growth / 100) ** (y - 1));
  const q = (a, p) => a[Math.min(a.length - 1, Math.floor(p * a.length))];
  const now = new Date(S.res.dEnd * 864e5).getUTCFullYear();
  const rows = vals.map((a, y) => { const s = Float64Array.from(a).sort(); return { y, year: now + y, p10: q(s, 0.1), p25: q(s, 0.25), p50: q(s, 0.5), p75: q(s, 0.75), p90: q(s, 0.9), paid: paid[y], prob: a.filter((v) => v >= target).length / N }; });
  const fs = Float64Array.from(first).sort();
  return { rows, target, y50: q(fs, 0.5), y90: q(fs, 0.9) };
}
function proj(p) {
  if (!S.pj) initPj();
  const o = S.pj, N = 2000, st = S.res.stats.__total.all;
  const num = (k, step, w) => { const i = el('input', { type: 'number', value: o[k], step, inputmode: 'decimal', min: k === 'growth' || k === 'mu' ? null : 0, placeholder: k === 'birth' ? '1990' : null }); i.addEventListener('change', () => { const v = parseFloat(i.value); if (k === 'birth') { o.birth = has(v) && v > 1900 && v < 2100 ? Math.round(v) : ''; try { localStorage.setItem('ppdash-birth', o.birth); } catch (e) {} rendu(); return; } if (has(v)) { o[k] = k === 'years' ? Math.max(1, Math.min(60, Math.round(v))) : v; rendu(); } }); return i; };
  const unit = el('select', {}, el('option', { value: 'real', text: t('pjReal') }), el('option', { value: 'nom', text: t('pjNominal') })); unit.value = o.real ? 'real' : 'nom'; unit.addEventListener('change', () => { o.real = unit.value === 'real'; rendu(); });
  const field = (lab, k, step) => el('label', {}, t(lab), num(k, step));
  const res = simule(o, N), inf = (y) => (o.real ? 1 : (1 + o.infl / 100) ** y);
  const R = res.rows.map((r) => ({ ...r, p10: r.p10 * inf(r.y), p25: r.p25 * inf(r.y), p50: r.p50 * inf(r.y), p75: r.p75 * inf(r.y), p90: r.p90 * inf(r.y), paid: r.paid * (o.real ? 1 : 1), tgt: res.target * inf(r.y) }));
  const last = R[R.length - 1], yr = (x) => (x === Infinity ? t('pjNever') : String(Math.round(new Date(S.res.dEnd * 864e5).getUTCFullYear() + x)));
  const fan = el('div', { class: 'ch', style: 'min-height:280px' });
  const steps = R.filter((r) => r.y > 0 && (r.y % 5 === 0 || r.y === o.years));
  p.replaceChildren(
    el('section', { class: 'card', id: 'pj-setup' }, el('h2', { text: t('pjSetup') }), el('p', { class: 'sub', text: t('pjSub', { n: nf({}).format(N) }) }),
      el('div', { class: 'pj' }, field('pjCap', 'cap', 1000), field('pjMonthly', 'monthly', 100), field('pjGrowth', 'growth', 0.5), field('pjYears', 'years', 1), field('pjMu', 'mu', 0.5), field('pjSigma', 'sigma', 1), field('pjFees', 'fees', 0.05), field('pjInfl', 'infl', 0.25), field('pjIncome', 'income', 1000), field('pjRate', 'rate', 0.25), field('pjBirth', 'birth', 1), el('label', {}, t('pjUnit'), unit)),
      el('p', { class: 'sub', style: 'margin:12px 0 0', text: t('pjHist', { r: Ps(st.twrAn ?? st.twr), v: P1(st.vol), d: D(st.from), br: S.benchId ? Ps(st.bTwrAn ?? st.bTwr) : '—' }) })),
    el('p', { style: 'margin:0;font-size:17px', text: t('pjTarget', { c: E0(res.target), i: E0(o.income), t: nf({ maximumFractionDigits: 2 }).format(o.rate) }) + (o.real ? '' : ' (' + t('pjReal').toLowerCase() + ')') }),
    el('div', { class: 'kpis' },
      kpi(t('pjMedian', { n: o.years }), E0(last.p50), '', t('pjRange', { a: E0(last.p10), b: E0(last.p90) })),
      kpi(t('pjProb', { n: o.years }), nf({ style: 'percent', maximumFractionDigits: 0 }).format(last.prob), last.prob >= 0.75 ? 'ok' : last.prob < 0.5 ? 'bad' : ''),
      kpi(t('pjYear'), yr(res.y50), '', t('pjYearC', { b: yr(res.y90) })),
      kpi(t('pjAge'), o.birth && res.y50 !== Infinity ? t('yrsOld', { n: Math.round(new Date(S.res.dEnd * 864e5).getUTCFullYear() + res.y50 - o.birth) }) : '—', '', o.birth ? t('pjAgeC', { a: res.y50 === Infinity ? t('pjNever') : t('yrsOld', { n: Math.round(new Date(S.res.dEnd * 864e5).getUTCFullYear() + res.y50 - o.birth) }), b: res.y90 === Infinity ? t('pjNever') : t('yrsOld', { n: Math.round(new Date(S.res.dEnd * 864e5).getUTCFullYear() + res.y90 - o.birth) }) }) : t('pjAgeNone')),
      kpi(t('pjPaid'), E0(last.paid), '', t('pjPaidC'))),
    card('pj-fan', t('pjFan'), t('pjFanSub'), legend([t('lMed'), 'var(--acc)'], [t('lPaid'), 'var(--soft)'], [t('lTarget'), 'var(--c2)']), fan),
    card('pj-etapes', t('pjTable'), null, table([{ l: t('pjIn'), f: (r) => t('pjYrs', { n: r.y }) + ' (' + r.year + ')' }, ...(o.birth ? [{ l: t('age'), f: (r) => t('yrsOld', { n: r.year - o.birth }) }] : []), { l: t('pjPaid'), f: (r) => E0(r.paid) }, { l: t('p10'), f: (r) => E0(r.p10) }, { l: t('p50'), f: (r) => E0(r.p50) }, { l: t('p90'), f: (r) => E0(r.p90) }, { l: t('pjChance'), f: (r) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(r.prob) }], steps)),
    el('p', { class: 'sub', style: 'margin:0', text: t('pjNote') }));
  drawFan(fan, R);
}
function drawFan(box, R) {
  box.replaceChildren(); if (!window.d3) return;
  const d3 = window.d3, W = box.clientWidth || 320, H = 280, big = R[R.length - 1].p90;
  const hi = Math.max(big, R[0].tgt === Infinity ? 0 : Math.min(R[R.length - 1].tgt * 1.1, big * 1.5));
  const y = d3.scaleLinear([0, hi], [H - 26, 10]).nice(5), tk = y.ticks(5);
  const fmt = (v) => (v >= 1e6 ? nf({ maximumFractionDigits: 1 }).format(v / 1e6) + ' M' : nf({ maximumFractionDigits: 0 }).format(v / 1e3) + ' k');
  const svg = d3.select(box).append('svg').attr('height', H).attr('viewBox', `0 0 ${W} ${H}`).attr('role', 'img').attr('aria-label', t('pjFan'));
  const probe = svg.append('text'); let L = 24; tk.forEach((v) => { probe.text(fmt(v)); L = Math.max(L, probe.node().getComputedTextLength()); }); probe.remove(); L += 8;
  const x = d3.scaleLinear([R[0].year, R[R.length - 1].year], [L, W - 10]);
  tk.forEach((v) => { svg.append('line').attr('x1', L).attr('x2', W - 4).attr('y1', y(v)).attr('y2', y(v)).attr('class', v === 0 ? 'g0' : 'g'); svg.append('text').attr('x', L - 8).attr('y', y(v)).attr('dy', '.32em').attr('text-anchor', 'end').text(fmt(v)); });
  x.ticks(Math.max(2, Math.floor((W - L) / 70))).filter(Number.isInteger).forEach((v) => svg.append('text').attr('x', x(v)).attr('y', H - 6).attr('text-anchor', 'middle').text(v));
  const area = (a, b) => d3.area().x((r) => x(r.year)).y0((r) => y(r[a])).y1((r) => y(Math.min(r[b], hi)));
  svg.append('path').attr('d', area('p10', 'p90')(R)).style('fill', 'color-mix(in srgb, var(--acc) 14%, transparent)');
  svg.append('path').attr('d', area('p25', 'p75')(R)).style('fill', 'color-mix(in srgb, var(--acc) 30%, transparent)');
  const line = (k) => d3.line().x((r) => x(r.year)).y((r) => y(Math.min(r[k], hi)));
  svg.append('path').attr('d', line('paid')(R)).attr('fill', 'none').style('stroke', 'var(--soft)').attr('stroke-width', 2).attr('stroke-dasharray', '5 4');
  if (R[0].tgt !== Infinity) svg.append('path').attr('d', line('tgt')(R)).attr('fill', 'none').style('stroke', 'var(--c2)').attr('stroke-width', 2);
  svg.append('path').attr('d', line('p50')(R)).attr('fill', 'none').style('stroke', 'var(--acc)').attr('stroke-width', 2.5);
  const g = svg.append('g').style('display', 'none'); g.append('line').attr('y1', 10).attr('y2', H - 26).style('stroke', 'var(--soft)');
  const tip = el('div', { class: 'tip', style: 'display:none' }); box.append(tip);
  svg.style('touch-action', 'pan-y').on('pointermove pointerdown', (ev) => {
    const yr = Math.round(x.invert(d3.pointer(ev, svg.node())[0])), r = R.find((q) => q.year === yr) || R[R.length - 1], px = x(r.year);
    g.style('display', null).attr('transform', `translate(${px},0)`);
    tip.replaceChildren(el('div', { text: String(r.year) }), el('div', { text: t('p90') + ' : ' + E0(r.p90) }), el('div', { text: t('p50') + ' : ' + E0(r.p50) }), el('div', { text: t('p10') + ' : ' + E0(r.p10) }), el('div', { text: t('lPaid') + ' : ' + E0(r.paid) }));
    tip.style.display = 'block'; const tw = tip.offsetWidth; tip.style.left = Math.max(0, Math.min(W - tw, px > W / 2 ? px - tw - 10 : px + 10)) + 'px'; tip.style.top = '8px';
  }).on('pointerleave', () => { g.style('display', 'none'); tip.style.display = 'none'; });
}

// ===== Langue et redimensionnement =====

// ===== Attributs lus =====
function attributs() {
  const T0 = T(), R = S.res, d = S.data, rp = R && R.attrReport;
  const st = (k) => {
    if (!R) return el('span', { class: 'mut', text: '—' });
    const ok = (txt, extra) => el('span', {}, el('span', { class: 'ok', text: '✓ ' + txt }), extra ? el('small', { text: extra }) : null), no = (extra) => el('span', {}, el('span', { class: 'bad', text: '✗ ' + t('attrNone') }), extra ? el('small', { text: extra }) : null);
    if (k === 'tick') { const n = d.secs.filter((s) => s.tick || s.isin).length; return n ? ok(t('attrOk', { n, of: d.secs.length })) : no(); }
    if (k === 'taxo') { const n = d.taxos.filter((x) => { const c = Engine.composition(d, R, x.id); return c && c.targetsValid && c.rows.some((y) => y.target > 0 && y.target < 1); }).length; return n ? ok(t('attrOkTx', { n })) : no(); }
    if (k === 'groups') return R.groups.length ? ok(t('attrOkGr', { n: R.groups.length })) : no();
    const x = rp[k]; const via = x.names.length ? t('attrVia', { a: x.names.join(', ') }) : '';
    if (x.n) return ok(t('attrOk', { n: x.n, of: x.of }), via);
    return no(k === 'fee' && x.wrong.length ? t('attrWrong', { a: x.wrong.join(', ') }) : '');
  };
  const rows = ['tick', 'ter', 'vendor', 'fee', 'taxo', 'groups'].map((k) => [k, ...T0.attrRows[k]]);
  const c = T0.attrCols;
  const tgt = $$('.attrTable'); for (const box of tgt) box.replaceChildren(...rows.map((r) => el('div', { class: 'attr' }, el('div', { class: 'h' }, el('b', { text: r[1] }), st(r[0])), el('div', { text: r[2] }), el('div', { class: 'sm mut', text: c[2] + (S.lang === 'fr' ? ' : ' : ': ') + r[3] + ' · ' + c[3] + (S.lang === 'fr' ? ' : ' : ': ') + r[4] }))));
  if (!R) for (const box of tgt) box.append(el('p', { class: 'sm mut', text: t('attrAfter') }));
}

// ===== Contrôle d'intégrité =====
function controles() {
  if (S.chkFor !== S.res) { S.chk = Engine.check(S.data, S.res, { benchId: S.benchId }); S.chkFor = S.res; }
  return S.chk;
}
function integ(p) {
  const C = controles(), T0 = T(), cnt = (l) => C.filter((c) => c.level === l).reduce((a, c) => a + c.items.length, 0);
  const fmtV = (id, v) => {
    if (!has(v) || typeof v !== 'number') return v || '';
    if (['negCash', 'divNotHeld', 'divMissing', 'noInterest'].includes(id)) return Math.abs(v) < 100 ? nf({ style: 'currency', currency: cur(), minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) : E0(v);
    if (id === 'negShares') return nf({ maximumFractionDigits: 4 }).format(v);
    if (id === 'dupTx') return '×' + v;
    if (id === 'priceOff' || id === 'spikes') return Ps(v);
    if (id === 'jumps') return '×' + nf({ maximumFractionDigits: 2 }).format(v);
    if (id === 'stale' || id === 'gaps') return t('days', { n: v });
    if (id === 'taxoPartial' || id === 'taxoOver') return P1(v);
    return String(v);
  };
  const item = (id, it) => el('li', {}, el('b', { text: it.a }), it.b ? ' · ' + (T0.ty[it.b] || it.b) : '', has(it.d) ? ' · ' + D(it.d) : '', has(it.v) ? el('span', { class: 'mut', text: ' · ' + fmtV(id, it.v) }) : '');
  const failing = C.filter((c) => c.items.length).sort((a, b) => ['err', 'warn', 'info'].indexOf(a.level) - ['err', 'warn', 'info'].indexOf(b.level));
  const passed = [...new Set(C.filter((c) => !c.items.length && !failing.some((f) => f.id === c.id)).map((c) => c.id))];
  const cards = failing.map((c) => { const [ti, ex] = T0.chk[c.id] || [c.id, '']; const shown = c.items.slice(0, 12);
    return el('section', { class: 'card chk ' + c.level }, el('div', { class: 'chkh' }, el('span', { class: 'lvl', text: T0.lvl[c.level] }), el('h2', { text: ti + ' (' + c.items.length + ')' })), el('p', { class: 'sub', text: ex }),
      el('ul', { class: 'chkl' }, ...shown.map((it) => item(c.id, it)), c.items.length > shown.length ? el('li', { class: 'mut', text: t('chkMore', { n: c.items.length - shown.length }) }) : null)); });
  p.replaceChildren(
    el('p', { class: 'sub', style: 'margin:0', text: t('chkIntro') }),
    el('div', { class: 'kpis' }, kpi(t('chkErr'), String(cnt('err')), cnt('err') ? 'bad' : '', t('chkErrC')), kpi(t('chkWarn'), String(cnt('warn')), '', t('chkWarnC')), kpi(t('chkInfo'), String(cnt('info')), '', t('chkInfoC'))),
    ...(failing.length ? cards : [el('p', { class: 'ok', text: t('chkAllOk') })]),
    passed.length ? el('details', { class: 'card' }, el('summary', { style: 'cursor:pointer;font-weight:500;min-height:32px', text: t('chkPassed', { n: passed.length }) }), el('ul', { class: 'chkl' }, ...passed.map((id) => el('li', { text: '✓ ' + (T0.chk[id] || [id])[0] })))) : null,
    card('chk-attr', t('attrTitle'), t('attrSub'), el('div', { class: 'attrTable' }), el('p', { class: 'sm mut', text: t('attrPlain') })));
  attributs();
}
function langue(l) {
  S.lang = l; try { localStorage.setItem('ppdash-lang', l); } catch (e) {}
  $$('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  $$('[data-t]').forEach((e) => { e.textContent = t(e.dataset.t); });
  document.title = t('brand'); document.documentElement.lang = l;
  attributs();
  rendu();
}
$$('[data-lang]').forEach((b) => b.addEventListener('click', () => langue(b.dataset.lang)));
const theme = (m) => { document.documentElement.dataset.theme = m; const b = $('#theme'); if (b) { b.textContent = m === 'dark' ? '☀' : '☾'; b.setAttribute('aria-label', m === 'dark' ? 'Light' : 'Dark'); } try { localStorage.setItem('ppdash-theme', m); } catch (e) {} if (S.res) rendu(); };
{ let m = 'dark'; try { m = localStorage.getItem('ppdash-theme') || 'dark'; } catch (e) {} theme(m); }
$('#theme')?.addEventListener('click', () => theme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
let lastW = 0, timer = null;
const ro = new ResizeObserver((es) => { const w = Math.round(es[0].contentRect.width); if (w === lastW) return; lastW = w; clearTimeout(timer); timer = setTimeout(rendu, 120); });
ro.observe(document.body);
addEventListener('claude:export', (e) => { if (S.res) e.detail.setRows('#positions table', S.res.positions.map((x) => ({ [t('asset')]: x.sec ? x.name : t('cash'), [t('envelope')]: x.env, [t('value')]: E0(x.value), [t('weight')]: P1(x.weight) }))); });
window.__charge = charge;
langue(S.lang);
}
