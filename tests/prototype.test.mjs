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

test('screens use restrained GuardVision branding and sample labels', () => {
  assert.match(html, /GUARDVISION/);
  assert.match(html, /SAMPLE DATA/);
  assert.doesNotMatch(html + svgHistory + svgNotes, /CLOUD VIDEO SURVEILLANCE|PORTFOLIO RECONSTRUCTION|NOT ORIGINAL PRODUCT UI|ILLUSTRATIVE/);
  assert.match(svgHistory, /CLIENT \/ SITE/);
  assert.match(svgNotes, /Client 02 · Site 04/);
});

test('sample entries use generic client and site labels', () => {
  for (const content of [html, svgHistory, svgNotes]) {
    assert.doesNotMatch(content, /Manufacturing|Showroom|Supermarket|Hospital|Hotel/);
  }
  assert.match(html, /Client 0[1-5]/);
  assert.match(svgHistory, /Client 0[1-5]/);
  assert.match(svgNotes, /Client 02/);
});

test('history reflects previous-shift activity and recent context without invented date ranges', () => {
  assert.match(html, /Previous shift activity/);
  assert.match(html, /Recent history/);
  assert.match(svgHistory, /Hourly activity · Recent history/);
  assert.doesNotMatch(html + svgHistory + reqs + uat, /Daily|Weekly|Monthly/);
});

test('history displays the three agreed operational states', () => {
  for (const label of ['Handled', 'Unresolved', 'Attention required']) assert.match(html, new RegExp(label, 'i'));
  assert.doesNotMatch(html, /statusClass: "pending"|statusClass: "blocked"/);
});

test('history and priority notes are available as accessible tabs', () => {
  assert.match(html, /role="tablist"/);
  assert.match(html, /id="history-tab"/);
  assert.match(html, /id="notes-tab"/);
  assert.match(html, /aria-controls="history-panel"/);
  assert.match(html, /aria-controls="notes-panel"/);
});

test('priority notes can be added and expire after the selected duration', () => {
  assert.match(html, /id="note-duration"/);
  assert.match(html, /expiresAt/);
  assert.match(html, /window\.setInterval\(tickNotes, 1000\)/);
  assert.match(html, /Demo notes expire automatically/);
});

test('cross-team dependency is represented between Network Engineering and Development', () => {
  assert.match(html, /NETWORK ENGINEERING/);
  assert.match(html, /DEVELOPMENT/);
  assert.match(html, /Device follow-up on hold/);
  assert.match(svgNotes, /NETWORK ENGINEERING/);
  assert.match(svgNotes, /DEVELOPMENT/);
});

test('case study separates my contribution from production implementation', () => {
  assert.match(readme, /Developers implemented the production feature/);
  assert.match(readme, /defined the problem, requirements, feature scope, and information structure/);
  assert.match(readme, /I do not have a verified before-and-after metric/);
  assert.match(readme, /property-preservation operations/);
});

test('requirements and UAT match the confirmed feature scope', () => {
  for (const term of ['previous-shift activity', 'recent history', 'cross-team dependencies', 'priority notes']) {
    assert.match(reqs + uat, new RegExp(term, 'i'));
  }
  assert.match(reqs, /Developers implemented the production feature/);
  assert.match(uat, /attention-required items/);
  assert.doesNotMatch(reqs + uat, /daily, weekly, and monthly/i);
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
