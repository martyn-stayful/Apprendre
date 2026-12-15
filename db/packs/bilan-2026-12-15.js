// "Mon année 2026": the A1–A2 review sheet from Mathilde's lesson of 15 December 2026.
//
// The sheet has three parts, all about telling the story of your year in the
// passé composé: the sentence starters (A1 and A2 levels), the questions that
// add detail (how often, with whom, the most difficult…), and a grid of 32
// activity cards to talk about. This pack builds the cards into practice
// (participles, être or avoir, negatives, "Qu'est-ce que tu as fait…?").
//
// Slugs and the pack key are permanent — progress is stored against them.

import { mc, typed, choice, drills, lines } from './helpers.js';

export default {
  key: 'bilan-2026-12-15',
  title: 'Review A1–A2: Mon année 2026',
  date: '2026-12-15',
  summary:
    'Telling the story of your year in the passé composé: je suis allé(e) à…, j’ai appris…, je n’ai pas pu…, ' +
    'how often and with whom, the most difficult / stressful activity, and the 32 activity cards.',

  // ----------------------------------------------------------- Daily 10 --
  drills: [
    ...drills('story', 'A1', [
      ['Say: This year I went to Italy.', 'Cette année, je suis allé en Italie.', 'Aller takes être: je suis allé (allée for a woman). Countries: en + feminine country.'],
      ['Say: I learned to swim.', "J'ai appris à nager.", 'Apprendre à + infinitive. Participle: appris.'],
      ['Say: I met a lot of people.', "J'ai rencontré beaucoup de gens.", 'Rencontrer: j’ai rencontré.'],
      ['Say: I really liked the museum.', "J'ai beaucoup aimé le musée.", 'Beaucoup goes between the auxiliary and the participle: j’ai beaucoup aimé.'],
      ['Say: I started to learn French.', "J'ai commencé à apprendre le français.", 'Commencer à + infinitive.'],
      ['Say: I stopped smoking.', "J'ai arrêté de fumer.", 'Arrêter de + infinitive.'],
      ['Say: Unfortunately, I did not go to Spain.', "Malheureusement, je ne suis pas allé en Espagne.", 'Negative: ne + auxiliary + pas + participle.'],
      ['Say: I was not able to come.', "Je n'ai pas pu venir.", 'Pouvoir: j’ai pu → je n’ai pas pu.'],
      ['Say: I did not like it at all.', "Je n'ai pas du tout aimé.", 'Pas du tout = not at all, after the auxiliary.'],
      ['Say: I did not do any sport.', "Je n'ai pas fait de sport.", 'After a negative, du/de la/des becomes de: pas de sport.'],
      ['Say: I went to the cinema with my friends.', "Je suis allé au cinéma avec mes amis.", 'À + le = au.'],
      ['Say: I celebrated my birthday with my family.', "J'ai fêté mon anniversaire avec ma famille.", 'Fêter = to celebrate.'],
    ]),

    ...drills('ask', 'A1', [
      ['Ask: What did you do every day?', "Qu'est-ce que tu as fait tous les jours ?", "Qu'est-ce que tu as fait… = what did you do…"],
      ['Ask: What did you do several times in summer?', "Qu'est-ce que tu as fait plusieurs fois en été ?", 'En été, en hiver: en + season (but au printemps).'],
      ['Ask: What did you do only once?', "Qu'est-ce que tu as fait une seule fois ?", 'Une seule fois = only once.'],
      ['Ask: What did you do for the first time?', "Qu'est-ce que tu as fait pour la première fois ?", 'Pour la première fois = for the first time.'],
      ['Ask: What did you do just for pleasure?', "Qu'est-ce que tu as fait pour le plaisir ?", 'Pour le plaisir = for fun.'],
      ['Ask: What did you do on a trip?', "Qu'est-ce que tu as fait pendant un voyage ?", 'Pendant = during.'],
      ['Ask: What did you do with your friends?', "Qu'est-ce que tu as fait avec tes amis ?", 'Avec tes amis: tes = your (plural).'],
      ['Ask: What was the most difficult activity?', "Quelle a été l'activité la plus difficile ?", 'Activité is feminine: quelle … la plus.'],
      ['Ask: What was the most fun activity?', "Quelle a été l'activité la plus amusante ?", 'La plus amusante = the most fun.'],
    ]),

    ...drills('story', 'A2', [
      ['Say: I had the chance to travel abroad.', "J'ai eu l'occasion de voyager à l'étranger.", 'Avoir l’occasion de + infinitive = to get the chance to.'],
      ['Say: I had to move house.', "J'ai dû déménager.", 'Devoir in the passé composé: j’ai dû.'],
      ['Say: I changed jobs.', "J'ai changé de travail.", 'Changer de + noun (no article): changer de travail, d’appartement, de voiture.'],
      ['Say: I only did it for pleasure.', "Je l'ai fait uniquement pour le plaisir.", 'Uniquement = only, solely.'],
      ['Say: I did it out of obligation.', "Je l'ai fait par obligation.", 'Par obligation = because I had to.'],
      ['Say: The most stressful activity was driving the motorbike.', "L'activité la plus stressante, c'était conduire une moto.", 'Conduire: participle conduit.'],
      ['Say: The news that struck me most was the election.', "L'actualité qui m'a vraiment marqué, c'est l'élection.", 'Marquer = to leave a mark. Qui m’a marqué.'],
      ['Say: I did not take the plane this year.', "Je n'ai pas pris l'avion cette année.", 'Prendre → pris. Prendre l’avion = to fly.'],
      ['Say: My favourite film at the cinema was…', "Mon film préféré au cinéma, c'était…", 'Mes coups de cœur = my favourites.'],
      ['Say: I drove a bus.', "J'ai conduit un bus.", 'Conduire → conduit.'],
    ]),
  ],

  // --------------------------------------------------------- role-plays --
  roleplays: [
    {
      title: 'Mon année 2026 (A1)',
      ctx: 'Mathilde asks about your year. Use the passé composé.',
      lines: lines([
        ['them', "Alors, qu'est-ce que tu as fait cette année ?", 'So, what did you do this year?'],
        ['you', "Je suis allé en Italie et j'ai appris à nager.", 'I went to Italy and I learned to swim.'],
        ['them', "Qu'est-ce que tu as fait pour la première fois ?", 'What did you do for the first time?'],
        ['you', "J'ai mangé des sushis. J'ai beaucoup aimé !", 'I ate sushi. I really liked it!'],
        ['them', "Et malheureusement ?", 'And unfortunately?'],
        ['you', "Je n'ai pas pu aller en Espagne.", "I couldn't go to Spain."],
        ['them', "Quelle a été l'activité la plus difficile ?", 'What was the most difficult activity?'],
        ['you', "Passer le permis de conduire. C'était stressant.", 'Taking the driving test. It was stressful.'],
      ]),
      notes: '<strong>Je suis allé</strong> (être) but <strong>j’ai appris, j’ai mangé</strong> (avoir). Negative: <strong>je n’ai pas pu</strong> (ne + avoir + pas + participle).',
    },
    {
      title: 'Mon année 2026 (A2)',
      ctx: 'A longer version with how often, with whom and why.',
      lines: lines([
        ['them', "Qu'est-ce que tu as eu l'occasion de faire cette année ?", 'What did you get the chance to do this year?'],
        ['you', "J'ai eu l'occasion de voyager à l'étranger et j'ai changé de travail.", 'I got to travel abroad and I changed jobs.'],
        ['them', "Qu'est-ce que tu as fait le plus souvent ?", 'What did you do most often?'],
        ['you', "J'ai beaucoup travaillé, mais j'ai fait du vélo plusieurs fois en été.", 'I worked a lot, but I went cycling several times in summer.'],
        ['them', "Tu as fait ça pour le plaisir ou par obligation ?", 'Did you do that for pleasure or out of obligation?'],
        ['you', "Pour le plaisir, avec mes amis. Par obligation, j'ai dû déménager.", 'For pleasure, with my friends. Out of obligation, I had to move.'],
        ['them', "Et l'actualité qui t'a marqué ?", 'And the news that struck you?'],
        ['you', "Je n'ai pas du tout aimé les nouvelles du mois de mars.", "I didn't like the news from March at all."],
      ]),
      notes: '<strong>Pour le plaisir / par obligation / uniquement pour le plaisir</strong>. <strong>J’ai dû</strong> = I had to. <strong>Changer de</strong> + noun.',
    },
  ],

  // -------------------------------------------------------------- decks --
  decks: [
    {
      slug: 'an26_starters',
      name: 'Mon année 2026: sentence starters',
      category: 'Vocabulary',
      level: 'A1',
      cards: [
        { fr: "je suis allé(e) à / au / en…", en: 'I went to…', ex: 'Je suis allé en Italie.' },
        { fr: "j'ai appris (à)…", en: 'I learned (to)…', ex: "J'ai appris à nager." },
        { fr: "j'ai rencontré…", en: 'I met…', ex: "J'ai rencontré des gens sympas." },
        { fr: "j'ai beaucoup aimé…", en: 'I really liked…', ex: "J'ai beaucoup aimé le château." },
        { fr: "j'ai commencé à…", en: 'I started to…', ex: "J'ai commencé à apprendre le français." },
        { fr: "j'ai arrêté de…", en: 'I stopped…', ex: "J'ai arrêté de fumer." },
        { fr: "j'ai eu l'occasion de…", en: 'I had the chance to…', ex: "J'ai eu l'occasion de voyager." },
        { fr: "j'ai dû…", en: 'I had to…', ex: "J'ai dû déménager." },
        { fr: "j'ai changé de…", en: 'I changed (my)…', ex: "J'ai changé de travail." },
        { fr: 'malheureusement,', en: 'unfortunately,', ex: "Malheureusement, je n'ai pas pu venir." },
        { fr: "je ne suis pas allé(e) à / au / en…", en: 'I did not go to…', ex: 'Je ne suis pas allé en Espagne.' },
        { fr: "je n'ai pas pu…", en: 'I could not…', ex: "Je n'ai pas pu venir." },
        { fr: "je n'ai pas du tout aimé…", en: 'I did not like… at all', ex: "Je n'ai pas du tout aimé ce film." },
        { fr: "je n'ai pas fait…", en: 'I did not do…', ex: "Je n'ai pas fait de sport." },
        { fr: "l'actualité qui m'a marqué(e)", en: 'the news that struck me', ex: "L'actualité qui m'a marqué, c'est l'élection." },
        { fr: "l'actualité qui a marqué le monde", en: 'the news that marked the world', ex: "C'est l'actualité qui a marqué le monde." },
      ],
    },
    {
      slug: 'an26_how_often',
      name: 'How often, with whom, how it was',
      category: 'Vocabulary',
      level: 'A1',
      cards: [
        { fr: 'tous les jours', en: 'every day', ex: "J'ai étudié tous les jours." },
        { fr: 'plusieurs fois en été', en: 'several times in summer', ex: "J'ai nagé plusieurs fois en été." },
        { fr: 'quelques fois en hiver', en: 'a few times in winter', ex: "J'ai fait du ski quelques fois en hiver." },
        { fr: 'une seule fois', en: 'only once', ex: "J'ai conduit un bus une seule fois." },
        { fr: 'le plus souvent', en: 'most often', ex: "C'est ce que j'ai fait le plus souvent." },
        { fr: 'pour la première fois', en: 'for the first time', ex: "J'ai mangé des sushis pour la première fois." },
        { fr: 'pour le plaisir', en: 'for pleasure, for fun', ex: "J'ai chanté pour le plaisir." },
        { fr: 'uniquement pour le plaisir', en: 'purely for pleasure', ex: "Je l'ai fait uniquement pour le plaisir." },
        { fr: 'par obligation', en: 'out of obligation', ex: "J'ai travaillé par obligation." },
        { fr: 'dans un lieu public', en: 'in a public place', ex: "J'ai chanté dans un lieu public." },
        { fr: 'pendant un voyage', en: 'during a trip', ex: "J'ai acheté des souvenirs pendant un voyage." },
        { fr: 'avec ta famille · avec tes amis', en: 'with your family · with your friends', ex: "J'ai fêté Noël avec ma famille." },
        { fr: "l'activité la plus amusante", en: 'the most fun activity', ex: "La salsa, c'était l'activité la plus amusante." },
        { fr: "l'activité la plus facile", en: 'the easiest activity', ex: "Cuisiner, c'était l'activité la plus facile." },
        { fr: "l'activité la plus difficile", en: 'the hardest activity', ex: "Passer le permis, c'était l'activité la plus difficile." },
        { fr: "l'activité la plus stressante", en: 'the most stressful activity', ex: "Passer un examen, c'était la plus stressante." },
        { fr: "l'activité la plus intéressante", en: 'the most interesting activity', ex: "Visiter un château, c'était la plus intéressante." },
        { fr: 'mes coups de cœur', en: 'my favourites (things I loved)', ex: 'Mon coup de cœur : un livre.' },
      ],
    },
    {
      slug: 'an26_cards',
      name: 'Mon année 2026: the activity cards',
      category: 'Vocabulary',
      level: 'A1',
      cards: [
        { fr: 'étudier pour un examen', en: 'to study for an exam', ex: "J'ai étudié pour un examen." },
        { fr: 'travailler beaucoup', en: 'to work a lot', ex: "J'ai beaucoup travaillé." },
        { fr: "voyager à l'étranger", en: 'to travel abroad', ex: "J'ai voyagé à l'étranger." },
        { fr: 'aider un ami · une amie', en: 'to help a friend', ex: "J'ai aidé un ami." },
        { fr: 'passer le permis de conduire', en: 'to take the driving test', ex: "J'ai passé le permis de conduire." },
        { fr: 'changer de travail / de coiffure / d’appartement / de voiture', en: 'to change job / hairstyle / flat / car', ex: "J'ai changé d'appartement." },
        { fr: 'cuisiner', en: 'to cook', ex: "J'ai cuisiné pour mes amis." },
        { fr: 'préparer un plat régional / italien / végétarien', en: 'to prepare a regional / Italian / vegetarian dish', ex: "J'ai préparé un plat italien." },
        { fr: 'danser la salsa', en: 'to dance salsa', ex: "J'ai dansé la salsa." },
        { fr: 'chanter (en public)', en: 'to sing (in public)', ex: "J'ai chanté en public." },
        { fr: "nager dans l'océan", en: 'to swim in the ocean', ex: "J'ai nagé dans l'océan." },
        { fr: 'promener mon chien', en: 'to walk my dog', ex: "J'ai promené mon chien." },
        { fr: 'visiter un château', en: 'to visit a castle', ex: "J'ai visité un château." },
        { fr: 'voyager en avion', en: 'to travel by plane', ex: "J'ai voyagé en avion." },
        { fr: 'manger des sushis / une pizza / des bonbons', en: 'to eat sushi / a pizza / sweets', ex: "J'ai mangé une pizza." },
        { fr: 'jouer à un jeu vidéo / aux cartes', en: 'to play a video game / cards', ex: "J'ai joué aux cartes." },
        { fr: 'ranger ma chambre', en: 'to tidy my room', ex: "J'ai rangé ma chambre." },
        { fr: 'passer un examen', en: 'to take an exam', ex: "J'ai passé un examen." },
        { fr: 'manger dans un restaurant', en: 'to eat in a restaurant', ex: "J'ai mangé dans un restaurant." },
        { fr: 'acheter des souvenirs / une voiture / une maison', en: 'to buy souvenirs / a car / a house', ex: "J'ai acheté des souvenirs." },
        { fr: 'regarder des films / des matchs', en: 'to watch films / matches', ex: "J'ai regardé des matchs." },
        { fr: 'faire du shopping', en: 'to go shopping', ex: "J'ai fait du shopping." },
        { fr: 'apprendre une langue', en: 'to learn a language', ex: "J'ai appris une langue." },
        { fr: 'fumer', en: 'to smoke', ex: "J'ai arrêté de fumer." },
        { fr: 'participer à une fête de mariage / à une compétition sportive', en: 'to take part in a wedding party / a sports competition', ex: "J'ai participé à une fête de mariage." },
        { fr: 'assister à un concert / à un festival / à un match', en: 'to attend a concert / festival / match', ex: "J'ai assisté à un concert." },
        { fr: 'fêter mon anniversaire', en: 'to celebrate my birthday', ex: "J'ai fêté mon anniversaire." },
        { fr: 'adopter un animal', en: 'to adopt a pet', ex: "J'ai adopté un chat." },
        { fr: 'déménager', en: 'to move house', ex: "J'ai déménagé en mars." },
        { fr: 'faire du vélo / du ski / du sport', en: 'to cycle / ski / do sport', ex: "J'ai fait du vélo." },
        { fr: 'conduire une voiture / une moto / un bus', en: 'to drive a car / a motorbike / a bus', ex: "J'ai conduit une moto." },
        { fr: "prendre l'avion", en: 'to take the plane, to fly', ex: "J'ai pris l'avion." },
      ],
    },
    {
      slug: 'an26_participles',
      name: 'Participles for the year',
      category: 'Verbs',
      level: 'A1',
      cards: [
        { fr: 'faire → fait', en: 'did, made (the sheet notes it)', ex: "J'ai fait du vélo." },
        { fr: 'prendre → pris', en: 'took (the sheet notes it)', ex: "J'ai pris l'avion." },
        { fr: 'conduire → conduit', en: 'drove (the sheet notes it)', ex: "J'ai conduit une moto." },
        { fr: 'apprendre → appris', en: 'learned', ex: "J'ai appris à nager." },
        { fr: 'avoir → eu', en: 'had', ex: "J'ai eu l'occasion de voyager." },
        { fr: 'devoir → dû', en: 'had to', ex: "J'ai dû déménager." },
        { fr: 'pouvoir → pu', en: 'was able to', ex: "Je n'ai pas pu venir." },
        { fr: 'aller → allé (être)', en: 'went', ex: 'Je suis allé en Italie.' },
        { fr: 'rencontrer → rencontré', en: 'met', ex: "J'ai rencontré un ami." },
        { fr: 'aimer → aimé', en: 'liked, loved', ex: "J'ai beaucoup aimé." },
        { fr: 'commencer → commencé', en: 'started', ex: "J'ai commencé à courir." },
        { fr: 'arrêter → arrêté', en: 'stopped', ex: "J'ai arrêté de fumer." },
      ],
    },
  ],

  // ------------------------------------------------------------ quizzes --
  quizzes: [
    {
      slug: 'an26_auxiliary_quiz',
      title: 'Être or avoir?',
      level: 'A1',
      questions: [
        mc('Cette année, je ___ allé en Italie.', 'Choose the auxiliary.', ['suis', 'ai'], 'Aller takes être.'),
        mc("J'___ appris à nager.", 'Choose the auxiliary.', ['ai', 'suis'], 'Apprendre takes avoir.'),
        mc("Nous ___ fêté mon anniversaire.", 'Choose the auxiliary.', ['avons', 'sommes'], 'Fêter takes avoir.'),
        mc('Elle ___ allée au concert.', 'Choose the auxiliary.', ['est', 'a'], 'Aller takes être; with elle the participle takes an e: allée.'),
        mc("Ils ___ déménagé en mars.", 'Choose the auxiliary.', ['ont', 'sont'], 'Déménager takes avoir.'),
        mc('Je ___ rencontré des gens sympas.', 'Choose the auxiliary.', ['ai', 'suis'], 'Rencontrer takes avoir.'),
      ],
    },
    {
      slug: 'an26_participle_quiz',
      title: 'Which participle?',
      level: 'A1',
      questions: [
        mc("J'ai ___ l'avion (prendre).", 'Pick the participle.', ['pris', 'prendu', 'prit'], 'Prendre → pris.'),
        mc("J'ai ___ une moto (conduire).", 'Pick the participle.', ['conduit', 'conduite', 'conduré'], 'Conduire → conduit.'),
        mc("J'ai ___ du vélo (faire).", 'Pick the participle.', ['fait', 'fé', 'faisé'], 'Faire → fait.'),
        mc("J'ai ___ à nager (apprendre).", 'Pick the participle.', ['appris', 'apprendu', 'apprit'], 'Apprendre → appris, like prendre.'),
        mc("J'ai ___ déménager (devoir).", 'Pick the participle.', ['dû', 'du', 'devé'], 'Devoir → dû.'),
        mc("J'ai ___ l'occasion de voyager (avoir).", 'Pick the participle.', ['eu', 'avu', 'ayé'], 'Avoir → eu.'),
        mc("Je n'ai pas ___ venir (pouvoir).", 'Pick the participle.', ['pu', 'pouvu', 'pû'], 'Pouvoir → pu.'),
      ],
    },
    {
      slug: 'an26_negative_quiz',
      title: 'Negative in the passé composé',
      level: 'A1',
      questions: [
        mc("Je ___ pas pu venir.", 'Complete.', ["n'ai", 'ne ai', 'ai ne'], 'ne becomes n’ before a vowel: je n’ai pas.'),
        mc('Je ne suis ___ allé en Espagne.', 'Complete.', ['pas', 'jamais pas', 'plus pas'], 'ne + suis + pas + allé.'),
        mc("Je n'ai pas fait ___ sport.", 'Complete.', ['de', 'du', 'le'], 'After a negative, du becomes de.'),
        mc("Je n'ai pas ___ aimé.", 'Complete: not at all.', ['du tout', 'beaucoup', 'de tout'], 'Pas du tout = not at all.'),
        mc("Où va « pas » ? Je n'ai ___ mangé.", 'Choose.', ['pas', 'mangé pas', 'ai pas'], 'Pas goes straight after the auxiliary.'),
      ],
    },
    {
      slug: 'an26_question_quiz',
      title: 'Which question?',
      level: 'A1',
      questions: [
        mc("« ___ tu as fait pour la première fois ? »", 'Complete.', ["Qu'est-ce que", 'Quel', 'Où'], "Qu'est-ce que = what (object of the verb)."),
        mc('« Quelle a été l’activité ___ difficile ? »', 'Complete.', ['la plus', 'le plus', 'plus'], 'Activité is feminine: la plus.'),
        mc("« Qu'est-ce que tu as fait ___ un voyage ? »", 'Complete.', ['pendant', 'pour', 'avec'], 'Pendant = during.'),
        mc("« Qu'est-ce que tu as fait ___ ta famille ? »", 'Complete.', ['avec', 'pendant', 'en'], 'Avec = with.'),
        mc('« J’ai fait du ski ___ hiver. »', 'Complete.', ['en', 'au', 'à'], 'En été, en hiver, en automne; au printemps.'),
      ],
    },
  ],

  // ----------------------------------------------------------- concepts --
  concepts: [
    {
      slug: 'an26-year-in-past',
      title: 'Telling your year: the passé composé',
      subtitle: 'j’ai appris · je suis allé · je n’ai pas pu',
      category: 'A1',
      paragraphs: [
        'Everything on the sheet “Mon année 2026” is the <strong>passé composé</strong>: an auxiliary (<em>avoir</em> or <em>être</em>) plus a past participle.',
        'Almost every verb takes <strong>avoir</strong>: <em>j’ai appris, j’ai rencontré, j’ai commencé</em>. <strong>Aller</strong> takes <strong>être</strong>: <em>je suis allé</em>, and the participle agrees: <em>allée, allés, allées</em>.',
        'Regular -er verbs end in <strong>-é</strong>. Learn the irregular ones: <em>fait, pris, appris, conduit, eu, dû, pu</em>.',
        'Short adverbs go between the auxiliary and the participle: <em>j’ai beaucoup aimé, j’ai vraiment aimé</em>.',
      ],
      table_rows: [
        { en: 'I went to Italy', fr: 'je suis allé en Italie' },
        { en: 'I learned to swim', fr: "j'ai appris à nager" },
        { en: 'I met a friend', fr: "j'ai rencontré un ami" },
        { en: 'I really liked it', fr: "j'ai beaucoup aimé" },
        { en: 'I started to run', fr: "j'ai commencé à courir" },
        { en: 'I stopped smoking', fr: "j'ai arrêté de fumer" },
      ],
      examples: [
        { fr: "Cette année, j'ai appris à nager.", en: 'This year I learned to swim.' },
        { fr: "J'ai eu l'occasion de voyager à l'étranger.", en: 'I got the chance to travel abroad.' },
      ],
      pitfall: {
        title: '« J’ai allé en Italie »',
        body: '<em>Aller</em> takes être: <em>je suis allé</em>. Only avoir verbs use <em>j’ai</em>.',
      },
    },
    {
      slug: 'an26-negative-past',
      title: 'Malheureusement, je n’ai pas…',
      subtitle: 'ne + auxiliary + pas + participle',
      category: 'A1',
      paragraphs: [
        'In the passé composé the negative wraps the <strong>auxiliary</strong>: <em>je n’ai pas pu</em>, <em>je ne suis pas allé</em>.',
        '<em>Pas du tout</em> (not at all) also sits after the auxiliary: <em>je n’ai pas du tout aimé</em>.',
        'After a negative, <em>du / de la / des</em> become <strong>de</strong>: <em>j’ai fait du sport</em> → <em>je n’ai pas fait de sport</em>.',
      ],
      table_rows: [
        { en: 'I did not go to Spain', fr: 'je ne suis pas allé en Espagne' },
        { en: 'I could not', fr: "je n'ai pas pu" },
        { en: 'I did not like it at all', fr: "je n'ai pas du tout aimé" },
        { en: 'I did not do any sport', fr: "je n'ai pas fait de sport" },
      ],
      examples: [
        { fr: "Malheureusement, je n'ai pas pu venir.", en: "Unfortunately, I couldn't come." },
        { fr: "Je n'ai pas fait de sport cette année.", en: "I didn't do any sport this year." },
      ],
      pitfall: {
        title: '« Je n’ai pas fait du sport »',
        body: 'After a negative, use <em>de</em>: <em>je n’ai pas fait de sport</em>.',
      },
    },
    {
      slug: 'an26-details',
      title: 'Adding detail: how often, with whom, why',
      subtitle: 'tous les jours · plusieurs fois · avec mes amis · par obligation',
      category: 'A2',
      paragraphs: [
        '<strong>How often</strong>: <em>tous les jours, plusieurs fois en été, quelques fois en hiver, une seule fois, le plus souvent, pour la première fois</em>.',
        '<strong>With whom / where / why</strong>: <em>avec ma famille, dans un lieu public, pendant un voyage, pour le plaisir, uniquement pour le plaisir, par obligation</em>.',
        '<strong>Superlatives</strong>: <em>l’activité la plus amusante / facile / difficile / stressante / intéressante</em>. Activité is feminine, so <em>la plus</em>.',
        'The question: <em>Qu’est-ce que tu as fait…?</em> and <em>Quelle a été l’activité…?</em>',
      ],
      table_rows: [
        { en: 'every day', fr: 'tous les jours' },
        { en: 'only once', fr: 'une seule fois' },
        { en: 'for the first time', fr: 'pour la première fois' },
        { en: 'out of obligation', fr: 'par obligation' },
        { en: 'the most difficult activity', fr: "l'activité la plus difficile" },
      ],
      examples: [
        { fr: "J'ai fait du vélo plusieurs fois en été.", en: 'I went cycling several times in summer.' },
        { fr: "L'activité la plus stressante, c'était passer le permis.", en: 'The most stressful activity was taking the driving test.' },
      ],
      pitfall: {
        title: '« L’activité le plus difficile »',
        body: '<em>Activité</em> is feminine: <em>la plus difficile</em>.',
      },
    },
  ],

  // ------------------------------------------------------ grammar notes --
  grammar_notes: [
    {
      title: 'Mon année 2026: the sheet at a glance',
      body: `<p>Mathilde's A1–A2 review sheet, as a checklist. Say each line out loud and finish it with your own year.</p>
      <table class="gr-table">
        <tr><th>Part</th><th class="fr">Start with</th></tr>
        <tr><td>En bref (A1)</td><td class="fr"><em>je suis allé(e) à/au/en… · j'ai appris (à)… · j'ai rencontré… · j'ai beaucoup aimé… · j'ai commencé à… · j'ai arrêté de…</em></td></tr>
        <tr><td>Malheureusement</td><td class="fr"><em>je ne suis pas allé(e)… · je n'ai pas pu… · je n'ai pas du tout aimé… · je n'ai pas fait…</em></td></tr>
        <tr><td>En bref (A2) adds</td><td class="fr"><em>j'ai eu l'occasion de… · j'ai dû… · j'ai changé de…</em></td></tr>
        <tr><td>En détails</td><td class="fr"><em>Qu'est-ce que tu as fait… tous les jours ? plusieurs fois en été ? une seule fois ? pour la première fois ?</em></td></tr>
        <tr><td>Qu'est-ce que tu as fait…</td><td class="fr"><em>pour le plaisir ? dans un lieu public ? pendant un voyage ? avec ta famille ? avec tes amis ?</em></td></tr>
        <tr><td>Quelle a été l'activité…</td><td class="fr"><em>la plus amusante / facile / difficile / stressante / intéressante ?</em></td></tr>
        <tr><td>Mes coups de cœur</td><td class="fr"><em>un livre · un film vu au cinéma · un musée ou une exposition · une chanson · un concert · un jeu</em></td></tr>
      </table>
      <p>The A1 and A2 sheets share most lines. A2 adds <em>uniquement pour le plaisir</em>, <em>par obligation</em>, <em>le plus souvent</em>, <em>l'actualité qui m'a marqué(e)</em> and <em>l'actualité qui a marqué le monde</em>.</p>`,
    },
  ],

  // ----------------------------------------------------------- workbook --
  workbook_chapters: [
    {
      slug: 'an26-ch33',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 33,
      title: 'Mon année 2026',
      subtitle: 'the A1–A2 review: telling your year in the passé composé',
      level: 'A1',
      rule: {
        heading: 'Your year in the passé composé',
        paras: [
          'Auxiliary + participle: <em>j’ai appris, j’ai rencontré, je suis allé</em>. Aller takes être.',
          'Irregular participles: <em>fait, pris, appris, conduit, eu, dû, pu</em>.',
          'Negative: <em>je n’ai pas pu</em>; after a negative, du becomes de: <em>je n’ai pas fait de sport</em>.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'participles',
          title: 'Write the passé composé',
          instructions: 'Write je + the verb in the passé composé.',
          questions: [
            typed('étudier pour un examen', "j'ai étudié pour un examen"),
            typed('faire du vélo', "j'ai fait du vélo"),
            typed("prendre l'avion", "j'ai pris l'avion"),
            typed('conduire une moto', "j'ai conduit une moto"),
            typed('apprendre une langue', "j'ai appris une langue"),
            typed('déménager', "j'ai déménagé", { acceptable: ["j'ai demenage"] }),
            typed('aller en Italie', 'je suis allé en Italie', { acceptable: ['je suis allée en Italie'] }),
            typed('adopter un animal', "j'ai adopté un animal"),
          ],
        },
        {
          slug: 'negative',
          title: 'Make it negative',
          instructions: 'Write the negative sentence.',
          questions: [
            typed("J'ai pu venir.", "je n'ai pas pu venir", { acceptable: ["Je n'ai pas pu venir"] }),
            typed('Je suis allé en Espagne.', "je ne suis pas allé en Espagne", { acceptable: ['je ne suis pas allée en Espagne'] }),
            typed("J'ai fait du sport.", "je n'ai pas fait de sport"),
            typed("J'ai aimé ce film.", "je n'ai pas du tout aimé ce film", { acceptable: ["je n'ai pas aimé ce film"] }),
          ],
        },
        {
          slug: 'auxiliary',
          title: 'Être or avoir?',
          instructions: 'Choose the auxiliary.',
          questions: [
            choice('Cette année, je ___ allé en Italie.', ['suis', 'ai']),
            choice("J'___ appris à nager.", ['ai', 'suis']),
            choice("Nous ___ fêté mon anniversaire.", ['avons', 'sommes']),
            choice('Elle ___ allée au concert.', ['est', 'a']),
          ],
        },
        {
          slug: 'details',
          title: 'Add the detail',
          instructions: 'Write the French.',
          questions: [
            typed('every day', 'tous les jours'),
            typed('only once', 'une seule fois'),
            typed('for the first time', 'pour la première fois', { acceptable: ['pour la premiere fois'] }),
            typed('out of obligation', 'par obligation'),
            typed('for pleasure', 'pour le plaisir'),
            typed('the most stressful activity', "l'activité la plus stressante", { acceptable: ["l'activite la plus stressante", 'la plus stressante'] }),
          ],
        },
      ],
    },
  ],
};
