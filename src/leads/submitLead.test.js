const ENDPOINT = 'https://script.google.com/macros/s/test/exec';

const jsonResponse = (body, ok = true, status = 200) => ({
  ok,
  status,
  text: () => Promise.resolve(JSON.stringify(body)),
});

const loadModule = () => {
  let mod;
  jest.isolateModules(() => {
    // eslint-disable-next-line global-require
    mod = require('./submitLead');
  });
  return mod;
};

const responses = [
  { id: 'a', question: 'Name', type: 'contact_info', value: 'Ada Lovelace' },
  { id: 'b', question: 'Email Address', type: 'email', value: 'ada@example.com' },
];

describe('submitLead', () => {
  beforeEach(() => {
    window.localStorage.clear();
    process.env.REACT_APP_LEADS_ENDPOINT = ENDPOINT;
    jest.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
    delete process.env.REACT_APP_LEADS_ENDPOINT;
  });

  test('builds a payload carrying every answer plus tracking fields', () => {
    const { buildPayload } = loadModule();
    const payload = buildPayload(responses);

    expect(payload.submissionId).toEqual(expect.any(String));
    expect(Date.parse(payload.submittedAt)).not.toBeNaN();
    expect(payload.answers).toEqual([
      { question: 'Name', value: 'Ada Lovelace' },
      { question: 'Email Address', value: 'ada@example.com' },
    ]);
  });

  test('posts the submission to the configured endpoint', async () => {
    global.fetch = jest.fn().mockResolvedValue(jsonResponse({ ok: true }));
    const { submitLead } = loadModule();

    await expect(submitLead(responses)).resolves.toEqual({ ok: true });

    const [url, options] = global.fetch.mock.calls[0];
    expect(url).toBe(ENDPOINT);
    expect(JSON.parse(options.body).answers).toHaveLength(2);
    expect(window.localStorage.getItem('pendingLeadSubmissions')).toBeNull();
  });

  test('retries a failing request before giving up', async () => {
    global.fetch = jest
      .fn()
      .mockRejectedValueOnce(new Error('offline'))
      .mockResolvedValue(jsonResponse({ ok: true }));
    const { submitLead } = loadModule();

    await expect(submitLead(responses)).resolves.toEqual({ ok: true });
    expect(global.fetch).toHaveBeenCalledTimes(2);
  });

  test('keeps the lead queued from the moment it is submitted', async () => {
    // Never resolves: mimics a tab closed while the request is still open.
    global.fetch = jest.fn().mockImplementation(() => new Promise(() => {}));
    const { submitLead } = loadModule();

    submitLead(responses);
    await Promise.resolve();

    const queued = JSON.parse(window.localStorage.getItem('pendingLeadSubmissions'));
    expect(queued).toHaveLength(1);
  });

  test('queues a lead that cannot be delivered', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline'));
    const { submitLead } = loadModule();

    const result = await submitLead(responses);
    expect(result.ok).toBe(false);

    const queued = JSON.parse(window.localStorage.getItem('pendingLeadSubmissions'));
    expect(queued).toHaveLength(1);
    expect(queued[0].answers[0].value).toBe('Ada Lovelace');
  });

  test('treats a non-JSON reply as a failure rather than a delivered lead', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      status: 200,
      text: () => Promise.resolve('<html>Sign in</html>'),
    });
    const { submitLead } = loadModule();

    const result = await submitLead(responses);
    expect(result.ok).toBe(false);
    expect(JSON.parse(window.localStorage.getItem('pendingLeadSubmissions'))).toHaveLength(1);
  });

  test('flushes queued leads on a later visit and clears them', async () => {
    global.fetch = jest.fn().mockRejectedValue(new Error('offline'));
    const first = loadModule();
    await first.submitLead(responses);
    expect(JSON.parse(window.localStorage.getItem('pendingLeadSubmissions'))).toHaveLength(1);

    global.fetch = jest.fn().mockResolvedValue(jsonResponse({ ok: true }));
    const second = loadModule();
    await expect(second.flushPendingLeads()).resolves.toEqual({ sent: 1, remaining: 0 });
    expect(window.localStorage.getItem('pendingLeadSubmissions')).toBeNull();
  });

  test('does not post when no endpoint is configured', async () => {
    delete process.env.REACT_APP_LEADS_ENDPOINT;
    global.fetch = jest.fn();
    const { submitLead } = loadModule();

    const result = await submitLead(responses);
    expect(result.ok).toBe(false);
    expect(global.fetch).not.toHaveBeenCalled();
  });
});
