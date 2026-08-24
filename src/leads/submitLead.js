// Posts survey submissions to the Google Apps Script Web App backed by a
// Google Sheet. A lead that cannot be delivered is queued in localStorage and
// retried the next time the page loads, so a network blip never loses one.

const ENDPOINT = process.env.REACT_APP_LEADS_ENDPOINT;
const QUEUE_KEY = 'pendingLeadSubmissions';
const MAX_ATTEMPTS = 3;
// Backoff between attempts; collapsed under test so the suite stays fast.
const RETRY_DELAYS = process.env.NODE_ENV === 'test' ? [0, 0] : [600, 1800];

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const newId = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) return crypto.randomUUID();
  return `lead-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
};

export const buildPayload = (responses) => ({
  submissionId: newId(),
  submittedAt: new Date().toISOString(),
  answers: responses.map(({ question, value }) => ({ question, value })),
});

// localStorage throws in some privacy modes — never let that break the form.
const readQueue = () => {
  try {
    const raw = window.localStorage.getItem(QUEUE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    return [];
  }
};

const writeQueue = (queue) => {
  try {
    if (queue.length) window.localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    else window.localStorage.removeItem(QUEUE_KEY);
  } catch (error) {
    /* nothing we can do; the submission is already lost to storage */
  }
};

const enqueue = (payload) => {
  const queue = readQueue();
  if (queue.some((item) => item.submissionId === payload.submissionId)) return;
  writeQueue(queue.concat(payload));
};

const dequeue = (submissionId) =>
  writeQueue(readQueue().filter((item) => item.submissionId !== submissionId));

// text/plain keeps this a "simple" CORS request, which Apps Script accepts
// without a preflight it cannot answer.
const post = async (payload) => {
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify(payload),
    redirect: 'follow',
  });

  if (!response.ok) throw new Error(`Endpoint returned ${response.status}`);

  // A misconfigured deployment answers 200 with Google's sign-in HTML, so
  // check the body rather than trusting the status alone.
  const text = await response.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch (error) {
    throw new Error('Endpoint did not return JSON — check the deployment access setting.');
  }
  if (!body.ok) throw new Error(body.error || 'Endpoint rejected the submission.');
  return body;
};

const deliver = async (payload) => {
  let lastError;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt += 1) {
    try {
      await post(payload);
      return { ok: true };
    } catch (error) {
      lastError = error;
      if (attempt < MAX_ATTEMPTS - 1) await wait(RETRY_DELAYS[attempt]);
    }
  }
  return { ok: false, error: lastError };
};

/** Sends one submission, queuing it for a later retry if delivery fails. */
export const submitLead = async (responses) => {
  const payload = buildPayload(responses);

  if (!ENDPOINT) {
    console.warn(
      'REACT_APP_LEADS_ENDPOINT is not set — the submission was not sent anywhere.',
      payload
    );
    return { ok: false, error: new Error('No endpoint configured.') };
  }

  // Queue first, deliver second: if the visitor closes the tab mid-request the
  // lead survives and goes out on their next visit. The endpoint de-duplicates
  // on submissionId, so a delivery we never got to acknowledge is not a
  // second row.
  enqueue(payload);
  const result = await deliver(payload);
  if (result.ok) dequeue(payload.submissionId);
  else console.warn('Lead could not be delivered and was queued for retry.', result.error);
  return result;
};

/** Retries anything queued by a previous visit. Safe to call on every mount. */
export const flushPendingLeads = async () => {
  if (!ENDPOINT) return { sent: 0, remaining: readQueue().length };

  const queue = readQueue();
  let sent = 0;

  for (let i = 0; i < queue.length; i += 1) {
    /* eslint-disable no-await-in-loop */
    const result = await deliver(queue[i]);
    if (result.ok) {
      dequeue(queue[i].submissionId);
      sent += 1;
    }
    /* eslint-enable no-await-in-loop */
  }

  return { sent, remaining: readQueue().length };
};
