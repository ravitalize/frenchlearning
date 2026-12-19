// Cheatsheets: compact one-page summaries. Each sheet is a set of boxes;
// each box body is written in the same simple markdown as the weekly notes.
// color: header colour of the sheet (blue, red, green, purple, orange, teal).
window.CHEATSHEETS = [
  {
    id: "present-tense",
    title: "Present tense: the 3 verb groups",
    subtitle: "Le présent de l'indicatif · -ER, -IR, -RE and irregular verbs",
    color: "blue",
    weeks: [2, 3, 6, 7],
    boxes: [
      { title: "How it works", md: `Every verb = **radical** (stem) + **ending**.

1. Take the infinitive: parl**er**, fin**ir**, vend**re**.
2. Remove the last 2 letters → radical: **parl-**, **fin-**, **vend-**.
3. Add the ending that matches the subject.

French verbs fall into **3 groups**.` },
      { title: "Group 1: -ER verbs (1er groupe)", md: `All verbs ending in **-er** except **aller**. About 90% of French verbs.

| Subject | Ending | parler | aimer |
| --- | --- | --- | --- |
| je / j' | **-e** | parle | j'aime |
| tu | **-es** | parles | aimes |
| il / elle / on | **-e** | parle | aime |
| nous | **-ons** | parlons | aimons |
| vous | **-ez** | parlez | aimez |
| ils / elles | **-ent** | parlent | aiment |

> **WATCH OUT** -e, -es, -ent are silent: je parle, tu parles, ils parlent all sound "parl".` },
      { title: "Group 2: -IR verbs (2e groupe)", md: `Verbs in **-ir** whose present participle ends in **-issant** (finissant, choisissant).

| Subject | Ending | finir | choisir |
| --- | --- | --- | --- |
| je | **-is** | finis | choisis |
| tu | **-is** | finis | choisis |
| il / elle / on | **-it** | finit | choisit |
| nous | **-issons** | finissons | choisissons |
| vous | **-issez** | finissez | choisissez |
| ils / elles | **-issent** | finissent | choisissent |

Same: agir, bâtir, grandir, grossir, maigrir, mincir, obéir, punir, réfléchir, remplir, réussir, rougir.` },
      { title: "Group 3: everything else (3e groupe)", md: `Irregular or semi-regular verbs. Learn them one by one.

- **-IR without -iss-**: partir, sortir, dormir, servir, venir, tenir, ouvrir, offrir
- **irregular -RE**: prendre, apprendre, comprendre, faire, dire, lire, écrire, connaître
- **-OIR**: avoir, savoir, pouvoir, vouloir
- **aller** (ends in -er but irregular) and **être**

> **RULE** Test for group 2 vs 3: say the "-ant" form. finir → finissant (group 2). partir → partant (group 3).` },
      { title: "-RE verbs (regular pattern)", md: `Remove **-re**, add **-s, -s, —, -ons, -ez, -ent**.

| Subject | Ending | vendre (to sell) |
| --- | --- | --- |
| je | **-s** | vends |
| tu | **-s** | vends |
| il / elle / on | **—** (nothing) | vend |
| nous | **-ons** | vendons |
| vous | **-ez** | vendez |
| ils / elles | **-ent** | vendent |

Same: attendre (wait), entendre (hear), répondre (answer), perdre (lose), descendre (go down), rendre (give back), défendre (defend).

> **WATCH OUT** The d is silent in the singular (il vend = "vahⁿ") and heard in the plural (ils vendent = "vahⁿd").` },
      { title: "Group 3 patterns from class", md: `| Pattern | je | nous | ils |
| --- | --- | --- | --- |
| partir: drop the consonant in the singular | pars | partons | partent |
| dormir | dors | dormons | dorment |
| ouvrir: uses -ER endings | ouvre | ouvrons | ouvrent |
| venir: ven- → vien- | viens | venons | viennent |
| tenir | tiens | tenons | tiennent |` },
      { title: "Endings at a glance", md: `| | -ER | -IR (2e) | -RE | partir type |
| --- | --- | --- | --- | --- |
| je | -e | -is | -s | -s |
| tu | -es | -is | -s | -s |
| il | -e | -it | — | -t |
| nous | -ons | -issons | -ons | -ons |
| vous | -ez | -issez | -ez | -ez |
| ils | -ent | -issent | -ent | -ent |

> **RULE** nous almost always ends in **-ons** and vous in **-ez**. Exceptions: nous **sommes**, vous **êtes**, vous **faites**, vous **dites**.` }
    ]
  },
  {
    id: "spelling-change",
    title: "-ER verbs that change spelling",
    subtitle: "Verbes en -GER, -CER, -YER, e → è",
    color: "orange",
    weeks: [3, 7],
    boxes: [
      { title: "-GER: nous + e", md: `manger, nager, ranger, bouger, changer, voyager, partager, corriger

Only **nous** changes: add **e** so g stays soft.

je mange · tu manges · il mange · nous **mangeons** · vous mangez · ils mangent` },
      { title: "-CER: nous + ç", md: `commencer, effacer, lancer, placer, prononcer, pincer

Only **nous** changes: c → **ç** so it stays an s sound.

je commence · nous **commençons** · vous commencez` },
      { title: "-YER: y → i", md: `envoyer, nettoyer, essayer, payer, employer, essuyer

**y → i** before a silent ending (je, tu, il, ils). nous and vous keep y.

| | envoyer | payer |
| --- | --- | --- |
| je | envo**i**e | pa**i**e / paye |
| nous | envo**y**ons | pa**y**ons |
| ils | envo**i**ent | pa**i**ent / payent |

-AYER verbs accept both spellings.` },
      { title: "e → è (acheter, lever)", md: `The e gets a grave accent when the ending is silent.

| | acheter | se lever |
| --- | --- | --- |
| je | ach**è**te | me l**è**ve |
| tu | ach**è**tes | te l**è**ves |
| il | ach**è**te | se l**è**ve |
| nous | achetons | nous levons |
| vous | achetez | vous levez |
| ils | ach**è**tent | se l**è**vent |` },
      { title: "-ELER / -ETER: double consonant", md: `**appeler**: je m'appe**ll**e · ils s'appe**ll**ent / nous nous appelons
**jeter**: je je**tt**e · tu je**tt**es · ils je**tt**ent / nous jetons · vous jetez

> **RULE** Silent ending → double consonant. Heard ending (-ons, -ez) → single.` },
      { title: "é → è (préférer)", md: `The last é before the ending becomes è when the ending is silent.

je préf**è**re · tu préf**è**res · il préf**è**re · ils préf**è**rent
nous préférons · vous préférez` },
      { title: "Memory trick: the boot", md: `Draw a boot around je, tu, il, ils (the 4 silent endings). Inside the boot the spelling changes (è, i, ll). Outside the boot (nous, vous) the verb looks like the infinitive.` }
    ]
  },
  {
    id: "irregular",
    title: "Must-know irregular verbs",
    subtitle: "être, avoir, aller, venir, savoir, faire, prendre, dire, pouvoir, vouloir, boire",
    color: "red",
    weeks: [2, 5, 6, 7, 9],
    boxes: [
      { title: "être (to be)", md: `| | |
| --- | --- |
| je suis | nous sommes |
| tu es | vous êtes |
| il est | ils sont |

C'est = it is / this is. Ce sont = these are.` },
      { title: "avoir (to have)", md: `| | |
| --- | --- |
| j'ai | nous avons |
| tu as | vous avez |
| il a | ils ont |

Il y a = there is / there are.` },
      { title: "aller (to go)", md: `| | |
| --- | --- |
| je vais | nous allons |
| tu vas | vous allez |
| il va | ils vont |

aller **à** + place: Je vais à Nice.` },
      { title: "venir (to come)", md: `| | |
| --- | --- |
| je viens | nous venons |
| tu viens | vous venez |
| il vient | ils viennent |

venir **de** + place: Je viens d'Inde.` },
      { title: "savoir (to know)", md: `| | |
| --- | --- |
| je sais | nous savons |
| tu sais | vous savez |
| il sait | ils savent |

Je sais nager = I know how to swim.` },
      { title: "faire (to do, to make)", md: `| | |
| --- | --- |
| je fais | nous faisons |
| tu fais | vous **faites** |
| il fait | ils **font** |

Tu fais quoi ? = What are you doing?` },
      { title: "prendre (to take)", md: `| | |
| --- | --- |
| je prends | nous prenons |
| tu prends | vous prenez |
| il prend | ils pre**nn**ent |

Same: **apprendre** (learn), **comprendre** (understand).` },
      { title: "dire, lire, écrire", md: `| | dire (say) | lire (read) | écrire (write) |
| --- | --- | --- | --- |
| je / j' | dis | lis | écris |
| il | dit | lit | écrit |
| nous | disons | lisons | écrivons |
| vous | **dites** | lisez | écrivez |
| ils | disent | lisent | écrivent |` },
      { title: "pouvoir, vouloir + infinitive", md: `| | pouvoir (can) | vouloir (want) |
| --- | --- | --- |
| je | peux | veux |
| il | peut | veut |
| nous | pouvons | voulons |
| ils | peuvent | veulent |

Je peux **manger**. Il veut **partir**. Polite: **je voudrais** (I would like).` },
      { title: "boire (to drink)", md: `| | |
| --- | --- |
| je bois | nous **buvons** |
| tu bois | vous **buvez** |
| il boit | ils **boivent** |

Polite wish: **je voudrais, tu voudrais, il voudrait, nous voudrions, vous voudriez, ils voudraient**.` },
      { title: "savoir or connaître?", md: `- **savoir**: a fact, or how to do something. Je sais nager. Je sais où il habite.
- **connaître**: a person or a place. Je connais Ravi. Je connais Paris.

je connais · il conna**î**t · nous connaissons · ils connaissent` },
      { title: "Don't mix them up", md: `| | they... | sounds like |
| --- | --- | --- |
| ils **ont** | have | eel-zohⁿ |
| ils **sont** | are | eel sohⁿ |
| ils **vont** | go | eel vohⁿ |
| ils **font** | do (faire) | eel fohⁿ |` }
    ]
  },
  {
    id: "articles",
    title: "Articles: a, the, some, of the",
    subtitle: "un / une / des · le / la / les · du / de la (some) · de · au / du",
    color: "green",
    weeks: [4, 5, 6, 9],
    boxes: [
      { title: "The two kinds", md: `| | Masc. | Fem. | Before vowel | Plural |
| --- | --- | --- | --- | --- |
| a / some (indefinite) | un | une | un / une | des |
| the (definite) | le | la | l' | les |

**un / une / des** = any one. **le / la / les** = a specific one (le livre de Ravi, la voiture BMW).` },
      { title: "Some: partitive articles", md: `For amounts you don't count:

| | |
| --- | --- |
| **du** (m.) | du thé, du pain, du riz |
| **de la** (f.) | de la glace, de la musique |
| **de l'** (vowel) | de l'eau, de l'argent |
| **des** (plural) | des pommes, des bonbons |

un gâteau = a (whole) cake · **du** gâteau = some cake` },
      { title: "In a negative sentence", md: `> **RULE** un / une / des **and** du / de la / de l' → **de** / **d'** after a negative verb.

- J'ai **un** stylo → Je n'ai pas **de** stylo.
- Nous avons **des** amis → Nous n'avons pas **d'**amis.
- Il y a **des** livres → Il n'y a pas **de** livres.
- Je bois **du** thé → Je ne bois pas **de** thé.

> **RULE** le / la / les **never** change: Je n'ai pas **la** voiture noire.` },
      { title: "Exception: être", md: `With être the article stays.

- C'est **un** stylo → Ce n'est pas **un** stylo.
- C'est **du** thé → Ce n'est pas **du** thé.
- Ce sont **des** livres → Ce ne sont pas **des** livres.` },
      { title: "The 5 kinds in the negative", md: `| Kind | Negative |
| --- | --- |
| un, une, des | → de / d' |
| du, de la, de l' (some) | → de / d' |
| le, la, l', les | no change |
| au, à la, à l', aux | no change |
| du, de la, des (from / of the) | no change |

Je mange du riz → pas **de** riz. Je viens du Canada → pas **du** Canada.` },
      { title: "à + article (to, at, in)", md: `| | |
| --- | --- |
| à + le = **au** | Je vais au cinéma. |
| à + la = à la | Je vais à la gare. |
| à + l' = à l' | Je suis à l'hôtel. |
| à + les = **aux** | Je parle aux étudiants. |` },
      { title: "de + article (from, of)", md: `| | |
| --- | --- |
| de + le = **du** | le stylo du garçon |
| de + la = de la | Je viens de la poste. |
| de + l' = de l' | le père de l'enfant |
| de + les = **des** | Je viens des villages. |

Before a name: **de** / **d'**: le livre de Ravi, la voiture d'Aravind.` },
      { title: "Jobs: no article after il est", md: `- Il est **médecin**. Elle est **chanteuse**.
- C'est **un** médecin. C'est **une** chanteuse.

Never "Il est un médecin".` }
    ]
  },
  {
    id: "questions-negation",
    title: "Questions and negation",
    subtitle: "Est-ce que, inversion, ne ... pas, si",
    color: "purple",
    weeks: [4, 5, 7, 8],
    boxes: [
      { title: "3 ways to ask a yes/no question", md: `| Style | Tu parles anglais. |
| --- | --- |
| 1. Voice up (casual) | Tu parles anglais ? |
| 2. Est-ce que | Est-ce que tu parles anglais ? |
| 3. Inversion (formal) | Parles-tu anglais ? |

Est-ce que → **est-ce qu'** before a vowel: Est-ce qu'il est là ?` },
      { title: "Inversion rules", md: `- Verb + hyphen + pronoun: Avez-vous un stylo ?
- Add **-t-** between two vowels: Parle-**t**-elle ? A-**t**-il ? Y a-**t**-il ?
- With a name: name + verb + pronoun: **Ravi habite-t-il** à Nice ?` },
      { title: "ne ... pas", md: `**ne** + verb + **pas**. ne → **n'** before a vowel.

- Je **ne** parle **pas** telugu.
- Je **n'**habite **pas** à Paris.
- Il **ne** peut **pas** venir. (around the first verb)

Speaking casually, French people often drop ne: Je parle pas.` },
      { title: "Answering: oui, non, si", md: `| Question | Yes | No |
| --- | --- | --- |
| Tu parles anglais ? | **Oui**, je parle anglais. | Non, je ne parle pas anglais. |
| Tu **ne** parles **pas** anglais ? | **Si**, je parle anglais. | Non, je ne parle pas anglais. |

**Si** = "yes" to a negative question. Answer with the right person: Il a une voiture ? → Oui, **il a** une voiture.` },
      { title: "Negative questions: 3 styles", md: `| Style | Aren't you Indian? |
| --- | --- |
| Voice up | Vous n'êtes pas indien ? |
| Est-ce que | Est-ce que vous n'êtes pas indien ? |
| Inversion | **N'êtes-vous pas** indien ? |

Answer: **Si**, je suis indien. / **Non**, je ne suis pas indien.` },
      { title: "Two verbs: ne ... pas", md: `Only the first verb is conjugated; the second stays in the infinitive. ne ... pas goes around the **first** verb.

- Je **ne** peux **pas** manger **de** gâteau.
- Il **n'**aime **pas** acheter **les** voitures Volvo.

un / une / des → de still applies; le / la / les stay.` },
      { title: "Question words", md: `Où ? Qui ? Quand ? Comment ? Pourquoi ? Combien ? Quel ? Qu'est-ce que ?

The full list is on the **Question words** cheatsheet.` }
    ]
  },
  {
    id: "question-words",
    title: "Question words",
    subtitle: "Où, qui, quand, combien, comment, pourquoi, quel, qu'est-ce que",
    color: "teal",
    weeks: [7],
    boxes: [
      { title: "The words", md: `| | |
| --- | --- |
| Où ? | Where? |
| D'où ? | From where? |
| Qui ? | Who? |
| À qui / avec qui / pour qui ? | To / with / for whom? |
| Quand ? | When? |
| À quelle heure ? | At what time? |
| Combien ? | How much? |
| Combien de + noun ? | How many? |
| Comment ? | How? |
| Pourquoi ? → Parce que | Why? → Because |
| Quel / quelle ? | Which? What? |
| Qu'est-ce que ? | What? |` },
      { title: "4 ways to place them", md: `| Style | Where do you live? |
| --- | --- |
| Casual: at the end | Vous habitez **où** ? |
| At the start | **Où** vous habitez ? |
| With est-ce que | **Où est-ce que** vous habitez ? |
| Formal: inversion | **Où** habitez-vous ? |` },
      { title: "Quel agrees with the noun", md: `| | m. | f. |
| --- | --- | --- |
| sing. | quel livre | quelle robe |
| plural | quels livres | quelles robes |

All sound the same: **kel**.
- Quel + noun: **Quelle heure** est-il ?
- Quel + être: **Quel est** ton nom ? **Quelles sont** tes langues ?
- Which one? **Lequel / laquelle** (replaces the noun): Laquelle tu achètes ?` },
      { title: "What? 4 options", md: `- **Qu'est-ce que** + statement: Qu'est-ce que tu manges ?
- **Que** + inversion: Que veux-tu ?
- **Quoi** at the end (casual): Tu fais quoi ?
- **Quel** + noun: Quelle langue tu parles ?

> **WATCH OUT** Qu'est-ce que = what? (answer: a thing). Est-ce que = yes/no?` },
      { title: "How much, how many", md: `- **Combien** ça coûte ? / Ça coûte **combien** ? → Ça fait 5 euros.
- **Combien de** langues tu parles ?
- **Combien d'**enfants avez-vous ? (d' before a vowel)` },
      { title: "Handy questions", md: `| | |
| --- | --- |
| Comment tu t'appelles ? | What's your name? |
| Comment ça va ? | How are you? |
| Quelle heure est-il ? | What time is it? |
| Qu'est-ce que c'est ? | What is it? |
| Où sont les toilettes ? | Where are the toilets? |
| Qui est-ce ? | Who is it? |
| Tu viens d'où ? | Where are you from? |` }
    ]
  },
  {
    id: "cest-on",
    title: "C'est, qui est-ce, ce sont and on",
    subtitle: "Qu'est-ce que c'est ? Qui est-ce ? · this is, these are · on = we",
    color: "purple",
    weeks: [2, 9, 10],
    boxes: [
      { title: "What is it? Who is it?", md: `| Question | For | Answer |
| --- | --- | --- |
| **Qu'est-ce que c'est ?** | things | C'est **un** cadeau. C'est **une** robe. |
| **Qui est-ce ?** | people | C'est **mon** ami. C'est **ma** mère. |
| **Qui c'est ?** / **C'est qui ?** | people (casual) | C'est mon père. |

- quelque chose = something · quelqu'un = someone
- Plural: **Ce sont** mes amis.
- With mon / ma / un: **C'est** mon père (not "il est mon père").` },
      { title: "C'est + ...", md: `| + | Example |
| --- | --- |
| article + noun | C'est **un** stylo. C'est **la** voiture Tata. |
| stressed pronoun | C'est **moi**. C'est **lui**. |
| question word | C'est **qui** ? C'est **où** ? C'est **combien** ? C'est **quoi** ? |
| number / price | C'est **cinq euros**. |
| adjective / adverb | C'est **facile**. C'est **loin**. |

Plural: **Ce sont** des livres. Negative: **Ce n'est pas**, **Ce ne sont pas**.` },
      { title: "Adjective after c'est", md: `Always **masculine singular**:

- La France ? C'est **beau** !
- Les maths ? C'est **difficile**.` },
      { title: "C'est moi qui ...", md: `The verb after **qui** matches the pronoun:

- C'est **moi** qui **donne**.
- C'est **toi** qui **poses** la question ?
- C'est **nous** qui **parlons**.
- C'est **eux** qui **paient**.` },
      { title: "C'est or il est?", md: `- **C'est** + article + noun: C'est **un** médecin.
- **Il est** + job / nationality, no article: Il est médecin. Il est indien.
- Time: **Il est** trois heures (never c'est).` },
      { title: "On = we (spoken)", md: `**on** + the **il** form of the verb:

| nous | on |
| --- | --- |
| nous mangeons | on mange |
| nous finissons | on finit |
| nous allons | on va |
| nous avons | on a |
| nous sommes | on est |

Also "people / one": On parle français au Québec.` }
    ]
  },
  {
    id: "object-pronouns",
    title: "Object pronouns: le, la, les, y, en",
    subtitle: "Je la regarde. J'y vais. J'en mange. Stop repeating the noun",
    color: "orange",
    weeks: [10],
    boxes: [
      { title: "Which one?", md: `| Replaces | Pronoun | Example |
| --- | --- | --- |
| thing / person right after the verb (COD) | **le, la, l', les** | Je regarde la télé → Je **la** regarde. |
| me, you, us (COD) | **me, te, nous, vous** | Tu **m'**écoutes ? Je **vous** invite. |
| à + person (COI) | **lui, leur** | Je parle à Ravi → Je **lui** parle. |
| a place / à + thing | **y** | Je vais au Japon → J'**y** vais. |
| du, de la, des + noun / de + place | **en** | Je mange du riz → J'**en** mange. |` },
      { title: "COD: direct object", md: `Ask **qui ? / quoi ?** after the verb: Je regarde **quoi** ? → la télé.

| | singular | plural |
| --- | --- | --- |
| 1st | **me / m'** (me) | **nous** (us) |
| 2nd | **te / t'** (you) | **vous** (you) |
| 3rd m. | **le / l'** (him, it) | **les** (them) |
| 3rd f. | **la / l'** (her, it) | **les** (them) |

Gender and number of the noun: le prof → **le**, la robe → **la**, les photos → **les**.` },
      { title: "Where does it go?", md: `**Before the verb**, never after it.

| | Example |
| --- | --- |
| Positive | Je **la** regarde. J'**y** vais. |
| Negative | Je **ne la** regarde **pas**. Je **n'y** vais **pas**. |
| Two verbs | Il va **les** laver. Je veux **le** manger. |
| Question | Tu **l'**as ? Vous **y** allez ? |
| Imperative (yes) | Regarde-**la** ! Vas-**y** ! |

je + y = **j'y** · je + en = **j'en** · ne + y = **n'y**` },
      { title: "Y = there", md: `à / au / en / chez / dans + place → **y**

- Tu vas au Japon ? Oui, j'**y** vais. Non, je **n'y** vais pas.
- Elle habite en France ? Oui, elle **y** habite.
- Vous allez chez Ravi ? Oui, on **y** va.
- Vous n'habitez pas en Inde ? **Si**, j'**y** habite.
- jouer **au** cricket → J'**y** joue.

**On y va !** = Let's go!` },
      { title: "En = some, of it", md: `du / de la / de l' / des / pas de + noun → **en**

- Vous mangez du riz ? Oui, j'**en** mange. Non, je **n'en** mange pas.
- Tu veux du café ? Non, je **n'en** veux pas.
- Vous avez une voiture ? Oui, j'**en** ai **une**.
- Vous venez du Japon ? Oui, j'**en** viens.` },
      { title: "le or en?", md: `> **RULE** **the** thing (le, la, les, mon, ce...) → **le / la / les**. **some / a / any** (du, un, des, pas de) → **en**.

| Question | Answer |
| --- | --- |
| Tu manges **le** gâteau ? | Oui, je **le** mange. |
| Tu manges **du** gâteau ? | Oui, j'**en** mange. |
| Tu as **mon** stylo ? | Oui, je **l'**ai. |
| Tu as **un** stylo ? | Oui, j'**en** ai un. |` }
    ]
  },
  {
    id: "imperative",
    title: "The imperative",
    subtitle: "Parle ! Finissons ! Vendez ! Lève-toi ! Orders, requests and advice",
    color: "orange",
    weeks: [8],
    boxes: [
      { title: "How to make it", md: `Only 3 persons: **tu, nous, vous**. Take the present tense and drop the subject.

- tu finis → **Finis !**
- nous parlons → **Parlons !** (let's speak)
- vous vendez → **Vendez !**

> **RULE** **-ER verbs** (and aller, ouvrir, offrir) drop the **s** in the tu form: tu parles → **Parle !** tu vas → **Va !**` },
      { title: "Regular verbs", md: `| | parler | finir | vendre |
| --- | --- | --- | --- |
| tu | parle | finis | vends |
| nous | parlons | finissons | vendons |
| vous | parlez | finissez | vendez |

Spelling changes stay: **Mangeons ! Commençons ! Achète !**` },
      { title: "Negative", md: `**ne** + verb + **pas**:

- Ne mange pas ! · N'achetez pas !
- Ne finissons pas ! · Ne va pas !` },
      { title: "Irregular imperatives", md: `| | tu | nous | vous |
| --- | --- | --- | --- |
| être | sois | soyons | soyez |
| avoir | aie | ayons | ayez |
| savoir | sache | sachons | sachez |
| vouloir | veuille | veuillons | veuillez |
| aller | va | allons | allez |

**Veuillez** + infinitive = very polite please. **Vas-y !** (the s comes back before y)` },
      { title: "Reflexive verbs", md: `| | Positive | Negative |
| --- | --- | --- |
| tu | Lève-**toi** ! | Ne **te** lève pas ! |
| nous | Levons-nous ! | Ne nous levons pas ! |
| vous | Levez-vous ! | Ne vous levez pas ! |

Positive: pronoun **after**, with a hyphen, te → **toi**. Negative: pronoun **before**.` },
      { title: "With object pronouns", md: `| Positive | Negative |
| --- | --- |
| Donne-**la** ! | Ne **la** donne pas ! |
| Regarde-**le** ! | Ne **le** regarde pas ! |
| Regarde-**moi** ! | Ne **me** regarde pas ! |
| Parle-**lui** ! | Ne **lui** parle pas ! |
| Demande-**leur** ! | Ne **leur** demande rien ! |` }
    ]
  },
  {
    id: "time",
    title: "Telling the time",
    subtitle: "Quelle heure est-il ? Il est...",
    color: "green",
    weeks: [8],
    boxes: [
      { title: "Asking and answering", md: `- **Quelle heure est-il ?** (casual: Il est quelle heure ?)
- **Il est** une heure. (singular)
- Il est deux **heures**. (plural from 2)
- **midi** = 12:00 · **minuit** = 00:00
- **À quelle heure ...?** = At what time...?` },
      { title: "Minutes", md: `| | |
| --- | --- |
| 2:10 | deux heures dix |
| 4:15 | quatre heures **et quart** |
| 4:30 | quatre heures **et demie** |
| 3:40 | quatre heures **moins vingt** |
| 3:45 | quatre heures **moins le quart** |
| 2:55 | trois heures **moins cinq** |

From :35 on, count back from the next hour with **moins**.` },
      { title: "AM / PM", md: `12-hour style adds a part of the day:

- 6 AM = six heures **du matin**
- 3 PM = trois heures **de l'après-midi**
- 7 PM = sept heures **du soir**` },
      { title: "24-hour clock (timetables, offices)", md: `| | |
| --- | --- |
| 13:00 | treize heures |
| 15:00 | quinze heures |
| 16:30 | seize heures **trente** |
| 19:00 | dix-neuf heures |
| 21:00 | vingt et **une** heures |
| 23:10 | vingt-trois heures dix |

With the 24-hour clock, say the minutes as numbers: seize heures trente (not "et demie").` },
      { title: "Watch out", md: `- heure is feminine: **une** heure, vingt et **une** heures, et dem**ie**.
- Always **Il est** ... (not "C'est une heure").
- h = heures in writing: **16h30**.` }
    ]
  },
  {
    id: "places",
    title: "Going to and coming from places",
    subtitle: "à, en, au, aux · de, d', du, des",
    color: "teal",
    weeks: [6, 10],
    boxes: [
      { title: "Cities and countries", md: `| Place | to / in | from |
| --- | --- | --- |
| City | **à** Paris | **de** Paris / **d'**Hyderabad |
| Feminine country (-e) | **en** France | **de** France |
| Country starting with a vowel | **en** Inde | **d'**Inde |
| Masculine country | **au** Canada | **du** Canada |
| Plural country | **aux** États-Unis | **des** États-Unis |` },
      { title: "Country genders", md: `- **Feminine** (usually end in -e): la France, l'Inde, la Chine, l'Italie, l'Allemagne, l'Espagne, la Belgique, la Suisse
- **Masculine**: le Canada, le Japon, le Portugal, le Luxembourg, le Maroc, le Mexique (exception!)
- **Plural**: les États-Unis, les Pays-Bas, les Maldives` },
      { title: "Other places", md: `| to / at | from |
| --- | --- |
| au café, au cinéma, au village | du café, du cinéma |
| à la gare, à la banque | de la gare, de la banque |
| à l'hôtel, à l'hôpital | de l'hôtel, de l'hôpital |
| aux villes | des villes |` },
      { title: "Verbs to use with them", md: `- **aller à**: Je vais à Nice.
- **venir de**: Je viens d'Inde.
- **habiter à / en**: J'habite à Nice, en France.
- **être à / en**: Je suis au Canada.
- **chez** + person: Je vais chez Ravi (to Ravi's place).` },
      { title: "Don't repeat the place: y and en", md: `- **y** = (to / in) there: Tu vas **à Paris** ? Oui, j'**y** vais.
- **en** = from there: Tu viens **du Japon** ? Oui, j'**en** viens.

See the **Object pronouns** sheet.` }
    ]
  },
  {
    id: "nationalities",
    title: "Countries, nationalities and languages",
    subtitle: "Je suis indien(ne) · Je viens d'Inde · Je parle hindi",
    color: "teal",
    weeks: [2, 5, 6],
    boxes: [
      { title: "4 rules", md: `1. A nationality is an **adjective**: it agrees (indien, indienne, indiens, indiennes).
2. It takes a **small letter**: il est **f**rançais. The country takes a capital: la **F**rance.
3. **No article** after il est / je suis: Je suis indien (not "un indien").
4. A language is **masculine** and lowercase: **le** français, **l'**anglais.` },
      { title: "Feminine patterns", md: `| Pattern | m. | f. |
| --- | --- | --- |
| + e | français, allemand | français**e**, allemand**e** |
| -ien → -ienne | indien, canadien | indi**enne**, canadi**enne** |
| ends in -e: same | belge, suisse, russe | belge, suisse, russe |
| irregular | grec, turc | grec**que**, tur**que** |

Plural: + **s** (indiens, indiennes). Ends in -s: no change in m. pl. (ils sont français). Mixed group → masculine: Ravi et Rani sont **indiens**.` },
      { title: "Countries and nationalities", md: `| Country | il | elle |
| --- | --- | --- |
| **l'**Inde (f) | indien | indienne |
| **la** France | français | française |
| **la** Belgique | belge | belge |
| **la** Suisse | suisse | suisse |
| **le** Canada | canadien | canadienne |
| **le** Luxembourg | luxembourgeois | luxembourgeoise |
| **l'**Angleterre (f) | anglais | anglaise |
| **les** États-Unis | américain | américaine |
| **l'**Allemagne (f) | allemand | allemande |
| **l'**Italie (f) | italien | italienne |
| **l'**Espagne (f) | espagnol | espagnole |
| **le** Portugal | portugais | portugaise |
| **le** Mexique | mexicain | mexicaine |
| **le** Maroc | marocain | marocaine |
| **la** Chine | chinois | chinoise |
| **le** Japon | japonais | japonaise |
| **la** Russie | russe | russe |
| **la** Grèce | grec | grecque |
| **la** Turquie | turc | turque |
| **les** Pays-Bas | néerlandais | néerlandaise |` },
      { title: "Languages", md: `> **RULE** The language is usually the **masculine** nationality with **le / l'**: le français, l'anglais, l'italien, le chinois, le japonais, le grec.

Exceptions to learn:
- Inde → **le hindi, le telugu, le tamoul, l'ourdou**...
- États-Unis, Angleterre → **l'anglais**
- Mexique → **l'espagnol**; Maroc → **l'arabe**, le français
- Belgique, Suisse, Canada, Luxembourg → **le français** (and others)` },
      { title: "Say where you're from", md: `- Je suis **indien / indienne**. (nationality)
- Je viens **d'**Inde. Il vient **du** Canada. Elle vient **des** États-Unis.
- J'habite **en** France, **à** Nice. (to / in: **en** f., **au** m., **aux** pl.)
- Je parle **hindi**, **telugu** et **anglais**.` },
      { title: "Language: with or without le?", md: `- **parler** + language: usually **no article**: Je parle français.
- Other verbs: **le / l'**: J'apprends **le** français. J'aime **l'**anglais. Le français est difficile.
` },
      { title: "Watch out", md: `- Adjective = small letter: il est **i**ndien. Noun for the people = capital: **les Indiens**, **un Français**.
- **C'est un Indien** (noun, capital) / **Il est indien** (adjective, small letter).
- Nationality ≠ s'appeler: Nous **sommes** indiens (not "nous nous appelons indiens").
- le Mexique and le Cambodge end in -e but are masculine.` }
    ]
  },
  {
    id: "pronouns-adjectives",
    title: "Pronouns and adjectives",
    subtitle: "je / moi / me · possessives · agreement · nationalities",
    color: "blue",
    weeks: [1, 2, 3, 5, 6, 8],
    boxes: [
      { title: "The 3 pronoun sets", md: `| Subject | Stressed | Reflexive |
| --- | --- | --- |
| je | moi | me |
| tu | toi | te |
| il | lui | se |
| elle | elle | se |
| nous | nous | nous |
| vous | vous | vous |
| ils | eux | se |
| elles | elles | se |` },
      { title: "Possessive adjectives", md: `| | m. | f. | pl. |
| --- | --- | --- | --- |
| my | mon | ma | mes |
| your (tu) | ton | ta | tes |
| his / her | son | sa | ses |
| our | notre | notre | nos |
| your (vous) | votre | votre | vos |
| their | leur | leur | leurs |

> **RULE** Agree with the **thing owned**: Ravi parle avec **sa** sœur. son / sa = his **or** her.

> **RULE** **mon / ton / son** before a feminine vowel: **mon** amie, **son** école.` },
      { title: "When to use stressed pronouns", md: `1. For emphasis: **Moi**, je m'appelle Ravi.
2. After a preposition: avec **moi**, sans **toi**, chez **lui**, après **eux**.
3. After c'est: C'est **moi**.` },
      { title: "Adjective agreement", md: `| | Masc. | Fem. |
| --- | --- | --- |
| Singular | grand | grand**e** |
| Plural | grand**s** | grand**es** |

- Ends in -e: no change in feminine (rouge, belge, suisse).
- Ends in -s: no change in masc. plural (français, gris).
- Mixed group → masculine plural.` },
      { title: "Feminine patterns", md: `| Masc. → Fem. | Example |
| --- | --- |
| -ien → -ienne | indien → indienne |
| -on → -onne | bon → bonne |
| -eur → -euse | chanteur → chanteuse |
| -teur → -trice | acteur → actrice |
| -c → -che / -que | blanc → blanche, grec → grecque |
| -x → -se | roux → rousse |` },
      { title: "Irregular adjectives", md: `| m. | m. before vowel | f. | m. pl. |
| --- | --- | --- | --- |
| beau | bel | belle | beaux |
| nouveau | nouvel | nouvelle | nouveaux |

un **bel** homme, un **nouvel** étudiant.` },
      { title: "Position", md: `- Most adjectives go **after** the noun: une voiture **noire**.
- Short common ones go **before**: un **bon** livre, un **beau** jardin, une **nouvelle** idée, un **grand** homme.` }
    ]
  },
  {
    id: "numbers",
    title: "Numbers 0–1000 and ordinals",
    subtitle: "Les nombres cardinaux et ordinaux · cent, mille",
    color: "green",
    weeks: [4],
    boxes: [
      { title: "0–20", md: `0 zéro · 1 un · 2 deux · 3 trois · 4 quatre · 5 cinq · 6 six · 7 sept · 8 huit · 9 neuf · 10 dix
11 onze · 12 douze · 13 treize · 14 quatorze · 15 quinze · 16 seize · 17 dix-sept · 18 dix-huit · 19 dix-neuf · 20 vingt` },
      { title: "Tens", md: `| | | |
| --- | --- | --- |
| 20 vingt | 30 trente | 40 quarante |
| 50 cinquante | 60 soixante | 70 soixante-dix |
| 80 quatre-vingts | 90 quatre-vingt-dix | 100 cent |` },
      { title: "Building numbers", md: `- 21, 31, 41, 51, 61: **et un** (vingt et un)
- 71: soixante **et onze**
- Others: hyphen (vingt-deux, quarante-cinq)
- 81: quatre-vingt-un (no et, no s)
- 70–79 = 60 + 10–19: soixante-quinze = 75
- 90–99 = 80 + 10–19: quatre-vingt-seize = 96` },
      { title: "100 to 1000", md: `| | | |
| --- | --- | --- |
| 100 cent | 101 cent un | 110 cent dix |
| 200 deux **cents** | 201 deux **cent** un | 250 deux cent cinquante |
| 300 trois cents | 480 quatre cent quatre-vingts | 500 cinq cents |
| 999 neuf cent quatre-vingt-dix-neuf | 1000 **mille** | 2026 deux mille vingt-six |

> **RULE** **cents** takes an s only when nothing follows: deux cent**s**, but deux cent un. **mille** never takes an s: deux mille. No "un" before cent or mille: **cent** euros, **mille** roupies.` },
      { title: "Prices and phone numbers", md: `- C'est combien ? C'est **trois cent cinquante** roupies.
- Ça fait **douze euros cinquante** (12,50 €).
- Phone numbers go in pairs: 06 12 34 56 78 = zéro six, douze, trente-quatre, cinquante-six, soixante-dix-huit.
- Years: **deux mille vingt-six**. 1999 = mille neuf cent quatre-vingt-dix-neuf.` },
      { title: "Ordinals (1st, 2nd...)", md: `Number + **-ième**: deux → deuxième, trois → troisième.

- 1st = premier / première
- drop final e: quatre → quatrième
- cinq → cinquième, neuf → neuvième
- 21st = vingt et unième, 80th = quatre-vingtième` }
    ]
  },
  {
    id: "prepositions",
    title: "Prepositions and describing a picture",
    subtitle: "dans, sur, sous, devant, à côté de... · Décrivez cette image !",
    color: "teal",
    weeks: [6, 10],
    boxes: [
      { title: "Where is it?", md: `| French | English | Example |
| --- | --- | --- |
| **dans** | in | Le chat est **dans** la boîte. |
| **sur** | on | Le livre est **sur** la table. |
| **sous** | under | Le chien est **sous** la table. |
| **devant** | in front of | La voiture est **devant** la maison. |
| **derrière** | behind | Le jardin est **derrière** la maison. |
| **entre** | between | Je suis **entre** Ravi et Rani. |
| **à côté de** | next to | La banque est **à côté de** la gare. |
| **en face de** | opposite | Le café est **en face de** l'école. |
| **près de / loin de** | near / far from | J'habite **près de** la mer. |
| **au milieu de** | in the middle of | Il y a un arbre **au milieu du** parc. |
| **à gauche de / à droite de** | left / right of | La fille est **à droite de** sa mère. |` },
      { title: "de + le = du", md: `Prepositions ending in **de** contract like the articles:

- à côté **du** parc (de + le)
- près **de la** gare
- en face **de l'**hôtel
- loin **des** magasins (de + les)` },
      { title: "Other everyday prepositions", md: `- **avec** (with): Je vais au cinéma **avec** mon ami.
- **sans** (without): un café **sans** sucre.
- **pour** (for): un cadeau **pour** ma mère.
- **chez** (at / to someone's place): Je dîne **chez** Ravi.
- **à, en, au, aux** (to, in): à Paris, en France, au Japon.
- **de** (from, of): Je viens **de** Delhi. Le livre **de** Ravi.` },
      { title: "Décrivez cette image ! (5 steps)", md: `1. **What is it?** Sur l'image, il y a une famille / deux amis / un marché.
2. **Where?** Ils sont dans un parc / au restaurant / à la maison.
3. **Who and what do they look like?** À gauche, il y a un homme. Il est grand. Il porte une chemise bleue.
4. **What are they doing?** Ils mangent. La fille joue. Le père lit le journal.
5. **Your opinion.** C'est une belle image. Ils sont contents. J'aime cette image parce que...` },
      { title: "Picture phrases", md: `- Sur l'image / Sur la photo, il y a...
- Au premier plan (in front) · Au fond (at the back)
- À gauche · À droite · Au milieu · En haut · En bas
- Il porte / Elle porte (wears) + colour: une robe rouge
- Il fait beau (nice weather) · Il pleut (it's raining)
- Ils ont l'air heureux (they look happy)` }
    ]
  },
  {
    id: "viva",
    title: "VIVA: oral exam survival kit",
    subtitle: "Monologue starters, dialogue lines and lifesaver phrases",
    color: "red",
    weeks: [1, 2, 5, 7, 8, 9, 10],
    boxes: [
      { title: "The VIVA in one line", md: `**20 points**: Lecture (reading) **5** · Monologue **7.5** · Dialogues **7.5**, plus 2–3 verbs to conjugate out loud.

Open the **Exam prep** tab for model answers, a timer and a random question picker.` },
      { title: "Lifesavers", md: `- Pouvez-vous répéter, s'il vous plaît ? (Can you repeat?)
- Je ne comprends pas. (I don't understand.)
- Plus lentement, s'il vous plaît. (More slowly.)
- Comment dit-on ... en français ? (How do you say...?)
- Euh... / Alors... / Bon... (Um / So / Well: buys time)
- C'est tout. Merci ! (That's all. Thank you!)` },
      { title: "Présentez-vous !", md: `Je m'appelle... · J'ai ... ans. · Je suis indien / indienne. · J'habite à ... en Inde. · Je suis ingénieur / étudiant(e). · Je parle hindi, anglais et un peu français. · J'aime... · J'apprends le français parce que...` },
      { title: "Ma famille · Mon ami(e)", md: `- Dans ma famille, il y a ... personnes.
- Mon père s'appelle... Il est médecin.
- Ma mère est... Elle aime...
- J'ai un frère et une sœur. / Je n'ai pas de frère.
- Mon ami s'appelle... Il a ... ans. Il est grand et sympa. Nous jouons au cricket ensemble.` },
      { title: "Ma journée", md: `Le matin, **je me réveille** à 6 h. Je me lève, je prends une douche et je prends le petit-déjeuner. **Ensuite**, je vais au bureau. À midi, je déjeune. **L'après-midi**, je travaille. Le soir, je rentre, je dîne et je regarde la télé. Je me couche à 23 h.

Linking words: d'abord, ensuite, après, puis, enfin.` },
      { title: "Dialogue lines", md: `| Situation | Key lines |
| --- | --- |
| Market | Je voudrais un kilo de tomates. · C'est combien ? · Et avec ça ? · Ça fait 5 euros. |
| Restaurant | Une table pour deux. · La carte, s'il vous plaît. · Comme plat, je voudrais... · L'addition, s'il vous plaît. |
| Invitation | Tu es libre samedi ? · Je t'invite à dîner chez moi. · Avec plaisir ! · À quelle heure ? |
| What / who | Qu'est-ce que c'est ? C'est un livre. · Qui est-ce ? C'est mon frère. |` },
      { title: "Conjugating out loud", md: `- Say the pronoun every time: **je** suis, **tu** es, **il** est...
- Liaison with z: nous‿**z**avons, vous‿**z**êtes, ils‿**z**ont, elles‿**z**aiment.
- ils sont (s) ≠ ils ont (z). ils font, ils vont.
- -ent is silent: ils parlent = "il parl".` }
    ]
  },
  {
    id: "basics",
    title: "Survival basics",
    subtitle: "Greetings, politeness, days, months, accents",
    color: "red",
    weeks: [1],
    boxes: [
      { title: "Hello and goodbye", md: `| Hello | Goodbye |
| --- | --- |
| Bonjour (day) | Bonne journée |
| Bonsoir (evening) | Bonne soirée / Bonne nuit |
| Salut (friends) | Salut / À plus |
| | Au revoir / À bientôt / À demain |` },
      { title: "Tu or vous?", md: `| | vous | tu |
| --- | --- | --- |
| Please | s'il vous plaît | s'il te plaît |
| Excuse me | excusez-moi | excuse-moi |
| How are you? | Comment allez-vous ? | Ça va ? |
| Your name? | Comment vous appelez-vous ? | Tu t'appelles comment ? |

Not sure? Use **vous**.` },
      { title: "Days and months", md: `No capital letters in French.

lundi · mardi · mercredi · jeudi · vendredi · samedi · dimanche

janvier · février · mars · avril · mai · juin · juillet · août · septembre · octobre · novembre · décembre

Date: **samedi 14 novembre**.` },
      { title: "The 5 accents", md: `| | Example | Effect |
| --- | --- | --- |
| é | café | "ay" |
| è à ù | père, là, où | open e / tells words apart |
| ç | garçon | c = s before a, o, u |
| â ê î ô û | forêt, hôpital | often a lost s (forest, hospital) |
| ë ï | Noël, maïs | say both vowels |` },
      { title: "Sound rules", md: `- Final consonants are usually silent: Paris, vous.
- -ent at the end of a verb is silent.
- h is silent: hôtel = o-tel.
- Liaison: vous‿avez = voo-z-avay.
- je → j' before a vowel: j'aime, j'habite.` }
    ]
  }
];
