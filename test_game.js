const fs=require('fs'), vm=require('vm');
const el=()=>({textContent:'',innerHTML:'',className:'',onclick:null,value:'',append(){},setPointerCapture(){},select(){}});
const els={money:el(),rank:el(),rep:el(),box:el(),saveText:el()};
class V{set(){}}
class Obj{constructor(){this.position=new V();this.rotation={};this.material={color:{setHex(){}}}}add(){}remove(){}}
const ctx={
 console, innerWidth:400, innerHeight:800, devicePixelRatio:1, btoa, atob,
 localStorage:{getItem:()=>null,setItem(){}},
 document:{getElementById:id=>els[id],createElement:()=>el(),body:{prepend(){}},execCommand:()=>true},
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
code+=`\n;globalThis.__t={get S(){return S},get auction(){return auction},startAuction,bid,upgradeStage,done,STAGES,MISSIONS,capacity,sellToCustomer,exportSave,doImport};`;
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
const m=els.box.innerHTML.match(/readonly>([^<]+)</);
console.log('export code length',m&&m[1].length);
const savedMoney=t.S.money; t.S.money=1;
els.saveText.value=m[1]; t.doImport();
console.log('import restored',t.S.money===savedMoney,t.S.money);
// auction still works
t.S.money=10000000; t.S.lvl=2; t.startAuction();
let g=0; while(t.auction&&g++<50)t.bid();
console.log('auction wins',t.S.auctions);
if(t.S.money<=0||t.S.auctions!==1)process.exit(1);
console.log('LOGIC_OK');
