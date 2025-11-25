// Advanced Subjonctif exercises for AP/IB students
export const advancedSubjonctifExercises: any[] = [
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Le Petit Prince",
        author: "Antoine de Saint-Exupéry",
        year: "1943",
        excerpt: "Il faut que je supporte deux ou trois chenilles si je veux connaître les papillons. Il paraît que c'est tellement beau.",
        question: "Analysez l'utilisation du subjonctif après 'il faut que'. Pourquoi est-ce grammaticalement nécessaire et quel effet philosophique cela crée-t-il?",
        answer: "Le subjonctif après 'il faut que' exprime la nécessité et l'obligation. Philosophiquement, cela souligne que la beauté (les papillons) nécessite l'acceptation de difficultés (les chenilles). Le subjonctif renforce l'idée que c'est une condition inévitable, pas un simple choix.",
        explanation: "Le subjonctif est obligatoire après les expressions de nécessité comme 'il faut que'.",
        points: 20
    },
    {
        type: "formal-writing",
        difficulty: "advanced",
        question: "Rédigez un email formel à votre directeur d'école (100-120 mots) pour suggérer qu'il soit important que les élèves aient plus de temps pour le déjeuner. Utilisez au moins 4 expressions avec le subjonctif.",
        requiredExpressions: ["il est important que", "je suggère que", "il faut que", "je souhaite que"],
        rubric: "Utilisation correcte du subjonctif (40%), registre formel (30%), structure de l'email (20%), arguments convaincants (10%)",
        explanation: "Exercice de rédaction formelle pratiquant le subjonctif dans un contexte authentique.",
        points: 30
    },
    {
        type: "error-correction",
        difficulty: "advanced",
        question: "Corrigez les erreurs de mode (indicatif vs subjonctif) dans ces phrases:\n\n1. Je pense qu'il *vienne* demain.\n2. Il faut que tu *finis* tes devoirs.\n3. Bien qu'il *est* malade, il va travailler.\n4. Je doute qu'elle *sait* la réponse.\n5. Il est possible que nous *allons* en France.",
        errors: [
            { incorrect: "vienne", correct: "viendra", explanation: "Après 'je pense que' (affirmatif) = indicatif" },
            { incorrect: "finis", correct: "finisses", explanation: "Après 'il faut que' = subjonctif" },
            { incorrect: "est", correct: "soit", explanation: "Après 'bien que' = toujours subjonctif" },
            { incorrect: "sait", correct: "sache", explanation: "Après 'je doute que' = subjonctif" },
            { incorrect: "allons", correct: "allions", explanation: "Après 'il est possible que' = subjonctif" }
        ],
        explanation: "Le subjonctif est utilisé après certaines expressions de doute, nécessité, émotion et concession.",
        points: 25
    },
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Candide",
        author: "Voltaire",
        year: "1759",
        excerpt: "Il faut cultiver notre jardin.",
        question: "Cette phrase célèbre utilise l'infinitif plutôt que le subjonctif. Quelle serait la différence si Voltaire avait écrit 'Il faut que nous cultivions notre jardin'?",
        answer: "L'infinitif 'cultiver' crée une maxime universelle et impersonnelle, applicable à tous. Le subjonctif 'que nous cultivions' serait plus personnel et spécifique au groupe. Voltaire choisit l'infinitif pour donner un conseil philosophique général, pas une instruction particulière.",
        explanation: "Le choix entre infinitif et subjonctif après 'il faut' change la portée du message.",
        points: 20
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Quelle phrase utilise le subjonctif de manière INCORRECTE?",
        options: [
            "Je veux que tu viennes avec moi.",
            "Je sais qu'il soit intelligent.",
            "Il est essentiel que nous partions tôt.",
            "Bien qu'elle ait raison, personne ne l'écoute."
        ],
        correct: "Je sais qu'il soit intelligent.",
        explanation: "'Je sais que' exprime une certitude et demande l'indicatif: 'Je sais qu'il est intelligent.' Le subjonctif est pour le doute, pas la certitude.",
        points: 15
    },
    {
        type: "translation",
        difficulty: "advanced",
        question: "Traduisez en français en utilisant le subjonctif:\n\n'I want you to understand that it's important that we be honest with each other, even though it may be difficult. I doubt that it will be easy, but I hope that we can succeed.'",
        correct: "Je veux que tu comprennes qu'il est important que nous soyons honnêtes l'un envers l'autre, bien que ce soit difficile. Je doute que ce soit facile, mais j'espère que nous puissions réussir.",
        explanation: "Subjonctif après: vouloir que, il est important que, bien que, douter que, espérer que.",
        points: 30
    },
    {
        type: "conjugation",
        difficulty: "advanced",
        verb: "savoir",
        tense: "subjonctif",
        correctAnswers: {
            "je": "sache",
            "tu": "saches",
            "il/elle": "sache",
            "nous": "sachions",
            "vous": "sachiez",
            "ils/elles": "sachent"
        },
        explanation: "Savoir est très irrégulier au subjonctif. Notez le radical 'sach-' différent de l'indicatif.",
        points: 15
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Dans un essai argumentatif formel, quelle expression nécessite le subjonctif?",
        options: [
            "Je pense que cette solution est efficace.",
            "Il est évident que le problème existe.",
            "Il est nécessaire que nous trouvions une solution.",
            "Je crois que les étudiants comprennent."
        ],
        correct: "Il est nécessaire que nous trouvions une solution.",
        explanation: "Les expressions de nécessité comme 'il est nécessaire que' demandent le subjonctif. Les expressions de certitude (penser, croire affirmatif, il est évident) prennent l'indicatif.",
        points: 15
    },
    {
        type: "fill-blank",
        difficulty: "advanced",
        question: "Complétez avec le mode approprié (indicatif ou subjonctif):\n\nJe ne crois pas qu'il _____ (pouvoir) venir, mais je sais qu'il _____ (vouloir) être là. Il faut que nous _____ (comprendre) sa situation. Bien qu'il _____ (être) occupé, je pense qu'il _____ (faire) de son mieux.",
        correct: "puisse, veut, comprenions, soit, fait",
        explanation: "Subjonctif après: ne pas croire que, il faut que, bien que. Indicatif après: je sais que, je pense que (affirmatif).",
        points: 25
    },
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Les Misérables",
        author: "Victor Hugo",
        year: "1862",
        excerpt: "Il faut que la société regarde ces choses parce que c'est elle qui les fait.",
        question: "Hugo utilise le subjonctif 'regarde' après 'il faut que'. Comment cela renforce-t-il son message social et politique?",
        answer: "Le subjonctif après 'il faut que' exprime une obligation morale impérative. Hugo ne suggère pas simplement que la société devrait regarder ses problèmes - il insiste que c'est une nécessité absolue. Le subjonctif donne un ton plus urgent et moralement chargé qu'un simple futur ou conditionnel.",
        explanation: "Le choix du mode verbal peut renforcer le message rhétorique d'un texte.",
        points: 20
    }
];
