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
    brand: "Ballast — pour fichiers Portfolio Performance",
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
    brand: "Ballast — for Portfolio Performance files",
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
    brand: "Ballast — für Portfolio-Performance-Dateien",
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
const TX9 = {
  fr: {
    mainTabs: ["Synthèse", "Allocation", "Frais", "Simulations", "Contrôle"],
    subTabs: { "0": ["Performance", "Risque"], "1": ["Cible", "Positions"], "2": ["Coûts", "Enveloppes"], "3": ["Backtest", "Projection"] },
    band: "Tolérance", band525: "Règle 5/25", bandA: "± {n} points", bandR: "± 20 % de la cible",
    stIn: "Dans la bande", stOver: "Trop haut", stUnder: "Trop bas", state: "État",
    outBand: "Hors bande : {n}.", allIn: "Toutes les poches sont dans leur bande.",
    nextTitle: "Prochain versement",
    nextSub: "Vers les poches en retard, dans l'enveloppe la moins taxée à la sortie puis la moins chère, en gardant la répartition entre les titres de la poche.",
    nextSubNoTx: "Choisis une taxonomie pour savoir dans quelle enveloppe et sur quel titre placer l'argent.",
    amountCol: "Montant", whyCol: "Pourquoi", why: "impôt à la sortie {r}, frais {f}/an",
    fullNote: "{e} est au plafond ({v} déjà versés) : rien n'y est placé.",
    noRoom: "Aucune enveloppe ouverte aux versements", noHolder: "Aucun titre de cette poche détenu", nothingToBuy: "Aucune poche en retard.",
    pmMonthly: "Versement mensuel",
    planTitle: "Plan de versements",
    planSub: "Chaque mois, le versement va aux poches en retard, sans rien vendre. À marchés constants : c'est un ordre de grandeur.",
    planBand: "Dans la bande", planReach: "Cible atteinte", afterN: "dans {n}", planPaid: "À verser d'ici là", planPaidC: "jusqu'à la cible",
    never50: "Pas avant 50 ans", already: "Déjà", inMonths: "{d} ({n})",
    rebTitle: "Revenir à la cible d'un coup", rebSub: "Il faudrait déplacer {v} ({p} du portefeuille). Impôt estimé : {i}.", rebNone2: "Rien à déplacer.",
    toSell: "À vendre", howCol: "Comment", taxEst: "Impôt estimé",
    arbFree: "Arbitrage dans l'enveloppe, sans impôt", arbTaxed: "Vente et rachat dans l'enveloppe, plus-value imposée",
    sellOut: "Vente et retrait : la poche en retard n'est pas dans cette enveloppe.", peaClose: "Un retrait avant 5 ans clôture le PEA.",
    costHyp: "Hypothèses", costHypSub: "Les mêmes réglages servent au plan de versements et à la projection.", pjMuGross: "Rendement brut (%/an)",
    costYear: "Frais par an", costYearC: "{p} de la valeur des titres",
    costHor: "Coût sur {n} ans", costHorC: "manque à gagner compris, soit {p} du capital final",
    costSave: "Économie possible sur {n} ans", costSaveC: "avec les alternatives ci-dessous", costPaidC: "frais d'ordres et impôts payés cette année",
    costLines: "Coût par ligne", costLinesSub: "TER du titre et frais de l'enveloppe. Le coût sur l'horizon compte les versements, répartis comme aujourd'hui.",
    envFeeS: "Frais env.", totalYr: "Total/an", horCost: "Sur {n} ans",
    altTitle: "Titres moins chers", altSub: "Titre de ton fichier rangé dans les mêmes classifications, avec un TER plus bas. Tu peux aussi saisir le TER d'un autre fonds.",
    altFound: "Alternative", altTer: "TER alternatif", eligYes: "déjà acheté dans ce type d'enveloppe", eligCheck: "éligibilité à vérifier", gainHor: "Gain sur {n} ans",
    altEnvTitle: "Enveloppes moins chères", altEnvSub: "Saisis les frais annuels d'un autre contrat pour voir ce qu'un transfert rapporterait.", altEnvFee: "Frais alternatifs",
    country: "Fiscalité", otherCountry: "Autre pays", abatt: "Abattement assurance-vie (€/an)", envType: "Type",
    envT: { pea: "PEA", peapme: "PEA-PME", av: "Assurance-vie", cto: "Compte-titres", crypto: "Crypto", retraite: "Retraite", livret: "Livret", autre: "Autre" },
    rateCol: "Impôt sortie (%)", envVal: "Valeur", envGain: "Plus-values latentes", envTaxNow: "Impôt si tout sortait", envTaxNowC: "aujourd'hui, selon l'ancienneté",
    envNet: "Valeur nette d'impôt", envLtC: "taux moyen à long terme : {r}",
    envTitle: "Enveloppes", envSub: "Type deviné d'après le nom : corrige-le si besoin. Taux vide = barème du pays. Ces réglages restent dans ce navigateur.",
    opened: "Depuis", paidNet: "Versé net", taxNow: "Impôt aujourd'hui", roomCol: "Plafond restant",
    envRules: {
      FR: "Barèmes 2026 : PEA 18,6 % après 5 ans, 31,4 % avant ; assurance-vie 24,7 % après 8 ans au-delà de l'abattement, 30 % avant ; compte-titres et crypto 31,4 % ; retraite : estimation à ajuster. Plafond PEA : 150 000 € de versements, 225 000 € avec le PEA-PME. Le versé net est compté depuis le début du fichier.",
      DE: "Abgeltungsteuer 26,375 % sans impôt d'Église ni exonération partielle des fonds ; assurance après 12 ans environ 13,2 % ; crypto exonérée après 1 an. Taux à ajuster à ta situation.",
      XX: "Saisis le taux d'impôt de chaque enveloppe : 25 % par défaut.",
    },
    btCur: "Actuelle", btTgt: "Cible", btRef: "{b}", btRefNone: "Référence", btCus: "Personnalisée",
    rebFlows: "Par les versements, sans vendre", rebMonth: "Chaque mois, en vendant", rebYear: "Une fois par an, en vendant",
    btSub2: "Mêmes versements, mêmes dates, cours réels. Actuelle et cible portent sur les titres de l'allocation, avec leurs frais (TER et enveloppe). Impôts ignorés.",
    btMiss: "Pas de titre avec des cours pour : {n}. La cible est testée sans.", btPick: "Coche au moins un portefeuille.",
    btCompare: "Comparaison", btCompareSub: "Sur la période commune à tous les portefeuilles cochés.", bPaidS: "Versé", btWeightsOf: "Composition testée : {n}", btSecs: "Titres testés ({n} écartés)", btSecsSub: "Un titre récent raccourcit toute la période testée. Décoché, son poids va aux autres titres de sa poche.", btSince: "Cours depuis", btProxy: "à la place de {n} : même exposition, historique plus long",
    pjSrc: "Hypothèses", pjSrcAlloc: "D'après l'allocation cible", pjSrcManual: "Saisies à la main",
    pjHypTitle: "Hypothèses par poche",
    pjHypSub: "Historique : le titre de la poche coté depuis le plus longtemps dans ton fichier. Le rendement proposé mélange cet historique et ton rendement de long terme, d'autant plus que l'historique est court : quelques bonnes années ne font pas une tendance. Tu peux tout remplacer.", pjMuLT: "Rendement de long terme (%)", perYr: "/an",
    pjHistCol: "Historique", pjShortHist: "court, à corriger", pjRetCol: "Rendement (%/an)", pjVolCol: "Volatilité (%)",
    pjHypRes: "Portefeuille cible : rendement moyen {m}, volatilité {s}, frais actuels {f}/an.",
    pjTax: "Net d'impôts à la sortie (taux moyen de tes enveloppes : {r})", pjTargetNet: "Capital compté net d'impôts.",
    pjMedianNet: "Capital médian net dans {n} ans", pjFanSubNet: "Net d'impôts. Zone foncée : 1 cas sur 2. Zone claire : 8 cas sur 10. Ligne : médiane.",
    pjNoteTax: "L'impôt est compté comme si tout était retiré d'un coup : c'est un peu prudent.",
  },
  en: {
    mainTabs: ["Summary", "Allocation", "Fees", "Simulations", "Checks"],
    subTabs: { "0": ["Performance", "Risk"], "1": ["Target", "Holdings"], "2": ["Costs", "Accounts"], "3": ["Backtest", "Projection"] },
    band: "Tolerance", band525: "5/25 rule", bandA: "± {n} points", bandR: "± 20% of target",
    stIn: "Within band", stOver: "Too high", stUnder: "Too low", state: "Status",
    outBand: "Outside the band: {n}.", allIn: "Every bucket is within its band.",
    nextTitle: "Next contribution",
    nextSub: "To the underweight buckets, in the account with the lowest exit tax and then the lowest fees, keeping the split between the bucket's securities.",
    nextSubNoTx: "Pick a taxonomy to see which account and which security the money should go to.",
    amountCol: "Amount", whyCol: "Why", why: "exit tax {r}, fees {f}/yr",
    fullNote: "{e} is at its cap ({v} already paid in): nothing goes there.",
    noRoom: "No account open to contributions", noHolder: "No security of this bucket held", nothingToBuy: "No bucket is underweight.",
    pmMonthly: "Monthly contribution",
    planTitle: "Contribution plan",
    planSub: "Each month the contribution goes to the underweight buckets, with no selling. Markets held flat: an order of magnitude.",
    planBand: "Within band", planReach: "Target reached", afterN: "in {n}", planPaid: "To pay in until then", planPaidC: "until the target",
    never50: "Not within 50 years", already: "Already", inMonths: "{d} ({n})",
    rebTitle: "Back to target in one go", rebSub: "You would need to move {v} ({p} of the portfolio). Estimated tax: {i}.", rebNone2: "Nothing to move.",
    toSell: "To sell", howCol: "How", taxEst: "Estimated tax",
    arbFree: "Switch inside the account, tax-free", arbTaxed: "Sell and buy inside the account, gain taxed",
    sellOut: "Sell and withdraw: the underweight bucket isn't in this account.", peaClose: "A withdrawal before 5 years closes a PEA.",
    costHyp: "Assumptions", costHypSub: "The same settings drive the contribution plan and the projection.", pjMuGross: "Gross return (%/yr)",
    costYear: "Fees per year", costYearC: "{p} of the securities' value",
    costHor: "Cost over {n} years", costHorC: "including lost growth, {p} of final wealth",
    costSave: "Possible saving over {n} years", costSaveC: "with the alternatives below", costPaidC: "trading fees and taxes paid this year",
    costLines: "Cost per holding", costLinesSub: "The security's TER plus the account's fee. The cost over the horizon counts contributions, split as today.",
    envFeeS: "Account fee", totalYr: "Total/yr", horCost: "Over {n} years",
    altTitle: "Cheaper securities", altSub: "A security from your file in the same classifications, with a lower TER. You can also type another fund's TER.",
    altFound: "Alternative", altTer: "Alternative TER", eligYes: "already bought in this account type", eligCheck: "eligibility to check", gainHor: "Gain over {n} years",
    altEnvTitle: "Cheaper accounts", altEnvSub: "Type another contract's annual fee to see what a transfer would bring.", altEnvFee: "Alternative fee",
    country: "Tax rules", otherCountry: "Other country", abatt: "Life insurance allowance (€/yr)", envType: "Type",
    envT: { pea: "PEA", peapme: "PEA-PME", av: "Life insurance", cto: "Brokerage", crypto: "Crypto", retraite: "Pension", livret: "Savings", autre: "Other" },
    rateCol: "Exit tax (%)", envVal: "Value", envGain: "Unrealised gains", envTaxNow: "Tax if all withdrawn", envTaxNowC: "today, given each account's age",
    envNet: "Value after tax", envLtC: "average long-term rate: {r}",
    envTitle: "Accounts", envSub: "Type guessed from the name: fix it if needed. Empty rate = country rules. These settings stay in this browser.",
    opened: "Since", paidNet: "Net paid in", taxNow: "Tax today", roomCol: "Cap left",
    envRules: {
      FR: "France 2026: PEA 18.6% after 5 years, 31.4% before; life insurance 24.7% after 8 years above the allowance, 30% before; brokerage and crypto 31.4%; pension: an estimate to adjust. PEA cap: €150,000 paid in, €225,000 with the PEA-PME. Net paid in counts from the start of the file.",
      DE: "Germany: flat tax 26.375% without church tax or partial fund exemption; insurance after 12 years about 13.2%; crypto tax-free after 1 year. Adjust the rates to your situation.",
      XX: "Type each account's exit tax rate: 25% by default.",
    },
    btCur: "Current", btTgt: "Target", btRef: "{b}", btRefNone: "Benchmark", btCus: "Custom",
    rebFlows: "Through contributions, no selling", rebMonth: "Every month, selling", rebYear: "Once a year, selling",
    btSub2: "Same contributions, same dates, real prices. Current and target use the allocation's securities, with their fees (TER and account). Taxes ignored.",
    btMiss: "No security with prices for: {n}. The target is tested without it.", btPick: "Tick at least one portfolio.",
    btCompare: "Comparison", btCompareSub: "Over the period shared by all ticked portfolios.", bPaidS: "Paid in", btWeightsOf: "Tested mix: {n}", btSecs: "Tested securities ({n} left out)", btSecsSub: "A recent security shortens the whole tested period. Unticked, its weight goes to the other securities of its bucket.", btSince: "Prices since", btProxy: "standing in for {n}: same exposure, longer history",
    pjSrc: "Assumptions", pjSrcAlloc: "From the target allocation", pjSrcManual: "Typed by hand",
    pjHypTitle: "Assumptions per bucket",
    pjHypSub: "History: the bucket's security quoted the longest in your file. The suggested return blends that history with your long-term return, more so when the history is short: a few good years are not a trend. You can replace everything.", pjMuLT: "Long-term return (%)", perYr: "/yr",
    pjHistCol: "History", pjShortHist: "short, adjust", pjRetCol: "Return (%/yr)", pjVolCol: "Volatility (%)",
    pjHypRes: "Target portfolio: average return {m}, volatility {s}, current fees {f}/yr.",
    pjTax: "After exit tax (your accounts' average rate: {r})", pjTargetNet: "Wealth counted after tax.",
    pjMedianNet: "Median wealth after tax in {n} years", pjFanSubNet: "After tax. Dark band: 1 case in 2. Light band: 8 cases in 10. Line: median.",
    pjNoteTax: "Tax is counted as if everything were withdrawn at once: slightly cautious.",
  },
  de: {
    mainTabs: ["Übersicht", "Aufteilung", "Kosten", "Simulationen", "Prüfung"],
    subTabs: { "0": ["Performance", "Risiko"], "1": ["Ziel", "Bestand"], "2": ["Kosten", "Konten"], "3": ["Backtest", "Projektion"] },
    band: "Toleranz", band525: "5/25-Regel", bandA: "± {n} Punkte", bandR: "± 20 % des Ziels",
    stIn: "Im Band", stOver: "Zu hoch", stUnder: "Zu niedrig", state: "Status",
    outBand: "Außerhalb des Bands: {n}.", allIn: "Alle Klassen liegen in ihrem Band.",
    nextTitle: "Nächste Einzahlung",
    nextSub: "In die untergewichteten Klassen, im Konto mit der niedrigsten Steuer beim Verkauf und dann den niedrigsten Kosten, mit der bisherigen Aufteilung der Wertpapiere der Klasse.",
    nextSubNoTx: "Wähle eine Klassifizierung, um zu sehen, in welches Konto und welches Wertpapier das Geld gehen soll.",
    amountCol: "Betrag", whyCol: "Warum", why: "Steuer beim Verkauf {r}, Kosten {f}/Jahr",
    fullNote: "{e} hat die Obergrenze erreicht ({v} eingezahlt): Dort wird nichts angelegt.",
    noRoom: "Kein Konto offen für Einzahlungen", noHolder: "Kein Wertpapier dieser Klasse im Bestand", nothingToBuy: "Keine Klasse ist untergewichtet.",
    pmMonthly: "Monatliche Sparrate",
    planTitle: "Sparplan",
    planSub: "Jeden Monat geht die Sparrate in die untergewichteten Klassen, ohne Verkauf. Bei gleichbleibenden Kursen: eine Größenordnung.",
    planBand: "Im Band", planReach: "Ziel erreicht", afterN: "in {n}", planPaid: "Bis dahin einzuzahlen", planPaidC: "bis zum Ziel",
    never50: "Nicht in 50 Jahren", already: "Bereits", inMonths: "{d} ({n})",
    rebTitle: "Auf einen Schlag zurück zum Ziel", rebSub: "Du müsstest {v} umschichten ({p} des Portfolios). Geschätzte Steuer: {i}.", rebNone2: "Nichts umzuschichten.",
    toSell: "Zu verkaufen", howCol: "Wie", taxEst: "Geschätzte Steuer",
    arbFree: "Umschichtung im Konto, steuerfrei", arbTaxed: "Verkauf und Kauf im Konto, Gewinn versteuert",
    sellOut: "Verkauf und Entnahme: Die untergewichtete Klasse liegt nicht in diesem Konto.", peaClose: "Eine Entnahme vor 5 Jahren schließt einen PEA.",
    costHyp: "Annahmen", costHypSub: "Dieselben Werte gelten für den Sparplan und die Projektion.", pjMuGross: "Bruttorendite (%/Jahr)",
    costYear: "Kosten pro Jahr", costYearC: "{p} des Wertpapierwerts",
    costHor: "Kosten über {n} Jahre", costHorC: "mit entgangenem Zinseszins, {p} des Endvermögens",
    costSave: "Mögliche Ersparnis über {n} Jahre", costSaveC: "mit den Alternativen unten", costPaidC: "Ordergebühren und Steuern in diesem Jahr",
    costLines: "Kosten je Position", costLinesSub: "TER des Wertpapiers und Kontogebühr. Die Kosten über den Zeitraum berücksichtigen die Sparraten, verteilt wie heute.",
    envFeeS: "Kontogeb.", totalYr: "Gesamt/Jahr", horCost: "Über {n} Jahre",
    altTitle: "Günstigere Wertpapiere", altSub: "Ein Wertpapier aus deiner Datei in denselben Klassifizierungen, mit niedrigerer TER. Du kannst auch die TER eines anderen Fonds eingeben.",
    altFound: "Alternative", altTer: "Alternative TER", eligYes: "in dieser Kontoart schon gekauft", eligCheck: "Eignung prüfen", gainHor: "Gewinn über {n} Jahre",
    altEnvTitle: "Günstigere Konten", altEnvSub: "Gib die Jahresgebühr eines anderen Vertrags ein, um zu sehen, was ein Wechsel bringt.", altEnvFee: "Alternative Gebühr",
    country: "Steuerregeln", otherCountry: "Anderes Land", abatt: "Freibetrag Lebensversicherung (€/Jahr)", envType: "Art",
    envT: { pea: "PEA", peapme: "PEA-PME", av: "Versicherung", cto: "Depot", crypto: "Krypto", retraite: "Altersvorsorge", livret: "Tagesgeld", autre: "Sonstiges" },
    rateCol: "Steuer (%)", envVal: "Wert", envGain: "Nicht realisierte Gewinne", envTaxNow: "Steuer bei Auflösung", envTaxNowC: "heute, je nach Alter des Kontos",
    envNet: "Wert nach Steuern", envLtC: "mittlerer langfristiger Satz: {r}",
    envTitle: "Konten", envSub: "Art aus dem Namen geraten: Korrigiere sie bei Bedarf. Leerer Satz = Regeln des Landes. Diese Einstellungen bleiben in diesem Browser.",
    opened: "Seit", paidNet: "Netto eingezahlt", taxNow: "Steuer heute", roomCol: "Rest bis Obergrenze",
    envRules: {
      FR: "Frankreich 2026: PEA 18,6 % nach 5 Jahren, 31,4 % davor; Lebensversicherung 24,7 % nach 8 Jahren über dem Freibetrag, 30 % davor; Depot und Krypto 31,4 %; Altersvorsorge: Schätzung. PEA-Obergrenze: 150.000 € Einzahlungen, 225.000 € mit PEA-PME. Netto eingezahlt ab Beginn der Datei.",
      DE: "Abgeltungsteuer 26,375 % ohne Kirchensteuer und ohne Teilfreistellung; Versicherung nach 12 Jahren etwa 13,2 %; Krypto nach 1 Jahr steuerfrei. Passe die Sätze an deine Lage an.",
      XX: "Gib für jedes Konto den Steuersatz ein: standardmäßig 25 %.",
    },
    btCur: "Aktuell", btTgt: "Ziel", btRef: "{b}", btRefNone: "Benchmark", btCus: "Eigenes",
    rebFlows: "Über die Sparraten, ohne Verkauf", rebMonth: "Jeden Monat, mit Verkauf", rebYear: "Einmal im Jahr, mit Verkauf",
    btSub2: "Gleiche Einzahlungen, gleiche Termine, echte Kurse. Aktuell und Ziel nutzen die Wertpapiere der Aufteilung, mit ihren Kosten (TER und Konto). Steuern ignoriert.",
    btMiss: "Kein Wertpapier mit Kursen für: {n}. Das Ziel wird ohne getestet.", btPick: "Wähle mindestens ein Portfolio.",
    btCompare: "Vergleich", btCompareSub: "Über den gemeinsamen Zeitraum aller gewählten Portfolios.", bPaidS: "Eingezahlt", btWeightsOf: "Getestete Mischung: {n}", btSecs: "Getestete Wertpapiere ({n} ausgelassen)", btSecsSub: "Ein junges Wertpapier verkürzt den ganzen Testzeitraum. Abgewählt geht sein Gewicht an die anderen Wertpapiere seiner Klasse.", btSince: "Kurse seit", btProxy: "statt {n}: gleiche Ausrichtung, längere Historie",
    pjSrc: "Annahmen", pjSrcAlloc: "Aus der Zielaufteilung", pjSrcManual: "Von Hand",
    pjHypTitle: "Annahmen je Klasse",
    pjHypSub: "Historie: das Wertpapier der Klasse mit den ältesten Kursen in deiner Datei. Die vorgeschlagene Rendite mischt diese Historie mit deiner langfristigen Rendite, umso stärker, je kürzer die Historie: Ein paar gute Jahre sind kein Trend. Du kannst alles ersetzen.", pjMuLT: "Langfristige Rendite (%)", perYr: "/Jahr",
    pjHistCol: "Historie", pjShortHist: "kurz, anpassen", pjRetCol: "Rendite (%/Jahr)", pjVolCol: "Volatilität (%)",
    pjHypRes: "Zielportfolio: mittlere Rendite {m}, Volatilität {s}, aktuelle Kosten {f}/Jahr.",
    pjTax: "Nach Steuern beim Verkauf (mittlerer Satz deiner Konten: {r})", pjTargetNet: "Vermögen nach Steuern gerechnet.",
    pjMedianNet: "Medianvermögen nach Steuern in {n} Jahren", pjFanSubNet: "Nach Steuern. Dunkles Band: 1 von 2 Fällen. Helles Band: 8 von 10. Linie: Median.",
    pjNoteTax: "Die Steuer wird gerechnet, als würde alles auf einmal entnommen: etwas vorsichtig.",
  },
};
for (const l of Object.keys(TX9)) Object.assign(TX[l], TX9[l]);

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const S = { sub: {}, lang: 'fr', data: null, res: null, benchId: '', benchAuto: false, include: null, out: 'flux', rf: 'bce', rfFixed: 2, env: '__total', per: 'all', tab: 0, group: '', targets: {}, amount: 1000, band: '525', sort: { k: 'value', d: -1 }, posEnv: '', bt: null };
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
    S.data = data; S.proxy = null; S.bt = null; S.shortH = null; S.hist = null; S.include = null; S.env = '__total'; S.per = 'all'; S.from = null; S.group = ''; S.targets = {}; S.bt = null; S.pj = null; S.posEnv = '';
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
  $('#alertes').hidden = !w.length; $('#alertes').replaceChildren(...[...new Set(w)].filter(Boolean).map((x) => x === t('chkAlert', { n: nChk }) ? el('li', {}, el('button', { type: 'button', class: 'linkb', text: x + ' ›', onclick: () => { S.tab = 4; rendu(); window.scrollTo(0, 0); } })) : el('li', { text: x })));
  // 4 onglets principaux ; Portefeuille et Analyse ont des sous-onglets
  const go = (i) => { S.tab = i; rendu(); window.scrollTo(0, 0); };
  $('#onglets').replaceChildren(...T().mainTabs.map((n, i) => el('button', { type: 'button', role: 'tab', 'aria-selected': String(i === S.tab), text: n + (i === 4 && nChk ? ' (' + nChk + ')' : ''), onclick: () => go(i) })));
  const SUBS = { 0: [0, 2], 1: [1, 3], 2: [4, 8], 3: [5, 6] }, sub = SUBS[S.tab], si = S.sub[S.tab] || 0, pi = S.tab === 4 ? 7 : sub[si];
  $('#sous').hidden = !sub;
  if (sub) $('#sous').replaceChildren(...T().subTabs[S.tab].map((n, i) => el('button', { type: 'button', role: 'tab', 'aria-pressed': String(i === si), text: n, onclick: () => { S.sub[S.tab] = i; rendu(); } })));
  $('.head').hidden = S.tab !== 0 || si !== 0; $('#alertes').hidden = S.tab !== 0 || si !== 0 || !w.length;
  // résumé des réglages (téléphone) : toucher ouvre le volet
  const envTxt = env.options[env.selectedIndex] ? env.options[env.selectedIndex].text : '';
  const perTxt = t('per.' + S.per, { y: new Date(r.dEnd * 864e5).getUTCFullYear(), d: has(S.from) ? D(S.from) : '' });
  $('#resume').replaceChildren(...[envTxt + ' ▾', perTxt + ' ▾', (S.benchId ? 'vs ' + bn : t('benchNone')) + ' ▾'].map((x) => el('button', { type: 'button', text: x, onclick: ouvreReglages })), el('button', { type: 'button', class: 'gear', 'aria-label': t('settingsTitle'), text: '⚙', onclick: ouvreReglages }));
  $$('.pan').forEach((p, i) => { p.hidden = i !== pi; });
  [perf, comp, risk, posi, couts, btest, proj, integ, envPage][pi]($$('.pan')[pi]);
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
  const c1 = el('div', { class: 'ch' });
  const ks = [{ k: 'inv', n: t('lFlows'), c: 'var(--soft)', w: 1.5 }, ...(b ? [{ k: 'bv', n: bn, c: 'var(--c2)' }] : []), { k: 'v', n: t('lValue'), c: 'var(--acc)' }];
  const envRows = filtres().map(([k, n]) => ({ n: n + (S.res.envs.some((e) => e.key === k) && !S.include.has(k) ? t('notSel') : ''), ...S.res.stats[k][S.per] }));
  p.replaceChildren(k,
    card('valeur', t('cValue'), null, legend(...ks.map((x) => [x.n, x.c])), c1),
    card('enveloppes', t('cEnv'), t('cEnvSub'), table([{ l: t('envelope'), f: (r) => r.n }, { l: t('value'), f: (r) => E0(r.value) }, { l: t('gain'), f: (r) => Es(r.gain), cls: (r) => sg(r.gain) }, { l: 'TTWROR', f: (r) => Ps(r.twr), cls: (r) => sg(r.twr) }, { l: ({ fr: 'TRI', de: 'IZF' })[S.lang] || 'IRR', f: (r) => Ps(r.irr) }, ...(b ? [{ l: bn, f: (r) => Ps(r.bTwr) }, { l: t('gap'), f: (r) => Es(r.value - r.bValue), cls: (r) => sg(r.value - r.bValue) }] : [])], envRows)));
  const big = rows.length && Math.max(...rows.map((r) => r.v)) > 20000;
  lines(c1, rows, ks, { zero: S.per === 'all', fmt: E0, tick: (v) => (big ? nf({ maximumFractionDigits: 0 }).format(v / 1000) + ' k' : E0(v)), aria: t('cValue') });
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

function concentration() {
  const m = new Map(); for (const x of S.res.positions) if (x.sec) m.set(x.sec, (m.get(x.sec) || 0) + x.value);
  const v = [...m.values()].sort((a, b) => b - a), tot = v.reduce((a, b) => a + b, 0), w = v.map((x) => x / tot), h = w.reduce((a, x) => a + x * x, 0);
  return card('concentration', t('cConc'), t('cConcSub'), el('div', { class: 'kpis' }, kpi(t('top1'), P1(w[0]), ''), kpi(t('top5'), P1(w.slice(0, 5).reduce((a, b) => a + b, 0)), ''), kpi(t('effN'), nf({ maximumFractionDigits: 1 }).format(1 / h), '', t('effNC', { n: v.length })), kpi(t('hhi'), nf({ maximumFractionDigits: 0 }).format(h * 10000), '')));
}
// ===== Risque =====
function risk(p) {
  const s = statsCourantes(), b = !!S.benchId, bn = benchShort();
  const k = (lab, key, f) => kpi(lab, f(s[key]), '', has(s[key]) ? (b ? t('vs', { b: bn, v: f(s['b' + key[0].toUpperCase() + key.slice(1)]) }) : '') : t('short'));
  const c1 = el('div', { class: 'ch' });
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
    el('div', { class: 'ctl', style: 'border:0;padding:0' }, el('label', {}, el('span', { text: t('groupBy') }), gsel)),
    card('risque-env', rg === 'env' ? t('cRiskEnv') : t('cRiskTx'), rg === 'env' ? t('cRiskEnvSub') : t('cRiskTxSub'), table(cols, rg === 'env' ? envRows : clsRows)),
    corrCard);
  const rows = serie(); let a = 0, bb = 0;
  const base = rows[0];
  lines(c1, rows.map((r) => { const x = r.tw / base.tw, y = b && has(r.bi) ? r.bi : null; a = Math.max(a, x); if (has(y)) bb = Math.max(bb, y); return { d: r.d, a: x / a - 1, b: has(y) ? y / bb - 1 : null }; }), [...(b ? [{ k: 'b', n: bn, c: 'var(--c2)' }] : []), { k: 'a', n: t('lValue'), c: 'var(--acc)' }], { top0: true, fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('cDd') });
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
    card('soldes', t('pSold'), t('pSoldSub'), table([{ l: t('asset'), f: (x) => x.name }, { l: t('result'), f: (x) => Es(x.gain), cls: (x) => sg(x.gain) }], r.contrib.filter((x) => x.sold && Math.abs(x.gain) >= 0.5))), concentration());
}



// ===== Projection (Monte-Carlo) =====
function rng(seed) { return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let x = Math.imul(seed ^ (seed >>> 15), 1 | seed); x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x; return ((x ^ (x >>> 14)) >>> 0) / 4294967296; }; }
function initPj() {
  const st = S.res.stats.__total, y1 = st['1y'] || st.all, months = Math.max(1, Math.min(12, y1.days / 30.44));
  const m = Math.max(0, Math.round(y1.flows / months / 50) * 50);
  let birth = ''; try { birth = localStorage.getItem('ppdash-birth') || ''; } catch (e) {}
  S.pj = { birth: birth ? +birth : '', cap: Math.round(S.res.total / 1000) * 1000, monthly: m, growth: 0, years: 25, mu: 6, sigma: Math.round((st.all.vol || 0.15) * 100), fees: 0.2, infl: 2, income: 30000, rate: 3.5, real: true, src: 'alloc', tax: true, mus: {}, sig: {} };
}
function simule(o, N) {
  const months = o.years * 12, rr = (1 + o.mu / 100) / (1 + o.infl / 100) - 1 - o.fees / 100; // rendement réel net
  const sm = o.sigma / 100 / Math.sqrt(12), drift = Math.log(1 + rr) / 12 - (sm * sm) / 2;
  const target = o.rate > 0 ? o.income / (o.rate / 100) : Infinity;
  const R = rng(20261222), gauss = () => { let u = 0, v = 0; while (!u) u = R(); v = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); };
  const vals = Array.from({ length: o.years + 1 }, () => new Float64Array(N)), first = new Float64Array(N).fill(Infinity);
  const paid = [o.cap];
  for (let k = 0; k < N; k++) {
    let v = o.cap, pd = has(o.basis) ? o.basis : o.cap; const net = (x) => (o.taxT ? x - o.taxT * Math.max(0, x - pd) : x);
    vals[0][k] = net(v); if (net(v) >= target) first[k] = 0;
    for (let mo = 1; mo <= months; mo++) {
      const y = Math.ceil(mo / 12), c = o.monthly * (1 + o.growth / 100) ** (y - 1);
      v = v * Math.exp(drift + sm * gauss()) + c; pd += c; const nv = net(v);
      if (first[k] === Infinity && nv >= target) first[k] = mo / 12;
      if (mo % 12 === 0) vals[y][k] = nv;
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
  const o = S.pj, N = 2000, st = S.res.stats.__total.all, H = hypoAlloc(), canA = !!H && !H.err, useA = o.src === 'alloc' && canA, IM = impotMoyen();
  const eff = { ...o, mu: useA ? H.mu * 100 : o.mu, sigma: useA ? H.sigma * 100 : o.sigma, fees: useA ? coutMoyen() * 100 : o.fees, taxT: o.tax ? IM.rate / 100 : 0, basis: o.cap * IM.basis };
  const num = (k, step) => { const i = el('input', { type: 'number', value: o[k], step, inputmode: 'decimal', min: k === 'growth' || k === 'mu' ? null : 0, placeholder: k === 'birth' ? '1990' : null }); i.addEventListener('change', () => { const v = parseFloat(i.value); if (k === 'birth') { o.birth = has(v) && v > 1900 && v < 2100 ? Math.round(v) : ''; try { localStorage.setItem('ppdash-birth', o.birth); } catch (e) {} rendu(); return; } if (has(v)) { o[k] = k === 'years' ? Math.max(1, Math.min(60, Math.round(v))) : v; rendu(); } }); return i; };
  const ro = (v) => el('input', { type: 'number', value: nf({ maximumFractionDigits: 2, useGrouping: false }).format(v).replace(',', '.'), disabled: true });
  const unit = el('select', {}, el('option', { value: 'real', text: t('pjReal') }), el('option', { value: 'nom', text: t('pjNominal') })); unit.value = o.real ? 'real' : 'nom'; unit.addEventListener('change', () => { o.real = unit.value === 'real'; rendu(); });
  const src = el('select', {}, el('option', { value: 'alloc', text: t('pjSrcAlloc'), disabled: !canA }), el('option', { value: 'manual', text: t('pjSrcManual') })); src.value = useA ? 'alloc' : 'manual'; src.addEventListener('change', () => { o.src = src.value; rendu(); });
  const taxC = el('input', { type: 'checkbox', checked: !!o.tax }); taxC.addEventListener('change', () => { o.tax = taxC.checked; rendu(); });
  const field = (lab, k, step) => el('label', {}, t(lab), useA && (k === 'sigma' || k === 'fees') ? ro(eff[k]) : num(k, step));
  const res = simule(eff, N), inf = (y) => (o.real ? 1 : (1 + o.infl / 100) ** y);
  const R = res.rows.map((r) => ({ ...r, p10: r.p10 * inf(r.y), p25: r.p25 * inf(r.y), p50: r.p50 * inf(r.y), p75: r.p75 * inf(r.y), p90: r.p90 * inf(r.y), tgt: res.target * inf(r.y) }));
  const last = R[R.length - 1], y0 = new Date(S.res.dEnd * 864e5).getUTCFullYear(), yr = (x) => (x === Infinity ? t('pjNever') : String(Math.round(y0 + x)));
  const fan = el('div', { class: 'ch', style: 'min-height:280px' });
  const steps = R.filter((r) => r.y > 0 && (r.y % 5 === 0 || r.y === o.years));
  const age = (x) => (x === Infinity ? t('pjNever') : t('yrsOld', { n: Math.round(y0 + x - o.birth) }));
  let hyp = null;
  if (canA) {
    const inp = (c, key, store) => numIn(has(store[c.id]) ? store[c.id] : null, (v) => { if (has(v)) store[c.id] = v; else delete store[c.id]; }, { step: 0.5, min: key === 'ret' ? -50 : 0, style: 'width:76px;text-align:right', ph: nf({ maximumFractionDigits: 1, useGrouping: false }).format((key === 'ret' ? c.def : c.h ? c.h.vol : 0.15) * 100).replace(',', '.') });
    hyp = card('pj-hyp', t('pjHypTitle'), t('pjHypSub'), table([{ l: t('pocket'), f: (c) => c.name }, { l: t('target'), f: (c) => P1(c.t) },
      { l: t('pjHistCol'), f: (c) => (c.h ? el('span', {}, c.h.name, el('small', { text: t('years', { n: nf({ maximumFractionDigits: 1 }).format(c.h.yrs) }) + ' · ' + Ps(c.h.ret) + t('perYr') })) : '—') },
      { l: t('pjRetCol'), f: (c) => inp(c, 'ret', o.mus) }, { l: t('pjVolCol'), f: (c) => inp(c, 'vol', o.sig) }], H.cls),
      el('p', { class: 'sub', style: 'margin:10px 0 0', text: t('pjHypRes', { m: P1(H.mu), s: P1(H.sigma), f: P2(coutMoyen()) }) }));
  }
  p.replaceChildren(
    el('section', { class: 'card', id: 'pj-setup' }, el('h2', { text: t('pjSetup') }), el('p', { class: 'sub', text: t('pjSub', { n: nf({}).format(N) }) }),
      el('div', { class: 'pj' }, el('label', {}, t('pjSrc'), src), field('pjCap', 'cap', 1000), field('pjMonthly', 'monthly', 100), field('pjGrowth', 'growth', 0.5), field('pjYears', 'years', 1), field(useA ? 'pjMuLT' : 'pjMu', 'mu', 0.5), field('pjSigma', 'sigma', 1), field('pjFees', 'fees', 0.05), field('pjInfl', 'infl', 0.25), field('pjIncome', 'income', 1000), field('pjRate', 'rate', 0.25), field('pjBirth', 'birth', 1), el('label', {}, t('pjUnit'), unit)),
      el('label', { class: 'chip', style: 'margin-top:12px' }, taxC, t('pjTax', { r: pc(IM.rate) })),
      el('p', { class: 'sub', style: 'margin:12px 0 0', text: t('pjHist', { r: Ps(st.twrAn ?? st.twr), v: P1(st.vol), d: D(st.from), br: S.benchId ? Ps(st.bTwrAn ?? st.bTwr) : '—' }) })),
    hyp,
    el('p', { style: 'margin:0;font-size:17px', text: t('pjTarget', { c: E0(res.target), i: E0(o.income), t: nf({ maximumFractionDigits: 2 }).format(o.rate) }) + (o.real ? '' : ' (' + t('pjReal').toLowerCase() + ')') + (o.tax ? ' ' + t('pjTargetNet') : '') }),
    el('div', { class: 'kpis' },
      kpi(t(o.tax ? 'pjMedianNet' : 'pjMedian', { n: o.years }), E0(last.p50), '', t('pjRange', { a: E0(last.p10), b: E0(last.p90) })),
      kpi(t('pjProb', { n: o.years }), nf({ style: 'percent', maximumFractionDigits: 0 }).format(last.prob), last.prob >= 0.75 ? 'ok' : last.prob < 0.5 ? 'bad' : ''),
      kpi(t('pjYear'), yr(res.y50), '', t('pjYearC', { b: yr(res.y90) })),
      kpi(t('pjAge'), o.birth && res.y50 !== Infinity ? age(res.y50) : '—', '', o.birth ? t('pjAgeC', { a: age(res.y50), b: age(res.y90) }) : t('pjAgeNone')),
      kpi(t('pjPaid'), E0(last.paid), '', t('pjPaidC'))),
    card('pj-fan', t('pjFan'), t(o.tax ? 'pjFanSubNet' : 'pjFanSub'), legend([t('lMed'), 'var(--acc)'], [t('lPaid'), 'var(--soft)'], [t('lTarget'), 'var(--c2)']), fan),
    card('pj-etapes', t('pjTable'), null, table([{ l: t('pjIn'), f: (r) => t('pjYrs', { n: r.y }) + ' (' + r.year + ')' }, ...(o.birth ? [{ l: t('age'), f: (r) => t('yrsOld', { n: r.year - o.birth }) }] : []), { l: t('pjPaid'), f: (r) => E0(r.paid) }, { l: t('p10'), f: (r) => E0(r.p10) }, { l: t('p50'), f: (r) => E0(r.p50) }, { l: t('p90'), f: (r) => E0(r.p90) }, { l: t('pjChance'), f: (r) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(r.prob) }], steps)),
    el('p', { class: 'sub', style: 'margin:0', text: t('pjNote') + (o.tax ? ' ' + t('pjNoteTax') : '') }));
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

// ===== Réglages gardés dans ce navigateur : type et frais des enveloppes, TER saisis =====
function cfg() {
  if (!S.cfg) { try { S.cfg = JSON.parse(localStorage.getItem('ppdash-cfg') || '{}'); } catch (e) { S.cfg = {}; } }
  for (const k of ['env', 'ter', 'alt', 'altEnv']) S.cfg[k] ||= {};
  return S.cfg;
}
function saveCfg() { try { localStorage.setItem('ppdash-cfg', JSON.stringify(S.cfg)); } catch (e) {} }
const pays = () => cfg().pays || ({ fr: 'FR', de: 'DE' })[S.lang] || 'XX';
const terOf = (id) => (has(cfg().ter[id]) ? cfg().ter[id] / 100 : S.res.terById ? S.res.terById[id] : null);
const envFeeOf = (k) => { const c = cfg().env[k]; if (c && has(c.fee)) return c.fee / 100; const e = S.res.envs.find((x) => x.key === k); return e ? e.fee : null; };
const P2 = (v) => (has(v) ? nf({ style: 'percent', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(v) : '—');
const pc = (v) => (has(v) ? nf({ maximumFractionDigits: 1 }).format(v) + ' %' : '—');
const ENVT = ['pea', 'peapme', 'av', 'cto', 'crypto', 'retraite', 'livret', 'autre'];
function devine(e) {
  const n = e.name.toLowerCase();
  if (e.cash) return 'livret';
  if (/pea[\s-]*pme/.test(n)) return 'peapme';
  if (/\bpea\b/.test(n)) return 'pea';
  if (/pilier|pension|retraite|\bper\b|säule|rente|riester|rürup|401|\bira\b|pillar|altersvorsorge/.test(n)) return 'retraite';
  if (/\bav\b|assurance|\bvie\b|life|versicherung|insurance|contrat/.test(n)) return 'av';
  if (/crypto|wallet|coin|bitcoin|krypto/.test(n)) return 'crypto';
  return 'cto';
}
// Impôt à la sortie sur la plus-value, en %, selon le pays, le type d'enveloppe et son ancienneté (barèmes 2026)
function tauxSortie(type, ans, p) {
  if (type === 'livret') return 0;
  if (p === 'FR') return { pea: ans >= 5 ? 18.6 : 31.4, peapme: ans >= 5 ? 18.6 : 31.4, av: ans >= 8 ? 24.7 : 30, cto: 31.4, crypto: 31.4, retraite: 30, autre: 31.4 }[type];
  if (p === 'DE') return { pea: 26.375, peapme: 26.375, av: ans >= 12 ? 13.2 : 26.375, cto: 26.375, crypto: ans >= 1 ? 0 : 26.375, retraite: 25, autre: 26.375 }[type];
  return 25;
}
function enveloppes() {
  const r = S.res, C = cfg(), p = pays(), out = [];
  for (const e of r.envs) {
    const st = r.stats[e.key] && r.stats[e.key].all, c = C.env[e.key] || {};
    const type = c.type || devine(e), from = st ? st.from : r.dEnd, ans = Math.max(0, (r.dEnd - from) / 365.25);
    const value = r.envValue[e.key] || 0, paid = st ? st.flows + (st.startValue || 0) : value, gain = value - paid;
    const auto = tauxSortie(type, ans, p), rate = has(c.rate) ? c.rate : auto, rateLT = has(c.rate) ? c.rate : tauxSortie(type, 99, p);
    const abatt = p === 'FR' && type === 'av' && ans >= 8 ? (C.abatt ?? 4600) : 0;
    out.push({ key: e.key, name: e.name, cash: e.cash, included: e.included, pfs: e.pfs || [], type, from, ans, value, paid, gain, auto, rate, rateLT, abatt, tax: (Math.max(0, gain - abatt) * rate) / 100, fee: envFeeOf(e.key), room: Infinity });
  }
  if (p === 'FR') { // plafonds de versements : 150 000 € sur le PEA, 225 000 € pour PEA et PEA-PME ensemble
    const pea = out.filter((e) => e.type === 'pea'), pme = out.filter((e) => e.type === 'peapme');
    const vp = pea.reduce((a, e) => a + Math.max(0, e.paid), 0), vm = pme.reduce((a, e) => a + Math.max(0, e.paid), 0);
    for (const e of pea) e.room = Math.max(0, 150000 - vp);
    for (const e of pme) e.room = Math.max(0, 225000 - vp - vm);
  }
  return out;
}
// Lignes détenues avec leur coût annuel : TER du titre + frais de l'enveloppe
function lignesCout() {
  const E = new Map(enveloppes().map((e) => [e.key, e]));
  return S.res.positions.filter((x) => x.sec && x.value > 0.5).map((x) => { const e = E.get(x.envKey), ter = terOf(x.sec), ef = e ? e.fee : null;
    return { sec: x.sec, name: x.name, env: e, envName: e ? e.name : x.env, value: x.value, ter, efee: ef, c: (has(ter) ? ter : 0) + (has(ef) ? ef : 0) }; });
}
// Capital au bout de H ans : valeur v, versement mensuel m, rendement annuel r
const fv = (v, m, r, H) => { const rm = (1 + r) ** (1 / 12) - 1, n = Math.round(12 * H); return v * (1 + rm) ** n + (Math.abs(rm) > 1e-12 ? (m * ((1 + rm) ** n - 1)) / rm : m * n); };

// ===== Modèle d'allocation : poches, cibles, morceaux (titre × enveloppe × poche) =====
function modele() {
  const g = groupes(), tx = S.group.startsWith('tx:') ? S.data.taxos.find((x) => x.id === S.group.slice(3)) : null, pieces = [], members = new Map();
  if (tx) {
    const byId = new Map(tx.cls.map((c) => [c.id, c])), root = tx.cls.find((c) => !c.parent || !byId.has(c.parent));
    const topOf = (c) => { while (c && root && c.parent !== root.id) c = byId.get(c.parent); return c; };
    for (const c of tx.cls) { const tc = topOf(c); if (!tc || tc === root) continue; for (const a of c.asg) (members.get(a.v) || members.set(a.v, []).get(a.v)).push([tc.id, a.w / 10000]); }
    for (const p of S.res.positions) if (p.sec) for (const [cid, w] of members.get(p.sec) || []) pieces.push({ cls: cid, sec: p.sec, name: p.name, envKey: p.envKey, value: p.value * w });
  } else if (S.group === 'sec') for (const p of S.res.positions) if (p.sec) pieces.push({ cls: p.name, sec: p.sec, name: p.name, envKey: p.envKey, value: p.value });
  const sum = g.rows.reduce((a, x) => a + (+g.tg[x.id] || 0), 0);
  return { ...g, tx, pieces, members, sum, anyT: sum > 0, tw: g.rows.map((x) => (sum > 0 ? (+g.tg[x.id] || 0) / sum : 0)) };
}
// Bande de tolérance autour d'une cible (fraction)
const bandOf = (t) => (S.band === 'a2' ? 0.02 : S.band === 'a5' ? 0.05 : S.band === 'r20' ? t * 0.2 : t >= 0.25 ? 0.05 : t * 0.25);
// Versements mensuels vers les poches en retard, sans vente et à marchés constants
function planVersements(vals, tw, M) {
  let v = [...vals]; const out = [{ k: 0, v: [...v] }]; let inBand = null, reach = null;
  const ok = (x, f) => { const T = x.reduce((a, b) => a + b, 0); return T > 0 && x.every((y, i) => Math.abs(y / T - tw[i]) <= f(tw[i]) + 1e-9); };
  if (ok(v, bandOf)) inBand = 0; if (ok(v, () => 0.005)) reach = 0;
  for (let k = 1; k <= 600 && reach === null && M > 0; k++) {
    const T = v.reduce((a, b) => a + b, 0) + M, g = v.map((x, i) => Math.max(0, tw[i] * T - x)), s = g.reduce((a, b) => a + b, 0);
    v = v.map((x, i) => x + (s ? (M * g[i]) / s : M * tw[i])); out.push({ k, v: [...v] });
    if (inBand === null && ok(v, bandOf)) inBand = k; if (reach === null && ok(v, () => 0.005)) reach = k;
  }
  return { out, inBand, reach };
}
const moisPlus = (k) => { const d = new Date(S.res.dEnd * 864e5); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + k, 1)).toLocaleDateString(loc(), { month: 'long', year: 'numeric', timeZone: 'UTC' }); };
const dureeTxt = (k) => (k === null ? t('never50') : k === 0 ? t('already') : t('inMonths', { d: moisPlus(k), n: k >= 24 ? t('years', { n: nf({ maximumFractionDigits: 1 }).format(k / 12) }) : t('monthsN', { n: k }) }));
const versementMensuel = () => { if (!S.pj) initPj(); return S.pj.monthly; };
const numIn = (v, on, a = {}) => { const i = el('input', { type: 'number', value: has(v) ? v : '', inputmode: 'decimal', step: a.step || 'any', min: a.min ?? 0, placeholder: a.ph ?? null, style: a.style || null, 'aria-label': a.label || null }); i.addEventListener('change', () => { const x = parseFloat(i.value); on(has(x) ? x : null); rendu(); }); return i; };

// ===== Allocation =====
function comp(p) {
  const M = modele(), { opts, rows, tg, outside, anyT, tw } = M, tot = rows.reduce((a, x) => a + x.value, 0);
  const col = new Map(rows.map((x, i) => [x.id, i < 6 ? COL[i] : 'var(--soft)']));
  const sel = el('select', { 'aria-label': t('groupBy') }, ...opts.map(([v, n]) => el('option', { value: v, text: n }))); sel.value = S.group; sel.addEventListener('change', () => { S.group = sel.value; if (S.bt) S.bt.excl = null; rendu(); });
  const bsel = el('select', { 'aria-label': t('band') }, ...[['525', t('band525')], ['a2', t('bandA', { n: 2 })], ['a5', t('bandA', { n: 5 })], ['r20', t('bandR')]].map(([v, n]) => el('option', { value: v, text: n }))); bsel.value = S.band; bsel.addEventListener('change', () => { S.band = bsel.value; rendu(); });
  const G = rows.map((x, i) => { const tt = tw[i], b = bandOf(tt), sh = tot ? x.value / tot : 0; return { ...x, t: tt, b, sh, gp: sh - tt, ge: x.value - tt * tot, st: !anyT ? '' : sh > tt + b + 1e-9 ? 'over' : sh < tt - b - 1e-9 ? 'under' : 'in' }; });
  const out = G.filter((x) => x.st === 'over' || x.st === 'under');
  // barres : part actuelle, bande de tolérance et cible
  const mx = Math.min(1, Math.max(0.2, ...G.map((x) => Math.max(x.sh, x.t + x.b))) * 1.08), X = (v) => (Math.max(0, Math.min(1, v / mx)) * 100).toFixed(2) + '%';
  const bandes = el('div', { class: 'bandes', role: 'img', 'aria-label': t('cGaps') + ' : ' + G.map((x) => x.name + ' ' + P1(x.sh) + (anyT ? ' / ' + P1(x.t) : '')).join(', ') }, ...G.map((x) => el('div', { class: 'r ' + x.st },
    el('span', { class: 'n', text: x.name }),
    el('span', { class: 'trk' }, anyT ? el('i', { class: 'band', style: `left:${X(x.t - x.b)};width:calc(${X(x.t + x.b)} - ${X(x.t - x.b)})` }) : null, el('i', { class: 'fill', style: `width:${X(x.sh)};background:${col.get(x.id)}` }), anyT ? el('i', { class: 'tick', style: `left:${X(x.t)}` }) : null),
    el('b', { text: P1(x.sh) + (anyT ? ' / ' + nf({ maximumFractionDigits: 1 }).format(x.t * 100) + ' %' : '') }))));
  const etat = (x) => (x.st === 'in' ? t('stIn') : x.st === 'over' ? t('stOver') : x.st === 'under' ? t('stUnder') : '—');
  const tInputs = table([{ l: t('pocket'), f: (r) => r.name }, { l: t('value'), f: (r) => E0(r.value) }, { l: t('share'), f: (r) => P1(r.sh) },
    { l: t('target') + ' (%)', f: (r) => { const i = el('input', { type: 'number', min: 0, max: 100, step: 1, inputmode: 'decimal', value: tg[r.id], 'aria-label': t('target') + ' ' + r.name }); i.addEventListener('change', () => { tg[r.id] = Math.max(0, +i.value || 0); rendu(); }); return el('span', { class: 'tg' }, i); } },
    { l: t('band'), f: (r) => (anyT ? '± ' + nf({ maximumFractionDigits: 1 }).format(r.b * 100) + ' pts' : '—') },
    { l: t('gapPts'), f: (r) => (anyT ? nf({ minimumFractionDigits: 1, maximumFractionDigits: 1, signDisplay: 'exceptZero' }).format(r.gp * 100) + ' pts' : '—') },
    { l: t('gapEur', { c: cur() }), f: (r) => (anyT ? Es(r.ge) : '—') }, { l: t('state'), f: etat, cls: (r) => (r.st === 'in' ? 'ok' : r.st ? 'bad' : '') }], G);
  const verdict = !anyT ? t('noTarget') : out.length ? t('outBand', { n: out.map((x) => x.name).join(', ') }) : t('allIn');
  const head = el('div', { class: 'ctl', style: 'border:0;padding:0' }, el('label', {}, el('span', { text: t('groupBy') }), sel), anyT ? el('label', {}, el('span', { text: t('band') }), bsel) : null);
  const cards = [head, card('ecarts', t('cGaps'), (anyT ? verdict + ' ' + (Math.abs(M.sum - 100) > 0.05 ? t('targetSum', { v: nf({ maximumFractionDigits: 1 }).format(M.sum) + ' %' }) + ' ' : '') : t('noTarget') + ' ') + (outside >= 0.5 ? t('outsideAlloc', { v: E0(outside) }) : ''), bandes, tInputs)];
  if (anyT) cards.push(prochainVersement(M, G), planCard(M, G, col), retourCible(M, G));
  p.replaceChildren(...cards);
}
// Prochain versement : poches en retard, puis enveloppe et titre
function prochainVersement(M, G) {
  const tot = G.reduce((a, x) => a + x.value, 0), amt = S.amount;
  const T = tot + amt, gap = G.map((x) => Math.max(0, x.t * T - x.value)), gs = gap.reduce((a, b) => a + b, 0) || 1;
  const split = G.map((x, i) => ({ ...x, v: (amt * gap[i]) / gs })).filter((x) => x.v >= 0.5);
  const envs = enveloppes(), E = new Map(envs.map((e) => [e.key, e])), room = new Map(envs.map((e) => [e.key, e.room])), picks = [], notes = new Set();
  const placeable = M.tx || S.group === 'sec';
  for (const x of split) {
    if (!placeable) { picks.push({ pocket: x.name, amount: x.v }); continue; }
    const byEnv = new Map();
    for (const q of M.pieces) if (q.cls === x.id && q.value > 0.5 && E.has(q.envKey)) { const o = byEnv.get(q.envKey) || byEnv.set(q.envKey, { env: E.get(q.envKey), lines: [], value: 0 }).get(q.envKey); o.lines.push(q); o.value += q.value; }
    for (const o of byEnv.values()) o.cost = o.lines.reduce((a, q) => a + q.value * ((terOf(q.sec) || 0) + (o.env.fee || 0)), 0) / o.value;
    const L = [...byEnv.values()].filter((o) => o.env.type !== 'livret').sort((a, b) => a.env.rateLT - b.env.rateLT || a.cost - b.cost);
    let rest = x.v;
    for (const o of L) {
      const rm = room.get(o.env.key); if (rm < 0.5) { notes.add(t('fullNote', { e: o.env.name, v: E0(o.env.paid) })); continue; }
      const a = Math.min(rest, rm); room.set(o.env.key, rm - a); rest -= a;
      for (const q of o.lines) picks.push({ pocket: x.name, name: q.name, env: o.env, amount: (a * q.value) / o.value, why: t('why', { r: pc(o.env.rateLT), f: P2(o.cost) }) });
      if (rest < 0.5) break;
    }
    if (rest >= 0.5) picks.push({ pocket: x.name, name: L.length ? t('noRoom') : t('noHolder'), env: null, amount: rest });
  }
  const amtIn = numIn(S.amount, (v) => { S.amount = Math.max(0, v || 0); }, { step: 100, style: 'width:120px', label: t('amount') });
  return card('versement', t('nextTitle'), placeable ? t('nextSub') : t('nextSubNoTx'),
    el('div', { class: 'ctl', style: 'border:0;padding:0 0 10px' }, el('label', {}, el('span', { text: t('amount') }), amtIn)),
    picks.length ? table([{ l: t('pocket'), f: (r) => r.pocket }, ...(placeable ? [{ l: t('asset'), f: (r) => r.name }, { l: t('envelope'), f: (r) => (r.env ? r.env.name : '—') }] : []), { l: t('amountCol'), f: (r) => E0(r.amount) }, ...(placeable ? [{ l: t('whyCol'), f: (r) => r.why || '' }] : [])], picks) : el('p', { class: 'mut', text: t('nothingToBuy') }),
    ...[...notes].map((n) => el('p', { class: 'sub', style: 'margin:8px 0 0', text: n })));
}
// Plan de versements jusqu'à la cible, sans vendre
function planCard(M, G, col) {
  const m = versementMensuel(), P = planVersements(G.map((x) => x.value), G.map((x) => x.t), m);
  const n = P.reach ?? P.inBand ?? Math.min(P.out.length - 1, 120), ch = el('div', { class: 'ch' });
  const mIn = numIn(m, (v) => { S.pj.monthly = Math.max(0, v || 0); }, { step: 100, style: 'width:120px', label: t('pmMonthly') });
  const c = card('plan', t('planTitle'), t('planSub'),
    el('div', { class: 'ctl', style: 'border:0;padding:0 0 10px' }, el('label', {}, el('span', { text: t('pmMonthly') }), mIn)),
    el('div', { class: 'kpis' }, kpi(t('planBand'), P.inBand === null ? t('never50') : P.inBand === 0 ? t('already') : moisPlus(P.inBand), P.inBand === null ? 'bad' : '', P.inBand ? t('afterN', { n: P.inBand >= 24 ? t('years', { n: nf({ maximumFractionDigits: 1 }).format(P.inBand / 12) }) : t('monthsN', { n: P.inBand }) }) : ''),
      kpi(t('planReach'), P.reach === null ? t('never50') : P.reach === 0 ? t('already') : moisPlus(P.reach), P.reach === null ? 'bad' : '', P.reach ? t('afterN', { n: P.reach >= 24 ? t('years', { n: nf({ maximumFractionDigits: 1 }).format(P.reach / 12) }) : t('monthsN', { n: P.reach }) }) : ''),
      kpi(t('planPaid'), P.reach ? E0(P.reach * m) : '—', '', t('planPaidC'))),
    n > 0 ? legend(...G.map((x) => [x.name, col.get(x.id)])) : null, n > 0 ? ch : null);
  if (n > 0) requestAnimationFrame(() => { const T = (v) => v.reduce((a, b) => a + b, 0); lines(ch, P.out.slice(0, n + 1).map((r) => ({ d: Math.round(S.res.dEnd + r.k * 30.44), ...Object.fromEntries(G.map((x, i) => [x.id, r.v[i] / T(r.v)])) })), G.map((x) => ({ k: x.id, n: x.name, c: col.get(x.id) })), { fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('planTitle') }); });
  return c;
}
// Revenir à la cible d'un coup : ce qu'il faut vendre, où, et l'impôt que cela coûterait
function retourCible(M, G) {
  const tot = G.reduce((a, x) => a + x.value, 0), over = G.filter((x) => x.ge > 0.5), under = new Set(G.filter((x) => x.ge < -0.5).map((x) => x.id));
  const move = over.reduce((a, x) => a + x.ge, 0);
  if (move < 0.5 || !(M.tx || S.group === 'sec')) return card('retour', t('rebTitle'), move < 0.5 ? t('rebNone2') : t('nextSubNoTx'));
  const E = new Map(enveloppes().map((e) => [e.key, e])), rows = [], free = ['pea', 'peapme', 'av', 'retraite'];
  for (const x of over) {
    const byEnv = new Map(); for (const q of M.pieces) if (q.cls === x.id && q.value > 0.5) byEnv.set(q.envKey, (byEnv.get(q.envKey) || 0) + q.value);
    const s = [...byEnv.values()].reduce((a, b) => a + b, 0) || 1;
    for (const [k, v] of byEnv) {
      const e = E.get(k); if (!e) continue; const a = (x.ge * v) / s, arb = M.pieces.some((q) => q.envKey === k && under.has(q.cls));
      const gainShare = e.value > 0 ? Math.max(0, e.gain / e.value) : 0, tax = arb && free.includes(e.type) ? 0 : a * gainShare * e.rate / 100;
      rows.push({ pocket: x.name, env: e.name, amount: a, how: arb ? (free.includes(e.type) ? t('arbFree') : t('arbTaxed')) : t('sellOut') + (pays() === 'FR' && (e.type === 'pea' || e.type === 'peapme') && e.ans < 5 ? ' ' + t('peaClose') : ''), tax });
    }
  }
  const taxT = rows.reduce((a, r) => a + r.tax, 0);
  return card('retour', t('rebTitle'), t('rebSub', { v: E0(move), p: P1(move / tot), i: E0(taxT) }),
    table([{ l: t('pocket'), f: (r) => r.pocket }, { l: t('envelope'), f: (r) => r.env }, { l: t('toSell'), f: (r) => E0(r.amount) }, { l: t('howCol'), f: (r) => r.how }, { l: t('taxEst'), f: (r) => E0(r.tax), cls: (r) => (r.tax > 0.5 ? 'bad' : '') }], rows));
}

// ===== Frais : coût sur l'horizon et alternatives =====
function feuilles() { // titre -> taxonomie -> classifications où il est rangé
  const m = new Map(); for (const tx of S.data.taxos) for (const c of tx.cls) for (const a of c.asg) { const x = m.get(a.v) || m.set(a.v, new Map()).get(a.v); (x.get(tx.id) || x.set(tx.id, new Set()).get(tx.id)).add(c.id); }
  return m;
}
function typesVus(envs) { // titre -> types d'enveloppes où il a déjà été acheté
  const pf = new Map(); for (const e of envs) for (const id of e.pfs) pf.set(id, e.type);
  const m = new Map(); for (const x of S.data.tx) if (x.sec && x.pf && pf.has(x.pf)) (m.get(x.sec) || m.set(x.sec, new Set()).get(x.sec)).add(pf.get(x.pf));
  return m;
}
function alternative(sec, F) {
  const ta = terOf(sec), mine = F.get(sec); if (!has(ta) || !mine) return null;
  let best = null;
  for (const s of S.data.secs) {
    if (s.id === sec || s.retired || (s.isin && s.isin === S.data.secs.find((x) => x.id === sec).isin)) continue;
    const tr = terOf(s.id); if (!has(tr) || tr >= ta - 1e-5) continue;
    const th = F.get(s.id); if (!th) continue;
    let ok = true, shared = 0; for (const [tx, set] of mine) { const o = th.get(tx); if (!o) continue; shared++; if (![...set].some((c) => o.has(c))) { ok = false; break; } }
    if (!ok || shared < mine.size || (best && tr >= best.ter)) continue;
    // même exposition : rendements hebdomadaires presque identiques
    const ha = histDe(sec), hb = histDe(s.id), rho = ha && hb ? Engine.histCorr(ha, hb) : null;
    if (has(rho) && rho >= 0.95) best = { id: s.id, name: s.name, ter: tr, rho };
  }
  return best;
}
function hypoInputs() {
  if (!S.pj) initPj(); const o = S.pj;
  const f = (lab, k, step) => el('label', {}, el('span', { text: t(lab) }), numIn(o[k], (v) => { if (has(v)) o[k] = k === 'years' ? Math.max(1, Math.min(60, Math.round(v))) : v; }, { step, style: 'width:110px', min: k === 'mu' ? -50 : 0 }));
  return el('div', { class: 'ctl', style: 'border:0;padding:0' }, f('pjYears', 'years', 1), f('pjMonthly', 'monthly', 100), f('pjMuGross', 'mu', 0.5));
}
function couts(p) {
  if (!S.pj) initPj(); const o = S.pj, H = o.years, mu = o.mu / 100, M = o.monthly;
  const L = lignesCout(), V = L.reduce((a, x) => a + x.value, 0) || 1, envs = enveloppes(), F = feuilles(), seen = typesVus(envs);
  for (const x of L) { x.w = x.value / V; x.year = x.value * x.c; x.hor = fv(x.value, M * x.w, mu, H) - fv(x.value, M * x.w, mu - x.c, H); }
  const year = L.reduce((a, x) => a + x.year, 0), hor = L.reduce((a, x) => a + x.hor, 0), fin = fv(V, M, mu, H), miss = new Set(L.filter((x) => !has(x.ter)).map((x) => x.sec)).size;
  // titres : alternative du fichier (mêmes classifications, TER plus bas) ou TER saisi
  const A = L.map((x) => { const a = alternative(x.sec, F), man = cfg().alt[x.sec], ta = has(man) ? man / 100 : a ? a.ter : null;
    const gain = has(ta) && has(x.ter) ? fv(x.value, M * x.w, mu - (ta + (x.efee || 0)), H) - fv(x.value, M * x.w, mu - x.c, H) : null;
    return { ...x, alt: a, ta, gain, elig: a && !has(man) ? (seen.get(a.id) || new Set()).has(x.env ? x.env.type : '') : null }; });
  const EA = envs.filter((e) => !e.cash && e.value > 0.5).map((e) => { const ls = L.filter((x) => x.env && x.env.key === e.key), alt = cfg().altEnv[e.key];
    const gain = has(alt) ? ls.reduce((a, x) => a + fv(x.value, M * x.w, mu - ((x.ter || 0) + alt / 100), H) - fv(x.value, M * x.w, mu - x.c, H), 0) : null; return { ...e, alt, gain }; });
  const save = A.reduce((a, x) => a + Math.max(0, x.gain || 0), 0) + EA.reduce((a, x) => a + Math.max(0, x.gain || 0), 0);
  const now = new Date(S.res.dEnd * 864e5).getUTCFullYear(), cy = S.res.income.years.find((y) => y.y === now) || { fees: 0, taxes: 0 };
  const terIn = (x) => numIn(has(cfg().ter[x.sec]) ? cfg().ter[x.sec] : has(x.ter) ? +(x.ter * 100).toFixed(3) : null, (v) => { if (has(v)) cfg().ter[x.sec] = v; else delete cfg().ter[x.sec]; saveCfg(); }, { step: 0.01, style: 'width:80px;text-align:right', label: 'TER ' + x.name });
  const altIn = (x) => numIn(has(cfg().alt[x.sec]) ? cfg().alt[x.sec] : null, (v) => { if (has(v)) cfg().alt[x.sec] = v; else delete cfg().alt[x.sec]; saveCfg(); }, { step: 0.01, style: 'width:80px;text-align:right', ph: x.alt ? +(x.alt.ter * 100).toFixed(3) : '', label: t('altTer') + ' ' + x.name });
  const altEnvIn = (e) => numIn(e.alt, (v) => { if (has(v)) cfg().altEnv[e.key] = v; else delete cfg().altEnv[e.key]; saveCfg(); }, { step: 0.05, style: 'width:80px;text-align:right', label: t('altEnvFee') + ' ' + e.name });
  const nm = (x) => el('span', {}, x.name, el('small', { text: x.envName }));
  p.replaceChildren(
    el('section', { class: 'card', id: 'hyp-couts' }, el('h2', { text: t('costHyp') }), el('p', { class: 'sub', text: t('costHypSub') }), hypoInputs()),
    el('div', { class: 'kpis' },
      kpi(t('costYear'), E0(year), '', t('costYearC', { p: P2(year / V) })),
      kpi(t('costHor', { n: H }), E0(hor), 'bad', t('costHorC', { p: P1(hor / fin) })),
      kpi(t('costSave', { n: H }), save >= 0.5 ? E0(save) : '—', save >= 0.5 ? 'ok' : '', t('costSaveC')),
      kpi(t('iFees', { y: now }), E0(cy.fees + cy.taxes), '', t('costPaidC'))),
    miss ? el('p', { class: 'sub', style: 'margin:0', text: t('iTerMissing', { n: miss }) }) : null,
    card('cout-lignes', t('costLines'), t('costLinesSub'), table([{ l: t('asset'), f: nm }, { l: t('value'), f: (x) => E0(x.value) }, { l: t('ter'), f: terIn }, { l: t('envFeeS'), f: (x) => P2(x.efee) }, { l: t('totalYr'), f: (x) => P2(x.c) }, { l: t('yearCost'), f: (x) => E0(x.year) }, { l: t('horCost', { n: H }), f: (x) => E0(x.hor) }], [...L].sort((a, b) => b.hor - a.hor))),
    card('cout-alt', t('altTitle'), t('altSub'), table([{ l: t('asset'), f: nm }, { l: t('ter'), f: (x) => P2(x.ter) }, { l: t('altFound'), f: (x) => (x.alt ? el('span', {}, x.alt.name, el('small', { text: x.elig === null ? '' : x.elig ? t('eligYes') : t('eligCheck') })) : '—') }, { l: t('altTer') + ' (%)', f: altIn }, { l: t('gainHor', { n: H }), f: (x) => (has(x.gain) ? Es(x.gain) : '—'), cls: (x) => sg(x.gain) }], A.filter((x) => has(x.ter)))),
    card('cout-env', t('altEnvTitle'), t('altEnvSub'), table([{ l: t('envelope'), f: (e) => e.name }, { l: t('value'), f: (e) => E0(e.value) }, { l: t('envFeeS'), f: (e) => P2(e.fee) }, { l: t('altEnvFee') + ' (%)', f: altEnvIn }, { l: t('gainHor', { n: H }), f: (e) => (has(e.gain) ? Es(e.gain) : '—'), cls: (e) => sg(e.gain) }], EA)),
    card('inc-annees', t('iYears'), t('iYearsSub'), table([{ l: t('year'), f: (r) => String(r.y) }, { l: t('fees'), f: (r) => E0(r.fees) }, { l: t('taxes'), f: (r) => E0(r.taxes) }, { l: t('costPct'), f: (r) => (r.avgCap ? P2((r.fees + r.taxes) / r.avgCap) : '—') }], S.res.income.years)));
}

// ===== Enveloppes : type, impôt à la sortie, plafonds =====
function envPage(p) {
  const C = cfg(), envs = enveloppes(), inv = envs.filter((e) => e.value > 0.5 || e.paid > 0.5);
  const psel = el('select', { 'aria-label': t('country') }, ...[['FR', 'France'], ['DE', 'Deutschland'], ['XX', t('otherCountry')]].map(([v, n]) => el('option', { value: v, text: n }))); psel.value = pays();
  psel.addEventListener('change', () => { C.pays = psel.value; saveCfg(); rendu(); });
  const ab = pays() === 'FR' ? el('label', {}, el('span', { text: t('abatt') }), numIn(C.abatt ?? 4600, (v) => { C.abatt = has(v) ? v : 4600; saveCfg(); }, { step: 100, style: 'width:110px' })) : null;
  const typeSel = (e) => { const s = el('select', { 'aria-label': t('envType') + ' ' + e.name }, ...ENVT.map((k) => el('option', { value: k, text: t('envT.' + k) }))); s.value = e.type; s.addEventListener('change', () => { (C.env[e.key] ||= {}).type = s.value; delete C.env[e.key].rate; saveCfg(); rendu(); }); return s; };
  const rateIn = (e) => numIn(has((C.env[e.key] || {}).rate) ? C.env[e.key].rate : null, (v) => { const c = (C.env[e.key] ||= {}); if (has(v)) c.rate = v; else delete c.rate; saveCfg(); }, { step: 0.1, style: 'width:76px;text-align:right', ph: nf({ maximumFractionDigits: 3 }).format(e.auto), label: t('rateCol') + ' ' + e.name });
  const feeIn = (e) => numIn(has((C.env[e.key] || {}).fee) ? C.env[e.key].fee : has(e.fee) ? +(e.fee * 100).toFixed(3) : null, (v) => { const c = (C.env[e.key] ||= {}); if (has(v)) c.fee = v; else delete c.fee; saveCfg(); }, { step: 0.05, style: 'width:76px;text-align:right', label: t('envFee') + ' ' + e.name });
  const val = inv.reduce((a, e) => a + e.value, 0), gain = inv.reduce((a, e) => a + Math.max(0, e.gain), 0), tax = inv.reduce((a, e) => a + e.tax, 0);
  const w = inv.filter((e) => !e.cash && e.value > 0), wv = w.reduce((a, e) => a + e.value, 0), lt = wv ? w.reduce((a, e) => a + e.value * e.rateLT, 0) / wv : 0;
  const a3 = el('div', { class: 'pie' });
  p.replaceChildren(
    el('div', { class: 'ctl', style: 'border:0;padding:0' }, el('label', {}, el('span', { text: t('country') }), psel), ab),
    el('div', { class: 'kpis' }, kpi(t('envVal'), E0(val), ''), kpi(t('envGain'), E0(gain), sg(gain)), kpi(t('envTaxNow'), E0(tax), tax > 0.5 ? 'bad' : '', t('envTaxNowC')), kpi(t('envNet'), E0(val - tax), '', t('envLtC', { r: pc(lt) }))),
    card('env-table', t('envTitle'), t('envSub'), table([
      { l: t('envelope'), f: (e) => e.name }, { l: t('envType'), f: typeSel },
      { l: t('opened'), f: (e) => el('span', {}, D(e.from), el('small', { text: t('years', { n: nf({ maximumFractionDigits: 1 }).format(e.ans) }) })) },
      { l: t('paidNet'), f: (e) => E0(e.paid) }, { l: t('value'), f: (e) => E0(e.value) }, { l: t('gain'), f: (e) => Es(e.gain), cls: (e) => sg(e.gain) },
      { l: t('rateCol'), f: rateIn }, { l: t('taxNow'), f: (e) => E0(e.tax) }, { l: t('envFee'), f: (e) => (e.cash ? '—' : feeIn(e)) },
      { l: t('roomCol'), f: (e) => (e.room === Infinity ? '—' : E0(e.room)), cls: (e) => (e.room !== Infinity && e.room < 0.5 ? 'bad' : '') }], inv)),
    el('p', { class: 'sub', style: 'margin:0', text: t('envRules.' + pays()) }),
    card('patrimoine-env', t('cWealth'), t('cWealthSub'), a3));
  const ev = envs.filter((e) => e.value > 0.5).sort((a, b) => b.value - a.value), tw = ev.reduce((a, e) => a + e.value, 0);
  pie(a3, ev.map((e, i) => ({ n: e.name, v: e.value, p: e.value / tw, e: E0(e.value), c: COL[i % 6] })), t('cWealth'));
}

// ===== Backtest : actuelle, cible, référence, personnalisée =====
function initBt() {
  const r = S.res, held = r.positions.filter((x) => x.sec && S.data.secs.find((s) => s.id === x.sec).prices.length > 1);
  const agg = new Map(); held.forEach((x) => agg.set(x.sec, (agg.get(x.sec) || 0) + x.value));
  const top = [...agg].sort((a, b) => b[1] - a[1]).slice(0, 4), tot = top.reduce((a, x) => a + x[1], 0) || 1;
  S.bt = { show: { cur: true, tgt: true, ref: true, cus: false }, rows: top.map(([id, v]) => ({ id, w: Math.round((v / tot) * 100), fee: 0, order: 0 })), initial: 10000, monthly: 0, rebal: 'year', from: '' };
  if (!S.bt.rows.length && priced().length) S.bt.rows = [{ id: priced()[0].id, w: 100, fee: 0, order: 0 }];
}
function poidsBt() {
  const M = modele(), ok = (id) => (S.data.secs.find((s) => s.id === id)?.prices.length || 0) > 1;
  const agg = new Map(); for (const x of lignesCout()) { const o = agg.get(x.sec) || agg.set(x.sec, { v: 0, c: 0 }).get(x.sec); o.v += x.value; o.c += x.value * x.c; }
  const feeOf = (id) => { const o = agg.get(id); if (o && o.v) return (o.c / o.v) * 100; const tr = terOf(id); return has(tr) ? tr * 100 : 0; };
  const src = M.tx ? M.pieces : S.res.positions.filter((x) => x.sec).map((x) => ({ sec: x.sec, value: x.value }));
  const cv = new Map(); for (const q of src) if (ok(q.sec) && q.value > 0) cv.set(q.sec, (cv.get(q.sec) || 0) + q.value);
  const cur = [...cv].map(([id, v]) => ({ id, w: v, fee: feeOf(id), order: 0 }));
  let tgt = null; const miss = [];
  if (M.tx && M.anyT) {
    const m = new Map();
    M.rows.forEach((x, i) => { const tt = M.tw[i]; if (tt <= 0) return;
      const pv = new Map(); for (const q of M.pieces) if (q.cls === x.id && ok(q.sec) && q.value > 0) pv.set(q.sec, (pv.get(q.sec) || 0) + q.value);
      let s = [...pv.values()].reduce((a, b) => a + b, 0);
      if (!s) { const c = [...M.members].find(([id, cl]) => cl.some(([k]) => k === x.id) && ok(id)); if (c) { pv.set(c[0], 1); s = 1; } }
      if (!s) { miss.push(x.name); return; }
      for (const [id, v] of pv) m.set(id, (m.get(id) || 0) + (tt * v) / s); });
    tgt = [...m].map(([id, w]) => ({ id, w, fee: feeOf(id), order: 0 }));
  }
  // titre à l'historique court : remplacé par un titre du fichier à la même exposition (corrélation ≥ 0,95) et à l'historique plus long
  const proxy = new Map(), sub = (rows) => { if (!rows) return rows; const m = new Map(); for (const r of rows) { const pr = proxyOf(r.id); if (pr) proxy.set(r.id, pr); const id = pr ? pr.id : r.id, o = m.get(id); if (o) o.w += r.w; else m.set(id, { ...r, id, orig: pr ? r.id : null }); } return [...m.values()]; };
  // titres trop récents : leur poids passe aux autres titres de la même poche, pour tester sur une période plus longue
  const pocketOf = new Map(); { const best = new Map(); for (const q of M.pieces) if (q.value > (best.get(q.sec) || 0)) { best.set(q.sec, q.value); pocketOf.set(q.sec, q.cls); } }
  const first = (id) => { const s = S.data.secs.find((x) => x.id === id); return s && s.prices.length ? s.prices[0][0] : Infinity; };
  const C = sub(cur), Tg = sub(tgt), B = S.bt;
  if (!B.excl) { B.excl = new Set(); for (const rows of [Tg, C].filter(Boolean)) for (let k = 0; k < 8; k++) {
      const live = rows.filter((r) => !B.excl.has(r.id)); if (live.length < 2) break;
      const late = live.reduce((a, r) => (first(r.id) > first(a.id) ? r : a)), sib = live.filter((r) => r !== late && pocketOf.get(r.id) === pocketOf.get(late.id));
      const rest = live.filter((r) => r !== late), gain = first(late.id) - Math.max(...rest.map((r) => first(r.id)));
      if (!sib.length || !pocketOf.has(late.id) || gain < 365) break; B.excl.add(late.id); } }
  const ex = (rows) => { if (!rows) return rows; const out = rows.filter((r) => !B.excl.has(r.id)).map((r) => ({ ...r }));
    for (const r of rows.filter((x) => B.excl.has(x.id))) { const sib = out.filter((x) => pocketOf.get(x.id) === pocketOf.get(r.id)), s = sib.reduce((a, x) => a + x.w, 0); if (s > 0) for (const x of sib) x.w += (r.w * x.w) / s; }
    return out.length ? out : rows; };
  const all = [...new Map([...(C || []), ...(Tg || [])].map((r) => [r.id, r])).keys()].map((id) => ({ id, name: S.data.secs.find((x) => x.id === id).name, from: first(id), pocket: pocketOf.get(id) }));
  return { cur: ex(C), tgt: ex(Tg), miss, feeOf, proxy, all };
}
function proxyOf(id) {
  S.proxy ||= new Map(); if (S.proxy.has(id)) return S.proxy.get(id);
  S.shortH ||= new Map(); const hs = (x) => { if (!S.shortH.has(x)) S.shortH.set(x, Engine.secHist(S.data, x, 120)); return S.shortH.get(x); };
  const a = hs(id); let best = null;
  if (a) for (const s of S.data.secs) { if (s.id === id || s.prices.length < 2) continue; const b = hs(s.id); if (!b || b.from > a.from - 180 || b.to < a.to - 10 || (best && b.from >= best.from)) continue;
    const r = Engine.histCorr(a, b, 16); if (has(r) && r >= 0.95) best = { id: s.id, name: s.name, from: b.from, rho: r }; }
  S.proxy.set(id, best); return best;
}
function btest(p) {
  const B = S.bt, secs = [...priced()].sort((a, b) => a.name.localeCompare(b.name, loc())), W = poidsBt(), bn = benchShort();
  const num = (v, on, a = {}) => numIn(v, (x) => on(Math.max(0, x || 0)), a);
  const secSel = (v, on) => { const s = el('select', {}, ...secs.map((x) => el('option', { value: x.id, text: x.name }))); s.value = v; s.addEventListener('change', () => { on(s.value); rendu(); }); return s; };
  const defs = [['cur', t('btCur'), 'var(--acc)', W.cur], ['tgt', t('btTgt'), 'var(--ok)', W.tgt], ['ref', bn ? t('btRef', { b: bn }) : t('btRefNone'), 'var(--c2)', S.benchId ? [{ id: S.benchId, w: 1, fee: has(terOf(S.benchId)) ? terOf(S.benchId) * 100 : 0, order: 0 }] : null], ['cus', t('btCus'), 'var(--c3)', B.rows.filter((r) => r.w > 0)]];
  const chips = el('div', { class: 'chips' }, ...defs.map(([k, n, c, rows]) => { const i = el('input', { type: 'checkbox', checked: !!B.show[k] && !!rows && rows.length > 0, disabled: !rows || (!rows.length && k !== 'cus') }); i.addEventListener('change', () => { B.show[k] = i.checked; rendu(); }); return el('label', { class: 'chip' }, i, el('i', { class: 'sw', style: 'background:' + c }), n); }));
  const yearsAvail = []; { const y0 = new Date(Math.min(...secs.map((s) => (s.prices[0] ? s.prices[0][0] : Infinity))) * 864e5).getUTCFullYear(), y1 = new Date(S.res.dEnd * 864e5).getUTCFullYear(); for (let y = Math.max(y0 + 1, y1 - 30); y <= y1; y++) yearsAvail.push(y); }
  const from = el('select', {}, el('option', { value: '', text: t('btEarliest') }), ...yearsAvail.map((y) => el('option', { value: String(y), text: t('january') + y }))); from.value = B.from; from.addEventListener('change', () => { B.from = from.value; rendu(); });
  const reb = el('select', {}, el('option', { value: 'month', text: t('rebMonth') }), el('option', { value: 'year', text: t('rebYear') }), el('option', { value: 'flows', text: t('rebFlows') })); reb.value = B.rebal; reb.addEventListener('change', () => { B.rebal = reb.value; rendu(); });
  const custom = B.show.cus ? el('div', { class: 'rows' }, ...B.rows.map((r, i) => el('div', { class: 'row' },
    el('label', {}, t('btSec'), secSel(r.id, (v) => { r.id = v; })), el('label', {}, t('btW'), num(r.w, (v) => { r.w = v; }, { step: 1 })), el('label', {}, t('btFee'), num(r.fee, (v) => { r.fee = v; }, { step: 0.05 })), el('label', {}, t('btOrder'), num(r.order, (v) => { r.order = v; }, { step: 0.05 })),
    el('button', { type: 'button', class: 'x', 'aria-label': t('btRemove'), text: '×', onclick: () => { B.rows.splice(i, 1); rendu(); } }))),
    el('div', {}, el('button', { type: 'button', class: 'add', text: '+ ' + t('btAdd'), onclick: () => { const used = new Set(B.rows.map((x) => x.id)); const s = secs.find((x) => !used.has(x.id)) || secs[0]; if (s) B.rows.push({ id: s.id, w: 10, fee: 0, order: 0 }); rendu(); } }))) : null;
  const setup = el('section', { class: 'card bt', id: 'bt-setup' }, el('h2', { text: t('btSetup') }), el('p', { class: 'sub', text: t('btSub2') }), chips, custom,
    el('div', { class: 'ctl', style: 'border:0;padding-bottom:0' }, el('label', {}, t('btInit'), num(B.initial, (v) => { B.initial = v; }, { step: 1000, style: 'width:140px' })), el('label', {}, t('btMonthly'), num(B.monthly, (v) => { B.monthly = v; }, { step: 100, style: 'width:140px' })), el('label', {}, t('btRebal'), reb), el('label', {}, t('btFrom'), from)),
    W.all.length > 1 ? el('details', { class: 'more', style: 'margin-top:12px', open: B.openList || null, ontoggle: (e) => { B.openList = e.target.open; } }, el('summary', { text: t('btSecs', { n: W.all.filter((x) => B.excl.has(x.id)).length }) }), el('p', { class: 'sub', text: t('btSecsSub') }),
      table([{ l: '', f: (x) => { const c = el('input', { type: 'checkbox', checked: !B.excl.has(x.id), 'aria-label': x.name }); c.addEventListener('change', () => { if (c.checked) B.excl.delete(x.id); else B.excl.add(x.id); rendu(); }); return c; } }, { l: t('btSec'), f: (x) => x.name }, { l: t('btSince'), f: (x) => D(x.from) }], [...W.all].sort((a, b) => b.from - a.from))) : null,
    W.miss.length && B.show.tgt ? el('p', { class: 'sub bad', style: 'margin:10px 0 0', text: t('btMiss', { n: W.miss.join(', ') }) }) : null);
  const P = defs.filter(([k, , , rows]) => B.show[k] && rows && rows.length);
  if (!P.length) { p.replaceChildren(setup, el('p', { class: 'mut', text: t('btPick') })); return; }
  const o = { initial: B.initial, monthly: B.monthly, rebal: B.rebal === 'flows' ? 'none' : B.rebal, from: B.from ? Math.floor(Date.UTC(+B.from, 0, 1) / 864e5) : null, rfMode: S.rf, rfFixed: S.rfFixed };
  let R = P.map(([k, n, c, rows]) => ({ k, n, c, rows, res: Engine.backtest(S.data, rows, {}, o) }));
  const good = R.filter((x) => x.res && !x.res.err);
  if (good.length > 1) { const d0 = Math.max(...good.map((x) => x.res.d0)); if (good.some((x) => x.res.d0 < d0)) R = R.map((x) => (x.res && !x.res.err ? { ...x, res: Engine.backtest(S.data, x.rows, {}, { ...o, from: d0 }) } : x)); }
  const bad = R.filter((x) => !x.res || x.res.err), ok = R.filter((x) => x.res && !x.res.err);
  const errs = bad.map((x) => el('p', { class: 'bad', text: x.n + ' : ' + (x.res && x.res.err === 'noprices' ? t('btErrPrices', { n: x.res.name }) : t('btErrShort')) }));
  if (!ok.length) { p.replaceChildren(setup, ...errs); return; }
  const d1 = Math.min(...ok.map((x) => x.res.d1)), d0 = ok[0].res.d0, n = d1 - d0, yrs = n / 365.25;
  const maps = ok.map((x) => new Map(x.res.curve.map((r) => [r.d, r.a]))), curve = ok[0].res.curve.filter((r) => r.d <= d1).map((r) => ({ d: r.d, ...Object.fromEntries(ok.map((x, i) => [x.k, maps[i].get(r.d) ?? null])) }));
  const ks = ok.map((x) => ({ k: x.k, n: x.n, c: x.c })).reverse(), c1 = el('div', { class: 'ch' }), c2 = el('div', { class: 'ch' });
  const ys = [...new Set(ok.flatMap((x) => x.res.years.map((y) => y.y)))].sort();
  const yr = ys.map((y) => ({ y, ...Object.fromEntries(ok.map((x) => [x.k, (x.res.years.find((z) => z.y === y) || {}).a])) }));
  const nameOf = (id) => S.data.secs.find((s) => s.id === id).name;
  const comp2 = ok.filter((x) => x.k === 'cur' || x.k === 'tgt').map((x) => { const tw = x.rows.reduce((a, r) => a + r.w, 0); return { x, rows: x.rows.map((r) => ({ name: nameOf(r.id), w: r.w / tw, fee: r.fee, orig: [...W.proxy].filter(([, p]) => p.id === r.id).map(([o]) => nameOf(o)) })).sort((a, b) => b.w - a.w) }; });
  p.replaceChildren(setup, ...errs,
    el('p', { style: 'margin:0;font-size:17px', text: t('btPeriod', { a: D(d0), b: D(d1), n: yrs >= 2 ? t('years', { n: nf({ maximumFractionDigits: 1 }).format(yrs) }) : t('monthsN', { n: Math.round(n / 30.44) }) }) + (yrs < 5 ? t('btShortWarn') : '') }),
    card('bt-kpi', t('btCompare'), t('btCompareSub'), table([{ l: '', f: (x) => el('span', { class: 'sw-n' }, el('i', { class: 'sw', style: 'background:' + x.c }), x.n) }, { l: t('bReturn'), f: (x) => Ps(has(x.res.a.perfAn) ? x.res.a.perfAn : x.res.a.perf), cls: (x) => sg(x.res.a.perf) }, { l: t('rVol'), f: (x) => P1(x.res.a.vol) }, { l: t('rSharpe'), f: (x) => F2(x.res.a.sharpe) }, { l: t('rDd'), f: (x) => P1(x.res.a.dd) }, { l: t('bEnd'), f: (x) => E0(x.res.a.end) }, { l: t('bPaidS'), f: (x) => E0(x.res.a.verse) }, { l: t('fees'), f: (x) => E0(x.res.a.fees) }], ok)),
    card('bt-courbe', t('cIdx'), null, legend(...ok.map((x) => [x.n, x.c])), c1),
    el('div', { class: 'two' }, card('bt-baisse', t('cDd'), null, c2), card('bt-annees', t('cYears'), null, table([{ l: t('year'), f: (r) => r.y }, ...ok.map((x) => ({ l: x.n, f: (r) => Ps(r[x.k]), cls: (r) => sg(r[x.k]) }))], yr))),
    ...comp2.map(({ x, rows }) => card('bt-poids-' + x.k, t('btWeightsOf', { n: x.n }), null, table([{ l: t('btSec'), f: (r) => el('span', {}, r.name, r.orig.length ? el('small', { text: t('btProxy', { n: r.orig.join(', ') }) }) : null) }, { l: t('weight'), f: (r) => P1(r.w) }, { l: t('totalYr'), f: (r) => P2(r.fee / 100) }], rows))));
  lines(c1, curve, ks, { fmt: F2, tick: (v) => nf({ maximumFractionDigits: 0 }).format(v), aria: t('cIdx') });
  const hi = {}; lines(c2, curve.map((r) => ({ d: r.d, ...Object.fromEntries(ok.map((x) => { const v = r[x.k]; if (!has(v)) return [x.k, null]; hi[x.k] = Math.max(hi[x.k] || 0, v); return [x.k, v / hi[x.k] - 1]; })) })), ks, { top0: true, fmt: P1, tick: (v) => nf({ style: 'percent', maximumFractionDigits: 0 }).format(v), aria: t('cDd') });
}

// ===== Projection : hypothèses tirées de l'allocation cible =====
function histDe(id) { S.hist ||= new Map(); if (!S.hist.has(id)) S.hist.set(id, Engine.secHist(S.data, id)); return S.hist.get(id); }
function hypoAlloc() {
  const M = modele(); if (!M.tx || !M.anyT) return null;
  const o = S.pj, cls = M.rows.map((x, i) => ({ id: x.id, name: x.name, t: M.tw[i] })).filter((x) => x.t > 0);
  for (const c of cls) {
    let best = null; for (const [id, cl] of M.members) if (cl.some(([k]) => k === c.id)) { const h = histDe(id); if (h && (!best || h.yrs > best.yrs)) best = h; }
    c.h = best; c.def = best ? (best.yrs * best.ret + 20 * (o.mu / 100)) / (best.yrs + 20) : o.mu / 100; c.ret = has(o.mus[c.id]) ? o.mus[c.id] / 100 : c.def; c.vol = has(o.sig[c.id]) ? o.sig[c.id] / 100 : best ? best.vol : null;
  }
  if (cls.some((c) => !has(c.ret) || !has(c.vol))) return { cls, err: true };
  let mu = 0, v2 = 0;
  cls.forEach((a, i) => { mu += a.t * (a.ret + (a.vol * a.vol) / 2); cls.forEach((b, j) => { const rho = i === j ? 1 : a.h && b.h ? Engine.histCorr(a.h, b.h) ?? 0.5 : 0.5; v2 += a.t * b.t * rho * a.vol * b.vol; }); });
  return { cls, mu, sigma: Math.sqrt(Math.max(0, v2)) };
}
function coutMoyen() { const L = lignesCout(), v = L.reduce((a, x) => a + x.value, 0); return v ? L.reduce((a, x) => a + x.value * x.c, 0) / v : 0; }
function impotMoyen() { const w = enveloppes().filter((e) => !e.cash && e.included && e.value > 0), v = w.reduce((a, e) => a + e.value, 0); return { rate: v ? w.reduce((a, e) => a + e.value * e.rateLT, 0) / v : 0, basis: v ? w.reduce((a, e) => a + Math.min(e.value, Math.max(0, e.paid)), 0) / v : 1 }; }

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
