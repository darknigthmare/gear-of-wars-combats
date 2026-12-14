const assert = require('node:assert/strict');
const E = require('./engine.js');
let count = 0;
function test(name, fn) { fn(); count++; console.log('PASS '+name); }
test('La garde de face bloque les dégâts de corps à corps et consomme sa jauge', () => {
  const g=E.create();g.player.guarding=true;g.player.facing=1;
  const result=E.hitPlayer(g,100,g.player.x+100);
  assert.equal(result.reason,'guard');assert.equal(g.player.hp,1000);assert.equal(g.player.guard,50);
});
test('Le chip des tirs est de 10 % et ne peut pas tuer en duel',()=>{
  const g=E.create();g.player.guarding=true;g.player.facing=1;
  assert.equal(E.hitPlayer(g,70,g.player.x+100,false,'projectile').damage,7);assert.equal(g.player.hp,993);
  g.player.invuln=0;g.player.hp=4;g.player.guard=100;E.hitPlayer(g,70,g.player.x+100,false,'projectile');assert.equal(g.player.hp,1);
});
test('Une attaque géante traverse la garde, mais peut être esquivée', () => {
  const g=E.create('berserker');g.player.guarding=true;
  E.hitPlayer(g,200,g.player.x+100,true);assert.equal(g.player.hp,800);
  g.player.invuln=0;g.player.dodge=15;
  assert.equal(E.hitPlayer(g,200,g.player.x+100,true).reason,'dodge');assert.equal(g.player.hp,800);
});
test('La recharge parfaite finit à 44 f et renforce exactement deux tirs de 10 % arrondis', () => {
  const g=E.create();g.player.ammo=1;assert(E.startReload(g));g.player.reload.clock=34;assert(E.startReload(g));
  assert.equal(g.player.ammo,1);for(let i=0;i<9;i++)E.step(g,{});assert.equal(g.player.ammo,1);E.step(g,{});
  assert.equal(g.player.ammo,8);assert.equal(g.player.perfectShots,2);assert.equal(g.perfectReloads,1);
  for(let i=0;i<3;i++){g.player.cooldown=0;assert(E.startPlayerAttack(g,'shoot'));}
  assert.deepEqual(g.projectiles.map(b=>b.damage),[64,64,58]);assert.equal(g.player.perfectShots,0);
});
test('Toutes les bornes de recharge respectent les fenêtres inclusives',()=>{
  for(const [clock,outcome,total] of [[26,'jam',102],[27,'safe',60],[33,'safe',60],[34,'perfect',44],[43,'perfect',44],[44,'safe',60],[50,'safe',60],[51,'jam',102]]){
    const g=E.create();g.player.ammo=0;E.startReload(g);g.player.reload.clock=clock;E.startReload(g);
    assert.equal(g.player.reload.result,outcome,'clock '+clock);assert.equal(g.player.reload.total,total);assert.equal(g.player.ammo,0);assert.equal(E.startReload(g),false);
  }
});
test('La recharge sans confirmation se termine à 72 f',()=>{
  const g=E.create();g.enemy.cooldown=1000;g.player.ammo=0;E.startReload(g);for(let i=0;i<71;i++)E.step(g,{});assert.equal(g.player.ammo,0);E.step(g,{});assert.equal(g.player.ammo,8);
});
test('Un appui trop tôt provoque un enrayage terminé sans second appui', () => {
  const g=E.create();g.enemy.x=1150;g.enemy.cooldown=500;g.player.ammo=0;
  E.startReload(g);g.player.reload.clock=10;E.startReload(g);
  assert.equal(g.player.reload.result,'jam');assert.equal(g.player.reload.total,102);
  for(let i=0;i<92;i++)E.step(g,{});
  assert.equal(g.player.reload,null);assert.equal(g.player.ammo,8);
});
test('La garde attend 45 f, puis récupère 15 points par seconde',()=>{
  const g=E.create();g.player.guard=50;g.player.guardRegenDelay=45;g.enemy.cooldown=1000;
  for(let i=0;i<44;i++)E.step(g,{});assert.equal(g.player.guard,50);E.step(g,{});assert.equal(g.player.guard,50.25);
  for(let i=0;i<59;i++)E.step(g,{});assert.equal(g.player.guard,65);
});
test('Une rupture immobilise 45 f puis restaure 60 points de garde',()=>{
  const g=E.create();g.enemy.cooldown=1000;g.player.guarding=true;g.player.guard=5;E.hitPlayer(g,100,g.player.x+100);
  assert.equal(g.player.guardBreak,45);assert.equal(g.player.stun,45);for(let i=0;i<44;i++)E.step(g,{});assert.equal(g.player.guard,0);E.step(g,{});assert.equal(g.player.guard,60);
});
test('La faiblesse du boss modifie les dégâts, puis déclenche ses trois phases', () => {
  const g=E.create('berserker');g.enemy.vulnerable=false;
  assert.equal(E.hitEnemy(g,100,'shoot'),18);g.enemy.vulnerable=true;assert.equal(E.hitEnemy(g,100,'shoot'),100);
  g.enemy.hp=g.enemy.maxHp*.6;E.step(g,{});assert.equal(g.enemy.phase,2);
  g.enemy.hp=g.enemy.maxHp*.3;E.step(g,{});assert.equal(g.enemy.phase,3);
});
test('Le coup léger touche à portée et ne touche pas hors portée', () => {
  const near=E.create();near.enemy.x=near.player.x+100;near.enemy.cooldown=500;
  E.step(near,{light:true});for(let i=0;i<7;i++)E.step(near,{});
  assert.equal(near.enemy.hp,near.enemy.maxHp-62);
  const far=E.create();E.step(far,{light:true});for(let i=0;i<7;i++)E.step(far,{});
  assert.equal(far.enemy.hp,far.enemy.maxHp);
});
test('La salve du véhicule montre trois zones en phase trois', () => {
  const g=E.create('raven');g.enemy.hp=500;g.enemy.clock=1;E.step(g,{});
  assert.equal(g.enemy.phase,3);assert.equal(g.enemy.state,'telegraph');assert.equal(g.zones.length,3);assert(g.zones.every(z=>z.clock>0));
});
test('La pause et les écrans de résultat stoppent le temps', () => {
  const g=E.create();const time=g.time;g.paused=true;E.step(g,{shoot:true});assert.equal(g.time,time);assert.equal(g.player.ammo,8);
  g.paused=false;g.enemy.hp=0;E.step(g,{});assert.equal(g.state,'victory');const t=g.time;E.step(g,{shoot:true});assert.equal(g.time,t);
});
test('Les trois rencontres restent finies et bornées sous 20 000 pas simulés', () => {
  for(const mode of ['duel','berserker','raven']){
    const g=E.create(mode);
    for(let i=0;i<20000&&g.state==='playing';i++)E.step(g,{left:i%400<100,right:i%400>=200&&i%400<300,shoot:i%150<100,reload:i%150===105||i%150===150,guard:i%300>270,dodge:i%70===0,light:i%30===0,heavy:i%71===0,special:i%120===0});
    assert(['victory','defeat'].includes(g.state));assert(Number.isFinite(g.player.x));assert(g.player.hp>=0);assert(g.enemy.hp>=0);assert(g.player.ammo>=0);
  }
});
test('Le hasard des particules ne change pas la simulation de combat',()=>{
  const a=E.create('duel',42),b=E.create('duel',42);b.visualSeed=987654;
  for(let i=0;i<1500;i++){const input={shoot:i%160<100,reload:i%160===105||i%160===140,right:i%200<30,dodge:i%91===0};E.step(a,input);E.step(b,input);}
  for(const key of ['hp','x','ammo','meter'])assert.equal(a.player[key],b.player[key]);assert.equal(a.enemy.hp,b.enemy.hp);assert.equal(a.enemy.x,b.enemy.x);assert.equal(a.seed,b.seed);
});
test('Les deux boss affichent leurs images, leurs volumes de secours et les signaux de faiblesse',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const sourceFor={berserker:'../assets/bosses_v9/berserker_gears2006_fullbody.png',king_raven:'../assets/bosses_v4/boss_king_raven_reference_v4.png'};
  class Element{
    constructor(id){this.hidden=['pause','result','help','illustration-control'].includes(id);this.style={};this.dataset={};this.checked=true;this.classList={toggle(){},add(){},remove(){}};}
    addEventListener(){}focus(){}setPointerCapture(){}
  }
  const els={};for(const match of html.matchAll(/id="([^"]+)"/g))els[match[1]]=new Element(match[1]);
  const modes=['duel','berserker','raven'].map(mode=>{const el=new Element(mode);el.dataset.mode=mode;return el;});
  const actions=['left','right','guard','dodge','light','heavy','shoot','special','reload'].map(action=>{const el=new Element(action);el.dataset.action=action;return el;});
  let drawn=[],labels=[],fills=0,now=1000;const frames=[];
  const ctx=new Proxy({
    createLinearGradient:()=>({addColorStop(){}}),
    drawImage:(image,...values)=>{assert(values.every(Number.isFinite));drawn.push(image.src);},
    fillText:value=>labels.push(value),fill:()=>fills++,
  },{get:(target,key)=>key in target?target[key]:()=>{}});
  els.game={getContext:()=>ctx,getBoundingClientRect:()=>({width:1200,height:675})};
  // Only the boss images load: their option must remain available without Marcus.
  class ImageStub{
    set src(value){this.source=value;if(Object.values(sourceFor).includes(value)){this.width=value===sourceFor.king_raven?1774:1086;this.height=value===sourceFor.king_raven?887:1448;this.onload?.();}else this.onerror?.();}
    get src(){return this.source;}
  }
  const context={Image:ImageStub,document:{getElementById:id=>els[id],querySelectorAll:selector=>selector==='[data-action]'?actions:modes,addEventListener(){}},navigator:{getGamepads:()=>[]},requestAnimationFrame:fn=>frames.push(fn),addEventListener(){}};
  context.window=context;vm.createContext(context);
  for(const file of ['engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
  const api=context.GearsPrototype;
  assert.equal(els['illustration-control'].hidden,false);
  function render(){drawn=[];labels=[];fills=0;now+=1000/60;frames.shift()(now);}
  for(const [mode,key,label] of [['berserker','berserker','FAIBLESSE'],['raven','king_raven','MOTEUR EXPOSÉ']]){
    api.choose(mode);api.start();const g=api.getState();g.enemy.state='exposed';g.enemy.vulnerable=true;g.enemy.clock=500;
    api.setIllustrations(true);render();assert(drawn.includes(sourceFor[key]),mode+' image');assert(labels.includes(label),mode+' signal illustré');
    const illustratedFills=fills;
    api.setIllustrations(false);render();assert(!drawn.includes(sourceFor[key]),mode+' option');assert(labels.includes(label),mode+' signal sans illustration');assert(fills>illustratedFills,mode+' volume de secours dessiné');
    const fallbackFills=fills,saved=api.assets[key];delete api.assets[key];
    api.setIllustrations(true);render();assert(!drawn.includes(sourceFor[key]),mode+' image absente');assert.equal(fills,fallbackFills);assert(labels.includes(label),mode+' signal de secours');
    api.assets[key]=saved;
    if(mode==='berserker'){g.enemy.state='telegraph';g.enemy.vulnerable=false;g.enemy.move='charge';g.enemy.clock=500;render();assert(labels.includes('CHARGE'));}
  }
});
test('Les stages chargent six plans atomiquement, gardent le sol fixe et préservent le combat',()=>{
  const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
  const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
  const mapping=JSON.parse(fs.readFileSync(path.join(__dirname,'asset-map.json'),'utf8'));
  const keysBySource=new Map(Object.entries(mapping).map(([key,file])=>['../assets/'+file,key]));
  const gridlock='stage_gridlock_gow4',regency='stage_regency_g5';
  const order=['far','horizon','floor','architecture','mid','foreground'];
  class Element{
    constructor(id){this.hidden=['pause','result','help','illustration-control'].includes(id);this.style={};this.dataset={};this.textContent='';this.checked=true;this.classList={toggle(){},add(){},remove(){}};}
    addEventListener(){}focus(){}setPointerCapture(){}
  }
  const els={};for(const match of html.matchAll(/id="([^"]+)"/g))els[match[1]]=new Element(match[1]);
  const modes=['duel','berserker','raven'].map(mode=>{const el=new Element(mode);el.dataset.mode=mode;return el;});
  const actions=['left','right','guard','dodge','light','heavy','shoot','special','reload'].map(action=>{const el=new Element(action);el.dataset.action=action;return el;});
  let draws=[];const frames=[],events={},stack=[];
  const ctx=new Proxy({globalAlpha:1,
    save(){stack.push(this.globalAlpha);},restore(){this.globalAlpha=stack.pop();},
    createLinearGradient:()=>({addColorStop(){}}),
    drawImage(image,...args){assert(args.every(Number.isFinite));draws.push({key:image.key,args,alpha:this.globalAlpha});},
    fillText:value=>draws.push({label:value}),
  },{get:(target,key)=>key in target?target[key]:()=>{}});
  els.game={getContext:()=>ctx,getBoundingClientRect:()=>({width:1200,height:675})};
  class ImageStub{
    set src(value){this.key=keysBySource.get(value);if(this.key&&this.key!==gridlock+'_foreground'){this.width=1536;this.height=864;this.onload?.();}else this.onerror?.();}
  }
  const context={Image:ImageStub,document:{getElementById:id=>els[id],querySelectorAll:selector=>selector==='[data-action]'?actions:modes,addEventListener:(name,fn)=>{events[name]=fn;}},navigator:{getGamepads:()=>[]},requestAnimationFrame:fn=>frames.push(fn),addEventListener(){},matchMedia:()=>({matches:true})};
  context.window=context;vm.createContext(context);
  for(const file of ['engine.js','app.js'])vm.runInContext(fs.readFileSync(path.join(__dirname,file),'utf8'),context);
  const api=context.GearsPrototype;
  assert.equal(api.getStageState().id,'stage_ephyra');assert.equal(api.getStageState().reducedMotion,true);
  api.start();const g=api.getState();g.player.hp=700;g.player.meter=32;const combat=JSON.stringify(g);
  function render(){draws=[];frames.shift()(1000);return draws;}
  const layerDraws=id=>draws.filter(item=>item.key?.startsWith(id+'_')&&!item.key.endsWith('_master'));
  assert(api.chooseStage(gridlock));assert.equal(api.getState(),g);assert.equal(JSON.stringify(g),combat);
  render();assert.equal(api.getStageState().loadedLayers,5);assert.equal(api.getStageState().renderer,'master');
  assert(draws.some(item=>item.key===gridlock+'_master'));assert.equal(layerDraws(gridlock).length,0);
  api.assets[gridlock+'_foreground']={key:gridlock+'_foreground',width:1536,height:864};
  render();assert.equal(api.getStageState().renderer,'layers');assert.equal(api.getStageState().floorY,545);
  assert.deepEqual(layerDraws(gridlock).map(item=>item.key),order.map(role=>gridlock+'_'+role));
  assert(!draws.some(item=>item.key===gridlock+'_master'));
  const foregroundIndex=draws.findIndex(item=>item.key===gridlock+'_foreground');
  assert(foregroundIndex>draws.findIndex(item=>item.key==='marcus'));
  assert(foregroundIndex<draws.findIndex(item=>item.label==='GARDE'));
  assert.equal(draws[foregroundIndex].alpha,.12);
  const savedFloor=api.assets[gridlock+'_floor'];delete api.assets[gridlock+'_floor'];
  render();assert.equal(api.getStageState().renderer,'master');assert.equal(layerDraws(gridlock).length,0);
  const savedMaster=api.assets[gridlock+'_master'];delete api.assets[gridlock+'_master'];
  render();assert.equal(api.getStageState().renderer,'blockout');assert(!draws.some(item=>item.key==='stage'));
  api.assets[gridlock+'_floor']=savedFloor;api.assets[gridlock+'_master']=savedMaster;
  api.setReducedMotion(false);g.player.x=100;render();
  const leftArchitecture=draws.find(item=>item.key===gridlock+'_architecture').args[0];
  assert.deepEqual(draws.find(item=>item.key===gridlock+'_floor').args,[0,0,1200,675]);
  g.player.x=1100;render();const rightArchitecture=draws.find(item=>item.key===gridlock+'_architecture').args[0];
  assert.notEqual(leftArchitecture,rightArchitecture);assert.deepEqual(draws.find(item=>item.key===gridlock+'_floor').args,[0,0,1200,675]);
  api.setReducedMotion(true);render();assert(draws.find(item=>item.key===gridlock+'_architecture').args[0]===0);
  const beforeSwitch=JSON.stringify(g);els['stage-select'].value=regency;els['stage-select'].onchange();
  assert.equal(JSON.stringify(g),beforeSwitch);assert.equal(api.getStageState().id,regency);
  render();assert.deepEqual(layerDraws(regency).map(item=>item.key),order.map(role=>regency+'_'+role));assert.equal(layerDraws(gridlock).length,0);
  api.setIllustrations(false);render();assert.equal(layerDraws(regency).length,6);assert(!draws.some(item=>item.key==='marcus'));
  assert.equal(api.chooseStage('unknown'),false);assert.equal(api.getStageState().id,regency);
  events.keydown({target:{tagName:'SELECT'},key:'ArrowRight',preventDefault(){assert.fail('The stage selector keeps its native keyboard navigation');}});
});
console.log(`${count} tests passed.`);
