// Advanced Passé Composé exercises for AP/IB students
export const advancedPasseComposeExercises: any[] = [
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Le Comte de Monte-Cristo",
        author: "Alexandre Dumas",
        year: "1844",
        excerpt: "Dantès a été arrêté le jour même de son mariage, jeté dans un cachot, et y est resté quatorze ans sans voir le soleil.",
        question: "Analysez l'utilisation du passé composé dans cette phrase. Pourquoi Dumas choisit-il ce temps plutôt que le passé simple pour raconter ces événements dramatiques?",
        answer: "Le passé composé crée un lien plus direct entre le passé et le présent, rendant les événements plus immédiats et personnels pour le lecteur moderne. Bien que le passé simple soit traditionnel pour la narration littéraire, le passé composé donne un ton plus conversationnel et accessible, tout en soulignant l'impact durable de ces événements.",
        explanation: "Le choix entre passé composé et passé simple affecte le ton et la distance narrative.",
        points: 20
    },
    {
        type: "translation",
        difficulty: "advanced",
        question: "Traduisez ce paragraphe en français, en utilisant correctement le passé composé et l'imparfait:\n\n'Last summer, I went to France for the first time. I was very excited. I visited Paris, saw the Eiffel Tower, and ate delicious croissants every morning. The weather was beautiful and the people were friendly. One day, while I was walking along the Seine, I met a French student who spoke English. We talked for hours.'",
        correct: "L'été dernier, je suis allé(e) en France pour la première fois. J'étais très excité(e). J'ai visité Paris, j'ai vu la Tour Eiffel, et j'ai mangé de délicieux croissants tous les matins. Le temps était beau et les gens étaient sympathiques. Un jour, pendant que je me promenais le long de la Seine, j'ai rencontré un étudiant français qui parlait anglais. Nous avons parlé pendant des heures.",
        explanation: "Événements ponctuels = passé composé; descriptions et actions en cours = imparfait.",
        points: 30
    },
    {
        type: "error-correction",
        difficulty: "advanced",
        question: "Corrigez les erreurs d'auxiliaire (avoir vs être) et d'accord dans ce texte:\n\n'Marie a *allé* au marché hier. Elle a *rencontré* ses amies et elles ont *monté* au café. Elles ont *resté* là pendant deux heures. Puis Marie a *rentré* chez elle et a *tombé* dans les escaliers. Heureusement, elle n'a pas *blessé*.'",
        errors: [
            { incorrect: "a allé", correct: "est allée", explanation: "Aller = VANDERTRAMP, utilise être + accord féminin" },
            { incorrect: "ont monté", correct: "sont montées", explanation: "Monter (sans objet) = être + accord féminin pluriel" },
            { incorrect: "ont resté", correct: "sont restées", explanation: "Rester = VANDERTRAMP + accord" },
            { incorrect: "a rentré", correct: "est rentrée", explanation: "Rentrer = VANDERTRAMP + accord" },
            { incorrect: "a tombé", correct: "est tombée", explanation: "Tomber = VANDERTRAMP + accord" },
            { incorrect: "a pas blessé", correct: "ne s'est pas blessée", explanation: "Verbe pronominal + accord" }
        ],
        explanation: "Les verbes VANDERTRAMP et les verbes pronominaux utilisent être et s'accordent avec le sujet.",
        points: 30
    },
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "L'Étranger",
        author: "Albert Camus",
        year: "1942",
        excerpt: "Aujourd'hui, maman est morte. Ou peut-être hier, je ne sais pas. J'ai reçu un télégramme de l'asile: 'Mère décédée. Enterrement demain. Sentiments distingués.'",
        question: "Pourquoi Camus utilise-t-il le passé composé ('est morte', 'ai reçu') plutôt que l'imparfait pour commencer son roman? Quel effet cela crée-t-il?",
        answer: "Le passé composé crée un ton détaché et factuel, comme un rapport clinique. Cette distance émotionnelle est cruciale pour établir le caractère du narrateur Meursault. L'imparfait aurait suggéré une réflexion plus profonde ou émotionnelle. Le passé composé renforce l'indifférence apparente du protagoniste face à la mort de sa mère.",
        explanation: "Le temps verbal peut révéler la psychologie du narrateur et établir le ton d'une œuvre.",
        points: 25
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Dans un récit au passé, quelle phrase utilise INCORRECTEMENT le passé composé?",
        options: [
            "Pendant trois ans, il a vécu à Paris.",
            "Soudain, elle a compris la vérité.",
            "Tous les jours, nous avons pris le métro.",
            "En 2020, j'ai obtenu mon diplôme."
        ],
        correct: "Tous les jours, nous avons pris le métro.",
        explanation: "'Tous les jours' indique une habitude répétée qui devrait être à l'imparfait: 'nous prenions le métro'. Le passé composé est pour les actions complétées, pas les habitudes.",
        points: 15
    },
    {
        type: "conjugation",
        difficulty: "advanced",
        verb: "se rendre compte",
        tense: "passé composé",
        correctAnswers: {
            "je": "me suis rendu(e) compte",
            "tu": "t'es rendu(e) compte",
            "il/elle": "s'est rendu(e) compte",
            "nous": "nous sommes rendu(e)s compte",
            "vous": "vous êtes rendu(e)(s) compte",
            "ils/elles": "se sont rendu(e)s compte"
        },
        explanation: "Verbe pronominal au passé composé. Utilise être et s'accorde avec le sujet.",
        points: 20
    },
    {
        type: "fill-blank",
        difficulty: "advanced",
        question: "Complétez ce récit avec le passé composé ou l'imparfait:\n\nQuand je/j'_____ (arriver) à la gare, il _____ (pleuvoir) et il _____ (faire) froid. Je/j'_____ (chercher) un taxi mais il n'y _____ (avoir) personne. Finalement, je/j'_____ (décider) de marcher. En chemin, je/j'_____ (rencontrer) un vieil ami que je ne/n'_____ (voir) pas depuis des années.",
        correct: "suis arrivé(e), pleuvait, faisait, ai cherché, avait, ai décidé, ai rencontré, avais vu",
        explanation: "Événements = passé composé; descriptions et états = imparfait; action avant une autre action passée = plus-que-parfait.",
        points: 25
    },
    {
        type: "essay-prompt",
        difficulty: "advanced",
        question: "Rédigez un récit personnel (150-200 mots) racontant un événement marquant de votre vie. Utilisez le passé composé pour les actions principales et l'imparfait pour les descriptions et le contexte. Incluez au moins un verbe VANDERTRAMP et un verbe pronominal.",
        rubric: "Utilisation correcte du passé composé (30%), utilisation correcte de l'imparfait (30%), accords corrects (20%), cohérence narrative (10%), richesse du vocabulaire (10%)",
        explanation: "Exercice de rédaction pour maîtriser la narration au passé en français.",
        points: 35
    },
    {
        type: "multiple-choice",
        difficulty: "advanced",
        question: "Quelle phrase démontre la meilleure compréhension de l'accord du participe passé avec être?",
        options: [
            "Les filles sont arrivé hier soir.",
            "Marie et Sophie sont allées au cinéma.",
            "Nous (m+f) sommes partis ensemble.",
            "Vous (f) êtes venu trop tard."
        ],
        correct: "Marie et Sophie sont allées au cinéma.",
        explanation: "Accord correct: féminin pluriel (-ées). Les autres ont des erreurs d'accord.",
        points: 15
    },
    {
        type: "literary-analysis",
        difficulty: "advanced",
        title: "Les Misérables",
        author: "Victor Hugo",
        year: "1862",
        excerpt: "Jean Valjean est entré dans la ville au moment où le soleil se couchait.",
        question: "Hugo mélange le passé composé ('est entré') et l'imparfait ('se couchait'). Expliquez ce choix stylistique et son effet sur la narration.",
        answer: "Le passé composé marque l'action principale et ponctuelle (l'entrée de Valjean), tandis que l'imparfait crée le décor et l'atmosphère (le coucher du soleil). Cette technique narrative classique permet de distinguer clairement l'action du contexte, créant une image vivante et dynamique. Le contraste entre les deux temps donne du rythme à la narration.",
        explanation: "Le mélange des temps verbaux est une technique narrative essentielle en français.",
        points: 20
    }
];
