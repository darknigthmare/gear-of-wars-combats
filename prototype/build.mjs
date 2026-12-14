import fs from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
const dir=path.dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
if(args.some(arg=>arg!=='--standalone'))throw new Error('Usage: node build.mjs [--standalone]');
const standalone=args.includes('--standalone');
const template=await fs.readFile(path.join(dir,'index.html'),'utf8');
const assets={},missingAssets=[];
const defaults={marcus:'marcus_neutral_cutout.png',raam:'characters_v5/raam_gow1_fullbody.png',berserker:'bosses_v9/berserker_gears2006_fullbody.png',king_raven:'bosses_v4/boss_king_raven_reference_v4.png',stage:'stage_ephyra.png'};
const mappingFile=path.join(dir,'asset-map.json');
let mapping={};try{mapping=JSON.parse(await fs.readFile(mappingFile,'utf8'));}catch{}
for(const [key,filename] of Object.entries({...defaults,...mapping})){
  const file=path.isAbsolute(filename)?filename:path.join(dir,'../assets',filename);
  try{const data=await fs.readFile(file);const ext=path.extname(file).toLowerCase();assets[key]=`data:${ext==='.jpg'||ext==='.jpeg'?'image/jpeg':'image/png'};base64,${data.toString('base64')}`;}catch(error){missingAssets.push({key,file:filename,reason:error.code||error.message});}
}
let app=await fs.readFile(path.join(dir,'app.js'),'utf8');
const assetDeclaration=/^  const paths=\{[^\n]*\};$/m;
if(!assetDeclaration.test(app))throw new Error('Asset declaration not found: refusing to build an HTML with relative image dependencies.');
app=app.replace(assetDeclaration,'  const paths={...(window.GEARS_ASSETS||{})};');
const engine=await fs.readFile(path.join(dir,'engine.js'),'utf8');
const assemble=assetScripts=>template.replace('<script src="engine.js"></script>',`${assetScripts}\n<script>${engine}<\/script>`).replace('<script src="app.js"></script>',`<script>${app}<\/script>`);
const sha256=value=>createHash('sha256').update(value).digest('hex');
const scriptFiles=[];
let html,outputName,outputBytes,outputSha;
if(standalone){
  // Preserve the original single-file byte layout without retaining several large HTML copies.
  // Opening the existing path writes through a user-preserved symlink when one is present.
  outputName='Gears_Combats_Prototype_Standalone.html';
  const marker='GEARS_STANDALONE_ASSET_DECLARATION',frame=assemble(marker),at=frame.indexOf(marker);
  if(at<0||frame.indexOf(marker,at+marker.length)!==-1)throw new Error('Standalone assembly marker is not unique.');
  const handle=await fs.open(path.join(dir,outputName),'w'),digest=createHash('sha256');
  outputBytes=0;
  async function writePart(value){
    const bytes=Buffer.from(value);
    for(let offset=0;offset<bytes.length;){
      const {bytesWritten}=await handle.write(bytes,offset,bytes.length-offset,null);
      if(!bytesWritten)throw new Error('Standalone write made no progress.');
      offset+=bytesWritten;
    }
    digest.update(bytes);outputBytes+=bytes.length;
  }
  try{
    await writePart(frame.slice(0,at));
    await writePart('<script>window.GEARS_ASSETS={');
    for(const [index,[key,value]] of Object.entries(assets).entries())await writePart((index?',':'')+JSON.stringify(key)+':'+JSON.stringify(value));
    await writePart('};<\/script>');
    await writePart(frame.slice(at+marker.length));
    await handle.sync();
  }finally{await handle.close();}
  outputSha=digest.digest('hex');
}else{
  // Classic local scripts run in order under file://; no fetch, modules, API or server is needed.
  const maxBytes=8*1024*1024,dataScript=group=>`Object.assign(window.GEARS_EMBEDDED_ASSETS,${JSON.stringify(group)});\n`;
  const groups=[];let group={};
  for(const [key,value] of Object.entries(assets)){
    const candidate={...group,[key]:value};
    if(Buffer.byteLength(dataScript(candidate))>maxBytes&&Object.keys(group).length){groups.push(group);group={};}
    group[key]=value;
    if(Buffer.byteLength(dataScript(group))>maxBytes)throw new Error(`Asset ${key} exceeds the local data-script size limit; no image bytes were changed.`);
  }
  if(Object.keys(group).length)groups.push(group);
  for(const [index,values] of groups.entries()){
    const file=`Gears_Combats_Assets_${String(index+1).padStart(2,'0')}.js`,content=dataScript(values);
    await fs.writeFile(path.join(dir,file),content);
    scriptFiles.push({file,bytes:Buffer.byteLength(content),sha256:sha256(content),keys:Object.keys(values)});
  }
  const current=new Set(scriptFiles.map(item=>item.file));
  for(const file of await fs.readdir(dir))if(/^Gears_Combats_Assets_\d{2}\.js$/.test(file)&&!current.has(file))await fs.unlink(path.join(dir,file));
  const assetScripts=['<script>window.GEARS_EMBEDDED_ASSETS={};window.GEARS_ASSETS=window.GEARS_EMBEDDED_ASSETS;<\/script>',...scriptFiles.map(item=>`<script src="${item.file}"><\/script>`)].join('\n');
  html=assemble(assetScripts);outputName='Gears_Combats_Prototype.html';
  await fs.writeFile(path.join(dir,outputName),html);
  outputBytes=Buffer.byteLength(html);outputSha=sha256(html);
}
const layerRoles=['far','horizon','architecture','mid','floor','foreground'];
const stages=Object.fromEntries(['stage_gridlock_gow4','stage_regency_g5','stage_nexus_g5','stage_vasgar_airport','stage_river_g5','stage_tomb_g5','stage_village_g5','stage_dawn_g5'].map(id=>[id,{embeddedLayers:layerRoles.filter(role=>assets[id+'_'+role]).length,masterEmbedded:!!assets[id+'_master']}]));
console.log(JSON.stringify({file:path.join(dir,outputName),offlineBundle:!standalone,scriptFiles,embeddedAssets:Object.keys(assets),stages,missingAssets,bytes:outputBytes,sha256:outputSha}));
