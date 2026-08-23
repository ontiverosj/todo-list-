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
  const truthCount = ch.eternalTruths.length;
  const qa = ch.questionsAndAnswers.length
    ? `\n### "What about ...?" questions in this chapter\n\nThe guide answers these directly. Read them before you teach — one of them is probably already on someone's mind.\n\n${bullets(ch.questionsAndAnswers)}\n`
    : '';

  return `# ${ch.month} — Chapter ${ch.number}

## ${ch.title}

**Scripture anchor:** ${ch.scripture}
**Read the chapter:** [For the Strength of Youth, chapter ${ch.number}](${chapterUrl(ch.slug)})

Every chapter of the guide is built from three things: **eternal truths**, **invitations**,
and **promised blessings**. Teach them in that order. The truth is *why*, the invitation is
*what to do*, and the blessing is *what God promises in return*.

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

This is the lesson that introduces the month. Everything else this month refers back to it.
Aim to get through all ${truthCount} eternal truth${truthCount === 1 ? '' : 's'}, but do not sacrifice one honest
discussion to cover all of them.

**Open with the scripture.** Read ${ch.scripture} together. Ask what it has to do with
"${ch.title}".

**Teach the eternal truths.** For each one, ask a question rather than making a statement:

${ch.eternalTruths.map((t) => `- *${t}*\n  - Where have you seen this be true?\n  - What would change this week if you fully believed it?`).join('\n')}

**Extend the invitations.** Read them from the guide, in the guide's own words:

${numbered(ch.invitations)}

Then ask each young person to pick **one** to work on this month. One. Not all of them.
Write them down — you will come back to these on the last Sunday.

**Name the promised blessings.** Close by reading what God actually promises:

${bullets(ch.promisedBlessings)}

**Bear testimony** of the Savior, briefly, and end.

---

## Mid-month Sundays — support and application

Use the ${ch.month} issue of the *For the Strength of Youth* magazine, which carries the
supplemental material for this chapter. See the [magazine in Gospel Library](${curriculum.magazineUrl}).

These weeks are for **application**, not new doctrine. Good shapes for these lessons:

- Have a young person teach one of the invitations from their own experience.
- Take one "What about ...?" question above and work through the guide's answer together.
- Do the invitation, don't just discuss it — service, family history, temple prep, a written testimony.
- Follow up honestly: "How is the invitation you picked going?" Expect some to say badly. That is useful.

---

## Last Sunday — scripture heroes

The final Sunday of the month looks at people in the scriptures who lived this principle.
Young women study women in the scriptures; young men study men. The point is the question
Elder Homer framed: *Who am I? Who am I becoming?*

### Young Women — ${ch.heroes.youngWomen.name}

**Read:** ${ch.heroes.youngWomen.reference}

${ch.heroes.youngWomen.why}

- What did she actually risk?
- Which of this month's invitations was she living?
- Where in your life is that same choice sitting in front of you?

### Young Men — ${ch.heroes.youngMen.name}

**Read:** ${ch.heroes.youngMen.reference}

${ch.heroes.youngMen.why}

- What did he actually risk?
- Which of this month's invitations was he living?
- Where in your life is that same choice sitting in front of you?

**Close the loop.** Bring back the invitations they chose on fast Sunday. Ask what happened.
Then ask what they want to carry into next month.

> These two figures are **suggestions from this guide, not an official assignment.** Swap in
> anyone who fits your class better, and follow the material the Church publishes for that month.

---

## Preparation checklist

- [ ] Read chapter ${ch.number} of the guide all the way through, including the "What about ...?" answers
- [ ] Read ${ch.scripture} in context
- [ ] Check the ${ch.month} *For the Strength of Youth* magazine for this month's supplemental material
- [ ] Decide which one or two eternal truths matter most for *your* class this month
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
