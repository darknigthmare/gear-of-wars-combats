/* V22 native-assets bundle. Usage: node prototype/qa-v22-bundle.cjs [repo] [qa-output-dir] */
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {spawnSync}=require('node:child_process');
const repo=path.resolve(process.argv[2]||path.join(__dirname,'..'));
const output=path.resolve(process.argv[3]||path.join(repo,'docs/qa_v22'));
const dir=path.join(repo,'prototype');
const hash=data=>createHash('sha256').update(data).digest('hex');
const relative=file=>path.relative(repo,file).split(path.sep).join('/');
const htmlFile=path.join(dir,'Gears_Combats_Prototype.html');
const htmlBytes=fs.readFileSync(htmlFile),html=htmlBytes.toString('utf8');
const scripts=[...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
assert.equal(scripts.length,3,'Only asset paths, engine and app are inline');
for(const tag of scripts)assert.equal(tag[1],'','No external script or module dependency');
const context={};context.window=context;vm.createContext(context);
vm.runInContext(scripts[0][2],context);
const assets=context.GEARS_ASSETS;
const mapping=JSON.parse(fs.readFileSync(path.join(dir,'asset-map.json'),'utf8'));
assert.equal(Object.keys(mapping).length,89);
assert.deepEqual(Object.keys(assets),Object.keys(mapping));
const verifiedAssets=[],chunkBytes=192*1024,sourceBuffer=Buffer.alloc(chunkBytes);
for(const [key,file] of Object.entries(mapping)){
  assert.equal(assets[key],'../assets/'+file,'Each URL points to its native PNG in the repository');
  const filename=path.resolve(dir,assets[key]);
  assert(filename.startsWith(path.join(repo,'assets')+path.sep));
  const fd=fs.openSync(filename,'r'),digest=createHash('sha256');let bytes=0;
  try{
    for(let n;(n=fs.readSync(fd,sourceBuffer,0,sourceBuffer.length,null));){
      const chunk=sourceBuffer.subarray(0,n);
      if(bytes===0){assert.equal(chunk.subarray(0,8).toString('hex'),'89504e470d0a1a0a');assert.equal(chunk.subarray(12,16).toString(),'IHDR');}
      digest.update(chunk);bytes+=n;
    }
  }finally{fs.closeSync(fd);}
  verifiedAssets.push({key,source:'assets/'+file,bytes,sha256:digest.digest('hex')});
}
const engine=fs.readFileSync(path.join(dir,'engine.js'),'utf8');
const app=fs.readFileSync(path.join(dir,'app.js'),'utf8').replace(/^  const paths=\{[^\n]*\};$/m,'  const paths={...(window.GEARS_ASSETS||{})};');
const template=fs.readFileSync(path.join(dir,'index.html'),'utf8');
const assemble=assetScript=>template.replace('<script src="engine.js"></script>',`${assetScript}\n<script>${engine}</script>`).replace('<script src="app.js"></script>',`<script>${app}</script>`);
assert.equal(scripts[1][2],engine);assert.equal(scripts[2][2],app);
const expectedPaths=Object.fromEntries(Object.entries(mapping).map(([key,file])=>[key,'../assets/'+file]));
assert.equal(html,assemble('<script>window.GEARS_ASSETS='+JSON.stringify(expectedPaths)+';</script>'));
assert.doesNotMatch(html,/data:image\//,'Standard bundle does not duplicate any PNG as base64');
assert.doesNotMatch(html,/Gears_Combats_Assets_\d+\.js/);
assert.doesNotMatch(html,/\b(?:src|href)\s*=\s*["'](?:https?:|\/\/)/i);
assert.doesNotMatch(html,/\bfetch\s*\(|\bXMLHttpRequest\b|\bWebSocket\b|@import\s|url\(\s*["']?(?:https?:|\/\/)/i);
assert(htmlBytes.length<256*1024,'The standard HTML contains only code, styles and paths');
assert.equal(fs.readdirSync(dir).filter(name=>/^Gears_Combats_Assets_\d{2}\.js$/.test(name)).length,0);

// Reconstruct the standalone from the current source, comparing each byte in
// bounded buffers. No full PNG, base64 dictionary or large HTML is retained.
const defaultStandaloneFile=path.join(dir,'Gears_Combats_Prototype_Standalone.html');
const standaloneFile=process.env.GEARS_STANDALONE_OUTPUT?path.resolve(process.env.GEARS_STANDALONE_OUTPUT):defaultStandaloneFile;
const standaloneSize=fs.statSync(standaloneFile).size,standaloneFd=fs.openSync(standaloneFile,'r');
const readBuffer=Buffer.alloc(256*1024),standaloneDigest=createHash('sha256');let standaloneOffset=0;
function verifyPart(value){
  const expected=Buffer.isBuffer(value)?value:Buffer.from(value);
  for(let offset=0;offset<expected.length;offset+=readBuffer.length){
    const length=Math.min(readBuffer.length,expected.length-offset);
    assert.equal(fs.readSync(standaloneFd,readBuffer,0,length,standaloneOffset),length,'Standalone is not truncated');
    const actual=readBuffer.subarray(0,length);
    assert(actual.equals(expected.subarray(offset,offset+length)),'Exact standalone bytes at offset '+standaloneOffset);
    standaloneDigest.update(actual);standaloneOffset+=length;
  }
}
try{
  const marker='GEARS_STANDALONE_ASSET_DECLARATION',frame=assemble(marker),at=frame.indexOf(marker);
  assert(at>=0&&frame.indexOf(marker,at+marker.length)<0);
  verifyPart(frame.slice(0,at));verifyPart('<script>window.GEARS_ASSETS={');
  for(const [index,[key,file]] of Object.entries(mapping).entries()){
    verifyPart((index?',':'')+JSON.stringify(key)+':"data:image/png;base64,');
    const native=verifiedAssets.find(asset=>asset.key===key),decodedDigest=createHash('sha256');
    let remaining=4*Math.ceil(native.bytes/3),decodedBytes=0;
    while(remaining){
      const length=Math.min(readBuffer.length,remaining);
      assert.equal(length%4,0);
      assert.equal(fs.readSync(standaloneFd,readBuffer,0,length,standaloneOffset),length);
      const actual=readBuffer.subarray(0,length),encoded=actual.toString('ascii');
      assert(Buffer.from(encoded,'ascii').equals(actual),'Base64 bytes are ASCII');
      assert.match(encoded,/^[A-Za-z0-9+/]+={0,2}$/);
      const decoded=Buffer.from(encoded,'base64');
      assert.equal(decoded.toString('base64'),encoded,'Canonical base64 retains every byte');
      decodedDigest.update(decoded);decodedBytes+=decoded.length;
      standaloneDigest.update(actual);standaloneOffset+=length;remaining-=length;
    }
    assert.equal(decodedBytes,native.bytes,key+' decoded byte count');
    assert.equal(decodedDigest.digest('hex'),native.sha256,key+' decoded PNG SHA matches its native source');
    verifyPart('"');
  }
  verifyPart('};</script>');verifyPart(frame.slice(at+marker.length));
  assert.equal(standaloneOffset,standaloneSize,'No trailing standalone bytes');
}finally{fs.closeSync(standaloneFd);}
const standaloneSha=standaloneDigest.digest('hex');
assert.equal(spawnSync('git',['check-ignore','-q',relative(defaultStandaloneFile)],{cwd:repo}).status,0,'Standalone remains a separate ignored build artifact');
const renderReport=JSON.parse(fs.readFileSync(path.join(output,'render-report-v22.json'),'utf8'));
for(const [file,field] of [['app.js','source_app_sha256'],['engine.js','source_engine_sha256'],['index.html','source_index_sha256'],['asset-map.json','source_asset_map_sha256']])assert.equal(hash(fs.readFileSync(path.join(dir,file))),renderReport[field]);
assert.equal(renderReport.loaded_assets.length,89);
for(const loaded of renderReport.loaded_assets)assert.equal(verifiedAssets.find(item=>item.key===loaded.key)?.sha256,loaded.sha256);
const stageIds=['stage_ephyra','stage_gridlock_gow4','stage_regency_g5','stage_nexus_g5','stage_vasgar_airport','stage_river_g5','stage_tomb_g5','stage_village_g5','stage_dawn_g5','stage_ritual_g5','stage_clocktower_g5','stage_jacinto','stage_galangi_beach'];
assert.deepEqual([...html.matchAll(/<option value="(stage_[^"]+)">/g)].map(match=>match[1]),stageIds);
assert.deepEqual(renderReport.stage_choices,stageIds);
assert.deepEqual(renderReport.static_registration_offsets,{stage_vasgar_airport:{mid:-55}});
assert.deepEqual(renderReport.stage_layer_orders,{...Object.fromEntries(['stage_ritual_g5','stage_clocktower_g5','stage_galangi_beach'].map(id=>[id,['far','floor','horizon','architecture','mid','foreground']])),stage_jacinto:['far','horizon','floor','architecture','mid','foreground']});
assert.deepEqual(renderReport.stage_foreground_opacity,{stage_ritual_g5:1,stage_clocktower_g5:1,stage_jacinto:1,stage_galangi_beach:1});
const roles=['far','horizon','architecture','mid','floor','foreground'];
const counts=Object.fromEntries(stageIds.slice(1).map(id=>{const count=roles.filter(role=>assets[id+'_'+role]).length;assert.equal(count,6);assert(assets[id+'_master']);return [id,count];}));
const previousFile=path.join(repo,'docs/qa_v21/build-report-v21.json');
const previous=JSON.parse(fs.readFileSync(previousFile,'utf8'));
assert.equal(previous.verified_assets.length,75);
for(const old of previous.verified_assets)assert.equal(verifiedAssets.find(item=>item.key===old.key)?.sha256,old.sha256,old.key+' keeps every V21 source byte');
const previousRender=JSON.parse(fs.readFileSync(path.join(repo,'docs/qa_v21/render-report-v21.json'),'utf8'));
assert.equal(hash(engine),previousRender.source_engine_sha256);
const cleanup=JSON.parse(fs.readFileSync(path.join(repo,'docs/qa_v21/legacy_bundle_cleanup_v21.json'),'utf8'));
const legacyBuildFile=path.join(repo,'docs/qa_v20/build-report-v20.json');
const legacyBuild=JSON.parse(fs.readFileSync(legacyBuildFile,'utf8'));
assert.equal(cleanup.files_count,17);assert.equal(cleanup.png_files_removed,0);
assert.equal(cleanup.baseline_report_sha256,hash(fs.readFileSync(legacyBuildFile)));
for(const removed of cleanup.files){const old=legacyBuild.script_files.find(file=>file.file===removed.file);assert(old);assert.equal(removed.sha256,old.sha256);assert.equal(removed.bytes,old.bytes);}
const report={
  date:'2026-12-14',pass:'V22',baseline_commit:'372fa5934e4c32eed0ed3c8b6701b63834d49297',file:relative(htmlFile),bytes:htmlBytes.length,sha256:hash(htmlBytes),
  distribution:'native-assets',offline_bundle:true,external_network_dependencies:false,
  relative_script_dependencies:false,relative_image_dependencies:true,relative_image_scope:'native ../assets/ tree; no copied images',
  script_files:[],embedded_asset_keys:[],referenced_asset_keys:Object.keys(assets),native_asset_count:89,
  native_asset_bytes:verifiedAssets.reduce((total,item)=>total+item.bytes,0),native_asset_hashes_verified:true,
  verified_assets:verifiedAssets,stage_choices:stageIds,stage_layer_counts:counts,static_registration_offsets:renderReport.static_registration_offsets,stage_layer_orders:renderReport.stage_layer_orders,stage_foreground_opacity:renderReport.stage_foreground_opacity,
  current_template_code_and_asset_bytes_verified:true,source_files_match_v22_render_report:true,
  previous_seventy_five_sources_byte_identical:true,source_engine_unchanged_from_v21:true,
  reconstructed_standalone_identical:true,stream_chunk_bytes:chunkBytes,
  standalone:{file:relative(defaultStandaloneFile),verification_file:standaloneFile,temporary_verification_file:standaloneFile!==defaultStandaloneFile,bytes:standaloneSize,sha256:standaloneSha,ignored_by_git:true,build_command:'node prototype/build.mjs --standalone',verification:'exact source framing plus canonical base64 decoded in bounded chunks; byte counts and SHA-256 of all 89 PNGs match their native sources',verified_native_png_hashes:89},
  legacy_scripts_removed_this_pass:0,legacy_scripts_absent_from_current_bundle:cleanup.files_count,
  historical_v21_legacy_cleanup:{report:'docs/qa_v21/legacy_bundle_cleanup_v21.json',files_count:cleanup.files_count,removed_bytes:cleanup.removed_bytes,png_files_removed:0},
  historical_v21:{baseline_commit:'372fa5934e4c32eed0ed3c8b6701b63834d49297',report:'docs/qa_v21/build-report-v21.json',standalone_sha256:previous.standalone.sha256,note:'V16–V21 reports and source PNGs remain unchanged; current build is V22.'},
  real_file_browser_validation:'not_run',browser_css_responsive_validation:'not_run',
  execution_argv:process.argv.slice(1),test_command:'node prototype/qa-v22-bundle.cjs . docs/qa_v22',result:'pass'
};
fs.mkdirSync(output,{recursive:true});fs.writeFileSync(path.join(output,'build-report-v22.json'),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({result:'pass',assets:89,local_scripts:0,html_bytes:htmlBytes.length,standalone_sha256:standaloneSha}));
