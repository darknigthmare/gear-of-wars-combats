/* V22 native Canvas verification. Usage: node prototype/qa-v22-render.cjs [repo] [output-dir] */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {createRequire} = require('node:module');
const {spawnSync} = require('node:child_process');
if (!global.gc) {
  const child = spawnSync(process.execPath, ['--expose-gc', __filename, ...process.argv.slice(2)], {stdio: 'inherit'});
  if (child.error) throw child.error;
  process.exit(child.status ?? 1);
}
const runtimeRequire = process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
  ? createRequire(path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'package.json'))
  : require;
const {createCanvas, loadImage} = runtimeRequire('@napi-rs/canvas');
const hash = data => createHash('sha256').update(data).digest('hex');

async function main() {
  const repo = path.resolve(process.argv[2] || path.join(__dirname, '..'));
  const output = path.resolve(process.argv[3] || path.join(repo, 'docs/qa_v22'));
  const dir = path.join(repo, 'prototype');
  const html = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
  const stageIds = ['stage_ephyra', 'stage_gridlock_gow4', 'stage_regency_g5', 'stage_nexus_g5', 'stage_vasgar_airport', 'stage_river_g5', 'stage_tomb_g5', 'stage_village_g5', 'stage_dawn_g5', 'stage_ritual_g5', 'stage_clocktower_g5', 'stage_jacinto', 'stage_galangi_beach'];
  const registrationOffsets = {stage_vasgar_airport: {mid: -55}};
  assert.deepEqual([...html.matchAll(/<option value="(stage_[^"]+)">/g)].map(match => match[1]), stageIds);
  const previous = JSON.parse(fs.readFileSync(path.join(repo, 'docs/qa_v21/render-report-v21.json'), 'utf8'));
  assert.equal(hash(fs.readFileSync(path.join(dir, 'engine.js'))), previous.source_engine_sha256, 'V22 preserves the V21 combat engine');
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
  const queue = [], events = {}, imagesByObject = new Map(), ctx = canvas.getContext('2d');
  const context = {
    document: {getElementById: id => els[id], querySelectorAll: selector => selector === '[data-action]' ? actions : modes, addEventListener: (name, fn) => {events[name] = fn;}},
    navigator: {getGamepads: () => []}, addEventListener() {}, matchMedia: () => ({matches: true}),
    Image: class { set src(value) { this.onerror?.(); } },
    requestAnimationFrame: fn => queue.push(fn),
  };
  context.window = context;
  let drawn = [], labels = [], imageDraws = [], trace = [];
  const nativeImage = ctx.drawImage.bind(ctx), nativeText = ctx.fillText.bind(ctx);
  ctx.drawImage = (image, ...args) => {
    assert(args.every(Number.isFinite), 'All Canvas draw coordinates are finite');
    const key = imagesByObject.get(image);
    drawn.push(key); trace.push(key); imageDraws.push({key, args, opacity: ctx.globalAlpha});
    nativeImage(image, ...args);
  };
  ctx.fillText = (text, ...args) => { labels.push(text); trace.push('text:' + text); nativeText(text, ...args); };
  vm.createContext(context);
  for (const source of ['engine.js', 'app.js']) vm.runInContext(fs.readFileSync(path.join(dir, source), 'utf8'), context);
  const api = context.GearsPrototype;
  assert.equal(api.getStageState().id, 'stage_ephyra');
  assert.equal(api.getStageState().reducedMotion, true, 'Initial reduced-motion preference is respected');
  const mapping = JSON.parse(fs.readFileSync(path.join(dir, 'asset-map.json'), 'utf8'));
  assert.equal(Object.keys(mapping).length, 89, 'Four figures, thirteen masters and seventy-two layers');
  assert.equal(previous.loaded_assets.length, 75, 'The V21 baseline contains seventy-five original PNGs');
  assert.deepEqual(previous.stage_choices, stageIds.slice(0, 11));
  const loaded = [];
  for (const [key, relative] of Object.entries(mapping)) {
    const file = path.join(repo, 'assets', relative), bytes = fs.readFileSync(file);
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', key + ' has a PNG signature');
    assert.equal(bytes.subarray(12, 16).toString(), 'IHDR');
    loaded.push({key, file: 'assets/' + relative, sha256: hash(bytes), dimensions: [bytes.readUInt32BE(16), bytes.readUInt32BE(20)]});
  }
  for (const old of previous.loaded_assets) {
    const current = loaded.find(item => item.key === old.key);
    assert(current && current.sha256 === old.sha256, old.key + ' must preserve its V21 source bytes');
  }
  const decodedKeys = new Set(), figureKeys = new Set(['marcus', 'raam', 'berserker', 'king_raven']);
  async function decode(key) {
    const record = loaded.find(item => item.key === key);
    const image = await loadImage(path.join(repo, record.file)).catch(error => {throw new Error(key + ': ' + error.message);});
    assert.deepEqual([image.width, image.height], record.dimensions, key + ' decodes at its native PNG dimensions');
    api.assets[key] = image; imagesByObject.set(image, key); decodedKeys.add(key);
  }
  async function loadStage(id) {
    for (const key of Object.keys(api.assets)) {
      if (figureKeys.has(key)) continue;
      imagesByObject.delete(api.assets[key]); delete api.assets[key];
    }
    global.gc();
    const keys = id === 'stage_ephyra' ? ['stage'] : Object.keys(mapping).filter(key => key.startsWith(id + '_'));
    for (const key of keys) await decode(key);
  }
  global.gc();
  for (const key of figureKeys) await decode(key);
  function frame() {
    drawn = []; labels = []; imageDraws = []; trace = [];
    queue.shift()(1000); // Keep simulation time fixed for repeatable comparison.
  }
  const layerOrder = ['far', 'horizon', 'floor', 'architecture', 'mid', 'foreground'];
  const stageLayerOrders = {...Object.fromEntries(['stage_ritual_g5', 'stage_clocktower_g5', 'stage_galangi_beach'].map(id => [id, ['far', 'floor', 'horizon', 'architecture', 'mid', 'foreground']])), stage_jacinto: layerOrder};
  const stageForegroundOpacity = {stage_ritual_g5: 1, stage_clocktower_g5: 1, stage_jacinto: 1, stage_galangi_beach: 1};
  const layerDraws = id => imageDraws.filter(draw => layerOrder.includes(draw.key?.slice(id.length + 1)) && draw.key.startsWith(id + '_'));
  const allLayerDraws = () => imageDraws.filter(draw => stageIds.slice(1).some(id => layerOrder.some(role => draw.key === id + '_' + role)));
  fs.mkdirSync(output, {recursive: true});
  const captures = [], checks = [];
  function capture(filename) {
    const review = createCanvas(800, Math.round(800 * canvas.height / canvas.width));
    review.getContext('2d').drawImage(canvas, 0, 0, review.width, review.height);
    const bytes = review.toBuffer('image/png');
    fs.writeFileSync(path.join(output, filename), bytes);
    captures.push({file: filename, dimensions: [review.width, review.height], runtime_canvas_dimensions: [canvas.width, canvas.height], sha256: hash(bytes)});
  }
  for (const [id, short] of [['stage_jacinto', 'jacinto'], ['stage_galangi_beach', 'galangi']]) {
    await loadStage(id);
    const expectedY = key => key.endsWith('_far') ? -2 : (registrationOffsets[id]?.[key.slice(id.length + 1)] ?? 0);
    const verifyY = () => assert(layerDraws(id).every(draw => draw.args[1] === expectedY(draw.key)), 'Only the documented fixed registration offset may move a layer vertically');
    api.start();
    const before = api.getState(); before.player.hp = 700; before.player.meter = 32;
    const snapshot = JSON.stringify(before);
    els['stage-select'].value = id; els['stage-select'].onchange();
    assert.equal(api.getState(), before); assert.equal(JSON.stringify(before), snapshot, 'Stage choice preserves the complete combat state');
    assert.equal(api.getStageState().id, id);
    api.setReducedMotion(true); api.setIllustrations(true);
    for (const mode of ['duel', 'berserker', 'raven']) {
      api.choose(mode); api.start();
      const game = api.getState();
      if (mode !== 'duel') {game.enemy.state = 'exposed'; game.enemy.vulnerable = true; game.enemy.clock = 1000;}
      if (mode === 'raven') game.zones = [{x: 400, radius: 90, clock: 35, damage: 100}];
      frame();
      assert.equal(api.getStageState().renderer, 'layers');
      assert.deepEqual(layerDraws(id).map(draw => draw.key), (stageLayerOrders[id] || layerOrder).map(role => id + '_' + role));
      assert.equal(allLayerDraws().length, 6, 'No layer from another composition is mixed in');
      assert.deepEqual(imageDraws.find(draw => draw.key === id + '_floor').args, [0, 0, 1200, 675]);
      assert.equal(game.player.y, 545);
      verifyY();
      assert.deepEqual(JSON.parse(JSON.stringify(api.getStageState().registrationOffsetY)), registrationOffsets[id] || {});
      assert(drawn.includes('marcus'));
      assert(drawn.indexOf(id + '_foreground') > drawn.indexOf('marcus'));
      assert(trace.indexOf(id + '_foreground') < trace.indexOf('text:GARDE'), 'HUD remains above foreground');
      assert(Math.abs(imageDraws.find(draw => draw.key === id + '_foreground').opacity - (stageForegroundOpacity[id] ?? .12)) <= 1 / 255,
        'Native Canvas may quantize the requested foreground alpha by one 8-bit step');
      assert(!drawn.includes(id + '_master'));
      if (mode === 'duel') assert(drawn.includes('raam'));
      if (mode === 'berserker') assert(drawn.includes('berserker') && labels.includes('FAIBLESSE'));
      if (mode === 'raven') assert(drawn.includes('king_raven') && labels.includes('MOTEUR EXPOSÉ') && labels.includes('0.6'));
      capture(`canvas-${short}-${mode}.png`);
      checks.push({stage: id, mode, six_layer_order: 'pass', single_composition: 'pass', foreground_and_hud_order: 'pass', figures_and_combat_signals: 'pass', floor_y: game.player.y});
    }
    api.choose('duel'); api.start();
    for (const missingRole of layerOrder) {
      const key = id + '_' + missingRole, saved = api.assets[key]; delete api.assets[key]; frame();
      assert.equal(api.getStageState().renderer, 'master'); assert.equal(api.getStageState().loadedLayers, 5);
      assert.equal(allLayerDraws().length, 0); assert(drawn.includes(id + '_master'));
      if (missingRole === 'mid') capture(`canvas-${short}-fallback.png`);
      api.assets[key] = saved;
    }
    const floor = api.assets[id + '_floor'], master = api.assets[id + '_master'];
    delete api.assets[id + '_floor']; delete api.assets[id + '_master']; frame();
    assert.equal(api.getStageState().renderer, 'blockout'); assert.equal(allLayerDraws().length, 0);
    assert(!drawn.includes('stage'), 'Missing selected master does not silently substitute Ephyra');
    api.assets[id + '_floor'] = floor; api.assets[id + '_master'] = master;
    api.setReducedMotion(false); api.getState().player.x = 100; frame();
    verifyY();
    const left = imageDraws.find(draw => draw.key === id + '_architecture').args[0];
    capture(`canvas-${short}-parallax-left.png`);
    api.getState().player.x = 1100; frame();
    const right = imageDraws.find(draw => draw.key === id + '_architecture').args[0];
    assert.notEqual(left, right); assert.deepEqual(imageDraws.find(draw => draw.key === id + '_floor').args, [0, 0, 1200, 675]);
    verifyY();
    capture(`canvas-${short}-parallax-right.png`);
    api.setReducedMotion(true); frame();
    verifyY();
    assert(imageDraws.find(draw => draw.key === id + '_architecture').args[0] === 0,
      'Reduced motion removes horizontal drift, accepting both JavaScript zero signs');
    api.setIllustrations(false); frame();
    assert.equal(layerDraws(id).length, 6); assert(!drawn.includes('marcus'));
    api.setIllustrations(true);
    checks.push({stage: id, selector_preserves_combat: 'pass', all_six_missing_role_cases_master_fallback: 'pass', missing_master_blockout: 'pass', parallax_architecture_x_at_player_100_and_1100: [left, right], floor_x_fixed: 'pass', no_vertical_parallax: 'pass', static_registration_offsets: registrationOffsets[id] || {}, static_registration_independent_of_motion: 'pass', reduced_motion: 'pass', fighter_toggle_independent: 'pass'});
  }
  api.choose('duel'); api.start(); api.setReducedMotion(true); api.setIllustrations(true);
  for (const id of stageIds.slice(0, 11)) {
    await loadStage(id);
    assert(api.chooseStage(id)); frame();
    assert.equal(api.getStageState().renderer, id === 'stage_ephyra' ? 'master' : 'layers');
    if (id === 'stage_ephyra') {assert(drawn.includes('stage')); assert.equal(allLayerDraws().length, 0);}
    else {
      assert.equal(layerDraws(id).length, 6); assert.equal(allLayerDraws().length, 6);
      assert.deepEqual(imageDraws.find(draw => draw.key === id + '_floor').args, [0, 0, 1200, 675]);
      assert.equal(imageDraws.find(draw => draw.key === id + '_mid').args[1], registrationOffsets[id]?.mid || 0);
      assert.deepEqual(layerDraws(id).map(draw => draw.key), (stageLayerOrders[id] || layerOrder).map(role => id + '_' + role));
      assert(Math.abs(imageDraws.find(draw => draw.key === id + '_foreground').opacity - (stageForegroundOpacity[id] ?? .12)) <= 1 / 255);
    }
    capture(`canvas-existing-${id}-duel.png`);
    checks.push({stage: id, existing_stage_selection_preserved: 'pass', native_canvas_render: 'pass'});
  }
  await loadStage('stage_galangi_beach');
  api.chooseStage('stage_galangi_beach'); api.choose('duel'); api.start(); api.setReducedMotion(true);
  bounds = {width: 390, height: 390}; frame();
  assert.equal(canvas.height, 1200); assert.equal(api.getState().player.y, 545);
  capture('canvas-galangi-square-layout.png');
  events.keydown({target: {tagName: 'SELECT'}, key: 'ArrowRight', preventDefault() {assert.fail('The stage selector keeps its native keyboard navigation');}});
  assert.equal(decodedKeys.size, 89, 'Every mapped PNG was decoded in a tested scene');
  const report = {
    date: '2026-12-14', pass: 'V22', baseline_commit: '372fa5934e4c32eed0ed3c8b6701b63834d49297', renderer: '@napi-rs/canvas', dimensions: [1200, 675], review_capture_width: 800, native_source_images_resized: false,
    source_app_sha256: hash(fs.readFileSync(path.join(dir, 'app.js'))),
    source_engine_sha256: hash(fs.readFileSync(path.join(dir, 'engine.js'))),
    source_index_sha256: hash(fs.readFileSync(path.join(dir, 'index.html'))),
    source_asset_map_sha256: hash(fs.readFileSync(path.join(dir, 'asset-map.json'))),
    layer_order: [...layerOrder.slice(0, 5), 'actors', 'foreground', 'effects', 'HUD'],
    stage_choices: stageIds, logical_floor_y: 545, vertical_parallax: false, foreground_opacity: .12,
    static_registration_offsets: registrationOffsets, stage_layer_orders: stageLayerOrders, stage_foreground_opacity: stageForegroundOpacity,
    previous_seventy_five_sources_byte_identical: true, source_engine_unchanged_from_v21: true,
    loaded_assets: loaded, checks, captures, native_square_canvas_centering: 'pass',
    decoded_png_count: decodedKeys.size, image_loading_strategy: 'four persistent figures and one stage decoded at a time; explicit collection between stages',
    browser_css_responsive_validation: 'not_run', real_file_browser_validation: 'not_run',
    production_image_fidelity_validation: 'separate visual review required', historical_qa_files_modified: false,
    execution_argv: process.argv.slice(1), test_command: 'node prototype/qa-v22-render.cjs . docs/qa_v22', result: 'pass',
  };
  fs.writeFileSync(path.join(output, 'render-report-v22.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({report: path.join(output, 'render-report-v22.json'), assets: loaded.length, captures: captures.length, checks: checks.length, result: 'pass'}));
}
main().catch(error => {console.error(error); process.exitCode = 1;});
