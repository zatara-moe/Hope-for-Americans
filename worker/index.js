/* The shared lake (Dec 2026).
   Serves the built Astro site from ./dist and adds one small API for the lake of lights.
   Only a light is shared: the time a lantern was set down. No name, no words, no device id,
   no cookie and no IP address are stored. Names stay in the browser where they were written.

   GET  /api/lake  -> { tonight, stars }  lanterns set down in the last 24 hours, and every lantern ever (each becomes a star)
   POST /api/lake  -> adds one lantern. Rate limited per connection by Cloudflare (the limiter keeps nothing for us).
   /lake/          -> the page, with tonight's real numbers written in, so it works without JavaScript too. */
import { DurableObject } from 'cloudflare:workers';

const DAY = 24 * 60 * 60 * 1000;

export class Lake extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.sql = ctx.storage.sql;
    this.sql.exec('CREATE TABLE IF NOT EXISTS lights (ts INTEGER NOT NULL)');
    this.sql.exec('CREATE INDEX IF NOT EXISTS lights_ts ON lights (ts)');
    this.sql.exec('CREATE TABLE IF NOT EXISTS total (id INTEGER PRIMARY KEY CHECK (id = 1), n INTEGER NOT NULL)');
    this.sql.exec('INSERT OR IGNORE INTO total (id, n) VALUES (1, 0)');
  }
  counts() {
    const since = Date.now() - DAY;
    const tonight = this.sql.exec('SELECT COUNT(*) AS c FROM lights WHERE ts > ?', since).one().c;
    const stars = this.sql.exec('SELECT n FROM total WHERE id = 1').one().n;
    return { tonight, stars };
  }
  light() {
    const t = Date.now();
    this.sql.exec('INSERT INTO lights (ts) VALUES (?)', t);
    this.sql.exec('UPDATE total SET n = n + 1 WHERE id = 1');
    this.sql.exec('DELETE FROM lights WHERE ts < ?', t - 2 * DAY);
    return this.counts();
  }
}

function lake(env) { return env.LAKE.get(env.LAKE.idFromName('lake')); }
const JSONH = { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' };

async function api(request, env) {
  if (request.method === 'GET' || request.method === 'HEAD') {
    return new Response(JSON.stringify(await lake(env).counts()), { headers: JSONH });
  }
  if (request.method === 'POST') {
    /* Same-site only, so other sites can't light lanterns from their pages. */
    const origin = request.headers.get('origin');
    if (origin && new URL(origin).host !== new URL(request.url).host) return new Response('Forbidden', { status: 403 });
    if (env.LAKE_LIMIT) {
      const key = request.headers.get('cf-connecting-ip') || 'anon';
      const { success } = await env.LAKE_LIMIT.limit({ key });
      if (!success) return new Response(JSON.stringify(await lake(env).counts()), { status: 429, headers: JSONH });
    }
    const counts = await lake(env).light();
    /* A form post without JavaScript comes back to the lake. */
    if ((request.headers.get('accept') || '').includes('text/html')) {
      return new Response(null, { status: 303, headers: { location: '/lake/?lit=1#lkH' } });
    }
    return new Response(JSON.stringify(counts), { headers: JSONH });
  }
  return new Response('Method not allowed', { status: 405, headers: { allow: 'GET, POST' } });
}

function lakeLine(n) {
  if (!n) return 'No one else has set a lantern down in the last day. Yours would be the first light on the water.';
  return n === 1 ? 'One lantern on the water was set down by someone in the last day.' : `${n.toLocaleString('en-US')} lanterns on the water were set down by people in the last day.`;
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/lake') return api(request, env);
    const res = await env.ASSETS.fetch(request);
    if (url.pathname === '/lake/' && res.ok && (res.headers.get('content-type') || '').includes('text/html')) {
      let counts;
      try { counts = await lake(env).counts(); } catch (e) { return res; }
      const out = new HTMLRewriter()
        .on('[data-lake]', { element(el) { el.setAttribute('data-demo', JSON.stringify(counts)); el.setAttribute('data-live', '1'); } })
        .on('[data-lake-line]', { element(el) { el.setInnerContent(lakeLine(counts.tonight)); el.removeAttribute('hidden'); } })
        .on('[data-lake-shared]', { element(el) { el.removeAttribute('hidden'); } })
        .on('[data-lake-static]', { element(el) { el.remove(); } })
        .on('[data-lake-lit]', { element(el) { if (url.searchParams.get('lit') === '1') el.removeAttribute('hidden'); } })
        .transform(res);
      const h = new Headers(out.headers); h.set('cache-control', 'no-store');
      return new Response(out.body, { status: out.status, headers: h });
    }
    return res;
  },
};
