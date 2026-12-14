/* V20 offline pack. Usage: node prototype/qa-v20-bundle.cjs [repo] [qa-output-dir] */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const repo = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const output = path.resolve(process.argv[3] || path.join(repo, 'docs/qa_v20'));
const dir = path.join(repo, 'prototype');
const hash = data => createHash('sha256').update(data).digest('hex');
const relative = file => path.relative(repo, file).split(path.sep).join('/');
const outputFile = path.join(dir, 'Gears_Combats_Prototype.html');
const htmlBytes = fs.readFileSync(outputFile), html = htmlBytes.toString('utf8');
const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
assert(scripts.length >= 4, 'Initialization, data scripts, engine and app must be present');
assert.equal(scripts[0][1], '');
assert.equal(scripts[0][2], 'window.GEARS_EMBEDDED_ASSETS={};window.GEARS_ASSETS=window.GEARS_EMBEDDED_ASSETS;');
const context = {}; context.window = context; vm.createContext(context);
vm.runInContext(scripts[0][2], context);
const scriptFiles = [], dataTags = scripts.slice(1, -2);
for (const [index, tag] of dataTags.entries()) {
  const expected = `Gears_Combats_Assets_${String(index + 1).padStart(2, '0')}.js`;
  assert.equal(tag[1], ` src="${expected}"`, 'Data scripts must be ordered classic local scripts, without async/defer/module');
  assert.equal(tag[2], '');
  const filename = path.join(dir, expected), bytes = fs.readFileSync(filename);
  assert(bytes.length < 8 * 1024 * 1024, expected + ' must stay below 8 MiB');
  assert(4 * Math.ceil(bytes.length / 3) + 4096 < 16 * 1024 * 1024, expected + ' must fit the connector when base64 encoded');
  vm.runInContext(bytes.toString('utf8'), context, {filename: expected});
  scriptFiles.push({file: relative(filename), bytes: bytes.length, sha256: hash(bytes)});
}
assert.equal(context.GEARS_ASSETS, context.GEARS_EMBEDDED_ASSETS, 'The renderer and data scripts share the same asset object');
const assets = context.GEARS_ASSETS;
const mapping = JSON.parse(fs.readFileSync(path.join(dir, 'asset-map.json'), 'utf8'));
assert.equal(Object.keys(assets).length, 61);
assert.deepEqual(Object.keys(assets), Object.keys(mapping));
const verifiedAssets = [];
for (const [key, file] of Object.entries(mapping)) {
  assert.match(assets[key], /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/);
  const decoded = Buffer.from(assets[key].split(',')[1], 'base64');
  const source = fs.readFileSync(path.join(repo, 'assets', file));
  assert(decoded.equals(source), key + ' must retain every original PNG byte');
  verifiedAssets.push({key, source: 'assets/' + file, bytes: source.length, sha256: hash(source)});
}
const engine = fs.readFileSync(path.join(dir, 'engine.js'), 'utf8');
const app = fs.readFileSync(path.join(dir, 'app.js'), 'utf8').replace(/^  const paths=\{[^\n]*\};$/m, '  const paths={...(window.GEARS_ASSETS||{})};');
const template = fs.readFileSync(path.join(dir, 'index.html'), 'utf8');
assert.equal(scripts.at(-2)[1], ''); assert.equal(scripts.at(-2)[2], engine);
assert.equal(scripts.at(-1)[1], ''); assert.equal(scripts.at(-1)[2], app);
assert.doesNotMatch(html, /\b(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);
assert.doesNotMatch(html, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|@import\s|url\(\s*["']?(?:https?:|\/\/)/i);
assert.doesNotMatch(html, /\.\.\/assets\//);
assert(htmlBytes.length < 8 * 1024 * 1024);
const standaloneFile = path.join(dir, 'Gears_Combats_Prototype_Standalone.html');
const standaloneSize = fs.statSync(standaloneFile).size;
const finalDataTag = dataTags.at(-1);
const expectedBundle = template.replace('<script src="engine.js"></script>', `${scripts.slice(0, -2).map(tag => tag[0]).join('\n')}\n<script>${engine}</script>`).replace('<script src="app.js"></script>', `<script>${app}</script>`);
assert.equal(html, expectedBundle, 'HTML, CSS, engine, app and ordered asset tags must all be current');
// Compare the exact reconstructed standalone in bounded chunks, retaining no second large HTML string.
const standaloneFd = fs.openSync(standaloneFile, 'r'), readBuffer = Buffer.alloc(256 * 1024), standaloneHash = createHash('sha256');
let standaloneOffset = 0;
function verifyStandalonePart(text) {
  const expected = Buffer.from(text);
  for (let offset = 0; offset < expected.length; offset += readBuffer.length) {
    const length = Math.min(readBuffer.length, expected.length - offset);
    assert.equal(fs.readSync(standaloneFd, readBuffer, 0, length, standaloneOffset), length, 'Standalone is not truncated');
    const actual = readBuffer.subarray(0, length);
    assert(actual.equals(expected.subarray(offset, offset + length)), 'Standalone reconstruction must retain every byte at offset ' + standaloneOffset);
    standaloneHash.update(actual); standaloneOffset += length;
  }
}
try {
  verifyStandalonePart(html.slice(0, scripts[0].index));
  verifyStandalonePart('<script>window.GEARS_ASSETS={');
  for (const [index, [key, value]] of Object.entries(assets).entries()) verifyStandalonePart((index ? ',' : '') + JSON.stringify(key) + ':' + JSON.stringify(value));
  verifyStandalonePart('};</script>');
  verifyStandalonePart(html.slice(finalDataTag.index + finalDataTag[0].length));
  assert.equal(standaloneOffset, standaloneSize, 'Standalone has no trailing bytes');
} finally {fs.closeSync(standaloneFd);}
const standaloneSha = standaloneHash.digest('hex');
assert.equal(spawnSync('git', ['check-ignore', '-q', relative(standaloneFile)], {cwd: repo}).status, 0, 'The separate standalone output must be ignored');
const renderReport = JSON.parse(fs.readFileSync(path.join(output, 'render-report-v20.json'), 'utf8'));
for (const [file, field] of [['app.js', 'source_app_sha256'], ['engine.js', 'source_engine_sha256'], ['index.html', 'source_index_sha256'], ['asset-map.json', 'source_asset_map_sha256']]) {
  assert.equal(hash(fs.readFileSync(path.join(dir, file))), renderReport[field], file + ' must match the validated Canvas sources');
}
for (const loaded of renderReport.loaded_assets) {
  assert.equal(verifiedAssets.find(item => item.key === loaded.key)?.sha256, loaded.sha256, loaded.key + ' must match the Canvas-loaded PNG');
}
const stageIds = ['stage_ephyra', 'stage_gridlock_gow4', 'stage_regency_g5', 'stage_nexus_g5', 'stage_vasgar_airport', 'stage_river_g5', 'stage_tomb_g5', 'stage_village_g5', 'stage_dawn_g5'];
assert.deepEqual([...html.matchAll(/<option value="(stage_[^"]+)">/g)].map(match => match[1]), stageIds);
assert.deepEqual(renderReport.stage_choices, stageIds);
assert.deepEqual(renderReport.static_registration_offsets, {stage_vasgar_airport: {mid: -55}});
const roles = ['far', 'horizon', 'architecture', 'mid', 'floor', 'foreground'];
const counts = Object.fromEntries(stageIds.slice(1).map(id => {
  const count = roles.filter(role => assets[id + '_' + role]).length;
  assert.equal(count, 6); assert(assets[id + '_master']); return [id, count];
}));
const previous = JSON.parse(fs.readFileSync(path.join(repo, 'docs/qa_v19/build-report-v19.json'), 'utf8'));
assert.equal(previous.verified_assets.length, 47, 'The V19 baseline contains forty-seven original PNGs');
for (const old of previous.verified_assets) {
  assert.equal(verifiedAssets.find(item => item.key === old.key)?.sha256, old.sha256, old.key + ' must remain byte-identical to V19');
}
const oldRender = JSON.parse(fs.readFileSync(path.join(repo, 'docs/qa_v19/render-report-v19.json'), 'utf8'));
assert.equal(hash(engine), oldRender.source_engine_sha256);
const report = {
  date: '2026-12-14', file: relative(outputFile), bytes: htmlBytes.length, sha256: hash(htmlBytes),
  offline_bundle: true, external_network_dependencies: false,
  embedded_asset_keys: Object.keys(assets), embedded_assets_sha256_match_source: true,
  relative_script_dependencies: true, relative_script_scope: 'adjacent local files only', relative_image_dependencies: false,
  script_files: scriptFiles, script_size_limit_bytes: 8 * 1024 * 1024,
  scripts_before_engine_and_app: true, reconstructed_standalone_identical: true,
  current_template_code_and_asset_bytes_verified: true, source_files_match_v20_render_report: true,
  previous_forty_seven_sources_byte_identical: true, source_engine_unchanged_from_v19: true,
  stage_choices: stageIds, stage_layer_counts: counts, verified_assets: verifiedAssets,
  static_registration_offsets: renderReport.static_registration_offsets,
  standalone: {file: relative(standaloneFile), bytes: standaloneSize, sha256: standaloneSha, ignored_by_git: true, build_command: 'node prototype/build.mjs --standalone', verification: 'exact byte comparison streamed from the current template, code and ordered embedded assets'},
  historical_v19: {baseline_commit: '4191d5b783ebf91b770af1d4689e3ffcf60385b2', report: 'docs/qa_v19/build-report-v19.json', standalone_sha256: previous.standalone.sha256, note: 'V19 reports are read only. The V19 standalone is reconstructed from that historical revision; the current --standalone output is V20.'},
  real_file_browser_validation: 'not_run', browser_css_responsive_validation: 'not_run',
  execution_argv: process.argv.slice(1), test_command: 'node prototype/qa-v20-bundle.cjs . docs/qa_v20', result: 'pass',
};
fs.mkdirSync(output, {recursive: true});
fs.writeFileSync(path.join(output, 'build-report-v20.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({result: 'pass', assets: 61, local_scripts: scriptFiles.length, max_script_bytes: Math.max(...scriptFiles.map(file => file.bytes)), html_bytes: htmlBytes.length, standalone_sha256: standaloneSha}));
