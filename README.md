# Lead Magnet CTA Survey Form — landing page

A React rebuild of the typeform at
[form.typeform.com/to/OTTP1pOS](https://form.typeform.com/to/OTTP1pOS)
("Join the AI Business Acquisition Community").

Copy, question order, choices and theme colors were taken from the published
form definition, so the page matches the original 1:1:

| | |
|---|---|
| Background | `#2A1B5E` |
| Text | `#FFFFFF` |
| Button | `#2563EB` |

## What's included

- **Welcome screen** — headline, description, `Start` button, "Takes 1 minute".
- **Six questions**, one at a time, in the original order: Name (first/last),
  Email Address, Which best describes you?, What stage are you currently in?,
  What's your biggest challenge right now?, and the yes/no playbook question.
- **Typeform interactions** — proportional progress bar, slide-up/slide-down
  transitions, lettered choice keys (`A`–`F`, `Y`/`N`), auto-advance after a
  choice, `Enter` to submit, up/down navigation arrows, "Other" free-text
  options where the original allows them.
- **Validation** — every question is required; the email field is format
  checked, matching the original's required flags.
- **Thank-you screen** — "You're In! 🎉" plus the original confirmation copy.

## Running it

```bash
yarn install
yarn start     # http://localhost:3000
yarn test      # component + validation tests
yarn build
```

## Where things live

| File | Purpose |
|---|---|
| `src/typeform/formConfig.js` | Form definition: screens, fields, choices, theme |
| `src/typeform/TypeformLanding.js` | Flow, validation, keyboard handling, rendering |
| `src/typeform/TypeformLanding.css` | Theme and layout |
| `src/App.js` | Mounts the landing page and receives the submission |
| `src/TodoApp.js` | The original todo-list exercise, kept for reference |

## Submitting responses

There is no backend wired up. `src/App.js` passes an `onSubmit` handler to
`TypeformLanding`, which receives the collected answers as
`[{ id, question, type, value }]` and currently logs them. Point that handler at
your form endpoint, CRM or email tool to capture leads.

## Notes on the toolchain

This project is on `react-scripts` 4, which needs two small accommodations to
run on modern Node (this was already broken before these changes):

- `resolutions` pins the copy of `postcss` used by `postcss-safe-parser` to
  8.4.49, so its `postcss/lib/tokenize` import resolves.
- The `start`/`build`/`test` scripts set `NODE_OPTIONS=--openssl-legacy-provider`
  for webpack 4's md4 hashing. On Windows, set that variable in your shell
  instead, or use WSL.

---

## Original exercise notes

What is State Management? 
Its a piece of Js that can change. 
In what way can you think React leverages good State Management principles? 
its leverage by its simplcity because you can take piece of js and change it based on it state. 

What is the difference between React and JavaScript? What is the same? 
React is a libray for Javascript for building  user interfaces its use in FB and other user interfaces. Javascript is a programing language to write code. they are both both similar becase they both have JS in side them I also saw this def. and i thought it was a good explaination of how they are both different and the same 


Plain JS apps usually start with the initial UI created on the server (as HTML), whereas React apps start with a blank HTML page, and dynamically create the initial state in JavaScript. React requires you to break your UI into components, but plain JS apps can be structured in any way you see fit