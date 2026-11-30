// Lesson with Mathilde, 30 November 2026.
//
// The journey home from Morzine, told in the past: twenty hours on the road, a
// missed shuttle, the customs questions, a very full van. Then the day on the
// slopes (the car park chaos, the queue, being cold), the goodbye night out,
// and how it feels to be leaving. The grammar it threw up: manquer works the
// other way round (les montagnes vont me manquer, tu me manques); some things
// are avoir in French where English says "to be" (j'ai froid, j'ai faim, j'ai
// peur, il a sept ans); j'ai hâte de; à cause de against parce que; on a dû and
// on a eu; and pas encore.
//
// Slugs and the pack key are permanent — progress is stored against them.

import { mc, typed, choice, drills, lines, forms } from './helpers.js';

export default {
  key: 'mathilde-2026-11-30',
  title: 'Lesson of 30 November',
  date: '2026-11-30',
  summary:
    'Telling the story of the journey home (on a dû, on a eu, ils nous ont remboursés, la douane), ' +
    'manquer — the thing missed does the action — avoir froid, faim, peur and the other avoir phrases, ' +
    "j'ai hâte de, à cause de, pas encore, and feelings about leaving.",

  // ----------------------------------------------------------- Daily 10 --
  drills: [
    ...drills('story', 'A2.1', [
      ['Say: We drove the whole way.', 'On a conduit tout le trajet.', 'Tout le trajet = the whole way.'],
      ['Say: We stopped three times.', "On s'est arrêtés trois fois.", 'Or simply: on a fait trois pauses.'],
      ['Say: We left in the morning and arrived at eight in the evening.', 'On est partis le matin et on est arrivés à vingt heures.', 'Partir and arriver take être: on est parti(s), arrivé(s).'],
      ['Say: It was twenty hours of driving.', "C'était vingt heures de route."],
      ['Say: We practised French in the car during the journey.', 'On a pratiqué le français dans la voiture pendant le voyage.', 'Pendant = during.'],
      ['Say: We used the app.', "On a utilisé l'appli.", "L'appli = l'application, shortened."],
      ['Say: He was giving the definition.', 'Il donnait la définition.', 'Donner = to give. Il donnait = he was giving (imparfait). -tion words are the same in French.'],
      ["Say: We had to buy another ticket.", 'On a dû acheter un autre billet.', 'On a dû = we had to (devoir, past).'],
      ['Say: It cost three hundred euros.', 'Ça a coûté trois cents euros.'],
      ['Say: They refunded us.', 'Ils nous ont remboursés.', 'Or: on a récupéré l\'argent (we got the money back).'],
      ['Say: We got the money back.', "On a récupéré l'argent.", 'Récupérer = to get back, to pick up.'],
      ['Say: We had a long wait.', "On a eu une longue attente.", 'On a eu = we had. Attendre = to wait; l\'attente = the wait.'],
    ]),

    ...drills('hotel', 'A2.2', [
      ['Say: They asked us lots of questions at customs.', 'À la douane, ils nous ont demandé beaucoup de questions.', 'La douane = customs, the border control. Demander = to ask.'],
      ['Say: They asked why we were in France.', "Ils nous ont demandé pourquoi on était en France.", 'Not « proposer »: demander is to ask.'],
      ['Say: The van was full.', 'Le van était plein.', 'Plein = full.'],
      ['Say: They put it through the X-ray.', 'Ils ont utilisé les rayons X.', 'Les rayons X = X-rays.'],
      ['Say: It was a relaxed conversation.', "C'était une conversation tranquille.", 'Conversation normale also works.'],
      ['Say: I had cold hands, and we were waiting for a long time.', "J'avais froid aux mains, et on attendait depuis longtemps.", 'J\'avais froid = I was cold (lit. I had cold).'],
      ['Say: The queue was very long.', 'La queue était très longue.'],
      ['Say: The car park was chaos.', "Le parking, c'était le chaos."],
      ['Say: We had to pay ten euros for the day.', 'On a dû payer dix euros pour la journée.'],
      ['Say: The car park is behind the hotel, on the right.', "Le parking est derrière l'hôtel, à droite."],
    ]),

    ...drills('general', 'A2.1', [
      ['Say: I am cold.', "J'ai froid.", 'Lit. I have cold. Avoir froid.'],
      ['Say: I was cold.', "J'avais froid."],
      ['Say: I am hot.', "J'ai chaud."],
      ["Say: I'm hungry.", "J'ai faim."],
      ["Say: I'm thirsty.", "J'ai soif."],
      ["Say: I'm afraid.", "J'ai peur.", "Je suis peur is not French. Avoir peur de + infinitive: j'ai peur de tomber."],
      ['Say: I have a pain in my back.', "J'ai mal au dos.", 'Avoir mal à = to hurt.'],
      ["Say: I'm sleepy.", "J'ai sommeil."],
      ["Say: He is seven years old.", 'Il a sept ans.', 'Age uses avoir: il a sept ans.'],
      ['Say: I need a coat.', "J'ai besoin d'un manteau.", 'Avoir besoin de = to need.'],
      ['Say: I feel like a coffee.', "J'ai envie d'un café.", 'Avoir envie de = to feel like, to want.'],
      ["Say: I'm happy to see my friends.", 'Je suis content de voir mes amis.', 'Feelings and states use être: content, triste, heureux.'],
      ["Say: I'm sad.", 'Je suis triste.'],
      ['Say: I am a beginner (snowboarding).', 'Je suis débutant en snowboard.', 'Débutante for a woman.'],
    ]),

    ...drills('chat', 'A2.1', [
      ["Say: I'm looking forward to being home.", "J'ai hâte d'être à la maison.", 'J\'ai hâte de + infinitive.'],
      ["Say: I'm looking forward to seeing my friends.", "J'ai hâte de voir mes amis."],
      ["Say: We've got a lovely fireplace at home.", "On a une très belle cheminée à la maison.", 'Une cheminée = a fireplace, a chimney. Maison = house and home.'],
      ['Say: Homemade desserts.', 'Des desserts faits maison.', 'Fait maison = homemade.'],
      ["Say: I'll miss the mountains.", 'Les montagnes vont me manquer.', 'The mountains do the missing: they will be missed by me.'],
      ["Say: I'll miss snowboarding.", 'Le snowboard va me manquer.'],
      ["Say: I'll miss the peace and quiet.", 'La tranquillité va me manquer.', 'La tranquillité = tranquillity, peace and quiet.'],
      ['Say: I miss you.', 'Tu me manques.', 'Never je manque toi: the person you miss does the action.'],
      ['Say: She misses her friends.', 'Ses amis lui manquent.'],
      ["Say: We'd like to come back to Morzine in January.", 'On veut retourner à Morzine en janvier.'],
      ["Say: I've got a free room for a week.", "J'ai une chambre gratuite pour une semaine."],
      ["Say: I'm very sad not to spend the winter in Morzine.", "Je suis très triste de ne pas passer l'hiver à Morzine."],
    ]),

    ...drills('ask', 'A2.1', [
      ['Say: She does not have many friends yet.', "Elle n'a pas encore beaucoup d'amis.", 'Pas encore = not yet.'],
      ['Say: I know her because of my job.', 'Je la connais à cause de mon boulot.', 'À cause de = because of. Parce que = because.'],
      ['Say: Not just because.', 'Pas parce que.', 'Parce que + a clause; à cause de + a noun.'],
      ["Say: It's stressful.", "C'est stressant."],
      ["Say: Do you live in the centre or around the city?", 'Vous habitez dans le centre ou autour de la ville ?', 'Autour de = around.'],
      ['Say: We live in the suburbs.', 'On habite en banlieue.', 'La banlieue = the suburbs.'],
      ["Say: There were lots of people, especially at the supermarket.", 'Il y avait beaucoup de monde, surtout au supermarché.', 'Surtout = especially, above all.'],
      ["Say: It's a dangerous thing for her.", "C'est dangereux pour elle."],
    ]),
  ],

  // --------------------------------------------------------- role-plays --
  roleplays: [
    {
      title: 'Le voyage de retour',
      ctx: 'Mathilde asks about the long drive home. Tell the story in the past.',
      lines: lines([
        ['them', 'Vous avez fait un bon voyage ?', 'Did you have a good journey?'],
        ['you', "Oui, mais c'était long : vingt heures de route.", 'Yes, but it was long: twenty hours on the road.'],
        ['them', "C'est toi qui as conduit tout le trajet ?", 'Did you drive the whole way?'],
        ['you', "Oui, tout le trajet. On s'est arrêtés trois fois.", 'Yes, the whole way. We stopped three times.'],
        ['them', 'Vous avez réservé le shuttle ?', 'Did you book the shuttle?'],
        ['you', 'Oui, mais on a dû acheter un autre billet. Ça a coûté trois cents euros.', 'Yes, but we had to buy another ticket. It cost three hundred euros.'],
        ['them', "Oh là là ! Et vous avez récupéré l'argent ?", 'Oh dear! And did you get the money back?'],
        ['you', 'Oui, ils nous ont remboursés pour le billet original.', 'Yes, they refunded us for the original ticket.'],
        ['them', 'Et à la douane ?', 'And at customs?'],
        ['you', 'Ils nous ont demandé beaucoup de questions, parce que le van était plein. Une conversation tranquille, mais bon.', 'They asked us lots of questions, because the van was full. A relaxed conversation, but still.'],
      ]),
      notes: "<strong>On a dû</strong> + infinitive = we had to. <strong>Récupérer</strong> = to get back; <strong>ils nous ont remboursés</strong> = they refunded us. <strong>La douane</strong> = customs / the border. <strong>Demander</strong> = to ask (not <em>proposer</em>). <strong>Tout le trajet</strong> = the whole way.",
    },
    {
      title: 'Sur les pistes',
      ctx: 'The last day on the slopes. Mathilde asks how it went.',
      lines: lines([
        ['them', 'Vous êtes arrivés à quelle heure sur les pistes ?', 'What time did you get to the slopes?'],
        ['you', 'À neuf heures. Le parking, c\'était le chaos !', 'At nine. The car park was chaos!'],
        ['them', 'Vous avez payé le parking ?', 'Did you pay for parking?'],
        ['you', "Oui, on a dû payer dix euros pour la journée. C'est derrière l'hôtel, à droite.", "Yes, we had to pay ten euros for the day. It's behind the hotel, on the right."],
        ['them', 'Et la queue ?', 'And the queue?'],
        ['you', "Elle était très longue, et j'avais froid. On attendait depuis longtemps.", 'It was very long, and I was cold. We had been waiting a long time.'],
        ['them', 'Et à midi ?', 'And at lunchtime?'],
        ['you', "À midi, c'était très tranquille sur les pistes.", 'At lunchtime it was very quiet on the slopes.'],
        ['them', 'Vous avez skié combien de temps ?', 'How long did you ski?'],
        ['you', "Quatre heures le matin, et après on a dû ranger l'appartement.", 'Four hours in the morning, and after that we had to tidy the flat.'],
      ]),
      notes: "<em>J'avais froid</em> = I was cold (avoir froid). <strong>Attendre</strong> is a false friend: to wait, not to attend; <strong>l'attente</strong> = the wait; <strong>la salle d'attente</strong> = the waiting room. <em>On entendait les voitures</em> = we could hear the cars (entendre). <strong>On a dû</strong> = we had to.",
    },
    {
      title: 'Les montagnes vont me manquer',
      ctx: 'Mathilde asks how you feel about leaving Morzine.',
      lines: lines([
        ['them', "Vous n'êtes pas tristes de ne pas passer l'hiver à Morzine ?", "Aren't you sad not to spend the winter in Morzine?"],
        ['you', 'Si, je suis très triste. Les montagnes vont me manquer.', "Yes, I'm very sad. I'll miss the mountains."],
        ['them', "Et qu'est-ce qui va te manquer d'autre ?", 'And what else will you miss?'],
        ['you', 'Le snowboard va me manquer, et la tranquillité aussi.', 'I\'ll miss snowboarding, and the peace and quiet too.'],
        ['them', 'Vous habitez dans le centre de Leeds ?', 'Do you live in the centre of Leeds?'],
        ['you', 'Non, autour de la ville, en banlieue. Mais il y a beaucoup de monde, surtout au supermarché. C\'est stressant !', "No, around the city, in the suburbs. But there are lots of people, especially at the supermarket. It's stressful!"],
        ['them', 'Tu es content de rentrer ?', 'Are you happy to be going home?'],
        ['you', "Oui et non. J'ai hâte de voir mes amis et d'être à la maison, mais je suis triste.", "Yes and no. I'm looking forward to seeing my friends and being home, but I'm sad."],
      ]),
      notes: "<strong>Manquer</strong> works backwards: the thing you miss does the action. <em>Les montagnes vont me manquer</em> (the mountains will be missed by me); <em>tu me manques</em> = I miss you. <strong>J'ai hâte de</strong> + infinitive = I'm looking forward to. <em>Je suis triste, je suis content</em> use être: feelings are states.",
    },
  ],

  // -------------------------------------------------------------- decks --
  decks: [
    {
      slug: 'nov30_journey',
      name: 'The journey home',
      category: 'Phrases',
      level: 'A2.1',
      cards: [
        { fr: 'tout le trajet', en: 'the whole way', ex: "J'ai conduit tout le trajet." },
        { fr: 'le trajet · le voyage', en: 'the journey', ex: 'Pendant le voyage, on a pratiqué le français.' },
        { fr: 'on est partis', en: 'we left', ex: 'On est partis le matin.' },
        { fr: 'on est arrivés', en: 'we arrived', ex: 'On est arrivés à vingt heures.' },
        { fr: 'trois fois', en: 'three times', ex: "On s'est arrêtés trois fois." },
        { fr: "l'appli", en: 'the app (short for application)', ex: "On a utilisé l'appli." },
        { fr: 'donner · il donnait', en: 'to give · he was giving', ex: 'Il donnait la définition.' },
        { fr: 'la définition · la signification', en: 'the definition · the meaning', ex: 'La signification du mot.' },
        { fr: 'on a dû', en: 'we had to', ex: 'On a dû acheter un autre billet.' },
        { fr: 'on a eu', en: 'we had', ex: 'On a eu un problème.' },
        { fr: 'récupérer', en: 'to get back, to pick up', ex: "On a récupéré l'argent." },
        { fr: 'ils nous ont remboursés', en: 'they refunded us', ex: 'Ils nous ont remboursés.' },
        { fr: 'la douane', en: 'customs, the border control', ex: 'À la douane, ils nous ont demandé pourquoi.' },
        { fr: 'demander', en: 'to ask', ex: 'Ils ont demandé beaucoup de questions.' },
        { fr: 'plein, pleine', en: 'full', ex: 'Le van était plein.' },
        { fr: 'les rayons X', en: 'X-rays', ex: 'Les rayons X.' },
        { fr: 'une conversation tranquille', en: 'a relaxed, normal conversation', ex: "C'était une conversation tranquille." },
        { fr: 'le chaos', en: 'chaos', ex: "Le parking, c'était le chaos." },
        { fr: 'la queue', en: 'the queue', ex: 'La queue était très longue.' },
      ],
    },
    {
      slug: 'nov30_avoir',
      name: 'Avoir, where English says "to be"',
      category: 'Grammar',
      level: 'A2.1',
      cards: [
        { fr: 'avoir froid', en: 'to be cold (lit. to have cold)', ex: "J'avais froid." },
        { fr: 'avoir chaud', en: 'to be hot', ex: "J'ai chaud." },
        { fr: 'avoir faim', en: 'to be hungry', ex: "J'ai faim." },
        { fr: 'avoir soif', en: 'to be thirsty', ex: "J'ai soif." },
        { fr: 'avoir peur (de)', en: 'to be afraid (of)', ex: "J'ai peur de faire du snowboard." },
        { fr: 'avoir mal à', en: 'to be in pain, to hurt', ex: "J'ai mal au dos." },
        { fr: 'avoir sommeil', en: 'to be sleepy', ex: "J'ai sommeil." },
        { fr: 'avoir sept ans', en: 'to be seven years old', ex: 'Il a sept ans.' },
        { fr: 'avoir besoin de', en: 'to need', ex: "J'ai besoin d'un casque." },
        { fr: 'avoir envie de', en: 'to want, to feel like', ex: "J'ai envie d'un café." },
        { fr: 'être content · triste · heureux', en: 'to be happy · sad · happy (states use être)', ex: 'Je suis content de voir mes amis.' },
      ],
    },
    {
      slug: 'nov30_leaving',
      name: 'Missing, waiting and leaving',
      category: 'Vocabulary',
      level: 'A2.1',
      cards: [
        { fr: 'manquer', en: 'to miss (the thing missed does the action)', ex: 'Les montagnes vont me manquer.' },
        { fr: 'Tu me manques.', en: 'I miss you.', ex: 'Tu me manques, mon frère.' },
        { fr: 'la tranquillité', en: 'peace and quiet', ex: 'La tranquillité va me manquer.' },
        { fr: "j'ai hâte de", en: "I'm looking forward to", ex: "J'ai hâte d'être à la maison." },
        { fr: 'une cheminée', en: 'a fireplace, a chimney', ex: "On a une belle cheminée à la maison." },
        { fr: 'fait maison', en: 'homemade', ex: 'Des desserts faits maison.' },
        { fr: 'attendre', en: 'to wait (false friend: not "attend")', ex: "On attendait depuis longtemps." },
        { fr: "l'attente · la salle d'attente", en: 'the wait · the waiting room', ex: "Chez le médecin, c'est la salle d'attente." },
        { fr: 'patienter', en: 'to wait (formal, e.g. on a screen)', ex: 'Veuillez patienter.' },
        { fr: 'entendre', en: 'to hear', ex: 'On entendait les voitures.' },
        { fr: 'pas encore', en: 'not yet', ex: "Elle n'a pas encore beaucoup d'amis." },
        { fr: 'à cause de', en: 'because of', ex: 'Je la connais à cause de mon boulot.' },
        { fr: 'parce que', en: 'because (+ a clause)', ex: 'Parce que le van était plein.' },
        { fr: 'surtout', en: 'especially, above all', ex: 'Surtout au supermarché.' },
        { fr: 'autour (de)', en: 'around', ex: 'Autour de la ville.' },
        { fr: 'la banlieue', en: 'the suburbs', ex: 'On habite en banlieue.' },
        { fr: 'stressant', en: 'stressful', ex: "C'est stressant." },
        { fr: 'débutant, débutante', en: 'a beginner', ex: 'Je suis débutante en snowboard.' },
        { fr: 'dangereux, dangereuse', en: 'dangerous', ex: "C'est dangereux pour elle." },
      ],
    },
  ],

  // ------------------------------------------------------------ quizzes --
  quizzes: [
    {
      slug: 'nov30_manquer_quiz',
      title: 'Manquer, and looking forward',
      level: 'A2.1',
      questions: [
        mc('« I miss you » is…', 'Pick the French.', ['Tu me manques.', 'Je te manque.', 'Je manque toi.', 'Je suis manqué.'],
          'The person you miss does the action: tu me manques.'),
        mc('« I\'ll miss the mountains »', 'Pick the French.', ['Les montagnes vont me manquer.', 'Je vais manquer les montagnes.', 'Je manque les montagnes.', 'Les montagnes je manque.'],
          'Les montagnes do the missing.'),
        mc('« I\'ll miss snowboarding »', 'Pick the French.', ['Le snowboard va me manquer.', 'Je manque le snowboard.', 'Je vais manquer le snowboard.', 'Le snowboard me va manquer.'],
          'Same pattern.'),
        mc('« I miss the peace and quiet »', 'Pick the French.', ['La tranquillité me manque.', 'Je manque la tranquillité.', 'Je suis tranquillité manquer.', 'La tranquillité manque moi.'],
          'Thing + me manque.'),
        mc("« I'm looking forward to being home »", 'Pick the French.', ["J'ai hâte d'être à la maison.", 'Je suis hâte à la maison.', "J'espère être maison.", 'Je regarde en avant à la maison.'],
          "J'ai hâte de + infinitive."),
        mc('« Because of my job »', 'Pick the French.', ['à cause de mon boulot', 'parce que mon boulot', 'car de mon boulot', 'à parce de mon boulot'],
          'À cause de + a noun; parce que + a clause.'),
        mc('« Not yet »', 'Pick the French.', ['pas encore', 'encore pas', 'ne pas déjà', 'pas jamais'],
          'Elle n\'a pas encore beaucoup d\'amis.'),
        mc('« Attendre » means…', 'Pick the meaning.', ['to wait', 'to attend', 'to arrive', 'to hear'],
          'False friend: attendre = to wait.'),
        mc('« The waiting room » is…', 'Pick the French.', ["la salle d'attente", "la salle d'attendre", "la pièce d'attendre", "la chambre d'attente"],
          "L'attente = the wait."),
        mc('« We had to buy another ticket »', 'Pick the French.', ['On a dû acheter un autre billet.', 'On doit acheté un autre billet.', 'On a doit acheter un autre billet.', 'On avait acheter un autre billet.'],
          'On a dû + infinitive.'),
      ],
    },
    {
      slug: 'nov30_avoir_quiz',
      title: 'Avoir or être?',
      level: 'A2.1',
      questions: [
        mc("« I'm cold »", 'Pick the French.', ["J'ai froid.", 'Je suis froid.', 'Je suis froide.', 'Je fais froid.'],
          'Avoir froid. (Je suis froid would mean you are cold in character.)'),
        mc("« I was cold »", 'Pick the French.', ["J'avais froid.", "J'étais froid.", "J'ai été froid.", 'Je faisais froid.'],
          'Avoir froid, imparfait.'),
        mc("« I'm hungry »", 'Pick the French.', ["J'ai faim.", 'Je suis faim.', 'Je suis affamé de.', 'Je fais faim.'],
          'Avoir faim.'),
        mc("« I'm thirsty »", 'Pick the French.', ["J'ai soif.", 'Je suis soif.', 'Je suis assoiffe.', 'Je fais soif.'],
          'Avoir soif.'),
        mc("« I'm afraid »", 'Pick the French.', ["J'ai peur.", 'Je suis peur.', 'Je suis peureux de.', 'Je fais peur.'],
          'Avoir peur.'),
        mc('« He is seven »', 'Pick the French.', ['Il a sept ans.', 'Il est sept ans.', 'Il est sept.', 'Il a sept.'],
          'Age: avoir.'),
        mc("« I need a coat »", 'Pick the French.', ["J'ai besoin d'un manteau.", 'Je besoin un manteau.', 'Je suis besoin de manteau.', "J'ai bésoin un manteau."],
          'Avoir besoin de.'),
        mc("« I'm happy »", 'Pick the French.', ['Je suis content.', "J'ai content.", 'Je fais content.', "J'ai heureux."],
          'Feelings use être.'),
        mc("« I feel like a coffee »", 'Pick the French.', ["J'ai envie d'un café.", 'Je suis envie café.', 'Je veux envie de café.', "J'ai envie café."],
          'Avoir envie de.'),
        mc("« I have a pain in my back »", 'Pick the French.', ["J'ai mal au dos.", 'Je suis mal au dos.', 'Je mal dos.', "J'ai mal de dos."],
          'Avoir mal à + body part (à + le = au).'),
      ],
    },
  ],

  // -------------------------------------------------------------- verbs --
  verbs: [
    { infinitive: 'donner', meaning: 'to give', level: 'A1.3',
      forms: forms('donne', 'donnes', 'donne', 'donnons', 'donnez', 'donnent') },
    { infinitive: 'récupérer', meaning: 'to get back, to pick up', level: 'A2.1',
      forms: forms('récupère', 'récupères', 'récupère', 'récupérons', 'récupérez', 'récupèrent') },
    { infinitive: 'rembourser', meaning: 'to refund', level: 'A2.1',
      forms: forms('rembourse', 'rembourses', 'rembourse', 'remboursons', 'remboursez', 'remboursent') },
    { infinitive: 'demander', meaning: 'to ask', level: 'A1.3',
      forms: forms('demande', 'demandes', 'demande', 'demandons', 'demandez', 'demandent') },
    { infinitive: 'patienter', meaning: 'to wait (formal)', level: 'A2.1',
      forms: forms('patiente', 'patientes', 'patiente', 'patientons', 'patientez', 'patientent') },
  ],

  // ----------------------------------------------------------- concepts --
  concepts: [
    {
      slug: 'nov30-manquer',
      title: 'Manquer works backwards',
      subtitle: 'les montagnes vont me manquer · tu me manques',
      category: 'A2.1',
      paragraphs: [
        "In English <em>you</em> miss <em>something</em>: I miss the mountains. In French it's turned round: <strong>the thing you miss does the action</strong>, and you are the one it's missed by.",
        "<em>Les montagnes me manquent</em> literally means the mountains are missed by me. Start with the thing: <em>les montagnes vont me manquer</em> (I'll miss the mountains), <em>le snowboard va me manquer</em>, <em>la tranquillité va me manquer</em>.",
        "For a person, the same: <strong>tu me manques</strong> = I miss you. It's never <em>je manque toi</em>, which would mean you miss me.",
        "<em>Me / te / lui / nous / vous / leur</em> go before the verb: <em>il me manque, tu lui manques, vous nous manquez</em>.",
      ],
      table_rows: [
        { en: 'I miss the mountains', fr: 'les montagnes me manquent' },
        { en: "I'll miss snowboarding", fr: 'le snowboard va me manquer' },
        { en: 'I miss you', fr: 'tu me manques' },
        { en: 'she misses her friends', fr: 'ses amis lui manquent' },
        { en: 'we miss you', fr: 'tu nous manques' },
      ],
      examples: [
        { fr: 'Les montagnes vont me manquer.', en: "I'll miss the mountains." },
        { fr: 'La tranquillité va me manquer.', en: "I'll miss the peace and quiet." },
        { fr: 'Tu me manques.', en: 'I miss you.' },
      ],
      pitfall: {
        title: '« Je manque toi »',
        body: "That means you miss me. To say <em>I miss you</em>, start with the person you miss: <em>tu me manques</em>.",
      },
    },
    {
      slug: 'nov30-avoir-etre',
      title: 'Avoir where English says "to be"',
      subtitle: "j'ai froid · j'ai faim · j'ai peur · il a sept ans",
      category: 'A2.1',
      paragraphs: [
        "A group of common phrases use <strong>avoir</strong> (to have) in French where English says <em>to be</em>: <strong>avoir froid, avoir chaud, avoir faim, avoir soif, avoir peur, avoir mal à, avoir sommeil, avoir 7 ans</strong>.",
        "Literally you <em>have</em> cold, hunger, thirst, fear, seven years. They aren't all physical (fear, age), so there is no tidy rule: learn them as chunks.",
        "Two more that sit in the same family: <strong>avoir besoin de</strong> (to need) and <strong>avoir envie de</strong> (to want, to feel like).",
        "<strong>Être</strong> is for feelings and states you describe: <em>je suis content, je suis triste, je suis heureux, je suis débutant</em>. Compare <em>j'ai soif</em> with <em>je suis content</em>.",
        "In the past, the same verb changes: <em>j'avais froid</em> = I was cold (lit. I had cold).",
      ],
      table_rows: [
        { en: 'to be cold · hot', fr: 'avoir froid · avoir chaud' },
        { en: 'to be hungry · thirsty', fr: 'avoir faim · avoir soif' },
        { en: 'to be afraid · sleepy', fr: 'avoir peur · avoir sommeil' },
        { en: 'to be in pain', fr: 'avoir mal à' },
        { en: 'to be seven', fr: 'avoir sept ans' },
        { en: 'to need · to want', fr: 'avoir besoin de · avoir envie de' },
      ],
      examples: [
        { fr: "J'avais froid dans la queue.", en: 'I was cold in the queue.' },
        { fr: "J'ai peur de faire du snowboard quand il y a du monde.", en: "I'm scared of snowboarding when it's busy." },
        { fr: 'Je suis content de voir mes amis.', en: "I'm happy to see my friends." },
      ],
      pitfall: {
        title: '« Je suis froid »',
        body: "<em>Je suis froid</em> says you're an unfriendly person. For the temperature: <em>j'ai froid</em>.",
      },
    },
    {
      slug: 'nov30-because',
      title: 'À cause de, parce que, pas encore',
      subtitle: 'because of · because · not yet',
      category: 'A2.1',
      paragraphs: [
        "<strong>À cause de</strong> + a noun = because of: <em>je la connais à cause de mon boulot</em>. <strong>Parce que</strong> + a whole clause = because: <em>parce que le van était plein</em>.",
        "<strong>Pas encore</strong> = not yet: <em>elle n'a pas encore beaucoup d'amis</em> (she doesn't have many friends yet).",
        "<strong>On a dû</strong> = we had to (the past of <em>devoir</em>); <strong>on a eu</strong> = we had. Both use <em>on a</em> + participle.",
        "<strong>Surtout</strong> = especially, above all. <strong>Autour (de)</strong> = around; <strong>la banlieue</strong> = the suburbs.",
      ],
      table_rows: [
        { en: 'because of my job', fr: 'à cause de mon boulot' },
        { en: 'because the van was full', fr: 'parce que le van était plein' },
        { en: 'not yet', fr: 'pas encore' },
        { en: 'we had to · we had', fr: 'on a dû · on a eu' },
        { en: 'especially', fr: 'surtout' },
        { en: 'around the city', fr: 'autour de la ville' },
      ],
      examples: [
        { fr: "Elle n'a pas encore beaucoup d'amis.", en: "She doesn't have many friends yet." },
        { fr: 'On a dû payer dix euros.', en: 'We had to pay ten euros.' },
      ],
      pitfall: {
        title: '« Parce que mon boulot »',
        body: "<em>Parce que</em> needs a clause (a subject and a verb). With just a noun, use <em>à cause de</em>.",
      },
    },
  ],

  // ------------------------------------------------------ grammar notes --
  grammar_notes: [
    {
      title: '30 November, tidied up',
      body: `<p>The lesson of 30 November, spelt and translated. Tap any French to hear it.</p>
      <table class="gr-table">
        <tr><th class="fr">French</th><th>English</th></tr>
        <tr><td class="fr"><em>tout le trajet</em></td><td>the whole way</td></tr>
        <tr><td class="fr"><em>la maison des parents de Martyn</em></td><td>Martyn's parents' house</td></tr>
        <tr><td class="fr"><em>l'appli</em></td><td>the app</td></tr>
        <tr><td class="fr"><em>donner · il donnait</em></td><td>to give · he was giving</td></tr>
        <tr><td class="fr"><em>la définition · la signification</em></td><td>the definition · the meaning</td></tr>
        <tr><td class="fr"><em>récupérer · ils nous ont remboursés</em></td><td>to get back · they refunded us</td></tr>
        <tr><td class="fr"><em>la douane · demander</em></td><td>customs · to ask</td></tr>
        <tr><td class="fr"><em>les rayons X</em></td><td>X-rays</td></tr>
        <tr><td class="fr"><em>une cheminée</em></td><td>a fireplace, a chimney</td></tr>
        <tr><td class="fr"><em>j'ai hâte de… · j'ai hâte d'être à la maison</em></td><td>I'm looking forward to… · to being home</td></tr>
        <tr><td class="fr"><em>j'ai froid · j'avais froid</em></td><td>I'm cold · I was cold</td></tr>
        <tr><td class="fr"><em>attendre · l'attente · la salle d'attente</em></td><td>to wait · the wait · the waiting room</td></tr>
        <tr><td class="fr"><em>le chaos</em></td><td>chaos</td></tr>
        <tr><td class="fr"><em>on a dû · on entendait · on a eu</em></td><td>we had to · we could hear · we had</td></tr>
        <tr><td class="fr"><em>elle n'a pas encore beaucoup d'amis</em></td><td>she doesn't have many friends yet</td></tr>
        <tr><td class="fr"><em>à cause de · parce que</em></td><td>because of · because</td></tr>
        <tr><td class="fr"><em>surtout · autour · la banlieue · stressant</em></td><td>especially · around · the suburbs · stressful</td></tr>
        <tr><td class="fr"><em>les montagnes vont me manquer · tu me manques</em></td><td>I'll miss the mountains · I miss you</td></tr>
        <tr><td class="fr"><em>avoir froid, chaud, faim, soif, peur, mal à, sommeil, 7 ans, besoin de, envie de</em></td><td>to be cold, hot, hungry, thirsty, afraid, in pain, sleepy, 7, to need, to want</td></tr>
      </table>
      <p>Mathilde is sending the full document of avoir / être phrases. Next lesson: Thursday 10 December, 2 pm.</p>`,
    },
    {
      title: 'Corrections from 30 November',
      body: `<p>Slips and look-alikes from the lesson.</p>
      <table class="gr-table">
        <tr><th>Not</th><th class="fr">But</th><th>Why</th></tr>
        <tr><td>Je manque toi</td><td class="fr"><em>Tu me manques</em></td><td>the person missed does the action</td></tr>
        <tr><td>Je vais manquer les montagnes</td><td class="fr"><em>Les montagnes vont me manquer</em></td><td>manquer works backwards</td></tr>
        <tr><td>Je suis froid</td><td class="fr"><em>J'ai froid</em></td><td>avoir froid</td></tr>
        <tr><td>J'ai content</td><td class="fr"><em>Je suis content</em></td><td>feelings use être</td></tr>
        <tr><td>On doit acheter (we had to)</td><td class="fr"><em>On a dû acheter</em></td><td>on doit = we must; on a dû = we had to</td></tr>
        <tr><td>On a doit</td><td class="fr"><em>On a dû</em></td><td>participle: dû</td></tr>
        <tr><td>Ils ont proposé beaucoup de questions</td><td class="fr"><em>Ils ont demandé beaucoup de questions</em></td><td>demander = to ask</td></tr>
        <tr><td>On a écouté les voitures</td><td class="fr"><em>On entendait les voitures</em></td><td>écouter = to listen; entendre = to hear</td></tr>
        <tr><td>Elle n'a pas beaucoup d'amis (yet)</td><td class="fr"><em>Elle n'a pas encore beaucoup d'amis</em></td><td>pas encore = not yet</td></tr>
        <tr><td>Parce que mon boulot</td><td class="fr"><em>À cause de mon boulot</em></td><td>noun → à cause de</td></tr>
        <tr><td>Le tranquille va me manquer</td><td class="fr"><em>La tranquillité va me manquer</em></td><td>the noun is la tranquillité</td></tr>
        <tr><td>J'ai heureux</td><td class="fr"><em>Je suis heureux</em></td><td>heureux = happy, with être</td></tr>
      </table>`,
    },
  ],

  // ----------------------------------------------------------- workbook --
  workbook_chapters: [
    {
      slug: 'nov30-ch29',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 29,
      title: 'Missing, avoir, and the journey home',
      subtitle: 'manquer, avoir froid, on a dû, à cause de',
      level: 'A2.1',
      rule: {
        heading: 'Manquer works backwards; some feelings use avoir',
        paras: [
          '<em>Les montagnes vont me manquer</em>; <em>tu me manques</em>. The thing you miss does the action.',
          '<em>Avoir froid, chaud, faim, soif, peur, mal à, sommeil, sept ans</em> use avoir. Feelings like <em>content, triste</em> use être.',
          '<em>On a dû</em> = we had to. <em>À cause de</em> + noun; <em>parce que</em> + clause.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'avoir-or-etre',
          title: 'Avoir or être?',
          instructions: 'Pick the right verb.',
          questions: [
            choice('Je ___ froid.', ['ai', 'suis']),
            choice('Il ___ faim.', ['a', 'est']),
            choice('Je ___ content.', ['suis', 'ai']),
            choice('Elle ___ sept ans.', ['a', 'est']),
            choice("J'___ peur du noir.", ['ai', 'suis']),
            choice('Nous ___ tristes.', ['sommes', 'avons']),
          ],
        },
        {
          slug: 'say-i-miss',
          title: 'Missing',
          instructions: 'Pick the right French.',
          questions: [
            choice("I'll miss the mountains.", ['Les montagnes vont me manquer.', 'Je vais manquer les montagnes.']),
            choice('I miss you.', ['Tu me manques.', 'Je manque toi.']),
            choice("I'll miss snowboarding.", ['Le snowboard va me manquer.', 'Je manque le snowboard.']),
            choice('The peace and quiet will be missed.', ['La tranquillité va me manquer.', 'Je manque la tranquillité.']),
          ],
        },
        {
          slug: 'journey-home',
          title: 'The journey home',
          instructions: 'Say it in French.',
          questions: [
            typed('We had to buy another ticket.', 'On a dû acheter un autre billet.'),
            typed('They refunded us.', 'Ils nous ont remboursés.', { acceptable: ['ils nous ont remboursé'] }),
            typed('We drove the whole way.', 'On a conduit tout le trajet.', { acceptable: ["nous avons conduit tout le trajet"] }),
            typed("I'm looking forward to being home.", "J'ai hâte d'être à la maison."),
            typed('The van was full.', 'Le van était plein.'),
          ],
        },
        {
          slug: 'because-yet',
          title: 'Because, because of, not yet',
          instructions: 'Pick the right words.',
          questions: [
            choice('Je la connais ___ mon boulot.', ['à cause de', 'parce que']),
            choice('Il était fatigué ___ il avait conduit vingt heures.', ['parce qu\'il', 'à cause de il']),
            choice("Elle n'a ___ beaucoup d'amis.", ['pas encore', 'encore pas']),
            choice('Il y avait beaucoup de monde, ___ au supermarché.', ['surtout', 'autour']),
          ],
        },
      ],
    },
  ],
};
