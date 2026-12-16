import test from 'node:test';
import assert from 'node:assert/strict';
import { DayAheadMarket } from '../src/market-prices.mjs';

const query = { country: 'BG', zone: 'BG', service: 'day_ahead', date: '2026-12-17' };
const ready = () => new Response('<Acknowledgement_MarketDocument/>');
function fixture(fetcher) {
  const waits = [], attempts = [];
  const market = new DayAheadMarket({
    token: 'test-secret', now: () => Date.parse('2026-12-16T18:00Z'),
    sleep: async ms => { waits.push(ms); },
    fetcher: async (url, options) => {
      attempts.push(options);
      return fetcher(attempts.length, url, options);
    },
  });
  return { market, attempts, waits };
}

test('A44: three failures then success, one shared job, fresh 45s deadline per attempt', async t => {
  const deadlines = [];
  t.mock.method(AbortSignal, 'timeout', ms => {
    deadlines.push(ms);
    return new AbortController().signal;
  });
  const { market, attempts, waits } = fixture(n => {
    if (n === 1) throw new DOMException('timeout', 'TimeoutError');
    if (n === 2) return new Response('', { status: 503 });
    if (n === 3) return { ok: true, text: async () => { throw new Error('dropped body'); } };
    return ready();
  });
  const [a, b] = await Promise.all([market.prices(query), market.prices(query)]);
  assert.equal(a.status, 'not_published');
  assert.equal(a, b);
  assert.deepEqual(deadlines, [45000,45000,45000,45000]);
  assert.equal(new Set(attempts.map(x => x.signal)).size, 4);
  assert.ok(attempts.every(x => x.redirect === 'error'));
  assert.deepEqual(waits, [5000,10000,20000]);
});

test('A44: only the final failure reaches the worker, no token leak or failed cache', async () => {
  const { market, attempts, waits } = fixture((n, url) => {
    if (n <= 4) throw new Error(url);
    return ready();
  });
  const recorded = [];
  await market.prices(query).catch(err => {
    assert.equal(err.code, 'market_upstream_unavailable');
    assert.doesNotMatch(String(err) + JSON.stringify(err), /test-secret/);
    recorded.push(attempts.length);
  });
  assert.deepEqual(recorded, [4]);
  assert.equal(waits.length, 3);
  assert.equal((await market.prices(query)).status, 'not_published');
  assert.equal(attempts.length, 5);
});

test('A44: stop after first success and respect bounded 429 Retry-After', async () => {
  const { market, attempts, waits } = fixture(n => n === 1
    ? new Response('', { status: 429, headers: { 'Retry-After': '12' } }) : ready());
  await market.prices(query);
  assert.equal(attempts.length, 2);
  assert.deepEqual(waits, [12000]);
});

test('A44: a valid unpublished response is not a connection failure', async () => {
  const { market, attempts, waits } = fixture(ready);
  await market.prices(query);
  assert.equal(attempts.length, 1);
  assert.deepEqual(waits, []);
});
