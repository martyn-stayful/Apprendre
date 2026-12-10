// Lesson with Mathilde, 10 December 2026.
//
// Job interviews and a busy weekend, told in the past and then in the near
// future (je vais + infinitive): a rave at the Warehouse Project, kayaking in
// the Lake District in a dry suit, pottery painting, fondue, and an evening at
// Laura's with a jacuzzi. The grammar it threw up: a tired person is fatigué,
// a tiring thing is fatigant (-é / -ant); j'ai eu, j'ai vu, j'ai lu; depuis;
// chez; on va se poser; j'ai dormi against je suis resté; un an against une
// année; lire (je lis, il lit) against un lit and un livre; and talking about
// books: un tome, deuxième, ça se passe dans, le livre est meilleur.
//
// Slugs and the pack key are permanent — progress is stored against them.

import { mc, typed, choice, drills, lines, forms } from './helpers.js';

export default {
  key: 'mathilde-2026-12-10',
  title: 'Lesson of 10 December',
  date: '2026-12-10',
  summary:
    'Job interviews (un entretien, fatigant, stressant), the weekend ahead with je vais + infinitive, ' +
    "j'ai eu / j'ai vu / j'ai lu, depuis, chez, se poser, dormir against rester, and talking about " +
    'books (lire, un tome, deuxième, ça se passe dans).',

  // ----------------------------------------------------------- Daily 10 --
  drills: [
    ...drills('chat', 'A2.1', [
      ['Say: I have an interview tomorrow.', "J'ai un entretien demain.", 'Un entretien is masculine: un entretien, not une.'],
      ['Say: I had an interview yesterday.', "J'ai eu un entretien hier.", "J'ai eu = I had (avoir, past)."],
      ['Say: I had a meeting online.', "J'ai eu une réunion en ligne.", 'Une réunion = a meeting. Most are en ligne (online) now.'],
      ['Say: I got a job offer.', "J'ai eu une proposition de travail.", "Une proposition (de travail) = an offer. Also: un boulot, familier."],
      ["Say: I'm a recruitment consultant.", 'Je suis conseiller en recrutement.', 'Conseillère for a woman. Un recruteur is the person who recruits.'],
      ['Say: The interview is for a job in education.', "L'entretien est pour un travail dans l'éducation.", 'Dans l\'éducation, pour l\'éducation.'],
      ['Say: I want to see another company.', 'Je veux voir une autre entreprise.', 'Une entreprise = a company, a business.'],
      ['Say: I am tired because an interview is very tiring.', 'Je suis fatigué parce qu\'un entretien est très fatigant.', 'Fatigué = tired (feeling). Fatigant = tiring (the thing).'],
      ['Say: It is a bit stressful.', "C'est un peu stressant.", 'Stressé = stressed; stressant = stressful.'],
      ["Say: It's amusing.", "C'est amusant.", 'Amusé = amused; amusant = funny, amusing.'],
      ["Say: It's frustrating.", "C'est frustrant.", 'Frustré = frustrated; frustrant = frustrating.'],
      ["Say: Congratulations!", 'Félicitations !', 'Génial ! is also what Mathilde said.'],
    ]),

    ...drills('story', 'A2.1', [
      ['Say: Yesterday, and the day before.', 'Hier, et avant-hier.', 'Mathilde said le jour d\'avant. Avant-hier is the usual word for the day before yesterday.'],
      ['Say: I went to a rave.', 'Je suis allé à une rave.', 'Aller takes être: je suis allé(e).'],
      ['Say: It was in Manchester, at the Warehouse Project.', "C'était à Manchester, au Warehouse Project."],
      ['Say: I went with three friends.', 'Je suis allé avec trois amis.', 'Avec + trois amis.'],
      ["Say: It's an hour away by car.", "C'est à une heure de route.", 'Une heure de route = an hour on the road.'],
      ['Say: I slept in an Airbnb.', "J'ai dormi dans un Airbnb.", 'Dormir for sleeping where you stayed (see the explainer on rester).'],
      ['Say: I stayed at the end of the concert to meet the artist.', "À la fin du concert, je suis resté pour rencontrer l'artiste.", 'Rester = to stay on when you were meant to leave.'],
      ['Say: On Sunday I went kayaking.', "Dimanche, j'ai fait du kayak.", 'Faire du kayak. On Sunday = dimanche, no preposition.'],
      ['Say: It was in the Lake District, on the river.', "C'était dans le Lake District, sur la rivière.", 'Dans la rivière / sur la rivière both heard.'],
      ["Say: It's rapids, white water.", "C'est de l'eau vive, des rapides.", 'Rapide = fast; un rapide = rapids.'],
      ["Say: I wore a dry suit.", "J'avais une combinaison étanche.", 'Une combinaison = a suit; a wetsuit is une combinaison de plongée; combi is casual.'],
      ["Say: It's a Christmas kayak with my friends.", "C'est un kayak de Noël avec mes amis.", 'Un kayak de Noël, une rave de Noël: Noël goes after de.'],
    ]),

    ...drills('general', 'A2.1', [
      ["Say: I'm going to go to a rave.", 'Je vais aller à une rave.', 'Je vais + infinitive = I am going to. Aller can follow aller.'],
      ["Say: I'm going to do kayaking on Sunday.", 'Je vais faire du kayak dimanche.', 'Je vais faire, not je vais fer.'],
      ["Say: We're going to eat at a restaurant.", 'On va manger au restaurant.', 'On va + infinitive = we are going to.'],
      ["Say: We're going to paint pottery.", 'On va faire de la peinture sur poterie.', 'Peinture = painting; la poterie = pottery.'],
      ["Say: We're going to have a vegetarian fondue.", 'On va manger une fondue végétarienne.', 'Fondue végétarienne.'],
      ["Say: I'm going to Laura's.", 'Je vais chez Laura.', "Chez = at (someone's) place: chez Laura, chez moi."],
      ["Say: I haven't seen Laura for a year.", "Je n'ai pas vu Laura depuis un an.", 'Depuis = since / for. Passé composé: je n\'ai pas vu.'],
      ["Say: She has a jacuzzi.", 'Elle a un jacuzzi.', 'Say it with a French accent: jacuzzi.'],
      ["Say: We're going to sit in the jacuzzi and drink wine.", 'On va se poser dans le jacuzzi et boire du vin.', 'Se poser = to settle somewhere, to chill.'],
      ['Say: Possibly two bottles of wine.', 'Peut-être deux bouteilles de vin.', 'Une bouteille de vin.'],
      ["Say: I don't have any money.", "Je n'ai pas d'argent.", "Spoken: j'ai pas d'argent. Pas de(d') after a negative."],
      ["Say: I'm unemployed.", 'Je suis au chômage.', 'Au chômage = unemployed, out of work.'],
    ]),

    ...drills('ask', 'A2.1', [
      ["Say: I'm reading a book.", 'Je lis un livre.', 'Lire: je lis, tu lis, il lit.'],
      ["Say: He reads in his bed.", 'Il lit dans son lit.', 'Il lit (reads) and un lit (a bed) sound identical.'],
      ["Say: I read a book last week.", "J'ai lu un livre la semaine dernière.", 'Participle: lu. J\'ai lu = I read / I have read.'],
      ['Say: I want to read a book.', 'Je veux lire un livre.', 'Lire = to read; un livre = a book.'],
      ["Say: What's your favourite book of 2026?", 'Quel est ton livre préféré de 2026 ?', ''],
      ["Say: My favourite book is the second volume of the series.", 'Mon livre préféré est le deuxième tome de la série.', 'Un tome = a volume in a series.'],
      ["Say: There are six volumes.", 'Il y a six tomes.', "Il y a = there is, there are."],
      ["Say: I read all six volumes.", "J'ai lu les six tomes.", ''],
      ["Say: I'm on the fifth volume.", 'Je suis au cinquième tome.', 'Deuxième, troisième, quatrième, cinquième: add -ième to the number.'],
      ["Say: Who is the author?", "Qui est l'auteur ?", "L'auteur = the author. Un auteur / une autrice."],
      ["Say: It's set in a school.", 'Ça se passe dans une école.', 'Ça se passe = it takes place, it is set.'],
      ["Say: It's a book for teenagers, but the subjects are serious.", 'C\'est un livre pour les adolescents, mais les sujets sont sérieux.', 'Jeune adulte = young adult.'],
      ["Say: I like fiction, I don't like non-fiction.", "J'aime la fiction, je n'aime pas la non-fiction.", ''],
      ["Say: The book is always better than the film.", 'Le livre, c\'est toujours mieux que le film.', 'Meilleur is the adjective (le livre est meilleur); mieux after c\'est.'],
      ["Say: I never liked the films.", "J'ai jamais aimé les films.", 'Spoken French drops the ne: j\'ai jamais. Written: je n\'ai jamais aimé.'],
      ["Say: It was bad.", "C'était nul.", 'Nul = rubbish, awful (familier).'],
    ]),
  ],

  // --------------------------------------------------------- role-plays --
  roleplays: [
    {
      title: 'Un entretien',
      ctx: 'Mathilde asks how your job interviews are going.',
      lines: lines([
        ['them', "Alors, comment ça s'est passé, tes entretiens ?", 'So how did your interviews go?'],
        ['you', "J'ai eu une proposition pour un travail. Conseiller en recrutement.", 'I got a job offer. Recruitment consultant.'],
        ['them', "Félicitations ! C'était une entreprise que tu aimais bien ?", 'Congratulations! Was it a company you liked?'],
        ['you', 'Oui, très bien, mais je veux voir une autre entreprise.', 'Yes, very much, but I want to see another company.'],
        ['them', 'Tu as un autre entretien demain ?', 'Do you have another interview tomorrow?'],
        ['you', "Oui, pour un poste dans l'éducation.", 'Yes, for a job in education.'],
        ['them', 'Tu as l\'air fatigué.', 'You look tired.'],
        ['you', "Oui, je suis fatigué parce qu'un entretien, c'est très fatigant et un peu stressant.", "Yes, I'm tired because an interview is very tiring and a bit stressful."],
      ]),
      notes: "<strong>Un entretien</strong> (masc.) = an interview; <strong>une réunion</strong> = a meeting. <strong>J'ai eu</strong> = I had. <strong>Fatigué</strong> = tired; <strong>fatigant</strong> = tiring; the same pair works for stressé / stressant, amusé / amusant, frustré / frustrant.",
    },
    {
      title: 'Le week-end dernier',
      ctx: 'Mathilde asks what you did at the weekend. Tell it in the past.',
      lines: lines([
        ['them', "Vous avez fait quoi ce week-end ?", 'What did you do at the weekend?'],
        ['you', "Vendredi, je suis allé à une rave à Manchester, avec trois amis.", 'On Friday I went to a rave in Manchester with three friends.'],
        ['them', 'Vous êtes loin de Manchester ?', 'Are you far from Manchester?'],
        ['you', "Non, c'est à une heure de route. On a dormi dans un Airbnb.", "No, it's an hour by road. We slept in an Airbnb."],
        ['them', 'Et dimanche ?', 'And Sunday?'],
        ['you', "J'ai fait du kayak dans le Lake District, sur la rivière.", 'I went kayaking in the Lake District, on the river.'],
        ['them', "T'avais pas trop froid ?", "Weren't you too cold?"],
        ['you', "Non, j'avais une combinaison étanche.", 'No, I had a dry suit.'],
      ]),
      notes: "<strong>Je suis allé</strong>: aller takes être. <strong>J'ai dormi dans un Airbnb</strong> is better than <em>je suis resté</em>: <em>rester</em> is for staying on when you were meant to leave. <strong>Une combinaison étanche</strong> = a dry suit.",
    },
    {
      title: 'Ce week-end, chez Laura',
      ctx: 'The same weekend, but in the near future. Use je vais / on va + infinitive.',
      lines: lines([
        ['them', "Qu'est-ce que tu vas faire ce week-end ?", "What are you going to do this weekend?"],
        ['you', 'Je vais aller à une rave à Manchester, et dimanche je vais faire du kayak.', "I'm going to go to a rave in Manchester, and on Sunday I'm going to go kayaking."],
        ['them', 'Et vendredi soir ?', 'And Friday evening?'],
        ['you', 'On va manger au restaurant, et on va faire de la peinture sur poterie. Après, on va manger une fondue végétarienne.', "We're going to eat at a restaurant and do pottery painting. After that we'll have a vegetarian fondue."],
        ['them', "Tu vois qui ce week-end ?", 'Who are you seeing this weekend?'],
        ['you', "Je vais chez Laura. Je ne l'ai pas vue depuis un an.", "I'm going to Laura's. I haven't seen her for a year."],
        ['them', "C'est cool. Vous allez faire quoi ?", "That's cool. What will you do?"],
        ['you', 'Elle a un jacuzzi. On va se poser dans le jacuzzi et boire du vin.', "She's got a jacuzzi. We're going to chill in the jacuzzi and drink wine."],
      ]),
      notes: "<strong>Je vais + infinitive</strong> = I am going to; <strong>on va</strong> = we are going to. <strong>Chez Laura</strong> = at / to Laura's. <strong>Depuis un an</strong> = for a year. <strong>Se poser</strong> = to settle somewhere and chill.",
    },
    {
      title: 'Mon livre préféré',
      ctx: 'Mathilde asks about your reading. Describe a book and its series.',
      lines: lines([
        ['them', "Qu'est-ce que tu lis en ce moment ?", 'What are you reading at the moment?'],
        ['you', "Je lis Red Rising. C'est de la science-fiction.", "I'm reading Red Rising. It's science fiction."],
        ['them', "C'est le premier tome ?", 'Is it the first volume?'],
        ['you', 'Non, il y a six tomes, et je suis au cinquième.', "No, there are six volumes, and I'm on the fifth."],
        ['them', "C'est l'histoire de quoi ?", "What's the story?"],
        ['you', 'Une personne tout en bas de la société devient une personne tout en haut, et il commence une rébellion.', 'A person at the very bottom of society becomes someone at the very top, and he starts a rebellion.'],
        ['them', 'Ça ressemble à Hunger Games.', 'It sounds like Hunger Games.'],
        ['you', 'Un peu, mais le livre est toujours meilleur que le film.', 'A bit, but the book is always better than the film.'],
      ]),
      notes: "<strong>Un tome</strong> = a volume in a series; ordinals add <em>-ième</em> (deuxième, troisième, cinquième; premier is the exception). <strong>Tout en haut / tout en bas</strong> = at the very top / bottom. <strong>Devenir</strong> = to become. <strong>Il commence une rébellion</strong>: commencer takes a direct object.",
    },
  ],

  // -------------------------------------------------------------- decks --
  decks: [
    {
      slug: 'dec10_work_week',
      name: 'Job interviews and the weekend',
      category: 'Phrases',
      level: 'A2.1',
      cards: [
        { fr: 'un entretien', en: 'an interview', ex: "J'ai un entretien demain." },
        { fr: 'une réunion', en: 'a meeting', ex: "J'ai eu une réunion en ligne." },
        { fr: 'en ligne', en: 'online', ex: 'Toutes les réunions sont en ligne.' },
        { fr: 'une proposition (de travail)', en: 'an offer, a proposal', ex: "J'ai eu une proposition de travail." },
        { fr: 'un conseiller en recrutement', en: 'a recruitment consultant', ex: 'Je veux être conseiller en recrutement.' },
        { fr: 'une entreprise', en: 'a company', ex: 'Je veux voir une autre entreprise.' },
        { fr: 'au chômage', en: 'unemployed', ex: 'Je suis au chômage.' },
        { fr: "avant-hier", en: 'the day before yesterday', ex: "Avant-hier, j'ai eu un entretien." },
        { fr: 'une heure de route', en: 'an hour by road', ex: "C'est à une heure de route." },
        { fr: 'une rave', en: 'a rave', ex: 'Je suis allé à une rave à Manchester.' },
        { fr: 'dormir', en: 'to sleep (where you stayed)', ex: "J'ai dormi dans un Airbnb." },
        { fr: 'faire du kayak', en: 'to go kayaking', ex: 'Dimanche, je vais faire du kayak.' },
        { fr: 'une combinaison étanche', en: 'a dry suit', ex: "J'avais une combinaison étanche." },
        { fr: 'de l\'eau vive · des rapides', en: 'white water · rapids', ex: "C'est de l'eau vive." },
        { fr: 'la peinture sur poterie', en: 'pottery painting', ex: 'On va faire de la peinture sur poterie.' },
        { fr: 'une fondue végétarienne', en: 'a vegetarian fondue', ex: 'On va manger une fondue végétarienne.' },
        { fr: 'un jacuzzi', en: 'a jacuzzi, a hot tub', ex: 'Elle a un jacuzzi.' },
        { fr: 'se poser', en: 'to chill, to settle somewhere', ex: 'On va se poser dans le jacuzzi.' },
        { fr: 'une bouteille de vin', en: 'a bottle of wine', ex: 'Peut-être deux bouteilles de vin.' },
      ],
    },
    {
      slug: 'dec10_reading',
      name: 'Books and reading',
      category: 'Vocabulary',
      level: 'A2.1',
      cards: [
        { fr: 'lire', en: 'to read', ex: 'Je veux lire un livre.' },
        { fr: 'un livre', en: 'a book', ex: "J'ai un livre que je veux lire." },
        { fr: 'un lit', en: 'a bed (sounds like il lit)', ex: 'Il lit dans son lit.' },
        { fr: 'livrer', en: 'to deliver', ex: 'On livre à la maison.' },
        { fr: 'un tome', en: 'a volume (in a series)', ex: 'Il y a six tomes.' },
        { fr: 'une série de livres', en: 'a series of books', ex: "C'est une série de livres." },
        { fr: 'deuxième · cinquième', en: 'second · fifth (add -ième)', ex: 'Je suis au cinquième tome.' },
        { fr: 'un auteur · une autrice', en: 'an author', ex: "Qui est l'auteur ?" },
        { fr: 'la fiction', en: 'fiction', ex: "J'aime la fiction." },
        { fr: 'la science-fiction', en: 'science fiction', ex: "C'est de la science-fiction." },
        { fr: 'jeune adulte', en: 'young adult', ex: "C'est un livre jeune adulte." },
        { fr: 'ça se passe dans…', en: "it's set in…", ex: 'Ça se passe dans une école.' },
        { fr: 'sérieux, sérieuse', en: 'serious', ex: 'Les sujets sont sérieux.' },
        { fr: 'devenir', en: 'to become', ex: 'Une personne rouge devient une personne or.' },
        { fr: "l'or", en: 'gold', ex: 'La personne or.' },
        { fr: 'tout en haut · tout en bas', en: 'at the very top · at the very bottom', ex: 'Tout en haut de la société.' },
        { fr: 'une rébellion', en: 'a rebellion', ex: 'Il commence une rébellion.' },
        { fr: 'meilleur · mieux', en: 'better (adjective · adverb)', ex: 'Le livre est meilleur. Le livre, c\'est mieux.' },
        { fr: 'nul, nulle', en: 'rubbish, awful', ex: "C'était nul." },
      ],
    },
    {
      slug: 'dec10_tiring',
      name: '-é against -ant',
      category: 'Grammar',
      level: 'A2.1',
      cards: [
        { fr: 'fatigué · fatigant', en: 'tired · tiring', ex: "Je suis fatigué, c'est fatigant." },
        { fr: 'stressé · stressant', en: 'stressed · stressful', ex: "Je suis stressé, c'est stressant." },
        { fr: 'amusé · amusant', en: 'amused · amusing', ex: "C'est amusant." },
        { fr: 'frustré · frustrant', en: 'frustrated · frustrating', ex: "C'est frustrant." },
        { fr: 'intéressé · intéressant', en: 'interested · interesting', ex: "C'est intéressant." },
        { fr: 'je suis ___é · c\'est ___ant', en: 'I feel it · it makes you feel it', ex: 'Je suis fatigué parce que c\'est fatigant.' },
      ],
    },
  ],

  // ------------------------------------------------------------ quizzes --
  quizzes: [
    {
      slug: 'dec10_past_future_quiz',
      title: 'Past or future?',
      level: 'A2.1',
      questions: [
        mc('« I had an interview »', 'Pick the French.', ["J'ai eu un entretien.", "J'ai avoir un entretien.", "Je suis eu un entretien.", "J'avais un entretien demain."],
          'J\'ai eu: avoir + eu.'),
        mc('« I\'m going to go to a rave »', 'Pick the French.', ['Je vais aller à une rave.', 'Je vais allé à une rave.', "Je suis allé à une rave."],
          'Je vais + infinitive.'),
        mc('« We\'re going to eat at a restaurant »', 'Pick the French.', ['On va manger au restaurant.', 'On va mangé au restaurant.', 'On a manger au restaurant.'],
          'On va + infinitive.'),
        mc('« I went to a rave »', 'Pick the French.', ['Je suis allé à une rave.', "J'ai allé à une rave.", 'Je vais à une rave.'],
          'Aller takes être.'),
        mc('« I haven\'t seen Laura for a year »', 'Pick the French.', ["Je n'ai pas vu Laura depuis un an.", 'Je ne vois pas Laura depuis un an.', "Je n'ai pas vu Laura pour un an."],
          'Depuis + a period of time; passé composé.'),
        mc('« I\'m going to Laura\'s »', 'Pick the French.', ['Je vais chez Laura.', 'Je vais à la maison de Laura.', 'Je vais au Laura.'],
          'Chez = at someone\'s place.'),
        mc('« I slept in an Airbnb »', 'Pick the French.', ["J'ai dormi dans un Airbnb.", 'Je suis resté dans un Airbnb.', "J'ai dormir dans un Airbnb."],
          'Dormir sounds more natural; rester means staying on.'),
        mc('« We\'re going to chill in the jacuzzi »', 'Pick the French.', ['On va se poser dans le jacuzzi.', 'On va se pose dans le jacuzzi.', 'On va poser dans le jacuzzi.'],
          'Se poser: on va se poser.'),
      ],
    },
    {
      slug: 'dec10_reading_quiz',
      title: 'Lire, lit, livre',
      level: 'A2.1',
      questions: [
        mc('« I\'m reading a book »', 'Pick the French.', ['Je lis un livre.', 'Je lit un livre.', 'Je livre un livre.'],
          'Je lis, tu lis, il lit.'),
        mc('« He reads in his bed »', 'Pick the French.', ['Il lit dans son lit.', 'Il lis dans son lit.', 'Il livre dans son livre.'],
          'Il lit (reads), son lit (bed): same sound.'),
        mc('« I read a book » (past)', 'Pick the French.', ["J'ai lu un livre.", "J'ai lit un livre.", "J'ai lisé un livre."],
          'Participle of lire: lu.'),
        mc('« I want to read »', 'Pick the French.', ['Je veux lire.', 'Je veux livre.', 'Je veux lis.'],
          'Lire after veux.'),
        mc('« The second volume »', 'Pick the French.', ['le deuxième tome', 'le deux tome', 'le seconde tome'],
          'Number + ième: deuxième.'),
        mc('« There are six volumes »', 'Pick the French.', ['Il y a six tomes.', 'Il est six tomes.', 'Ça a six tomes.'],
          'Il y a = there is / there are.'),
        mc('« It\'s set in a school »', 'Pick the French.', ['Ça se passe dans une école.', 'Ça passe dans une école.', 'Il se passe en école.'],
          'Ça se passe dans…'),
        mc('« Tiring » (a thing that tires you)', 'Pick the French.', ['fatigant', 'fatigué', 'fatiguer'],
          'Fatigué = tired; fatigant = tiring.'),
      ],
    },
  ],

  // -------------------------------------------------------------- verbs --
  verbs: [
    { infinitive: 'lire', meaning: 'to read', level: 'A2.1',
      forms: forms('lis', 'lis', 'lit', 'lisons', 'lisez', 'lisent') },
    { infinitive: 'dormir', meaning: 'to sleep', level: 'A2.1',
      forms: forms('dors', 'dors', 'dort', 'dormons', 'dormez', 'dorment') },
    { infinitive: 'se poser', meaning: 'to settle, to chill', level: 'A2.1',
      forms: forms('me pose', 'te poses', 'se pose', 'nous posons', 'vous posez', 'se posent') },
    { infinitive: 'devenir', meaning: 'to become', level: 'A2.1',
      forms: forms('deviens', 'deviens', 'devient', 'devenons', 'devenez', 'deviennent') },
    { infinitive: 'rester', meaning: 'to stay', level: 'A2.1',
      forms: forms('reste', 'restes', 'reste', 'restons', 'restez', 'restent') },
  ],

  // ----------------------------------------------------------- concepts --
  concepts: [
    {
      slug: 'dec10-fatigue-fatigant',
      title: '-é for how you feel, -ant for what causes it',
      subtitle: 'fatigué · fatigant · stressé · stressant',
      category: 'A2.1',
      paragraphs: [
        "English <em>tired</em> and <em>tiring</em> are two words, and so are the French: <strong>fatigué</strong> is how you feel; <strong>fatigant</strong> is the thing that makes you feel it.",
        "The same pair works for many verbs: <em>stressé / stressant, amusé / amusant, frustré / frustrant, intéressé / intéressant</em>.",
        "<em>Je suis fatigué parce qu'un entretien est très fatigant.</em> Both words agree: fatiguée for a woman, fatigants for several things.",
      ],
      table_rows: [
        { en: 'tired · tiring', fr: 'fatigué · fatigant' },
        { en: 'stressed · stressful', fr: 'stressé · stressant' },
        { en: 'amused · amusing', fr: 'amusé · amusant' },
        { en: 'frustrated · frustrating', fr: 'frustré · frustrant' },
      ],
      examples: [
        { fr: "Je suis fatigué.", en: "I'm tired." },
        { fr: "Un entretien, c'est fatigant et stressant.", en: 'An interview is tiring and stressful.' },
      ],
      pitfall: {
        title: '« Je suis fatigant »',
        body: "<em>Je suis fatigant</em> says you wear other people out. For how you feel: <em>je suis fatigué</em>.",
      },
    },
    {
      slug: 'dec10-near-future',
      title: 'Je vais + infinitive',
      subtitle: 'je vais faire · on va manger · je vais aller',
      category: 'A2.1',
      paragraphs: [
        "To say what you are going to do, use <strong>aller</strong> in the present and an infinitive: <em>je vais faire du kayak</em>, <em>on va manger au restaurant</em>.",
        "You can even say <em>je vais aller</em>: <em>je vais aller à une rave</em>.",
        "The past of the same weekend uses être or avoir with a participle: <em>je suis allé à une rave</em>, <em>j'ai dormi dans un Airbnb</em>, <em>j'ai fait du kayak</em>. Watch for the clue (hier = past, demain = future).",
      ],
      table_rows: [
        { en: "I'm going to do", fr: 'je vais faire' },
        { en: "we're going to eat", fr: 'on va manger' },
        { en: "I'm going to go", fr: 'je vais aller' },
        { en: 'I went', fr: 'je suis allé' },
        { en: 'I did', fr: "j'ai fait" },
      ],
      examples: [
        { fr: 'Je vais aller à une rave à Manchester.', en: "I'm going to go to a rave in Manchester." },
        { fr: 'Je suis allé à une rave à Manchester.', en: 'I went to a rave in Manchester.' },
      ],
      pitfall: {
        title: '« Je vais allé »',
        body: "After <em>je vais</em> the verb is always the plain infinitive: <em>je vais aller</em>, not <em>je vais allé</em>.",
      },
    },
    {
      slug: 'dec10-depuis-chez',
      title: 'Depuis, chez, and un an / une année',
      subtitle: "depuis un an · chez Laura · se poser",
      category: 'A2.1',
      paragraphs: [
        "<strong>Depuis</strong> = since or for: <em>je n'ai pas vu Laura depuis un an</em>. Use <em>pas vu</em>, the passé composé, with a negative.",
        "<strong>Chez</strong> = at (or to) someone's place: <em>chez Laura, chez moi, chez le médecin</em>. You can't say <em>à la maison de Laura</em> as naturally.",
        "<strong>Un an</strong> is a year as one line on the calendar; <strong>une année</strong> is a year with things happening in it. Both are acceptable in most sentences, with <em>un an</em> after a number: <em>deux ans</em>.",
        "<strong>Se poser</strong> = to settle down somewhere, casually: <em>on va se poser dans le jacuzzi</em>.",
      ],
      table_rows: [
        { en: "I haven't seen her for a year", fr: "je ne l'ai pas vue depuis un an" },
        { en: "I'm going to Laura's", fr: 'je vais chez Laura' },
        { en: 'a good year', fr: 'une bonne année' },
        { en: 'we are going to chill', fr: 'on va se poser' },
      ],
      examples: [
        { fr: "Je n'ai pas vu Laura depuis un an.", en: "I haven't seen Laura for a year." },
        { fr: 'Je vais chez Laura.', en: "I'm going to Laura's." },
      ],
      pitfall: {
        title: '« Je ne vois pas Laura depuis un an »',
        body: "<em>Je ne vois pas</em> means you can't see her right now. For an unbroken stretch of not seeing her: <em>je n'ai pas vu Laura depuis un an</em>.",
      },
    },
    {
      slug: 'dec10-dormir-rester',
      title: 'Dormir or rester?',
      subtitle: "j'ai dormi dans un Airbnb · je suis resté",
      category: 'A2.1',
      paragraphs: [
        "Where English says <em>I stayed in a hotel</em>, French usually says <strong>j'ai dormi</strong> (I slept): <em>j'ai dormi dans un Airbnb</em>, <em>j'ai dormi à l'hôtel</em>.",
        "<strong>Je suis resté</strong> is for staying on when you were supposed to leave: <em>à la fin du concert, je suis resté pour rencontrer l'artiste</em>.",
        "Compare <em>aller</em> (je suis allé) and <em>rester</em> (je suis resté): both take être.",
      ],
      table_rows: [
        { en: 'I slept in an Airbnb', fr: "j'ai dormi dans un Airbnb" },
        { en: 'I stayed after the concert', fr: 'je suis resté après le concert' },
      ],
      examples: [
        { fr: "J'ai dormi dans un Airbnb.", en: 'I stayed in an Airbnb.' },
        { fr: 'Je suis resté pour rencontrer l\'artiste.', en: 'I stayed on to meet the artist.' },
      ],
      pitfall: {
        title: '« Je suis resté dans un Airbnb »',
        body: "Understood, but a French speaker would say <em>j'ai dormi</em>. Keep <em>rester</em> for staying on.",
      },
    },
  ],

  // ------------------------------------------------------ grammar notes --
  grammar_notes: [
    {
      title: '10 December, tidied up',
      body: `<p>The lesson of 10 December, spelt and translated. Tap any French to hear it.</p>
      <table class="gr-table">
        <tr><th class="fr">French</th><th>English</th></tr>
        <tr><td class="fr"><em>un entretien · une réunion</em></td><td>an interview · a meeting</td></tr>
        <tr><td class="fr"><em>j'ai eu · j'ai vu · j'ai lu</em></td><td>I had · I saw · I read</td></tr>
        <tr><td class="fr"><em>fatigué · fatigant</em></td><td>tired · tiring</td></tr>
        <tr><td class="fr"><em>une proposition · un conseiller en recrutement</em></td><td>an offer · a recruitment consultant</td></tr>
        <tr><td class="fr"><em>je vais aller · je vais faire · on va manger</em></td><td>I'm going to go · to do · we're going to eat</td></tr>
        <tr><td class="fr"><em>chez Laura</em></td><td>at / to Laura's</td></tr>
        <tr><td class="fr"><em>depuis un an</em></td><td>for a year</td></tr>
        <tr><td class="fr"><em>on va se poser dans le jacuzzi</em></td><td>we're going to chill in the jacuzzi</td></tr>
        <tr><td class="fr"><em>j'ai dormi dans un Airbnb</em></td><td>I slept in an Airbnb</td></tr>
        <tr><td class="fr"><em>une combinaison étanche</em></td><td>a dry suit</td></tr>
        <tr><td class="fr"><em>un tome · le deuxième tome</em></td><td>a volume · the second volume</td></tr>
        <tr><td class="fr"><em>ça se passe dans une école</em></td><td>it's set in a school</td></tr>
        <tr><td class="fr"><em>je lis · il lit · j'ai lu</em></td><td>I read · he reads · I read (past)</td></tr>
      </table>
      <p>Mathilde is sending a verb sheet (irregular verbs in the present, past and future) to print and keep in sight, not to learn. Homework: the vocab exercises from last week, and a short piece on your reading habits (mon livre préféré, le dernier livre que j'ai lu). Next lesson: Tuesday 15 December, midday.</p>`,
    },
    {
      title: 'Corrections from 10 December',
      body: `<p>Slips and look-alikes from the lesson.</p>
      <table class="gr-table">
        <tr><th>Not</th><th class="fr">But</th><th>Why</th></tr>
        <tr><td>J'ai une entretien</td><td class="fr"><em>J'ai un entretien</em></td><td>entretien is masculine</td></tr>
        <tr><td>J'ai allé à une rave</td><td class="fr"><em>Je suis allé à une rave</em></td><td>aller takes être</td></tr>
        <tr><td>Je ne vois pas Laura depuis un an</td><td class="fr"><em>Je n'ai pas vu Laura depuis un an</em></td><td>passé composé for an unbroken stretch</td></tr>
        <tr><td>Je vais la maison de l'ami</td><td class="fr"><em>Je vais chez Laura</em></td><td>chez = at someone's place</td></tr>
        <tr><td>Je vais fer</td><td class="fr"><em>Je vais faire</em></td><td>infinitive of faire</td></tr>
        <tr><td>Je suis resté dans un Airbnb</td><td class="fr"><em>J'ai dormi dans un Airbnb</em></td><td>rester = staying on past when you should leave</td></tr>
        <tr><td>Je suis fatigant</td><td class="fr"><em>Je suis fatigué</em></td><td>-é for how you feel</td></tr>
        <tr><td>Un lit = to read</td><td class="fr"><em>Il lit</em> (reads) · <em>un lit</em> (bed)</td><td>same sound, different words</td></tr>
        <tr><td>Je vais allé</td><td class="fr"><em>Je vais aller</em></td><td>infinitive after je vais</td></tr>
      </table>`,
    },
  ],

  // ----------------------------------------------------------- workbook --
  workbook_chapters: [
    {
      slug: 'dec10-ch30',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 30,
      title: 'Interviews, the weekend, and books',
      subtitle: 'fatigué / fatigant, je vais + infinitive, depuis, chez, lire',
      level: 'A2.1',
      rule: {
        heading: 'Je vais + infinitive; depuis and chez; -é against -ant',
        paras: [
          '<em>Je vais faire, on va manger, je vais aller</em>: aller + infinitive. In the past: <em>je suis allé, j\'ai dormi, j\'ai fait</em>.',
          '<em>Fatigué</em> = how you feel; <em>fatigant</em> = what causes it. Same for stressé / stressant.',
          '<em>Je n\'ai pas vu Laura depuis un an. Je vais chez Laura.</em> <em>Lire</em>: <em>je lis, il lit, j\'ai lu</em>.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'past-or-future',
          title: 'Past or future?',
          instructions: 'Pick the right French.',
          questions: [
            choice('Tomorrow: I\'m going to go to a rave.', ['Je vais aller à une rave.', 'Je suis allé à une rave.']),
            choice('Yesterday: I went to a rave.', ['Je suis allé à une rave.', 'Je vais aller à une rave.']),
            choice('We\'re going to eat at a restaurant.', ['On va manger au restaurant.', 'On a mangé au restaurant.']),
            choice('I slept in an Airbnb.', ["J'ai dormi dans un Airbnb.", 'Je vais dormir dans un Airbnb.']),
          ],
        },
        {
          slug: 'tired-tiring',
          title: 'Fatigué or fatigant?',
          instructions: 'Pick the right word.',
          questions: [
            choice('Je suis ___ .', ['fatigué', 'fatigant']),
            choice("Un entretien, c'est très ___ .", ['fatigant', 'fatigué']),
            choice("C'est un peu ___ . (stressful)", ['stressant', 'stressé']),
            choice('Je suis ___ parce que le film est nul. (frustrated)', ['frustré', 'frustrant']),
          ],
        },
        {
          slug: 'depuis-chez',
          title: 'Depuis and chez',
          instructions: 'Say it in French.',
          questions: [
            typed("I haven't seen Laura for a year.", "Je n'ai pas vu Laura depuis un an."),
            typed("I'm going to Laura's.", 'Je vais chez Laura.'),
            typed('I have an interview tomorrow.', "J'ai un entretien demain."),
            typed('I slept in an Airbnb.', "J'ai dormi dans un Airbnb."),
            typed('We are going to chill in the jacuzzi.', 'On va se poser dans le jacuzzi.'),
          ],
        },
        {
          slug: 'books',
          title: 'Books and reading',
          instructions: 'Pick the right French.',
          questions: [
            choice("I'm reading a book.", ['Je lis un livre.', 'Je lit un livre.']),
            choice('I read a book.', ["J'ai lu un livre.", "J'ai lit un livre."]),
            choice('There are six volumes.', ['Il y a six tomes.', 'Il est six tomes.']),
            choice("It's set in a school.", ['Ça se passe dans une école.', 'Ça passe dans une école.']),
            choice('The second volume.', ['le deuxième tome', 'le deux tome']),
          ],
        },
      ],
    },
  ],
};
