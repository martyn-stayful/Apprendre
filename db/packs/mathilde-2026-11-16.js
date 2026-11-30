// Lesson with Mathilde, 16 November 2026.
//
// Jour or journée? A short "block" word and a longer "duration" word for the
// same stretch of time (matin / matinée, an / année, soir / soirée). Then the
// frequency adverbs (jamais, rarement, parfois, souvent, toujours) and the rule
// that they go straight after the verb, practised on daily life: housework,
// cooking, restaurants, dancing, messages home. Along the way: hungover and
// drunk, les gens, former, marcher (to work) against aller à pied, promenade
// and randonnée, faire les soldes, la Côte d'Azur, and plus tôt for "earlier".
//
// Slugs and the pack key are permanent — progress is stored against them.

import { mc, typed, choice, drills, lines, forms } from './helpers.js';

export default {
  key: 'mathilde-2026-11-16',
  title: 'Lesson of 16 November',
  date: '2026-11-16',
  summary:
    'Jour or journée (and matin / matinée, an / année, soir / soirée), how often you do things ' +
    '(jamais, rarement, parfois, souvent, toujours) and where those words go, daily-life sentences, ' +
    'les gens, la gueule de bois, former, marcher, and plus tôt.',

  // ----------------------------------------------------------- Daily 10 --
  drills: [
    ...drills('time', 'A2.1', [
      ['Say: Have a good day!', 'Bonne journée !', 'Journée: the day as time you live through.'],
      ['Say: Have a good morning!', 'Bonne matinée !', 'Said to someone you meet early in the morning.'],
      ['Say: I worked all day.', "J'ai travaillé toute la journée.", 'Toute la journée = all day long. Not « tous les jours », which is every day.'],
      ['Say: I worked every day.', "J'ai travaillé tous les jours.", 'Tous les jours = every day.'],
      ["Say: See you in three days.", 'On se voit dans trois jours.', 'Counted days: jour.'],
      ['Say: I rested for the whole day.', "Je me suis reposé pendant toute la journée.", 'Lois: reposée.'],
      ['Say: Happy New Year!', 'Bonne année !', 'The year as something you live in: année.'],
      ['Say: Have a good evening! (a party, an event)', 'Bonne soirée !', 'Soirée also means a party.'],
      ['Say: I dance at parties.', 'Je danse en soirée.', 'Une soirée = an evening out, a party.'],
    ]),

    ...drills('chat', 'A2.1', [
      ['Say: I never do the housework.', 'Je ne fais jamais le ménage.', 'Jamais goes in the pas slot: ne … jamais.'],
      ['Say: I rarely do the housework.', 'Je fais rarement le ménage.', 'Rarement goes straight after the verb.'],
      ['Say: I sometimes do the housework.', 'Je fais parfois le ménage.', 'Parfois = quelquefois = sometimes.'],
      ['Say: I often cook at home.', 'Je cuisine souvent à la maison.', 'Not: je souvent cuisine.'],
      ['Say: I always cook at home.', 'Je cuisine toujours à la maison.'],
      ['Say: I often go to restaurants after work.', 'Je vais souvent au restaurant après le travail.'],
      ['Say: I often dance at parties.', 'Je danse souvent en soirée.'],
      ['Say: I rarely go to restaurants.', 'Je vais rarement au restaurant.'],
      ["Say: I don't send many messages.", "Je n'envoie pas souvent de messages.", 'With ne … pas, the adverb comes after pas. After pas: de, not des.'],
      ['Say: I often send messages to my family.', "J'envoie souvent des messages à ma famille.", 'Envoyer un message = to text. « Texter » is English.'],
      ["Say: I never ring my family.", "Je ne téléphone jamais à ma famille.", 'Téléphoner à + person.'],
      ["Say: I do the sales (go shopping in the sales) sometimes.", 'Je fais parfois les soldes.', 'Faire les soldes: a very French thing to do.'],
      ['Say: Sometimes we go for a walk with friends.', 'Parfois, on fait une balade avec des copains.', 'Un copain = a friend, a mate.'],
      ['Say: I often spend the day in the mountains.', 'Je passe souvent la journée à la montagne.'],
    ]),

    ...drills('general', 'A2.1', [
      ['Say: I get up earlier than you.', 'Je me lève plus tôt que toi.', "French has no 'earlier': plus tôt = more early."],
      ['Say: You get up later than me.', 'Tu te lèves plus tard que moi.'],
      ['Say: I often get up early for work.', 'Je me lève souvent tôt pour le travail.'],
      ['Say: I never get up late.', 'Je ne me lève jamais tard.'],
      ['Say: I wash in the morning.', 'Je me lave le matin.'],
      ['Say: I got lost.', 'Je me suis perdu.', 'Reflexive: I lost myself. Lois: perdue.'],
      ['Say: I lost (the game).', "J'ai perdu.", 'Not reflexive: I lost it.'],
      ['Say: I won a game of bowling.', "J'ai gagné une partie de bowling.", 'Une partie = a game (a round).'],
    ]),

    ...drills('slang', 'A2.1', [
      ["Say: I've got a hangover.", "J'ai la gueule de bois.", 'Lit. the wooden face. Dubois, a common surname, is « of the wood ».'],
      ['Say: He was drunk.', 'Il était soûl.', 'Soûl sounds between “soul” and “soup”. Soûle for a woman.'],
      ['Say: There were lots of people.', 'Il y avait beaucoup de gens.', 'Les gens = people. Not « les personnes » for people in general.'],
      ['Say: There were lots of drunk people.', 'Il y avait beaucoup de gens soûls.'],
      ["Say: I've been training new staff.", "Je forme les nouveaux employés.", 'Former = to train someone. Une formation = a training course, a training centre.'],
      ['Say: Two more are coming tomorrow.', 'Deux autres arrivent demain.', 'Or: deux autres vont arriver.'],
      ["Say: It's not working. (a computer)", 'Ça ne marche pas.', 'Marcher = to work, to function. Mon ordinateur marche pas.'],
      ["Say: I walk to work.", 'Je vais au travail à pied.', 'French says go + how: à pied, en voiture, en bus.'],
    ]),
  ],

  // --------------------------------------------------------- role-plays --
  roleplays: [
    {
      title: "Qu'est-ce que tu fais souvent ?",
      ctx: 'Mathilde asks how often you do things. Answer with a frequency word right after the verb.',
      lines: lines([
        ['them', 'Tu fais le ménage souvent ?', 'Do you do the housework often?'],
        ['you', 'Non, je fais rarement le ménage, et je cuisine souvent à la maison.', "No, I rarely do the housework, and I often cook at home."],
        ['them', 'Tu cuisines quoi ?', 'What do you cook?'],
        ['you', 'Je fais souvent de la soupe, du riz et du poisson, et du chili con carne.', 'I often make soup, rice and fish, and chilli con carne.'],
        ['them', 'Et tu vas au restaurant ?', 'And do you go to restaurants?'],
        ['you', 'Oui, je vais parfois au restaurant après le travail.', 'Yes, I sometimes go to a restaurant after work.'],
        ['them', 'Tu danses en soirée ?', 'Do you dance at parties?'],
        ['you', 'Oui, je danse souvent en soirée.', 'Yes, I often dance at parties.'],
        ['them', 'Tu téléphones à ta famille ?', 'Do you ring your family?'],
        ['you', "Non, je ne téléphone jamais, mais j'envoie souvent des messages.", "No, I never ring, but I often send messages."],
      ]),
      notes: "The frequency word goes <strong>straight after the verb</strong>: <em>je cuisine souvent</em>, <em>je fais rarement le ménage</em>. With <em>ne … pas</em> it follows <em>pas</em>: <em>je n'envoie pas souvent de messages</em>. <em>Envoyer un message</em> = to text. <em>Jamais</em> already carries the negative, so no <em>pas</em>: <em>je ne téléphone jamais</em>.",
    },
    {
      title: 'Le week-end en soirée',
      ctx: "It's Monday. Tell Mathilde about the weekend and compare your mornings.",
      lines: lines([
        ['them', "Qu'est-ce que tu as fait ce week-end ?", 'What did you do this weekend?'],
        ['you', "On a joué au bowling. J'ai perdu, malheureusement !", 'We went bowling. I lost, unfortunately!'],
        ['them', 'Tu as perdu la partie ?', 'You lost the game?'],
        ['you', "Oui, mais Lois a gagné. Elle gagne toujours.", 'Yes, but Lois won. She always wins.'],
        ['them', 'Et le matin, tu te lèves à quelle heure ?', 'And in the morning, what time do you get up?'],
        ['you', 'Je me lève plus tôt que Lois, mais elle travaille plus tard que moi.', 'I get up earlier than Lois, but she works later than me.'],
        ['them', 'Tu fais souvent une balade le dimanche ?', 'Do you often go for a walk on Sundays?'],
        ['you', 'Oui, parfois on fait une balade, ou une randonnée à la montagne.', 'Yes, sometimes we go for a walk, or a hike in the mountains.'],
      ]),
      notes: "<em>Plus tôt que</em> / <em>plus tard que</em> = earlier / later than (there's no 'earlier' in French). <em>J'ai perdu</em> = I lost; <em>je me suis perdu</em> = I got lost. <em>Une balade</em> (or <em>une promenade</em>) is a walk; <em>une randonnée</em> is a hike. Lois: <em>je me suis perdue</em>.",
    },
    {
      title: 'Les gens, le travail, la formation',
      ctx: 'A busy weekend at work. Tell Mathilde about the people and the training.',
      lines: lines([
        ['them', 'Tu as beaucoup travaillé ?', 'Did you work a lot?'],
        ['you', "Oui, j'ai travaillé toute la journée, et il y avait beaucoup de gens.", 'Yes, I worked all day, and there were lots of people.'],
        ['them', 'Des gens sympas ?', 'Nice people?'],
        ['you', 'Il y avait beaucoup de gens soûls, mais ça va.', 'There were lots of drunk people, but it was OK.'],
        ['them', "Et en ce moment, qu'est-ce que tu fais ?", "And at the moment, what are you doing?"],
        ['you', 'Je forme les nouveaux employés. Deux autres arrivent demain.', "I'm training the new staff. Two more arrive tomorrow."],
        ['them', 'Tu as la gueule de bois ?', 'Have you got a hangover?'],
        ['you', 'Non, pas du tout !', 'No, not at all!'],
      ]),
      notes: "<strong>Les gens</strong> = people (not <em>les personnes</em> in general). <strong>Soûl</strong> = drunk; <strong>la gueule de bois</strong> = a hangover. <strong>Former</strong> = to train someone; <strong>une formation</strong> = a course or training centre. One present tense does <em>I train</em> and <em>I'm training</em>.",
    },
  ],

  // -------------------------------------------------------------- decks --
  decks: [
    {
      slug: 'nov16_time_pairs',
      name: 'Jour or journée?',
      category: 'Grammar',
      level: 'A2.1',
      cards: [
        { fr: 'un jour', en: 'a day (a unit you count)', ex: 'On se voit dans trois jours.' },
        { fr: 'une journée', en: 'a day (time you live through)', ex: "J'ai travaillé toute la journée." },
        { fr: 'toute la journée', en: 'all day long', ex: 'Je suis resté à la maison toute la journée.' },
        { fr: 'tous les jours', en: 'every day', ex: 'Je travaille tous les jours.' },
        { fr: 'Bonne journée !', en: 'Have a good day!', ex: 'Merci, bonne journée !' },
        { fr: 'le matin · la matinée', en: 'morning (a point) · the morning (duration)', ex: 'Bonne matinée !' },
        { fr: 'un an · une année', en: 'a year (counted) · a year (lived)', ex: "J'ai trente ans. Bonne année !" },
        { fr: 'le soir · la soirée', en: 'evening · the evening, a party', ex: 'Je danse en soirée.' },
        { fr: 'en journée', en: 'in the daytime', ex: 'En journée, le bar est calme.' },
        { fr: 'une matinée (en anglais)', en: 'a daytime show, as English "matinée"', ex: 'Une matinée au théâtre.' },
      ],
    },
    {
      slug: 'nov16_how_often',
      name: 'How often',
      category: 'Adverbs',
      level: 'A2.1',
      cards: [
        { fr: 'toujours', en: 'always', ex: 'Je cuisine toujours à la maison.' },
        { fr: 'souvent', en: 'often', ex: 'Je vais souvent au restaurant.' },
        { fr: 'parfois · quelquefois', en: 'sometimes', ex: 'Je fais parfois le ménage.' },
        { fr: 'rarement', en: 'rarely', ex: 'Je fais rarement le ménage.' },
        { fr: 'jamais', en: 'never (with ne)', ex: 'Je ne téléphone jamais.' },
        { fr: 'de temps en temps', en: 'from time to time', ex: 'On fait une balade de temps en temps.' },
        { fr: "d'abord", en: 'first, firstly', ex: "D'abord, je me lave." },
        { fr: 'ensuite', en: 'then, next', ex: 'Ensuite, je promène le chien.' },
        { fr: 'plus tôt (que)', en: 'earlier (than)', ex: 'Je me lève plus tôt que toi.' },
        { fr: 'plus tard (que)', en: 'later (than)', ex: 'Tu te lèves plus tard que moi.' },
        { fr: 'Elle gagne toujours.', en: 'She always wins.', ex: 'Au bowling, elle gagne toujours.' },
      ],
    },
    {
      slug: 'nov16_everyday',
      name: 'Daily life and nights out',
      category: 'Vocabulary',
      level: 'A2.1',
      cards: [
        { fr: 'faire le ménage', en: 'to do the housework', ex: 'Je fais rarement le ménage.' },
        { fr: 'cuisiner', en: 'to cook', ex: 'Je cuisine à la maison.' },
        { fr: 'faire les soldes', en: 'to go shopping in the sales', ex: 'Ma mère adore faire les soldes.' },
        { fr: 'les soldes', en: 'the sales', ex: 'Les soldes commencent demain.' },
        { fr: 'envoyer un message', en: 'to send a text, to text', ex: "J'envoie un message à ma famille." },
        { fr: 'un copain', en: 'a friend, a mate', ex: 'Je me promène avec des copains.' },
        { fr: 'la gueule de bois', en: 'a hangover (lit. wooden face)', ex: "J'ai la gueule de bois." },
        { fr: 'soûl, soûle', en: 'drunk', ex: 'Il y avait beaucoup de gens soûls.' },
        { fr: 'les gens', en: 'people', ex: 'Il y avait beaucoup de gens.' },
        { fr: 'former', en: 'to train (someone)', ex: 'Je forme les nouveaux employés.' },
        { fr: 'une formation', en: 'a training course, a training centre', ex: 'Je travaille pour une formation.' },
        { fr: 'une partie', en: 'a game, a round', ex: "J'ai gagné une partie de bowling." },
        { fr: 'la Côte d\'Azur', en: 'the French Riviera (azur = blue)', ex: 'On passe les vacances sur la Côte d\'Azur.' },
        { fr: 'une promenade · une balade', en: 'a walk, a stroll', ex: 'On fait une balade au bord du lac.' },
        { fr: 'une randonnée', en: 'a hike', ex: 'Une randonnée à la montagne.' },
        { fr: 'marcher', en: 'to walk; to work, to function', ex: 'Ça ne marche pas.' },
      ],
    },
  ],

  // ------------------------------------------------------------ quizzes --
  quizzes: [
    {
      slug: 'nov16_jour_quiz',
      title: 'Jour or journée?',
      level: 'A2.1',
      questions: [
        mc("J'ai travaillé toute la ___.", 'I worked all day.', ['journée', 'jour', 'jours', 'journe'],
          'A day you live through, with things in it: journée.'),
        mc('On se voit dans trois ___.', "See you in three days.", ['jours', 'journées', 'journée', 'jour'],
          'A day counted as a unit: jour.'),
        mc('Bonne ___ ! (a good day)', 'Have a good day!', ['journée', 'jour', 'jours', 'journer'], 'Bonne journée.'),
        mc('Bonne ___ ! (New Year)', 'Happy New Year!', ['année', 'an', 'ans', 'ané'], 'Bonne année: the year you live in.'),
        mc("J'ai trente ___.", "I'm thirty.", ['ans', 'années', 'année', 'an'], 'Counted years: an(s).'),
        mc('Bonne ___ ! (said to someone at a party)', 'Have a good evening!', ['soirée', 'soir', 'soirs', 'soiré'],
          'Soirée = the evening, a party.'),
        mc('Je travaille tous les ___.', 'I work every day.', ['jours', 'journées', 'journée', 'jour'],
          'Tous les jours = every day.'),
        mc('« En English, a matinée is… »', 'What is it?', ['a daytime show', 'a morning coffee', 'a late dinner', 'a night out'],
          'La matinée = the morning, the daytime.'),
      ],
    },
    {
      slug: 'nov16_often_quiz',
      title: 'How often, and where it goes',
      level: 'A2.1',
      questions: [
        mc('« I often cook at home »', 'Pick the French.', ['Je cuisine souvent à la maison.', 'Je souvent cuisine à la maison.', 'Souvent je cuisine à la maison.', 'Je cuisine à la maison souvent.'],
          'Straight after the verb.'),
        mc('« I rarely do the housework »', 'Pick the French.', ['Je fais rarement le ménage.', 'Je rarement fais le ménage.', 'Je fais le ménage rarement.', 'Je fais pas rarement le ménage.'],
          'Straight after the verb.'),
        mc('Which means "never"?', 'Pick the word.', ['jamais', 'rarement', 'parfois', 'souvent'], 'Always with ne: ne … jamais.'),
        mc('Which means "sometimes"?', 'Pick the word.', ['parfois', 'jamais', 'toujours', 'rarement'], 'Also: quelquefois.'),
        mc('Which means "always"?', 'Pick the word.', ['toujours', 'souvent', 'jamais', 'parfois'], 'Toujours.'),
        mc('« I never ring my family »', 'Pick the French.', ['Je ne téléphone jamais à ma famille.', 'Je ne téléphone pas jamais à ma famille.', 'Je téléphone ne jamais à ma famille.', 'Je jamais téléphone à ma famille.'],
          'Ne … jamais around the verb.'),
        mc("« I don't send many messages »", 'Pick the French.', ["Je n'envoie pas souvent de messages.", "Je n'envoie souvent pas de messages.", "Je n'envoie pas souvent des messages.", "Je souvent n'envoie pas de messages."],
          'After pas: souvent, then de.'),
        mc('« I get up earlier than you »', 'Pick the French.', ['Je me lève plus tôt que toi.', 'Je me lève earlier que toi.', 'Je me lève plus tôt de toi.', 'Je me lève tôt plus que toi.'],
          'No single word for earlier: plus tôt.'),
        mc('« I got lost »', 'Pick the French.', ['Je me suis perdu.', "J'ai perdu.", 'Je suis perdre.', "Je m'ai perdu."],
          "J'ai perdu = I lost something, or a game."),
        mc('« People » (in general) is…', 'Pick the French.', ['les gens', 'les personnes', 'les peuples', 'les monde'],
          'Les gens.'),
        mc('« I have a hangover »', 'Pick the French.', ["J'ai la gueule de bois.", "Je suis soûl de bois.", "J'ai le visage de bois.", "J'ai mal de bois."],
          'Lit. the wooden face.'),
      ],
    },
  ],

  // -------------------------------------------------------------- verbs --
  verbs: [
    { infinitive: 'envoyer', meaning: 'to send', level: 'A2.1',
      forms: forms('envoie', 'envoies', 'envoie', 'envoyons', 'envoyez', 'envoient') },
    { infinitive: 'cuisiner', meaning: 'to cook', level: 'A1.3',
      forms: forms('cuisine', 'cuisines', 'cuisine', 'cuisinons', 'cuisinez', 'cuisinent') },
    { infinitive: 'danser', meaning: 'to dance', level: 'A1.2',
      forms: forms('danse', 'danses', 'danse', 'dansons', 'dansez', 'dansent') },
    { infinitive: 'former', meaning: 'to train (someone)', level: 'A2.1',
      forms: forms('forme', 'formes', 'forme', 'formons', 'formez', 'forment') },
    { infinitive: 'marcher', meaning: 'to walk; to work, to function', level: 'A2.1',
      forms: forms('marche', 'marches', 'marche', 'marchons', 'marchez', 'marchent') },
    { infinitive: 'se laver', meaning: 'to wash (yourself)', level: 'A2.1',
      forms: forms('me lave', 'te laves', 'se lave', 'nous lavons', 'vous lavez', 'se lavent') },
  ],

  // ----------------------------------------------------------- concepts --
  concepts: [
    {
      slug: 'nov16-jour-journee',
      title: 'Jour or journée?',
      subtitle: 'matin · matinée — an · année — soir · soirée',
      category: 'A2.1',
      paragraphs: [
        "French has two words for the same stretch of time. The short one is a <strong>block</strong>: a unit you count, with nothing inside it. The longer one is the time you <strong>live through</strong>, with things happening in it.",
        "<strong>Jour</strong> (masculine) is a day as a unit: <em>dans trois jours</em>, <em>tous les jours</em>. <strong>Journée</strong> (feminine) is the day as it passes: <em>toute la journée</em>, <em>bonne journée</em>.",
        "The same pattern repeats: <em>matin / matinée</em>, <em>an / année</em>, <em>soir / soirée</em>. <em>Bonne année</em> because you live in the year; <em>j'ai trente ans</em> because you count years. A <em>soirée</em> is the evening, or a party.",
        "English still has one of these: a <em>matinée</em> is a daytime show. And « en journée » = in the daytime.",
      ],
      table_rows: [
        { en: 'in three days · all day long', fr: 'dans trois jours · toute la journée' },
        { en: 'every day', fr: 'tous les jours' },
        { en: 'Have a good day!', fr: 'Bonne journée !' },
        { en: 'Have a good morning!', fr: 'Bonne matinée !' },
        { en: "I'm thirty · Happy New Year!", fr: "J'ai trente ans · Bonne année !" },
        { en: 'a party · the evening', fr: 'une soirée' },
      ],
      examples: [
        { fr: "J'ai travaillé toute la journée.", en: 'I worked all day.' },
        { fr: 'On se voit dans trois jours.', en: 'See you in three days.' },
        { fr: 'Je danse souvent en soirée.', en: 'I often dance at parties.' },
      ],
      pitfall: {
        title: '« Tous les jours » vs « toute la journée »',
        body: "<em>Tous les jours</em> = every day (repeated). <em>Toute la journée</em> = all day long (one day, start to finish).",
      },
    },
    {
      slug: 'nov16-adverbes',
      title: 'How often, and where it goes',
      subtitle: 'toujours · souvent · parfois · rarement · jamais',
      category: 'A2.1',
      paragraphs: [
        "To say how often you do something, use a frequency adverb: <strong>toujours</strong> (always), <strong>souvent</strong> (often), <strong>parfois / quelquefois</strong> (sometimes), <strong>rarement</strong> (rarely), <strong>jamais</strong> (never).",
        "In English the adverb often sits <em>before</em> the verb (<em>I rarely do</em>). In French it goes <strong>straight after the verb</strong>: <em>je fais rarement le ménage</em>, not <em>je rarement fais</em>.",
        "Remember to <strong>change the verb</strong> from the infinitive to the form for je: <em>faire le ménage → je fais</em>, <em>aller au restaurant → je vais</em>.",
        "With a negative, the adverb comes after <em>pas</em>: <em>je n'envoie pas souvent de messages</em>. <strong>Jamais</strong> replaces <em>pas</em>: <em>je ne téléphone jamais</em>.",
        "To compare mornings, there's no word for <em>earlier</em>: say <strong>plus tôt</strong> (more early) or <strong>plus tard</strong>: <em>je me lève plus tôt que toi</em>.",
      ],
      table_rows: [
        { en: 'always', fr: 'toujours' },
        { en: 'often', fr: 'souvent' },
        { en: 'sometimes', fr: 'parfois · quelquefois' },
        { en: 'rarely', fr: 'rarement' },
        { en: 'never', fr: 'ne … jamais' },
        { en: 'earlier than you', fr: 'plus tôt que toi' },
      ],
      examples: [
        { fr: 'Je cuisine souvent à la maison.', en: 'I often cook at home.' },
        { fr: 'Je fais rarement le ménage.', en: 'I rarely do the housework.' },
        { fr: "Je n'envoie pas souvent de messages.", en: "I don't often send messages." },
      ],
      pitfall: {
        title: '« Je rarement fais »',
        body: "The adverb goes <em>after</em> the verb: <em>je fais rarement</em>. And change the verb to the je form first.",
      },
    },
    {
      slug: 'nov16-gens-marcher',
      title: 'Gens, former, marcher',
      subtitle: 'les gens · former · marcher vs aller à pied',
      category: 'A2.1',
      paragraphs: [
        "<strong>Les gens</strong> is people in general: <em>il y avait beaucoup de gens</em>. <em>Les personnes</em> is a common slip: it counts individuals (<em>trois personnes</em>).",
        "<strong>Former</strong> is to train someone: <em>je forme les nouveaux</em>. <em>Une formation</em> is a training course or centre. (Training for a marathon is a different verb.)",
        "<strong>Marcher</strong> literally means to walk, but French rarely uses it for everyday walking. You <em>go</em> and say how: <em>je vais au travail à pied</em>. <em>Marcher</em> is used for a toddler's first steps and, most of all, for <em>working</em>: <em>ça ne marche pas</em>, <em>mon ordinateur marche pas</em>.",
        "A leisurely walk is <strong>une promenade</strong> or <strong>une balade</strong>; a hike is <strong>une randonnée</strong>.",
        "<strong>Perdre</strong> and <strong>se perdre</strong> differ: <em>j'ai perdu</em> = I lost (a game, keys); <em>je me suis perdu</em> = I got lost.",
      ],
      table_rows: [
        { en: 'people · three people', fr: 'les gens · trois personnes' },
        { en: 'to train · a course', fr: 'former · une formation' },
        { en: 'it does not work', fr: 'ça ne marche pas' },
        { en: 'I go to work on foot', fr: 'je vais au travail à pied' },
        { en: 'a walk · a hike', fr: 'une balade · une randonnée' },
        { en: 'I lost · I got lost', fr: "j'ai perdu · je me suis perdu" },
      ],
      examples: [
        { fr: 'Il y avait beaucoup de gens.', en: 'There were lots of people.' },
        { fr: 'Je forme les nouveaux employés.', en: "I'm training the new staff." },
        { fr: "J'ai perdu, mais je ne me suis pas perdu !", en: "I lost, but I didn't get lost!" },
      ],
      pitfall: {
        title: '« Les personnes » for people in general',
        body: "Say <em>les gens</em>. Use <em>personnes</em> when you count: <em>deux personnes</em>.",
      },
    },
  ],

  // ------------------------------------------------------ grammar notes --
  grammar_notes: [
    {
      title: '16 November, tidied up',
      body: `<p>The lesson of 16 November, spelt and translated. Tap any French to hear it.</p>
      <table class="gr-table">
        <tr><th class="fr">French</th><th>English</th></tr>
        <tr><td class="fr"><em>un jour · une journée</em></td><td>a day (counted) · a day (lived)</td></tr>
        <tr><td class="fr"><em>un matin · une matinée</em></td><td>a morning · the morning</td></tr>
        <tr><td class="fr"><em>un an · une année</em></td><td>a year (counted) · a year (lived)</td></tr>
        <tr><td class="fr"><em>un soir · une soirée</em></td><td>an evening · an evening out, a party</td></tr>
        <tr><td class="fr"><em>Bonne journée ! · Bonne matinée ! · Bonne année !</em></td><td>Have a good day! · morning! · Happy New Year!</td></tr>
        <tr><td class="fr"><em>toute la journée · tous les jours</em></td><td>all day long · every day</td></tr>
        <tr><td class="fr"><em>toujours · souvent · parfois · rarement · jamais</em></td><td>always · often · sometimes · rarely · never</td></tr>
        <tr><td class="fr"><em>Je fais rarement le ménage.</em></td><td>I rarely do the housework.</td></tr>
        <tr><td class="fr"><em>Je cuisine souvent à la maison.</em></td><td>I often cook at home.</td></tr>
        <tr><td class="fr"><em>Je me lève plus tôt que toi.</em></td><td>I get up earlier than you.</td></tr>
        <tr><td class="fr"><em>envoyer un message</em></td><td>to text</td></tr>
        <tr><td class="fr"><em>la gueule de bois · soûl</em></td><td>a hangover · drunk</td></tr>
        <tr><td class="fr"><em>les gens</em></td><td>people</td></tr>
        <tr><td class="fr"><em>former · une formation</em></td><td>to train · a training course</td></tr>
        <tr><td class="fr"><em>marcher · aller à pied</em></td><td>to work, to function · to walk somewhere</td></tr>
        <tr><td class="fr"><em>une balade · une randonnée</em></td><td>a walk · a hike</td></tr>
        <tr><td class="fr"><em>faire les soldes</em></td><td>to shop the sales</td></tr>
        <tr><td class="fr"><em>la Côte d'Azur</em></td><td>the French Riviera</td></tr>
      </table>`,
    },
    {
      title: 'Corrections from 16 November',
      body: `<p>Slips and look-alikes from the lesson.</p>
      <table class="gr-table">
        <tr><th>Not</th><th class="fr">But</th><th>Why</th></tr>
        <tr><td>Je rarement fais le ménage</td><td class="fr"><em>Je fais rarement le ménage</em></td><td>the adverb goes right after the verb</td></tr>
        <tr><td>Je faire le ménage rarement</td><td class="fr"><em>Je fais rarement le ménage</em></td><td>change the infinitive to the je form</td></tr>
        <tr><td>Je texte ma famille</td><td class="fr"><em>J'envoie un message à ma famille</em></td><td>texter is English</td></tr>
        <tr><td>Je suis perdu la partie</td><td class="fr"><em>J'ai perdu la partie</em></td><td>lose a game = j'ai perdu; je me suis perdu = I got lost</td></tr>
        <tr><td>les personnes (people in general)</td><td class="fr"><em>les gens</em></td><td>personnes counts individuals</td></tr>
        <tr><td>earlier = plus tôt, not 'earlier'</td><td class="fr"><em>plus tôt que</em></td><td>French has no word for earlier</td></tr>
        <tr><td>Je marche au travail</td><td class="fr"><em>Je vais au travail à pied</em></td><td>go + how; marcher means work</td></tr>
        <tr><td>Toute les jours</td><td class="fr"><em>Tous les jours</em></td><td>tous les jours = every day; toute la journée = all day</td></tr>
        <tr><td>jalet / j'allais (for I go)</td><td class="fr"><em>je vais</em></td><td>j'allais is the past (imparfait)</td></tr>
      </table>`,
    },
  ],

  // ----------------------------------------------------------- workbook --
  workbook_chapters: [
    {
      slug: 'nov16-ch28',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 28,
      title: 'Jour or journée, and how often',
      subtitle: 'toujours, souvent, rarement, jamais — and where they go',
      level: 'A2.1',
      rule: {
        heading: 'A short word for a block, a longer one for time lived; adverbs after the verb',
        paras: [
          '<em>Jour, matin, an, soir</em> for counted units; <em>journée, matinée, année, soirée</em> for time you live through.',
          'Frequency words go straight after the verb: <em>je fais rarement le ménage</em>.',
          'No <em>earlier</em> in French: <em>plus tôt que</em>.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'jour-journee',
          title: 'Jour or journée?',
          instructions: 'Pick the right word.',
          questions: [
            choice("J'ai travaillé toute la ___.", ['journée', 'jour']),
            choice('On se voit dans deux ___.', ['jours', 'journées']),
            choice('Bonne ___ !', ['année', 'an']),
            choice("J'ai trente ___.", ['ans', 'années']),
            choice('Je danse en ___.', ['soirée', 'soir']),
            choice('Je travaille tous les ___.', ['jours', 'journées']),
          ],
        },
        {
          slug: 'how-often',
          title: 'How often?',
          instructions: 'Pick the French that matches.',
          questions: [
            choice('always', ['toujours', 'jamais', 'rarement']),
            choice('never', ['jamais', 'toujours', 'souvent']),
            choice('sometimes', ['parfois', 'souvent', 'rarement']),
            choice('rarely', ['rarement', 'souvent', 'toujours']),
            choice('often', ['souvent', 'parfois', 'jamais']),
          ],
        },
        {
          slug: 'say-it-often',
          title: 'Say how often',
          instructions: 'Say it in French, with the adverb straight after the verb.',
          questions: [
            typed('I often cook at home.', 'Je cuisine souvent à la maison.'),
            typed('I rarely do the housework.', 'Je fais rarement le ménage.'),
            typed('I sometimes go to restaurants.', 'Je vais parfois au restaurant.', { acceptable: ['je vais quelquefois au restaurant'] }),
            typed('I never ring my family.', 'Je ne téléphone jamais à ma famille.'),
            typed('I often send messages.', "J'envoie souvent des messages.", { acceptable: ["j'envoie souvent un message"] }),
          ],
        },
        {
          slug: 'earlier-later',
          title: 'Earlier, later, lost',
          instructions: 'Pick the right French.',
          questions: [
            choice('I get up earlier than you.', ['Je me lève plus tôt que toi.', 'Je me lève earlier que toi.']),
            choice('You get up later than me.', ['Tu te lèves plus tard que moi.', 'Tu te lèves later que moi.']),
            choice('I lost the game.', ["J'ai perdu la partie.", 'Je me suis perdu la partie.']),
            choice('I got lost.', ['Je me suis perdu.', "J'ai perdu."]),
            choice('There were lots of people.', ['Il y avait beaucoup de gens.', 'Il y avait beaucoup de personnes.']),
          ],
        },
      ],
    },
  ],
};
