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
 const module = {exports: {}};
 vm.runInNewContext(outputText, {
  module, exports: module.exports,
  require(name) {
   assert(Object.hasOwn(dependencies, name), 'Unexpected test dependency: ' + name);
   return dependencies[name];
  },
  ...globals,
 });
 return module.exports;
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
    {id: 'game', title: 'Sloan Park'}, {id: 'practice', title: 'Practice'},
   ]},
   '@/data/guide-map': {activityLandmarks: {game: []}, activityMapNotes: {}},
   '@/components/illustrations/ExperienceArt': {ExperienceArt: 'ExperienceArt'},
   '@/components/layout/SeasonNotice': {SeasonNotice: 'SeasonNotice'},
   './MapHotspots': {MapHotspots: 'MapHotspots'},
  }, {window: {AudioContext: class {constructor() {throw new Error('audio unavailable');}}}});
  const tree = ExploreGuide({mapArtwork: null});
  const choices = tree.props.children[0].props.children;
  findButton(choices[0]).props.onClick(); // Already-active topic must not register again.
  findButton(choices[1]).props.onClick();
  assert.deepEqual(updates, ['game', 'practice']);
  const expected = ['guide_topic_select', {topic: 'practice'}];
  await new Promise(setImmediate); // Node's test runner also fails on escaped rejections.
  assert.deepEqual(events, mode === 'working' ? [JSON.stringify(expected)] : []);
 });
}
