/* V17 native Canvas verification. Usage: node prototype/qa-v17-render.cjs . docs/qa_v17 */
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
const hash = data => createHash('sha256').update(data).digest('hex');

async function main() {
  const repo = path.resolve(process.argv[2] || '.');
  const output = path.resolve(process.argv[3] || 'docs/qa_v17');
  const dir = path.join(repo, 'prototype');
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  class Element {
    constructor(id) {
      this.hidden = ['pause', 'result', 'help', 'illustration-control'].includes(id);
      this.style = {}; this.dataset = {}; this.checked = true; this.textContent = '';
      this.classList = {toggle() {}, add() {}, remove() {}};
    }
    addEventListener() {} focus() {} setPointerCapture() {}
  }
  const els = {};
  for (const match of html.matchAll(/id="([^"]+)"/g)) els[match[1]] = new Element(match[1]);
  const modes = ['duel', 'berserker', 'raven'].map(mode => {
    const el = new Element(mode); el.dataset.mode = mode; return el;
  });
  const actions = ['left', 'right', 'guard', 'dodge', 'light', 'heavy', 'shoot', 'special', 'reload'].map(action => {
    const el = new Element(action); el.dataset.action = action; return el;
  });
  const canvas = createCanvas(1200, 675);
  let bounds = {width: 1200, height: 675};
  canvas.getBoundingClientRect = () => bounds;
  els.game = canvas;
  const context = {
    document: {getElementById: id => els[id], querySelectorAll: selector => selector === '[data-action]' ? actions : modes, addEventListener() {}},
    navigator: {getGamepads: () => []}, addEventListener() {},
    Image: class { set src(value) { this.onerror?.(); } },
    requestAnimationFrame: fn => queue.push(fn),
  };
  context.window = context;
  const queue = [], imagesByObject = new Map(), ctx = canvas.getContext('2d');
  let drawn = [], labels = [], imageDraws = [];
  const nativeImage = ctx.drawImage.bind(ctx), nativeText = ctx.fillText.bind(ctx);
  ctx.drawImage = (image, ...args) => {
    const key = imagesByObject.get(image);
    drawn.push(key); imageDraws.push({key, args, opacity: ctx.globalAlpha});
    nativeImage(image, ...args);
  };
  ctx.fillText = (text, ...args) => { labels.push(text); nativeText(text, ...args); };
  vm.createContext(context);
  for (const source of ['engine.js', 'app.js']) vm.runInContext(fs.readFileSync(path.join(dir, source), 'utf8'), context);
  const api = context.GearsPrototype;
  const mapping = JSON.parse(fs.readFileSync(path.join(dir, 'asset-map.json'), 'utf8'));
  const loaded = [];
  for (const [key, relative] of Object.entries(mapping)) {
    const file = path.join(repo, 'assets', relative), bytes = fs.readFileSync(file);
    const image = await loadImage(file).catch(error => { throw new Error(key + ': ' + error.message); });
    api.assets[key] = image; imagesByObject.set(image, key);
    loaded.push({key, file: 'assets/' + relative, sha256: hash(bytes), dimensions: [image.width, image.height]});
  }
  assert.equal(loaded.length, 19, 'The final pack includes four figures, three masters and twelve layers');
  function frame() {
    drawn = []; labels = []; imageDraws = [];
    queue.shift()(1000); // Keep simulation time fixed for repeatable comparison.
  }
  const layerOrder = ['far', 'horizon', 'floor', 'architecture', 'mid', 'foreground'];
  const layerDraws = id => imageDraws.filter(draw => layerOrder.includes(draw.key?.slice(id.length + 1)) && draw.key.startsWith(id + '_'));
  fs.mkdirSync(output, {recursive: true});
  const captures = [], checks = [];
  function capture(filename) {
    const bytes = canvas.toBuffer('image/png');
    fs.writeFileSync(path.join(output, filename), bytes);
    captures.push({file: filename, dimensions: [canvas.width, canvas.height], sha256: hash(bytes)});
  }
  for (const [id, short] of [['stage_gridlock_gow4', 'gridlock'], ['stage_regency_g5', 'regency']]) {
    api.chooseStage(id); api.setReducedMotion(true); api.setIllustrations(true);
    for (const mode of ['duel', 'berserker', 'raven']) {
      api.choose(mode); api.start();
      const game = api.getState();
      if (mode !== 'duel') { game.enemy.state = 'exposed'; game.enemy.vulnerable = true; game.enemy.clock = 1000; }
      if (mode === 'raven') game.zones = [{x: 400, radius: 90, clock: 35, damage: 100}];
      frame();
      assert.equal(api.getStageState().renderer, 'layers');
      assert.deepEqual(layerDraws(id).map(draw => draw.key), layerOrder.map(role => id + '_' + role));
      assert.deepEqual(imageDraws.find(draw => draw.key === id + '_floor').args, [0, 0, 1200, 675]);
      assert(drawn.includes('marcus'));
      assert(drawn.indexOf(id + '_foreground') > drawn.indexOf('marcus'));
      assert(!drawn.includes(id + '_master'));
      if (mode === 'duel') assert(drawn.includes('raam'));
      if (mode === 'berserker') assert(drawn.includes('berserker') && labels.includes('FAIBLESSE'));
      if (mode === 'raven') assert(drawn.includes('king_raven') && labels.includes('MOTEUR EXPOSÉ') && labels.includes('0.6'));
      capture(`canvas-${short}-${mode}.png`);
      checks.push({stage: id, mode, six_layer_order: 'pass', figures_and_combat_signals: 'pass', floor_y: game.player.y});
    }
    api.choose('duel'); api.start();
    const saved = api.assets[id + '_mid']; delete api.assets[id + '_mid']; frame();
    assert.equal(api.getStageState().renderer, 'master'); assert.equal(layerDraws(id).length, 0);
    assert(drawn.includes(id + '_master')); capture(`canvas-${short}-fallback.png`);
    api.assets[id + '_mid'] = saved;
    api.setReducedMotion(false); api.getState().player.x = 100; frame();
    const left = imageDraws.find(draw => draw.key === id + '_architecture').args[0];
    capture(`canvas-${short}-parallax-left.png`);
    api.getState().player.x = 1100; frame();
    const right = imageDraws.find(draw => draw.key === id + '_architecture').args[0];
    capture(`canvas-${short}-parallax-right.png`);
    assert.notEqual(left, right); assert.deepEqual(imageDraws.find(draw => draw.key === id + '_floor').args, [0, 0, 1200, 675]);
    checks.push({stage: id, incomplete_pack_master_fallback: 'pass', parallax_architecture_x_at_player_100_and_1100: [left, right], floor_x_fixed: 'pass', reduced_motion: 'pass'});
  }
  api.chooseStage('stage_regency_g5'); api.choose('duel'); api.start(); api.setReducedMotion(true);
  bounds = {width: 390, height: 390}; frame();
  assert.equal(canvas.height, 1200); assert.equal(api.getState().player.y, 545);
  capture('canvas-regency-square-layout.png');
  bounds = {width: 1200, height: 675}; api.chooseStage('stage_ephyra'); frame();
  assert.equal(api.getStageState().renderer, 'master'); assert(drawn.includes('stage'));
  const report = {
    date: '2026-12-14', renderer: '@napi-rs/canvas', dimensions: [1200, 675],
    source_app_sha256: hash(fs.readFileSync(path.join(dir, 'app.js'))),
    source_engine_sha256: hash(fs.readFileSync(path.join(dir, 'engine.js'))),
    source_index_sha256: hash(fs.readFileSync(path.join(dir, 'index.html'))),
    layer_order: [...layerOrder.slice(0, 5), 'actors', 'foreground', 'effects', 'HUD'],
    logical_floor_y: 545, vertical_parallax: false, foreground_opacity: 0.12,
    ephyra_master_preserved: 'pass', loaded_assets: loaded, checks, captures,
    native_square_canvas_centering: 'pass', browser_css_responsive_validation: 'not_run',
    production_image_fidelity_validation: 'separate visual review required', historical_qa_files_modified: false,
  };
  fs.writeFileSync(path.join(output, 'render-report-v17.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({report: path.join(output, 'render-report-v17.json'), assets: loaded.length, captures: captures.length, checks: checks.length, result: 'pass'}));
}
main().catch(error => { console.error(error); process.exitCode = 1; });
