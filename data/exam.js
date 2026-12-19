// Exam prep page: the oral exam (VIVA) and the French First Junior syllabus.
// Model answers use an example student, Arjun. Swap in your own details.
window.EXAM = {
  parts: [
    { name: "Lecture", en: "Reading aloud", points: 5, text: "The teacher asks you to read part of a lesson (Festival 1, lessons 0 to 12)." },
    { name: "Monologue", en: "Talk on one topic", points: 7.5, text: "The teacher picks one of 5 topics and you speak about it in French." },
    { name: "Dialogues", en: "Answer questions", points: 7.5, text: "Short conversations on 4 situations, plus everyday questions about you." }
  ],

  reading: {
    tips: [
      "Final consonants are usually silent: Paris, vous, petit. Except c, r, f, l (think **CaReFuL**): avec, bonjour, neuf, il.",
      "-ent at the end of a verb is silent: ils **parlent** = \"il parl\".",
      "Liaison: a silent s, x or z wakes up as **z** before a vowel: les‿amis, vous‿avez, ils‿ont.",
      "Nasal vowels: **on, an / en, in / ain**. Say them through your nose and never pronounce the n.",
      "**ou** = oo (vous) · **u** = round-lipped ee (tu) · **oi** = wa (moi) · **au / eau** = o (beau) · **ai** = è (j'ai).",
      "**ch** = sh (chat) · **gn** = ny (montagne) · **qu** = k (qui) · **h** is silent (hôtel).",
      "Read slowly and keep going: a small mistake costs less than a long pause."
    ],
    sentences: [
      "Bonjour, je m'appelle Arjun. J'habite à Hyderabad.",
      "Nous avons deux enfants et ils aiment l'école.",
      "Vous êtes français ? Non, je suis indien.",
      "Le matin, je bois du thé et je mange du pain.",
      "Les étudiants écoutent le professeur.",
      "Ma sœur travaille dans un hôpital à Paris.",
      "Qu'est-ce que c'est ? C'est un cadeau pour toi.",
      "On y va ? D'accord, on prend le bus."
    ]
  },

  monologues: [
    {
      fr: "Présentez-vous !", en: "Introduce yourself",
      model: [
        "Bonjour ! Je m'appelle Arjun Sharma.",
        "J'ai vingt-huit ans.",
        "Je suis indien. J'habite à Hyderabad, en Inde.",
        "Je suis ingénieur. Je travaille dans une entreprise informatique.",
        "Je parle télougou, hindi, anglais et un peu français.",
        "J'apprends le français à RK Math parce que je voudrais travailler en France.",
        "J'aime lire, jouer au cricket et écouter de la musique.",
        "Le week-end, je regarde des films avec mes amis.",
        "Merci !"
      ],
      phrases: ["Je m'appelle...", "J'ai ... ans.", "Je suis + nationality / job (no article)", "J'habite à + city, en / au + country", "Je parle...", "J'apprends le français parce que...", "J'aime + infinitive"]
    },
    {
      fr: "Parlez de votre famille !", en: "Talk about your family",
      model: [
        "Dans ma famille, il y a cinq personnes.",
        "Mon père s'appelle Ramesh. Il a soixante ans. Il est professeur.",
        "Ma mère s'appelle Lakshmi. Elle est très gentille. Elle aime cuisiner.",
        "J'ai un frère et une sœur.",
        "Mon frère s'appelle Ravi. Il est étudiant. Il est grand et sportif.",
        "Ma sœur s'appelle Priya. Elle est médecin à Delhi.",
        "Nous habitons dans une grande maison à Hyderabad.",
        "Le dimanche, nous mangeons ensemble. J'aime beaucoup ma famille."
      ],
      phrases: ["Dans ma famille, il y a ... personnes.", "Mon père / Ma mère s'appelle...", "J'ai un frère et une sœur. / Je n'ai pas de frère.", "Il est + job: Il est médecin.", "Elle est + adjective (feminine): gentille, grande", "Nous habitons..."]
    },
    {
      fr: "Racontez votre journée !", en: "Describe your day",
      model: [
        "Le matin, je me réveille à six heures.",
        "Je me lève, je prends une douche et je prends le petit-déjeuner.",
        "Je bois du thé et je mange du pain.",
        "Ensuite, je vais au bureau en bus. Je commence à neuf heures.",
        "À midi, je déjeune avec mes collègues.",
        "L'après-midi, je travaille. Je finis à six heures.",
        "Le soir, je rentre à la maison. Je dîne avec ma famille et je regarde la télé.",
        "Je me couche à onze heures."
      ],
      phrases: ["Le matin / À midi / L'après-midi / Le soir", "d'abord, ensuite, après, puis, enfin", "je me réveille, je me lève, je me couche", "Je prends le petit-déjeuner / une douche", "Je vais au bureau / à l'université en bus", "à sept heures et demie"]
    },
    {
      fr: "Parlez de votre ami ! / Présentez quelqu'un !", en: "Talk about a friend / introduce someone",
      model: [
        "Je vous présente mon ami Karthik.",
        "Il a vingt-neuf ans. Il est indien, de Chennai.",
        "Il habite à Bangalore. Il est comptable.",
        "Il est grand et brun. Il est très sympa et drôle.",
        "Il parle tamoul, anglais et un peu français.",
        "Il aime le cricket et la cuisine italienne.",
        "Nous sommes amis depuis l'école.",
        "Le week-end, nous jouons au cricket ensemble."
      ],
      phrases: ["Je vous présente mon ami / mon amie...", "Il / Elle a ... ans.", "Il est grand, petit, sympa, drôle, gentil (gentille)", "Il aime... / Il n'aime pas...", "Nous jouons au cricket ensemble."]
    },
    {
      fr: "Décrivez cette image !", en: "Describe this picture",
      model: [
        "Sur l'image, il y a une famille.",
        "Ils sont dans un parc. Il fait beau.",
        "À gauche, il y a le père. Il est grand. Il porte une chemise bleue.",
        "À droite, il y a la mère. Elle porte une robe rouge.",
        "Au milieu, il y a deux enfants. Ils jouent avec un ballon.",
        "Derrière eux, il y a des arbres et une maison.",
        "Ils sont contents.",
        "C'est une belle image. J'aime cette image parce que c'est une famille heureuse."
      ],
      phrases: ["Sur l'image / Sur la photo, il y a...", "À gauche / À droite / Au milieu / Derrière / Devant", "Il porte / Elle porte + colour", "Ils jouent / mangent / parlent", "C'est une belle image."],
      tip: "Keep 2 or 3 pictures with you (a family, a market, a restaurant) and practise describing each one."
    }
  ],

  dialogues: [
    {
      fr: "Qu'est-ce que c'est ? Qui est-ce ?", en: "What is it? Who is it?", lesson: "Week 10 notes",
      lines: [
        ["P", "Qu'est-ce que c'est ?", "What is it?"],
        ["V", "C'est un stylo.", "It's a pen."],
        ["P", "Et ça, qu'est-ce que c'est ?", "And this, what is it?"],
        ["V", "C'est une montre. C'est ma montre.", "It's a watch. It's my watch."],
        ["P", "Qui est-ce ?", "Who is it?"],
        ["V", "C'est mon frère. Il s'appelle Ravi.", "It's my brother. His name is Ravi."],
        ["P", "Et elle, qui est-ce ?", "And her, who is she?"],
        ["V", "C'est ma professeure de français.", "It's my French teacher."]
      ]
    },
    {
      fr: "Au marché", en: "At the market", lesson: "Festival lesson 9",
      lines: [
        ["P", "Bonjour madame / monsieur ! Vous désirez ?", "Hello! What would you like?"],
        ["V", "Bonjour ! Je voudrais un kilo de tomates, s'il vous plaît.", "Hello! I'd like a kilo of tomatoes, please."],
        ["P", "Voilà. Et avec ça ?", "Here you are. Anything else?"],
        ["V", "Je voudrais aussi des pommes. C'est combien, les pommes ?", "I'd also like some apples. How much are the apples?"],
        ["P", "Trois euros le kilo.", "Three euros a kilo."],
        ["V", "Alors, deux kilos de pommes, s'il vous plaît. C'est tout.", "Then two kilos of apples, please. That's all."],
        ["P", "Ça fait neuf euros.", "That's nine euros."],
        ["V", "Voilà dix euros.", "Here's ten euros."],
        ["P", "Et un euro pour vous. Merci, bonne journée !", "And one euro for you. Thanks, have a good day!"],
        ["V", "Merci, au revoir !", "Thank you, goodbye!"]
      ],
      phrases: ["un kilo de, 500 grammes de, une douzaine d'œufs, une bouteille de", "Je voudrais... (polite)", "C'est combien ? / Ça fait combien ?", "Et avec ça ? C'est tout."]
    },
    {
      fr: "Au restaurant", en: "At the restaurant", lesson: "Festival lesson 10",
      lines: [
        ["P", "Bonsoir ! Vous êtes combien ?", "Good evening! How many are you?"],
        ["V", "Bonsoir ! Une table pour deux, s'il vous plaît.", "Good evening! A table for two, please."],
        ["P", "Voici la carte. Qu'est-ce que vous prenez ?", "Here's the menu. What will you have?"],
        ["V", "Comme entrée, je voudrais une salade.", "As a starter, I'd like a salad."],
        ["P", "Et comme plat ?", "And for the main course?"],
        ["V", "Je prends le poulet avec du riz.", "I'll have the chicken with rice."],
        ["P", "Et comme boisson ?", "And to drink?"],
        ["V", "De l'eau, s'il vous plaît. Et un jus d'orange.", "Some water, please. And an orange juice."],
        ["P", "Vous prenez un dessert ?", "Will you have a dessert?"],
        ["V", "Oui, une glace au chocolat. Et l'addition, s'il vous plaît.", "Yes, a chocolate ice cream. And the bill, please."]
      ],
      phrases: ["Une table pour deux", "La carte, s'il vous plaît.", "comme entrée / comme plat / comme dessert / comme boisson", "Je prends... / Je voudrais...", "L'addition, s'il vous plaît."]
    },
    {
      fr: "Vous invitez votre ami(e) à dîner", en: "Inviting a friend for dinner", lesson: "Festival lessons 11–12",
      lines: [
        ["V", "Salut Karthik ! Tu es libre samedi soir ?", "Hi Karthik! Are you free on Saturday evening?"],
        ["P", "Oui, pourquoi ?", "Yes, why?"],
        ["V", "Je t'invite à dîner chez moi.", "I'm inviting you to dinner at my place."],
        ["P", "Avec plaisir ! À quelle heure ?", "With pleasure! At what time?"],
        ["V", "Vers huit heures. Tu connais mon adresse ?", "Around eight. Do you know my address?"],
        ["P", "Non, c'est où ?", "No, where is it?"],
        ["V", "C'est 12 rue Victor Hugo, à côté de la gare.", "It's 12 rue Victor Hugo, next to the station."],
        ["P", "D'accord. J'apporte quelque chose ?", "OK. Shall I bring something?"],
        ["V", "Non, merci. Apporte juste ta bonne humeur !", "No, thanks. Just bring your good mood!"],
        ["P", "Super ! À samedi !", "Great! See you Saturday!"]
      ],
      phrases: ["Tu es libre samedi ? / Vous êtes libre ?", "Je t'invite / Je vous invite à dîner chez moi.", "Avec plaisir ! / Désolé(e), je ne peux pas.", "À quelle heure ? Vers huit heures.", "Entre, je t'en prie. C'est délicieux ! Merci pour l'invitation."]
    }
  ],

  questions: [
    { q: "Comment vous appelez-vous ?", en: "What's your name?", a: "Je m'appelle Arjun Sharma.", tip: "Also: Vous vous appelez comment ?" },
    { q: "Où habitez-vous ?", en: "Where do you live?", a: "J'habite à Hyderabad, en Inde.", tip: "à + city, en / au + country." },
    { q: "Quelle est votre profession ?", en: "What's your job?", a: "Je suis ingénieur.", tip: "No article after je suis: je suis ingénieur, je suis étudiante." },
    { q: "Quelle est votre nationalité ?", en: "What's your nationality?", a: "Je suis indien. (Je suis indienne.)", tip: "Lowercase, and add -ne for a woman." },
    { q: "Quel âge avez-vous ?", en: "How old are you?", a: "J'ai vingt-huit ans.", tip: "avoir, not être: j'ai ... ans." },
    { q: "Quel est votre nom ? Et votre prénom ?", en: "What's your surname? And your first name?", a: "Mon nom est Sharma. Mon prénom est Arjun.", tip: "nom = surname, prénom = first name." },
    { q: "Présentez-vous !", en: "Introduce yourself!", a: "Je m'appelle Arjun. J'ai vingt-huit ans. Je suis indien et j'habite à Hyderabad. Je suis ingénieur. J'aime le cricket.", tip: "Name, age, nationality, city, job, one hobby." },
    { q: "Décrivez une image !", en: "Describe a picture!", a: "Sur l'image, il y a une famille dans un parc. À gauche, il y a le père. Les enfants jouent. Ils sont contents.", tip: "What, where, who, doing what, your opinion." },
    { q: "Parlez de votre famille !", en: "Talk about your family!", a: "Dans ma famille, il y a cinq personnes : mon père, ma mère, mon frère, ma sœur et moi. Mon père est professeur.", tip: "Use mon / ma / mes and il est + job." },
    { q: "Quelles sont vos activités quotidiennes ?", en: "What do you do every day?", a: "Le matin, je me lève à six heures. Je vais au bureau à neuf heures. Le soir, je dîne et je regarde la télé.", tip: "Reflexive verbs: je me lève, je me couche." },
    { q: "Qu'est-ce que c'est ? / Qui est-ce ?", en: "What is it? / Who is it?", a: "C'est un livre. / C'est mon ami Ravi.", tip: "Things: qu'est-ce que c'est. People: qui est-ce." },
    { q: "Épelez votre prénom !", en: "Spell your first name!", a: "A - R - J - U - N : a, èr, ji, u, èn.", tip: "Practise the alphabet below, especially e, g, i, j, r, u, w, y." },
    { q: "Quels sont vos passe-temps ? / Vos loisirs ?", en: "What are your hobbies?", a: "J'aime lire, jouer au cricket et écouter de la musique. Le week-end, je regarde des films.", tip: "J'aime + infinitive; jouer au + sport, jouer de la + instrument." }
  ],

  alphabet: [
    ["A", "a"], ["B", "bé"], ["C", "cé"], ["D", "dé"], ["E", "e"], ["F", "èf"], ["G", "gé"], ["H", "ache"], ["I", "i"],
    ["J", "ji"], ["K", "ka"], ["L", "èl"], ["M", "èm"], ["N", "èn"], ["O", "o"], ["P", "pé"], ["Q", "ku"], ["R", "èr"],
    ["S", "ès"], ["T", "té"], ["U", "u"], ["V", "vé"], ["W", "double vé"], ["X", "iks"], ["Y", "i grec"], ["Z", "zèd"]
  ],

  // Verbs the teacher may ask you to conjugate out loud. star = marked as most likely.
  verbs: [
    { inf: "être", star: true }, { inf: "avoir", star: true }, { inf: "aller", star: true },
    { inf: "venir", star: true }, { inf: "prendre", star: true }, { inf: "s'appeler" },
    { inf: "savoir" }, { inf: "apprendre" }, { inf: "comprendre" }, { inf: "faire" },
    { inf: "partir" }, { inf: "pouvoir" }, { inf: "vouloir" }, { inf: "voir" }
  ],
  verbGroups: [
    { label: "-ER regular", example: "parler", sheet: "present-tense" },
    { label: "-IR regular", example: "finir", sheet: "present-tense" },
    { label: "-RE regular", example: "vendre", sheet: "present-tense" },
    { label: "Pronominal (reflexive)", example: "se lever", sheet: "pronouns-adjectives" }
  ],

  // The French First Junior syllabus (Festival 1, lessons 0–12), mapped to the notes.
  // status: done = covered in class notes, part = partly covered, todo = not in the notes yet.
  syllabus: [
    { id: "er", title: "Regular -ER verbs and exceptions (-ger, -cer, -yer, acheter, préférer, appeler, jeter)", status: "done", weeks: [3, 7], sheets: ["present-tense", "spelling-change"] },
    { id: "ir", title: "Regular -IR verbs (5 to 10)", status: "done", weeks: [6], sheets: ["present-tense"] },
    { id: "re", title: "Regular -RE verbs (5 to 10)", status: "done", weeks: [7], sheets: ["present-tense"] },
    { id: "irr1", title: "Irregular: être, avoir, aller, venir, savoir, connaître, prendre, comprendre, apprendre", status: "done", weeks: [2, 5, 6, 7], sheets: ["irregular"] },
    { id: "irr2", title: "Irregular: lire, dire, faire, écrire, partir, sortir, dormir, ouvrir, pouvoir, vouloir, boire, vivre", status: "done", weeks: [6, 7, 8, 9], sheets: ["irregular"] },
    { id: "irr3", title: "Irregular: revenir, décrire, mettre, devoir, falloir, voir, s'asseoir", status: "todo", note: "Not in class yet. The forms are on the Conjugations page. falloir only has il faut (you must / it is necessary): Il faut travailler.", verbs: ["revenir", "décrire", "mettre", "devoir", "voir", "s'asseoir"] },
    { id: "pron", title: "Pronominal verbs (5 to 10): se réveiller, se lever, se coucher...", status: "done", weeks: [3], sheets: ["pronouns-adjectives"], verbs: ["se réveiller", "se lever", "se coucher", "s'appeler", "s'amuser"] },
    { id: "imp", title: "The imperative, especially être, avoir, aller, savoir and -ER verbs with tu", status: "done", weeks: [8], sheets: ["imperative"] },
    { id: "adj", title: "Adjectives: possessive, interrogative (quel) and qualifying", status: "done", weeks: [5, 6, 7, 8], sheets: ["pronouns-adjectives", "question-words"] },
    { id: "art", title: "Articles: indefinite, definite, contracted and partitive", status: "done", weeks: [4, 5, 6, 9], sheets: ["articles"] },
    { id: "prep", title: "Prepositions (10 to 15)", status: "part", weeks: [6, 10], sheets: ["prepositions", "places"], note: "Places (à, en, au, chez) are in the notes; dans, sur, sous, devant, derrière... are on the new cheatsheet." },
    { id: "pro", title: "Subject pronouns (je, tu...) and stressed pronouns (moi, toi...)", status: "done", weeks: [1, 2], sheets: ["pronouns-adjectives"] },
    { id: "cod", title: "Object pronouns: COD", status: "done", weeks: [10], sheets: ["object-pronouns"] },
    { id: "neg", title: "Negation: ne ... pas and articles in the negative", status: "done", weeks: [4, 7, 9], sheets: ["questions-negation", "articles"] },
    { id: "q", title: "Questions: the 3 methods and question words", status: "done", weeks: [4, 7], sheets: ["questions-negation", "question-words"] },
    { id: "pl", title: "Singular and plural", status: "part", weeks: [5, 6], sheets: ["pronouns-adjectives"], note: "Mostly -s (un livre, des livres). Watch -eau → -eaux (un gâteau, des gâteaux), -al → -aux (un journal, des journaux), and nouns ending in -s, -x, -z that don't change (un fils, des fils)." },
    { id: "mf", title: "Masculine and feminine (nouns, jobs, adjectives)", status: "done", weeks: [5, 6], sheets: ["pronouns-adjectives"] },
    { id: "civ", title: "Civilisation from the 12 lessons", status: "part", note: "Read the culture pages of each Festival lesson (France, Paris, food, festivals). The fun facts on the Home page help too." },
    { id: "prod", title: "Written and spoken production, reading and listening (lessons 0–12)", status: "part", note: "Use the monologues and dialogues on this page, and read each lesson's dialogue aloud." },
    { id: "vocab", title: "Reading and vocabulary, lessons 0 to 12", status: "part", note: "Keep a list of new words from each lesson and test yourself with the Quiz tab." },
    { id: "num", title: "Numbers 0 to 1000", status: "part", weeks: [4], sheets: ["numbers"], note: "0–100 in class; 100–1000 is on the Numbers cheatsheet." },
    { id: "days", title: "Days, months and the alphabet", status: "done", weeks: [1], sheets: ["basics"] }
  ]
};
