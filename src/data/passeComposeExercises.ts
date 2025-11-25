export const additionalPasseComposeExercises: any[] = [
  {
    type: "multiple-choice",
    question: "Mes parents _____ (voyager) en France l'année dernière.",
    options: ["voyageaient", "ont voyagé", "voyagent", "voyageront"],
    correct: "ont voyagé",
    explanation: "Action terminée à un moment précis = passé composé.",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Elles _____ (rester) à la maison toute la journée hier.",
    correct: "sont restées",
    explanation: "Rester = VANDERTRAMP, utilise être. Accord féminin pluriel!",
    points: 10
  },
  {
    type: "multiple-choice",
    question: "On _____ (voir) un film d'horreur au cinéma samedi.",
    options: ["voyait", "a vu", "voit", "verra"],
    correct: "a vu",
    explanation: "Événement ponctuel terminé = passé composé.",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Tu _____ (tomber) en faisant du vélo?",
    correct: "es tombé",
    explanation: "Tomber = VANDERTRAMP, utilise être comme auxiliaire.",
    points: 10
  },
  {
    type: "conjugation",
    verb: "faire",
    tense: "passé composé",
    correctAnswers: {
      "je": "ai fait",
      "tu": "as fait",
      "il/elle": "a fait",
      "nous": "avons fait",
      "vous": "avez fait",
      "ils/elles": "ont fait"
    },
    explanation: "Faire au passé composé. Participe passé irrégulier: fait.",
    points: 15
  },
  {
    type: "fill-blank-multiple",
    question: "Ils _____ (monter) dans le bus et _____ (descendre) à la dernière station.",
    correctAnswers: ["sont montés", "sont descendus"],
    explanation: "Monter et descendre = VANDERTRAMP, utilisent être.",
    points: 15
  },
  {
    type: "multiple-choice",
    question: "Marie _____ (devenir) professeure en 2020.",
    options: ["devenait", "est devenue", "devient", "deviendra"],
    correct: "est devenue",
    explanation: "Devenir = VANDERTRAMP. Accord féminin avec le sujet Marie!",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Nous _____ (prendre) le métro pour aller au travail.",
    correct: "avons pris",
    explanation: "Prendre au passé composé. Participe passé irrégulier: pris.",
    points: 10
  },
  {
    type: "sentence",
    instruction: "Remets les mots dans l'ordre:",
    words: ["nous", "sommes", "allés", "au", "centre", "commercial", "hier"],
    correctOrder: ["hier", "nous", "sommes", "allés", "au", "centre", "commercial"],
    explanation: "Aller = VANDERTRAMP, utilise être.",
    points: 15
  },
  {
    type: "multiple-choice",
    question: "Vous _____ (entrer) dans le magasin vers midi?",
    options: ["entriez", "êtes entré(e)(s)", "entrez", "entrerez"],
    correct: "êtes entré(e)(s)",
    explanation: "Entrer = VANDERTRAMP, utilise être comme auxiliaire.",
    points: 10
  },
  {
    type: "conjugation",
    verb: "venir",
    tense: "passé composé",
    correctAnswers: {
      "je": "suis venu(e)",
      "tu": "es venu(e)",
      "il/elle": "est venu(e)",
      "nous": "sommes venu(e)s",
      "vous": "êtes venu(e)(s)",
      "ils/elles": "sont venu(e)s"
    },
    explanation: "Venir = VANDERTRAMP. Attention aux accords!",
    points: 15
  },
  {
    type: "fill-blank",
    question: "Mon chat _____ (mourir) l'année dernière. 😢",
    correct: "est mort",
    explanation: "Mourir = VANDERTRAMP, utilise être.",
    points: 10
  },
  {
    type: "story",
    title: "Weekend au Mont-Tremblant",
    storyParts: [
      "Le weekend dernier, ma famille et moi ",
      " (partir) pour Mont-Tremblant. Nous ",
      " (arriver) vendredi soir vers 20h. Samedi matin, nous ",
      " (se réveiller) tôt et nous ",
      " (aller) skier. Mon père ",
      " (tomber) deux fois, mais il ",
      " (rire) beaucoup! Ma mère ",
      " (prendre) des photos magnifiques. L'après-midi, nous ",
      " (rentrer) au chalet et nous ",
      " (boire) du chocolat chaud. Le dimanche, nous ",
      " (visiter) le village piétonnier et nous ",
      " (acheter) des souvenirs. Finalement, nous ",
      " (revenir) à la maison fatigués mais très heureux!"
    ],
    blanks: [
      { verb: "partir", correct: "sommes partis" },
      { verb: "arriver", correct: "sommes arrivés" },
      { verb: "se réveiller", correct: "nous sommes réveillés" },
      { verb: "aller", correct: "sommes allés" },
      { verb: "tomber", correct: "est tombé" },
      { verb: "rire", correct: "a ri" },
      { verb: "prendre", correct: "a pris" },
      { verb: "rentrer", correct: "sommes rentrés" },
      { verb: "boire", correct: "avons bu" },
      { verb: "visiter", correct: "avons visité" },
      { verb: "acheter", correct: "avons acheté" },
      { verb: "revenir", correct: "sommes revenus" }
    ],
    explanation: "Mélange de verbes avec avoir et être (VANDERTRAMP). Attention aux accords!",
    points: 30
  },
  {
    type: "multiple-choice",
    question: "Les filles _____ (sortir) ensemble hier soir.",
    options: ["sortaient", "sont sorties", "sortent", "sortiront"],
    correct: "sont sorties",
    explanation: "Sortir = VANDERTRAMP. Accord féminin pluriel!",
    points: 10
  },
  {
    type: "fill-blank-multiple",
    question: "Je _____ (naître) à Montréal mais je _____ (grandir) à Toronto.",
    correctAnswers: ["suis né", "ai grandi"],
    explanation: "Naître = VANDERTRAMP (être), grandir utilise avoir.",
    points: 15
  },
  {
    type: "story",
    title: "Ma première journée à l'école secondaire",
    storyParts: [
      "En septembre dernier, je/j'",
      " (commencer) l'école secondaire. Le premier jour, je/j'",
      " (se lever) très tôt parce que j'",
      " (être) nerveux. Ma mère ",
      " (préparer) mon déjeuner préféré. À 7h30, je/j'",
      " (partir) de la maison avec mon frère. Nous ",
      " (arriver) à l'école à 8h. D'abord, nous ",
      " (aller) chercher nos horaires. Ensuite, je/j'",
      " (entrer) dans ma première classe: les maths! Je/j'",
      " (rencontrer) beaucoup de nouveaux amis. À midi, nous ",
      " (manger) à la cafétéria et nous ",
      " (jouer) au basket. À la fin de la journée, je/j'",
      " (rentrer) chez moi content. Je/j'",
      " (raconter) tout à mes parents!"
    ],
    blanks: [
      { verb: "commencer", correct: "ai commencé" },
      { verb: "se lever", correct: "me suis levé" },
      { verb: "être", correct: "étais" },
      { verb: "préparer", correct: "a préparé" },
      { verb: "partir", correct: "suis parti" },
      { verb: "arriver", correct: "sommes arrivés" },
      { verb: "aller", correct: "sommes allés" },
      { verb: "entrer", correct: "suis entré" },
      { verb: "rencontrer", correct: "ai rencontré" },
      { verb: "manger", correct: "avons mangé" },
      { verb: "jouer", correct: "avons joué" },
      { verb: "rentrer", correct: "suis rentré" },
      { verb: "raconter", correct: "ai raconté" }
    ],
    explanation: "Attention: 'être nerveux' est à l'imparfait (description), le reste est au passé composé!",
    points: 30
  },
  {
    type: "conjugation",
    verb: "prendre",
    tense: "passé composé",
    correctAnswers: {
      "je": "ai pris",
      "tu": "as pris",
      "il/elle": "a pris",
      "nous": "avons pris",
      "vous": "avez pris",
      "ils/elles": "ont pris"
    },
    explanation: "Prendre au passé composé. Participe passé irrégulier: pris.",
    points: 15
  },
  {
    type: "fill-blank",
    question: "Hier soir, elles _____ (retourner) au restaurant où elles ont mangé la semaine dernière.",
    correct: "sont retournées",
    explanation: "Retourner = VANDERTRAMP. Accord féminin pluriel!",
    points: 10
  },
  {
    type: "sentence",
    instruction: "Construis une phrase correcte:",
    words: ["mes", "amis", "sont", "venus", "chez", "moi", "samedi"],
    correctOrder: ["samedi", "mes", "amis", "sont", "venus", "chez", "moi"],
    explanation: "Venir = VANDERTRAMP, utilise être.",
    points: 15
  },
  {
    type: "story",
    title: "Voyage surprise à Québec",
    storyParts: [
      "Le mois dernier, mes parents m'",
      " (faire) une surprise incroyable. Ils m'",
      " (dire): 'On part à Québec ce weekend!' Je/j'",
      " (être) super excité! Samedi matin, nous ",
      " (prendre) la route tôt. Nous ",
      " (arriver) à Québec vers midi. Nous ",
      " (visiter) le Vieux-Québec et nous ",
      " (monter) au Château Frontenac. Mon père ",
      " (prendre) mille photos! Ensuite, nous ",
      " (descendre) vers le fleuve Saint-Laurent. Le soir, nous ",
      " (manger) dans un restaurant québécois traditionnel. Je/j'",
      " (goûter) la tourtière pour la première fois - c'",
      " (être) délicieux! Dimanche, nous ",
      " (aller) voir les Chutes Montmorency avant de rentrer. Ce weekend ",
      " (être) inoubliable!"
    ],
    blanks: [
      { verb: "faire", correct: "ont fait" },
      { verb: "dire", correct: "ont dit" },
      { verb: "être", correct: "étais" },
      { verb: "prendre", correct: "avons pris" },
      { verb: "arriver", correct: "sommes arrivés" },
      { verb: "visiter", correct: "avons visité" },
      { verb: "monter", correct: "sommes montés" },
      { verb: "prendre", correct: "a pris" },
      { verb: "descendre", correct: "sommes descendus" },
      { verb: "manger", correct: "avons mangé" },
      { verb: "goûter", correct: "ai goûté" },
      { verb: "être", correct: "était" },
      { verb: "aller", correct: "sommes allés" },
      { verb: "être", correct: "a été" }
    ],
    explanation: "Mélange de passé composé et imparfait. Les descriptions et états utilisent l'imparfait!",
    points: 35
  },
  {
    type: "fill-blank",
    question: "Nous _____ (mettre) nos manteaux avant de sortir.",
    correct: "avons mis",
    explanation: "Mettre au passé composé. Participe passé irrégulier: mis.",
    points: 10
  },
  {
    type: "multiple-choice",
    question: "Paul et Marie _____ (se rencontrer) à l'université.",
    options: ["se rencontraient", "se sont rencontrés", "se rencontrent", "se rencontreront"],
    correct: "se sont rencontrés",
    explanation: "Verbe pronominal au passé composé = toujours avec être!",
    points: 10
  },
  {
    type: "conjugation",
    verb: "voir",
    tense: "passé composé",
    correctAnswers: {
      "je": "ai vu",
      "tu": "as vu",
      "il/elle": "a vu",
      "nous": "avons vu",
      "vous": "avez vu",
      "ils/elles": "ont vu"
    },
    explanation: "Voir au passé composé. Participe passé irrégulier: vu.",
    points: 15
  },
  {
    type: "fill-blank-multiple",
    question: "Elle _____ (sortir) de la maison et elle _____ (oublier) ses clés.",
    correctAnswers: ["est sortie", "a oublié"],
    explanation: "Sortir = VANDERTRAMP (être), oublier utilise avoir.",
    points: 15
  },
  {
    type: "sentence",
    instruction: "Remets les mots dans l'ordre:",
    words: ["je", "suis", "né", "en", "Ontario", "en", "2008"],
    correctOrder: ["je", "suis", "né", "en", "Ontario", "en", "2008"],
    explanation: "Naître = VANDERTRAMP, utilise être comme auxiliaire.",
    points: 15
  },
  {
    type: "multiple-choice",
    question: "Les enfants _____ (se disputer) pour le jouet.",
    options: ["se disputaient", "se sont disputés", "se disputent", "se disputeront"],
    correct: "se sont disputés",
    explanation: "Verbe pronominal au passé composé = être comme auxiliaire.",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Tu _____ (écrire) une lettre à ton grand-père?",
    correct: "as écrit",
    explanation: "Écrire au passé composé. Participe passé irrégulier: écrit.",
    points: 10
  },
  {
    type: "multiple-choice",
    question: "Notre équipe _____ (gagner) le match de hockey hier soir!",
    options: ["gagnait", "a gagné", "gagne", "gagnera"],
    correct: "a gagné",
    explanation: "Événement ponctuel terminé = passé composé.",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Mes amis _____ (venir) à ma fête d'anniversaire samedi.",
    correct: "sont venus",
    explanation: "Venir = VANDERTRAMP, utilise être.",
    points: 10
  },
  {
    type: "multiple-choice",
    question: "J'_____ (recevoir) un nouveau vélo pour mon anniversaire.",
    options: ["recevais", "ai reçu", "reçois", "recevrai"],
    correct: "ai reçu",
    explanation: "Action terminée = passé composé. Participe passé irrégulier: reçu.",
    points: 10
  },
  {
    type: "fill-blank",
    question: "Elle _____ (se blesser) en jouant au soccer.",
    correct: "s'est blessée",
    explanation: "Verbe pronominal = être. Accord féminin!",
    points: 10
  },
  {
    type: "story",
    title: "Match de Hockey Mémorable 🏒",
    storyParts: [
      "Samedi dernier, je/j'",
      " (aller) voir un match des Canadiens de Montréal. Mon père ",
      " (acheter) les billets il y a deux mois. Nous ",
      " (arriver) au Centre Bell une heure avant le match. L'atmosphère ",
      " (être) incroyable! Le match ",
      " (commencer) à 19h. Au premier période, notre équipe ",
      " (marquer) deux buts! Les fans ",
      " (se lever) et ",
      " (crier) de joie. À la fin, les Canadiens ",
      " (gagner) 4-2. Nous ",
      " (rentrer) à la maison très contents. C'",
      " (être) une soirée inoubliable!"
    ],
    blanks: [
      { verb: "aller", correct: "suis allé" },
      { verb: "acheter", correct: "a acheté" },
      { verb: "arriver", correct: "sommes arrivés" },
      { verb: "être", correct: "était" },
      { verb: "commencer", correct: "a commencé" },
      { verb: "marquer", correct: "a marqué" },
      { verb: "se lever", correct: "se sont levés" },
      { verb: "crier", correct: "ont crié" },
      { verb: "gagner", correct: "ont gagné" },
      { verb: "rentrer", correct: "sommes rentrés" },
      { verb: "être", correct: "était" }
    ],
    explanation: "Mélange de passé composé (événements) et imparfait (descriptions).",
    points: 35
  }
];

// Import advanced exercises for AP/IB students
import { advancedPasseComposeExercises } from './advancedPasseComposeExercises';

// Export combined exercises
export const allPasseComposeExercises = [...additionalPasseComposeExercises, ...advancedPasseComposeExercises];

