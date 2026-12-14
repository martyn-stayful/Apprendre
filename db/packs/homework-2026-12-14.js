// Homework for the lesson of 15 December 2026.
//
// Two sheets from Mathilde, built into practice:
//  - the irregular-verb grid: aller, faire, vouloir, pouvoir, devoir, avoir,
//    être and savoir in seven tenses (présent, passé composé, imparfait,
//    plus-que-parfait, conditionnel, subjonctif, futur simple);
//  - the vocabulary test on travel and everyday life (the journey home, la
//    douane, à cause de / parce que, avoir froid, avoir hâte de, manquer).
//
// The printed verb grid has a few slips, corrected here and listed in the
// "Corrections to the verb sheet" note: faisez → faites, que tu veilles →
// veuilles, que nous veuillons / vous veuillez → voulions / vouliez, que nous
// puissons / vous puisiez → puissions / puissiez, qu'il aie → ait, j'ai du →
// j'ai dû, il avais su → il avait su.
//
// The present tense of all eight verbs is already in the library, so the verb
// tables here are the other six tenses, one table per verb and tense.
//
// Slugs and the pack key are permanent — progress is stored against them.

import { mc, typed, choice, drills, lines, forms } from './helpers.js';

// ---------------------------------------------------------------- verbs --
// [je, tu, il/elle/on, nous, vous, ils/elles], without the pronoun. The
// subjunctive forms go after "que" (que je aille → que j'aille).
const GRID = {
  aller: {
    meaning: 'to go',
    pc: ['suis allé', 'es allé', 'est allé', 'sommes allés', 'êtes allés', 'sont allés'],
    imp: ['allais', 'allais', 'allait', 'allions', 'alliez', 'allaient'],
    pqp: ['étais allé', 'étais allé', 'était allé', 'étions allés', 'étiez allés', 'étaient allés'],
    cond: ['irais', 'irais', 'irait', 'irions', 'iriez', 'iraient'],
    subj: ['aille', 'ailles', 'aille', 'allions', 'alliez', 'aillent'],
    fut: ['irai', 'iras', 'ira', 'irons', 'irez', 'iront'],
  },
  faire: {
    meaning: 'to do, to make',
    pc: ['ai fait', 'as fait', 'a fait', 'avons fait', 'avez fait', 'ont fait'],
    imp: ['faisais', 'faisais', 'faisait', 'faisions', 'faisiez', 'faisaient'],
    pqp: ['avais fait', 'avais fait', 'avait fait', 'avions fait', 'aviez fait', 'avaient fait'],
    cond: ['ferais', 'ferais', 'ferait', 'ferions', 'feriez', 'feraient'],
    subj: ['fasse', 'fasses', 'fasse', 'fassions', 'fassiez', 'fassent'],
    fut: ['ferai', 'feras', 'fera', 'ferons', 'ferez', 'feront'],
  },
  vouloir: {
    meaning: 'to want',
    pc: ['ai voulu', 'as voulu', 'a voulu', 'avons voulu', 'avez voulu', 'ont voulu'],
    imp: ['voulais', 'voulais', 'voulait', 'voulions', 'vouliez', 'voulaient'],
    pqp: ['avais voulu', 'avais voulu', 'avait voulu', 'avions voulu', 'aviez voulu', 'avaient voulu'],
    cond: ['voudrais', 'voudrais', 'voudrait', 'voudrions', 'voudriez', 'voudraient'],
    subj: ['veuille', 'veuilles', 'veuille', 'voulions', 'vouliez', 'veuillent'],
    fut: ['voudrai', 'voudras', 'voudra', 'voudrons', 'voudrez', 'voudront'],
  },
  pouvoir: {
    meaning: 'to be able to, can',
    pc: ['ai pu', 'as pu', 'a pu', 'avons pu', 'avez pu', 'ont pu'],
    imp: ['pouvais', 'pouvais', 'pouvait', 'pouvions', 'pouviez', 'pouvaient'],
    pqp: ['avais pu', 'avais pu', 'avait pu', 'avions pu', 'aviez pu', 'avaient pu'],
    cond: ['pourrais', 'pourrais', 'pourrait', 'pourrions', 'pourriez', 'pourraient'],
    subj: ['puisse', 'puisses', 'puisse', 'puissions', 'puissiez', 'puissent'],
    fut: ['pourrai', 'pourras', 'pourra', 'pourrons', 'pourrez', 'pourront'],
  },
  devoir: {
    meaning: 'to have to, must',
    pc: ['ai dû', 'as dû', 'a dû', 'avons dû', 'avez dû', 'ont dû'],
    imp: ['devais', 'devais', 'devait', 'devions', 'deviez', 'devaient'],
    pqp: ['avais dû', 'avais dû', 'avait dû', 'avions dû', 'aviez dû', 'avaient dû'],
    cond: ['devrais', 'devrais', 'devrait', 'devrions', 'devriez', 'devraient'],
    subj: ['doive', 'doives', 'doive', 'devions', 'deviez', 'doivent'],
    fut: ['devrai', 'devras', 'devra', 'devrons', 'devrez', 'devront'],
  },
  avoir: {
    meaning: 'to have',
    pc: ['ai eu', 'as eu', 'a eu', 'avons eu', 'avez eu', 'ont eu'],
    imp: ['avais', 'avais', 'avait', 'avions', 'aviez', 'avaient'],
    pqp: ['avais eu', 'avais eu', 'avait eu', 'avions eu', 'aviez eu', 'avaient eu'],
    cond: ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'],
    subj: ['aie', 'aies', 'ait', 'ayons', 'ayez', 'aient'],
    fut: ['aurai', 'auras', 'aura', 'aurons', 'aurez', 'auront'],
  },
  être: {
    meaning: 'to be',
    pc: ['ai été', 'as été', 'a été', 'avons été', 'avez été', 'ont été'],
    imp: ['étais', 'étais', 'était', 'étions', 'étiez', 'étaient'],
    pqp: ['avais été', 'avais été', 'avait été', 'avions été', 'aviez été', 'avaient été'],
    cond: ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'],
    subj: ['sois', 'sois', 'soit', 'soyons', 'soyez', 'soient'],
    fut: ['serai', 'seras', 'sera', 'serons', 'serez', 'seront'],
  },
  savoir: {
    meaning: 'to know (a fact), to know how',
    pc: ['ai su', 'as su', 'a su', 'avons su', 'avez su', 'ont su'],
    imp: ['savais', 'savais', 'savait', 'savions', 'saviez', 'savaient'],
    pqp: ['avais su', 'avais su', 'avait su', 'avions su', 'aviez su', 'avaient su'],
    cond: ['saurais', 'saurais', 'saurait', 'saurions', 'sauriez', 'sauraient'],
    subj: ['sache', 'saches', 'sache', 'sachions', 'sachiez', 'sachent'],
    fut: ['saurai', 'sauras', 'saura', 'saurons', 'saurez', 'sauront'],
  },
};

const TENSES = [
  ['pc', 'passé composé', 'what happened and finished'],
  ['imp', 'imparfait', 'what was going on, or used to happen'],
  ['pqp', 'plus-que-parfait', 'what had already happened'],
  ['cond', 'conditionnel', 'would'],
  ['subj', 'subjonctif', 'que je …'],
  ['fut', 'futur simple', 'will'],
];

const verbs = [];
for (const [tense, name, gloss] of TENSES) {
  for (const [inf, v] of Object.entries(GRID)) {
    verbs.push({
      infinitive: `${inf} (${name})`,
      meaning: `${v.meaning} · ${gloss}`,
      level: 'A2.1',
      forms: forms(...v[tense]),
    });
  }
}

export default {
  key: 'homework-2026-12-14',
  title: 'Homework: verb grid and vocabulary test',
  date: '2026-12-14',
  summary:
    'The irregular-verb grid (aller, faire, vouloir, pouvoir, devoir, avoir, être, savoir in the passé composé, ' +
    'imparfait, plus-que-parfait, conditionnel, subjonctif and futur simple) and the vocabulary test on the ' +
    'journey home: la douane, à cause de / parce que, avoir froid, avoir hâte de, manquer.',

  // ----------------------------------------------------------- Daily 10 --
  drills: [
    ...drills('general', 'A2.1', [
      ["Say: I'm cold, I'm going to put on a jumper.", "J'ai froid, je vais mettre un pull.", 'Avoir froid = to be cold (you feel it). Never je suis froid.'],
      ['Say: I was cold.', "J'avais froid.", "Imparfait: j'avais. It describes how you felt."],
      ["Say: We had to wait two hours at the airport.", "Nous avons dû attendre deux heures à l'aéroport.", "Nous avons dû = we had to (devoir, passé composé)."],
      ['Say: At customs they checked our bags.', 'À la douane, ils ont contrôlé nos bagages.', 'La douane = customs. Contrôler = to check.'],
      ['Say: They refunded us after the flight was cancelled.', "Ils nous ont remboursés après l'annulation du vol.", 'Rembourser: nous = direct object, so the participle agrees: remboursés.'],
      ["Say: I can't wait to go home!", "J'ai hâte de rentrer à la maison !", 'Avoir hâte de + infinitive = to look forward to, can’t wait to.'],
      ['Say: We have to go and pick up our suitcases.', 'Nous devons aller récupérer nos valises.', 'Récupérer = to pick up, to get back.'],
      ['Say: There were lots of people: it was chaos!', "Il y avait beaucoup de monde : c'était le chaos !", 'Beaucoup de monde = lots of people. Le chaos.'],
      ['Say: In winter we light a fire in the fireplace.', 'En hiver, nous faisons du feu dans la cheminée.', 'Une cheminée = a fireplace, a chimney.'],
      ["Say: She doesn't have many friends yet.", "Elle n'a pas encore beaucoup d'amis.", 'Pas encore = not yet.'],
      ["Say: I'm going to miss the mountains.", 'Les montagnes vont me manquer.', 'Manquer works backwards: the mountains are missed by me.'],
      ['Say: I miss you.', 'Tu me manques.', 'Tu me manques = I miss you (you are missing to me).'],
      ['Say: The whole journey was stressful.', 'Tout le voyage était stressant.', 'Stressant = stressful (the thing).'],
      ['Say: We live in the suburbs.', 'Nous habitons en banlieue.', 'La banlieue = the suburbs (en banlieue).'],
      ['Say: The wait was very long.', "L'attente était très longue.", "Attendre = to wait; l'attente = the wait."],
    ]),

    ...drills('story', 'A2.1', [
      ['Say: We arrived late because of the traffic jams.', 'Nous sommes arrivés en retard à cause des embouteillages.', 'À cause de + noun: à cause de + les = à cause des.'],
      ['Say: I was cold because I had no coat.', "J'avais froid parce que je n'avais pas de manteau.", 'Parce que + a whole clause (subject + verb).'],
      ['Say: The flight was cancelled because of the weather.', 'Le vol a été annulé à cause de la météo.', 'À cause de la météo.'],
      ["Say: She's stressed because she lost her phone.", 'Elle est stressée parce qu’elle a perdu son téléphone.', 'Parce que + elle → parce qu’elle.'],
      ['Say: We had to wait because the train was late.', 'Nous avons dû attendre parce que le train était en retard.', 'Parce que le train était en retard: a clause.'],
      ['Say: We went home because of the rain.', 'Nous sommes rentrés à cause de la pluie.', 'À cause de la pluie = because of the rain.'],
    ]),

    ...drills('plans', 'A2.1', [
      ['Say: I want to go, but I can’t.', 'Je veux y aller, mais je ne peux pas.', 'Veux / peux: present of vouloir and pouvoir.'],
      ['Say: I would like to go.', 'Je voudrais y aller.', 'Conditionnel of vouloir: je voudrais (polite).'],
      ['Say: I could come tomorrow.', 'Je pourrais venir demain.', 'Conditionnel of pouvoir: je pourrais.'],
      ['Say: You should leave now.', 'Tu devrais partir maintenant.', 'Conditionnel of devoir: tu devrais = you should.'],
      ['Say: I will go next week.', "J'irai la semaine prochaine.", 'Futur simple of aller: j’irai (stem ir-).'],
      ['Say: I will do it tomorrow.', 'Je le ferai demain.', 'Futur of faire: je ferai (stem fer-).'],
      ['Say: I will be there at eight.', 'Je serai là à huit heures.', 'Futur of être: je serai.'],
      ['Say: I will have time.', "J'aurai le temps.", 'Futur of avoir: j’aurai.'],
      ['Say: I had to leave.', "J'ai dû partir.", "Passé composé of devoir: j'ai dû (with the accent)."],
      ['Say: I was able to come.', "J'ai pu venir.", "Passé composé of pouvoir: j'ai pu."],
      ['Say: I wanted to see you.', 'Je voulais te voir.', 'Imparfait of vouloir: je voulais.'],
      ['Say: It is necessary that I go.', "Il faut que j'aille.", 'Il faut que + subjonctif: que j’aille.'],
      ['Say: I want you to be there.', 'Je veux que tu sois là.', 'Vouloir que + subjonctif: que tu sois.'],
      ['Say: I did not know.', 'Je ne savais pas.', 'Imparfait of savoir: je savais.'],
      ["Say: I had already done it.", "Je l'avais déjà fait.", 'Plus-que-parfait of faire: j’avais fait.'],
    ]),
  ],

  // --------------------------------------------------------- role-plays --
  roleplays: [
    {
      title: 'Le retour à la maison',
      ctx: 'Mathilde asks how your journey home went. Use à cause de and parce que.',
      lines: lines([
        ['them', 'Alors, ce voyage de retour, comment ça s’est passé ?', 'So, how did the journey home go?'],
        ['you', 'Ça a été stressant. Nous avons dû attendre deux heures à l’aéroport à cause du chaos.', 'It was stressful. We had to wait two hours at the airport because of the chaos.'],
        ['them', 'Pourquoi le chaos ?', 'Why the chaos?'],
        ['you', 'Parce que le vol a été annulé à cause de la météo. Ils nous ont remboursés.', 'Because the flight was cancelled because of the weather. They refunded us.'],
        ['them', 'Et à la douane ?', 'And at customs?'],
        ['you', 'Ils ont contrôlé nos bagages avec les rayons X.', 'They checked our bags with the X-rays.'],
        ['them', 'Tu avais hâte de rentrer ?', 'Were you looking forward to getting home?'],
        ['you', 'Oui, j’avais très hâte. Mais les montagnes vont me manquer.', 'Yes, I really was. But I’m going to miss the mountains.'],
      ]),
      notes: '<strong>À cause de</strong> + a noun (la météo, le chaos); <strong>parce que</strong> + a clause (le vol a été annulé). <strong>Avoir hâte de</strong> = to look forward to. <strong>Les montagnes vont me manquer</strong> = I’ll miss the mountains.',
    },
  ],

  // -------------------------------------------------------------- decks --
  decks: [
    {
      slug: 'hw14_vocab_test',
      name: 'Vocabulary test: travel and daily life',
      category: 'Vocabulary',
      level: 'A2.1',
      cards: [
        { fr: 'tout le voyage', en: 'the whole journey', ex: 'Tout le voyage était stressant.' },
        { fr: 'la banlieue', en: 'the suburbs', ex: "J'habite en banlieue." },
        { fr: 'récupérer', en: 'to pick up, to get back', ex: 'Nous devons aller récupérer nos valises.' },
        { fr: 'la douane', en: 'customs, border control', ex: 'À la douane, ils ont contrôlé nos bagages.' },
        { fr: "l'attente", en: 'the wait', ex: "L'attente était très longue." },
        { fr: 'attendre', en: 'to wait', ex: "Nous avons dû attendre deux heures à l'aéroport." },
        { fr: 'une cheminée', en: 'a fireplace, a chimney', ex: 'Nous faisons du feu dans la cheminée.' },
        { fr: 'stressant, stressante', en: 'stressful', ex: "C'était un voyage stressant." },
        { fr: 'à cause de', en: 'because of (+ noun)', ex: 'À cause de la pluie, nous sommes rentrés.' },
        { fr: 'parce que', en: 'because (+ clause)', ex: "J'avais froid parce que je n'avais pas de manteau." },
        { fr: 'les rayons X', en: 'X-rays', ex: 'Les bagages passent aux rayons X.' },
        { fr: 'le froid · avoir froid', en: 'the cold · to be cold', ex: "J'ai très froid." },
        { fr: 'le chaos', en: 'chaos', ex: "C'était le chaos !" },
        { fr: 'rembourser', en: 'to refund', ex: 'Ils nous ont remboursés.' },
        { fr: 'avoir hâte de', en: 'to look forward to, to be eager to', ex: "J'ai hâte de rentrer à la maison." },
        { fr: 'un ami · des amis', en: 'a friend · friends', ex: "Elle n'a pas encore beaucoup d'amis." },
        { fr: 'une montagne', en: 'a mountain', ex: 'Les montagnes vont me manquer.' },
        { fr: 'manquer', en: 'to be missed (tu me manques = I miss you)', ex: 'Tu me manques.' },
        { fr: "l'annulation", en: 'the cancellation', ex: "Ils nous ont remboursés après l'annulation du vol." },
        { fr: 'un embouteillage', en: 'a traffic jam', ex: 'Nous sommes arrivés en retard à cause des embouteillages.' },
        { fr: 'la météo', en: 'the weather (forecast)', ex: 'Le vol a été annulé à cause de la météo.' },
      ],
    },
    {
      slug: 'hw14_tense_names',
      name: 'The seven tenses on the sheet',
      category: 'Grammar',
      level: 'A2.1',
      cards: [
        { fr: 'le présent', en: 'present: what is happening', ex: 'Je vais au marché.' },
        { fr: 'le passé composé', en: 'past: what happened and finished', ex: 'Je suis allé au marché.' },
        { fr: "l'imparfait", en: 'past: what was going on, or used to happen', ex: "J'allais au marché tous les samedis." },
        { fr: 'le plus-que-parfait', en: 'past before the past: what had happened', ex: "J'étais déjà allé au marché." },
        { fr: 'le conditionnel', en: 'would', ex: "J'irais au marché si j'avais le temps." },
        { fr: 'le subjonctif', en: 'after il faut que, je veux que…', ex: "Il faut que j'aille au marché." },
        { fr: 'le futur simple', en: 'will: what is going to happen', ex: "J'irai au marché demain." },
        { fr: "l'infinitif · le participe passé", en: 'the verb as it appears in the dictionary · the -é, -i, -u form', ex: 'aller · allé' },
      ],
    },
    {
      slug: 'hw14_participles',
      name: 'Irregular past participles',
      category: 'Verbs',
      level: 'A2.1',
      cards: [
        { fr: 'aller → allé', en: 'went (takes être: je suis allé)', ex: 'Je suis allé à Paris.' },
        { fr: 'faire → fait', en: 'did, made', ex: "J'ai fait du kayak." },
        { fr: 'vouloir → voulu', en: 'wanted', ex: "J'ai voulu partir." },
        { fr: 'pouvoir → pu', en: 'was able to', ex: "Je n'ai pas pu venir." },
        { fr: 'devoir → dû', en: 'had to (the accent: dû)', ex: 'On a dû partir.' },
        { fr: 'avoir → eu', en: 'had (pronounced like u)', ex: "J'ai eu un entretien." },
        { fr: 'être → été', en: 'was, been', ex: "J'ai été fatigué." },
        { fr: 'savoir → su', en: 'knew, found out', ex: "J'ai su la réponse." },
      ],
    },
  ],

  // ------------------------------------------------------------ quizzes --
  quizzes: [
    {
      slug: 'hw14_meaning_quiz',
      title: 'What does it mean?',
      level: 'A2.1',
      questions: [
        mc('« Tu me manques »', 'Choose the meaning.', ['I miss you.', 'You miss me.', 'I need you.'],
          'Manquer works backwards: tu me manques = you are missing to me = I miss you.'),
        mc("« J'avais froid »", 'Choose the meaning.', ['I was cold.', 'I am cold.', 'I will be cold.'],
          "J'avais = imparfait of avoir: I was cold."),
        mc('« À cause de la pluie »', 'Choose the meaning.', ['Because of the rain.', 'Because it is raining.', 'After the rain.'],
          'À cause de + noun = because of.'),
        mc('« On a dû partir »', 'Choose the meaning.', ['We had to leave.', 'We wanted to leave.', 'We left early.'],
          'On a dû = we had to (devoir, passé composé).'),
        mc('« Il donnait »', 'Choose the meaning.', ['He gave / He was giving.', 'He gives.', 'He will give.'],
          'Imparfait: il donnait.'),
      ],
    },
    {
      slug: 'hw14_because_quiz',
      title: 'À cause de or parce que?',
      level: 'A2.1',
      questions: [
        mc('Nous sommes arrivés en retard ___ les embouteillages.', 'Complete the sentence.', ['à cause des', 'parce que'],
          'A noun follows (les embouteillages), so à cause de: à cause des.'),
        mc("J'avais froid ___ je n'avais pas de manteau.", 'Complete the sentence.', ['parce que', 'à cause de'],
          'A whole clause follows (je n’avais pas de manteau), so parce que.'),
        mc('Le vol a été annulé ___ la météo.', 'Complete the sentence.', ['à cause de', 'parce que'],
          'La météo is a noun: à cause de.'),
        mc('Elle est stressée ___ elle a perdu son téléphone.', 'Complete the sentence.', ['parce que', 'à cause de'],
          'Elle a perdu son téléphone is a clause: parce que.'),
        mc('Nous avons dû attendre ___ le train était en retard.', 'Complete the sentence.', ['parce que', 'à cause de'],
          'Le train était en retard is a clause: parce que.'),
      ],
    },
    {
      slug: 'hw14_which_form_quiz',
      title: 'Which form is right?',
      level: 'A2.1',
      questions: [
        mc('Vous ___ (faire), present', 'Pick the right form.', ['faites', 'faisez', 'faisent'],
          'Vous faites, vous dites, vous êtes: three irregular vous forms.'),
        mc('Que nous ___ (pouvoir), subjunctive', 'Pick the right form.', ['puissions', 'puissons', 'pouvions'],
          'Subjunctive of pouvoir: puisse, puisses, puisse, puissions, puissiez, puissent.'),
        mc('Que tu ___ (vouloir), subjunctive', 'Pick the right form.', ['veuilles', 'veilles', 'voulais'],
          'Subjunctive of vouloir: que je veuille, que tu veuilles.'),
        mc("Qu'il ___ (avoir), subjunctive", 'Pick the right form.', ['ait', 'aie', 'a'],
          "Qu'il ait (with a t); que j'aie, que tu aies."),
        mc("J'ai ___ partir (devoir, passé composé)", 'Pick the right form.', ['dû', 'du', 'devu'],
          'Dû carries an accent in the masculine singular, to tell it from du (of the).'),
        mc('Il ___ su (plus-que-parfait of savoir)', 'Pick the right form.', ['avait', 'avais', 'a'],
          'Il avait su: avoir in the imparfait, third person.'),
        mc('Vous ___ (aller), passé composé', 'Pick the right form.', ['êtes allés', 'avez allé', 'avez allés'],
          'Aller takes être: vous êtes allé(e)(s).'),
        mc('Que vous ___ (vouloir), subjunctive', 'Pick the right form.', ['vouliez', 'veuillez', 'voulez'],
          'The nous and vous forms look like the imparfait: que nous voulions, que vous vouliez.'),
      ],
    },
    {
      slug: 'hw14_tense_quiz',
      title: 'Which tense?',
      level: 'A2.1',
      questions: [
        mc('Demain, j’___ à Lyon (aller)', 'Pick the right form.', ['irai', 'irais', 'allais'],
          'Futur simple: j’irai. Irais is the conditionnel.'),
        mc('Si j’avais le temps, j’___ à Lyon (aller)', 'Pick the right form.', ['irais', 'irai', 'allais'],
          'Si + imparfait → conditionnel: j’irais.'),
        mc('Hier, je ___ au marché (aller)', 'Pick the right form.', ['suis allé', 'allais', 'irai'],
          'Something that happened and finished: passé composé.'),
        mc('Quand j’étais petit, je ___ au marché le samedi (aller)', 'Pick the right form.', ['allais', 'suis allé', 'irais'],
          'A habit in the past: imparfait.'),
        mc('Il faut que je ___ au marché (aller)', 'Pick the right form.', ['aille', 'vais', 'irai'],
          'After il faut que: the subjonctif, que j’aille.'),
        mc('Quand je suis arrivé, il ___ déjà parti (partir)', 'Pick the right form.', ['était', 'est', 'sera'],
          'The earlier past event: plus-que-parfait, il était parti.'),
        mc('Demain, nous ___ le temps (avoir)', 'Pick the right form.', ['aurons', 'aurions', 'avions'],
          'Futur simple: nous aurons.'),
        mc('Tu ___ partir maintenant (devoir, “you should”)', 'Pick the right form.', ['devrais', 'devras', 'dois'],
          'Conditionnel for advice: tu devrais.'),
      ],
    },
  ],

  // -------------------------------------------------------------- verbs --
  verbs,

  // ----------------------------------------------------------- concepts --
  concepts: [
    {
      slug: 'hw14-seven-tenses',
      title: 'The seven tenses of the verb sheet',
      subtitle: 'présent · passé composé · imparfait · plus-que-parfait · conditionnel · subjonctif · futur',
      category: 'A2.1',
      paragraphs: [
        'Each verb on the sheet appears in seven tenses. Five of them are <em>one word</em> (présent, imparfait, conditionnel, subjonctif, futur). Two are <em>two words</em>: an auxiliary (avoir or être) plus the past participle.',
        '<strong>Passé composé</strong> = avoir or être in the present + participle: <em>j’ai fait, je suis allé</em>. <strong>Plus-que-parfait</strong> = avoir or être in the <em>imparfait</em> + participle: <em>j’avais fait, j’étais allé</em>.',
        'Learn which tense answers which question: what happened (passé composé), what was going on (imparfait), what had already happened (plus-que-parfait), what would happen (conditionnel), what will happen (futur), and what must or is wanted to happen (subjonctif).',
        'Only <strong>aller</strong> on this sheet takes être. The other seven all take avoir.',
      ],
      table_rows: [
        { en: 'I do', fr: 'je fais' },
        { en: 'I did', fr: "j'ai fait" },
        { en: 'I was doing', fr: 'je faisais' },
        { en: 'I had done', fr: "j'avais fait" },
        { en: 'I would do', fr: 'je ferais' },
        { en: 'that I do', fr: 'que je fasse' },
        { en: 'I will do', fr: 'je ferai' },
      ],
      examples: [
        { fr: "Hier, j'ai fait du kayak.", en: 'Yesterday I went kayaking.' },
        { fr: "J'avais déjà fait du kayak.", en: 'I had already been kayaking.' },
      ],
      pitfall: {
        title: '« J’ai allé »',
        body: '<em>Aller</em> takes être: <em>je suis allé</em>, <em>nous sommes allés</em>. All the other verbs on the sheet take avoir.',
      },
    },
    {
      slug: 'hw14-future-stems',
      title: 'Futur and conditionnel share a stem',
      subtitle: 'ir- · fer- · voudr- · pourr- · devr- · aur- · ser- · saur-',
      category: 'A2.1',
      paragraphs: [
        'The futur simple and the conditionnel are built on the <strong>same stem</strong>; only the endings differ. Futur: <em>-ai, -as, -a, -ons, -ez, -ont</em>. Conditionnel: <em>-ais, -ais, -ait, -ions, -iez, -aient</em>.',
        'For these eight verbs the stem is irregular, so learn it once: <em>aller → ir-</em>, <em>faire → fer-</em>, <em>vouloir → voudr-</em>, <em>pouvoir → pourr-</em>, <em>devoir → devr-</em>, <em>avoir → aur-</em>, <em>être → ser-</em>, <em>savoir → saur-</em>.',
        'So <em>j’irai</em> (I will go) and <em>j’irais</em> (I would go) differ only by the last letters.',
      ],
      table_rows: [
        { en: 'I will go · I would go', fr: "j'irai · j'irais" },
        { en: 'I will do · I would do', fr: 'je ferai · je ferais' },
        { en: 'I will want · I would want', fr: 'je voudrai · je voudrais' },
        { en: 'I will be able · I could', fr: 'je pourrai · je pourrais' },
        { en: 'I will have to · I should', fr: 'je devrai · je devrais' },
        { en: 'I will have · I would have', fr: "j'aurai · j'aurais" },
        { en: 'I will be · I would be', fr: 'je serai · je serais' },
        { en: 'I will know · I would know', fr: 'je saurai · je saurais' },
      ],
      examples: [
        { fr: 'Je serai là à huit heures.', en: 'I will be there at eight.' },
        { fr: 'Je voudrais un café.', en: 'I would like a coffee.' },
      ],
      pitfall: {
        title: '« Je voudrai un café »',
        body: '<em>Je voudrai</em> is the future (I will want). To order politely, use the conditionnel: <em>je voudrais</em>.',
      },
    },
    {
      slug: 'hw14-subjunctive',
      title: 'The subjonctif: que je…',
      subtitle: 'il faut que j’aille · je veux que tu sois',
      category: 'A2.1',
      paragraphs: [
        'The <strong>subjonctif</strong> comes after <em>que</em>, following expressions of necessity or wanting: <em>il faut que</em>, <em>je veux que</em>, <em>il est important que</em>.',
        'It is one word and it is why the sheet lists <em>que je / que tu / qu’il…</em>. For <em>nous</em> and <em>vous</em> it often looks like the imparfait: <em>que nous allions, que vous vouliez, que nous devions</em>.',
        'If the subject does not change, skip the subjonctif and use the infinitive: <em>je veux partir</em>, but <em>je veux que tu partes</em>.',
        'Watch the spelling: <em>qu’il ait</em> (avoir), <em>que nous puissions</em> (pouvoir), <em>que tu veuilles</em> (vouloir).',
      ],
      table_rows: [
        { en: 'I have to go', fr: "il faut que j'aille" },
        { en: 'I want you to be there', fr: 'je veux que tu sois là' },
        { en: 'that he has', fr: "qu'il ait" },
        { en: 'that we can', fr: 'que nous puissions' },
        { en: 'that you want', fr: 'que tu veuilles' },
        { en: 'that I know', fr: 'que je sache' },
      ],
      examples: [
        { fr: "Il faut que j'aille chercher mes valises.", en: 'I have to go and get my suitcases.' },
        { fr: 'Je veux que tu sois là.', en: 'I want you to be there.' },
      ],
      pitfall: {
        title: '« Je veux que tu es là »',
        body: '<em>Je veux que</em> is always followed by the subjonctif: <em>que tu sois là</em>.',
      },
    },
    {
      slug: 'hw14-because',
      title: 'À cause de or parce que',
      subtitle: 'à cause des embouteillages · parce que le train était en retard',
      category: 'A2.1',
      paragraphs: [
        '<strong>À cause de</strong> + a noun: <em>à cause de la pluie, à cause des embouteillages</em> (de + les = des).',
        '<strong>Parce que</strong> + a clause with its own subject and verb: <em>parce que le train était en retard</em>. Before a vowel it becomes <em>parce qu’</em>: <em>parce qu’elle a perdu son téléphone</em>.',
        'Quick test: if you can put a verb straight after it, it is parce que.',
      ],
      table_rows: [
        { en: 'because of the traffic jams', fr: 'à cause des embouteillages' },
        { en: 'because of the weather', fr: 'à cause de la météo' },
        { en: 'because I had no coat', fr: "parce que je n'avais pas de manteau" },
        { en: 'because she lost her phone', fr: "parce qu'elle a perdu son téléphone" },
      ],
      examples: [
        { fr: 'Le vol a été annulé à cause de la météo.', en: 'The flight was cancelled because of the weather.' },
        { fr: 'Nous avons dû attendre parce que le train était en retard.', en: 'We had to wait because the train was late.' },
      ],
      pitfall: {
        title: '« Parce que la météo »',
        body: '<em>La météo</em> is a noun, so use <em>à cause de la météo</em>. <em>Parce que</em> needs a verb.',
      },
    },
  ],

  // ------------------------------------------------------ grammar notes --
  grammar_notes: [
    {
      title: 'Corrections to the verb sheet',
      body: `<p>The printed sheet has a few slips. The tables in this app use the correct forms.</p>
      <table class="gr-table">
        <tr><th>On the sheet</th><th class="fr">Correct</th><th>Why</th></tr>
        <tr><td>Vous faisez</td><td class="fr"><em>vous faites</em></td><td>faire: vous faites in the present</td></tr>
        <tr><td>que tu veilles</td><td class="fr"><em>que tu veuilles</em></td><td>subjunctive of vouloir</td></tr>
        <tr><td>que nous veuillons · que vous veuillez</td><td class="fr"><em>que nous voulions · que vous vouliez</em></td><td>nous and vous forms follow the imparfait</td></tr>
        <tr><td>que nous puissons · que vous puisiez</td><td class="fr"><em>que nous puissions · que vous puissiez</em></td><td>subjunctive of pouvoir has double s and an i before the ending</td></tr>
        <tr><td>j'ai du · tu as du …</td><td class="fr"><em>j'ai dû · tu as dû …</em></td><td>the accent separates dû (had to) from du (of the)</td></tr>
        <tr><td>qu'il aie</td><td class="fr"><em>qu'il ait</em></td><td>subjunctive of avoir: j'aie, tu aies, il ait</td></tr>
        <tr><td>il avais su</td><td class="fr"><em>il avait su</em></td><td>third person singular of the imparfait: avait</td></tr>
        <tr><td>Pouvoi / r</td><td class="fr"><em>pouvoir</em></td><td>the word was split across two lines</td></tr>
      </table>
      <p>Aller is the one verb on the sheet that takes <em>être</em> in the passé composé and plus-que-parfait: <em>je suis allé, j’étais allé</em>. The sheet also leaves out the feminine and plural endings: <em>je suis allée, nous sommes allées</em>.</p>`,
    },
    {
      title: 'Answers to the vocabulary test',
      body: `<p>Mathilde's vocabulary sheet, answered. Tap any French to hear it.</p>
      <table class="gr-table">
        <tr><th>Exercise</th><th class="fr">Answers</th></tr>
        <tr><td>1 · Fill in the gaps</td><td class="fr"><em>1 froid · 2 attendre · 3 douane · 4 remboursés · 5 hâte · 6 récupérer · 7 chaos · 8 cheminée · 9 amis · 10 montagnes</em></td></tr>
        <tr><td>2 · Translate</td><td class="fr"><em>tout le voyage · la banlieue · récupérer · la douane · l’attente · une cheminée · stressant · à cause de · les rayons X</em></td></tr>
        <tr><td>3 · Choose</td><td class="fr"><em>1 a · 2 b · 3 b · 4 b · 5 b</em></td></tr>
        <tr><td>4 · À cause de / parce que</td><td class="fr"><em>à cause des · parce que · à cause de · parce que · parce que</em></td></tr>
        <tr><td>6 · Find the word</td><td class="fr"><em>froid · la douane · le chaos · la banlieue · les rayons X</em></td></tr>
      </table>
      <p>The sheet numbers two exercises 1. The second one (translate) is exercise 2.</p>`,
    },
  ],

  // ----------------------------------------------------------- workbook --
  workbook_chapters: [
    {
      slug: 'hw14-ch31',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 31,
      title: 'Vocabulary test: the journey home',
      subtitle: 'la douane, récupérer, avoir froid, à cause de, parce que',
      level: 'A2.1',
      rule: {
        heading: 'Words for the journey, and à cause de / parce que',
        paras: [
          '<em>Avoir froid / hâte / faim</em>: French says <em>I have</em> where English says <em>I am</em>.',
          '<em>À cause de</em> + a noun; <em>parce que</em> + a clause.',
          '<em>Tu me manques</em> = I miss you. <em>Récupérer</em> = to pick up; <em>la douane</em> = customs; <em>la banlieue</em> = the suburbs.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'complete',
          title: 'Complete the sentences',
          instructions: 'Choose the word that fits. The words are: attendre, remboursés, froid, chaos, douane, récupérer, hâte, amis, montagnes, cheminée.',
          questions: [
            typed("J'ai très ___, je vais mettre un pull.", 'froid'),
            typed("Nous avons dû ___ deux heures à l'aéroport.", 'attendre'),
            typed('À la ___, ils ont contrôlé nos bagages.', 'douane'),
            typed("Ils nous ont ___ après l'annulation du vol.", 'remboursés'),
            typed("J'ai ___ de rentrer à la maison !", 'hâte', { acceptable: ['hate'] }),
            typed('Nous devons aller ___ nos valises.', 'récupérer', { acceptable: ['recuperer'] }),
            typed("Il y avait beaucoup de monde : c'était le ___ !", 'chaos'),
            typed('En hiver, nous faisons du feu dans la ___.', 'cheminée', { acceptable: ['cheminee'] }),
            typed("Elle n'a pas encore beaucoup d'___.", 'amis'),
            typed('Les ___ vont me manquer.', 'montagnes'),
          ],
        },
        {
          slug: 'translate',
          title: 'Translate into French',
          instructions: 'Write the French.',
          questions: [
            typed('The whole journey', 'tout le voyage', { acceptable: ['tout le trajet'] }),
            typed('The suburbs', 'la banlieue'),
            typed('To pick up', 'récupérer', { acceptable: ['recuperer'] }),
            typed('Customs / border control', 'la douane', { acceptable: ['douane'] }),
            typed('The wait', "l'attente", { acceptable: ['attente'] }),
            typed('A fireplace', 'une cheminée', { acceptable: ['une cheminee', 'cheminée'] }),
            typed('Stressful', 'stressant', { acceptable: ['stressante'] }),
            typed('Because of', 'à cause de', { acceptable: ['a cause de'] }),
            typed('X-rays', 'les rayons X', { acceptable: ['rayons x', 'les rayons x'] }),
          ],
        },
        {
          slug: 'meaning',
          title: 'Choose the meaning',
          instructions: 'Pick the right English.',
          questions: [
            choice('« Tu me manques » signifie :', ['I miss you.', 'You miss me.', 'I need you.']),
            choice("« J'avais froid » signifie :", ['I was cold.', 'I am cold.', 'I will be cold.']),
            choice('« À cause de la pluie » signifie :', ['Because of the rain.', 'Because it is raining.', 'After the rain.']),
            choice('« On a dû partir » signifie :', ['We had to leave.', 'We wanted to leave.', 'We left early.']),
            choice('« Il donnait » signifie :', ['He gave / He was giving.', 'He gives.', 'He will give.']),
          ],
        },
        {
          slug: 'because',
          title: 'À cause de or parce que?',
          instructions: 'Choose the right one.',
          questions: [
            choice('Nous sommes arrivés en retard ___ les embouteillages.', ['à cause des', 'parce que']),
            choice("J'avais froid ___ je n'avais pas de manteau.", ['parce que', 'à cause de']),
            choice('Le vol a été annulé ___ la météo.', ['à cause de', 'parce que']),
            choice('Elle est stressée ___ elle a perdu son téléphone.', ['parce que', 'à cause de']),
            choice('Nous avons dû attendre ___ le train était en retard.', ['parce que', 'à cause de']),
          ],
        },
        {
          slug: 'find-the-word',
          title: 'Find the word',
          instructions: 'Write the French word for each definition.',
          questions: [
            typed('Le contraire de chaud :', 'froid'),
            typed("L'endroit où l'on contrôle les bagages à la frontière :", 'la douane', { acceptable: ['douane'] }),
            typed('Un synonyme de désordre total :', 'le chaos', { acceptable: ['chaos'] }),
            typed("L'endroit où l'on habite en dehors du centre-ville :", 'la banlieue', { acceptable: ['banlieue'] }),
            typed('Ce que l’on passe pour contrôler les bagages :', 'les rayons X', { acceptable: ['rayons x', 'les rayons x', 'un scanner'] }),
          ],
        },
      ],
    },
    {
      slug: 'hw14-ch32',
      book: 'II',
      book_title: 'Lessons with Mathilde',
      num: 32,
      title: 'The irregular verb grid',
      subtitle: 'aller, faire, vouloir, pouvoir, devoir, avoir, être, savoir in seven tenses',
      level: 'A2.1',
      rule: {
        heading: 'Seven tenses, eight verbs',
        paras: [
          'Passé composé and plus-que-parfait use avoir (aller uses être) plus a participle: <em>fait, voulu, pu, dû, eu, été, su, allé</em>.',
          'Futur and conditionnel share a stem: <em>ir-, fer-, voudr-, pourr-, devr-, aur-, ser-, saur-</em>.',
          'The subjonctif follows <em>il faut que</em> or <em>je veux que</em>: <em>que j’aille, que je fasse, que je puisse, que j’aie, que je sois</em>.',
        ],
      },
      vocab: [],
      exercises: [
        {
          slug: 'futur',
          title: 'Futur simple',
          instructions: 'Write the verb in the futur simple.',
          questions: [
            typed('Demain, je ___ (aller) à Lyon.', 'irai'),
            typed('Tu ___ (faire) la vaisselle.', 'feras'),
            typed('Il ___ (avoir) le temps.', 'aura'),
            typed('Nous ___ (être) là à huit heures.', 'serons'),
            typed('Vous ___ (pouvoir) venir.', 'pourrez'),
            typed('Ils ___ (devoir) partir.', 'devront'),
            typed('Elle ___ (savoir) la réponse.', 'saura'),
            typed('Je ___ (vouloir) du café.', 'voudrai'),
          ],
        },
        {
          slug: 'conditionnel',
          title: 'Conditionnel',
          instructions: 'Write the verb in the conditionnel.',
          questions: [
            typed("Si j'avais le temps, j'___ (aller) à Lyon.", 'irais'),
            typed('Tu ___ (devoir) partir maintenant.', 'devrais'),
            typed('Je ___ (vouloir) un café, s’il vous plaît.', 'voudrais'),
            typed('Nous ___ (pouvoir) venir demain.', 'pourrions'),
            typed('Ils ___ (faire) un voyage.', 'feraient'),
            typed('Vous ___ (être) content.', 'seriez'),
            typed("J'___ (avoir) peur.", 'aurais'),
            typed('Il ___ (savoir) quoi faire.', 'saurait'),
          ],
        },
        {
          slug: 'passe-compose',
          title: 'Passé composé',
          instructions: 'Write the verb in the passé composé.',
          questions: [
            typed('Hier, je ___ à Paris. (aller)', 'suis allé', { acceptable: ['suis allée'] }),
            typed('Nous ___ du kayak. (faire)', 'avons fait'),
            typed('Elle ___ partir. (vouloir)', 'a voulu'),
            typed('Je ___ venir. (pouvoir)', 'ai pu'),
            typed('On ___ partir. (devoir)', 'a dû', { acceptable: ['a du'] }),
            typed("J'___ un entretien. (avoir)", 'ai eu'),
            typed("Ils ___ fatigués. (être)", 'ont été'),
            typed('Vous ___ la réponse. (savoir)', 'avez su'),
          ],
        },
        {
          slug: 'imparfait',
          title: 'Imparfait',
          instructions: 'Write the verb in the imparfait.',
          questions: [
            typed("Quand j'étais petit, j'___ au marché. (aller)", 'allais'),
            typed('Nous ___ du ski chaque hiver. (faire)', 'faisions'),
            typed('Je ___ te voir. (vouloir)', 'voulais'),
            typed('Elle ne ___ pas venir. (pouvoir)', 'pouvait'),
            typed('Ils ___ partir. (devoir)', 'devaient'),
            typed("J'___ froid. (avoir)", 'avais'),
            typed('Nous ___ fatigués. (être)', 'étions', { acceptable: ['etions'] }),
            typed('Vous ne ___ pas. (savoir)', 'saviez'),
          ],
        },
        {
          slug: 'plus-que-parfait',
          title: 'Plus-que-parfait',
          instructions: 'Write the verb in the plus-que-parfait.',
          questions: [
            typed("J'___ déjà fait du kayak. (faire)", 'avais'),
            typed('Tu ___ déjà allé à Paris. (aller)', 'étais', { acceptable: ['etais'] }),
            typed("Elle ___ eu un entretien. (avoir)", 'avait'),
            typed("Nous ___ su la réponse. (savoir)", 'avions'),
            typed("Ils ___ dû partir. (devoir)", 'avaient'),
            typed("Vous ___ voulu venir. (vouloir)", 'aviez'),
          ],
        },
        {
          slug: 'subjonctif',
          title: 'Subjonctif',
          instructions: 'Write the verb in the subjonctif.',
          questions: [
            typed("Il faut que j'___ à la douane. (aller)", 'aille'),
            typed('Il faut que tu ___ ce travail. (faire)', 'fasses'),
            typed('Je veux que tu ___ là. (être)', 'sois'),
            typed("Il faut qu'il ___ du temps. (avoir)", 'ait'),
            typed('Il faut que nous ___ partir. (pouvoir)', 'puissions'),
            typed('Je veux que vous ___ venir. (vouloir)', 'vouliez'),
            typed('Il faut que je ___ la vérité. (savoir)', 'sache'),
            typed('Il faut qu’ils ___ partir. (devoir)', 'doivent'),
          ],
        },
      ],
    },
  ],
};
