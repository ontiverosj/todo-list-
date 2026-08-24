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
| `src/App.js` | Mounts the landing page and hands submissions to the sender |
| `src/leads/submitLead.js` | Delivery to the Sheet: retries, offline queue |
| `apps-script/Code.gs` | The Google Apps Script Web App that writes the rows |
| `src/TodoApp.js` | The original todo-list exercise, kept for reference |

## Sending leads to a Google Sheet

Submissions are appended as rows to a Google Sheet through a Google Apps Script
Web App. There is no server to run and nothing to pay for.

**1. Create the sheet.** A new, empty Google Sheet is fine. The script creates a
`Leads` tab and a header row on the first submission.

**2. Add the script.** In that sheet: *Extensions > Apps Script*. Delete the
placeholder `myFunction`, paste the contents of [`apps-script/Code.gs`](apps-script/Code.gs),
and save.

**3. Deploy it.** *Deploy > New deployment > Web app*, then set:

| Setting | Value |
|---|---|
| Execute as | Me |
| Who has access | Anyone |

Authorize when Google prompts you (it warns because the script is unverified and
yours — that is expected). Copy the Web app URL; it ends in `/exec`.

**4. Point the app at it.**

```bash
cp .env.example .env.local
# paste your /exec URL into REACT_APP_LEADS_ENDPOINT
yarn start        # restart — CRA only reads env vars at startup
```

**5. Check it.** Fill the form out once. A row should appear on the `Leads` tab
with a timestamp, a submission ID, and one column per question.

### Gotchas worth knowing

- **Editing the script does nothing until you redeploy.** *Deploy > Manage
  deployments*, edit the active one, and publish a new version. This is the
  single most common reason a working endpoint "stops" working.
- **"Who has access: Anyone" means exactly that.** The URL accepts anonymous
  POSTs, which is what lets the form submit without a login — but anyone who has
  the URL can append rows. Keep it in `.env.local` (git-ignored) rather than
  committing it. Note that any URL shipped in a frontend build is readable in
  the browser's network tab, so treat this endpoint as public and the sheet as
  append-only plumbing, not as a secret.
- **Opening the `/exec` URL in a browser** returns `{"ok":true,...}`. That is a
  quick way to confirm the deployment is live.

### How delivery is handled

`src/leads/submitLead.js` owns this, and is built so a lead is not lost to a bad
network:

1. The submission is written to `localStorage` **before** the request goes out,
   so closing the tab mid-request doesn't drop it.
2. Delivery is attempted up to three times with backoff.
3. On success the queued copy is removed; on failure it stays queued and is
   retried on the visitor's next page load (`flushPendingLeads` in `src/App.js`).
4. Every submission carries a `submissionId`, and the Apps Script skips an ID it
   has already written — so a retry after an unacknowledged delivery cannot
   create a duplicate row.

The visitor always reaches the thank-you screen, whether or not delivery
succeeded. Failures are reported in the browser console rather than to them.

If the endpoint is not configured, submissions are logged to the console with a
warning and nothing is sent.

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