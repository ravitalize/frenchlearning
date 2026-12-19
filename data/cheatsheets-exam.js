// Final exam revision sheets: cross-week summaries of the grammar from weeks 1–10.
// They are added in front of the other cheatsheets and shown in their own section.
(function () {
  const EXAM = [
  {
    id: "exam-revision-map",
    exam: true,
    title: "Revision map: weeks 1–10 on one page",
    subtitle: "The one rule per topic you must know, and where to find more",
    color: "blue",
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    boxes: [
      { title: "Week 1 · Basics", md: `- **vous** = polite / plural, **tu** = friends.
- Days and months: **no capital** (samedi 14 novembre).
- é = "ay", ç = s before a, o, u.
- je → **j'** before a vowel or h.` },
      { title: "Week 2 · être, -ER, pronouns", md: `- je **suis**, tu **es**, il **est**, nous **sommes**, vous **êtes**, ils **sont**.
- -ER: -e, -es, -e, -ons, -ez, -ent.
- **s'appeler** = names only. Nationality: Je **suis** indien.
- After a preposition: **moi, toi, lui, elle, nous, vous, eux, elles**.` },
      { title: "Week 3 · spelling changes, reflexives", md: `- nous mang**e**ons, nous commen**ç**ons.
- j'envo**i**e / nous envo**y**ons; j'ach**è**te / nous achetons.
- **je me** lève, **tu te** lèves, **il se** lève...` },
      { title: "Week 4 · questions, negation, numbers", md: `- Tu parles ? / **Est-ce que** tu parles ? / **Parles-tu** ?
- **-t-** between vowels: Parle-**t**-il ?
- **ne** + verb + **pas**; un/une/des → **de**.
- 70 soixante-dix, 80 quatre-vingts, 90 quatre-vingt-dix.` },
      { title: "Week 5 · le/la, il y a, avoir, aller", md: `- **le / la / l' / les** never change in the negative.
- Il y a → **Il n'y a pas de**...
- Colours **after** the noun and agree: une robe blanch**e**.
- ils **ont** / ils **sont** / ils **vont**.` },
      { title: "Week 6 · jobs, -IR, places", md: `- **Il est** médecin (no article) / **C'est un** médecin.
- finir: -is, -is, -it, -issons, -issez, -issent.
- **à** Paris, **en** France, **au** Canada, **aux** États-Unis.
- à + le = **au**, de + le = **du**.` },
      { title: "Week 7 · question words, -RE", md: `- **Quel / quelle / quels / quelles** agree with the noun.
- Yes to a negative question = **Si** !
- Two verbs: Je **ne** peux **pas** manger.
- -RE: -s, -s, —, -ons, -ez, -ent (il ven**d**).` },
      { title: "Week 8 · possessives, imperative, time", md: `- **mon / ma / mes** agree with the thing owned. **mon** amie.
- Imperative: **Parle !** (no s) **Finis ! Allons !**
- Lève-**toi** ! / Ne **te** lève pas !
- Il est **une** heure, trois heures **et quart**, **midi**.` },
      { title: "Week 9 · partitives, c'est, on", md: `- **du / de la / de l' / des** = some → **de** in the negative.
- Except after être: Ce n'est pas **du** thé.
- Je **voudrais** = I would like. je bois / nous **buvons**.
- **on** + il-form = we: on **va**, on **est**.` },
      { title: "Week 10 · pronouns, y, en", md: `- Qu'est-ce que c'est ? / **Qui est-ce ?** → C'est...
- Je **la** regarde. Je **ne la** regarde **pas**.
- Two verbs: Je vais **la** regarder.
- **y** = there (J'**y** vais). **en** = some (J'**en** mange).` }
    ]
  },
  {
    id: "exam-verb-table",
    exam: true,
    title: "All the key verbs in one table",
    subtitle: "Present tense · the 3-form trick · irregulars · syllabus verbs",
    color: "red",
    weeks: [2, 3, 5, 6, 7, 8, 9],
    boxes: [
      { title: "The 3-form trick", md: `For most verbs, learn just **je, nous, ils**:

- **tu** sounds like je (written -s or -x).
- **il** sounds like je (written -t, -d or -e).
- **vous** = nous stem + **-ez**.

Only 3 exceptions for vous: **êtes, faites, dites**.` },
      { title: "The big 4 (fully irregular)", md: `| | être | avoir | aller | faire |
| --- | --- | --- | --- | --- |
| je / j' | suis | ai | vais | fais |
| tu | es | as | vas | fais |
| il | est | a | va | fait |
| nous | sommes | avons | allons | faisons |
| vous | êtes | avez | allez | faites |
| ils | sont | ont | vont | font |` },
      { title: "Irregular verbs: je · nous · ils", md: `| Verb | je | nous | ils |
| --- | --- | --- | --- |
| venir | viens | venons | viennent |
| tenir | tiens | tenons | tiennent |
| prendre | prends | prenons | prennent |
| boire | bois | buvons | boivent |
| pouvoir | peux | pouvons | peuvent |
| vouloir | veux | voulons | veulent |
| savoir | sais | savons | savent |
| connaître | connais | connaissons | connaissent |
| dire | dis | disons | disent |
| lire | lis | lisons | lisent |
| écrire | écris | écrivons | écrivent |
| vivre | vis | vivons | vivent |
| partir | pars | partons | partent |
| dormir | dors | dormons | dorment |
| ouvrir | ouvre | ouvrons | ouvrent |` },
      { title: "Regular groups", md: `| | parler | finir | vendre |
| --- | --- | --- | --- |
| je | parle | finis | vends |
| tu | parles | finis | vends |
| il | parle | finit | vend |
| nous | parlons | finissons | vendons |
| vous | parlez | finissez | vendez |
| ils | parlent | finissent | vendent |` },
      { title: "On the syllabus, not yet in class", md: `| Verb | je | nous | ils |
| --- | --- | --- | --- |
| voir (see) | vois | voyons | voient |
| mettre (put) | mets | mettons | mettent |
| devoir (must) | dois | devons | doivent |
| revenir (come back) | reviens | revenons | reviennent |
| décrire (describe) | décris | décrivons | décrivent |
| s'asseoir (sit) | m'assieds | nous asseyons | s'asseyent |` },
      { title: "Verb + infinitive", md: `The 2nd verb stays in the infinitive:

- Je **peux** nager. Il **veut** partir.
- Je **sais** cuisiner. J'**aime** lire.
- Je **vais** manger (near future).
- Je **dois** travailler.` }
    ]
  },
  {
    id: "exam-negation",
    exam: true,
    title: "Negation: every pattern",
    subtitle: "ne ... pas with articles, two verbs, pronouns, reflexives, the imperative",
    color: "purple",
    weeks: [4, 5, 7, 8, 9, 10],
    boxes: [
      { title: "The basic frame", md: `**ne** + conjugated verb + **pas**. **ne → n'** before a vowel or h.

- Je **ne** parle **pas** telugu.
- Je **n'**habite **pas** à Paris.

> **WATCH OUT** Never "je ne pas parle".` },
      { title: "What happens to the article", md: `| Positive | Negative |
| --- | --- |
| un / une / des | → **de / d'** |
| du / de la / de l' | → **de / d'** |
| le / la / les | stays |
| au / du (to, from the) | stays |

- J'ai **une** voiture → Je n'ai pas **de** voiture.
- Je bois **de l'**eau → Je ne bois pas **d'**eau.
- J'aime **le** thé → Je n'aime pas **le** thé.` },
      { title: "Exception: être", md: `After être nothing changes:

- C'est **un** stylo → Ce n'est pas **un** stylo.
- C'est **du** thé → Ce n'est pas **du** thé.
- Ce sont **des** amis → Ce ne sont pas **des** amis.` },
      { title: "Two verbs", md: `ne ... pas around the **first** verb:

- Je **ne** peux **pas** venir.
- Il **n'**aime **pas** acheter **de** voitures.
- Je **ne** vais **pas** manger.` },
      { title: "With little words (me, le, y, en...)", md: `ne + **pronoun** + verb + pas. The pronoun stays glued to the verb:

- Je **ne la** regarde pas.
- Je **ne me** lève pas. (reflexive)
- Je **n'y** vais pas. (y)
- Je **n'en** veux pas. (en)
- Il **ne lui** parle pas.` },
      { title: "Imperative", md: `- Mange ! → **Ne mange pas !**
- Lève-toi ! → **Ne te lève pas !**
- Donne-la ! → **Ne la donne pas !**` },
      { title: "Questions and answers", md: `- Vous **n'**êtes **pas** indien ? / **N'êtes-vous pas** indien ?
- Yes = **Si**, je suis indien.
- No = **Non**, je ne suis pas indien.` },
      { title: "Other negative words", md: `| | |
| --- | --- |
| Il **n'**y a **pas de** pain. | no / not any |
| Il **n'**y a **personne**. | nobody |
| Je **ne** demande **rien**. | nothing |
| Je **ne** fume **jamais**. | never |
| Je **ne** travaille **plus**. | no longer |

jamais and plus: extra, not yet in class.` }
    ]
  },
  {
    id: "exam-word-order",
    exam: true,
    title: "Where does the little word go?",
    subtitle: "me, te, se, le, la, les, lui, leur, y, en · before the verb, except in positive orders",
    color: "teal",
    weeks: [3, 7, 8, 10],
    boxes: [
      { title: "The golden rule", md: `The little word goes **right before the verb it belongs to**:

- Je **me** lève. (reflexive)
- Je **la** regarde. (COD)
- Je **lui** parle. (à + person)
- J'**y** vais. (place)
- J'**en** mange. (some)` },
      { title: "Which word?", md: `| Replaces | Word |
| --- | --- |
| le / la / les + noun | **le, la, les** |
| un, une, du, des + noun | **en** |
| à + person | **lui, leur** |
| à / en / au / chez + place | **y** |
| de + place | **en** |` },
      { title: "Negative", md: `ne + word + verb + pas:

- Je **ne la** regarde **pas**.
- Je **n'y** vais **pas**.
- Je **n'en** ai **pas**.` },
      { title: "Two verbs", md: `Before the **infinitive** (the verb it belongs to):

- Je vais **la** regarder.
- Je veux **le** manger.
- Tu peux **m'**aider ?
- Je ne vais pas **y** aller.` },
      { title: "Positive orders: the only exception", md: `After the verb, with a hyphen; **me → moi, te → toi**:

- Regarde-**la** ! Donne-**le** !
- Regarde-**moi** ! Lève-**toi** !
- Parle-**lui** ! Allons-**y** !

Negative orders go back to normal: **Ne la** regarde pas !` },
      { title: "Questions with inversion", md: `The word stays in front of the verb-pronoun pair:

- **La** regardez-vous ?
- **Y** allez-vous ?
- **En** voulez-vous ?` }
    ]
  },
  {
    id: "exam-verb-prepositions",
    exam: true,
    title: "Verbs + à, de or nothing",
    subtitle: "The small word after the verb decides the pronoun",
    color: "orange",
    weeks: [2, 6, 7, 9, 10],
    boxes: [
      { title: "No preposition (direct)", md: `In English there is a "to/at/for"; in French there isn't:

- **écouter** la radio (listen **to**)
- **regarder** la télé (look **at**)
- **chercher** un ami (look **for**)
- **attendre** le bus (wait **for**)
- **appeler** Jyothy (call)
- **payer** le café (pay **for**)

Pronoun: **le, la, les** → Je **l'**écoute.` },
      { title: "à + person", md: `- **parler à** (talk to)
- **téléphoner à** (phone)
- **demander à** (ask)
- **donner** quelque chose **à** (give to)
- **répondre à** (answer)
- **dire à** (tell)

Pronoun: **lui, leur** → Je **lui** parle.` },
      { title: "à + place or thing", md: `- **aller à** Nice, **habiter à** Nice
- **jouer à** + sport: jouer **au** cricket, **au** foot
- **être à** la maison

Pronoun: **y** → J'**y** vais. J'**y** joue.` },
      { title: "de + ...", md: `- **venir de** (come from): Je viens **d'**Inde.
- **avoir besoin de** (need): J'ai besoin **d'**eau.
- **parler de** (talk about)
- **jouer de** + instrument: jouer **du** piano, **de la** guitare

Pronoun: **en** → J'**en** viens. J'**en** ai besoin.` },
      { title: "Verb + infinitive (no preposition)", md: `aimer, adorer, préférer, détester, pouvoir, vouloir, savoir, aller, devoir + infinitive:

- J'aime **nager**. Je vais **manger**.
- Not "je vais aller pour nager" → **Je vais nager**.` },
      { title: "chez = at / to someone's place", md: `- Je vais **chez** Ravi.
- Il va **chez le** médecin.
- Je suis **chez** moi (at home).` }
    ]
  },
  {
    id: "exam-agreement",
    exam: true,
    title: "Agreement: gender and number everywhere",
    subtitle: "Articles, adjectives, possessives, quel, jobs, nationalities, c'est",
    color: "green",
    weeks: [2, 4, 5, 6, 7, 8, 9],
    boxes: [
      { title: "The 4 boxes", md: `| | Masculine | Feminine |
| --- | --- | --- |
| Singular | **un** petit livre | **une** petit**e** robe |
| Plural | **des** petit**s** livres | **des** petit**es** robes |

Mixed group (even 1 man) → **masculine plural**.` },
      { title: "Everything that agrees", md: `| Word | m. | f. | pl. |
| --- | --- | --- | --- |
| a | un | une | des |
| the | le | la | les |
| some | du | de la | des |
| my | mon | ma | mes |
| which | quel | quelle | quels / quelles |
| this | ce / cet | cette | ces |` },
      { title: "Adjective patterns", md: `| m. | f. |
| --- | --- |
| grand | grand**e** |
| rouge | rouge (no change) |
| indien | indi**enne** |
| bon | bo**nne** |
| blanc | blan**che** |
| beau / bel | **belle** |
| nouveau / nouvel | **nouvelle** |` },
      { title: "Jobs", md: `| m. | f. |
| --- | --- |
| -ien | -**ienne** (musicienne) |
| -eur | -**euse** (chanteuse) |
| -teur | -**trice** (actrice) |
| médecin, professeur | une médecin, une professeur(e) |` },
      { title: "Tricky cases", md: `- **mon** amie, **son** école (mon before a feminine vowel).
- **son / sa** agrees with the thing: Ravi et **sa** sœur.
- **C'est** beau ! (adjective after c'est = masculine).
- **une** heure, et dem**ie** (heure is feminine).
- Nationalities lowercase: elle est **française**.` },
      { title: "Gender clues (most of the time)", md: `- **Feminine**: -tion, -sion, -té, -ette, -ure (la nation, la liberté, la voiture)
- **Masculine**: -age, -ment, -eau, -isme (le fromage, le moment, le bureau)
- Countries in -e are usually feminine: **la** France (but **le** Mexique).` }
    ]
  },
  {
    id: "exam-mistakes",
    exam: true,
    title: "Top mistakes to avoid (weeks 1–10)",
    subtitle: "Say this, not that · quick check before the exam",
    color: "red",
    weeks: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
    boxes: [
      { title: "Articles", md: `| ✗ | ✓ |
| --- | --- |
| Il est un médecin | Il est médecin / C'est un médecin |
| Il est mon père | **C'est** mon père |
| Je n'ai pas une voiture | Je n'ai pas **de** voiture |
| Ce n'est pas de thé | Ce n'est pas **du** thé |
| Il aime de la glace | Il aime **la** glace |
| Je veux du bonbon | Je veux **des** bonbons |
| Nice est belle ville | Nice est **une** belle ville |` },
      { title: "Verbs", md: `| ✗ | ✓ |
| --- | --- |
| je apprends | **j'**apprends |
| nous nous appelons indiens | nous **sommes** indiens |
| je besoin d'eau | **j'ai besoin** d'eau |
| tu dormes | tu **dors** |
| ils finissez | ils **finissent** |
| je vais aller pour nager | je vais **nager** |` },
      { title: "Little words", md: `| ✗ | ✓ |
| --- | --- |
| j'écoute à la radio | j'écoute **la** radio |
| il regarde à l'homme | il regarde **l'**homme |
| jouer le cricket | jouer **au** cricket |
| tu parles aux mes parents | tu parles **à mes** parents |
| je l'achète des légumes | j'achète des légumes / j'**en** achète |` },
      { title: "Word order", md: `| ✗ | ✓ |
| --- | --- |
| je ne pas mange | je **ne** mange **pas** |
| il aime n'acheter pas | il **n'**aime **pas** acheter |
| Habite-Ravi à Nice ? | **Ravi habite-t-il** à Nice ? |
| je regarde la | je **la** regarde |
| ne le lave pas (for Lave-toi !) | **Ne te lave pas** |` },
      { title: "Questions and answers", md: `- Yes to a negative question = **Si**, not oui.
- **Lequel** replaces the noun: not "lequel livre" → **Quel** livre ?
- **Quelle** est ta préférence ? (préférence is f.)
- Time: **Il est** une heure (not c'est).
- **Combien ça coûte ?** (not coûte-ça combien).` },
      { title: "Sounds and spelling", md: `- **u** (tu) ≠ **ou** (tout): round your lips for u.
- **poisson** (fish) ≠ **poison**.
- **mois** (month) ≠ **moins** (less).
- **une sœur**, **une** amie (check the gender).
- **médecin** = doctor, **médecine** = medicine (the subject).` }
    ]
  }
  ];
  window.CHEATSHEETS = EXAM.concat(window.CHEATSHEETS || []);
})();
