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

function lessonMarkdown(ch) {
  const qa = ch.questionsAndAnswers.length
    ? `\n### "What about ...?" questions in this chapter\n\nThe guide answers these directly. Read them before you teach — one of them is probably\nalready on someone's mind, and any one of them can carry a whole mid-month Sunday.\n\n${bullets(ch.questionsAndAnswers)}\n`
    : '';

  const qaPick = ch.questionsAndAnswers.length
    ? `Take one "What about ...?" question — ${ch.questionsAndAnswers.map((q) => `*${q}*`).join(' / ')} — and work through the guide's answer together.`
    : `Take a question the class is actually asking about this month's principle and work through it together.`;

  return `# ${ch.month} — Chapter ${ch.number}

## ${ch.title}

**Scripture anchor:** ${ch.scripture}
**Read the chapter:** [For the Strength of Youth, chapter ${ch.number}](${chapterUrl(ch.slug)})

Every chapter of the guide is built from three things: **eternal truths**, **invitations**,
and **promised blessings**. Teach them in that order. The truth is *why*, the invitation is
*what to do*, and the blessing is *what God promises in return*.

> **You have about 20 minutes.** The quorum or class block is ${curriculum.format.blockMinutes} minutes and includes
> quorum or class business. Every run sheet below is built for roughly ${curriculum.format.teachMinutes} minutes of teaching.
> That is not enough time to cover a whole chapter — so don't try to.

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

| Time | Segment |
|------|---------|
| 0–2 min | Open with the scripture |
| 2–12 min | One or two eternal truths |
| 12–18 min | Extend the invitations |
| 18–22 min | Promised blessings and testimony |

### 0–2 min · Open with the scripture

Read **${ch.scripture}** together. One question: what does this have to do with
"${ch.title}"? Take two or three answers and move on — this is a door, not the room.

### 2–12 min · One or two eternal truths

Pick the one or two that matter most for *your* class this month:

${bullets(ch.eternalTruths)}

**One truth taught well beats all of them mentioned in passing.** In ten minutes you get one
real discussion, maybe two. Choose before Sunday; don't decide in the room.

For whichever you choose, ask rather than tell:

- Where have you seen this be true?
- What would change this week if you fully believed it?

### 12–18 min · Extend the invitations

Read them in the guide's own words:

${numbered(ch.invitations)}

Then each young person picks **one** to work on this month. One — not all of them.
Write them down and keep the list; you come back to it on the last Sunday.

### 18–22 min · Promised blessings and testimony

Read what God actually promises:

${bullets(ch.promisedBlessings)}

Bear testimony of the Savior — a minute, not five — and end on time.

---

## Mid-month Sundays — support and application

Use the ${ch.month} issue of the *For the Strength of Youth* magazine, which carries this
chapter's supplemental material. See the [magazine in Gospel Library](${curriculum.magazineUrl}).

These weeks are for **application**, not new doctrine. Pick *one* main activity — the budget
below only fits one.

| Time | Segment |
|------|---------|
| 0–3 min | Follow up on the invitations |
| 3–18 min | One activity (pick a single option below) |
| 18–22 min | Recommit and testify |

### 0–3 min · Follow up

"How is the invitation you picked going?" Expect some to say badly. That is the useful answer —
don't rush past it.

### 3–18 min · Pick one

- Have a young person teach one of this month's invitations from their own experience.
- ${qaPick}
- Do the invitation instead of discussing it: service, family history, temple prep, writing a testimony.
- Take one article from this month's magazine and discuss what it asks of you.

### 18–22 min · Recommit and testify

Back to the invitation each person chose. What is the next specific step this week? Close briefly.

---

## Last Sunday — scripture heroes

People in the scriptures who lived this principle. Young women study women; young men study men.
The question underneath it, as Elder Homer framed it: *Who am I? Who am I becoming?*

| Time | Segment |
|------|---------|
| 0–3 min | Read the passage |
| 3–13 min | Discuss the hero |
| 13–19 min | Close the loop on the month |
| 19–22 min | Who am I becoming? |

### 0–3 min · Read the passage

**Young Women — ${ch.heroes.youngWomen.name}:** ${ch.heroes.youngWomen.reference}
**Young Men — ${ch.heroes.youngMen.name}:** ${ch.heroes.youngMen.reference}

### 3–13 min · Discuss the hero

*${ch.heroes.youngWomen.name}:* ${ch.heroes.youngWomen.why}

*${ch.heroes.youngMen.name}:* ${ch.heroes.youngMen.why}

- What did they actually risk?
- Which of this month's invitations were they living?
- Where in your life is that same choice sitting in front of you?

### 13–19 min · Close the loop

Bring back the invitations chosen on fast Sunday. Ask what happened — honestly, including where
it didn't. This is the payoff for the whole month; protect these six minutes.

### 19–22 min · Who am I becoming?

Ask the question directly, let it sit, and close.

> These two figures are **suggestions from this guide, not an official assignment.** Swap in
> anyone who fits your class better, and follow the material the Church publishes for that month.

---

## When you run short

You will. Some Sundays quorum business eats ten minutes.

**Never cut:** the scripture, the invitation, and your testimony. Those three fit in six minutes
and are the lesson if everything else goes.

**Cut first:** the second eternal truth, then the extra discussion questions, then the
follow-up activity. Better to teach half a chapter well than to sprint through all of it.

**Do not** solve a time problem by talking faster or by skipping the moment where they choose an
invitation — that choice is the point of the lesson.

---

## Preparation checklist

- [ ] Read chapter ${ch.number} of the guide all the way through, including the "What about ...?" answers
- [ ] Read ${ch.scripture} in context
- [ ] Check the ${ch.month} *For the Strength of Youth* magazine for this month's supplemental material
- [ ] **Choose the one or two eternal truths you will actually teach** — before Sunday
- [ ] Decide now what you will drop if you lose five minutes
- [ ] Counsel with the quorum or class presidency — they lead, you support
- [ ] Prepare one question you genuinely do not know the answer to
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
