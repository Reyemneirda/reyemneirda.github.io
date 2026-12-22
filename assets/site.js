/* Adrien Meyer — portfolio. No dependencies.
 * - i18n: English lives in the HTML; FR and HE are below.
 *   data-i18n="key"        -> text swapped
 *   data-i18n-html="key"   -> markup swapped (only <em>, from the static strings below)
 *   data-i18n-attr="attr:key;..." -> attributes swapped
 * - Theme: follows the system by default; the toggle stores an override in
 *   localStorage and mirrors it in <meta name="color-scheme">.
 */

const I18N = {
  fr: {
    metaTitle: "Adrien Meyer — Développeur Full-Stack & IA senior, Tel-Aviv",
    metaDesc: "Adrien Meyer, développeur full-stack et IA senior à Tel-Aviv. 8 ans d'expérience en Node.js, TypeScript, React et NestJS. Je construis des produits IA : des agents vocaux LLM qui décrochent le téléphone (Maregie.ai) et VisiShop. Disponible à partir de janvier 2027.",
    skip: "Aller au contenu",
    langLabel: "Langue",
    navLabel: "Navigation principale",
    toDark: "Mode nuit",
    toLight: "Mode jour",
    stripRole: "Développeur full-stack & IA senior",
    stripPlace: "Tel-Aviv, Israël",
    navWork: "Travaux",
    navExperience: "Parcours",
    navToolbox: "Outils",
    navContact: "Contact",
    cv: "CV (PDF)",
    h1: "Je construis des logiciels qui <em>décrochent le téléphone</em> et <em>remplissent des paniers</em>.",
    lede: "Développeur full-stack senior, huit ans à livrer des produits, de la base de données jusqu'au dernier pixel. Chez JD Solutions, je pilote Maregie.ai, des agents IA qui passent et reçoivent de vrais appels téléphoniques. À côté, j'ai construit VisiShop, un projet IA personnel qui transforme les vidéos en paniers d'achat.",
    briefTitle: "En bref",
    bStatus: "Statut",
    bStatusV: "Disponible à partir du 14 janvier · CDI",
    bBased: "Basé en",
    bBasedV: "Tel-Aviv · hybride ou remote",
    bLangs: "Langues",
    bLangsV: "Français, anglais, hébreu",
    bWrite: "M'écrire",
    workTitle: "Travaux choisis",
    workNote: "Le produit IA que je pilote au travail, et un projet IA personnel. Les deux sont en ligne.",
    today: "aujourd'hui",
    visiRole: "Projet personnel",
    visiStand: "Des vidéos de créateurs aux paniers d'achat.",
    context: "Contexte",
    built: "Ce que j'ai construit",
    visiContext:
      "Les créateurs montrent des dizaines de produits dans leurs vidéos, sans moyen simple pour leur audience de les acheter. VisiShop transforme chaque vidéo en panier d'achat affilié : le créateur colle un lien, la plateforme fait le reste, et il touche une commission sur chaque vente.",
    vh1: "Un moteur de correspondance, SmartMatch : recherche vectorielle pgvector, cascade par mots-clés et re-ranking GPT sur plusieurs catalogues fournisseurs.",
    vh2: "Un pipeline vidéo asynchrone sur files BullMQ : ingestion, transcription Deepgram, extraction des produits avec OpenAI et suivi du coût de chaque analyse.",
    vh3: "Une API publique pour développeurs avec SDK TypeScript typé et documentation OpenAPI, plus la facturation Stripe.",
    vs1: "Vidéo",
    vs1t: "téléchargement, Cloudinary",
    vs2: "Transcription",
    vs3: "Détection des produits",
    vs5: "Panier d'achat",
    vs5t: "liens affiliés",
    fig1: "Fig. 1",
    fig1c: "De la vidéo au panier.",
    visit: "Voir le site",
    apiDocs: "Documentation de l'API",
    mrgStand: "Des agents téléphoniques IA qui appellent, qualifient et prennent rendez-vous, jour et nuit.",
    mrgContext:
      "Rappeler chaque prospect, le qualifier, fixer un rendez-vous : un travail répétitif, rarement fait assez vite. Maregie.ai le confie à des agents vocaux IA qui appellent, écoutent, répondent et prennent rendez-vous 24h/24, en appels entrants comme sortants.",
    mh1: "Le monorepo Next.js + NestJS, conçu from scratch : campagnes, contacts, agendas, équipes, crédits et abonnements Stripe & PayPal.",
    mh2: "Un moteur d'appels temps réel sur Asterisk (ARI) et SIP/Telnyx : transcription en streaming (Deepgram, Google), dialogue avec OpenAI, voix ElevenLabs et transfert vers un humain. Environ 850 ms de temps de réponse médian sur des appels de test.",
    mh3: "Une application HubSpot, une API publique et un widget intégrable ; des tableaux de bord d'appels en direct via Socket.io ; CI/CD GitLab + Docker.",
    ms1: "Appel",
    ms2: "Transcription",
    ms3: "Dialogue",
    ms4: "Voix",
    ms5: "Lead & rendez-vous",
    fig2: "Fig. 2",
    fig2c: "Anatomie d'un appel.",
    otherTitle: "Autres travaux",
    oss: "open source",
    spDesc:
      "Bibliothèque JavaScript légère pour des effets de parallaxe multi-couches qui réagissent au scroll et à la souris, inspirée des jeux vidéo 2D classiques.",
    demo2d: "Démo 2D",
    demo3d: "Démo 3D",
    abDesc:
      "Boutique Shopify headless en Next.js pour une chaîne de restaurants, optimisée pour la vitesse, les données structurées et le SEO.",
    demo: "Démo",
    phDesc:
      "Site d'une pharmacie, pensé pour le SEO local, avec formulaire de contact sécurisé et lien vers la pharmacie de garde.",
    site: "Site",
    expTitle: "Parcours",
    expNote: "Huit ans, du freelance Rails aux agents vocaux IA.",
    roleSenior: "Développeur full-stack senior",
    jd: "Conception et développement de Maregie.ai de bout en bout : monorepo Next.js/NestJS, agents vocaux IA sur une stack téléphonique temps réel, CI/CD GitLab + Docker vers plusieurs environnements.",
    mz: "Plus de 10 web parts SharePoint (React, TypeScript, Node.js, C#) et un outil interne de création de contenu par IA générative ; déploiements Azure accélérés.",
    bl: "Automatisation de la facturation et des paiements, et fonctionnalités d'interaction temps réel pour le live streaming.",
    roleCto: "Développeur, puis CTO",
    ic: "Promu CTO en quatre mois ; MVP construit de zéro, pilotage du passage de l'équipe en agile et création d'un éditeur de microsites en glisser-déposer.",
    freelance: "Freelance",
    roleFreelance: "Développeur full-stack & iOS",
    fl: "E-commerce pour une chaîne de fleuristes (Rails + React, paiement Tranzila), un agrégateur de bons plans géolocalisé et une app iOS de réalité augmentée (ARKit).",
    eduTitle: "Formation",
    eduDI: "Développement web full-stack & cloud (AWS, Azure)",
    eduIAFName: "Armée de l'air israélienne",
    eduIAF: "Analyste données & finance",
    eduRUName: "Université Reichman",
    eduRU: "Licence de gestion, filière finance",
    toolsTitle: "Outils",
    toolsNote: "Ce que j'utilise, couche par couche.",
    tAI: "IA & LLM",
    tAIv: "API OpenAI, embeddings et pgvector, re-ranking, agents vocaux avec Deepgram et ElevenLabs, prompt engineering.",
    tFrontv: "React, Next.js, TypeScript, Vite, Tailwind, Zustand ; accessibilité et SEO.",
    tBackv: "NestJS, Node.js, Ruby on Rails, C# ; REST et OpenAPI, WebSockets, BullMQ.",
    tData: "Données",
    tTel: "Téléphonie & temps réel",
    contactTitle: "Parlons de <em>votre</em> projet.",
    contactSub:
      "Mission freelance, CDI ou simple idée à creuser : écrivez-moi quelques lignes, je vous réponds rapidement.",
    colophon: "Composé en Instrument Serif, Newsreader et IBM Plex Mono. HTML & CSS écrits à la main.",
    eduTeachName: "Enseignement",
    eduTeach: "Professeur de programmation à Webschool (Node.js) et à Developers Institute",
    mrgShotAlt: "Page d'accueil de Maregie.ai : des agents téléphoniques IA qui prospectent, qualifient et prennent rendez-vous, 24 h/24",
    mrgShotCap: "Le produit en ligne : maregie.ai.",
    visiShotAlt: "Page d'accueil de VisiShop avec l'écran de validation : un moment de vidéo associé à un produit du catalogue",
    visiShotSrc: "assets/work/visishop-fr.webp",
    visiShotCap: "Validation des produits dans VisiShop : un moment de vidéo associé à un produit du catalogue.",
    navBlog: "Blog",
    blogTitle: "Carnet",
    blogNote: "Notes sur ce que je construis et ce que j'apprends en chemin.",
    blogEmpty: "Pas encore d'article. Revenez bientôt.",
    blogBack: "Tous les articles",
    blogFeed: "Flux RSS",
  },

  he: {
    metaTitle: "אדריאן מאייר — מפתח Full-Stack ו-AI בכיר, תל אביב",
    metaDesc: "אדריאן מאייר, מפתח Full-Stack ו-AI בכיר בתל אביב. 8 שנות ניסיון ב-Node.js, TypeScript, React ו-NestJS. אני בונה מוצרי AI: סוכני קול מבוססי LLM שעונים לטלפון (Maregie.ai) ואת VisiShop. זמין מינואר 2027.",
    skip: "דלג לתוכן",
    langLabel: "שפה",
    navLabel: "ניווט ראשי",
    toDark: "מצב לילה",
    toLight: "מצב יום",
    stripRole: "מפתח Full-Stack ו-AI בכיר",
    stripPlace: "תל אביב, ישראל",
    name: "אדריאן מאייר",
    navWork: "עבודות",
    navExperience: "ניסיון",
    navToolbox: "כלים",
    navContact: "צור קשר",
    cv: "קורות חיים (PDF)",
    h1: "אני בונה תוכנה ש<em>עונה לטלפון</em> ו<em>ממלאת עגלות קנייה</em>.",
    lede: "מפתח Full-Stack בכיר, שמונה שנים של בניית מוצרים, ממסד הנתונים ועד הפיקסל האחרון. ב-JD Solutions אני מוביל את Maregie.ai, סוכני AI שמבצעים ומקבלים שיחות טלפון אמיתיות. בנוסף בניתי את VisiShop, פרויקט AI אישי שהופך סרטונים לעגלות קנייה.",
    briefTitle: "בקצרה",
    bStatus: "סטטוס",
    bStatusV: "זמין מ-14 בינואר · משרה מלאה",
    bBased: "מיקום",
    bBasedV: "תל אביב · היברידי או מרחוק",
    bLangs: "שפות",
    bLangsV: "צרפתית, אנגלית, עברית",
    bWrite: "כתבו לי",
    workTitle: "עבודות נבחרות",
    workNote: "מוצר ה-AI שאני מוביל בעבודה, ופרויקט AI אישי. שניהם באוויר.",
    today: "היום",
    visiRole: "פרויקט אישי",
    visiStand: "מסרטונים של יוצרי תוכן לעגלות קנייה.",
    context: "רקע",
    built: "מה בניתי",
    visiContext:
      "יוצרי תוכן מציגים עשרות מוצרים בסרטונים שלהם, אבל לקהל אין דרך פשוטה לקנות אותם. VisiShop הופכת כל סרטון לעגלת קנייה של תוכנית שותפים: היוצר מדביק קישור, הפלטפורמה עושה את השאר, והוא מרוויח עמלה על כל מכירה.",
    vh1: "מנוע התאמה, SmartMatch: חיפוש וקטורי עם pgvector, מפל חיפוש לפי מילות מפתח ודירוג מחדש עם GPT על פני כמה קטלוגים של ספקים.",
    vh2: "צנרת וידאו אסינכרונית על תורי BullMQ: קליטה, תמלול עם Deepgram, חילוץ מוצרים עם OpenAI ומעקב עלויות לכל ניתוח.",
    vh3: "API ציבורי למפתחים עם SDK טיפוסי ב-TypeScript ותיעוד OpenAPI, וחיוב דרך Stripe.",
    vs1: "וידאו",
    vs1t: "הורדה, Cloudinary",
    vs2: "תמלול",
    vs3: "זיהוי מוצרים",
    vs5: "עגלת קנייה",
    vs5t: "קישורי שותפים",
    fig1: "איור 1",
    fig1c: "מהסרטון לעגלה.",
    visit: "לאתר",
    apiDocs: "תיעוד ה-API",
    mrgStand: "סוכני טלפון AI שמתקשרים, מסננים לידים וקובעים פגישות, מסביב לשעון.",
    mrgContext:
      "לחזור לכל ליד, לסנן אותו ולקבוע פגישה: עבודה שחוזרת על עצמה ולרוב לא נעשית מספיק מהר. Maregie.ai מעבירה אותה לסוכני קול AI שמתקשרים, מקשיבים, עונים וקובעים פגישות מסביב לשעון, בשיחות נכנסות ויוצאות.",
    mh1: "ה-monorepo ב-Next.js ו-NestJS, שתכננתי מאפס: קמפיינים, אנשי קשר, יומנים, צוותים, קרדיטים ומנויים דרך Stripe ו-PayPal.",
    mh2: "מנוע שיחות בזמן אמת על Asterisk ‏(ARI) ו-SIP/Telnyx: תמלול בסטרימינג (Deepgram, Google), דיאלוג עם OpenAI, קולות ElevenLabs והעברה לנציג אנושי. זמן תגובה חציוני של כ-850 מילישניות בשיחות בדיקה.",
    mh3: "אפליקציית HubSpot, ‏API ציבורי ווידג'ט להטמעה; דשבורדים של שיחות בזמן אמת עם Socket.io; ‏CI/CD עם GitLab ו-Docker.",
    ms1: "שיחת טלפון",
    ms2: "תמלול",
    ms3: "דיאלוג",
    ms4: "קול",
    ms5: "ליד ופגישה",
    fig2: "איור 2",
    fig2c: "האנטומיה של שיחה.",
    otherTitle: "עבודות נוספות",
    oss: "קוד פתוח",
    spDesc:
      "ספריית JavaScript קלה ליצירת אפקטי פרלקסה מרובי שכבות שמגיבים לגלילה ולעכבר, בהשראת משחקי וידאו דו-ממדיים קלאסיים.",
    demo2d: "דמו 2D",
    demo3d: "דמו 3D",
    abDesc: "חנות Shopify ‏headless ב-Next.js לרשת מסעדות, מותאמת למהירות, לנתונים מובנים ול-SEO.",
    demo: "דמו",
    phDesc: "אתר לבית מרקחת, בנוי ל-SEO מקומי, עם טופס יצירת קשר מאובטח וקישור לאיתור בית המרקחת התורן.",
    site: "אתר",
    expTitle: "ניסיון",
    expNote: "שמונה שנים, מפרילנס ב-Rails ועד סוכני קול AI.",
    roleSenior: "מפתח Full-Stack בכיר",
    jd: "פיתחתי את Maregie.ai מקצה לקצה: monorepo ב-Next.js/NestJS, סוכני קול AI על גבי תשתית טלפוניה בזמן אמת, ו-CI/CD עם GitLab ו-Docker לכמה סביבות.",
    mz: "פיתחתי יותר מ-10 רכיבי SharePoint ‏(React, TypeScript, Node.js, C#) וכלי פנימי ליצירת תוכן עם AI גנרטיבי, והאצתי את הפריסות ב-Azure.",
    bl: "אוטומציה של חיוב ותשלומים, ופיצ'רים אינטראקטיביים בזמן אמת לשידורים חיים.",
    roleCto: "מפתח, ואחר כך CTO",
    ic: "קודמתי ל-CTO תוך ארבעה חודשים; בניתי את ה-MVP מאפס, הובלתי את מעבר הצוות לעבודה אג'ילית ובניתי עורך מיקרו-אתרים בגרירה ושחרור.",
    freelance: "פרילנס",
    roleFreelance: "מפתח Full-Stack ו-iOS",
    fl: "חנות אונליין לרשת חנויות פרחים (Rails + React, סליקה עם Tranzila), אגרגטור דילים מבוסס מיקום, ואפליקציית מציאות רבודה ל-iOS ‏(ARKit).",
    eduTitle: "השכלה",
    eduDI: "פיתוח Full-Stack וענן (AWS, Azure)",
    eduIAFName: "חיל האוויר",
    eduIAF: "אנליסט נתונים ופיננסים",
    eduRUName: "אוניברסיטת רייכמן",
    eduRU: "תואר ראשון במנהל עסקים, התמחות במימון",
    toolsTitle: "ארגז כלים",
    toolsNote: "במה אני משתמש, שכבה אחר שכבה.",
    tAI: "AI ו-LLM",
    tAIv: "OpenAI API, ‏embeddings ו-pgvector, דירוג מחדש, סוכני קול עם Deepgram ו-ElevenLabs, הנדסת פרומפטים.",
    tFrontv: "React, Next.js, TypeScript, Vite, Tailwind, Zustand; נגישות ו-SEO.",
    tBackv: "NestJS, Node.js, Ruby on Rails, C#; ‏REST ו-OpenAPI, ‏WebSockets, ‏BullMQ.",
    tData: "נתונים",
    tTel: "טלפוניה וזמן אמת",
    contactTitle: "בואו נדבר על <em>הפרויקט שלכם</em>.",
    contactSub: "פרויקט פרילנס, משרה מלאה או סתם רעיון לבדוק: כתבו לי כמה שורות ואחזור אליכם בהקדם.",
    colophon: "הוקלד ב-Frank Ruhl Libre, ‏Instrument Serif ו-IBM Plex Mono. ‏HTML ו-CSS שנכתבו ביד.",
    eduTeachName: "הוראה",
    eduTeach: "לימדתי תכנות ב-Webschool ‏(Node.js) וב-Developers Institute",
    mrgShotAlt: "דף הבית של Maregie.ai: סוכני טלפון AI שמאתרים לקוחות, מסננים לידים וקובעים פגישות 24/7",
    mrgShotCap: "המוצר באוויר: maregie.ai.",
    visiShotAlt: "דף הבית של VisiShop עם מסך האישור: רגע מסרטון שהותאם למוצר מהקטלוג",
    visiShotCap: "אישור מוצרים ב-VisiShop: רגע מסרטון שהותאם למוצר מהקטלוג.",
    navBlog: "בלוג",
    blogTitle: "מחברת",
    blogNote: "רשימות על מה שאני בונה ומה שאני לומד בדרך.",
    blogEmpty: "עדיין אין פוסטים. חזרו בקרוב.",
    blogBack: "כל הפוסטים",
    blogFeed: "פיד RSS",
  },
};

const SUPPORTED = ["en", "fr", "he"];

function storageGet(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function storageSet(key, value) {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {}
}

/* ---------------- i18n ---------------- */

const textNodes = [...document.querySelectorAll("[data-i18n]")];
const htmlNodes = [...document.querySelectorAll("[data-i18n-html]")];
const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];
const clean = (s) => s.trim().replace(/\s+/g, " ");

// English = whatever is in the HTML.
const EN = {
  metaTitle: document.title,
  metaDesc: document.querySelector('meta[name="description"]').content,
};
for (const el of textNodes) EN[el.dataset.i18n] ??= clean(el.textContent);
for (const el of htmlNodes) EN[el.dataset.i18nHtml] ??= clean(el.innerHTML);
for (const el of attrNodes) {
  for (const pair of el.dataset.i18nAttr.split(";")) {
    const [attr, key] = pair.split(":");
    EN[key] ??= el.getAttribute(attr);
  }
}

function setLang(lang) {
  if (!SUPPORTED.includes(lang)) lang = "en";
  const dict = lang === "en" ? EN : { ...EN, ...I18N[lang] };
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "he" ? "rtl" : "ltr";

  // Blog pages keep their own title and description in every language.
  if (!root.hasAttribute("data-static-meta")) {
    document.title = dict.metaTitle;
    document.querySelector('meta[name="description"]').content = dict.metaDesc;
  }

  for (const el of textNodes) {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
  }
  // Static, trusted strings defined in this file (only <em> markup).
  for (const el of htmlNodes) {
    const value = dict[el.dataset.i18nHtml];
    if (value != null) el.innerHTML = value;
  }
  for (const el of attrNodes) {
    for (const pair of el.dataset.i18nAttr.split(";")) {
      const [attr, key] = pair.split(":");
      if (dict[key] != null) el.setAttribute(attr, dict[key]);
    }
  }
  for (const btn of document.querySelectorAll("[data-lang]")) {
    btn.setAttribute("aria-pressed", String(btn.dataset.lang === lang));
  }
}

function initialLang() {
  const fromUrl = new URLSearchParams(location.search).get("lang");
  if (SUPPORTED.includes(fromUrl)) return fromUrl;
  const stored = storageGet("lang");
  if (SUPPORTED.includes(stored)) return stored;
  for (const l of navigator.languages ?? [navigator.language]) {
    const short = (l || "").slice(0, 2).toLowerCase();
    if (short === "iw") return "he";
    if (SUPPORTED.includes(short)) return short;
  }
  return "en";
}

setLang(initialLang());

document.querySelector(".lang-switch").addEventListener("click", (event) => {
  const btn = event.target.closest("[data-lang]");
  if (!btn) return;
  storageSet("lang", btn.dataset.lang);
  setLang(btn.dataset.lang);
});

/* ---------------- Theme ---------------- */

const schemeMeta = document.querySelector('meta[name="color-scheme"]');
const systemDark = matchMedia("(prefers-color-scheme: dark)");

function renderedScheme() {
  const content = schemeMeta.content;
  if (content === "light" || content === "dark") return content;
  return systemDark.matches ? "dark" : "light";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
  const target = renderedScheme() === "dark" ? "light" : "dark";
  const system = systemDark.matches ? "dark" : "light";
  // Toggling back to the system scheme clears the override instead of pinning it.
  const stored = target === system ? null : target;
  storageSet("color-scheme", stored);
  schemeMeta.content = stored ?? "light dark";
});

addEventListener("storage", (event) => {
  if (event.key === "color-scheme") schemeMeta.content = event.newValue ?? "light dark";
  if (event.key === "lang" && event.newValue) setLang(event.newValue);
});

/* ---------------- Misc ---------------- */

document.getElementById("year").textContent = new Date().getFullYear();
