/* V16 native Canvas verification. Usage: node prototype/qa-v16-render.cjs . docs/qa_v16 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {createRequire} = require('node:module');
const runtimeRequire = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
  ? createRequire(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'package.json'))
  : require;
const {createCanvas, loadImage} = runtimeRequire('@napi-rs/canvas');

async function main() {
  const repo = path.resolve(process.argv[2]);
  const output = path.resolve(process.argv[3]);
  const dir = path.join(repo, 'prototype');
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  class Element {
    constructor(id) {
      this.id = id;
      this.hidden = ['pause', 'result', 'help', 'illustration-control'].includes(id);
      this.style = {}; this.dataset = {}; this.events = {}; this.textContent = '';
      this.disabled = false; this.checked = true;
      this.classList = {toggle() {}, add() {}, remove() {}};
    }
    addEventListener(name, fn) { this.events[name] = fn; }
    focus() {} setPointerCapture() {}
  }
  const els = {};
  for (const match of html.matchAll(/id="([^"]+)"/g)) els[match[1]] = new Element(match[1]);
  const modes = ['duel', 'berserker', 'raven'].map(mode => {
    const element = new Element(mode); element.dataset.mode = mode; return element;
  });
  const actions = ['left', 'right', 'guard', 'dodge', 'light', 'heavy', 'shoot', 'special', 'reload'].map(action => {
    const element = new Element(action); element.dataset.action = action; return element;
  });
  const canvas = createCanvas(1200, 675);
  canvas.getBoundingClientRect = () => ({width: 1200, height: 675});
  els.game = canvas;
  const document = {getElementById: id => els[id], querySelectorAll: selector => selector === '[data-action]' ? actions : modes, addEventListener() {}, hidden: false};
  let queue = [], now = 1000, labels = [], drawn = [], textDraws = [], imageDraws = [];
  const imagesByObject = new Map();
  const ctx = canvas.getContext('2d');
  const nativeImage = ctx.drawImage.bind(ctx), nativeText = ctx.fillText.bind(ctx);
  ctx.drawImage = (image, ...args) => { const key = imagesByObject.get(image); drawn.push(key); imageDraws.push({key, args}); nativeImage(image, ...args); };
  ctx.fillText = (text, ...args) => { labels.push(text); textDraws.push({text, x: args[0], y: args[1]}); nativeText(text, ...args); };
  class ImageStub { set src(value) { this.onerror?.(); } }
  const context = {document, Image: ImageStub, navigator: {getGamepads: () => []}, requestAnimationFrame: fn => queue.push(fn), addEventListener() {}, console, GEARS_ASSETS: {}};
  context.window = context;
  vm.createContext(context);
  for (const source of ['engine.js', 'app.js']) vm.runInContext(fs.readFileSync(path.join(dir, source), 'utf8'), context);
  const api = context.GearsPrototype;
  const mapping = JSON.parse(fs.readFileSync(path.join(dir, 'asset-map.json'), 'utf8'));
  for (const [key, relative] of Object.entries(mapping)) {
    const image = await loadImage(path.join(repo, 'assets', relative));
    api.assets[key] = image; imagesByObject.set(image, key);
  }
  for (const key of ['marcus', 'raam', 'berserker', 'king_raven', 'stage']) assert(api.assets[key], key + ' must decode');
  function frame() {
    labels = []; drawn = []; textDraws = []; imageDraws = [];
    const callback = queue.shift(); now += 1000 / 60; callback(now);
  }
  fs.mkdirSync(output, {recursive: true});
  const checks = [];
  for (const [mode, key, label] of [['berserker', 'berserker', 'FAIBLESSE'], ['raven', 'king_raven', 'MOTEUR EXPOSÉ']]) {
    api.choose(mode); api.start();
    const game = api.getState(); game.enemy.state = 'exposed'; game.enemy.vulnerable = true; game.enemy.clock = 1000;
    api.setIllustrations(true); frame();
    assert(drawn.includes(key), mode + ' must draw its real image');
    assert(labels.includes(label), mode + ' must keep its weakness label');
    let weaknessAnchor;
    if (mode === 'berserker') {
      const labelY = textDraws.find(item => item.text === label).y;
      const imageTop = game.enemy.y + imageDraws.find(item => item.key === key).args[1];
      assert(labelY < imageTop, 'Berserker weakness text must stay above the full illustration');
      weaknessAnchor = {illustrated_label_baseline_y: labelY, illustration_canvas_top_y: imageTop, clear_gap_px: imageTop - labelY};
    }
    fs.writeFileSync(path.join(output, `canvas-${mode}-illustrated.png`), canvas.toBuffer('image/png'));
    api.setIllustrations(false); frame();
    assert(!drawn.includes(key), mode + ' must respect the disabled illustration option');
    assert(labels.includes(label), mode + ' fallback must keep its weakness label');
    if (mode === 'berserker') {
      const labelY = textDraws.find(item => item.text === label).y;
      assert.equal(labelY, game.enemy.y - game.enemy.h - 20, 'Fallback keeps its original weakness anchor');
      weaknessAnchor.fallback_label_baseline_y = labelY;
    }
    fs.writeFileSync(path.join(output, `canvas-${mode}-blockout.png`), canvas.toBuffer('image/png'));
    const savedImage = api.assets[key]; delete api.assets[key];
    api.setIllustrations(true); frame();
    assert(!drawn.includes(key), mode + ' must survive an absent image');
    assert(labels.includes(label), mode + ' missing-image fallback must keep its weakness label');
    api.assets[key] = savedImage;
    if (mode === 'berserker') {
      game.enemy.state = 'telegraph'; game.enemy.vulnerable = false; game.enemy.clock = 1000; game.enemy.move = 'charge';
      frame(); assert(labels.includes('CHARGE'), 'Charge telegraph must stay visible with the sprite');
    }
    checks.push({mode, asset: key, illustrated: 'pass', option_disabled: 'pass', image_absent: 'pass', weakness_label: 'pass', ...(weaknessAnchor ? {weakness_anchor: weaknessAnchor} : {})});
  }
  api.choose('duel'); api.start(); api.setIllustrations(true); frame();
  assert(drawn.includes('marcus') && drawn.includes('raam'), 'Existing duel images must still render');
  const report = {date: '2026-12-14', source_app_sha256: createHash('sha256').update(fs.readFileSync(path.join(dir, 'app.js'))).digest('hex'), renderer: '@napi-rs/canvas', dimensions: [1200, 675], loaded_assets: Object.keys(api.assets).sort(), checks, duel_images: 'pass', charge_telegraph: 'pass', browser_css_responsive_validation: 'not_run', historical_qa_files_modified: false};
  fs.writeFileSync(path.join(output, 'render-report-v16.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify(report, null, 2));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
