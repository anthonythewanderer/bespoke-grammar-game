// Advanced Impératif exercises for AP/IB students
export const advancedImperatifExercises: any[] = [
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Candide",
        author: "Voltaire",
        year: "1759",
        excerpt: "Cultivons notre jardin.",
        question: "Cette phrase célèbre utilise l'impératif avec 'nous'. Analysez la portée philosophique de ce choix grammatical. Pourquoi 'cultivons' plutôt que 'cultivez' ou 'cultive'?",
        answer: "'Cultivons' (nous) crée une action collective et inclusive. Voltaire s'inclut dans le conseil, suggérant que c'est une sagesse universelle qu'il partage plutôt qu'un ordre qu'il impose. Cette forme rend le message philosophique plus humble et participatif. 'Cultivez' serait plus autoritaire et distant.",
        explanation: "Le choix de la personne à l'impératif affecte le ton et la relation entre l'auteur et le lecteur.",
        points: 25
    },
    {
        type: "formal-writing",
        difficulty: "advanced",
        question: "Rédigez un protocole scientifique (100-120 mots) pour une expérience de chimie en utilisant l'impératif formel (vous). Le protocole doit inclure au moins 8 verbes à l'impératif et utiliser un registre académique approprié.",
        requiredElements: ["verbes d'action précis", "ordre logique", "vocabulaire scientifique", "impératif formel"],
        rubric: "Utilisation correcte de l'impératif (40%), vocabulaire scientifique (30%), clarté des instructions (20%), structure logique (10%)",
        explanation: "Exercice pratique de rédaction technique en français.",
        points: 30
    },
    {
        type: "error-correction",
        difficulty: "advanced",
        question: "Corrigez les erreurs d'impératif dans ces instructions:\n\n1. *Manges* ton dîner avant de sortir!\n2. *Soyez* patient, le bus va arriver.\n3. *Allez* chercher vos livres!\n4. Ne *cours* pas dans le couloir!\n5. *Finisses* tes devoirs maintenant!",
        errors: [
            { incorrect: "Manges", correct: "Mange", explanation: "Verbes en -er perdent le 's' pour 'tu'" },
            { incorrect: "Soyez", correct: "Sois", explanation: "Forme incorrecte - devrait être 'sois' pour 'tu'" },
            { incorrect: "Allez", correct: "Va", explanation: "Pour 'tu', c'est 'va' (irrégulier)" },
            { incorrect: "cours", correct: "cours pas", explanation: "Correct, mais manque 'pas' pour la négation complète" },
            { incorrect: "Finisses", correct: "Finis", explanation: "Pas de subjonctif à l'impératif - c'est 'finis'" }
        ],
        explanation: "L'impératif a des formes spécifiques qui diffèrent de l'indicatif et du subjonctif.",
        points: 25
    },
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Cyrano de Bergerac",
        author: "Edmond Rostand",
        year: "1897",
        excerpt: "Marchez! Montez! Allez! Courez! Volez!",
        question: "Rostand utilise une série d'impératifs. Quel effet rhétorique cette accumulation crée-t-elle? Comment cela reflète-t-il le caractère de Cyrano?",
        answer: "L'accumulation d'impératifs crée un rythme rapide et énergique qui reflète l'urgence et la passion de Cyrano. La progression des verbes (marchez → volez) suggère une intensification, une montée en puissance typique du style flamboyant de Cyrano. Cette technique rhétorique, appelée gradation, renforce l'impact émotionnel du discours.",
        explanation: "Les figures de style utilisant l'impératif peuvent créer des effets rhétoriques puissants.",
        points: 20
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Dans un discours persuasif formel, quelle forme d'impératif est la PLUS appropriée?",
        options: [
            "Mange tes légumes! (tu)",
            "Mangeons ensemble! (nous)",
            "Considérez les conséquences de vos actions. (vous)",
            "Va-t'en! (tu)"
        ],
        correct: "Considérez les conséquences de vos actions. (vous)",
        explanation: "Le 'vous' formel est approprié pour un discours persuasif académique ou professionnel. Il maintient la distance respectueuse tout en donnant des directives.",
        points: 15
    },
    {
        type: "translation",
        difficulty: "advanced",
        question: "Traduisez ces instructions formelles en français:\n\n'Please follow these instructions carefully. First, read the entire document. Then, complete sections A and B. Do not skip any questions. Finally, submit your work before the deadline. Be thorough and precise in your responses.'",
        correct: "Veuillez suivre ces instructions attentivement. D'abord, lisez le document entier. Ensuite, complétez les sections A et B. Ne sautez aucune question. Finalement, soumettez votre travail avant la date limite. Soyez minutieux et précis dans vos réponses.",
        explanation: "Instructions formelles en français utilisent l'impératif avec 'vous' et des connecteurs logiques.",
        points: 25
    },
    {
        type: "conjugation",
        difficulty: "advanced",
        verb: "vouloir",
        tense: "impératif",
        correctAnswers: {
            "tu": "veuille",
            "nous": "veuillons",
            "vous": "veuillez"
        },
        explanation: "Vouloir à l'impératif est rare et très formel. 'Veuillez' est couramment utilisé pour les demandes polies.",
        points: 15
    },
    {
        type: "fill-blank",
        difficulty: "advanced",
        question: "Complétez ces instructions de sécurité avec l'impératif approprié:\n\nEn cas d'incendie: _____ (rester - vous) calmes. _____ (ne pas courir - vous). _____ (suivre - vous) les panneaux de sortie. _____ (aider - vous) les personnes en difficulté si possible. _____ (appeler - vous) le 911 une fois en sécurité.",
        correct: "Restez, Ne courez pas, Suivez, Aidez, Appelez",
        explanation: "Instructions de sécurité utilisent l'impératif formel (vous) pour clarté et autorité.",
        points: 20
    },
    {
        type: "essay-prompt",
        difficulty: "advanced",
        question: "Rédigez un discours motivationnel (120-150 mots) pour encourager vos camarades de classe avant un examen important. Utilisez au moins 6 verbes à l'impératif avec 'vous' ou 'nous' pour créer un effet inspirant et collectif.",
        rubric: "Utilisation variée de l'impératif (40%), ton motivationnel (30%), cohérence du message (20%), impact rhétorique (10%)",
        explanation: "Exercice de rédaction persuasive utilisant l'impératif pour inspirer et motiver.",
        points: 30
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Quelle phrase utilise l'impératif de manière stylistiquement SUPÉRIEURE dans un contexte littéraire?",
        options: [
            "Mange ta soupe!",
            "Fais tes devoirs maintenant!",
            "Souviens-toi des jours heureux de ton enfance.",
            "Va au magasin!"
        ],
        correct: "Souviens-toi des jours heureux de ton enfance.",
        explanation: "Cette phrase utilise l'impératif pour créer un effet poétique et nostalgique, typique du style littéraire. Les autres sont des ordres pratiques sans dimension stylistique.",
        points: 15
    }
];
