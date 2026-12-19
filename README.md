# Notre cahier de français

Weekly French class notes (A1–A2), cleaned up into study notes, with a practice website for the class.

**Website:** https://ravitalize.github.io/frenchlearning/

## What's on the site

- **Home**: start here. Pick a section, read a fun fact, or contact the author on LinkedIn.

- **Notes**: one page per class weekend, with rule boxes, examples, "watch out" traps and a "keep in mind" list of easy slips.
- **Quiz**: the practice questions from each week. Write your answer, compare it with the model answer, then mark yourself. Missed questions come back at the end of the round.
- **Verb drill**: present-tense conjugation practice for the verbs covered so far (être, avoir, aller, venir, -ER, -IR, reflexive verbs...). Accents are checked, and there is an accent keyboard.

- **Conjugations**: every verb from class, plus the syllabus verbs (133 so far) with all its present-tense forms, searchable and filterable by group. Switch on **Pronunciation help** to see how each form sounds, written in **English, Hindi (हिंदी) or Telugu (తెలుగు)** letters. Sounds that don't exist in that language are highlighted and explained.

- **Cheatsheets**: a **Final exam revision** set of 7 cross-week sheets (revision map, all key verbs in one table, negation, word order of little words, verbs + à / de, agreement, top mistakes) that also prints as one pack, plus one-page topic summaries (verb groups and endings, spelling-change verbs, irregular verbs, articles, questions and negation, question words, c'est and qui est-ce, object pronouns, the imperative, telling the time, places, countries and nationalities, pronouns and adjectives, numbers to 1000, prepositions and describing a picture, the oral exam, basics). Each prints on one A4 page or saves as a PDF.

- **Exam prep**: everything for the oral exam (VIVA): model answers for the monologue topics with a timer, the dialogues with a "hide my lines" mode, likely questions with a random picker, read-aloud in French, the verbs to conjugate out loud, and a checklist of the French First Junior syllabus.

It works on phones too. Progress is saved only in your own browser.

## Weeks so far

| Week | Class dates | Topics |
| --- | --- | --- |
| 1 | Oct 4 | Greetings (tu / vous), days and months, alphabet sounds, accents, subject pronouns |
| 2 | Oct 10–11 | Être, s'appeler, habiter (-ER), stressed pronouns, nationality adjectives, c'est |
| 3 | Oct 18 | -ER verbs, -GER / -CER / -YER spelling changes, reflexive verbs |
| 4 | Oct 24–25 | 3 ways to ask questions, ne...pas, un / une / des → de, numbers 0–100 |
| 5 | Oct 31 – Nov 1 | le / la / les, il y a, colour adjectives, countries, avoir, savoir, aller |
| 6 | Nov 7–8 | Job nouns m/f, irregular adjectives, -IR verbs, venir, à / en / au / du with places |
| 7 | Nov 14 | Question words (où, qui, quand, combien, quel...), si, two-verb negation, -RE verbs, prendre, faire, dire, lire, écrire, connaître |
| 8 | Nov 21–22 | Possessive adjectives, vivre, negative questions in 3 styles, the imperative, telling the time |
| 9 | Nov 29 | vouloir and je voudrais, boire, c'est + ..., partitive articles (du, de la, de l', des), the 5 kinds of articles, on = we |
| 10 | Dec 12 | Qu'est-ce que c'est / Qui est-ce, object pronouns (le, la, les...), y, en |

## Adding a new week

1. Add `notes/week-NN.md`, following the same layout as the other weeks. It must end with a `## Practice` list and a `## Answers` list with the same number of items.
2. Run `python3 build.py`. This rebuilds `data/notes.js`, which the site reads.
3. Optional: add new verbs to `data/verbs.js` (with their IPA pronunciation) or, for regular -ER / -IR verbs, just the spoken stem to `data/verbs-regular.js`. Pronunciation in English, Hindi and Telugu is generated from the IPA by `phonetics.js`.
4. Optional: add or update a cheatsheet in `data/cheatsheets.js`.
5. Add an entry to `CHANGELOG.md` and bump the version in the footer of `index.html`.
6. Commit and push. GitHub Pages updates in a minute or two.

See [CHANGELOG.md](CHANGELOG.md) for the history of changes.

## Run it locally

Open `index.html` in a browser. No server or install is needed.

## Corrections

These are student notes. If you spot a mistake, please [open an issue](https://github.com/ravitalize/frenchlearning/issues).
