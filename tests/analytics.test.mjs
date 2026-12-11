import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { stripTypeScriptTypes } from 'node:module';
import vm from 'node:vm';

// Exercise the real analytics module without a DOM, network, or a test pixel request.
const source = await readFile(new URL('../src/analytics.ts', import.meta.url), 'utf8');
function analytics({ host = 'www.lawmun.com', development = false, existingPixel, server = false } = {}) {
  const scripts = [];
  const window = server ? undefined : { location: { hostname: host }, fbq: existingPixel };
  const document = {
    createElement: () => ({}),
    head: { appendChild: script => scripts.push(script) },
  };
  const executable = stripTypeScriptTypes(source.replace('import.meta.env.DEV', String(development)))
    .replaceAll('export function ', 'function ')
    + '\n;({ initAnalytics, trackConsultClick });';
  const api = vm.runInNewContext(executable, { window, document });
  return { ...api, window, scripts };
}
const plain = value => JSON.parse(JSON.stringify(value));

test('production initialization preserves the existing pixel and runs once', () => {
  const runtime = analytics();
  runtime.initAnalytics();
  runtime.initAnalytics();
  assert.deepEqual(plain(runtime.window.fbq.queue), [['init', '934398425706152'], ['track', 'PageView']]);
  assert.equal(runtime.scripts.length, 1);
  assert.equal(runtime.scripts[0].src, 'https://connect.facebook.net/en_US/fbevents.js');
  assert.equal(runtime.scripts[0].async, true);
});

test('development, localhost, and hosted review previews never initialize the pixel', () => {
  for (const options of [
    { development: true }, { host: 'localhost' }, { host: '127.0.0.1' }, { host: '[::1]' },
    { host: 'lawmun-brand-strategy.bluewelltech.chatgpt.site' },
  ]) {
    const runtime = analytics(options);
    runtime.initAnalytics();
    assert.equal(runtime.window.fbq, undefined);
    assert.equal(runtime.scripts.length, 0);
  }
});

test('an actual consultation click records placement without claiming a lead submission', () => {
  const events = [];
  const pixel = (...args) => events.push(args);
  const runtime = analytics({ existingPixel: pixel });
  runtime.initAnalytics();
  runtime.trackConsultClick('hero');
  runtime.trackConsultClick('mobile-sticky');
  assert.equal(runtime.window.fbq, pixel);
  assert.equal(runtime.scripts.length, 0);
  assert.deepEqual(plain(events), [
    ['init', '934398425706152'], ['track', 'PageView'],
    ['trackCustom', 'ConsultClick', { placement: 'hero' }],
    ['trackCustom', 'ConsultClick', { placement: 'mobile-sticky' }],
  ]);
  assert.equal(events.some(event => event[1] === 'Lead'), false);
});

test('clicks and rendering remain safe when analytics is unavailable', () => {
  const disabled = analytics({ development: true });
  assert.doesNotThrow(() => disabled.trackConsultClick('hero'));
  const server = analytics({ server: true });
  assert.doesNotThrow(() => server.initAnalytics());
  assert.doesNotThrow(() => server.trackConsultClick('hero'));
  assert.equal(server.scripts.length, 0);
});
