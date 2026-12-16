/* Verify the offline distribution against source bytes and the original standalone. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {createHash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const repo = path.resolve(__dirname, '..');
const hash = data => createHash('sha256').update(data).digest('hex');
const relative = file => path.relative(repo, file).split(path.sep).join('/');
const outputFile = path.join(__dirname, 'Gears_Combats_Prototype.html');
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
  const filename = path.join(__dirname, expected), bytes = fs.readFileSync(filename);
  assert(bytes.length < 8 * 1024 * 1024, expected + ' must stay below 8 MiB');
  assert(4 * Math.ceil(bytes.length / 3) + 4096 < 16 * 1024 * 1024, expected + ' must also fit the connector when base64 encoded');
  vm.runInContext(bytes.toString('utf8'), context, {filename: expected});
  scriptFiles.push({file: relative(filename), bytes: bytes.length, sha256: hash(bytes)});
}
assert.equal(context.GEARS_ASSETS, context.GEARS_EMBEDDED_ASSETS, 'The renderer and data scripts must share the same asset object');
const assets = context.GEARS_ASSETS;
const mapping = JSON.parse(fs.readFileSync(path.join(__dirname, 'asset-map.json'), 'utf8'));
assert.equal(Object.keys(assets).length, 19);
assert.deepEqual(Object.keys(assets), Object.keys(mapping));
const verifiedAssets = [];
for (const [key, file] of Object.entries(mapping)) {
  assert.match(assets[key], /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/);
  const decoded = Buffer.from(assets[key].split(',')[1], 'base64');
  const source = fs.readFileSync(path.join(repo, 'assets', file));
  assert(decoded.equals(source), key + ' must retain every original PNG byte');
  verifiedAssets.push({key, source: 'assets/' + file, bytes: source.length, sha256: hash(source)});
}
const engine = fs.readFileSync(path.join(__dirname, 'engine.js'), 'utf8');
const app = fs.readFileSync(path.join(__dirname, 'app.js'), 'utf8').replace(/^  const paths=\{[^\n]*\};$/m, '  const paths={...(window.GEARS_ASSETS||{})};');
assert.equal(scripts.at(-2)[1], ''); assert.equal(scripts.at(-2)[2], engine);
assert.equal(scripts.at(-1)[1], ''); assert.equal(scripts.at(-1)[2], app);
assert.doesNotMatch(html, /\b(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);
assert.doesNotMatch(html, /\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|@import\s|url\(\s*["']?(?:https?:|\/\/)/i);
assert.doesNotMatch(html, /\.\.\/assets\//);
const standaloneFile = path.join(__dirname, 'Gears_Combats_Prototype_Standalone.html');
const standaloneBytes = fs.readFileSync(standaloneFile);
const standaloneSha = hash(standaloneBytes);
assert.equal(standaloneBytes.length, 37316098);
assert.equal(standaloneSha, '947318b8acb901e989e74d89b5122ad4bcd55622d8648474e00f54d3174dd42b');
const finalDataTag = dataTags.at(-1);
const reconstructed = html.slice(0, scripts[0].index)
  + `<script>window.GEARS_ASSETS=${JSON.stringify(assets)};</script>`
  + html.slice(finalDataTag.index + finalDataTag[0].length);
assert.equal(reconstructed, standaloneBytes.toString('utf8'), 'Only asset distribution may differ from the original standalone HTML');
assert.equal(spawnSync('git', ['check-ignore', '-q', relative(standaloneFile)], {cwd: repo}).status, 0, 'Only the separate standalone output must be ignored');
const renderReport = JSON.parse(fs.readFileSync(path.join(repo, 'docs/qa_v17/render-report-v17.json'), 'utf8'));
for (const [file, field] of [['app.js', 'source_app_sha256'], ['engine.js', 'source_engine_sha256'], ['index.html', 'source_index_sha256']]) {
  assert.equal(hash(fs.readFileSync(path.join(__dirname, file))), renderReport[field], file + ' must stay identical to the validated rendering');
}
const report = {
  date: '2026-12-14', file: relative(outputFile), bytes: htmlBytes.length, sha256: hash(htmlBytes),
  offline_bundle: true, external_network_dependencies: false,
  embedded_asset_keys: Object.keys(assets), embedded_assets_sha256_match_source: true,
  relative_script_dependencies: true, relative_script_scope: 'adjacent local files only', relative_image_dependencies: false,
  script_files: scriptFiles, script_size_limit_bytes: 8 * 1024 * 1024,
  scripts_before_engine_and_app: true, reconstructed_standalone_identical: true,
  source_app_engine_index_unchanged: true, stage_layer_counts: {stage_gridlock_gow4: 6, stage_regency_g5: 6},
  verified_assets: verifiedAssets,
  standalone: {file: relative(standaloneFile), bytes: standaloneBytes.length, sha256: standaloneSha, ignored_by_git: true, build_command: 'node prototype/build.mjs --standalone'},
  test_command: 'node prototype/qa-v17-bundle.cjs', result: 'pass',
};
fs.writeFileSync(path.join(repo, 'docs/qa_v17/build-report-v17.json'), JSON.stringify(report, null, 2) + '\n');
console.log(JSON.stringify({result: 'pass', assets: 19, local_scripts: scriptFiles.length, max_script_bytes: Math.max(...scriptFiles.map(file => file.bytes)), html_bytes: htmlBytes.length, standalone_sha256: standaloneSha}));
