/* Adrien Meyer — portfolio. No dependencies.
 * - i18n: English lives in the HTML; FR and HE are below. Any element with
 *   data-i18n="key" gets its text swapped; data-i18n-attr="attr:key;..."
 *   swaps attributes.
 * - Theme: follows the system by default; the toggle stores an override in
 *   localStorage and mirrors it in <meta name="color-scheme">.
 */

const I18N = {
  fr: {
    metaTitle: "Adrien Meyer — Développeur Full-Stack Senior · Produits IA",
    metaDesc:
      "Adrien Meyer, développeur full-stack senior (TypeScript, Next.js, NestJS, Ruby on Rails). Je conçois et livre des SaaS propulsés par l'IA : agents vocaux (Maregie.ai) et commerce vidéo (VisiShop).",
    skip: "Aller au contenu",
    termLabel: "Résumé sous forme de terminal",
    navLabel: "Navigation principale",
    navWork: "Réalisations",
    navExperience: "Parcours",
    navSkills: "Compétences",
    navContact: "Contact",
    langLabel: "Langue",
    toDark: "Passer au thème sombre",
    toLight: "Passer au thème clair",
    cv: "CV",
    cvSr: "Télécharger mon CV (PDF)",
    badge: "Disponible pour missions freelance & CDI",
    eyebrowRole: "Développeur Full-Stack Senior",
    h1a: "Je conçois et livre des",
    h1b: "SaaS propulsés par l'IA",
    h1c: ", de bout en bout.",
    lead: "Des agents vocaux IA temps réel aux pipelines vidéo-vers-e-commerce : architecture, back-end, front-end et mise en production. Plus de 9 ans d'expérience avec TypeScript, React/Next.js, NestJS et Ruby on Rails.",
    ctaWork: "Voir mes réalisations",
    ctaContact: "Me contacter",
    statYears: "ans d'expérience",
    statProducts: "SaaS IA en production",
    statLangs: "langues de travail : FR · EN · HE",
    workKicker: "Réalisations",
    workTitle: "Ce que je construis en ce moment",
    workSub: "Deux produits IA en production, dont je conçois l'architecture et que je développe au quotidien.",
    viewGithub: "Voir mon GitHub",
    live: "En ligne",
    visiDate: "2025 — aujourd'hui",
    visiRole: "Lead developer",
    visiTagline: "Transforme les vidéos de créateurs en paniers d'achat.",
    visiDesc:
      "Un influenceur colle une vidéo ; VisiShop la transcrit, détecte chaque produit cité ou montré, le rapproche des catalogues affiliés et publie un panier qui génère des commissions.",
    pipeline: "Pipeline",
    vf1: "Vidéo",
    vf2: "Transcription",
    vf3: "Détection IA",
    vf5: "Panier d'achat",
    visit: "Voir le site",
    apiDocs: "Docs API",
    vh1: "Pipeline SmartMatch : recherche vectorielle pgvector, cascade par mots-clés et re-ranking GPT sur plus de 200 000 produits.",
    vh2: "Pipeline vidéo asynchrone sur files BullMQ : ingestion, transcription Deepgram, extraction des produits par OpenAI et suivi du coût de chaque analyse.",
    vh3: "API publique pour développeurs avec SDK TypeScript typé et documentation OpenAPI, facturation Stripe.",
    mrgDate: "2025 — aujourd'hui",
    mrgTagline: "Des agents téléphoniques IA qui appellent, qualifient les leads et prennent des rendez-vous, 24h/24.",
    mrgDesc:
      "Un CRM multi-entreprises où chaque client configure ses agents vocaux IA pour des campagnes entrantes et sortantes, suit chaque appel en direct et récupère transcriptions, leads et rendez-vous directement dans son pipeline commercial.",
    mf1: "Appel",
    mf2: "Transcription",
    mf4: "Voix de synthèse",
    mf5: "Lead & RDV dans le CRM",
    mh1: "Architecture du monorepo Next.js + NestJS from scratch : campagnes, contacts, agendas, équipes, crédits, abonnements Stripe & PayPal.",
    mh2: "Moteur d'appels temps réel sur Asterisk (ARI) et SIP/Telnyx : transcription en streaming (Deepgram, Google), dialogue OpenAI, voix ElevenLabs et transfert vers un humain.",
    mh3: "Application HubSpot, API publique et widget intégrable ; tableaux de bord d'appels en direct via Socket.io ; CI/CD GitLab + Docker.",
    moreTitle: "Autres projets",
    oss: "Open source",
    spDesc:
      "Bibliothèque JavaScript légère pour des effets de parallaxe multi-couches qui réagissent au scroll et à la souris, inspirée des jeux vidéo 2D classiques.",
    demo2d: "Démo 2D",
    demo3d: "Démo 3D",
    abTitle: "Au Bureau — boutique",
    abDesc:
      "Boutique Shopify headless en Next.js pour une chaîne de restaurants, optimisée pour la vitesse, les données structurées et le SEO.",
    demo: "Démo",
    phTitle: "Pharmacie Régionale",
    phDesc:
      "Site vitrine pour une pharmacie, optimisé pour le SEO local, avec formulaire de contact sécurisé et accès à la pharmacie de garde.",
    expKicker: "Parcours",
    expTitle: "Neuf ans à livrer des produits",
    today: "aujourd'hui",
    roleSenior: "Développeur Full-Stack Senior",
    jd: "Conception et développement de Maregie.ai de bout en bout : monorepo Next.js/NestJS, agents vocaux IA sur une stack téléphonique temps réel, CI/CD GitLab + Docker vers plusieurs environnements.",
    mz: "Plus de 10 web parts SharePoint (React, TypeScript, Node.js, C#) et un outil interne de création de contenu par IA générative ; déploiements Azure 30 % plus rapides et temps de résolution du support divisé par deux.",
    bl: "Automatisation de la facturation et des paiements (+30 % de conversion) et fonctionnalités d'interaction temps réel pour le live streaming (+45 % d'engagement).",
    roleCto: "Développeur, puis CTO",
    ic: "Promu CTO en six mois ; pilotage du passage de l'équipe en agile et création d'un éditeur de microsites en glisser-déposer.",
    freelance: "Freelance",
    roleFreelance: "Développeur full-stack & iOS",
    fl: "E-commerce pour une chaîne de fleuristes (Rails + React, paiement Tranzila), un agrégateur de bons plans géolocalisé et une app iOS de réalité augmentée (ARKit).",
    eduDI: "Développement web full-stack & cloud (AWS, Azure) · 2017",
    eduRUName: "Université Reichman",
    eduRU: "Licence en gestion, filière finance · 2009 — 2012",
    eduIAFName: "Armée de l'air israélienne",
    eduIAF: "Analyste données & finance · 2014 — 2017",
    skillsKicker: "Compétences",
    skillsTitle: "Ma boîte à outils",
    skAI: "IA & LLM",
    skVoice: "Agents vocaux",
    skA11y: "Accessibilité",
    skData: "Données",
    skTel: "Téléphonie & temps réel",
    contactKicker: "Contact",
    contactTitle: "Construisons quelque chose ensemble.",
    contactSub:
      "Mission freelance, CDI ou simple idée à creuser : écrivez-moi quelques lignes sur votre projet, je vous réponds rapidement.",
    cvLong: "Télécharger mon CV",
    contactNote: "Basé en Israël · en remote, fuseaux Europe & Israël",
    footer: "Fait main en HTML & CSS, sans framework.",
  },

  he: {
    metaTitle: "אדריאן מאייר — מפתח Full-Stack בכיר · מוצרי AI",
    metaDesc:
      "אדריאן מאייר, מפתח Full-Stack בכיר (TypeScript, Next.js, NestJS, Ruby on Rails). אני מתכנן ובונה מוצרי SaaS מבוססי AI: סוכני קול (Maregie.ai) ומסחר בווידאו (VisiShop).",
    skip: "דלג לתוכן",
    termLabel: "תקציר בתצוגת טרמינל",
    name: "אדריאן מאייר",
    navLabel: "ניווט ראשי",
    navWork: "עבודות",
    navExperience: "ניסיון",
    navSkills: "כישורים",
    navContact: "צור קשר",
    langLabel: "שפה",
    toDark: "מעבר לערכת נושא כהה",
    toLight: "מעבר לערכת נושא בהירה",
    cv: "קורות חיים",
    cvSr: "הורדת קורות חיים (PDF)",
    badge: "פתוח לפרויקטים כפרילנסר ולמשרה מלאה",
    eyebrowName: "אדריאן מאייר",
    eyebrowRole: "מפתח Full-Stack בכיר",
    h1a: "אני מתכנן ובונה",
    h1b: "מוצרי SaaS מבוססי AI",
    h1c: ", מקצה לקצה.",
    lead: "מסוכני קול AI בזמן אמת ועד צנרת שהופכת סרטוני וידאו לעגלות קנייה: ארכיטקטורה, צד שרת, צד לקוח ועלייה לפרודקשן. יותר מ-9 שנות ניסיון עם TypeScript, ‏React/Next.js, ‏NestJS ו-Ruby on Rails.",
    ctaWork: "לעבודות שלי",
    ctaContact: "צרו קשר",
    statYears: "שנות ניסיון",
    statProducts: "מוצרי SaaS מבוססי AI בפרודקשן",
    statLangs: "שפות עבודה: FR · EN · HE",
    workKicker: "עבודות נבחרות",
    workTitle: "על מה אני עובד עכשיו",
    workSub: "שני מוצרי AI בפרודקשן, שאני מתכנן את הארכיטקטורה שלהם ומפתח אותם ביום-יום.",
    viewGithub: "ל-GitHub שלי",
    live: "באוויר",
    visiDate: "2025 — היום",
    visiRole: "מפתח מוביל",
    visiTagline: "הופכת סרטונים של יוצרי תוכן לעגלות קנייה.",
    visiDesc:
      "משפיען מדביק סרטון; VisiShop מתמללת אותו, מזהה כל מוצר שמוזכר או מופיע בו, מתאימה אותו לקטלוגים של תוכניות שותפים ומפרסמת עגלת קנייה שמניבה עמלות.",
    pipeline: "צנרת עיבוד",
    vf1: "וידאו",
    vf2: "תמלול",
    vf3: "זיהוי AI",
    vf5: "עגלת קנייה",
    visit: "לאתר",
    apiDocs: "תיעוד API",
    vh1: "צנרת SmartMatch: חיפוש וקטורי עם pgvector, מפל חיפוש לפי מילות מפתח ודירוג מחדש עם GPT על פני יותר מ-200,000 מוצרים.",
    vh2: "צנרת וידאו אסינכרונית על תורי BullMQ: קליטה, תמלול עם Deepgram, חילוץ מוצרים עם OpenAI ומעקב עלויות לכל ניתוח.",
    vh3: "API ציבורי למפתחים עם SDK טיפוסי ב-TypeScript ותיעוד OpenAPI, וחיוב דרך Stripe.",
    mrgDate: "2025 — היום",
    mrgTagline: "סוכני טלפון AI שמתקשרים, מסננים לידים וקובעים פגישות, 24/7.",
    mrgDesc:
      "מערכת CRM מרובת לקוחות שבה כל חברה מגדירה סוכני קול AI לקמפיינים נכנסים ויוצאים, עוקבת אחרי כל שיחה בזמן אמת ומקבלת תמלולים, לידים ופגישות ישירות למשפך המכירות שלה.",
    mf1: "שיחת טלפון",
    mf2: "תמלול",
    mf4: "קול סינתטי",
    mf5: "ליד ופגישה ב-CRM",
    mh1: "תכננתי מאפס את ה-monorepo ב-Next.js ו-NestJS: קמפיינים, אנשי קשר, יומנים, צוותים, קרדיטים ומנויים דרך Stripe ו-PayPal.",
    mh2: "מנוע שיחות בזמן אמת על Asterisk ‏(ARI) ו-SIP/Telnyx: תמלול בסטרימינג (Deepgram, Google), דיאלוג עם OpenAI, קולות ElevenLabs והעברה לנציג אנושי.",
    mh3: "אפליקציית HubSpot, ‏API ציבורי ווידג'ט להטמעה; דשבורדים של שיחות בזמן אמת עם Socket.io; ‏CI/CD עם GitLab ו-Docker.",
    moreTitle: "פרויקטים נוספים",
    oss: "קוד פתוח",
    spDesc:
      "ספריית JavaScript קלה ליצירת אפקטי פרלקסה מרובי שכבות שמגיבים לגלילה ולעכבר, בהשראת משחקי וידאו דו-ממדיים קלאסיים.",
    demo2d: "דמו 2D",
    demo3d: "דמו 3D",
    abTitle: "Au Bureau — חנות",
    abDesc:
      "חנות Shopify ‏headless ב-Next.js לרשת מסעדות, מותאמת למהירות, לנתונים מובנים ול-SEO.",
    demo: "דמו",
    phTitle: "Pharmacie Régionale",
    phDesc:
      "אתר תדמית לבית מרקחת, מותאם ל-SEO מקומי, עם טופס יצירת קשר מאובטח וגישה לבית המרקחת התורן.",
    expKicker: "ניסיון",
    expTitle: "תשע שנים של בניית מוצרים",
    today: "היום",
    roleSenior: "מפתח Full-Stack בכיר",
    jd: "פיתחתי את Maregie.ai מקצה לקצה: monorepo ב-Next.js/NestJS, סוכני קול AI על גבי תשתית טלפוניה בזמן אמת, ו-CI/CD עם GitLab ו-Docker לכמה סביבות.",
    mz: "פיתחתי יותר מ-10 רכיבי SharePoint ‏(React, TypeScript, Node.js, C#) וכלי פנימי ליצירת תוכן עם AI גנרטיבי; קיצרתי את זמני הפריסה ב-Azure ב-30% וחציתי את זמן הטיפול בפניות תמיכה.",
    bl: "אוטומציה של חיוב ותשלומים (‎+30% המרות) ופיצ'רים אינטראקטיביים בזמן אמת לשידורים חיים (‎+45% מעורבות).",
    roleCto: "מפתח, ואחר כך CTO",
    ic: "קודמתי ל-CTO תוך שישה חודשים; הובלתי את מעבר הצוות לעבודה אג'ילית ובניתי עורך מיקרו-אתרים בגרירה ושחרור.",
    freelance: "פרילנס",
    roleFreelance: "מפתח Full-Stack ו-iOS",
    fl: "חנות אונליין לרשת חנויות פרחים (Rails + React, סליקה עם Tranzila), אגרגטור דילים מבוסס מיקום, ואפליקציית מציאות רבודה ל-iOS ‏(ARKit).",
    eduDI: "פיתוח Full-Stack וענן (AWS, Azure) · 2017",
    eduRUName: "אוניברסיטת רייכמן",
    eduRU: "תואר ראשון במנהל עסקים, התמחות במימון · 2009 — 2012",
    eduIAFName: "חיל האוויר",
    eduIAF: "אנליסט נתונים ופיננסים · 2014 — 2017",
    skillsKicker: "כישורים",
    skillsTitle: "ארגז הכלים שלי",
    skAI: "AI ו-LLM",
    skVoice: "סוכני קול",
    skA11y: "נגישות",
    skData: "נתונים",
    skTel: "טלפוניה וזמן אמת",
    contactKicker: "צור קשר",
    contactTitle: "בואו נבנה משהו ביחד.",
    contactSub:
      "פרויקט פרילנס, משרה מלאה או סתם רעיון לבדוק: כתבו לי כמה שורות על הפרויקט ואחזור אליכם בהקדם.",
    cvLong: "להורדת קורות החיים",
    contactNote: "מבוסס בישראל · עבודה מרחוק, באזורי הזמן של אירופה וישראל",
    footer: "נבנה ביד ב-HTML ו-CSS, בלי פריימוורק.",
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
const attrNodes = [...document.querySelectorAll("[data-i18n-attr]")];

// English = whatever is in the HTML.
const EN = {
  metaTitle: document.title,
  metaDesc: document.querySelector('meta[name="description"]').content,
};
for (const el of textNodes) EN[el.dataset.i18n] ??= el.textContent.trim().replace(/\s+/g, " ");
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

  document.title = dict.metaTitle;
  document.querySelector('meta[name="description"]').content = dict.metaDesc;

  for (const el of textNodes) {
    const value = dict[el.dataset.i18n];
    if (value != null) el.textContent = value;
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
