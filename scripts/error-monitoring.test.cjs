const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const ts = require('typescript');

function load(file, overrides = {}) {
  const exports = {};
  const context = { exports, process: { env: { NODE_ENV: 'production' } }, console,
    URL, Request, Response, Buffer, AbortSignal, Date, Map, Error, ...overrides };
  vm.runInNewContext(ts.transpileModule(fs.readFileSync(file, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText, context);
  return exports;
}

test('frontend transport uses only error webhook, redacts, and deduplicates', async () => {
  const calls = [];
  const reporter = load('src/lib/monitoring/discord.ts', {
    process: { env: { NODE_ENV: 'production', VERCEL_ENV: 'production', DISCORD_ERROR_WEBHOOK_URL: 'https://error-channel', DISCORD_BUG_REPORT_WEBHOOK_URL: 'https://bug-channel' } },
    fetch: async (...args) => { calls.push(args); return { ok: true }; },
  });
  assert.equal(await reporter.reportError('token=private failure', 'server'), true);
  assert.equal(await reporter.reportError('token=private failure', 'server'), false);
  assert.equal(calls.length, 1);
  assert.equal(calls[0][0], 'https://error-channel');
  assert.ok(!calls[0][1].body.includes('private'));
});

test('browser receiver accepts same-origin reports and rejects invalid/oversized input', async () => {
  const calls = [];
  const route = load('src/app/api/error-report/route.ts', {
    require: () => ({ reportError: async (...args) => calls.push(args) }),
  });
  const request = (body, origin = 'https://church.test') => new Request('https://church.test/api/error-report', {
    method: 'POST', headers: { origin, 'content-type': 'application/json' }, body: JSON.stringify(body),
  });
  assert.equal((await route.POST(request({ message: 'render failed', path: '/ozic' }))).status, 204);
  assert.equal(calls.length, 1);
  assert.equal((await route.POST(request({ message: 'error', path: '/' }, 'https://evil.test'))).status, 403);
  assert.equal((await route.POST(request({ message: {}, path: '/' }))).status, 400);
  assert.equal((await route.POST(request({ message: 'x'.repeat(17000), path: '/' }))).status, 413);
  assert.equal((await route.POST(request(null))).status, 400);
  assert.equal(calls.length, 1);
});

test('browser reporting avoids query strings, deduplicates and contains fetch failure', async () => {
  const calls = [];
  const browser = load('src/lib/monitoring/browser.ts', {
    window: { location: { pathname: '/ozic', search: '?token=secret' } },
    fetch: async (...args) => { calls.push(args); throw new Error('offline'); },
  });
  browser.reportBrowserError(new Error('render failed'));
  browser.reportBrowserError('same failure');
  browser.reportBrowserError('same failure');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(calls.length, 2);
  assert.equal(calls[0][0], '/api/error-report');
  assert.ok(!calls[0][1].body.includes('secret'));
});

test('bug reports prefer the new webhook name', async () => {
  const calls = [];
  const route = load('src/app/api/bug-report/route.ts', {
    require: () => ({ NextResponse: { json: (body, init) => Response.json(body, init) } }),
    process: { env: { DISCORD_BUG_REPORT_WEBHOOK_URL: 'https://bug-channel', DISCORD_WEBHOOK_URL: 'https://legacy-channel', DISCORD_ERROR_WEBHOOK_URL: 'https://error-channel' } },
    fetch: async (...args) => { calls.push(args); return { ok: true }; },
  });
  const response = await route.POST(new Request('https://church.test/api/bug-report', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: 'test user report' }),
  }));
  assert.equal(response.status, 200);
  assert.equal(calls[0][0], 'https://bug-channel');
});

test('bug reports never fall back to legacy or automatic error channels', async () => {
  let sent = false;
  const route = load('src/app/api/bug-report/route.ts', {
    require: () => ({ NextResponse: { json: (body, init) => Response.json(body, init) } }),
    console: { error() {} },
    process: { env: { DISCORD_WEBHOOK_URL: 'https://legacy-channel', DISCORD_ERROR_WEBHOOK_URL: 'https://error-channel' } },
    fetch: async () => { sent = true; return { ok: true }; },
  });
  const response = await route.POST(new Request('https://church.test/api/bug-report', {
    method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ content: 'test user report' }),
  }));
  assert.equal(response.status, 500);
  assert.equal(sent, false);
});
