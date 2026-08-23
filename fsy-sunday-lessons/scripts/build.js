#!/usr/bin/env node
/**
 * Regenerates lessons/*.md and assets/chapters-data.js from data/chapters.json.
 * data/chapters.json is the single source of truth — edit that, then run this.
 *
 *   node scripts/build.js
 */
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const data = JSON.parse(fs.readFileSync(path.join(root, 'data', 'chapters.json'), 'utf8'));
const { curriculum, chapters } = data;

const chapterUrl = (slug) =>
  `https://www.churchofjesuschrist.org/study/manual/for-the-strength-of-youth/${slug}?lang=eng`;

const bullets = (items) => items.map((i) => `- ${i}`).join('\n');
const numbered = (items) => items.map((i, n) => `${n + 1}. ${i}`).join('\n');

const M = curriculum.method;

const patternTable = () =>
  `| Time | Segment |\n|------|---------|\n` +
  M.pattern.map((p) => `| ${p[0]} | ${p[1]} |`).join('\n');

function sealBlock(who, hero) {
  return `**${who} — ${hero.name}** · ${hero.reference}

${hero.why}

- **S — Scene:** What is happening in ${hero.reference}?
- **E — Empathize:** How would you feel if you were ${hero.name} in that moment?
- **A — About the Savior:** What does this teach you about Jesus Christ?
- **L — Live it:** What will you do this week as a result?`;
}

function lessonMarkdown(ch) {
  const qa = ch.questionsAndAnswers.length
    ? `\n### "What about ...?" questions in this chapter\n\nThe guide answers these directly. Read them before you teach — one of them is probably\nalready on someone's mind, and any one of them can carry a whole mid-month Sunday.\n\n${bullets(ch.questionsAndAnswers)}\n`
    : '';

  const qaPick = ch.questionsAndAnswers.length
    ? `Take one "What about ...?" question — ${ch.questionsAndAnswers.map((q) => `*${q}*`).join(' / ')} — and run it through SEAL against a scripture that answers it.`
    : `Take a question the class is actually asking and run it through SEAL against a scripture that answers it.`;

  return `# ${ch.month} — Chapter ${ch.number}

## ${ch.title}

**Scripture anchor:** ${ch.scripture}
**Read the chapter:** [For the Strength of Youth, chapter ${ch.number}](${chapterUrl(ch.slug)})

---

## Start with the objective, not the content

> ${M.objectiveQuestion}

**${M.objectiveStem}**

> ${ch.objective}

Compare the two forms before you write your own:

| | |
|---|---|
| **Weak** | "${M.objectiveWeakExample}" |
| **Strong** | "${M.objectiveStrongExample}" |

A weak objective names material to cover. A strong one names something to feel and one thing to
do this week. If your objective is a topic, rewrite it before you plan anything else.

---

## The pattern for ${curriculum.format.blockMinutes} minutes

${patternTable()}

Every run sheet below is this pattern. Note the middle: **2–4 strong questions**, not ten
adequate ones. Fifteen minutes divided by four questions is under four minutes each — and a
question worth asking takes longer than that to answer well.

---

## SEAL — one repeatable engine for discussion

${M.seal.map((s) => `- **${s[0]} — ${s[1]}:** ${s[2]}`).join('\n')}

> **${M.sealWarning}**

SEAL works on any scripture passage, which is what makes it worth memorizing: you never again
have to invent a discussion structure on Saturday night. Scene grounds them, Empathize moves it
from the page to the heart, About the Savior makes it doctrine rather than a story, and Live it
turns it into a choice.

---

## The chapter in one page

### Eternal truths

${bullets(ch.eternalTruths)}

### Invitations

${bullets(ch.invitations)}

### Promised blessings

${bullets(ch.promisedBlessings)}
${qa}
---

## Fast Sunday — the anchor lesson

Introduces the month. Everything else this month refers back to it.

${patternTable()}

### 2–3 min · Welcome & focus on one doctrine

Pick **one** eternal truth and name it out loud as the doctrine for today:

${bullets(ch.eternalTruths)}

**One truth taught well beats all of them mentioned in passing.** Choose before Sunday; don't
decide in the room. Everything for the next fifteen minutes serves the one you picked.

### 15–18 min · Scripture-centered discussion

Read **${ch.scripture}** and run SEAL on it:

- **S — Scene:** What is happening in ${ch.scripture}?
- **E — Empathize:** How would you feel if you were there?
- **A — About the Savior:** What does this teach about Jesus Christ?
- **L — Live it:** What will you do this week as a result?

That is four questions — the whole budget. Resist adding a fifth. If the class is carrying one
of them somewhere real, stay there and drop the rest.

### 3–5 min · Testimony, application, one invitation

Read the promised blessings:

${bullets(ch.promisedBlessings)}

Then the invitations, in the guide's own words:

${numbered(ch.invitations)}

Each young person picks **one** to work on this month — not all of them. Write them down and
keep the list; you come back to it on the last Sunday. Bear testimony of the Savior briefly and
end on time.

---

## Mid-month Sundays — support and application

Use the ${ch.month} issue of the *For the Strength of Youth* magazine, which carries this
chapter's supplemental material. See the [magazine in Gospel Library](${curriculum.magazineUrl}).

These weeks are for **application**, not new doctrine.

${patternTable()}

### 2–3 min · Welcome & focus

Restate the same doctrine from fast Sunday, then: "How is the invitation you picked going?"
Expect some to say badly. That is the useful answer — don't rush past it.

### 15–18 min · Scripture-centered discussion — pick one

The budget fits **one** of these, not two:

- Have a young person teach one of this month's invitations from their own experience.
- ${qaPick}
- Do the invitation instead of discussing it: service, family history, temple prep, writing a testimony.
- Take one article from this month's magazine and discuss what it asks of you.

Whatever you pick, keep it scripture-centered and hold to 2–4 strong questions.

### 3–5 min · Testimony, application, one invitation

Back to the invitation each person chose. What is the next specific step this week? Testify and close.

---

## Last Sunday — scripture heroes

People in the scriptures who lived this principle. Young women study women; young men study men.
The question underneath it: *Who am I? Who am I becoming?*

${patternTable()}

### 2–3 min · Welcome & focus

Name the doctrine again, then the question for the day: *Who am I becoming?*

### 15–18 min · Scripture-centered discussion

This is what SEAL is built for — a person, a moment, and a choice.

${sealBlock('Young Women', ch.heroes.youngWomen)}

${sealBlock('Young Men', ch.heroes.youngMen)}

Don't skip **E**. "How would you feel if you were there?" is the question that turns
${ch.heroes.youngWomen.name} and ${ch.heroes.youngMen.name} from characters into people.

### 3–5 min · Testimony, application, one invitation

Bring back the invitations chosen on fast Sunday. Ask what happened — honestly, including where
it didn't. Then ask *Who am I becoming?* directly, let it sit, and close.

> These two figures are **suggestions from this guide, not an official assignment.** Swap in
> anyone who fits your class better, and follow the material the Church publishes for that month.

---

## When you run short

You will. Some Sundays quorum business eats ten minutes.

**Never cut:** the scripture, the invitation, and your testimony. Those three fit in six minutes
and are the lesson if everything else goes.

**Cut first:** questions — drop from four to two. SEAL still works with **S** and **L** alone if
it must, though you lose the part that makes it land.

**Do not** solve a time problem by talking faster, or by skipping the moment where they choose an
invitation — that choice is the objective.

---

## Preparation checklist

- [ ] **Write the objective first** — what should they feel, do, or become? Not a topic.
- [ ] Read chapter ${ch.number} of the guide all the way through, including the "What about ...?" answers
- [ ] Read ${ch.scripture} in context
- [ ] Check the ${ch.month} *For the Strength of Youth* magazine for this month's supplemental material
- [ ] **Choose the one doctrine you will teach** — before Sunday
- [ ] Write your 2–4 strong questions and cut the fifth
- [ ] Decide now what you will drop if you lose five minutes
- [ ] Counsel with the quorum or class presidency — they lead, you support
- [ ] Know who in the room is having a hard month

---

[← All chapters](../README.md)${ch.number > 1 ? ` · [Previous: chapter ${ch.number - 1}](./${chapters[ch.number - 2].slug}.md)` : ''}${ch.number < chapters.length ? ` · [Next: chapter ${ch.number + 1}](./${chapters[ch.number].slug}.md)` : ''}
`;
}

// --- write lesson files ---------------------------------------------------
const lessonsDir = path.join(root, 'lessons');
fs.mkdirSync(lessonsDir, { recursive: true });
for (const ch of chapters) {
  fs.writeFileSync(path.join(lessonsDir, `${ch.slug}.md`), lessonMarkdown(ch));
}

// --- write the browser data module ---------------------------------------
// Inlined as JS (not fetched as JSON) so index.html works from file:// too.
const dataModule = `/* GENERATED by scripts/build.js — do not edit. Edit data/chapters.json instead. */
window.FSY_DATA = ${JSON.stringify(data, null, 2)};
`;
fs.mkdirSync(path.join(root, 'assets'), { recursive: true });
fs.writeFileSync(path.join(root, 'assets', 'chapters-data.js'), dataModule);

console.log(`Generated ${chapters.length} lesson files in lessons/`);
console.log('Generated assets/chapters-data.js');
