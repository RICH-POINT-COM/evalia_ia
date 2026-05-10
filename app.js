// ==========================================================
// Evalia AI - Student application
// HTML/CSS/JavaScript/Supabase version
// ==========================================================

const PLATFORM_NAME = "Evalia AI";
const REQUIRED_Q = 20;
const PASS_SCORE = 10;
const DURATION_MIN = 20;

const SUPABASE_URL = "https://tqhdwwzosgzczgkzybrv.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRxaGR3d3pvc2d6Y3pna3p5YnJ2Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgwNjIyMzIsImV4cCI6MjA5MzYzODIzMn0.VBlEXuXoP0lh0kwqsGSEOwKerbPmbchUyrz4gtKxohs";
const AI_PROXY_ENDPOINT = window.EVALIA_AI_PROXY_ENDPOINT || "";
const AI_TUTOR_MODEL = "llama-3.1-8b-instant";
const AI_TUTOR_TEMPERATURE = 0.3;
// TEMPORAIRE POUR DEMO : cette clé est visible dans le navigateur. À retirer après la soumission.
const GROQ_PART_1 = "gsk_";
const GROQ_PART_2 = "3c2NtKTExpZrRBxMbyCzWGdyb3FYU9fwh4cBd1bxJRwi35zyuRpJ";
const GROQ_API_KEY = GROQ_PART_1 + GROQ_PART_2;

const supabaseClient = window.supabase
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

const i18n = {
  fr: {
    lang_name: "Français",
    platform_tagline: "Évaluations intelligentes, rapides et fiables",
    admin_link: "Administration",
    admin_hint: "Ctrl + Maj + A",
    admin_access_title: "Accès enseignant",
    admin_shortcut_label: "Raccourci",
    admin_password_label: "Mot de passe démo",
    admin_features_title: "Fonctionnalités",
    admin_features_text: "PV des notes, filtres, statistiques, statuts, alertes sécurité et export PDF.",
    main_title: "Évaluation assistée par IA",
    exam_context: "Session académique",
    info_title: "Consignes avant de commencer",
    info_duration: "Durée : 20 minutes",
    info_questions: "Questions : 20 questions aléatoires",
    info_security: "Sécurité : 3 sorties d'écran entraînent l'arrêt de l'épreuve",
    lbl_name: "Nom et prénom",
    ph_name: "Ex. ABOA LOUISE",
    lbl_school: "Établissement",
    ph_school: "Ex. Localhost Academy",
    lbl_major: "Filière",
    lbl_subject: "Matière",
    lbl_eval_type: "Type d'évaluation",
    lbl_academic_year: "Année académique",
    btn_start: "Lancer l'examen",
    btn_starting: "Préparation de l'épreuve...",
    btn_prev: "Précédent",
    btn_next: "Suivant",
    btn_finish: "Terminer",
    btn_print: "Imprimer le rapport PDF",
    btn_ai: "Obtenir l'analyse du coach",
    btn_ai_loading: "Analyse des performances...",
    btn_new: "Nouvelle épreuve",
    nav_title: "Navigation",
    answered: "répondues",
    txt_question: "Question",
    question_of: "Question {current} sur {total}",
    choose_one: "Choisissez une seule réponse.",
    choose_many: "Choisissez exactement {count} réponses.",
    write_answer: "Saisissez votre réponse.",
    single_choice: "Réponse unique",
    multiple_choice: "Réponses multiples",
    text_choice: "Réponse à saisir",
    required_answers: "{count} réponse(s) attendue(s)",
    required_text: "réponse à saisir",
    category: "Catégorie",
    level: "Niveau",
    beginner: "Débutant",
    res_title: "Rapport d'examen",
    res_student: "Étudiant",
    res_date: "Date/heure",
    res_school: "Établissement",
    res_major: "Filière",
    res_subject: "Matière",
    res_eval_type: "Évaluation",
    res_year: "Année",
    res_cheats: "Alertes sécurité",
    res_details: "Détail des réponses",
    res_categories: "Performance par catégorie",
    status_pass: "Admis",
    status_fail: "Non admis",
    status_disqualified: "Épreuve arrêtée",
    txt_correct: "Correct",
    txt_incorrect: "Incorrect",
    txt_your_ans: "Votre réponse :",
    txt_good_ans: "Bonne réponse :",
    txt_good_answers: "Bonnes réponses :",
    txt_expl: "Explication :",
    empty_answer: "Aucune réponse",
    save_pending: "Sauvegarde des résultats en cours...",
    save_success: "Résultat enregistré avec succès.",
    save_error: "Impossible d'enregistrer le résultat. Vérifiez la connexion et les règles Supabase.",
    ai_title: "Analyse stratégique du coach",
    chat_title: "Tuteur IA",
    ai_welcome: "Bonjour. Je peux t'aider à réviser avant le lancement de l'examen.",
    chat_placeholder: "Pose une question de révision...",
    chat_send: "Envoyer",
    chat_local_reply: "Je te conseille de revoir les notions clés de la matière sélectionnée, puis de t'entraîner avec des exemples simples. Pendant l'examen, lis bien le nombre de réponses attendues avant de choisir.",
    cheat_title: "Alerte sécurité",
    cheat_desc: "Sortie d'écran ou changement d'onglet détecté.",
    cheat_warn: "Avertissement",
    cheat_btn: "Revenir à l'examen",
    warn_many: "Vous devez cocher exactement {count} réponses pour cette question.",
    err_fields: "Veuillez compléter le nom, l'établissement, la filière, la matière et le type d'évaluation.",
    err_empty: "Certaines questions ne sont pas complétées correctement.",
    err_confirm: "Confirmez-vous l'envoi définitif de votre copie ?",
    err_questions: "Pas assez de questions disponibles pour cette sélection.",
    err_security_stop: "Épreuve arrêtée après 3 alertes sécurité.",
    fullscreen_blocked: "Le mode plein écran n'a pas pu être activé automatiquement.",
    eval_cc: "Contrôle continu",
    eval_sn: "Session normale",
    eval_rcc: "Rattrapage contrôle continu",
    eval_rsn: "Rattrapage session normale",
    major_appdev: "Développement d'application",
    major_graphics: "Infographie",
    major_network: "Maintenance informatique et réseau informatique",
    major_video: "Montage audiovisuel",
    subject_appdev_web: "Algorithmique et développement web",
    subject_appdev_db: "Bases de données",
    subject_appdev_js: "JavaScript débutant",
    subject_appdev_ui: "Interface web",
    subject_graphics_design: "Design graphique numérique",
    subject_graphics_typography: "Typographie et mise en page",
    subject_graphics_branding: "Identité visuelle",
    subject_graphics_image: "Traitement d'image",
    subject_network_maintenance: "Réseaux et maintenance informatique",
    subject_network_os: "Systèmes d'exploitation",
    subject_network_security: "Sécurité informatique",
    subject_network_hardware: "Architecture matérielle",
    subject_video_editing: "Montage audiovisuel numérique",
    subject_video_audio: "Audio et mixage",
    subject_video_story: "Narration audiovisuelle",
    subject_video_export: "Export et diffusion"
  },
  en: {
    lang_name: "English",
    platform_tagline: "Smart, fast and reliable assessments",
    admin_link: "Administration",
    admin_hint: "Ctrl + Shift + A",
    admin_access_title: "Teacher access",
    admin_shortcut_label: "Shortcut",
    admin_password_label: "Demo password",
    admin_features_title: "Features",
    admin_features_text: "Grade reports, filters, statistics, statuses, security alerts and PDF export.",
    main_title: "AI-assisted assessment",
    exam_context: "Academic session",
    info_title: "Before you start",
    info_duration: "Duration: 20 minutes",
    info_questions: "Questions: 20 randomized questions",
    info_security: "Security: 3 screen exits stop the assessment",
    lbl_name: "Full name",
    ph_name: "E.g. ABOA LOUISE",
    lbl_school: "School",
    ph_school: "E.g. Localhost Academy",
    lbl_major: "Program",
    lbl_subject: "Subject",
    lbl_eval_type: "Assessment type",
    lbl_academic_year: "Academic year",
    btn_start: "Start assessment",
    btn_starting: "Preparing assessment...",
    btn_prev: "Previous",
    btn_next: "Next",
    btn_finish: "Submit",
    btn_print: "Print PDF report",
    btn_ai: "Get coach analysis",
    btn_ai_loading: "Analyzing performance...",
    btn_new: "New assessment",
    nav_title: "Navigation",
    answered: "answered",
    txt_question: "Question",
    question_of: "Question {current} of {total}",
    choose_one: "Choose one answer only.",
    choose_many: "Choose exactly {count} answers.",
    write_answer: "Type your answer.",
    single_choice: "Single answer",
    multiple_choice: "Multiple answers",
    text_choice: "Typed answer",
    required_answers: "{count} expected answer(s)",
    required_text: "typed answer",
    category: "Category",
    level: "Level",
    beginner: "Beginner",
    res_title: "Exam report",
    res_student: "Student",
    res_date: "Date/time",
    res_school: "School",
    res_major: "Program",
    res_subject: "Subject",
    res_eval_type: "Assessment",
    res_year: "Year",
    res_cheats: "Security alerts",
    res_details: "Answer details",
    res_categories: "Performance by category",
    status_pass: "Passed",
    status_fail: "Failed",
    status_disqualified: "Assessment stopped",
    txt_correct: "Correct",
    txt_incorrect: "Incorrect",
    txt_your_ans: "Your answer:",
    txt_good_ans: "Correct answer:",
    txt_good_answers: "Correct answers:",
    txt_expl: "Explanation:",
    empty_answer: "No answer",
    save_pending: "Saving result...",
    save_success: "Result saved successfully.",
    save_error: "Unable to save the result. Check the connection and Supabase policies.",
    ai_title: "Strategic coach analysis",
    chat_title: "AI Tutor",
    ai_welcome: "Hello. I can help you revise before the assessment starts.",
    chat_placeholder: "Ask a revision question...",
    chat_send: "Send",
    chat_local_reply: "I recommend reviewing the key concepts for the selected subject, then practicing with simple examples. During the assessment, always read how many answers are expected before choosing.",
    cheat_title: "Security alert",
    cheat_desc: "Screen exit or tab switch detected.",
    cheat_warn: "Warning",
    cheat_btn: "Return to assessment",
    warn_many: "You must select exactly {count} answers for this question.",
    err_fields: "Please complete name, school, program, subject and assessment type.",
    err_empty: "Some questions are not completed correctly.",
    err_confirm: "Do you confirm the final submission of your assessment?",
    err_questions: "Not enough questions are available for this selection.",
    err_security_stop: "Assessment stopped after 3 security alerts.",
    fullscreen_blocked: "Fullscreen mode could not be enabled automatically.",
    eval_cc: "Continuous assessment",
    eval_sn: "Regular session",
    eval_rcc: "Continuous assessment retake",
    eval_rsn: "Regular session retake",
    major_appdev: "Application development",
    major_graphics: "Computer graphics",
    major_network: "Computer maintenance and networking",
    major_video: "Audiovisual editing",
    subject_appdev_web: "Algorithms and web development",
    subject_appdev_db: "Databases",
    subject_appdev_js: "Beginner JavaScript",
    subject_appdev_ui: "Web interface",
    subject_graphics_design: "Digital graphic design",
    subject_graphics_typography: "Typography and layout",
    subject_graphics_branding: "Visual identity",
    subject_graphics_image: "Image editing",
    subject_network_maintenance: "Networks and computer maintenance",
    subject_network_os: "Operating systems",
    subject_network_security: "Computer security",
    subject_network_hardware: "Hardware architecture",
    subject_video_editing: "Digital audiovisual editing",
    subject_video_audio: "Audio and mixing",
    subject_video_story: "Audiovisual storytelling",
    subject_video_export: "Export and delivery"
  }
};

const EVAL_TYPES = [
  { id: "cc", labelKey: "eval_cc" },
  { id: "sn", labelKey: "eval_sn" },
  { id: "rcc", labelKey: "eval_rcc" },
  { id: "rsn", labelKey: "eval_rsn" }
];

const MAJORS = [
  { id: "appdev", labelKey: "major_appdev" },
  { id: "graphics", labelKey: "major_graphics" },
  { id: "network", labelKey: "major_network" },
  { id: "video", labelKey: "major_video" }
].sort((a, b) => i18n.fr[a.labelKey].localeCompare(i18n.fr[b.labelKey], "fr"));

const SUBJECTS_BY_MAJOR = {
  appdev: [
    { id: "appdev-web", labelKey: "subject_appdev_web" },
    { id: "appdev-db", labelKey: "subject_appdev_db" },
    { id: "appdev-js", labelKey: "subject_appdev_js" },
    { id: "appdev-ui", labelKey: "subject_appdev_ui" }
  ],
  graphics: [
    { id: "graphics-design", labelKey: "subject_graphics_design" },
    { id: "graphics-typography", labelKey: "subject_graphics_typography" },
    { id: "graphics-branding", labelKey: "subject_graphics_branding" },
    { id: "graphics-image", labelKey: "subject_graphics_image" }
  ],
  network: [
    { id: "network-maintenance", labelKey: "subject_network_maintenance" },
    { id: "network-os", labelKey: "subject_network_os" },
    { id: "network-security", labelKey: "subject_network_security" },
    { id: "network-hardware", labelKey: "subject_network_hardware" }
  ],
  video: [
    { id: "video-editing", labelKey: "subject_video_editing" },
    { id: "video-audio", labelKey: "subject_video_audio" },
    { id: "video-story", labelKey: "subject_video_story" },
    { id: "video-export", labelKey: "subject_video_export" }
  ]
};

const state = {
  lang: localStorage.getItem("evalia-lang") || "fr",
  current: 0,
  questions: [],
  answers: [],
  timer: null,
  timeLeft: DURATION_MIN * 60,
  cheatCount: 0,
  examActive: false,
  result: null,
  student: {
    name: "",
    school: "",
    majorId: "",
    major: "",
    subjectId: "",
    subject: "",
    evalTypeId: "",
    evalType: "",
    academicYear: ""
  }
};

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const tr = (key, vars = {}) => {
  const table = i18n[state.lang] || i18n.fr;
  let text = table[key] || i18n.fr[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, String(value));
  });
  return text;
};

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function option(fr, en) {
  return { fr, en };
}

function q(type, category, questionFr, questionEn, options, answers, explanationFr, explanationEn) {
  return {
    type,
    category,
    question: option(questionFr, questionEn),
    options,
    answerIndexes: answers,
    explanation: option(explanationFr, explanationEn)
  };
}

function textQ(category, questionFr, questionEn, acceptedFr, acceptedEn, explanationFr, explanationEn) {
  return {
    type: "text",
    category,
    question: option(questionFr, questionEn),
    options: [],
    answerIndexes: [],
    answerTexts: option(acceptedFr, acceptedEn),
    explanation: option(explanationFr, explanationEn)
  };
}

const BASE_QUESTIONS = {
  appdev: [
    q("single", "Web", "Quel langage structure le contenu d'une page web ?", "Which language structures the content of a web page?", [option("HTML", "HTML"), option("CSS", "CSS"), option("SQL", "SQL"), option("PNG", "PNG")], [0], "HTML décrit les titres, paragraphes, liens et formulaires.", "HTML describes headings, paragraphs, links and forms."),
    q("single", "CSS", "Quel langage sert principalement à styliser une page web ?", "Which language is mainly used to style a web page?", [option("CSS", "CSS"), option("JSON", "JSON"), option("Git", "Git"), option("HTTP", "HTTP")], [0], "CSS contrôle les couleurs, espacements, polices et mises en page.", "CSS controls colors, spacing, fonts and layouts."),
    q("single", "JavaScript", "Quel est le rôle principal de JavaScript côté navigateur ?", "What is the main role of JavaScript in the browser?", [option("Rendre la page interactive", "Make the page interactive"), option("Compresser les images", "Compress images"), option("Remplacer le clavier", "Replace the keyboard"), option("Créer le câble réseau", "Create the network cable")], [0], "JavaScript gère les interactions, événements et changements dynamiques.", "JavaScript handles interactions, events and dynamic changes."),
    q("single", "Algorithmique", "Quelle structure permet de répéter une instruction ?", "Which structure repeats an instruction?", [option("Une boucle", "A loop"), option("Une couleur", "A color"), option("Un dossier", "A folder"), option("Une police", "A font")], [0], "Une boucle répète un traitement tant qu'une condition est vraie ou pour une plage donnée.", "A loop repeats logic while a condition is true or for a given range."),
    q("single", "Algorithmique", "Dans une condition, que signifie généralement l'opérateur === en JavaScript ?", "In a condition, what does === usually mean in JavaScript?", [option("Égalité stricte", "Strict equality"), option("Addition", "Addition"), option("Commentaire", "Comment"), option("Fin de fichier", "End of file")], [0], "L'égalité stricte compare la valeur et le type.", "Strict equality compares both value and type."),
    q("single", "Données", "Quel format est souvent utilisé pour échanger des données entre une application web et un serveur ?", "Which format is often used to exchange data between a web app and a server?", [option("JSON", "JSON"), option("JPEG", "JPEG"), option("MP3", "MP3"), option("ZIP uniquement", "ZIP only")], [0], "JSON est léger, lisible et très utilisé par les API.", "JSON is lightweight, readable and widely used by APIs."),
    q("single", "Git", "À quoi sert Git dans un projet de développement ?", "What is Git used for in a development project?", [option("Suivre l'historique du code", "Track code history"), option("Brancher un écran", "Connect a screen"), option("Dessiner un logo", "Draw a logo"), option("Mesurer la luminosité", "Measure brightness")], [0], "Git permet de versionner le code et de collaborer.", "Git versions code and supports collaboration."),
    q("single", "Formulaire", "Quel attribut HTML associe un label à un champ ?", "Which HTML attribute links a label to a field?", [option("for", "for"), option("src", "src"), option("href", "href"), option("alt", "alt")], [0], "L'attribut for pointe vers l'id du champ concerné.", "The for attribute points to the matching field id."),
    q("single", "Accessibilité", "Pourquoi faut-il prévoir un état focus visible ?", "Why should a visible focus state be provided?", [option("Pour aider la navigation au clavier", "To help keyboard navigation"), option("Pour supprimer le texte", "To remove text"), option("Pour bloquer les liens", "To block links"), option("Pour accélérer le disque dur", "To speed up the hard drive")], [0], "Le focus visible aide les utilisateurs qui naviguent au clavier.", "Visible focus helps users who navigate with the keyboard."),
    q("single", "API", "Que signifie généralement une réponse HTTP 404 ?", "What does an HTTP 404 response usually mean?", [option("Ressource introuvable", "Resource not found"), option("Succès complet", "Full success"), option("Mot de passe fort", "Strong password"), option("Page imprimée", "Printed page")], [0], "Le code 404 indique que le serveur ne trouve pas la ressource demandée.", "Status 404 means the server cannot find the requested resource."),
    q("single", "Base de données", "Quelle commande SQL lit des données ?", "Which SQL command reads data?", [option("SELECT", "SELECT"), option("PAINT", "PAINT"), option("PUSH", "PUSH"), option("PRINTSCREEN", "PRINTSCREEN")], [0], "SELECT sert à interroger une table.", "SELECT queries a table."),
    q("single", "Sécurité", "Pourquoi ne faut-il pas mettre une clé API privée dans app.js ?", "Why should a private API key not be put in app.js?", [option("Elle devient visible dans le navigateur", "It becomes visible in the browser"), option("Elle change la police", "It changes the font"), option("Elle bloque le CSS", "It blocks CSS"), option("Elle supprime HTML", "It deletes HTML")], [0], "Tout code frontend est consultable par l'utilisateur.", "All frontend code can be inspected by users."),
    q("single", "Responsive", "Quelle règle CSS aide à adapter une grille à plusieurs tailles d'écran ?", "Which CSS rule helps adapt a grid to several screen sizes?", [option("media query", "media query"), option("hard reset", "hard reset"), option("ping", "ping"), option("backup BIOS", "BIOS backup")], [0], "Les media queries appliquent des styles selon la largeur ou le contexte.", "Media queries apply styles based on width or context."),
    q("single", "JavaScript", "Quelle méthode transforme une chaîne JSON en objet JavaScript ?", "Which method turns a JSON string into a JavaScript object?", [option("JSON.parse", "JSON.parse"), option("JSON.paint", "JSON.paint"), option("Math.round", "Math.round"), option("Date.now", "Date.now")], [0], "JSON.parse convertit une chaîne JSON valide en objet.", "JSON.parse converts a valid JSON string into an object."),
    q("single", "Qualité", "Quel est l'intérêt d'un nom de variable clair ?", "What is the benefit of a clear variable name?", [option("Rendre le code plus lisible", "Make code easier to read"), option("Changer la résolution", "Change the resolution"), option("Désactiver le navigateur", "Disable the browser"), option("Cacher toutes les erreurs", "Hide all errors")], [0], "Un nom clair réduit les malentendus et facilite la maintenance.", "A clear name reduces confusion and eases maintenance."),
    q("multiple", "HTML", "Quels éléments sont des balises HTML courantes ?", "Which elements are common HTML tags?", [option("<section>", "<section>"), option("<button>", "<button>"), option("SELECT *", "SELECT *"), option("border-radius", "border-radius")], [0, 1], "section et button sont des balises HTML.", "section and button are HTML tags."),
    q("multiple", "CSS", "Quelles propriétés CSS influencent l'espacement ?", "Which CSS properties affect spacing?", [option("margin", "margin"), option("padding", "padding"), option("fetch", "fetch"), option("console.log", "console.log")], [0, 1], "margin et padding contrôlent l'espace externe et interne.", "margin and padding control outer and inner spacing."),
    q("multiple", "JavaScript", "Quels types de valeurs existent en JavaScript ?", "Which value types exist in JavaScript?", [option("string", "string"), option("boolean", "boolean"), option("paragraph", "paragraph"), option("stylesheet", "stylesheet")], [0, 1], "string et boolean sont des types de valeurs JavaScript.", "string and boolean are JavaScript value types."),
    q("multiple", "Algorithmique", "Quelles étapes appartiennent à la résolution d'un problème simple ?", "Which steps belong to solving a simple problem?", [option("Comprendre l'entrée", "Understand the input"), option("Définir les traitements", "Define the processing"), option("Ignorer le résultat", "Ignore the result"), option("Supprimer les tests", "Delete tests")], [0, 1], "On identifie les données, le traitement et le résultat attendu.", "You identify data, processing and the expected result."),
    q("multiple", "Sécurité", "Quelles pratiques améliorent la sécurité d'une application web ?", "Which practices improve web app security?", [option("Valider les données", "Validate data"), option("Activer les règles RLS", "Enable RLS policies"), option("Publier les clés privées", "Publish private keys"), option("Faire confiance au client uniquement", "Trust the client only")], [0, 1], "La validation et les règles côté serveur réduisent les abus.", "Validation and server-side policies reduce abuse."),
    q("multiple", "Accessibilité", "Quels éléments améliorent l'accessibilité d'un formulaire ?", "Which elements improve form accessibility?", [option("Des labels explicites", "Explicit labels"), option("Un focus visible", "Visible focus"), option("Du texte gris invisible", "Invisible gray text"), option("Des champs sans nom", "Unnamed fields")], [0, 1], "Les labels et le focus visible aident beaucoup d'utilisateurs.", "Labels and visible focus help many users."),
    q("multiple", "Base de données", "Quelles informations décrivent souvent un résultat d'examen ?", "Which information often describes an exam result?", [option("Nom de l'étudiant", "Student name"), option("Score", "Score"), option("Couleur de souris", "Mouse color"), option("Volume du ventilateur", "Fan volume")], [0, 1], "Un résultat contient au minimum l'identité et la note.", "A result contains at least identity and score."),
    q("multiple", "Tests", "Quels éléments peut-on tester dans une application de quiz ?", "Which elements can be tested in a quiz application?", [option("Calcul du score", "Score calculation"), option("Validation du formulaire", "Form validation"), option("Poids du bureau", "Desk weight"), option("Marque du stylo", "Pen brand")], [0, 1], "Le score et les règles de formulaire sont des comportements testables.", "Score and form rules are testable behaviors."),
    q("multiple", "API", "Quels éléments sont typiques d'une requête API ?", "Which elements are typical in an API request?", [option("URL", "URL"), option("Méthode HTTP", "HTTP method"), option("Chaise", "Chair"), option("Ciseaux", "Scissors")], [0, 1], "Une requête API utilise une URL et une méthode comme GET ou POST.", "An API request uses a URL and a method such as GET or POST."),
    q("multiple", "UX", "Quels choix améliorent l'expérience d'un étudiant pendant un examen ?", "Which choices improve a student's experience during an exam?", [option("Afficher le temps restant", "Show remaining time"), option("Indiquer le nombre de réponses attendues", "Show the number of expected answers"), option("Masquer les erreurs", "Hide errors"), option("Changer les boutons au hasard", "Randomly change buttons")], [0, 1], "La clarté réduit le stress et les erreurs involontaires.", "Clarity reduces stress and accidental mistakes."),
    q("multiple", "Frontend", "Quels fichiers composent souvent une petite application web statique ?", "Which files often make up a small static web app?", [option("index.html", "index.html"), option("style.css", "style.css"), option("app.js", "app.js"), option("moteur essence", "gas engine")], [0, 1, 2], "HTML, CSS et JavaScript forment la base de ce type de projet.", "HTML, CSS and JavaScript are the base of this kind of project."),
    q("multiple", "Maintenance", "Quelles habitudes facilitent la maintenance du code ?", "Which habits make code maintenance easier?", [option("Centraliser les traductions", "Centralize translations"), option("Nommer clairement les fonctions", "Name functions clearly"), option("Dupliquer partout la même logique", "Duplicate the same logic everywhere"), option("Mélanger toutes les responsabilités", "Mix all responsibilities")], [0, 1], "La centralisation et les noms clairs limitent les erreurs.", "Centralization and clear names reduce errors."),
    q("multiple", "Randomisation", "Que faut-il mélanger dans une épreuve en ligne ?", "What should be shuffled in an online assessment?", [option("L'ordre des questions", "Question order"), option("L'ordre des propositions", "Answer option order"), option("Le nom de l'étudiant", "Student name"), option("La date système", "System date")], [0, 1], "Mélanger questions et propositions limite les copies identiques.", "Shuffling questions and options reduces identical papers."),
    q("multiple", "Correction", "Quelles données sont utiles pour corriger automatiquement une question multiple ?", "Which data helps automatically grade a multiple-answer question?", [option("La liste des bonnes réponses", "The list of correct answers"), option("Les réponses choisies", "The selected answers"), option("La couleur du logo", "Logo color"), option("Le nom du navigateur uniquement", "Browser name only")], [0, 1], "La correction compare les réponses attendues et les réponses choisies.", "Grading compares expected answers with selected answers."),
    q("multiple", "Supabase", "Quels services Supabase peuvent servir dans ce projet ?", "Which Supabase services can be useful in this project?", [option("Base de données", "Database"), option("Edge Functions", "Edge Functions"), option("Règles RLS", "RLS policies"), option("Câble HDMI", "HDMI cable")], [0, 1, 2], "La base stocke les résultats, les fonctions sécurisent l'IA et RLS protège les accès.", "The database stores results, functions secure AI and RLS protects access.")
  ],
  graphics: [
    q("single", "Design", "Quel principe aide à organiser les éléments visuels par importance ?", "Which principle helps organize visual elements by importance?", [option("Hiérarchie visuelle", "Visual hierarchy"), option("Compression ZIP", "ZIP compression"), option("Adresse IP", "IP address"), option("Mode avion", "Airplane mode")], [0], "La hiérarchie guide le regard de l'utilisateur.", "Hierarchy guides the user's eye."),
    q("single", "Couleur", "Quel modèle colorimétrique est généralement utilisé pour l'écran ?", "Which color model is generally used for screens?", [option("RVB/RGB", "RGB"), option("CMJN/CMYK uniquement", "CMYK only"), option("Binaire", "Binary"), option("MIDI", "MIDI")], [0], "Les écrans émettent de la lumière rouge, verte et bleue.", "Screens emit red, green and blue light."),
    q("single", "Typographie", "Que désigne la typographie ?", "What does typography refer to?", [option("Le choix et l'organisation des caractères", "The choice and arrangement of type"), option("Le branchement réseau", "Network wiring"), option("Le formatage du disque", "Disk formatting"), option("La vitesse du processeur", "CPU speed")], [0], "La typographie influence la lisibilité et le ton visuel.", "Typography affects readability and visual tone."),
    q("single", "Image", "Quel format conserve souvent la transparence ?", "Which format often preserves transparency?", [option("PNG", "PNG"), option("MP3", "MP3"), option("TXT", "TXT"), option("EXE", "EXE")], [0], "PNG peut gérer un canal alpha de transparence.", "PNG can handle an alpha transparency channel."),
    q("single", "Composition", "Pourquoi utilise-t-on une grille de mise en page ?", "Why is a layout grid used?", [option("Pour aligner les éléments", "To align elements"), option("Pour augmenter le son", "To increase sound"), option("Pour nettoyer un clavier", "To clean a keyboard"), option("Pour installer un câble", "To install a cable")], [0], "Une grille apporte cohérence et équilibre.", "A grid brings consistency and balance."),
    q("single", "Logo", "Quelle qualité est importante pour un bon logo ?", "Which quality is important for a good logo?", [option("Être reconnaissable", "Being recognizable"), option("Être illisible", "Being unreadable"), option("Changer à chaque seconde", "Changing every second"), option("Contenir tout un roman", "Containing a whole novel")], [0], "Un logo efficace reste simple et mémorisable.", "An effective logo remains simple and memorable."),
    q("single", "Contraste", "À quoi sert le contraste dans une interface ?", "What is contrast used for in an interface?", [option("Améliorer la lisibilité", "Improve readability"), option("Supprimer les titres", "Remove headings"), option("Masquer les boutons", "Hide buttons"), option("Éteindre l'écran", "Turn off the screen")], [0], "Un bon contraste rend les contenus plus visibles.", "Good contrast makes content more visible."),
    q("single", "Résolution", "Que représente le pixel ?", "What does a pixel represent?", [option("Le plus petit point affiché d'une image numérique", "The smallest displayed point of a digital image"), option("Une police d'écriture", "A font"), option("Une règle de grammaire", "A grammar rule"), option("Un câble audio", "An audio cable")], [0], "Une image bitmap est composée de pixels.", "A bitmap image is made of pixels."),
    q("single", "UX", "Pourquoi faut-il garder des espacements réguliers ?", "Why should spacing be consistent?", [option("Pour rendre l'interface plus claire", "To make the interface clearer"), option("Pour ralentir la lecture", "To slow reading"), option("Pour cacher les options", "To hide options"), option("Pour bloquer l'impression", "To block printing")], [0], "Des espacements réguliers rendent les groupes faciles à comprendre.", "Consistent spacing makes groups easier to understand."),
    q("single", "Fichier", "Quel format est adapté à une photographie compressée ?", "Which format is suitable for a compressed photograph?", [option("JPEG", "JPEG"), option("CSS", "CSS"), option("SQL", "SQL"), option("HTML", "HTML")], [0], "JPEG est courant pour les photos avec une taille réduite.", "JPEG is common for photos with reduced file size."),
    q("single", "Vectoriel", "Quel format est souvent vectoriel sur le web ?", "Which format is often vector-based on the web?", [option("SVG", "SVG"), option("WAV", "WAV"), option("DOCX", "DOCX"), option("MP4", "MP4")], [0], "SVG décrit des formes mathématiques redimensionnables.", "SVG describes scalable mathematical shapes."),
    q("single", "Marque", "Que contient généralement une charte graphique ?", "What does a brand style guide generally contain?", [option("Couleurs, typographies et règles d'usage", "Colors, typefaces and usage rules"), option("Mots de passe privés", "Private passwords"), option("Résultats d'examen", "Exam results"), option("Câbles de l'ordinateur", "Computer cables")], [0], "La charte garantit une identité cohérente.", "The style guide keeps identity consistent."),
    q("single", "Interface", "Quel état montre qu'un bouton est utilisable au clavier ?", "Which state shows that a button is usable with the keyboard?", [option("Focus visible", "Visible focus"), option("Image floue", "Blurred image"), option("Texte caché", "Hidden text"), option("Page vide", "Empty page")], [0], "Le focus visible indique l'élément actif.", "Visible focus shows the active element."),
    q("single", "Couleur", "Une palette trop monochrome peut rendre l'interface...", "A palette that is too monochrome can make an interface...", [option("moins lisible", "less readable"), option("plus sécurisée automatiquement", "automatically more secure"), option("plus rapide côté serveur", "faster on the server"), option("impossible à imprimer", "impossible to print")], [0], "Des accents bien choisis facilitent la distinction des actions.", "Well-chosen accents make actions easier to distinguish."),
    q("single", "Production", "Pourquoi faut-il nommer correctement les calques ?", "Why should layers be named properly?", [option("Pour retrouver et modifier plus facilement le travail", "To find and edit the work more easily"), option("Pour bloquer les couleurs", "To block colors"), option("Pour augmenter la batterie", "To increase battery"), option("Pour créer une table SQL", "To create an SQL table")], [0], "Des calques nommés rendent le fichier plus professionnel.", "Named layers make the file more professional."),
    q("multiple", "Design", "Quels éléments participent à la hiérarchie visuelle ?", "Which elements contribute to visual hierarchy?", [option("Taille", "Size"), option("Contraste", "Contrast"), option("Espacement", "Spacing"), option("Adresse MAC", "MAC address")], [0, 1, 2], "Taille, contraste et espacement orientent l'attention.", "Size, contrast and spacing guide attention."),
    q("multiple", "Couleur", "Quelles couleurs appartiennent au modèle RGB ?", "Which colors belong to the RGB model?", [option("Rouge", "Red"), option("Vert", "Green"), option("Bleu", "Blue"), option("Noir d'imprimerie", "Printer black")], [0, 1, 2], "RGB signifie rouge, vert et bleu.", "RGB means red, green and blue."),
    q("multiple", "Typographie", "Quels critères améliorent la lisibilité d'un texte ?", "Which criteria improve text readability?", [option("Contraste suffisant", "Enough contrast"), option("Taille adaptée", "Appropriate size"), option("Interligne correct", "Proper line height"), option("Texte toujours minuscule et serré", "Always tiny compressed text")], [0, 1, 2], "La lisibilité dépend du contraste, de la taille et de l'espacement.", "Readability depends on contrast, size and spacing."),
    q("multiple", "Image", "Quels formats peuvent être utilisés pour des images web ?", "Which formats can be used for web images?", [option("PNG", "PNG"), option("JPEG", "JPEG"), option("SVG", "SVG"), option("BAT", "BAT")], [0, 1, 2], "PNG, JPEG et SVG sont courants sur le web.", "PNG, JPEG and SVG are common on the web."),
    q("multiple", "Composition", "Quels principes aident une composition visuelle ?", "Which principles help a visual composition?", [option("Alignement", "Alignment"), option("Proximité", "Proximity"), option("Répétition", "Repetition"), option("Désordre volontaire partout", "Intentional disorder everywhere")], [0, 1, 2], "Ces principes donnent une structure claire.", "These principles provide clear structure."),
    q("multiple", "UX", "Quels éléments rendent un bouton plus compréhensible ?", "Which elements make a button easier to understand?", [option("Libellé clair", "Clear label"), option("Icône pertinente", "Relevant icon"), option("État actif visible", "Visible active state"), option("Aucune indication", "No indication")], [0, 1, 2], "Un bouton doit communiquer son action et son état.", "A button should communicate its action and state."),
    q("multiple", "Marque", "Quels composants peuvent appartenir à une identité visuelle ?", "Which components can belong to a visual identity?", [option("Logo", "Logo"), option("Palette de couleurs", "Color palette"), option("Typographies", "Typefaces"), option("Mot de passe admin", "Admin password")], [0, 1, 2], "L'identité visuelle regroupe les signes constants d'une marque.", "Visual identity gathers a brand's consistent signs."),
    q("multiple", "Accessibilité", "Quelles pratiques aident les utilisateurs malvoyants ?", "Which practices help visually impaired users?", [option("Contraste élevé", "High contrast"), option("Texte lisible", "Readable text"), option("Focus visible", "Visible focus"), option("Information uniquement par couleur", "Information only by color")], [0, 1, 2], "Il faut éviter de dépendre uniquement de la couleur.", "Avoid relying only on color."),
    q("multiple", "Fichier", "Quelles informations faut-il vérifier avant d'exporter ?", "Which information should be checked before exporting?", [option("Dimensions", "Dimensions"), option("Format", "Format"), option("Poids du fichier", "File size"), option("Nom du voisin", "Neighbor name")], [0, 1, 2], "Un export doit correspondre au support final.", "An export must match the final medium."),
    q("multiple", "Qualité", "Quelles erreurs nuisent à une interface ?", "Which mistakes harm an interface?", [option("Textes qui se chevauchent", "Overlapping text"), option("Contrastes trop faibles", "Weak contrast"), option("Boutons ambigus", "Ambiguous buttons"), option("Espacements cohérents", "Consistent spacing")], [0, 1, 2], "Ces erreurs diminuent la compréhension et la confiance.", "These mistakes reduce understanding and trust."),
    q("multiple", "Outils", "Quels outils sont courants en infographie ?", "Which tools are common in computer graphics?", [option("Éditeur bitmap", "Bitmap editor"), option("Éditeur vectoriel", "Vector editor"), option("Outil de maquettage", "Mockup tool"), option("Compilateur réseau", "Network compiler")], [0, 1, 2], "Les graphistes utilisent souvent bitmap, vectoriel et maquettage.", "Designers often use bitmap, vector and mockup tools."),
    q("multiple", "Web", "Quelles contraintes concernent une image publiée en ligne ?", "Which constraints affect an image published online?", [option("Poids raisonnable", "Reasonable size"), option("Lisibilité", "Readability"), option("Format compatible", "Compatible format"), option("Nom de fichier secret obligatoire", "Mandatory secret filename")], [0, 1, 2], "Une image web doit être lisible, légère et compatible.", "A web image should be readable, lightweight and compatible."),
    q("multiple", "Projet", "Quels éléments vérifier dans une maquette avant livraison ?", "What should be checked in a mockup before delivery?", [option("Alignements", "Alignments"), option("Cohérence des couleurs", "Color consistency"), option("Orthographe", "Spelling"), option("Température du processeur", "CPU temperature")], [0, 1, 2], "Une livraison professionnelle vérifie fond et forme.", "Professional delivery checks both content and form."),
    q("multiple", "Créativité", "Quelles actions aident à produire une bonne proposition graphique ?", "Which actions help produce a good graphic proposal?", [option("Analyser le besoin", "Analyze the need"), option("Faire des variantes", "Create variants"), option("Tester la lisibilité", "Test readability"), option("Ignorer le public cible", "Ignore the target audience")], [0, 1, 2], "La création doit répondre à un objectif et à un public.", "Design should answer a goal and an audience."),
    q("multiple", "Support", "Quels supports peuvent nécessiter des adaptations graphiques ?", "Which media may require graphic adaptations?", [option("Mobile", "Mobile"), option("Affiche imprimée", "Printed poster"), option("Réseaux sociaux", "Social media"), option("Mot de passe Wi-Fi", "Wi-Fi password")], [0, 1, 2], "Chaque support a ses dimensions et contraintes.", "Each medium has its own dimensions and constraints.")
  ],
  network: [
    q("single", "Réseau", "Quel équipement relie plusieurs appareils dans un réseau local ?", "Which device connects several devices in a local network?", [option("Switch", "Switch"), option("Scanner", "Scanner"), option("Projecteur", "Projector"), option("Microphone", "Microphone")], [0], "Un switch distribue les connexions dans un LAN.", "A switch distributes connections in a LAN."),
    q("single", "Adresse IP", "À quoi sert une adresse IP ?", "What is an IP address used for?", [option("Identifier un appareil sur un réseau", "Identify a device on a network"), option("Changer la couleur d'écran", "Change screen color"), option("Nettoyer le disque", "Clean the disk"), option("Exporter une image", "Export an image")], [0], "L'adresse IP permet d'acheminer les communications.", "The IP address helps route communications."),
    q("single", "Maintenance", "Quelle action est prioritaire avant d'ouvrir un ordinateur ?", "What is a priority before opening a computer?", [option("Couper l'alimentation", "Disconnect power"), option("Lancer une vidéo", "Play a video"), option("Changer le fond d'écran", "Change wallpaper"), option("Ouvrir un tableur", "Open a spreadsheet")], [0], "La sécurité électrique passe avant toute intervention matérielle.", "Electrical safety comes first before hardware work."),
    q("single", "Sécurité", "Quel mot de passe est le plus solide ?", "Which password is strongest?", [option("Une phrase longue et unique", "A long unique passphrase"), option("123456", "123456"), option("password", "password"), option("nom de l'école", "school name")], [0], "La longueur et l'unicité rendent un mot de passe plus robuste.", "Length and uniqueness make a password stronger."),
    q("single", "Wi-Fi", "Quel standard chiffre mieux un réseau Wi-Fi récent ?", "Which standard better encrypts a recent Wi-Fi network?", [option("WPA2/WPA3", "WPA2/WPA3"), option("WEP", "WEP"), option("HTTP", "HTTP"), option("VGA", "VGA")], [0], "WPA2 et WPA3 sont préférables à WEP.", "WPA2 and WPA3 are preferable to WEP."),
    q("single", "Matériel", "Quel composant stocke durablement les fichiers ?", "Which component stores files persistently?", [option("SSD ou disque dur", "SSD or hard drive"), option("RAM uniquement", "RAM only"), option("Ventilateur", "Fan"), option("Écran", "Screen")], [0], "Le stockage conserve les données après extinction.", "Storage keeps data after shutdown."),
    q("single", "Système", "Quel rôle a le système d'exploitation ?", "What is the role of the operating system?", [option("Gérer le matériel et les logiciels", "Manage hardware and software"), option("Imprimer sans imprimante", "Print without printer"), option("Créer automatiquement un réseau mondial", "Automatically create a global network"), option("Remplacer l'électricité", "Replace electricity")], [0], "Le système sert d'interface entre matériel, logiciels et utilisateur.", "The OS interfaces hardware, software and user."),
    q("single", "Diagnostic", "Que teste la commande ping ?", "What does the ping command test?", [option("La connectivité réseau", "Network connectivity"), option("La qualité d'une image", "Image quality"), option("La taille d'une police", "Font size"), option("La charge de la batterie uniquement", "Battery charge only")], [0], "ping vérifie si une machine répond sur le réseau.", "ping checks whether a machine responds on the network."),
    q("single", "DNS", "Quel service associe un nom de domaine à une adresse IP ?", "Which service maps a domain name to an IP address?", [option("DNS", "DNS"), option("USB", "USB"), option("SSD", "SSD"), option("PDF", "PDF")], [0], "DNS traduit les noms lisibles en adresses réseau.", "DNS translates readable names into network addresses."),
    q("single", "Sauvegarde", "Pourquoi faire des sauvegardes régulières ?", "Why make regular backups?", [option("Pour limiter la perte de données", "To limit data loss"), option("Pour ralentir Internet", "To slow down Internet"), option("Pour supprimer les mises à jour", "To delete updates"), option("Pour augmenter le bruit", "To increase noise")], [0], "Une sauvegarde permet de restaurer après panne ou erreur.", "A backup allows restore after failure or mistake."),
    q("single", "Antivirus", "À quoi sert un antivirus ?", "What is antivirus software used for?", [option("Détecter et bloquer des menaces", "Detect and block threats"), option("Créer un logo", "Create a logo"), option("Brancher un câble", "Plug a cable"), option("Changer une chaise", "Change a chair")], [0], "Un antivirus aide à repérer les logiciels malveillants.", "Antivirus helps identify malicious software."),
    q("single", "Câblage", "Quel connecteur est courant pour Ethernet ?", "Which connector is common for Ethernet?", [option("RJ45", "RJ45"), option("HDMI", "HDMI"), option("Jack audio", "Audio jack"), option("USB-C uniquement", "USB-C only")], [0], "RJ45 est le connecteur classique des câbles Ethernet.", "RJ45 is the classic Ethernet cable connector."),
    q("single", "Performance", "Que peut indiquer un ordinateur très lent ?", "What can a very slow computer indicate?", [option("Manque de ressources ou logiciel problématique", "Lack of resources or problematic software"), option("Toujours une bonne santé", "Always good health"), option("Un écran trop propre", "A screen too clean"), option("Une souris trop légère", "A mouse too light")], [0], "La lenteur peut venir de la mémoire, du disque, du processeur ou d'un logiciel.", "Slowness may come from memory, disk, CPU or software."),
    q("single", "Pare-feu", "Quel est le rôle d'un pare-feu ?", "What is the role of a firewall?", [option("Filtrer des communications réseau", "Filter network communications"), option("Dessiner une affiche", "Draw a poster"), option("Charger une batterie", "Charge a battery"), option("Créer une image PNG", "Create a PNG image")], [0], "Un pare-feu applique des règles d'accès réseau.", "A firewall applies network access rules."),
    q("single", "Mise à jour", "Pourquoi installer les mises à jour de sécurité ?", "Why install security updates?", [option("Pour corriger des failles", "To fix vulnerabilities"), option("Pour supprimer le clavier", "To remove the keyboard"), option("Pour changer la table", "To change the table"), option("Pour réduire la lisibilité", "To reduce readability")], [0], "Les mises à jour corrigent souvent des vulnérabilités connues.", "Updates often fix known vulnerabilities."),
    q("multiple", "Réseau", "Quels éléments peuvent appartenir à un réseau local ?", "Which elements can belong to a local network?", [option("Ordinateurs", "Computers"), option("Switch", "Switch"), option("Routeur", "Router"), option("Affiche imprimée", "Printed poster")], [0, 1, 2], "Un LAN relie des équipements numériques proches.", "A LAN connects nearby digital devices."),
    q("multiple", "Maintenance", "Quels gestes sont prudents pendant une intervention matérielle ?", "Which actions are prudent during hardware maintenance?", [option("Éteindre l'appareil", "Turn off the device"), option("Débrancher l'alimentation", "Disconnect power"), option("Se décharger de l'électricité statique", "Discharge static electricity"), option("Verser de l'eau", "Pour water")], [0, 1, 2], "La sécurité protège le technicien et le matériel.", "Safety protects both technician and hardware."),
    q("multiple", "Sécurité", "Quelles pratiques protègent un poste informatique ?", "Which practices protect a computer workstation?", [option("Mot de passe fort", "Strong password"), option("Mises à jour", "Updates"), option("Antivirus actif", "Active antivirus"), option("Partage public de tous les dossiers", "Public sharing of all folders")], [0, 1, 2], "Ces pratiques réduisent les risques courants.", "These practices reduce common risks."),
    q("multiple", "Diagnostic", "Quelles informations sont utiles pour diagnostiquer une panne réseau ?", "Which information helps diagnose a network issue?", [option("Adresse IP", "IP address"), option("État du câble", "Cable status"), option("Réponse au ping", "Ping response"), option("Couleur du bureau", "Desktop color")], [0, 1, 2], "On vérifie l'adressage, le support physique et la connectivité.", "Check addressing, physical medium and connectivity."),
    q("multiple", "Matériel", "Quels composants influencent les performances ?", "Which components affect performance?", [option("RAM", "RAM"), option("Processeur", "Processor"), option("Stockage", "Storage"), option("Fond d'écran seulement", "Wallpaper only")], [0, 1, 2], "Mémoire, processeur et stockage comptent beaucoup.", "Memory, CPU and storage matter a lot."),
    q("multiple", "Sauvegarde", "Quelles bonnes pratiques concernent la sauvegarde ?", "Which good practices apply to backups?", [option("Sauvegarder régulièrement", "Back up regularly"), option("Tester la restauration", "Test restore"), option("Garder une copie externe", "Keep an external copy"), option("Ne jamais vérifier", "Never check")], [0, 1, 2], "Une sauvegarde n'est fiable que si elle est testée.", "A backup is reliable only if tested."),
    q("multiple", "Wi-Fi", "Quels éléments sécurisent un Wi-Fi ?", "Which elements secure Wi-Fi?", [option("Chiffrement WPA2/WPA3", "WPA2/WPA3 encryption"), option("Mot de passe robuste", "Strong password"), option("Nom réseau maîtrisé", "Controlled network name"), option("WEP obligatoire", "Mandatory WEP")], [0, 1, 2], "Un Wi-Fi doit être chiffré et protégé.", "Wi-Fi should be encrypted and protected."),
    q("multiple", "Système", "Quelles tâches relèvent du système d'exploitation ?", "Which tasks belong to an operating system?", [option("Gestion des fichiers", "File management"), option("Gestion des périphériques", "Device management"), option("Lancement des applications", "Launching applications"), option("Peinture murale", "Wall painting")], [0, 1, 2], "Le système coordonne ressources et applications.", "The OS coordinates resources and applications."),
    q("multiple", "Câblage", "Quels éléments peut-on vérifier si Ethernet ne fonctionne pas ?", "What can be checked if Ethernet does not work?", [option("Câble RJ45", "RJ45 cable"), option("Port réseau", "Network port"), option("Adresse IP", "IP address"), option("Taille de police", "Font size")], [0, 1, 2], "Le diagnostic commence par le physique puis la configuration.", "Diagnosis starts with physical checks then configuration."),
    q("multiple", "Pare-feu", "Que peut contrôler un pare-feu ?", "What can a firewall control?", [option("Trafic entrant", "Incoming traffic"), option("Trafic sortant", "Outgoing traffic"), option("Applications autorisées", "Allowed applications"), option("Luminosité de l'écran", "Screen brightness")], [0, 1, 2], "Un pare-feu filtre selon des règles.", "A firewall filters according to rules."),
    q("multiple", "Documentation", "Quelles informations noter après une intervention ?", "Which information should be recorded after maintenance?", [option("Problème constaté", "Observed issue"), option("Solution appliquée", "Applied solution"), option("Date d'intervention", "Maintenance date"), option("Météo uniquement", "Weather only")], [0, 1, 2], "La documentation facilite le suivi et les interventions futures.", "Documentation eases tracking and future work."),
    q("multiple", "Utilisateur", "Quels conseils donner à un utilisateur pour éviter les incidents ?", "Which advice helps users avoid incidents?", [option("Ne pas ouvrir de pièces jointes suspectes", "Do not open suspicious attachments"), option("Verrouiller sa session", "Lock the session"), option("Signaler les anomalies", "Report anomalies"), option("Partager tous ses mots de passe", "Share all passwords")], [0, 1, 2], "Les utilisateurs participent à la sécurité globale.", "Users contribute to overall security."),
    q("multiple", "Réseau", "Quels termes sont liés à Internet ?", "Which terms are related to the Internet?", [option("Routeur", "Router"), option("DNS", "DNS"), option("Adresse IP", "IP address"), option("Typographie", "Typography")], [0, 1, 2], "Ces notions sont centrales dans les communications réseau.", "These concepts are central to network communication."),
    q("multiple", "Prévention", "Quelles actions prolongent la durée de vie d'un ordinateur ?", "Which actions extend a computer's lifespan?", [option("Nettoyage raisonnable", "Reasonable cleaning"), option("Ventilation correcte", "Proper ventilation"), option("Mises à jour suivies", "Regular updates"), option("Blocage des aérations", "Blocking air vents")], [0, 1, 2], "La chaleur, la poussière et les logiciels obsolètes créent des risques.", "Heat, dust and outdated software create risks."),
    q("multiple", "Supabase", "Dans ce projet, quelles données doivent être protégées ?", "In this project, which data should be protected?", [option("Résultats des étudiants", "Student results"), option("Identités des étudiants", "Student identities"), option("Accès administrateur", "Admin access"), option("Couleur d'arrière-plan", "Background color")], [0, 1, 2], "Les données personnelles et les notes nécessitent des règles d'accès.", "Personal data and grades require access rules.")
  ],
  video: [
    q("single", "Montage", "Que représente la timeline dans un logiciel de montage ?", "What does the timeline represent in editing software?", [option("L'organisation des médias dans le temps", "Media arranged over time"), option("La carte réseau", "Network card"), option("La base de données", "Database"), option("La police système", "System font")], [0], "La timeline place vidéos, sons et effets selon le temps.", "The timeline places video, sound and effects over time."),
    q("single", "Plan", "Qu'est-ce qu'un plan vidéo ?", "What is a video shot?", [option("Une portion continue d'image filmée", "A continuous recorded image segment"), option("Un câble HDMI", "An HDMI cable"), option("Une feuille CSS", "A CSS stylesheet"), option("Un mot de passe", "A password")], [0], "Un plan est l'unité de base du montage.", "A shot is a basic editing unit."),
    q("single", "Audio", "Pourquoi surveiller le niveau sonore ?", "Why monitor audio level?", [option("Pour éviter saturation ou son trop faible", "To avoid clipping or sound too low"), option("Pour changer la couleur", "To change color"), option("Pour supprimer la timeline", "To delete the timeline"), option("Pour créer une adresse IP", "To create an IP address")], [0], "Un bon niveau rend le son clair et agréable.", "A good level keeps sound clear and pleasant."),
    q("single", "Format", "Quel format est courant pour exporter une vidéo web ?", "Which format is common for exporting web video?", [option("MP4", "MP4"), option("TXT", "TXT"), option("SQL", "SQL"), option("SVG uniquement", "SVG only")], [0], "MP4 est largement compatible pour la diffusion.", "MP4 is widely compatible for delivery."),
    q("single", "Cadence", "Que mesure le nombre d'images par seconde ?", "What does frames per second measure?", [option("La fluidité temporelle de la vidéo", "The temporal smoothness of video"), option("La taille du clavier", "Keyboard size"), option("Le poids d'une chaise", "Chair weight"), option("La force du Wi-Fi", "Wi-Fi strength")], [0], "Plus la cadence est élevée, plus le mouvement peut paraître fluide.", "Higher frame rate can make motion look smoother."),
    q("single", "Résolution", "Que signifie 1920 x 1080 ?", "What does 1920 x 1080 mean?", [option("La résolution en pixels", "Resolution in pixels"), option("Le débit audio", "Audio bitrate"), option("La durée du film", "Film duration"), option("Le nom du fichier", "File name")], [0], "Ces nombres indiquent largeur et hauteur de l'image.", "These numbers indicate image width and height."),
    q("single", "Raccord", "À quoi sert un raccord propre entre deux plans ?", "What is a clean cut between two shots used for?", [option("Assurer la continuité et la compréhension", "Ensure continuity and understanding"), option("Casser le fichier", "Break the file"), option("Changer le mot de passe", "Change password"), option("Créer du SQL", "Create SQL")], [0], "Un raccord guide le spectateur sans confusion.", "A cut guides the viewer without confusion."),
    q("single", "Sous-titres", "Pourquoi ajouter des sous-titres ?", "Why add subtitles?", [option("Pour améliorer l'accessibilité et la compréhension", "To improve accessibility and understanding"), option("Pour supprimer l'image", "To remove the image"), option("Pour empêcher la lecture", "To prevent playback"), option("Pour ralentir Internet", "To slow Internet")], [0], "Les sous-titres aident en environnement bruyant et pour l'accessibilité.", "Subtitles help in noisy environments and for accessibility."),
    q("single", "Transition", "Quand utiliser une transition visible ?", "When should a visible transition be used?", [option("Quand elle sert le sens du montage", "When it supports the edit meaning"), option("À chaque coupe sans raison", "At every cut for no reason"), option("Pour cacher le sujet", "To hide the subject"), option("Pour remplacer le son", "To replace sound")], [0], "Une transition doit avoir une intention claire.", "A transition should have a clear purpose."),
    q("single", "Projet", "Pourquoi organiser les médias dans des dossiers ?", "Why organize media into folders?", [option("Pour retrouver rapidement les fichiers", "To quickly find files"), option("Pour augmenter la saturation audio", "To increase audio clipping"), option("Pour supprimer les rushes", "To delete footage"), option("Pour changer la carte graphique", "To change the GPU")], [0], "Une bonne organisation évite les pertes de temps.", "Good organization avoids wasted time."),
    q("single", "Étalonnage", "Que corrige l'étalonnage colorimétrique ?", "What does color grading/correction adjust?", [option("Les couleurs et l'ambiance visuelle", "Colors and visual mood"), option("Le mot de passe", "Password"), option("Le câble réseau", "Network cable"), option("La police HTML", "HTML font")], [0], "L'étalonnage harmonise l'image et renforce l'intention.", "Color work harmonizes image and reinforces intent."),
    q("single", "Export", "Pourquoi vérifier un export final ?", "Why check a final export?", [option("Pour repérer erreurs d'image, son ou texte", "To catch image, sound or text errors"), option("Pour effacer le projet", "To erase the project"), option("Pour désactiver le lecteur", "To disable the player"), option("Pour changer d'école", "To change school")], [0], "Le contrôle final évite de livrer un fichier défectueux.", "Final checking avoids delivering a flawed file."),
    q("single", "Narration", "Quel est le but du montage narratif ?", "What is the goal of narrative editing?", [option("Raconter clairement une histoire", "Tell a story clearly"), option("Détruire tous les plans", "Destroy all shots"), option("Cacher le sujet principal", "Hide the main subject"), option("Remplacer les fichiers audio par du texte", "Replace audio files with text")], [0], "Le montage organise les images pour produire du sens.", "Editing organizes images to create meaning."),
    q("single", "Audio", "Qu'est-ce qu'un bruit parasite ?", "What is unwanted noise?", [option("Un son indésirable dans l'enregistrement", "An unwanted sound in the recording"), option("Un titre animé", "An animated title"), option("Une image clé", "A keyframe"), option("Une table Supabase", "A Supabase table")], [0], "Les bruits parasites peuvent gêner la compréhension.", "Unwanted noise can reduce understanding."),
    q("single", "Image clé", "À quoi sert une image clé en animation ?", "What is a keyframe used for in animation?", [option("Définir une valeur à un moment précis", "Define a value at a precise moment"), option("Écrire une requête SQL", "Write an SQL query"), option("Brancher un micro", "Plug a microphone"), option("Formater un disque", "Format a disk")], [0], "Les images clés permettent d'animer position, taille, opacité, etc.", "Keyframes animate position, size, opacity and more."),
    q("multiple", "Montage", "Quels éléments peuvent être placés sur une timeline ?", "Which elements can be placed on a timeline?", [option("Vidéo", "Video"), option("Audio", "Audio"), option("Titre", "Title"), option("Routeur", "Router")], [0, 1, 2], "La timeline regroupe les médias du montage.", "The timeline contains editing media."),
    q("multiple", "Audio", "Quels éléments améliorent la qualité sonore ?", "Which elements improve sound quality?", [option("Niveau correct", "Correct level"), option("Réduction du bruit", "Noise reduction"), option("Mixage équilibré", "Balanced mix"), option("Saturation permanente", "Permanent clipping")], [0, 1, 2], "Un son clair demande niveau, nettoyage et équilibre.", "Clear sound needs level, cleanup and balance."),
    q("multiple", "Image", "Quels paramètres décrivent une vidéo ?", "Which parameters describe a video?", [option("Résolution", "Resolution"), option("Fréquence d'images", "Frame rate"), option("Durée", "Duration"), option("Adresse IP du spectateur", "Viewer IP address")], [0, 1, 2], "Ces paramètres aident à comprendre le fichier vidéo.", "These parameters help describe the video file."),
    q("multiple", "Export", "Quels points vérifier avant livraison ?", "What should be checked before delivery?", [option("Image", "Image"), option("Son", "Sound"), option("Sous-titres", "Subtitles"), option("Mot de passe Wi-Fi", "Wi-Fi password")], [0, 1, 2], "La livraison doit être contrôlée sur les dimensions essentielles.", "Delivery should be checked on essential dimensions."),
    q("multiple", "Projet", "Quelles habitudes facilitent le montage ?", "Which habits make editing easier?", [option("Nommer les fichiers", "Name files"), option("Classer les médias", "Organize media"), option("Sauvegarder le projet", "Save the project"), option("Tout laisser sur le bureau sans nom", "Leave everything unnamed on the desktop")], [0, 1, 2], "L'organisation réduit les pertes et accélère le travail.", "Organization reduces losses and speeds up work."),
    q("multiple", "Narration", "Quels éléments peuvent guider le rythme d'un montage ?", "Which elements can guide editing rhythm?", [option("Musique", "Music"), option("Mouvement", "Movement"), option("Dialogues", "Dialogue"), option("Adresse DNS", "DNS address")], [0, 1, 2], "Le rythme naît du son, des mouvements et du contenu.", "Rhythm comes from sound, movement and content."),
    q("multiple", "Titres", "Quelles règles rendent un titre lisible ?", "Which rules make a title readable?", [option("Contraste suffisant", "Enough contrast"), option("Durée d'affichage adaptée", "Appropriate display duration"), option("Taille lisible", "Readable size"), option("Texte minuscule et trop rapide", "Tiny text too fast")], [0, 1, 2], "Un titre doit être vu et compris rapidement.", "A title must be seen and understood quickly."),
    q("multiple", "Étalonnage", "Quels aspects peut-on corriger en colorimétrie ?", "Which aspects can be adjusted in color work?", [option("Exposition", "Exposure"), option("Balance des blancs", "White balance"), option("Saturation", "Saturation"), option("Nom du dossier", "Folder name")], [0, 1, 2], "Ces corrections harmonisent l'image.", "These adjustments harmonize the image."),
    q("multiple", "Technique", "Quels formats sont liés à l'audiovisuel ?", "Which formats are related to audiovisual work?", [option("MP4", "MP4"), option("MOV", "MOV"), option("WAV", "WAV"), option("CSS", "CSS")], [0, 1, 2], "MP4 et MOV peuvent contenir vidéo, WAV contient de l'audio.", "MP4 and MOV can contain video, WAV contains audio."),
    q("multiple", "Accessibilité", "Quels ajouts rendent une vidéo plus accessible ?", "Which additions make a video more accessible?", [option("Sous-titres", "Subtitles"), option("Bon contraste des textes", "Good text contrast"), option("Volume compréhensible", "Understandable volume"), option("Texte illisible", "Unreadable text")], [0, 1, 2], "L'accessibilité concerne aussi le son et les textes.", "Accessibility also concerns sound and text."),
    q("multiple", "Raccord", "Quels éléments aident la continuité ?", "Which elements help continuity?", [option("Direction du regard", "Eye direction"), option("Position du sujet", "Subject position"), option("Cohérence sonore", "Sound consistency"), option("Changement arbitraire de tout", "Arbitrary change of everything")], [0, 1, 2], "La continuité évite de perdre le spectateur.", "Continuity keeps the viewer oriented."),
    q("multiple", "Animation", "Quels paramètres peuvent être animés avec des images clés ?", "Which properties can be animated with keyframes?", [option("Position", "Position"), option("Opacité", "Opacity"), option("Échelle", "Scale"), option("Adresse IP", "IP address")], [0, 1, 2], "Les images clés modifient des propriétés dans le temps.", "Keyframes change properties over time."),
    q("multiple", "Production", "Quels rôles existent souvent dans une production audiovisuelle ?", "Which roles often exist in audiovisual production?", [option("Monteur", "Editor"), option("Cadreur", "Camera operator"), option("Ingénieur son", "Sound engineer"), option("Serveur DNS", "DNS server")], [0, 1, 2], "Une production peut réunir plusieurs métiers complémentaires.", "A production can bring together several complementary roles."),
    q("multiple", "Qualité", "Quelles erreurs sont visibles dans une vidéo mal finalisée ?", "Which mistakes are visible in a poorly finalized video?", [option("Son saturé", "Clipped audio"), option("Textes coupés", "Cut-off text"), option("Images noires involontaires", "Unwanted black frames"), option("Fichiers bien rangés", "Well-organized files")], [0, 1, 2], "Ces erreurs doivent être détectées avant livraison.", "These mistakes should be caught before delivery."),
    q("multiple", "Diffusion", "Quels critères choisir selon la plateforme de diffusion ?", "Which criteria should be chosen according to the delivery platform?", [option("Format", "Format"), option("Résolution", "Resolution"), option("Durée", "Duration"), option("Marque du clavier", "Keyboard brand")], [0, 1, 2], "Chaque plateforme impose ou recommande des paramètres.", "Each platform imposes or recommends settings.")
  ]
};

const TEXT_QUESTIONS = {
  appdev: [
    textQ("Algorithmique", "Écris le mot-clé JavaScript qui permet de déclarer une constante.", "Type the JavaScript keyword used to declare a constant.", ["const"], ["const"], "Le mot-clé const déclare une valeur qui ne doit pas être réassignée.", "The const keyword declares a value that should not be reassigned."),
    textQ("Web", "Écris le nom de la balise HTML utilisée pour créer un bouton.", "Type the HTML tag name used to create a button.", ["button", "<button>"], ["button", "<button>"], "La balise button crée un bouton interactif.", "The button tag creates an interactive button."),
    textQ("Base de données", "Écris la commande SQL qui permet de lire les données d'une table.", "Type the SQL command used to read data from a table.", ["select"], ["select"], "SELECT sert à interroger les données.", "SELECT is used to query data."),
    textQ("JavaScript", "Écris le nom de la méthode qui convertit une chaîne JSON en objet.", "Type the method name that converts a JSON string into an object.", ["json.parse", "parse"], ["json.parse", "parse"], "JSON.parse transforme une chaîne JSON valide en objet JavaScript.", "JSON.parse turns a valid JSON string into a JavaScript object.")
  ],
  graphics: [
    textQ("Couleur", "Écris le modèle colorimétrique le plus utilisé pour les écrans.", "Type the color model most used for screens.", ["rgb", "rvb"], ["rgb"], "RGB/RVB correspond aux composantes rouge, vert et bleu.", "RGB stands for red, green and blue."),
    textQ("Image", "Écris un format d'image qui peut gérer la transparence.", "Type an image format that can handle transparency.", ["png"], ["png"], "PNG peut conserver un canal de transparence.", "PNG can preserve a transparency channel."),
    textQ("Vectoriel", "Écris un format vectoriel courant sur le web.", "Type a common vector format on the web.", ["svg"], ["svg"], "SVG décrit des formes vectorielles redimensionnables.", "SVG describes scalable vector shapes."),
    textQ("Typographie", "Écris le terme qui désigne l'organisation visuelle des caractères.", "Type the term for the visual arrangement of type.", ["typographie", "typography"], ["typography", "typographie"], "La typographie concerne le choix et l'organisation des caractères.", "Typography concerns the choice and arrangement of type.")
  ],
  network: [
    textQ("Réseau", "Écris le nom de l'équipement qui relie plusieurs machines dans un réseau local.", "Type the device that connects several machines in a local network.", ["switch", "commutateur"], ["switch"], "Un switch relie les équipements d'un réseau local.", "A switch connects devices in a local network."),
    textQ("Diagnostic", "Écris la commande souvent utilisée pour tester la connectivité réseau.", "Type the command often used to test network connectivity.", ["ping"], ["ping"], "ping permet de vérifier si une machine répond.", "ping checks whether a machine responds."),
    textQ("DNS", "Écris le service qui transforme un nom de domaine en adresse IP.", "Type the service that turns a domain name into an IP address.", ["dns"], ["dns"], "DNS traduit les noms de domaine en adresses IP.", "DNS translates domain names into IP addresses."),
    textQ("Câblage", "Écris le nom du connecteur Ethernet courant.", "Type the common Ethernet connector name.", ["rj45", "rj-45"], ["rj45", "rj-45"], "RJ45 est le connecteur classique des câbles Ethernet.", "RJ45 is the classic Ethernet cable connector.")
  ],
  video: [
    textQ("Montage", "Écris le nom de l'espace où l'on organise les plans dans le temps.", "Type the area where shots are arranged over time.", ["timeline", "ligne de temps"], ["timeline"], "La timeline organise les vidéos, sons et titres dans le temps.", "The timeline organizes video, sound and titles over time."),
    textQ("Format", "Écris un format vidéo très courant pour le web.", "Type a very common video format for the web.", ["mp4"], ["mp4"], "MP4 est un format largement compatible.", "MP4 is a widely compatible format."),
    textQ("Sous-titres", "Écris le nom du texte synchronisé qui aide à comprendre une vidéo sans le son.", "Type the synchronized text that helps understand a video without sound.", ["sous-titre", "sous-titres", "subtitle", "subtitles"], ["subtitle", "subtitles", "sous-titre", "sous-titres"], "Les sous-titres améliorent l'accessibilité.", "Subtitles improve accessibility."),
    textQ("Animation", "Écris le nom de l'élément qui fixe une valeur à un moment précis d'une animation.", "Type the element that sets a value at a precise time in an animation.", ["image clé", "image-cle", "keyframe"], ["keyframe", "image clé"], "Une image clé permet d'animer une propriété dans le temps.", "A keyframe animates a property over time.")
  ]
};

function buildQuestionBank() {
  return Object.entries(BASE_QUESTIONS).flatMap(([majorId, list]) => {
    const major = MAJORS.find((item) => item.id === majorId);
    const subjects = SUBJECTS_BY_MAJOR[majorId] || [];
    const source = [...list, ...(TEXT_QUESTIONS[majorId] || [])];
    return subjects.flatMap((subject) =>
      EVAL_TYPES.flatMap((evalType) =>
        source.map((item, index) => ({
          id: `${majorId}-${subject.id}-${evalType.id}-${index + 1}`,
          majorId,
          majorKey: major.labelKey,
          subjectId: subject.id,
          subjectKey: subject.labelKey,
          evalTypeId: evalType.id,
          evalTypeKey: evalType.labelKey,
          levelKey: "beginner",
          category: item.category,
          type: item.type,
          requiredAnswers: item.type === "text" ? 1 : item.answerIndexes.length,
          question: item.question,
          options: item.options.map((opt, optionIndex) => ({
            id: `${majorId}-${subject.id}-${evalType.id}-${index + 1}-o${optionIndex}`,
            text: opt
          })),
          answerIds: item.type === "text" ? [] : item.answerIndexes.map((answerIndex) => `${majorId}-${subject.id}-${evalType.id}-${index + 1}-o${answerIndex}`),
          answerTexts: item.answerTexts || option([], []),
          explanation: item.explanation
        }))
      )
    );
  });
}

const QUESTION_BANK = buildQuestionBank();

function localizeValue(value) {
  if (value && typeof value === "object") {
    return value[state.lang] || value.fr || value.en || "";
  }
  return value ?? "";
}

function labelFromKey(key, lang = state.lang) {
  const table = i18n[lang] || i18n.fr;
  return table[key] || i18n.fr[key] || key;
}

function getMajorLabel(majorId, lang = state.lang) {
  const major = MAJORS.find((item) => item.id === majorId);
  return major ? labelFromKey(major.labelKey, lang) : "";
}

function getSubjectLabel(majorId, subjectId, lang = state.lang) {
  const subject = (SUBJECTS_BY_MAJOR[majorId] || []).find((item) => item.id === subjectId);
  return subject ? labelFromKey(subject.labelKey, lang) : "";
}

function getEvalTypeLabel(evalTypeId, lang = state.lang) {
  const evalType = EVAL_TYPES.find((item) => item.id === evalTypeId);
  return evalType ? labelFromKey(evalType.labelKey, lang) : "";
}

function refreshStudentLabels() {
  if (!state.student.majorId) return;
  state.student.major = getMajorLabel(state.student.majorId);
  state.student.subject = getSubjectLabel(state.student.majorId, state.student.subjectId);
  state.student.evalType = getEvalTypeLabel(state.student.evalTypeId);
}

function secureRandom() {
  if (window.crypto?.getRandomValues) {
    const array = new Uint32Array(1);
    window.crypto.getRandomValues(array);
    return array[0] / 2 ** 32;
  }
  return Math.random();
}

function shuffleStrong(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(secureRandom() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeRemoteQuestion(row, index) {
  try {
    const rawOptions = typeof row.options === "string" ? JSON.parse(row.options) : row.options;
    if (!Array.isArray(rawOptions) || rawOptions.length < 2) return null;

    const answerSource = Array.isArray(row.answers)
      ? row.answers
      : Array.isArray(row.a)
        ? row.a
        : [row.answer ?? row.a];

    const answerIndexes = answerSource
      .map((item) => Number(item))
      .filter((item) => Number.isInteger(item) && item >= 0 && item < rawOptions.length);

    if (!answerIndexes.length) return null;

    const major = row.major || state.student.major;
    const subject = row.subject || state.student.subject;
    const evalType = row.eval_type || state.student.evalType;

    return {
      id: `remote-${row.id || index}`,
      majorId: state.student.majorId,
      majorKey: null,
      majorLabel: major,
      subjectId: state.student.subjectId,
      subjectKey: null,
      subjectLabel: subject,
      evalTypeId: state.student.evalTypeId,
      evalTypeKey: null,
      evalTypeLabel: evalType,
      levelKey: "beginner",
      category: row.category || "Général",
      type: answerIndexes.length > 1 ? "multiple" : "single",
      requiredAnswers: answerIndexes.length,
      question: option(row.q || row.question || "", row.q_en || row.question_en || row.q || row.question || ""),
      options: rawOptions.map((text, optionIndex) => ({
        id: `remote-${row.id || index}-o${optionIndex}`,
        text: option(String(text), String(text))
      })),
      answerIds: answerIndexes.map((answerIndex) => `remote-${row.id || index}-o${answerIndex}`),
      explanation: option(row.e || row.explanation || "", row.e_en || row.explanation_en || row.e || row.explanation || "")
    };
  } catch (error) {
    console.warn("Question Supabase ignorée:", error);
    return null;
  }
}

async function loadQuestions() {
  const localQuestions = QUESTION_BANK.filter((question) =>
    question.majorId === state.student.majorId &&
    question.subjectId === state.student.subjectId &&
    question.evalTypeId === state.student.evalTypeId
  );

  if (!supabaseClient) return localQuestions;

  try {
    const subjectFr = getSubjectLabel(state.student.majorId, state.student.subjectId, "fr");
    const { data, error } = await supabaseClient
      .from("questions")
      .select("*")
      .eq("subject", subjectFr)
      .limit(200);

    if (error || !Array.isArray(data)) return localQuestions;

    const remoteQuestions = data
      .map(normalizeRemoteQuestion)
      .filter(Boolean)
      .filter((question) =>
        question.subjectLabel === subjectFr &&
        (!question.majorLabel || question.majorLabel === getMajorLabel(state.student.majorId, "fr")) &&
        (!question.evalTypeLabel || question.evalTypeLabel === getEvalTypeLabel(state.student.evalTypeId, "fr"))
      );

    const localTextQuestions = localQuestions.filter((question) => question.type === "text");
    return remoteQuestions.length >= REQUIRED_Q
      ? [...remoteQuestions, ...localTextQuestions]
      : localQuestions;
  } catch (error) {
    console.warn("Chargement Supabase indisponible, banque locale utilisée:", error);
    return localQuestions;
  }
}

function prepareQuestion(question) {
  const options = shuffleStrong(question.options);
  return {
    ...question,
    options,
    selectedIds: []
  };
}

function populateSelect(select, items, getValue, getLabel, selectedValue = "") {
  select.innerHTML = "";
  items.forEach((item) => {
    const optionElement = document.createElement("option");
    optionElement.value = getValue(item);
    optionElement.textContent = getLabel(item);
    select.appendChild(optionElement);
  });
  const values = items.map(getValue);
  if (selectedValue && values.includes(selectedValue)) {
    select.value = selectedValue;
  } else if (items[0]) {
    select.value = getValue(items[0]);
  }
}

function populateForm() {
  populateSelect($("#major"), MAJORS, (item) => item.id, (item) => labelFromKey(item.labelKey), $("#major").value || MAJORS[0].id);
  populateSelect($("#eval-type"), EVAL_TYPES, (item) => item.id, (item) => labelFromKey(item.labelKey), $("#eval-type").value || EVAL_TYPES[0].id);
  populateSubjects();
}

function populateSubjects() {
  const majorId = $("#major").value || MAJORS[0].id;
  const subjects = SUBJECTS_BY_MAJOR[majorId] || [];
  populateSelect($("#subject"), subjects, (item) => item.id, (item) => labelFromKey(item.labelKey), $("#subject").value || subjects[0]?.id);
}

function applyI18n() {
  document.documentElement.lang = state.lang;
  document.title = `${PLATFORM_NAME} - ${tr("main_title")}`;
  refreshStudentLabels();

  $$("[data-i18n]").forEach((element) => {
    element.textContent = tr(element.dataset.i18n);
  });

  $$("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = tr(element.dataset.i18nPlaceholder);
  });

  $$("[data-i18n-title]").forEach((element) => {
    element.title = tr(element.dataset.i18nTitle);
    element.setAttribute("aria-label", tr(element.dataset.i18nTitle));
  });

  $$(".platform-name").forEach((element) => {
    element.textContent = PLATFORM_NAME;
  });

  $$(".lang-btn").forEach((button) => {
    const active = button.dataset.lang === state.lang;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", String(active));
  });

  populateForm();
  updateHeader();
  updateProgress();
  if (state.examActive) renderQuestion();
  if (state.result) renderResult();
}

function changeLang(lang) {
  state.lang = lang;
  localStorage.setItem("evalia-lang", lang);
  applyI18n();
}

function notify(message, type = "info") {
  const toast = $("#toast");
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  clearTimeout(notify.timer);
  notify.timer = setTimeout(() => toast.classList.remove("show"), 3600);
}

function validateForm() {
  const name = $("#name").value.trim();
  const school = $("#school").value.trim();
  const majorId = $("#major").value;
  const subjectId = $("#subject").value;
  const evalTypeId = $("#eval-type").value;
  const academicYear = $("#academic-year").value;

  if (!name || !school || !majorId || !subjectId || !evalTypeId || !academicYear) {
    notify(tr("err_fields"), "error");
    return null;
  }

  const major = MAJORS.find((item) => item.id === majorId);
  const subject = (SUBJECTS_BY_MAJOR[majorId] || []).find((item) => item.id === subjectId);
  const evalType = EVAL_TYPES.find((item) => item.id === evalTypeId);

  return {
    name,
    school,
    majorId,
    major: labelFromKey(major.labelKey),
    subjectId,
    subject: labelFromKey(subject.labelKey),
    evalTypeId,
    evalType: labelFromKey(evalType.labelKey),
    academicYear
  };
}

async function startExam() {
  const student = validateForm();
  if (!student) return;

  const startButton = $("#start-btn");
  startButton.disabled = true;
  startButton.textContent = tr("btn_starting");

  state.student = student;
  state.timeLeft = DURATION_MIN * 60;
  state.cheatCount = 0;
  state.current = 0;
  state.result = null;

  const pool = await loadQuestions();
  if (pool.length < REQUIRED_Q) {
    notify(`${tr("err_questions")} (${pool.length}/${REQUIRED_Q})`, "error");
    startButton.disabled = false;
    startButton.textContent = tr("btn_start");
    return;
  }

  const textPool = pool.filter((question) => question.type === "text");
  const choicePool = pool.filter((question) => question.type !== "text");
  const textTarget = Math.min(2, textPool.length);
  const selectedQuestions = [
    ...shuffleStrong(textPool).slice(0, textTarget),
    ...shuffleStrong(choicePool).slice(0, REQUIRED_Q - textTarget)
  ];

  state.questions = shuffleStrong(selectedQuestions).map(prepareQuestion);
  state.answers = state.questions.map((question) => question.type === "text" ? "" : []);
  state.examActive = true;

  $("#login-screen").hidden = true;
  $("#result-screen").hidden = true;
  $("#socratic-assistant-container").hidden = true;
  $("#app-header").hidden = false;
  $("#app-content").hidden = false;
  $("#app-footer").hidden = false;
  document.body.classList.add("exam-active");

  updateHeader();
  renderQuestion();
  renderPalette();
  updateProgress();
  startTimer();
  bindSecurityWatchers();

  document.documentElement.requestFullscreen?.().catch(() => notify(tr("fullscreen_blocked"), "warning"));
  startButton.disabled = false;
  startButton.textContent = tr("btn_start");
}

function startTimer() {
  clearInterval(state.timer);
  $("#timer").textContent = formatTime(state.timeLeft);
  state.timer = setInterval(() => {
    state.timeLeft -= 1;
    $("#timer").textContent = formatTime(state.timeLeft);
    if (state.timeLeft <= 0) finishExam("time");
  }, 1000);
}

function formatTime(totalSeconds) {
  const safe = Math.max(0, totalSeconds);
  const minutes = Math.floor(safe / 60).toString().padStart(2, "0");
  const seconds = (safe % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

let watchersBound = false;
function bindSecurityWatchers() {
  if (watchersBound) return;
  watchersBound = true;

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && state.examActive) flagSecurityAlert();
  });

  document.addEventListener("fullscreenchange", () => {
    if (!document.fullscreenElement && state.examActive && !state.result) flagSecurityAlert();
  });
}

function flagSecurityAlert() {
  state.cheatCount += 1;
  $("#warn-count").textContent = state.cheatCount;

  if (state.cheatCount >= 3) {
    notify(tr("err_security_stop"), "error");
    finishExam("security");
    return;
  }

  $("#cheat-overlay").hidden = false;
}

function closeCheat() {
  $("#cheat-overlay").hidden = true;
  document.documentElement.requestFullscreen?.().catch(() => {});
}

function updateHeader() {
  if (!state.student.name) return;
  $("#user-display").innerHTML = `
    <strong>${escapeHtml(state.student.name)}</strong>
    <span>${escapeHtml(state.student.major)}</span>
    <span>${escapeHtml(state.student.subject)}</span>
  `;
  $("#exam-context").textContent = `${state.student.evalType} · ${state.student.academicYear}`;
}

function renderQuestion() {
  const question = state.questions[state.current];
  if (!question) return;

  const isMultiple = question.type === "multiple";
  const isText = question.type === "text";
  const choiceLabel = isText
    ? tr("text_choice")
    : isMultiple
      ? tr("multiple_choice")
      : tr("single_choice");
  const parenthesis = isText
    ? tr("required_text")
    : tr("required_answers", { count: question.requiredAnswers });

  $("#quiz-questions").innerHTML = `
    <article class="question-card active" aria-labelledby="question-title">
      <div class="q-tag">${escapeHtml(question.category)} · ${choiceLabel}</div>
      <div class="q-text" id="question-title">${state.current + 1}. ${escapeHtml(localizeValue(question.question))} <span class="q-count">(${escapeHtml(parenthesis)})</span></div>
      ${isText ? renderTextAnswer() : `
        <div class="options-list" role="${isMultiple ? "group" : "radiogroup"}">
          ${question.options.map((answerOption) => renderOption(question, answerOption)).join("")}
        </div>
      `}
    </article>
  `;

  $("#q-indicator").textContent = tr("question_of", { current: state.current + 1, total: REQUIRED_Q });
  $("#prev-btn").disabled = state.current === 0;
  $("#next-btn").hidden = state.current === REQUIRED_Q - 1;
  $("#finish-btn").hidden = state.current !== REQUIRED_Q - 1;
  updateProgress();
}

function renderTextAnswer() {
  const value = state.answers[state.current] || "";
  return `
    <div class="text-answer-box">
      <label for="text-answer">${tr("write_answer")}</label>
      <textarea id="text-answer" rows="5" data-text-answer>${escapeHtml(value)}</textarea>
    </div>
  `;
}

function renderOption(question, answerOption) {
  const checked = state.answers[state.current].includes(answerOption.id);
  const role = question.type === "multiple" ? "checkbox" : "radio";
  return `
    <button class="option ${checked ? "selected" : ""} ${question.type}" type="button"
      role="${role}" aria-checked="${checked}" data-option-id="${escapeHtml(answerOption.id)}">
      <span class="marker" aria-hidden="true"></span>
      <span>${escapeHtml(localizeValue(answerOption.text))}</span>
    </button>
  `;
}

function selectOption(optionId) {
  const question = state.questions[state.current];
  if (question.type === "text") return;
  const currentAnswers = state.answers[state.current];

  if (question.type === "single") {
    state.answers[state.current] = [optionId];
  } else if (currentAnswers.includes(optionId)) {
    state.answers[state.current] = currentAnswers.filter((id) => id !== optionId);
  } else if (currentAnswers.length >= question.requiredAnswers) {
    notify(tr("warn_many", { count: question.requiredAnswers }), "warning");
    return;
  } else {
    state.answers[state.current] = [...currentAnswers, optionId];
  }

  renderQuestion();
  renderPalette();
}

function updateTextAnswer(value) {
  state.answers[state.current] = value;
  renderPalette();
  updateProgress();
}

function isQuestionAnswered(question, index) {
  const answer = state.answers[index];
  if (question.type === "text") return typeof answer === "string" && answer.trim().length > 0;
  return Array.isArray(answer) && answer.length === question.requiredAnswers;
}

function renderPalette() {
  $("#palette-grid").innerHTML = state.questions.map((question, index) => {
    const answered = isQuestionAnswered(question, index);
    return `
      <button type="button" class="p-btn ${index === state.current ? "active" : ""} ${answered ? "answered" : ""}"
        data-question-index="${index}" aria-label="${tr("txt_question")} ${index + 1}">
        ${index + 1}
      </button>
    `;
  }).join("");
  updateProgress();
}

function updateProgress() {
  if (!state.questions.length) return;
  const answered = state.questions.filter((question, index) => isQuestionAnswered(question, index)).length;
  $("#answered-count").textContent = `${answered}/${REQUIRED_Q} ${tr("answered")}`;
  $("#progress-fill").style.width = `${Math.round((answered / REQUIRED_Q) * 100)}%`;
}

function goToQuestion(index) {
  if (index < 0 || index >= REQUIRED_Q) return;
  state.current = index;
  renderQuestion();
  renderPalette();
}

function nav(delta) {
  goToQuestion(state.current + delta);
}

function validateCompletion() {
  return state.questions.every((question, index) => isQuestionAnswered(question, index));
}

function checkFinish() {
  if (!validateCompletion()) {
    notify(tr("err_empty"), "warning");
    return;
  }
  if (window.confirm(tr("err_confirm"))) finishExam("submitted");
}

function sameSet(a, b) {
  if (a.length !== b.length) return false;
  const expected = new Set(b);
  return a.every((item) => expected.has(item));
}

function normalizeText(value) {
  return String(value || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function gradeTextAnswer(question, answer) {
  const normalizedAnswer = normalizeText(answer);
  const accepted = localizeValue(question.answerTexts);
  return (Array.isArray(accepted) ? accepted : [accepted])
    .map(normalizeText)
    .some((expected) => expected && normalizedAnswer.includes(expected));
}

function gradeExam(reason) {
  let score = 0;
  const details = state.questions.map((question, index) => {
    const answer = state.answers[index] || (question.type === "text" ? "" : []);
    const correct = question.type === "text"
      ? gradeTextAnswer(question, answer)
      : sameSet(answer, question.answerIds);
    if (correct) score += 1;
    return { question, selectedIds: answer, correct };
  });

  const status = reason === "security"
    ? "status_disqualified"
    : score >= PASS_SCORE
      ? "status_pass"
      : "status_fail";

  return {
    score,
    total: REQUIRED_Q,
    reason,
    status,
    details,
    completedAt: new Date(),
    cheatCount: state.cheatCount
  };
}

async function finishExam(reason = "submitted") {
  if (!state.examActive && state.result) return;
  state.examActive = false;
  clearInterval(state.timer);

  state.result = gradeExam(reason);
  document.exitFullscreen?.().catch(() => {});
  $("#app-header").hidden = true;
  $("#app-content").hidden = true;
  $("#app-footer").hidden = true;
  $("#cheat-overlay").hidden = true;
  $("#result-screen").hidden = false;
  document.body.classList.remove("exam-active");
  renderResult();
  await saveResult();
}

function renderResult() {
  const result = state.result;
  if (!result) return;

  $("#res-title").textContent = tr("res_title");
  $("#res-subtitle").textContent = `${state.student.subject} · ${state.student.evalType}`;
  $("#res-name").textContent = state.student.name;
  $("#res-school").textContent = state.student.school;
  $("#res-major").textContent = state.student.major;
  $("#res-subject").textContent = state.student.subject;
  $("#res-type").textContent = state.student.evalType;
  $("#res-year").textContent = state.student.academicYear;
  $("#res-date").textContent = result.completedAt.toLocaleString(state.lang === "fr" ? "fr-FR" : "en-US", { dateStyle: "full", timeStyle: "short" });
  $("#res-cheats").textContent = `${result.cheatCount}/3`;
  $("#final-score").textContent = `${result.score}/${result.total}`;
  $("#final-decision").textContent = tr(result.status);
  $("#final-decision").className = result.status === "status_pass" ? "success-text" : "danger-text";

  renderCategoryStats(result.details);
  renderCorrections(result.details);
}

function renderCategoryStats(details) {
  const stats = {};
  details.forEach(({ question, correct }) => {
    if (!stats[question.category]) stats[question.category] = { total: 0, score: 0 };
    stats[question.category].total += 1;
    if (correct) stats[question.category].score += 1;
  });

  $("#category-stats-container").innerHTML = Object.entries(stats).map(([category, item]) => {
    const percent = Math.round((item.score / item.total) * 100);
    return `
      <div class="cat-stat-row">
        <div class="cat-label">
          <span>${escapeHtml(category)}</span>
          <span>${percent}%</span>
        </div>
        <div class="progress-bg"><div class="progress-fill ${percent >= 70 ? "good" : percent >= 50 ? "medium" : "low"}" style="width:${percent}%"></div></div>
      </div>
    `;
  }).join("");
}

function optionTextById(question, id) {
  return localizeValue(question.options.find((item) => item.id === id)?.text) || "";
}

function renderCorrections(details) {
  $("#correction-area").innerHTML = details.map(({ question, selectedIds, correct }, index) => {
    const isText = question.type === "text";
    const selectedText = isText
      ? escapeHtml(selectedIds || tr("empty_answer"))
      : selectedIds.length
        ? selectedIds.map((id) => escapeHtml(optionTextById(question, id))).join(", ")
        : tr("empty_answer");
    const acceptedText = localizeValue(question.answerTexts);
    const goodText = isText
      ? escapeHtml((Array.isArray(acceptedText) ? acceptedText : [acceptedText]).join(", "))
      : question.answerIds.map((id) => escapeHtml(optionTextById(question, id))).join(", ");
    const goodLabel = isText || question.answerIds.length > 1 ? tr("txt_good_answers") : tr("txt_good_ans");

    return `
      <article class="correction-item ${correct ? "correct" : "incorrect"}">
        <div class="correction-head">
          <strong>${tr("txt_question")} ${index + 1}</strong>
          <span>${correct ? tr("txt_correct") : tr("txt_incorrect")}</span>
        </div>
        <p>${escapeHtml(localizeValue(question.question))}</p>
        <div class="correction-answer">
          <div><strong>${tr("txt_your_ans")}</strong> ${selectedText}</div>
          ${correct ? "" : `<div><strong>${goodLabel}</strong> ${goodText}</div>`}
        </div>
        <div class="correction-explanation"><strong>${tr("txt_expl")}</strong> ${escapeHtml(localizeValue(question.explanation))}</div>
      </article>
    `;
  }).join("");
}

async function saveResult() {
  if (!supabaseClient || !state.result) return;

  $("#mail-status").textContent = tr("save_pending");
  $("#mail-status").className = "status-text";

  const payload = {
    student_name: state.student.name,
    school: state.student.school,
    major: state.student.major,
    subject: state.student.subject,
    eval_type: state.student.evalType,
    academic_year: state.student.academicYear,
    score: state.result.score,
    total_questions: state.result.total,
    cheat_count: state.result.cheatCount
  };

  try {
    const { error } = await supabaseClient.from("results").insert([payload]);
    if (error) throw error;
    $("#mail-status").textContent = tr("save_success");
    $("#mail-status").className = "status-text success-text";
  } catch (error) {
    console.error("Erreur Supabase:", error);
    $("#mail-status").textContent = tr("save_error");
    $("#mail-status").className = "status-text danger-text";
  }
}

function buildAiRequestPayload(payload) {
  if (payload.type !== "tutor") return payload;
  return {
    ...payload,
    model: AI_TUTOR_MODEL,
    temperature: AI_TUTOR_TEMPERATURE,
    messages: [
      { role: "system", content: buildTutorSystemRole() },
      { role: "user", content: payload.prompt || payload.message }
    ]
  };
}

async function callGroqTutor(payload) {
  if (!GROQ_API_KEY || payload.type !== "tutor") return null;

  try {
    const requestPayload = buildAiRequestPayload(payload);
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`
      },
      body: JSON.stringify({
        model: requestPayload.model || AI_TUTOR_MODEL,
        messages: requestPayload.messages,
        temperature: requestPayload.temperature ?? AI_TUTOR_TEMPERATURE
      })
    });

    const data = await response.json();
    if (!response.ok) throw new Error(data.error?.message || `Groq endpoint ${response.status}`);
    return data.choices?.[0]?.message?.content || null;
  } catch (error) {
    console.warn("Groq IA indisponible:", error);
    return null;
  }
}

async function callAI(payload) {
  if (payload.type === "tutor") {
    const directGroqReply = await callGroqTutor(payload);
    if (directGroqReply) return directGroqReply;
  }

  if (!AI_PROXY_ENDPOINT) return null;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 12000);
  try {
    const headers = { "Content-Type": "application/json" };
    if (AI_PROXY_ENDPOINT.includes("supabase.co")) {
      headers.apikey = SUPABASE_ANON_KEY;
      headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
    }
    const response = await fetch(AI_PROXY_ENDPOINT, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify(buildAiRequestPayload(payload))
    });
    if (!response.ok) throw new Error(`AI endpoint ${response.status}`);
    const data = await response.json();
    return data.message
      || data.text
      || data.content
      || data.output_text
      || data.choices?.[0]?.message?.content
      || null;
  } catch (error) {
    console.warn("Endpoint IA indisponible:", error);
    return null;
  } finally {
    clearTimeout(timeoutId);
  }
}

function getStudentFirstName() {
  const parts = state.student.name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const raw = parts.length > 1 ? parts[parts.length - 1] : parts[0] || (state.lang === "en" ? "student" : "étudiant");
  return raw.charAt(0).toUpperCase() + raw.slice(1).toLowerCase();
}

function getCategoryStats(details = state.result?.details || []) {
  const stats = {};
  details.forEach(({ question, correct }) => {
    if (!stats[question.category]) stats[question.category] = { category: question.category, total: 0, score: 0, percent: 0 };
    stats[question.category].total += 1;
    if (correct) stats[question.category].score += 1;
  });

  return Object.values(stats)
    .map((item) => ({ ...item, percent: Math.round((item.score / item.total) * 100) }))
    .sort((a, b) => a.percent - b.percent || a.category.localeCompare(b.category));
}

function getCategoryTip(category, percent) {
  const key = normalizeText(category);
  const frTips = [
    { keys: ["javascript", "algorithmique", "donnees", "api"], low: "reprends les définitions, écris 2 ou 3 petits exemples, puis explique chaque ligne avec tes mots.", mid: "tu as les bases ; consolide avec des exercices courts et chronométrés.", high: "continue avec des cas pratiques un peu plus variés pour garder ce niveau." },
    { keys: ["html", "css", "web", "frontend", "interface"], low: "revois la différence entre structure, style et interaction, puis refais une mini-page simple.", mid: "travaille surtout la précision des rôles de chaque fichier et des propriétés courantes.", high: "très bon socle ; entraîne-toi maintenant sur la qualité responsive et l'accessibilité." },
    { keys: ["base", "sql", "supabase"], low: "revois les notions de table, ligne, colonne, SELECT et règles d'accès.", mid: "tu comprends l'essentiel ; entraîne-toi à lire les questions SQL avec calme.", high: "bonne maîtrise ; garde le réflexe de penser sécurité et validation des données." },
    { keys: ["reseau", "ip", "dns", "wifi", "maintenance", "materiel"], low: "revois les rôles des équipements, les commandes de diagnostic et les règles de sécurité matérielle.", mid: "tes bases sont là ; refais des schémas simples de réseau et des cas de panne.", high: "bon niveau ; continue avec des scénarios de diagnostic plus complets." },
    { keys: ["design", "couleur", "typographie", "image", "composition", "logo"], low: "revois les principes visuels un par un : contraste, alignement, lisibilité et cohérence.", mid: "tu progresses ; compare de bonnes maquettes et note pourquoi elles sont lisibles.", high: "très bon regard graphique ; travaille maintenant la justification de tes choix." },
    { keys: ["montage", "video", "audio", "timeline", "export", "narration"], low: "revois le vocabulaire de base : timeline, plan, raccord, audio, export.", mid: "tu tiens les bases ; entraîne-toi à relier chaque notion à une situation de montage.", high: "bonne compréhension ; continue avec des mini-projets de montage complets." }
  ];
  const enTips = [
    { keys: ["javascript", "algorithm", "data", "api"], low: "review the definitions, write 2 or 3 tiny examples, then explain each line in your own words.", mid: "your basics are there; reinforce them with short timed exercises.", high: "keep practicing with slightly more varied practical cases." },
    { keys: ["html", "css", "web", "frontend", "interface"], low: "review the difference between structure, style and interaction, then rebuild a small page.", mid: "focus on the role of each file and the most common properties.", high: "strong foundation; now practice responsive quality and accessibility." },
    { keys: ["database", "sql", "supabase"], low: "review tables, rows, columns, SELECT and access rules.", mid: "you understand the essentials; practice reading SQL questions calmly.", high: "good mastery; keep thinking about security and data validation." },
    { keys: ["network", "ip", "dns", "wifi", "maintenance", "hardware"], low: "review device roles, diagnostic commands and hardware safety rules.", mid: "your foundation is present; redraw simple networks and troubleshooting cases.", high: "good level; continue with fuller troubleshooting scenarios." },
    { keys: ["design", "color", "typography", "image", "composition", "logo"], low: "review visual principles one by one: contrast, alignment, readability and consistency.", mid: "you are progressing; compare good layouts and explain why they are readable.", high: "good visual judgment; now work on justifying your choices." },
    { keys: ["editing", "video", "audio", "timeline", "export", "story"], low: "review the basic vocabulary: timeline, shot, cut, audio and export.", mid: "you have the basics; connect each concept to a real editing situation.", high: "good understanding; continue with complete mini editing projects." }
  ];

  const tips = state.lang === "en" ? enTips : frTips;
  const match = tips.find((item) => item.keys.some((needle) => key.includes(needle)));
  const fallback = state.lang === "en"
    ? { low: "review this category from the definitions, then practice with simple examples.", mid: "reinforce this category with targeted exercises.", high: "keep this strength active with regular practice." }
    : { low: "reprends cette catégorie depuis les définitions, puis entraîne-toi sur des exemples simples.", mid: "renforce cette catégorie avec des exercices ciblés.", high: "garde ce point fort actif avec un entraînement régulier." };
  const selected = match || fallback;
  return percent >= 80 ? selected.high : percent >= 50 ? selected.mid : selected.low;
}

function buildLocalCoachAdvice() {
  const result = state.result;
  const firstName = getStudentFirstName();
  const percentage = Math.round((result.score / result.total) * 100);
  const categoryStats = getCategoryStats(result.details);
  const strong = categoryStats.filter((item) => item.percent >= 70);
  const weak = categoryStats.filter((item) => item.percent < 50);

  if (state.lang === "en") {
    const intro = result.status === "status_pass"
      ? `Well done ${firstName}, you completed the assessment with ${result.score}/${result.total} (${percentage}%). That is a solid result, and you can build on it.`
      : `Good effort ${firstName}, you completed the assessment with ${result.score}/${result.total} (${percentage}%). The report shows exactly where to focus next.`;
    const lines = [
      intro,
      "",
      "Personalized category advice:",
      ...categoryStats.map((item) => `• ${item.category}: ${item.score}/${item.total} (${item.percent}%). ${getCategoryTip(item.category, item.percent)}`),
      "",
      strong.length
        ? `Your strongest area: ${strong.map((item) => item.category).join(", ")}. Keep practicing it so it stays reliable.`
        : "You do not yet have a clearly dominant category, so short regular revision sessions will help you stabilize the basics.",
      weak.length
        ? `Priority for revision: ${weak.map((item) => item.category).join(", ")}. Start there before trying a new assessment.`
        : "No category is critically low. Your next goal is consistency and fewer small mistakes.",
      "For the next attempt, read the expected number of answers carefully and answer typed questions with the key technical word first."
    ];
    return lines.join("\n");
  }

  const intro = result.status === "status_pass"
    ? `Bravo ${firstName}, tu as terminé ton évaluation avec ${result.score}/${result.total} (${percentage} %). C'est un résultat encourageant, et tu peux encore le consolider.`
    : `Courage ${firstName}, tu as terminé ton évaluation avec ${result.score}/${result.total} (${percentage} %). Le rapport montre clairement où concentrer tes efforts maintenant.`;
  const lines = [
    intro,
    "",
    "Conseils personnalisés par catégorie :",
    ...categoryStats.map((item) => `• ${item.category} : ${item.score}/${item.total} (${item.percent} %). ${getCategoryTip(item.category, item.percent)}`),
    "",
    strong.length
      ? `Ton point fort : ${strong.map((item) => item.category).join(", ")}. Continue à l'entretenir pour garder cette avance.`
      : "Tu n'as pas encore de catégorie nettement dominante : de petites révisions régulières vont stabiliser tes bases.",
    weak.length
      ? `Priorité de révision : ${weak.map((item) => item.category).join(", ")}. Commence par ces notions avant de relancer une épreuve.`
      : "Aucune catégorie n'est vraiment critique. Ton prochain objectif est la régularité et la réduction des petites erreurs.",
    "Pour la prochaine tentative, lis bien le nombre de réponses attendues et, dans les réponses à saisir, écris d'abord le mot technique principal."
  ];
  return lines.join("\n");
}

function formatAiText(text) {
  return escapeHtml(text || "")
    .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
    .replace(/\n/g, "<br>");
}

function currentLearningContext() {
  return {
    major: $("#major")?.selectedOptions?.[0]?.textContent || state.student.major || "",
    subject: $("#subject")?.selectedOptions?.[0]?.textContent || state.student.subject || "",
    evalType: $("#eval-type")?.selectedOptions?.[0]?.textContent || state.student.evalType || ""
  };
}

function buildTutorSystemRole() {
  return state.lang === "en"
    ? "You are Evalia AI's educational tutor. Answer every student question clearly and simply, in 2 to 4 short sentences. Cover any domain: networking, maintenance, graphic design, audiovisual editing, web development, digital culture or study methods. Give a concrete example when useful. If the student is in an active assessment, do not give cheating answers; explain the concept and method instead."
    : "Tu es le tuteur pédagogique d'Evalia AI. Réponds à toutes les questions de l'étudiant de façon claire et simple, en 2 à 4 phrases courtes. Tu peux traiter tous les domaines : réseau, maintenance, infographie, montage audiovisuel, développement web, culture numérique ou méthode de travail. Donne un exemple concret quand c'est utile. Si l'étudiant est en évaluation active, ne donne pas de réponse de triche ; explique plutôt la notion et la méthode.";
}

function buildTutorPrompt(userQuestion) {
  const ctx = currentLearningContext();
  return [
    state.lang === "en" ? "Answer in English." : "Réponds en français.",
    `Contexte : filière=${ctx.major || "non précisée"} ; matière=${ctx.subject || "non précisée"} ; type d'évaluation=${ctx.evalType || "non précisé"}.`,
    `Question : ${userQuestion}`
  ].join("\n");
}

function responseBlock(fr, en) {
  return state.lang === "en" ? en : fr;
}

function extractAskedTerm(question) {
  const clean = String(question || "").trim().replace(/[?.!]+$/g, "");
  const patterns = [
    /(?:c'est quoi|c est quoi|qu'est-ce que|qu est ce que|explique moi|explique|définis|definis|parle moi de|que signifie)\s+(.+)/i,
    /(?:what is|explain|define|what does)\s+(.+)/i
  ];
  for (const pattern of patterns) {
    const match = clean.match(pattern);
    if (match?.[1]) return match[1].trim();
  }
  return clean.length <= 42 ? clean : "";
}

function tutorKeyMatches(normalizedText, key) {
  const normalizedKey = normalizeText(key);
  if (!normalizedKey) return false;
  if (!normalizedKey.includes(" ") && normalizedKey.length <= 3) {
    const escaped = normalizedKey.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(^|\\s)${escaped}(\\s|$)`).test(normalizedText);
  }
  return normalizedText.includes(normalizedKey);
}

function buildLocalTutorReply(userQuestion) {
  const ctx = currentLearningContext();
  const text = normalizeText(userQuestion);
  const subject = ctx.subject || (state.lang === "en" ? "the selected subject" : "la matière sélectionnée");
  const major = ctx.major || (state.lang === "en" ? "your program" : "ta filière");

  const topics = [
    { keys: ["bonjour", "salut", "hello", "hi", "bonsoir"], fr: { title: "bienvenue", definition: `Je suis ton tuteur IA pour ${subject}. Je peux expliquer une notion, donner un exemple ou t'aider à réviser avant l'épreuve.`, example: "Tu peux écrire : « explique DNS », « c'est quoi CSS ? », « donne un exemple de SELECT » ou « comment répondre à une question multiple ? »", exam: "Pose une question courte avec le mot qui te bloque, et je te répondrai directement." }, en: { title: "welcome", definition: `I am your AI tutor for ${subject}. I can explain a concept, give an example, or help you revise before the assessment.`, example: "You can write: 'explain DNS', 'what is CSS?', 'give an example of SELECT', or 'how do I answer a multiple-answer question?'", exam: "Ask a short question with the word blocking you, and I will answer directly." } },
    { keys: ["html", "balise", "tag", "structure page"], fr: { title: "HTML", definition: "HTML est le langage qui structure le contenu d'une page web. Il sert à créer les titres, paragraphes, images, liens, listes, tableaux et formulaires.", example: "Exemple : <button>Envoyer</button> crée un bouton, et <h1>Titre</h1> crée un grand titre.", exam: "Si la question parle de structure ou de balise, la réponse est souvent liée à HTML." }, en: { title: "HTML", definition: "HTML is the language that structures the content of a web page: headings, paragraphs, images, links, lists, tables and forms.", example: "Example: <button>Send</button> creates a button, and <h1>Title</h1> creates a main heading.", exam: "If the question is about structure or tags, the answer is often related to HTML." } },
    { keys: ["css", "style", "apparence", "couleur", "margin", "padding", "responsive"], fr: { title: "CSS", definition: "CSS sert à rendre une page jolie et lisible. Il contrôle les couleurs, les tailles, les espacements, les bordures, les alignements et l'adaptation mobile.", example: "Exemple : margin ajoute de l'espace à l'extérieur d'un élément, alors que padding ajoute de l'espace à l'intérieur.", exam: "Si la question parle de couleur, mise en page ou responsive, pense à CSS." }, en: { title: "CSS", definition: "CSS makes a page readable and visually polished. It controls colors, sizes, spacing, borders, alignment and mobile adaptation.", example: "Example: margin adds space outside an element, while padding adds space inside it.", exam: "If the question mentions color, layout or responsiveness, think CSS." } },
    { keys: ["javascript", "js", "fonction", "variable", "const", "let"], fr: { title: "JavaScript", definition: "JavaScript rend une page interactive. Il permet de réagir aux clics, vérifier un formulaire, changer le contenu affiché ou calculer un résultat.", example: "Exemple : const score = 10; crée une constante appelée score. Une fonction peut ensuite utiliser ce score pour afficher une note.", exam: "Si la question parle d'action, d'événement, de calcul ou d'interactivité, pense à JavaScript." }, en: { title: "JavaScript", definition: "JavaScript makes a page interactive. It reacts to clicks, checks forms, changes displayed content or calculates results.", example: "Example: const score = 10; creates a constant named score. A function can then use that score to display a grade.", exam: "If the question mentions action, event, calculation or interactivity, think JavaScript." } },
    { keys: ["json", "json.parse", "parse"], fr: { title: "JSON", definition: "JSON est un format simple pour échanger des données entre une application et un serveur. Il ressemble à un objet avec des clés et des valeurs.", example: "Exemple : {\"nom\":\"Louise\",\"score\":15}. En JavaScript, JSON.parse transforme ce texte en objet utilisable.", exam: "Si on demande comment convertir une chaîne JSON en objet, la réponse attendue est souvent JSON.parse." }, en: { title: "JSON", definition: "JSON is a simple format for exchanging data between an app and a server. It looks like an object with keys and values.", example: "Example: {\"name\":\"Louise\",\"score\":15}. In JavaScript, JSON.parse turns this text into a usable object.", exam: "If asked how to convert a JSON string into an object, the expected answer is often JSON.parse." } },
    { keys: ["sql", "select", "insert", "update", "table", "base de donnees", "database"], fr: { title: "SQL et base de données", definition: "Une base de données stocke les informations dans des tables. SQL est le langage utilisé pour lire, ajouter ou modifier ces informations.", example: "Exemple : SELECT * FROM results; lit toutes les lignes de la table results.", exam: "SELECT sert à lire, INSERT à ajouter, UPDATE à modifier et DELETE à supprimer." }, en: { title: "SQL and database", definition: "A database stores information in tables. SQL is the language used to read, add or change this information.", example: "Example: SELECT * FROM results; reads all rows from the results table.", exam: "SELECT reads, INSERT adds, UPDATE changes and DELETE removes." } },
    { keys: ["supabase", "rls", "row level", "anon", "cle"], fr: { title: "Supabase et RLS", definition: "Supabase permet d'utiliser une base de données depuis une application web. La clé anon peut être publique, mais les règles RLS doivent protéger les tables.", example: "Exemple : une règle RLS peut autoriser l'ajout d'un résultat, mais empêcher un étudiant de lire les résultats des autres.", exam: "À retenir : ne mets jamais une clé privée ou service_role dans app.js." }, en: { title: "Supabase and RLS", definition: "Supabase lets a web app use a database. The anon key can be public, but RLS policies must protect tables.", example: "Example: an RLS policy can allow inserting a result but prevent a student from reading other students' results.", exam: "Remember: never put a private or service_role key in app.js." } },
    { keys: ["qcm", "choix multiple", "reponse multiple", "cocher", "plusieurs"], fr: { title: "question à réponses multiples", definition: "Une question à réponses multiples demande plusieurs bonnes réponses. Il faut respecter exactement le nombre indiqué entre parenthèses.", example: "Exemple : si la question indique « 2 réponse(s) attendue(s) », tu dois cocher exactement 2 propositions.", exam: "Lis d'abord la parenthèse, puis élimine les réponses clairement fausses." }, en: { title: "multiple-answer question", definition: "A multiple-answer question expects several correct answers. You must select exactly the number shown in parentheses.", example: "Example: if the question says '2 expected answers', select exactly 2 options.", exam: "Read the parentheses first, then eliminate clearly wrong options." } },
    { keys: ["saisie", "saisir", "ecrire", "taper", "texte", "reponse libre"], fr: { title: "réponse à saisir", definition: "Une réponse à saisir demande d'écrire toi-même le mot ou la courte réponse attendue.", example: "Exemple : si on demande « format vidéo courant pour le web », écris d'abord MP4.", exam: "Écris le mot technique principal en premier, sans phrase trop longue." }, en: { title: "typed answer", definition: "A typed answer asks you to write the expected word or short answer yourself.", example: "Example: if asked for a common web video format, write MP4 first.", exam: "Write the main technical keyword first, without a long sentence." } },
    { keys: ["algorithme", "algorithmique", "pseudo code", "pseudocode"], fr: { title: "algorithmique", definition: "L'algorithmique consiste à décrire clairement les étapes nécessaires pour résoudre un problème. C'est la logique avant le code.", example: "Pour calculer une moyenne : 1) additionner les notes, 2) diviser par le nombre de notes, 3) afficher le résultat.", exam: "Si la question demande une méthode ou une suite d'étapes, pense algorithme." }, en: { title: "algorithmics", definition: "Algorithmics describes clear steps to solve a problem. It is the logic before code.", example: "To calculate an average: 1) add the grades, 2) divide by the number of grades, 3) display the result.", exam: "If the question asks for a method or steps, think algorithm." } },
    { keys: ["boucle", "repeter", "iteration", "for", "while"], fr: { title: "boucle", definition: "Une boucle sert à répéter plusieurs fois une instruction ou un bloc d'instructions.", example: "Exemple : afficher les nombres de 1 à 10 peut se faire avec une boucle for.", exam: "Si la question parle de répétition, la réponse attendue est souvent boucle." }, en: { title: "loop", definition: "A loop repeats an instruction or block of instructions several times.", example: "Example: displaying numbers from 1 to 10 can be done with a for loop.", exam: "If the question mentions repetition, the expected answer is often loop." } },
    { keys: ["condition", "si", "if", "else"], fr: { title: "condition", definition: "Une condition permet d'exécuter une action seulement si un test est vrai.", example: "Exemple : si score >= 10, l'étudiant est admis ; sinon, il est non admis.", exam: "Si la question parle de choix selon un cas, pense condition." }, en: { title: "condition", definition: "A condition runs an action only if a test is true.", example: "Example: if score >= 10, the student passes; otherwise, the student fails.", exam: "If the question is about choosing depending on a case, think condition." } },
    { keys: ["api", "requete", "http", "404", "serveur"], fr: { title: "API", definition: "Une API permet à deux applications de communiquer. Une application envoie une requête et reçoit une réponse.", example: "Exemple : une page web peut demander à Supabase la liste des résultats d'examen.", exam: "Si la question parle de requête, réponse, serveur ou code 404, pense API/HTTP." }, en: { title: "API", definition: "An API lets two applications communicate. One app sends a request and receives a response.", example: "Example: a web page can ask Supabase for the list of exam results.", exam: "If the question mentions request, response, server or 404 status, think API/HTTP." } },
    { keys: ["git", "version", "commit", "branche"], fr: { title: "Git", definition: "Git est un outil qui garde l'historique du code et aide à travailler à plusieurs.", example: "Exemple : un commit enregistre une étape du projet avec un message.", exam: "Si la question parle d'historique, version ou collaboration sur le code, pense Git." }, en: { title: "Git", definition: "Git keeps code history and helps teams work together.", example: "Example: a commit saves a project step with a message.", exam: "If the question mentions history, version or code collaboration, think Git." } },
    { keys: ["reseau", "reseau informatique", "network", "lan", "internet"], fr: { title: "réseau informatique", definition: "Un réseau informatique est un ensemble d'appareils reliés entre eux pour échanger des informations. Ces appareils peuvent être des ordinateurs, téléphones, imprimantes, serveurs ou routeurs.", example: "Exemple : dans une salle de classe, plusieurs ordinateurs connectés au même Wi-Fi ou au même switch forment un réseau local. Ils peuvent partager Internet, une imprimante ou des fichiers.", exam: "Si la question parle d'appareils reliés, de partage de données ou de communication entre machines, pense à réseau informatique." }, en: { title: "computer network", definition: "A computer network is a group of devices connected together to exchange information. These devices can be computers, phones, printers, servers or routers.", example: "Example: in a classroom, several computers connected to the same Wi-Fi or switch form a local network. They can share Internet, a printer or files.", exam: "If the question mentions connected devices, data sharing or communication between machines, think computer network." } },
    { keys: ["ip", "adresse ip"], fr: { title: "adresse IP", definition: "Une adresse IP identifie un appareil sur un réseau. Elle permet aux machines de se retrouver et d'échanger des données.", example: "Exemple : 192.168.1.10 peut être l'adresse d'un ordinateur dans un réseau local.", exam: "Si la question parle d'identifier une machine sur le réseau, pense à l'adresse IP." }, en: { title: "IP address", definition: "An IP address identifies a device on a network. It allows machines to find each other and exchange data.", example: "Example: 192.168.1.10 can be a computer address in a local network.", exam: "If the question mentions identifying a machine on a network, think IP address." } },
    { keys: ["dns", "nom de domaine", "domaine"], fr: { title: "DNS", definition: "DNS traduit un nom de domaine lisible en adresse IP. C'est comme un annuaire pour Internet.", example: "Exemple : quand tu écris google.com, DNS aide à trouver l'adresse IP du serveur.", exam: "Si la question parle de transformer un nom en adresse IP, réponds DNS." }, en: { title: "DNS", definition: "DNS translates a readable domain name into an IP address. It works like an Internet directory.", example: "Example: when you type google.com, DNS helps find the server IP address.", exam: "If the question mentions turning a name into an IP address, answer DNS." } },
    { keys: ["routeur", "router"], fr: { title: "routeur", definition: "Un routeur relie plusieurs réseaux entre eux et permet souvent l'accès à Internet.", example: "Exemple : la box Internet d'une maison joue souvent le rôle de routeur entre le réseau local et Internet.", exam: "Si la question parle de relier un réseau local à Internet, pense routeur." }, en: { title: "router", definition: "A router connects several networks and often provides Internet access.", example: "Example: a home Internet box often works as a router between the local network and the Internet.", exam: "If the question is about connecting a local network to the Internet, think router." } },
    { keys: ["switch", "commutateur"], fr: { title: "switch", definition: "Un switch relie plusieurs appareils dans un réseau local. Il permet aux ordinateurs d'un même réseau de communiquer.", example: "Exemple : dans une salle informatique, les PC peuvent être branchés sur un switch.", exam: "Si la question parle de relier plusieurs machines en LAN, pense à switch." }, en: { title: "switch", definition: "A switch connects several devices in a local network. It allows computers on the same network to communicate.", example: "Example: in a computer room, PCs can be connected to a switch.", exam: "If the question is about connecting several machines in a LAN, think switch." } },
    { keys: ["ping"], fr: { title: "ping", definition: "ping est une commande qui teste si une machine répond sur le réseau.", example: "Exemple : ping 8.8.8.8 permet de vérifier si la connexion réseau fonctionne jusqu'à cette adresse.", exam: "Si la question parle de tester la connectivité, réponds ping." }, en: { title: "ping", definition: "ping is a command that tests whether a machine responds on the network.", example: "Example: ping 8.8.8.8 checks whether the network connection reaches that address.", exam: "If the question is about testing connectivity, answer ping." } },
    { keys: ["pare feu", "firewall"], fr: { title: "pare-feu", definition: "Un pare-feu filtre les communications réseau selon des règles de sécurité.", example: "Exemple : il peut bloquer une connexion entrante suspecte vers un ordinateur.", exam: "Si la question parle de filtrer ou autoriser le trafic réseau, pense pare-feu." }, en: { title: "firewall", definition: "A firewall filters network communications according to security rules.", example: "Example: it can block a suspicious incoming connection to a computer.", exam: "If the question mentions filtering or allowing network traffic, think firewall." } },
    { keys: ["rj45", "ethernet", "cable"], fr: { title: "RJ45/Ethernet", definition: "RJ45 est le connecteur utilisé couramment pour les câbles Ethernet dans un réseau filaire.", example: "Exemple : un ordinateur peut être relié à un switch avec un câble Ethernet RJ45.", exam: "Si la question parle de connecteur réseau filaire, pense RJ45." }, en: { title: "RJ45/Ethernet", definition: "RJ45 is the connector commonly used for Ethernet cables in a wired network.", example: "Example: a computer can be connected to a switch with an RJ45 Ethernet cable.", exam: "If the question mentions a wired network connector, think RJ45." } },
    { keys: ["antivirus", "virus", "malware"], fr: { title: "antivirus", definition: "Un antivirus aide à détecter, bloquer ou supprimer des logiciels malveillants.", example: "Exemple : il peut signaler un fichier suspect téléchargé depuis Internet.", exam: "Si la question parle de menace logicielle ou de protection du poste, pense antivirus." }, en: { title: "antivirus", definition: "Antivirus software helps detect, block or remove malicious software.", example: "Example: it can warn about a suspicious file downloaded from the Internet.", exam: "If the question mentions software threats or workstation protection, think antivirus." } },
    { keys: ["sauvegarde", "backup", "restauration"], fr: { title: "sauvegarde", definition: "Une sauvegarde est une copie de sécurité des données pour pouvoir les récupérer en cas de panne ou d'erreur.", example: "Exemple : copier les résultats d'examen dans un autre espace protège contre une suppression accidentelle.", exam: "Si la question parle de perte de données, pense sauvegarde et restauration." }, en: { title: "backup", definition: "A backup is a safety copy of data so it can be recovered after failure or mistake.", example: "Example: copying exam results to another location protects against accidental deletion.", exam: "If the question mentions data loss, think backup and restore." } },
    { keys: ["ram", "memoire vive"], fr: { title: "RAM", definition: "La RAM est la mémoire temporaire utilisée par l'ordinateur pendant qu'il travaille. Elle se vide quand l'ordinateur s'éteint.", example: "Exemple : ouvrir plusieurs logiciels en même temps consomme de la RAM.", exam: "Si la question parle de mémoire temporaire ou de lenteur avec plusieurs applications, pense RAM." }, en: { title: "RAM", definition: "RAM is temporary memory used while the computer is working. It clears when the computer turns off.", example: "Example: opening several programs at the same time uses RAM.", exam: "If the question mentions temporary memory or slowness with several apps, think RAM." } },
    { keys: ["ssd", "disque", "stockage"], fr: { title: "stockage", definition: "Le stockage conserve les fichiers même quand l'ordinateur est éteint. Il peut s'agir d'un SSD ou d'un disque dur.", example: "Exemple : tes documents, vidéos et logiciels sont gardés sur le stockage.", exam: "Si la question parle de conserver durablement les fichiers, pense SSD ou disque dur." }, en: { title: "storage", definition: "Storage keeps files even when the computer is turned off. It can be an SSD or a hard drive.", example: "Example: your documents, videos and software are kept in storage.", exam: "If the question mentions keeping files permanently, think SSD or hard drive." } },
    { keys: ["wifi", "wpa", "wep"], fr: { title: "sécurité Wi-Fi", definition: "Un Wi-Fi sécurisé utilise un chiffrement moderne et un mot de passe robuste. WPA2 ou WPA3 sont préférables à WEP.", example: "Exemple : un réseau avec WPA2 et une phrase de passe longue est plus sûr qu'un réseau WEP.", exam: "Si la question compare WEP et WPA2/WPA3, choisis WPA2/WPA3." }, en: { title: "Wi-Fi security", definition: "Secure Wi-Fi uses modern encryption and a strong password. WPA2 or WPA3 are better than WEP.", example: "Example: a network with WPA2 and a long passphrase is safer than a WEP network.", exam: "If the question compares WEP and WPA2/WPA3, choose WPA2/WPA3." } },
    { keys: ["rgb", "rvb"], fr: { title: "RGB/RVB", definition: "RGB ou RVB est un modèle de couleur utilisé pour les écrans. Il combine rouge, vert et bleu.", example: "Exemple : une couleur cyan peut être obtenue avec beaucoup de vert et de bleu.", exam: "Si la question parle d'écran, pense RGB/RVB ; pour l'impression, on parle plutôt CMJN." }, en: { title: "RGB", definition: "RGB is a color model used for screens. It combines red, green and blue.", example: "Example: cyan can be produced with a lot of green and blue.", exam: "If the question is about screens, think RGB; for print, think CMYK." } },
    { keys: ["cmjn", "cmyk", "impression"], fr: { title: "CMJN", definition: "CMJN est un modèle de couleur utilisé pour l'impression. Il signifie cyan, magenta, jaune et noir.", example: "Exemple : une affiche destinée à l'imprimerie est souvent préparée en CMJN.", exam: "Si la question parle d'impression, pense CMJN plutôt que RGB." }, en: { title: "CMYK", definition: "CMYK is a color model used for printing. It means cyan, magenta, yellow and black.", example: "Example: a poster for print is often prepared in CMYK.", exam: "If the question is about printing, think CMYK instead of RGB." } },
    { keys: ["pixel", "resolution image"], fr: { title: "pixel et résolution", definition: "Un pixel est le plus petit point d'une image numérique. La résolution indique le nombre de pixels en largeur et en hauteur.", example: "Exemple : 1920 x 1080 signifie 1920 pixels de large et 1080 pixels de haut.", exam: "Si la question parle de taille d'image numérique, pense pixels et résolution." }, en: { title: "pixel and resolution", definition: "A pixel is the smallest point of a digital image. Resolution indicates the number of pixels in width and height.", example: "Example: 1920 x 1080 means 1920 pixels wide and 1080 pixels high.", exam: "If the question mentions digital image size, think pixels and resolution." } },
    { keys: ["png", "transparence"], fr: { title: "PNG", definition: "PNG est un format d'image qui peut conserver la transparence.", example: "Exemple : un logo sans fond blanc peut être exporté en PNG transparent.", exam: "Si la question parle de transparence, PNG est souvent la bonne réponse." }, en: { title: "PNG", definition: "PNG is an image format that can preserve transparency.", example: "Example: a logo without a white background can be exported as transparent PNG.", exam: "If the question mentions transparency, PNG is often correct." } },
    { keys: ["jpeg", "jpg", "photo"], fr: { title: "JPEG", definition: "JPEG est un format courant pour les photographies compressées.", example: "Exemple : une photo prise avec un téléphone est souvent enregistrée en JPG/JPEG.", exam: "Si la question parle de photo compressée, pense JPEG." }, en: { title: "JPEG", definition: "JPEG is a common format for compressed photographs.", example: "Example: a photo taken with a phone is often saved as JPG/JPEG.", exam: "If the question mentions compressed photos, think JPEG." } },
    { keys: ["svg", "vectoriel", "vecteur"], fr: { title: "SVG", definition: "SVG est un format vectoriel. Il décrit des formes qui peuvent être agrandies sans perdre en qualité.", example: "Exemple : une icône SVG reste nette sur mobile comme sur grand écran.", exam: "Si la question parle d'image vectorielle sur le web, pense SVG." }, en: { title: "SVG", definition: "SVG is a vector format. It describes shapes that can be scaled without losing quality.", example: "Example: an SVG icon stays sharp on mobile and large screens.", exam: "If the question mentions vector images on the web, think SVG." } },
    { keys: ["typographie", "typography", "police"], fr: { title: "typographie", definition: "La typographie concerne le choix et l'organisation des caractères : police, taille, graisse, interligne et lisibilité.", example: "Exemple : un titre peut être en gras et plus grand pour montrer son importance.", exam: "Si la question parle de lisibilité du texte, pense typographie." }, en: { title: "typography", definition: "Typography is the choice and arrangement of type: font, size, weight, line height and readability.", example: "Example: a heading can be bold and larger to show importance.", exam: "If the question mentions text readability, think typography." } },
    { keys: ["contraste", "lisibilite", "lisible"], fr: { title: "contraste", definition: "Le contraste est la différence visible entre deux éléments, souvent entre le texte et son fond. Il améliore la lisibilité.", example: "Exemple : un texte blanc sur fond noir est plus lisible qu'un texte gris clair sur fond blanc.", exam: "Si la question parle de rendre un texte visible, pense contraste." }, en: { title: "contrast", definition: "Contrast is the visible difference between two elements, often text and background. It improves readability.", example: "Example: white text on a black background is more readable than light gray text on white.", exam: "If the question is about making text visible, think contrast." } },
    { keys: ["hierarchie", "hierarchie visuelle"], fr: { title: "hiérarchie visuelle", definition: "La hiérarchie visuelle organise les éléments selon leur importance pour guider le regard.", example: "Exemple : un grand titre attire d'abord l'attention, puis viennent le sous-titre et les détails.", exam: "Si la question parle d'ordre d'importance dans une maquette, pense hiérarchie visuelle." }, en: { title: "visual hierarchy", definition: "Visual hierarchy organizes elements by importance to guide the eye.", example: "Example: a large heading attracts attention first, then the subtitle and details.", exam: "If the question mentions order of importance in a layout, think visual hierarchy." } },
    { keys: ["proximite", "principe de proximite"], fr: { title: "principe de proximité", definition: "Le principe de proximité dit que les éléments liés entre eux doivent être placés proches les uns des autres. Cela aide le lecteur à comprendre les groupes d'information.", example: "Exemple : sur une affiche, le prix doit être proche du produit concerné, pas perdu dans un autre coin.", exam: "Si la question parle de regrouper des éléments liés, pense proximité." }, en: { title: "proximity principle", definition: "The proximity principle says related elements should be placed close to each other. This helps the reader understand information groups.", example: "Example: on a poster, the price should be close to the related product, not lost in another corner.", exam: "If the question mentions grouping related elements, think proximity." } },
    { keys: ["alignement", "grille", "mise en page"], fr: { title: "alignement et grille", definition: "L'alignement et la grille servent à organiser les éléments pour rendre une composition plus propre et plus lisible.", example: "Exemple : aligner les textes et les images sur les mêmes colonnes donne une affiche plus professionnelle.", exam: "Si la question parle d'organisation visuelle, pense grille et alignement." }, en: { title: "alignment and grid", definition: "Alignment and grids organize elements to make a composition cleaner and easier to read.", example: "Example: aligning text and images on the same columns makes a poster look more professional.", exam: "If the question mentions visual organization, think grid and alignment." } },
    { keys: ["logo", "identite", "charte"], fr: { title: "identité visuelle", definition: "L'identité visuelle regroupe le logo, les couleurs, les typographies et les règles d'utilisation d'une marque.", example: "Exemple : une école peut utiliser toujours le même bleu, le même logo et la même police sur ses supports.", exam: "Si la question parle de cohérence de marque, pense identité visuelle ou charte graphique." }, en: { title: "visual identity", definition: "Visual identity includes logo, colors, typefaces and usage rules for a brand.", example: "Example: a school can always use the same blue, logo and font on its materials.", exam: "If the question mentions brand consistency, think visual identity or style guide." } },
    { keys: ["timeline", "ligne de temps"], fr: { title: "timeline", definition: "La timeline est l'espace où l'on organise les vidéos, sons, images et titres dans le temps.", example: "Exemple : tu places un plan vidéo au début, puis une musique en dessous, puis un titre par-dessus.", exam: "Si la question parle d'organisation des médias dans le temps, réponds timeline." }, en: { title: "timeline", definition: "The timeline is where video, sound, images and titles are arranged over time.", example: "Example: you place a video shot first, music below it, then a title above it.", exam: "If the question mentions arranging media over time, answer timeline." } },
    { keys: ["plan video", "plan", "shot"], fr: { title: "plan vidéo", definition: "Un plan vidéo est une portion continue d'image filmée entre le début et la fin d'une prise.", example: "Exemple : une caméra filme une personne qui entre dans une salle ; cette portion peut être un plan.", exam: "Si la question parle d'un morceau continu d'image filmée, pense plan." }, en: { title: "video shot", definition: "A video shot is a continuous recorded image segment from the start to the end of a take.", example: "Example: a camera films someone entering a room; that segment can be one shot.", exam: "If the question mentions a continuous filmed segment, think shot." } },
    { keys: ["raccord", "transition"], fr: { title: "raccord", definition: "Un raccord sert à passer d'un plan à un autre de façon compréhensible et fluide.", example: "Exemple : si une personne regarde vers la droite dans un plan, le plan suivant doit rester cohérent pour ne pas perdre le spectateur.", exam: "Si la question parle de continuité entre deux plans, pense raccord." }, en: { title: "cut/continuity", definition: "A cut connects one shot to another in a clear and fluid way.", example: "Example: if a person looks to the right in one shot, the next shot should remain coherent so the viewer is not lost.", exam: "If the question mentions continuity between two shots, think cut/continuity." } },
    { keys: ["fps", "images par seconde", "frequence image", "frame rate"], fr: { title: "images par seconde", definition: "Le nombre d'images par seconde indique combien d'images sont affichées chaque seconde dans une vidéo.", example: "Exemple : 25 fps signifie que la vidéo affiche 25 images par seconde.", exam: "Si la question parle de fluidité du mouvement, pense images par seconde." }, en: { title: "frames per second", definition: "Frames per second indicates how many images are displayed each second in a video.", example: "Example: 25 fps means the video displays 25 frames per second.", exam: "If the question mentions motion smoothness, think frames per second." } },
    { keys: ["mp4", "format video"], fr: { title: "MP4", definition: "MP4 est un format vidéo très utilisé pour le web parce qu'il est compatible avec beaucoup d'appareils et plateformes.", example: "Exemple : une vidéo destinée à être publiée sur un site ou envoyée facilement est souvent exportée en MP4.", exam: "Si la question demande un format vidéo courant pour le web, réponds MP4." }, en: { title: "MP4", definition: "MP4 is a very common web video format because many devices and platforms support it.", example: "Example: a video for a website or easy sharing is often exported as MP4.", exam: "If asked for a common web video format, answer MP4." } },
    { keys: ["sous titre", "sous-titre", "subtitle"], fr: { title: "sous-titres", definition: "Les sous-titres sont des textes synchronisés avec la vidéo. Ils aident à comprendre le contenu sans le son ou dans une autre langue.", example: "Exemple : une interview peut afficher les paroles en bas de l'écran.", exam: "Si la question parle d'accessibilité ou de compréhension sans son, pense sous-titres." }, en: { title: "subtitles", definition: "Subtitles are text synchronized with video. They help understand content without sound or in another language.", example: "Example: an interview can show spoken words at the bottom of the screen.", exam: "If the question mentions accessibility or understanding without sound, think subtitles." } },
    { keys: ["audio", "son", "mixage", "saturation"], fr: { title: "audio et mixage", definition: "Le mixage consiste à équilibrer les sons pour qu'ils soient clairs : voix, musique, bruitages et niveau général.", example: "Exemple : si la musique couvre la voix, il faut baisser la musique ou augmenter la voix.", exam: "Si la question parle de son trop fort, trop faible ou saturé, pense niveau audio et mixage." }, en: { title: "audio and mixing", definition: "Mixing balances sounds so they are clear: voice, music, sound effects and overall level.", example: "Example: if music covers the voice, lower the music or raise the voice.", exam: "If the question mentions sound too loud, too low or clipped, think audio level and mixing." } },
    { keys: ["export", "diffusion", "livraison"], fr: { title: "export vidéo", definition: "L'export transforme le projet de montage en fichier final lisible sur un appareil ou une plateforme.", example: "Exemple : après le montage, tu exportes en MP4 pour publier la vidéo.", exam: "Avant de livrer, vérifie image, son, sous-titres, durée et format." }, en: { title: "video export", definition: "Export turns the editing project into a final file readable on a device or platform.", example: "Example: after editing, you export as MP4 to publish the video.", exam: "Before delivery, check image, sound, subtitles, duration and format." } },
    { keys: ["image cle", "keyframe", "animation"], fr: { title: "image clé", definition: "Une image clé fixe une valeur à un moment précis pour créer une animation.", example: "Exemple : à 0 seconde, un titre est transparent ; à 2 secondes, il devient visible. Ces deux moments sont des images clés.", exam: "Si la question parle d'animer position, taille ou opacité, pense image clé." }, en: { title: "keyframe", definition: "A keyframe sets a value at a specific time to create animation.", example: "Example: at 0 seconds a title is transparent; at 2 seconds it becomes visible. Those two moments are keyframes.", exam: "If the question mentions animating position, size or opacity, think keyframe." } },
    { keys: ["revision", "reviser", "etudier", "preparer", "conseil", "methode"], fr: { title: "méthode de révision", definition: `Pour réviser ${subject}, il faut travailler court et ciblé : définitions, exemples, puis questions d'entraînement.`, example: "Exemple : révise 10 minutes les définitions, fais 5 questions, puis note seulement les erreurs à revoir.", exam: "Ne relis pas tout passivement : concentre-toi sur les catégories où tu fais le plus d'erreurs." }, en: { title: "revision method", definition: `To revise ${subject}, work in short focused sessions: definitions, examples, then practice questions.`, example: "Example: review definitions for 10 minutes, answer 5 questions, then write down only the mistakes to review.", exam: "Do not reread everything passively: focus on categories where you make mistakes." } },
    { keys: ["temps", "chronometre", "duree", "stress"], fr: { title: "gestion du temps", definition: "Pendant l'épreuve, l'objectif est de répondre d'abord aux questions sûres, puis de revenir aux questions difficiles.", example: "Exemple : si une question te bloque, passe à la suivante et reviens dessus à la fin.", exam: "Lis toujours la parenthèse du nombre de réponses attendues avant de cocher." }, en: { title: "time management", definition: "During the assessment, answer the sure questions first, then return to difficult ones.", example: "Example: if a question blocks you, move on and come back to it at the end.", exam: "Always read the expected number of answers in parentheses before selecting." } }
  ];

  const contextText = normalizeText(`${subject} ${major}`);
  let best = null;
  let bestScore = 0;
  topics.forEach((topic) => {
    const score = topic.keys.reduce((sum, key) => {
      const normalizedKey = normalizeText(key);
      if (tutorKeyMatches(text, normalizedKey)) return sum + 8;
      const keyParts = normalizedKey.split(" ").filter((part) => part.length > 2);
      if (keyParts.length && keyParts.every((part) => tutorKeyMatches(text, part))) return sum + 5;
      return sum;
    }, 0);
    if (score > bestScore) {
      best = topic;
      bestScore = score;
    }
  });

  if (!best || bestScore === 0) {
    best = null;
  }

  if (!best) {
    const domainText = `${text} ${contextText}`;
    const extractedTerm = extractAskedTerm(userQuestion) || (state.lang === "en" ? "this concept" : "cette notion");
    const domainFallbacks = [
      {
        keys: ["reseau", "network", "maintenance", "wifi", "internet", "ordinateur", "materiel", "securite"],
        fr: `Je vais te répondre dans le domaine réseau/maintenance.\n\nDéfinition simple : ${extractedTerm} est à comprendre comme une notion liée aux appareils, à leur connexion, à leur protection ou à leur dépannage.\n\nExemple concret : dans un réseau d'école, les ordinateurs, le Wi-Fi, le switch, le routeur et les règles de sécurité travaillent ensemble pour permettre l'accès aux ressources.\n\nÀ retenir pour l'examen : cherche toujours le rôle de l'élément : identifier, connecter, protéger, tester ou stocker.`,
        en: `I will answer in the networking/maintenance domain.\n\nSimple definition: ${extractedTerm} should be understood as a concept linked to devices, their connection, protection or troubleshooting.\n\nConcrete example: in a school network, computers, Wi-Fi, switch, router and security rules work together to provide access to resources.\n\nExam tip: always look for the role of the element: identify, connect, protect, test or store.`
      },
      {
        keys: ["infographie", "design", "graphique", "image", "couleur", "typographie", "logo", "maquette"],
        fr: `Je vais te répondre dans le domaine infographie/design.\n\nDéfinition simple : ${extractedTerm} est à relier à la lisibilité, à la composition, aux couleurs, aux images ou à l'identité visuelle.\n\nExemple concret : pour réussir une affiche, on vérifie le contraste, l'alignement, la taille du texte, les couleurs et la qualité des images.\n\nÀ retenir pour l'examen : demande-toi toujours si la notion aide à rendre le visuel plus clair, plus cohérent ou plus professionnel.`,
        en: `I will answer in the graphic design domain.\n\nSimple definition: ${extractedTerm} is linked to readability, composition, colors, images or visual identity.\n\nConcrete example: to make a good poster, check contrast, alignment, text size, colors and image quality.\n\nExam tip: always ask whether the concept makes the visual clearer, more consistent or more professional.`
      },
      {
        keys: ["montage", "audiovisuel", "video", "audio", "timeline", "export", "film"],
        fr: `Je vais te répondre dans le domaine montage audiovisuel.\n\nDéfinition simple : ${extractedTerm} est à comprendre comme une notion liée à l'organisation des images, du son, du rythme ou de l'export final.\n\nExemple concret : dans un montage, on place les plans sur la timeline, on ajuste le son, on ajoute des titres, puis on exporte souvent en MP4.\n\nÀ retenir pour l'examen : cherche si la notion concerne le temps, l'image, le son, la continuité ou la livraison du fichier.`,
        en: `I will answer in the audiovisual editing domain.\n\nSimple definition: ${extractedTerm} should be understood as a concept linked to image organization, sound, rhythm or final export.\n\nConcrete example: in editing, you place shots on the timeline, adjust sound, add titles, then often export as MP4.\n\nExam tip: check whether the concept concerns time, image, sound, continuity or final delivery.`
      },
      {
        keys: ["developpement", "application", "web", "algorithmique", "javascript", "html", "css", "base de donnees"],
        fr: `Je vais te répondre dans le domaine développement d'application.\n\nDéfinition simple : ${extractedTerm} est à relier à la logique, aux pages web, aux données ou à l'interaction avec l'utilisateur.\n\nExemple concret : une application d'examen utilise HTML pour la structure, CSS pour le style, JavaScript pour les interactions et Supabase pour stocker les résultats.\n\nÀ retenir pour l'examen : identifie si la notion concerne la structure, le style, la logique, les données ou la sécurité.`,
        en: `I will answer in the application development domain.\n\nSimple definition: ${extractedTerm} is linked to logic, web pages, data or user interaction.\n\nConcrete example: an exam app uses HTML for structure, CSS for style, JavaScript for interactions and Supabase to store results.\n\nExam tip: identify whether the concept concerns structure, style, logic, data or security.`
      }
    ];
    const fallback = domainFallbacks.find((item) => item.keys.some((key) => tutorKeyMatches(domainText, key)));
    if (fallback) return state.lang === "en" ? fallback.en : fallback.fr;

    return responseBlock(
      `${extractedTerm} est une notion à expliquer en partant de son rôle principal : à quoi elle sert, dans quelle situation on l'utilise et quel problème elle aide à résoudre.\n\nExemple : si on parle d'un outil, demande-toi ce qu'il permet de faire concrètement ; s'il s'agit d'une méthode, cherche les étapes à suivre.\n\nPour ton évaluation : réponds simplement avec une courte définition, un exemple et le mot-clé important.`,
      `${extractedTerm} is a concept to explain through its main role: what it is used for, where it is used, and what problem it helps solve.\n\nExample: if it is a tool, ask what it concretely helps you do; if it is a method, identify the steps to follow.\n\nFor your assessment: answer with a short definition, one example and the key word.`
    );
  }

  const content = state.lang === "en" ? best.en : best.fr;
  const example = String(content.example).replace(/^Exemple\s*:\s*/i, "").replace(/^Example\s*:\s*/i, "");
  return responseBlock(
    `${content.definition}\n\nExemple : ${example}\n\nPour ton évaluation : ${content.exam}`,
    `${content.definition}\n\nExample: ${example}\n\nFor your assessment: ${content.exam}`
  );
}

async function generateAICoach() {
  const button = $("#btn-generate-ai");
  const content = $("#ai-coach-content");
  $("#ai-coach-container").hidden = false;
  button.disabled = true;
  button.textContent = tr("btn_ai_loading");

  const categoryStats = getCategoryStats(state.result.details);
  const message = await callAI({
    type: "coach",
    lang: state.lang,
    student: state.student,
    result: {
      score: state.result.score,
      total: state.result.total,
      cheatCount: state.result.cheatCount,
      status: state.result.status
    },
    categories: categoryStats
  }) || buildLocalCoachAdvice();

  content.innerHTML = formatAiText(message);
  button.hidden = true;
}

function toggleChat() {
  $("#chat-window").classList.toggle("open");
}

async function sendChat() {
  const input = $("#chat-input");
  const text = input.value.trim();
  if (!text) return;

  const messages = $("#chat-messages");
  messages.insertAdjacentHTML("beforeend", `<div class="msg msg-user">${escapeHtml(text)}</div>`);
  input.value = "";

  messages.insertAdjacentHTML("beforeend", `<div class="msg msg-ai" id="typing-msg">${state.lang === "en" ? "Searching..." : "Recherche en cours..."}</div>`);
  messages.scrollTop = messages.scrollHeight;

  const aiReply = await callAI({
    type: "tutor",
    lang: state.lang,
    message: text,
    context: currentLearningContext(),
    prompt: buildTutorPrompt(text)
  }) || buildLocalTutorReply(text);

  $("#typing-msg")?.remove();
  messages.insertAdjacentHTML("beforeend", `<div class="msg msg-ai">${formatAiText(aiReply)}</div>`);
  messages.scrollTop = messages.scrollHeight;
}

function resetExam() {
  state.result = null;
  state.questions = [];
  state.answers = [];
  state.examActive = false;
  clearInterval(state.timer);
  $("#result-screen").hidden = true;
  $("#login-screen").hidden = false;
  $("#socratic-assistant-container").hidden = false;
  $("#btn-generate-ai").hidden = false;
  $("#btn-generate-ai").disabled = false;
  $("#btn-generate-ai").textContent = tr("btn_ai");
  $("#ai-coach-container").hidden = true;
}

function bindEvents() {
  $$(".lang-btn").forEach((button) => {
    button.addEventListener("click", () => changeLang(button.dataset.lang));
  });
  $("#major").addEventListener("change", populateSubjects);
  $("#start-btn").addEventListener("click", startExam);
  $("#prev-btn").addEventListener("click", () => nav(-1));
  $("#next-btn").addEventListener("click", () => nav(1));
  $("#finish-btn").addEventListener("click", checkFinish);
  $("#cheat-return").addEventListener("click", closeCheat);
  $("#palette-grid").addEventListener("click", (event) => {
    const button = event.target.closest("[data-question-index]");
    if (button) goToQuestion(Number(button.dataset.questionIndex));
  });
  $("#quiz-questions").addEventListener("click", (event) => {
    const button = event.target.closest("[data-option-id]");
    if (button) selectOption(button.dataset.optionId);
  });
  $("#quiz-questions").addEventListener("input", (event) => {
    if (event.target.matches("[data-text-answer]")) updateTextAnswer(event.target.value);
  });
  $("#btn-print").addEventListener("click", () => window.print());
  $("#btn-generate-ai").addEventListener("click", generateAICoach);
  $("#btn-new").addEventListener("click", resetExam);
  $("#socratic-btn").addEventListener("click", toggleChat);
  $("#chat-close").addEventListener("click", toggleChat);
  $("#chat-send").addEventListener("click", sendChat);
  $("#chat-input").addEventListener("keydown", (event) => {
    if (event.key === "Enter") sendChat();
  });
  const adminLink = $("#admin-link");
  if (adminLink) {
    adminLink.addEventListener("click", () => {
      window.location.href = "admin.html";
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === "a") {
      event.preventDefault();
      window.location.href = "admin.html";
    }
  });
}

function init() {
  bindEvents();
  populateForm();
  applyI18n();
}

document.addEventListener("DOMContentLoaded", init);
