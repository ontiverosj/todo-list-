# FSY Sunday Lessons

A teaching guide for the Sunday youth lessons in Aaronic Priesthood quorums and Young Women
classes, built on **[For the Strength of Youth: A Guide for Making Choices][guide]**.

The guide has twelve chapters and the curriculum studies **one chapter per month**, beginning
Sunday, **September 6, 2026**. This repo turns that into something you can actually teach from:
each chapter's eternal truths, invitations, and promised blessings, plus a plan for each of the
month's Sundays.

## Two ways to use it

**In a browser** — open `index.html`. No build step, no dependencies, no network needed. It
highlights the current month, works on a phone, and prints cleanly. Host it on GitHub Pages and
it just works.

**As Markdown** — one file per month in [`lessons/`](lessons/), readable straight on GitHub.

| # | Month | Chapter | Scripture |
|---|-------|---------|-----------|
| 1 | September 2026 | [God's plan is for you](lessons/01-gods-plan-for-you.md) | Alma 22:13 |
| 2 | October 2026 | [God wants to communicate with you](lessons/02-god-wants-to-communicate-with-you.md) | D&C 8:2–3 |
| 3 | November 2026 | [You can help with God's work](lessons/03-you-can-help-with-gods-work.md) | Moses 1:39 |
| 4 | December 2026 | [Jesus Christ will help you](lessons/04-jesus-christ-will-help-you.md) | Psalm 147:3 |
| 5 | January 2027 | [Walk in God's light](lessons/05-walk-in-gods-light.md) | Galatians 5:25 |
| 6 | February 2027 | [Love God, love your neighbor](lessons/06-love-god-love-your-neighbor.md) | Matthew 22:37–40 |
| 7 | March 2027 | [Ordinances and covenants give you access to God's blessings](lessons/07-ordinances-and-covenants-give-you-access-to-gods-blessings.md) | D&C 84:20 |
| 8 | April 2027 | [Temple ordinances and covenants](lessons/08-temple-ordinances-and-covenants.md) | D&C 95:8 |
| 9 | May 2027 | [You are blessed by priesthood keys and authority](lessons/09-you-are-blessed-by-priesthood.md) | Matthew 16:18–19 |
| 10 | June 2027 | [Your body is sacred](lessons/10-your-body-is-sacred.md) | 1 Corinthians 6:18–20 |
| 11 | July 2027 | [Truth will make you free](lessons/11-truth-will-make-you-free.md) | John 8:32 |
| 12 | August 2027 | [Jesus Christ brings joy](lessons/12-jesus-christ-brings-joy.md) | D&C 101:36 |

## How the lessons are structured

**Each lesson is 20–25 minutes, every Sunday.** The quorum or class block is 25 minutes and
includes quorum or class business, so every outline here is a run sheet budgeted for about
22 minutes of actual teaching — with the segments timed, an explicit *when you run short*
section, and guidance on what to cut first. You cannot cover a whole chapter in that time, and
the lessons are written on the assumption that you won't try.

Every chapter of the guide contains three things — **eternal truths, invitations, and promised
blessings.** Teach them in that order: the truth is *why*, the invitation is *what to do*, and
the blessing is *what God promises in return*. With 20 minutes you get one eternal truth taught
well, maybe two — so the outlines have you choose which ones before Sunday rather than in
the room.

The month then follows the published cadence:

- **Fast Sunday — the anchor lesson.** Introduce the month's chapter. Youth engage with the
  guide, study the eternal truths, accept invitations, and consider the promised blessings.
  *(2 min scripture / 10 min one or two eternal truths / 6 min invitations / 4 min blessings
  and testimony.)*
- **Mid-month Sundays — support.** Use that month's *For the Strength of Youth* magazine, which
  carries the supplemental material. These weeks are for application, not new doctrine.
  *(3 min follow-up / 15 min a single activity / 4 min recommit.)*
- **Last Sunday — scripture heroes.** People in the scriptures who lived the month's principle.
  Young women study women; young men study men. *Who am I? Who am I becoming?*
  *(3 min passage / 10 min discussion / 6 min closing the loop on the month / 3 min reflection.)*

Each lesson file also carries suggested scripture heroes, a *when you run short* section, and a
preparation checklist.

> On Sundays, youth attend two consecutive 25-minute sessions: Sunday School using *Come, Follow
> Me*, then — after a five-minute break — Aaronic Priesthood quorum or Young Women class meetings,
> which is where this material is used. Session length is set in `curriculum.format` in
> `data/chapters.json` if your block runs differently.

## Editing

`data/chapters.json` is the single source of truth. Everything else is generated:

```bash
node scripts/build.js     # regenerates lessons/*.md and assets/chapters-data.js
```

No dependencies — plain Node, no `npm install`. Change a chapter, add a scripture hero, adjust
the month mapping, then rerun the build.

## A note on the month mapping

The curriculum is one chapter per month starting September 6, 2026, so this repo maps chapter 1
to September 2026 and continues in order. If your ward's published schedule differs, edit the
`month` fields in `data/chapters.json` and rebuild.

Likewise, the **scripture heroes are suggestions from this guide, not official assignments.**
Swap in whoever fits your class, and always follow the material the Church publishes for that
month.

## Sources

- [For the Strength of Youth: A Guide for Making Choices][guide] — the guide itself
- [For the Strength of Youth magazine](https://www.churchofjesuschrist.org/study/magazines/for-the-strength-of-youth?lang=eng) — monthly supplemental material
- [FSY Sunday Lessons in Gospel Library](https://www.churchofjesuschrist.org/learn/mobile-applications/gospel-library/fsy-sunday-lessons) (`gospellibrary://nav/fsy-sunday-lessons`)
- [Changes to the Sunday class meeting schedule](https://www.churchofjesuschrist.org/feature/sunday-meeting-schedule?lang=eng)
- Church News, [how Sunday youth lessons will be structured beginning September](https://www.thechurchnews.com/members/2026/06/27/how-sunday-youth-lessons-will-be-structured-beginning-september/)

See [NOTICE.md](NOTICE.md) regarding the source material.

[guide]: https://www.churchofjesuschrist.org/study/manual/for-the-strength-of-youth?lang=eng
