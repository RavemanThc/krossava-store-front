/* eslint-disable @typescript-eslint/no-require-imports */
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const root = path.resolve(__dirname, '..');
function loadComponent(file) {
  const filename = path.join(root, file);
  const m = new Module(filename, module);
  m.paths = module.paths;
  m.require = name => {
    if (name.endsWith('.css')) return {};
    if (name === 'next/navigation') return { useRouter: () => ({ push() {} }) };
    if (name === '@/src/store/cart') return { useCart: select => select({ items: [], clearCart() {} }) };
    return require(name);
  };
  m._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, filename);
  return m.exports.default;
}
test('both search forms expose distinct tools and required, described query fields', () => {
  const Search = loadComponent('components/Header/SearchBar.tsx');
  const html = renderToStaticMarkup(React.createElement(React.Fragment, null,
    React.createElement(Search), React.createElement(Search, { variant: 'mobile' })));
  assert.match(html, /toolname="search_products_desktop"/);
  assert.match(html, /toolname="search_products_mobile"/);
  assert.equal((html.match(/toolparamdescription=/g) || []).length, 2);
  const ids = [...html.matchAll(/<input[^>]+id="([^"]+)"/g)].map(m => m[1]);
  assert.equal(new Set(ids).size, 2);
  assert.equal((html.match(/required=""/g) || []).length, 2);
});
test('order tool keeps manual confirmation and required contact fields', () => {
  const Order = loadComponent('components/Cart/OrderForm.tsx');
  const html = renderToStaticMarkup(React.createElement(Order));
  assert.match(html, /toolname="request_order"/);
  assert.doesNotMatch(html, /toolautosubmit/);
  for (const name of ['firstname', 'lastname', 'socialMedia']) {
    const input = html.match(new RegExp(`<input[^>]*name="${name}"[^>]*>`))?.[0];
    assert.ok(input); assert.match(input, /required=""/); assert.match(input, /toolparamdescription=/);
  }
  assert.match(html, /<button[^>]*type="submit"[^>]*disabled=""/);
});
test('discovery aliases agree and public resource URLs stay on the shop domain', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(root, 'public/.well-known/ard.json')));
  for (const file of ['ai-catalog.json', '.well-known/ai-catalog.json'])
    assert.deepEqual(JSON.parse(fs.readFileSync(path.join(root, 'public', file))), manifest);
  assert.ok(manifest.entries.length > 0);
  for (const entry of manifest.entries) {
    assert.match(entry.identifier, /^urn:air:krossava\.com\.ua:/);
    assert.equal(new URL(entry.url).origin, 'https://krossava.com.ua');
    assert.ok(entry.representativeQueries.length >= 2);
    assert.equal(entry.data, undefined);
  }
  const llms = fs.readFileSync(path.join(root, 'public/llms.txt'), 'utf8');
  assert.match(llms, /^# KROSSAVA\n/);
  assert.match(llms, /https:\/\/krossava.com.ua\/sneakers/);
});
