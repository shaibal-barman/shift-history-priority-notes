import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const html = await readFile(new URL('../prototype/index.html', import.meta.url), 'utf8');
const readme = await readFile(new URL('../README.md', import.meta.url), 'utf8');
const reqs = await readFile(new URL('../docs/feature-requirements.md', import.meta.url), 'utf8');
const uat = await readFile(new URL('../docs/uat-and-release.md', import.meta.url), 'utf8');
const svgHistory = await readFile(new URL('../assets/shift-history-view.svg', import.meta.url), 'utf8');
const svgNotes = await readFile(new URL('../assets/priority-notes-view.svg', import.meta.url), 'utf8');

const script = html.match(/<script>([\s\S]*?)<\/script>/i)?.[1];

test('screens keep the visual identity minimal', () => {
  assert.match(html, /GUARDVISION/);
  assert.match(html, /SAMPLE DATA/);
  assert.doesNotMatch(html, /CLOUD VIDEO SURVEILLANCE|PORTFOLIO RECONSTRUCTION|NOT ORIGINAL PRODUCT UI|ILLUSTRATIVE/);
  assert.doesNotMatch(svgHistory + svgNotes, /CLOUD VIDEO SURVEILLANCE|PORTFOLIO RECONSTRUCTION|NOT ORIGINAL PRODUCT UI|ILLUSTRATIVE/);
  assert.equal((html.match(/SAMPLE DATA/g) ?? []).length, 1);
});

test('history covers the known multi-industry customer environments', () => {
  for (const industry of ['Manufacturing', 'Showroom', 'Supermarket', 'Hospital', 'Hotel']) {
    assert.match(html, new RegExp(industry));
    assert.match(svgHistory, new RegExp(industry));
  }
});

test('history ranges and environment filtering are available', () => {
  for (const range of ['Hourly', 'Daily', 'Weekly', 'Monthly']) assert.match(html, new RegExp(`data-range="${range}"`));
  assert.match(html, /id="industry-filter"/);
});

test('statuses match the three agreed operational states', () => {
  for (const label of ['Handled', 'Unresolved', 'Attention required']) assert.match(html, new RegExp(label, 'i'));
  assert.doesNotMatch(html, /statusClass: "pending"|statusClass: "blocked"/);
});

test('priority notes include duration and automatic expiry', () => {
  assert.match(html, /id="note-duration"/);
  assert.match(html, /expiresAt/);
  assert.match(html, /window\.setInterval\(tickNotes, 1000\)/);
  assert.match(html, /Automatic unpin \/ expiry/);
});

test('cross-team dependency is represented accurately', () => {
  assert.match(html, /NETWORK ENGINEERING/);
  assert.match(html, /DEVELOPMENT/);
  assert.match(html, /Device follow-up on hold/);
  assert.match(svgNotes, /NETWORK ENGINEERING/);
  assert.match(svgNotes, /DEVELOPMENT/);
});

test('case study accurately separates product work from implementation', () => {
  assert.match(readme, /Developers implemented the production feature/);
  assert.match(readme, /0-to-1 feature delivery/);
  assert.match(readme, /defined the requirements and feature scope/);
  assert.match(readme, /I do not have a verified before-and-after metric/);
  assert.match(readme, /manufacturing, showrooms, supermarkets, hospitals, hotels/);
});

test('requirements and UAT match the delivered feature scope', () => {
  for (const term of ['Hourly', 'Daily', 'Weekly', 'Monthly', 'cross-team dependencies', 'priority notes']) {
    assert.match(reqs + uat, new RegExp(term, 'i'));
  }
  assert.match(reqs, /Developers implemented the production feature/);
  assert.match(uat, /attention-required items/);
});

test('prototype has no external assets or unsupported product integrations', () => {
  assert.doesNotMatch(html, /<img\b/i);
  assert.doesNotMatch(html, /https?:\/\//i);
  assert.doesNotMatch(html, /<script\s+src=/i);
  assert.doesNotMatch(html, /<link[^>]+href=/i);
});

test('prototype script parses as JavaScript', () => {
  assert.ok(script, 'inline script must exist');
  assert.doesNotThrow(() => new Function(script));
});
