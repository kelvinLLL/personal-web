import test from 'node:test';
import assert from 'node:assert/strict';

import {
  SITE_DOMAIN,
  BOOK_READER_BASE,
  STR_VIEWER_BASE,
  LOCAL_DEV_ROOT_PORT,
  BOOK_READER_DEV_PORT,
  STR_VIEWER_DEV_PORT,
  buildBookReaderEnv,
  buildStrViewerEnv,
  buildFrontendEnv,
  buildOutputLayout,
} from '../scripts/lib/site-config.mjs';

test('site constants expose the expected production paths', () => {
  assert.equal(SITE_DOMAIN, 'https://kelvin11888.blog');
  assert.equal(BOOK_READER_BASE, '/book-reader-legacy/');
  assert.equal(STR_VIEWER_BASE, '/str-viewer/');
});

test('book-reader build env uses the subpath base', () => {
  const env = buildBookReaderEnv();
  assert.equal(env.VITE_BASE_PATH, '/book-reader-legacy/');
});

test('str-viewer build env uses the subpath base', () => {
  const env = buildStrViewerEnv();
  assert.equal(env.VITE_BASE_PATH, '/str-viewer/');
});

test('frontend production build env clears local-only backend origins', () => {
  const env = buildFrontendEnv();
  assert.equal(env.VITE_BACKEND_URL, '');
  assert.equal(env.VITE_SUPERHAOJUN_WEBUI_URL, '');
});

test('frontend production build env preserves an explicit SuperHaojun WebUI URL', () => {
  const env = buildFrontendEnv({
    VITE_BACKEND_URL: 'http://127.0.0.1:8000',
    VITE_SUPERHAOJUN_WEBUI_URL: 'https://agent.example.com',
  });

  assert.equal(env.VITE_BACKEND_URL, '');
  assert.equal(env.VITE_SUPERHAOJUN_WEBUI_URL, 'https://agent.example.com');
});

test('local dev origin uses the unified root port', () => {
  assert.equal(LOCAL_DEV_ROOT_PORT, 3000);
  assert.equal(BOOK_READER_DEV_PORT, 4322);
  assert.equal(STR_VIEWER_DEV_PORT, 4323);
});

test('root output layout mounts frontend and the legacy reader under dist', () => {
  assert.deepEqual(buildOutputLayout(), {
    frontend: 'dist',
    bookReader: 'dist/book-reader-legacy',
    strViewer: 'dist/str-viewer',
  });
});

test('vercel.json rewrites preserve static sub-app passthroughs plus SPA fallback', async () => {
  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  const { ROOT_DIR } = await import('../scripts/lib/site-config.mjs');

  const vercelConfig = JSON.parse(
    await fs.readFile(path.join(ROOT_DIR, 'vercel.json'), 'utf8'),
  );

  const rewrites = vercelConfig.rewrites;
  assert.ok(Array.isArray(rewrites), 'vercel.json must have rewrites');
  assert.ok(rewrites.length >= 2, 'should have legacy passthrough + SPA fallback rules');

  const bookReaderRule = rewrites.find((r) => r.source.includes('book-reader-legacy'));
  assert.ok(bookReaderRule, 'book-reader-legacy passthrough rule exists');
  assert.equal(bookReaderRule.destination, '/book-reader-legacy/:path*');

  const strViewerRule = rewrites.find((r) => r.source.includes('str-viewer'));
  assert.ok(strViewerRule, 'str-viewer passthrough rule exists');
  assert.equal(strViewerRule.destination, '/str-viewer/:path*');
  assert.equal(
    rewrites.some((rule) => rule.source.includes('daily-nuance')),
    false,
    'daily-nuance passthrough should not exist',
  );

  const fallback = rewrites[rewrites.length - 1];
  assert.equal(fallback.destination, '/index.html', 'last rewrite must be SPA fallback');
});

test('vercel.json serves each game prototype as static pages that cannot connect anywhere', async () => {
  const fs = await import('node:fs/promises');
  const path = await import('node:path');
  const { ROOT_DIR } = await import('../scripts/lib/site-config.mjs');
  const { headers, rewrites } = JSON.parse(await fs.readFile(path.join(ROOT_DIR, 'vercel.json'), 'utf8'));
  const fallbackAt = rewrites.findIndex((rule) => rule.source === '/(.*)');

  for (const name of ['pump', 'gavel', 'harvest']) {
    const folder = `/game/${name}`;
    for (const page of ['', '/play', '/changelogs', '/versions/:version']) {
      const at = rewrites.findIndex((rule) => rule.source === folder + page);
      assert.ok(at >= 0 && at < fallbackAt, `${folder}${page} is routed before the SPA fallback`);
      assert.equal(rewrites[at].destination, `${folder}${page}/index.html`);
    }
    const policy = headers
      .find((rule) => rule.source === `${folder}(/.*)?`)
      ?.headers.find((header) => header.key === 'Content-Security-Policy')?.value;
    assert.ok(
      policy?.includes("default-src 'self'") && policy.includes("connect-src 'none'"),
      `${folder} has its policy on every address, with or without a closing slash`,
    );
    await fs.access(path.join(ROOT_DIR, 'frontend/public', folder, 'play/index.html'));
  }
});
