import fs from 'node:fs/promises';
import {createReadStream} from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';

const dir=path.dirname(fileURLToPath(import.meta.url));
const args=process.argv.slice(2);
if(args.some(arg=>arg!=='--standalone'))throw new Error('Usage: node build.mjs [--standalone]');
const standalone=args.includes('--standalone');
const mapping=JSON.parse(await fs.readFile(path.join(dir,'asset-map.json'),'utf8'));
const template=await fs.readFile(path.join(dir,'index.html'),'utf8');
const engine=await fs.readFile(path.join(dir,'engine.js'),'utf8');
let app=await fs.readFile(path.join(dir,'app.js'),'utf8');
const assetDeclaration=/^  const paths=\{[^\n]*\};$/m;
if(!assetDeclaration.test(app))throw new Error('Asset declaration not found; build stopped.');
app=app.replace(assetDeclaration,'  const paths={...(window.GEARS_ASSETS||{})};');
const assemble=assetScript=>template.replace('<script src="engine.js"></script>',`${assetScript}\n<script>${engine}</script>`).replace('<script src="app.js"></script>',`<script>${app}</script>`);

// Validate every native dependency before opening an output. PNGs are read in
// bounded chunks; the standard bundle never creates a base64 copy of an image.
const sourceAssets=[],relativeAssets={},missingAssets=[];
for(const [key,filename] of Object.entries(mapping)){
  if(typeof filename!=='string'||path.isAbsolute(filename)||filename.split(/[\\/]/).includes('..'))throw new Error(`Invalid relative asset path: ${key}`);
  const file=path.join(dir,'../assets',filename);
  try{
    const info=await fs.stat(file),digest=createHash('sha256');
    if(!info.isFile())throw new Error('Asset is not a regular file');
    for await(const chunk of createReadStream(file,{highWaterMark:192*1024}))digest.update(chunk);
    sourceAssets.push({key,file,source:'assets/'+filename,bytes:info.size,sha256:digest.digest('hex')});
    relativeAssets[key]='../assets/'+filename.split(path.sep).join('/');
  }catch(error){missingAssets.push({key,file:filename,reason:error.code||error.message});}
}
if(missingAssets.length){console.error(JSON.stringify({result:'blocked_missing_assets',missingAssets}));process.exitCode=1;}
else{
  const outputName=standalone?'Gears_Combats_Prototype_Standalone.html':'Gears_Combats_Prototype.html';
  const outputFile=standalone&&process.env.GEARS_STANDALONE_OUTPUT?path.resolve(process.env.GEARS_STANDALONE_OUTPUT):path.join(dir,outputName),digest=createHash('sha256');
  const handle=await fs.open(outputFile,'w');
  let outputBytes=0;
  async function writePart(value){
    const bytes=Buffer.isBuffer(value)?value:Buffer.from(value);
    for(let offset=0;offset<bytes.length;){
      const {bytesWritten}=await handle.write(bytes,offset,bytes.length-offset,null);
      if(!bytesWritten)throw new Error('Output write made no progress.');
      offset+=bytesWritten;
    }
    digest.update(bytes);outputBytes+=bytes.length;
  }
  try{
    if(standalone){
      const marker='GEARS_STANDALONE_ASSET_DECLARATION',frame=assemble(marker),at=frame.indexOf(marker);
      if(at<0||frame.indexOf(marker,at+marker.length)!==-1)throw new Error('Standalone assembly marker is not unique.');
      await writePart(frame.slice(0,at));
      await writePart('<script>window.GEARS_ASSETS={');
      for(const [index,asset] of sourceAssets.entries()){
        const ext=path.extname(asset.file).toLowerCase(),mime=ext==='.jpg'||ext==='.jpeg'?'image/jpeg':'image/png';
        await writePart((index?',':'')+JSON.stringify(asset.key)+':"data:'+mime+';base64,');
        let carry=Buffer.alloc(0);
        for await(const chunk of createReadStream(asset.file,{highWaterMark:192*1024})){
          const bytes=carry.length?Buffer.concat([carry,chunk]):chunk,n=bytes.length-bytes.length%3;
          if(n)await writePart(bytes.subarray(0,n).toString('base64'));
          carry=Buffer.from(bytes.subarray(n));
        }
        if(carry.length)await writePart(carry.toString('base64'));
        await writePart('"');
      }
      await writePart('};</script>');
      await writePart(frame.slice(at+marker.length));
    }else{
      await writePart(assemble('<script>window.GEARS_ASSETS='+JSON.stringify(relativeAssets)+';</script>'));
    }
    await handle.sync();
  }finally{await handle.close();}
  const roles=['far','horizon','architecture','mid','floor','foreground'];
  const stageIds=Object.keys(mapping).filter(key=>key.endsWith('_master')).map(key=>key.slice(0,-7));
  const stages=Object.fromEntries(stageIds.map(id=>[id,{layers:roles.filter(role=>relativeAssets[id+'_'+role]).length,masterPresent:!!relativeAssets[id+'_master']}]));
  console.log(JSON.stringify({file:outputFile,mode:standalone?'standalone':'native-assets',offlineBundle:true,scriptFiles:[],assetKeys:Object.keys(mapping),embeddedAssets:standalone?Object.keys(mapping):[],relativeImageDependencies:!standalone,sourceAssets:sourceAssets.map(({file,...asset})=>asset),stages,missingAssets,bytes:outputBytes,sha256:digest.digest('hex'),ioChunkBytes:192*1024}));
}
