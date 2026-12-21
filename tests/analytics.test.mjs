import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';
import ts from 'typescript';

function loadTypescript(path, dependencies, globals = {}) {
 const source = readFileSync(new URL('../' + path, import.meta.url), 'utf8');
 const {outputText} = ts.transpileModule(source, {
  fileName: path,
  compilerOptions: {
   module: ts.ModuleKind.CommonJS,
   target: ts.ScriptTarget.ES2022,
   jsx: ts.JsxEmit.ReactJSX,
   esModuleInterop: true,
  },
 });
 const testModule = {exports: {}};
 vm.runInNewContext(outputText, {
  module: testModule, exports: testModule.exports,
  require(name) {
   assert(Object.hasOwn(dependencies, name), 'Unexpected test dependency: ' + name);
   return dependencies[name];
  },
  ...globals,
 });
 return testModule.exports;
}

function findButton(tree) {
 if (tree?.type === 'button') return tree;
 const children = Array.isArray(tree) ? tree : tree?.props?.children;
 for (const child of Array.isArray(children) ? children : children ? [children] : []) {
  const match = findButton(child);
  if (match) return match;
 }
}

const {trackBestEffort} = loadTypescript('src/lib/analytics-safety.ts', {});
for (const mode of ['working', 'missing', 'throwing', 'rejecting']) {
 test('guide interaction still works with ' + mode + ' analytics', async () => {
  const updates = [], events = [];
  const track = (...event) => {
   if (mode === 'throwing') throw new Error('tracker unavailable');
   if (mode === 'rejecting') return Promise.reject(new Error('tracker unavailable'));
   if (mode === 'working') events.push(JSON.stringify(event));
  };
  const create = (type, props) => ({type, props});
  const react = {
   useState: initial => [initial, next => updates.push(typeof next === 'function' ? next(initial) : next)],
   useId: () => 'guide-control',
   useSyncExternalStore: () => true,
   useEffect() {},
   useRef: initial => ({current: initial}),
  };
  const {ExploreGuide} = loadTypescript('src/components/guide/ExploreGuide.tsx', {
   react,
   'react/jsx-runtime': {jsx: create, jsxs: create, Fragment: 'Fragment'},
   '@vercel/analytics': {track: mode === 'missing' ? undefined : track},
   '@/lib/analytics-safety': {trackBestEffort},
   'next/image': 'Image',
   'next/link': 'Link',
   '@/data/experiences': {experiences: [
    {id: 'game', title: 'Sloan Park'}, {id: 'practice', title: 'Practice'}, {id: 'food', title: 'Eat & drink'},
   ]},
   '@/components/illustrations/ExperienceArt': {ExperienceArt: 'ExperienceArt'},
   '@/components/layout/SeasonNotice': {SeasonNotice: 'SeasonNotice'},
  }, {window: {AudioContext: class {constructor() {throw new Error('audio unavailable');}}}});
  const tree = ExploreGuide({guides: {game: null, practice: null}});
  const choices = tree.props.children[0].props.children;
  assert.equal(choices.length, 2, 'Only activities with homepage panels get buttons');
  findButton(choices[0]).props.onClick(); // Already-active topic must not register again.
  findButton(choices[1]).props.onClick();
  assert.deepEqual(updates, ['game', 'practice']);
  const expected = ['guide_topic_select', {topic: 'practice'}];
  await new Promise(setImmediate); // Node's test runner also fails on escaped rejections.
  assert.deepEqual(events, mode === 'working' ? [JSON.stringify(expected)] : []);
 });
}

test('Vercel host filter drops page views and custom events without changing events on custom domains', () => {
 const create = (type, props) => ({type, props});
 const Analytics = 'Analytics';
 const dependencies = {
  '@vercel/analytics/next': {Analytics},
  'react/jsx-runtime': {jsx: create},
 };
 for (const [hostname, blocked] of [
  ['project.vercel.app', true],
  ['preview.team.vercel.app', true],
  ['example.com', false],
  ['project.vercel.app.example.com', false],
 ]) {
  const {WebAnalytics} = loadTypescript('src/components/WebAnalytics.tsx', dependencies, {
   window: {location: {hostname}},
  });
  const component = WebAnalytics();
  assert.equal(component.type, Analytics);
  for (const type of ['pageview', 'event']) {
   const event = {type, url: 'https://example.com/'};
   assert.equal(component.props.beforeSend(event), blocked ? null : event);
  }
 }
});

test('hotel link clicks report the hotel and provider while ticket links are excluded', () => {
 const events = [];
 const create = (type, props) => ({type, props});
 const links = {
  courtyard: {href: 'https://example.com/courtyard', provider: 'Marriott', affiliate: false},
  tickets: {href: 'https://example.com/tickets', provider: 'Cubs', affiliate: false},
 };
 const {BookingLink} = loadTypescript('src/components/ui/BookingLink.tsx', {
  'react/jsx-runtime': {jsx: create, jsxs: create},
  '@vercel/analytics': {track: (...event) => events.push(JSON.stringify(event))},
  '@/lib/analytics-safety': {trackBestEffort},
  '@/components/ui/ExternalLink': {ExternalLink: 'ExternalLink'},
  '@/data/booking': {bookingLinks: links},
 });
 for (const id of ['courtyard', 'tickets']) {
  const link = BookingLink({id, children: 'Open'}).props.children[0];
  assert.equal(link.props.href, links[id].href);
  link.props.onClick();
 }
 assert.deepEqual(events, [JSON.stringify(['hotel_booking_click', {hotel: 'courtyard', provider: 'Marriott'}])]);
});
