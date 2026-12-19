const fs=require('fs'), vm=require('vm');
const el=()=>({textContent:'',innerHTML:'',className:'',onclick:null,value:'',style:{},removed:false,classList:{add(){}},remove(){this.removed=true},append(){},setPointerCapture(){},select(){}});
let copiedCode='';
const els={money:el(),rank:el(),rep:el(),box:el(),saveText:el(),splash:el(),spbar:el(),sppct:el()};
let intervalCb=null;
class V{set(){}}
class Obj{constructor(){this.position=new V();this.rotation={};this.material={color:{setHex(){}}}}add(){}remove(){}}
const ctx={
 console, innerWidth:800, innerHeight:400, setInterval:cb=>{intervalCb=cb;return 1}, clearInterval:()=>{intervalCb=null}, setTimeout:cb=>{cb();return 1}, devicePixelRatio:1, btoa, atob,
 localStorage:{getItem:()=>null,setItem(){}},
 document:{getElementById:id=>els[id],createElement:()=>el(),body:{prepend(){},appendChild(e){copiedCode=e.value},removeChild(){}},execCommand:()=>true},
 navigator:{},
 requestAnimationFrame:()=>{},
 THREE:{
  Scene:class extends Obj{}, PerspectiveCamera:class{},
  WebGLRenderer:class{constructor(){this.domElement=el()}setPixelRatio(){}setSize(){}render(){}},
  HemisphereLight:class{}, DirectionalLight:class extends Obj{},
  Mesh:class extends Obj{}, BoxGeometry:class{},
  MeshLambertMaterial:class{constructor(){this.color={setHex(){}}}},
  Group:class extends Obj{}, Color:class{}, Fog:class{}
 }
};
ctx.globalThis=ctx;
let code=fs.readFileSync('/tmp/game.js','utf8');
code+=`\n;globalThis.__t={get S(){return S},get auction(){return auction},startAuction,bid,upgradeStage,done,STAGES,MISSIONS,capacity,sellToCustomer,exportSave,doImport,eventBonus,ensureEvent,fixCost,inspectCost};`;
vm.createContext(ctx); vm.runInContext(code,ctx);
const t=ctx.__t;
console.log('start',t.S.money,t.STAGES[t.S.lvl],'customer',t.S.customer&&t.S.customer.type,t.S.customer&&t.S.customer.name);
t.S.sold=1; t.done('test'); console.log('mission',t.S.mission,'money',t.S.money);
// customer sale
t.S.customer={type:'request',name:'أبو فهد',m:t.S.own[0].m,bonus:20,deadline:0};
const mb=t.S.money, ob=t.S.own.length;
t.sellToCustomer();
console.log('customer sale money up',t.S.money>mb,'own',ob,'->',t.S.own.length);
// save export/import roundtrip
t.exportSave();
const m=[null,copiedCode];
console.log('copied code length',copiedCode.length,'code hidden from panel',!els.box.innerHTML.includes(copiedCode.slice(0,40)));
if(!copiedCode||els.box.innerHTML.includes(copiedCode.slice(0,40)))process.exit(1);
const savedMoney=t.S.money; t.S.money=1;
els.saveText.value=m[1]; t.doImport();
console.log('import restored',t.S.money===savedMoney,t.S.money);
// auction still works
t.S.money=10000000; t.S.lvl=2; t.startAuction();
let g=0; while(t.auction&&g++<50)t.bid();
console.log('auction wins',t.S.auctions);
if(t.S.money<=0||t.S.auctions!==1)process.exit(1);

// random events
t.S.event={type:'season4x',label:'x',models:[1,2,3],bonus:.2,until:Date.now()+60000};
console.log('season bonus hilux',t.eventBonus({m:1}),'camry',t.eventBonus({m:0}));
const fixBefore=t.fixCost({m:0,bad:[1,0,0,0]},0);
t.S.event={type:'parts',label:'x',models:null,bonus:0,until:Date.now()+60000};
console.log('parts discount fix',fixBefore,'->',t.fixCost({m:0,bad:[1,0,0,0]},0),'inspect',t.inspectCost());
t.S.event=null;t.S.nextEvent=Date.now()-1;
console.log('event triggers',t.ensureEvent(),!!t.S.event,t.S.event&&t.S.event.type);
if(t.S.event.type==='season4x'&&t.eventBonus({m:1})!==.2)process.exit(1);
// loading screen (landscape dims): bar reaches 100% and splash is removed
let ticks=0; while(intervalCb&&ticks++<200)intervalCb();
console.log('splash pct',els.sppct.textContent,'bar',els.spbar.style.width,'removed',els.splash.removed,'ticks',ticks);
if(els.sppct.textContent!=='100%'||!els.splash.removed)process.exit(1);
console.log('LOGIC_OK');
