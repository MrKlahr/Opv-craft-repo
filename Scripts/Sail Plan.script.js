// $craft {"referenceId":"01a25133-9e86-74b7-be6b-445ee2f27431","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="referenceId",ad="includes",af="toLowerCase",ag="Sail voyage",ah="filter",ai="destination",aj="ship",ak="$name",al="startsWith",am="Sailing card",an="fileTypeSlug",ao="landfall",ap="push",aq="vesselId",ar="Crew & Stations",au="place",av="start",aw="chart",ax="slice",ay="name",az="East Blue",aA="goa-kingdom",aB="manual",aC="Log Pose",aD="Out to sea",aE="Season finale",aF="some",aG="split",aH="label",aI="string",aJ="reopen",aK="find",aL="replace",aM="operationAvailability",aN="ship-compartment",aO="location",aP="source",aQ="World departures",aR="eligible",aS="entries",aT="aboard",aU="character",aV="floor",aW="stopped",aX="records",aY="Player faction",aZ=" · ",a$="LIMIT_EXCEEDED",a_="scene_state",a0="[aboard manifest reconciled]",a1="Ship pins",a2="links",a3="danger",a4="fields",a5="Set place to ",a6="enemy",a7="points",a8="Prisoner",a9="clock",ba="travel",bb="water",bc="join",bd="dawn-island",bf="trackers",bg="Down at sea",bh="file",bi="counted",bj="trainee",bk="back",bl="updateMap",bm="rationStart",bn="updateAsked",bo="dangerKey",bp="tell_them",bq="Course & Destination",br="ahead",bs="card_marks",bt="card",bu=" ",bv="|",bw=".",bx=", ",bz="dead",bA="mentor",bB=" with ",bC="origin",bD="rationDays",bE="written",bF="along",bG=" | ",bH="people",bI="started",bJ="from",bK="count",bL="update",bM=". Set place to ",bN="The crew is at ",bO="anchor",bP="unseen",bQ="turn",bR="Voyage underway",bS="Challenge Meter",bT="destinations",bU=" (under 2 days)",bV="text",bW="Not set",bX="Role & Station",bY="marks",bZ="port",b$="size",b_="no water day ",b0="advance",b1="Land in sight",b2="Guests aboard",b3="isPlayer",b4="number",b5="Voyage & ETA",b6="sailed",b7="todo",b8="concat",b9="no food day ",ca="Valor combat",cb="values",cc="World update",cd="Landfall due",cf="parents",cg="exec",ch="Known place",ci="width",cj="charCodeAt",ck="Current Sea",cl="food",cm="Cannon Ammo",cn="round",co="every",cp="hours",cq="World offer",cr="compartment",cs="landfallId",cu="time",cv="Party",cw="press",cx="Press told",cy=". Play on.",cz="height",cA="reduce",cB="Condition",cC="flatMap",cD="test",cE="relations",cF="short",cG="stringify",cH="forEach",cI=":",cJ="transaction_key",cK="done",cL="departure",cM="Sea offer",cN=" Then run",cO="Restocked",cP="needle",cQ="nearest",cR="pins",cS="trim",cT="$slug",cU="Day ",cV="starving",cW=" Run",cX="hidden",cY="east",cZ=" min",c$="helm",c_="continue",c0="passage:",c1="Paradise",c2=", Water ",c3="Unknown",c4="no food",c5="stop",c6="isFinite",c7="guide",c8="yari_approach"
const e={km:1,m:.001,ft:3048e-7,mi:1.609344},t={"east-blue":"East Blue","north-blue":"North Blue","south-blue":"South Blue","west-blue":"West Blue",paradise:"Grand Line Paradise","grand-line-paradise":"Grand Line Paradise","new-world":"Grand Line New World","grand-line-new-world":"Grand Line New World"},n=game=>game.currentState.get(),a=(game,e)=>game.files("Location").get(e),r=" Sail with progress true",o=" Sail with plan true",i=Number.isInteger,s="Boarding at sea keeps the crew at the encounter. Ignore the boarded ship's home dock.",l=e=>String(e||"")[af]().normalize("NFD")[aL](/[\u0300-\u036f'’"]/g,"")[aL](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aL](/^-|-$/g,"")
const c=e=>bd===e?aA:e,d=e=>[e.key,...e[cf][ax]().reverse()]
function u(e,t,n){const a=d(t)
aA===c(t.key)&&a[ap](bd===t.key?aA:bd)
for(const r of a){const a=n(r)?.[ay]||r,o=l(a),i=e=>e[bh]&&(l(e[bh][ay])===o||l(e[bh][ay])===r),s=e[cR][aK](i),c=s?.at||e.areas[aK](i)?.center
if(c)return{spot:c,reference:r===t.key?"":a}}return null}const h=async game=>function(e){const n=new Map,a=new Map
for(const r of e)for(const e of String(r?.content||"")[aG]("\n")){if(!e[al]("- place | "))continue
const[,r,o,i,,,s]=e[aG](bG),c=/^(.*?) \[([^\]]+)\]$/[cg](r||""),d=i?.[aG](bu)[aK](e=>Object.hasOwn(t,e))||i?.[aG](bu)[ad]("blues")&&l(s?.[aG](";")[0])
if(!c||!Object.hasOwn(t,d))continue
const u={name:c[1],key:c[2],parents:(o||"")[aG](";")[ah](Boolean),sea:t[d],tags:(i||"")[aG](bu)}
n.set(u.key,u)
for(const e of[u[ay],...(s||"")[aG](";")][ah](Boolean).map(l))a.has(e)?a.get(e)!==u&&a.set(e,null):a.set(e,u)}return e=>{return t=l(e),n.get(t)||a.get(t)||(e=>{if(e[ab]<6)return null
const t=new Set([...n,...a][ah](([t,n])=>n&&((e,t)=>{if(Math.abs(e[ab]-t[ab])>1)return!1
let n=0,a=0,r=0
for(;n<e[ab]&&a<t[ab];)if(e[n]!==t[a]){if(++r>1)return!1
e[ab]>t[ab]?n++:(t[ab]>e[ab]||n++,a++)}else n++,a++
return r+(e[ab]-n)+(t[ab]-a)<=1})(e,t)).map(([,e])=>e))
return 1===t[b$]?[...t][0]:null})(t)
var t}}(await game.files("Lore").getMany(["Index - Places 1","Index - Places 2"]))
async function f(game,n){const r=await h(game)
let o=null
const i=()=>Q(game,ch)
H(n)&&(o=r(await i())),o||(o=r(n[au]?.[ay]))
const s=t[l(n[au]?.[ay])]
if(o||(o=r(await i())),!o&&!s)return null
const c=await a(game,s||o.sea),d=c&&await c.map(),f=e[d?.[b$]?.unit]
if(!(d?.ownMap&&f&&d[b$][ci]>0&&d[b$][cz]>0))return null
const p=!n.map?.isParentMap&&l(n.map?.[ay])===l(n[au]?.[ay])&&n.map?.grid,m=s&&p?.columns&&p?.rows&&/^([A-Z]+)(\d+)/[cg](n[bH]?.[aK](e=>e[b3])?.square||""),y=p?.square?.value*e[p?.square?.unit]/f,k=(e,t,n)=>y>0?(e-.5)*y/n:(e-.5)/t,b=await te(game,ag),S=ve(n[cu]),v=b?.[bI]&&b[aw]?.ref===c[aa]&&b[a7]?.[ab]>1&&null!=S&&Se(b[av])&&S>=b[av]&&await g(game,n,(await w(game,b[aj]))?.[aa])?{spot:We(b,(S-b[av])/60),reference:"Current position"}:m?{spot:{x:k([...m[1]][cA]((e,t)=>26*e+t[cj](0)-64,0),p.columns,d[b$][ci]),y:k(Number(m[2]),p.rows,d[b$][cz])},reference:""}:!o||s&&o.sea!==s?null:u(d,o,r)
return o=o?s&&o.sea!==s?{...o,sea:s}:o:{name:n[au][ay],key:l(s),parents:[],sea:s,tags:[]},v?{origin:o,chart:d,scale:f,from:v,find:r}:null}const p=(e,t)=>e.scale*Math.hypot((t.x-e[bJ].spot.x)*e[aw][b$][ci],(t.y-e[bJ].spot.y)*e[aw][b$][cz])
async function m(game,e,t){const n=F(e),a=(await te(game,ag))?.[aj]
if(a&&l(a)!==l(t?.[ak])&&ne("The crew sails "+a+" until this voyage ends. Nothing was changed."),!t&&!n)return
const r=(e,t)=>({kind:bV,label:e,text:t}),o=(e,t,n)=>({kind:bK,label:e,value:t,min:0,start:0,display:b4,...n?{tone:n}:{}}),i=(e,t,n)=>({kind:aX,label:e,entries:[],each:[r(t,n)]}),s=O(t),c=[t&&K(n,t),...z(n)].map(e=>e?.[a4]?.[aK](e=>aC===e[aH])?.[bV])[aK](e=>e&&bW!==e)||await Q(game,aC)
await ee(game,aC,t?null:c)
const d={kind:aX,label:"Vessel",entries:[],each:[r(cB,c3),r(aC,bW)],...n?.[a4][aK](R)},u=[t?V([d],t)[0]:{...d,entries:[]},i(ck,"Sea & Weather","Calm seas, clear skies"),r(bq,"In port"),r(b5,"Moored"),o("Food",s[cl],"good"),o("Water",s[bb],"good"),o(cm,s.ammo),i(ar,bX,"Deckhand — Main Deck")]
t&&(u[0][aS][0][a4]=[...u[0][aS][0][a4][ah](e=>aC!==e[aH]),r(aC,c||bW)])
const h=(n?.[a4]||[])[ah](e=>!R(e))[ax](0,7),f=e=>h[aK](t=>t[aH]===e),p=[ar,bq,b5,"Food","Water",ck,cm][ah](e=>!f(e))[ax](0,7-h[ab]),m=u[ah](e=>R(e)||f(e[aH])||p[ad](e[aH])).map(e=>{const t=f(e[aH])
return t?bK===t.kind&&bK===e.kind?{...t,value:e.value}:t:e}),{name:g,...w}=n||{lasts:"game"}
await game.currentState.update({trackers:{"On Ship":{...w,fields:[...m,...h[ah](e=>!u[aF](t=>t[aH]===e[aH]))]}}})}const g=async(game,e,t)=>!!t&&(await q(game,e))?.[ac]===t,w=(game,e)=>game.files("Ship").get(e),y=(e,t,n)=>(e[bf][aK](e=>e[ay]===t)?.[a4]||[])[cC](e=>aX===e.kind&&e[aH]!==n&&e[aS]||[])
async function k(game,e,t){const n=e=>e?.[ac]||e?.[bh]?.[ac]||(aI==typeof e?.[bh]?e[bh]:""),a=y(e,cv,aY),r=[]
for(const{ref:o,fields:i}of y(e,"Split Party")){const e=n(o)||(o?.[ay]?L(o[ay]):""),s=i?.[aK](e=>"Whereabouts & Task"===e[aH])?.[bV]||""
!e||/^with the party/i[cD](s)||a[aF](e=>{return t=e.ref,a=o,n(t)&&n(a)?n(t)===n(a):!!t?.[ay]&&l(t[ay])===l(a?.[ay])
var t,a})||await b(game,t,s[aG](aZ)[0][aG](bx)[0][cS]())||r[ap]({who:e,name:o[ay]||e})}return r}async function b(game,e,t){if(!e||!t)return!1
const n="object"==typeof t?t:null,a=n?.[an],r=n?.[ac],o=String((n?n[ay]:t)||"")[cS]()[af](),i=[e[ak],e[cT]][aF](e=>e&&String(e)[af]()===o)
if(aj===a)return r?r===e[aa]:i
if(!a&&i)return!0
try{if(!a||aN===a){const t=await game.files("Ship Compartment").get(n||o)
if(t)return t[aj]?.[ac]===e[aa]}if(a&&aO!==a)return!1
const t=await game.files("Location").get(n||o)
if("Ship"===t?.type)return(t.tags||[])[ad](e[ak])
if("Sea"===t?.type)return(await e[cE]()).inside?.[aa]===t[aa]}catch(e){if(e&&a$===e.code)throw e}return!1}const S=e=>e&&e[cT]&&e[aa]?e[cT]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t[cj](e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const r=[],o=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)r[e]=0|Math[aV](4294967296*Math.abs(Math.sin(e+1)))
let i=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=i,n=s,d=l,u=c
for(let i=0;i<64;i++){const s=i>>4,l=0===s?i:1===s?(5*i+1)%16:2===s?(3*i+5)%16:7*i%16,c=u,h=o[4*s+i%4],f=t+(0===s?n&d|~n&u:1===s?n&u|d&~u:2===s?n^d^u:d^(n|~u))+r[i]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}i=i+t|0,s=s+n|0,l=l+d|0,c=c+u|0}return[i,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bc](""))[bc]("")}(e[aa])[ax](0,8):null,v=async(game,e)=>{try{const t=e&&await a(game,e)
return t?S(t):null}catch(e){if(e&&a$===e.code)throw e
return null}},I="Nothing was changed. ",M=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],x=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,$="Sheets due",_=(game,e)=>ee(game,$,e||null)
function T(e){const t=/day\s*(\d+)/i[cg](String(e||""))
return t?cU+Number(t[1]):String(e||"")[cS]()}function C(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const n of String(e||"")[aG]("\n")){const e=n[cS]()
let a=/^\[sailed: (.*)\]$/[cg](e)
a?t[b6][ap](a[1]):(a=/^\[supplies counted: (.*)\]$/[cg](e),a?t[bi][ap](T(a[1])):(a=/^\[short of rations: (.*)\]$/[cg](e),a?t[cF]=a[1][aG](",").map(e=>e[cS]())[ah](Boolean):(a=/^\[sheet written: (.*)\]$/[cg](e),a?t[bE][ap](a[1]):(a=x[cg](e),a?t[b7][ap]({key:a[1],name:a[2],days:Number(a[3]),no_food:Number(a[4]),no_water:Number(a[5]),heal:"1"===a[6],lift:"1"===a[7]}):t.other[ap](n)))))}return t}const P=e=>"[sheet to write: "+e.key+bG+e[ay]+bG+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][bc](",")+"]"
function N(e){const t=e.other[ax](),n=e[b6][ax](-5),a=e[bi][ax](-10)
for(;t[ab]&&!t[t[ab]-1][cS]();)t.pop()
for(const e of n)t[ap]("[sailed: "+e+"]")
for(const e of a)t[ap]("[supplies counted: "+e+"]")
e[cF][ab]&&t[ap]("[short of rations: "+e[cF][bc](bx)+"]")
for(const n of e[b7])t[ap](P(n))
const r=a[b8](n)
for(const n of e[bE][ah](e=>{const t=e[aG](bG)[0]
return r[aF](e=>t.endsWith(bu+e))}))t[ap]("[sheet written: "+n+"]")
return t[bc]("\n")}function j(e){const t=String(e||"")[aG](/\s[—–-]\s/)[0][cS]()[af]()
return t&&(M[aK](e=>e[af]()===t)||M[aK](e=>e[af]()[aG](" / ")[ad](t)))||null}const L=e=>String(e||"")[af]()[aL](/['’"]/g,"")[aL](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aL](/^-|-$/g,""),D=/^\[nameless aboard: (\d+)\]$/,E=" in Day N, HH:MM format. ",W="The course does not match the saved voyage. ",A={food:"Food",water:"Water",ammo:"Cannon Ammo"},O=e=>{const t=e?.supplies||{},n={}
for(const e in A)n[e]=Math.max(0,Math[aV](t[e]||0))
return n}
async function B(game,e,t,n,a){const r=O(e),o={},i={}
for(const e in r)o[e]=Math.max(0,r[e]+Math[aV](t[e]||0)),i[e]=r[e]-o[e]
return await e[bL]({...a,supplies:{...e.supplies,...o}}),n&&await G(game,n,((e,t)=>e.map(e=>{const n=bK===e.kind&&Object.keys(A)[aK](n=>A[n]===e[aH]&&null!=t[n])
return n?{...e,value:t[n]}:e}))(n[a4],o),e),{...o,took:i}}const R=e=>aX===e.kind&&"Vessel"===e[aH],F=e=>e[bf][aK](e=>"On Ship"===e[ay]),z=e=>e?.[a4]?.[aK](R)?.[aS]||[],H=e=>[aj,aN][ad](e[au]?.[bh]?.[an]),K=(e,t)=>{const n=z(e)
return n[aK](e=>e.ref?.[ac]===t[aa])||n[aK](e=>!e.ref?.[ac]&&[t[ak],t[cT]][aF](t=>String(t)[af]()===String(e.ref?.[ay])[af]()))},V=(e,t)=>e.map(e=>{const n=R(e)&&(K({fields:[e]},t)||{fields:[{kind:bV,label:cB,text:t.condition||c3}]})
return n?{...e,entries:[{fields:[],...n,ref:n.ref?.[ay]?n.ref:{fileTypeSlug:aj,name:t[ak],referenceId:t[aa]}}]}:e}),G=(game,e,t,n)=>{const{name:a,...r}=e
return K(e,n)&&game.currentState.update({trackers:{"On Ship":{...r,fields:V(t,n)}}})},Z=(e,t)=>{const n=F(e)
return!n||!K(n,t)&&z(n)[aF](e=>e.ref?.[ay])?null:n},q=async(game,e)=>{const t=e[au]?.[bh]
return H(e)?aj===t[an]?t:(await game.files("Ship Compartment").get(t))?.ship:null},U="Script Memory",J=async(game,e)=>await game.files(U).get(U)||(e?await game.files(U).create({name:U,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),X=async(game,e,t)=>{const n=await J(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[cG](a))}
async function Y(game,e,t,n){const a=await J(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bL]({[e]:r})}const Q=(game,e)=>X(game,bY,e),ee=(game,e,t)=>Y(game,bY,e,t),te=(game,e)=>X(game,"jobs",e),ne=e=>{throw new Error(e)},ae=e=>e?aI==typeof e?e[aG]("#")[0]:e[ak]||e.slug||e[ac]||null:null,re=(e,t)=>+(e.map(e=>new RegExp("^"+t+": day (\\d+)$","i")[cg](e))[aK](Boolean)?.[1]||0),oe=(e,t)=>e[ah](e=>!t[aF](t=>String(e)[af]()[al](t)))
async function ie(e,t,n){if(bz===e[aM]||bz===e.vital_status)return null
let a=(e.conditions||[])[ax](),r=e.hp||0,o=e.stamina||0
const i=e.health_increment||0,s=e.stamina_increment||0,l=[],c={},d=e.max_hp||0,u=Math.max(0,t.days||0),h=Math.min(u,Math.max(0,t.no_food||0)),f=Math.min(u,Math.max(0,t.no_water||0))
for(let p=1;p<=u&&!c[aM];p++){const m=p<=u-h,g=p<=u-f
let w=re(a,"No Food"),y=0,k=""
const b=re(a,"No Water"),S=w||b
m?(w&&l[ap]("eats again: Hungry ends"+(w>=3?", Starving ends after a night's rest":"")),a=oe(a,[c4,"hungry"]),w>=3&&(a=oe(a,[cV]),a[ap]("Starving (until a night's rest)"))):(w+=1,a=oe(a,[c4,"hungry",cV]),a[ap]("No Food: day "+w),w>=3?(a[ap]("Starving"),y=i,k="Hunger",l[ap](b9+w+": Starving, -"+i+" HP")):(a[ap]("Hungry"),l[ap](b9+w+": Hungry")))
let v=b
a=oe(a,["no water","parched"]),g?v&&l[ap]("drinks again: Parched ends"):(v+=1,a[ap]("No Water: day "+v),a[ap]("Parched"),v>=2?(y+=i,k=k?k+" and thirst":"Thirst",o=Math.max(0,o-s),l[ap](b_+v+": -"+i+" HP, -"+s+" Stamina, Valor capped at 0")):l[ap](b_+v+": Parched"))
const I=a[ad](se)
if(y){if(r=Math.max(-d,r-y),r<=0&&!I&&(a[ap](se),l[ap]("collapsed at "+r+" Health: Incapacitated")),r<0){const a=await scripts.fightRoster({by:"f5x",fate:{name:e[ak],after:r,max:d,sheet:e[ak],cause:k}})
n[ap](/ against \d+%: /[cD](a[bV])?a[bV]:k+" at "+r+" Health: "+a[bV]),a[bz]&&(c[aM]=bz,t[bz]=1,r=-d)}}else I&&S&&(a=a[ah](e=>e!==se),r=Math.max(r,i),l[ap]("the collapse ends, Health "+r))}if(t.down=a[ad](se)&&!t[bz],u&&(c.conditions=a,c.hp=r,c.stamina=o),t.heal&&!t[bz]&&b4==typeof e.max_hp&&r<e.max_hp&&i>0){const t=Math.min(e.max_hp,r+i)
l[ap]("the Doctor: +"+(t-r)+" HP"),r=t,c.hp=r}if(t.lift&&!t[bz]){const t=b4==typeof e.max_valor?e.max_valor:10,n=Math.min(t,(e.starting_valor||0)+1);(e.valor||0)<n&&(c.valor=n,l[ap]("high spirits: starts the next fight at +1 Valor"))}return l[ab]&&await e[bL](c),e[ak]+": "+(l[ab]?l[bc]("; "):"nothing to change")}const se="Incapacitated"
async function le(game,e){const t=await Q(game,bg)||[],n=e(t)
return n[bc]()!==t[bc]()&&await ee(game,bg,n[ab]?n:null),n}function ce(e,t,n,a,r,o){const i=t[ab]+n,s=Math.min(a[cl],i),l=Math.min(a[bb],i)
a[cl]-=s,a[bb]-=l
const c=e[cF].map(L),d=[],u=[]
return t[cH]((t,n)=>{const a=n<s,i=n<l
a&&i||(d[ap](String(t)),u[ap](String(t)+(a?"":" (no food)")+(i?"":" (no water)"))),a&&i&&!c[ad](L(t))||e[b7][ap]({name:String(t),key:o+bu+r,days:1,no_food:a?0:1,no_water:i?0:1})}),n&&(s<i||l<i)&&u[ap]("Unlisted aboard: "+Math.min(n,i-s)+" without Food, "+Math.min(n,i-l)+" without Water"),e[bi][ap](r),e[cF]=d,u}const de=e=>Number(e.other.map(e=>D[cg](e[cS]()))[aK](Boolean)?.[1]||0)
async function ue(game,e,t){const{sea:n,labels:a}=e,r=(t[aT]||[]).map(({character:e,role:t})=>({key:e,slug:e?.[cT]||e?.slug||L(ae(e)),label:ae(e),role:t}))
let o
const s=l(e[bj]),c=l(e[bA]),d=l(e[aP]),u=e=>r[aK](t=>a8!==t.role&&(L(t.slug)===L(e)||L(t[aH])===L(e))),h=u(e[bj]),f=u(e[bA])
if(s!==c&&h&&f){const[t,r]=await game.files("Character").getMany([h.key,f.key]),s=e=>{const t=(e&&e.source_mastery||[])[aK](e=>e[aP]&&[e[aP].slug,e[aP][ay],e[aP]][aF](e=>aI==typeof e&&l(e)===d))
return t&&t.tier||0},u=t&&t.advancement_history||[],p="trained:"+c+cI+n,m=e=>"train:"+c+cI+d+cI+n+cI+e
if(t&&r)if(u[aF](e=>e[cJ]===p))o={done:!1,note:e[bj]+" has already trained with "+e[bA]+" in this sea."}
else if(1!==s(t))o={done:!1,note:e[bj]+"'s "+e[aP]+" is at Tier "+s(t)+": training at sea only raises Tier 1 to 2."}
else if(s(r)<2)o={done:!1,note:e[bA]+" holds "+e[aP]+" at Tier "+s(r)+": a mentor needs Tier 2 or more."}
else{const r="train:"+c+cI+d+cI+n+cI,s=new Set(u[ah](e=>String(e[cJ]||"")[al](r)).map(e=>e.day)),l=a.map(e=>Number(String(e)[ax](4)))[ah](e=>i(e)&&!s.has(e))[ax](0,Math.max(0,3-s[b$])),h=l.map(t=>({day:t,kind:"training",label:"Practised "+e[aP]+bB+e[bA]+" ("+n[aL]("_",bu)+")",transaction_key:m(t)})),f=s[b$]+l[ab],g=f>=3
g&&l[ab]&&h[ap]({day:l[l[ab]-1],kind:"training-complete",label:e[aP]+" training with "+e[bA]+" complete",transaction_key:p}),h[ab]&&await t[bL]({advancement_history:u[b8](h)}),o={done:g,days:Math.min(3,f),note:g?"Training complete: "+e[bj]+" may raise "+e[aP]+" from Tier 1 to 2. Follow Advance Source Mastery (downtime training).":e[bj]+" practises "+e[aP]+bB+e[bA]+": "+f+" of 3 days."}}else o={done:!1,note:"No training: "+(t?e[bA]:e[bj])+" has no Character file."}}else o={done:!1,note:"No training: trainee and mentor must be two different people aboard."}
return o}const he="Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock.",fe=async e=>I+function(e,t,n){const a=" again with ship",r=String(n||"")[aG](bv)
return(t?"No Ship called "+t+bw:n?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+bu+(n?"Run Sail"+a+": "+(r[1]?"the player's pick of "+r[bc](" or "):n)+bw:"Run Shop with new_ship: name, ship_type, port and crew true. Then run Sail"+a+": <its name>.")}(0,e||"",(await scripts.shop({crew_ship:!0})).ships),pe={noPorts:"Sail has no ports to offer from here. Ask which port the player wants to sail to, then run"+o+" and destination."},me="directions from someone who knows the way ",ge="a guide who knows where Zunesha walks",we={"punk hazard":{eternal_pose:"an Eternal Pose or a course supplied for Punk Hazard",local_guide:me+"to Punk Hazard"},zou:{eternal_pose:"a Vivre Card leading to someone on Zou",local_guide:ge+", or a sighting of the elephant"}},ye={"punk hazard":"No Log Pose needle leads to Punk Hazard, whatever it has recorded. Sail there by "+me+"(guide local_guide) or a course supplied by an Eternal Pose (guide eternal_pose).",zou:"Zou moves on Zunesha's back, so no Log Pose can hold a course to it. Follow a Vivre Card (guide eternal_pose), or "+ge+" or a sighting of the elephant (guide local_guide)."},ke=(e,t,n=!0)=>(t?"Stay aboard "+e[ak]+bw:a5+S(e)+". Keep the crew aboard.")+" Leave travel unset."+(n?cW+r+bw:"")
function be(e,t){const n=bB+e+" as the ride.",a=": run"+o+" for a voyage from there.",i=e=>"The voyage to "+t.goal+" is closed: the crew "+e+". Nothing was charged. For a new voyage, run"+o+bw,l=t.aim,c="Keep the saved course and clock. "+s
return{going:()=>(t[cX]?"Keep the landfall hidden until land is in sight. ":"")+c,reveal:()=>"The leg is complete and land is in sight: "+t[ao]+bM+t.set+n,landfall:()=>"The leg is complete. "+(t.set?a5+t.set+n:"Use Arriving."),dropped:()=>"The old voyage was never sailed and is dropped.",short:()=>he,redirect:()=>"Course changed. Run Sail with plan false, destination the new port and ship the current vessel. Use the sea chart square or pass km only for a known remaining distance. Start timing here. Ignore any boarded ship's home dock.",pick:()=>"Land in sight. Run"+r+" and destination set to another reachable island in this sea, neither "+t[bZ]+" nor "+t[ai]+bw,course:()=>"The crew has changed course. Follow their actual route.",over:()=>"The voyage is over. Open the scene from the actual arrival point.",depart:()=>l+(!1===t.stay?"":" To stay, "+(t[aT]?"go ashore":"play on in port")+bw+(!1!==t.closes&&t.port_hours?" Sail closes the voyage "+t.port_hours+" hours after it began.":"")),lost:()=>"She is lost. Keep the landfall hidden. "+l,sea:()=>"The crew is still at sea. "+t.left+" hours remain. "+l,sight:()=>"The hours are up and land is in sight: "+t[ao]+bM+t.set+bw,ashore:()=>i("is ashore at "+t.here),back:()=>i("is back at "+t[bZ]),waited:()=>i("has not left "+t[bZ]),early:()=>W+bN+t.here+" already: move the time on by "+(e=>{const t=Math[cn](e)
return 1===t?"1 hour":t<48?t+" hours":Math[cn](t/24*10)/10+" days ("+t+" hours)"})(t.left)+bw,elsewhere:()=>W+bN+t.here+a,start:()=>W+"The journey starts at "+t[bC]+", the voyage at "+t[bJ]+a,travel:()=>W+l+" Another port: run"+o+bw}[t.kind]()}const Se=e=>Number.isSafeInteger(e)&&e>=0
function ve(e){const t=e?.[aH]??e,n=aI==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cg](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][af]()?12:0))
const r=60*(24*+n[1]+a)+ +n[3]
return Se(r)?r:null}function Ie(e){const t=e%1440,n=Math[aV](t/60)
return cU+Math[aV](e/1440)+bx+(n%12||12)+cI+String(t%60).padStart(2,"0")+bu+(n<12?"am":"pm")}const Me=([e,t],[n,a])=>Math.hypot(e-n,.75*(t-a)),xe=e=>e[ax](1).map((t,n)=>Me(t,e[n]))
function $e(e,t){const n=xe(e)
let a=n[cA]((e,t)=>e+t,0)*t,r=0
for(;a>n[r]&&r<n[ab]-1;)a-=n[r++]
const[o,i]=e[r],[s,l]=e[r+1],c=a/n[r]
return{x:o+(s-o)*c,y:i+(l-i)*c}}const _e=e=>[e.id,e.watch,e[a9]][bc](bv),Te=e=>e[cK]||e[c5]?[]:e.lost?["drift"]:[br,...e[bF]||e.out?[bk]:[],...e.out<e.limit?[cY]:[]]
async function Ce(game,e){if(e[bf][aF](e=>ca===e[ay]))return"Finish the fight first."
const t=await te(game,"Fight return"),n=e[au]?.[bh]?.[ac]
return t?.c&&n&&(game.currentTurn||0)-(t.n||0)<=2&&(n===t.at||n===t[bk])?"Run Fight to return to the ship.":""}const Pe=[["North Pole",1288,225],["Baratie",4522,9005],["Big Top",5518,6611],["Miss Love Duck",7707,5424],["Dreadnought Sabre",4200,9500],["Shark Superb",5725,3306],["Briking",3695,8324],["World Economic Newspaper headquarters",5160,1350],["16th Branch",6271,3499],["Foosha Village",7852,3389],["Goat Island",7907,5092],["Tequila Wolf",7459,7800],["Conomi Archipelago",5706,2885],["Gecko Archipelago",4731,6428],["Pole Star Archipelago",1389,8145],["Clockwork Island",3363,7809],["Porco Kingdom",1879,4963],["Bulgemore Futuredom",3135,2143],["Frauce Kingdom",4185,3600],["Shimotsuki Village",8443,1541],["Shell Town",7900,4300],["Goa Kingdom",8038,3055],["Rare Animal Island",5629,4892],["Oykot Kingdom",5444,5344],["Kumate Island",7052,5975],["Mirrorball Island",5480,5779],["Organ Archipelago",5458,6334],["Woonan's Island",4158,7909],["Shipbuilding Island",2671,7639],["Warship Island",2028,5588],["Cozia",2287,5367],["Sixis",8739,2441]],Ne=[[1290,328],[4522,9005],[5543,6643],[7707,5424],[4200,9500,1],[5725,3306],[3695,8324,4,1],[5160,1350],[6218,3373,5],[7818,3489],[7869,4976],[7529,7707],[5740,3137,5],[5078,6300],[1501,8508],[3532,8038,6],[1807,4760],[3213,1910],[3955,3580],[8323,1533],[7600,4190],[7700,3500,9],[5527,4831],[5371,5329],[6913,5817],[5380,5778],[5262,6306],[4221,7846],[2650,7692],[1976,5650],[2312,5439],[8744,2502],[1400,800,0],[2200,4533],[2200,6667,29],[2200,8800],[2600,1333,32],[2600,4533,23],[2600,7200,30],[3e3,4e3,33],[3e3,4533,37],[3e3,6667,23],[3e3,8800,4,28],[3e3,9333,28,35],[3400,3467,32,30,39,18],[3400,5600,23,30],[3400,8800,43,42],[3400,9333,35,4],[3800,1333,7],[3800,1867,7,44],[3800,5600,25,30],[3800,7200,30,27],[4200,1867,22,49],[4200,4533,27,30,5,22,23],[4200,6667,27],[4200,7733,15,27],[4600,2400,7,49],[4600,4533,54],[4600,5600,54,23],[5e3,3467,56],[5e3,4e3,41,40,5,22,59],[5e3,4533,25],[5e3,5600,37,41,53,26],[5400,1867,57,7],[5400,3467,61,5],[5400,5067,22,23],[5400,7200,1,27],[5400,7733,1,27],[5800,1333,19,7],[5800,4533,20,12],[5800,7200,66],[6200,1867,7],[6200,4e3,49,10],[6200,5067,5],[6200,5600,3,70,65,24,73],[6200,6667,70],[6600,2400,71],[6600,2933,7],[6600,3467,69,77],[6600,5067,24],[6600,5600,70,3,24],[6600,6133,70],[7e3,2933],[7e3,4533,5,10,78,79],[7e3,6667,65,11,81],[7400,1867,82],[7400,3467,7,82],[7400,4533,3],[7400,5067,10],[7400,7200,3],[7800,1333,78,76,85,19],[8600,800,90],[9e3,1333,91],[9e3,1867,92],[9e3,4e3,10,31],[5640,6713,67,70,2],[3640,8453,46,6],[6220,3227,76,8],[6275,3247,78,8],[6315,3300,82,98],[7775,5047,3,10],[7475,7580,89,11],[5135,6173,13],[1555,8633,35,14],[1860,4633,37,33,16],[3160,1780,36,17],[3215,1760,49,17],[3270,1780,48,17],[3900,3707,53,18],[7490,4187,88,83,87,20],[7545,4060,83],[7700,3647,20,110,86,21],[5470,4707,69,22],[5275,5400,23],[5315,5200,22],[6820,5893,75,81,24],[5285,5853,114,13,26,25],[5325,5653,113,25],[5165,6380,66,102],[5205,6180,13,26],[4275,7973,1,27],[4125,7773,15,51],[4165,7720,6,27],[2555,7620,41,34,38,28],[2070,5720,30,29],[2365,5313,33,30],[8840,2573,93],[8800,2627,31,126]],je=(e,t=Ne)=>[t[e][0]/1e4,t[e][1]/1e4]
function Le(e,t,n){if(!t)return-1
for(const a of d(t)){const t=n.findIndex(([e])=>l(e)===c(a))
if(t<0)continue
const[r,o,i]=n[t],s=e=>l(e[bh]?.[ay])===l(r),d=e[cR]?.[aK](s)?.at||e.areas?.[aK](s)?.center
if(d&&Math.abs(1e4*d.x-o)<=2&&Math.abs(1e4*d.y-i)<=2)return t}return-1}function De(e,t,n,a=Ne,r=Pe,o=.75){const i=a.map(()=>[])
if(a[cH]((e,t)=>e[ax](2)[cH](e=>{i[t][ap](e),i[e][ap](t)})),n&&(t=i[e][aK](e=>e>=r[ab])??i[e][0]),null==t||t<0||e===t)return null
const s=new Set([e]),l=[],c=[]
for(l[e]=0;s[b$];){const e=[...s][cA]((e,t)=>l[e]<l[t]?e:t)
if(e===t){const t=[]
for(let n=e;null!=n;n=c[n])t.unshift(je(n,a))
return t}s.delete(e)
for(const t of i[e]){const n=l[e]+Math.hypot(a[e][0]-a[t][0],(a[e][1]-a[t][1])*o);(null==l[t]||n<l[t])&&(l[t]=n,c[t]=e,s.add(t))}}return null}async function Ee(game,e,n,r,o,s){const c=await h(game),d=c(e),u=c(n),f=az,p=(e,t)=>e[aF](([e])=>l(e)===l(t)),m=az===d?.sea||p(Pe,e)?{}:await async function(game){const e=await game.files("Lore").get("Script Data - Sea Lanes")
try{const n=JSON.parse(/```json\s*([\s\S]*?)```/[cg](e?.content)[1]),a=(e,t)=>[e,t][co](e=>i(e)&&e>=0&&e<=1e4)
return Object.fromEntries(Object[aS](n)[ah](([e,{ports:n,lanes:r}])=>Object.hasOwn(t,l(e))&&n[ab]<=r[ab]&&r[ab]<1500&&n[co](([e,t,n])=>aI==typeof e&&a(t,n))&&r[co](([e,t,...n],r)=>a(e,t)&&n[co](e=>i(e)&&e>=0&&e<r))))}catch(e){}return{}}(game),g={...m,[f]:{ports:Pe,lanes:Ne,width:2e3,height:1500}},y=Object.keys(g)[ah](t=>p(g[t].ports,e)),k=1===y[ab]?y[0]:d?.sea||u?.sea,b=k&&await a(game,"North Blue"===k?"North blue":k),v=S(b),I={chart:v?{id:v,name:b[ak],ref:b[aa]}:null,points:null}
if(!v||r)return I
const M=g[b[ak]]
if(!M)return I
const{ports:x,lanes:$,width:_,height:T}=M,C=await b.map()
if(!(C?.ownMap&&"km"===C[b$]?.unit&&C[b$][ci]===_&&Math.abs(C[b$][cz]-T)<1))return I
const P=(e,n)=>p(x,e)?{key:l(e),parents:[]}:n?.sea===t[l(k)]?n:null,N=o&&await w(game,o),j=N&&(await Q(game,a1))?.[N[aa]],L=Le(C,P(e,d),x),D=Le(C,P(n,u),x)
if(I[aw].ratio=T/_,s&&(I[aw][ci]=_),j?.sea&&null==j.seen&&j.map===b[ak]&&C[cR][aF](e=>e.id===j.id&&e[bh]?.[ac]===N[aa])&&(await Q(game,Oe))?.[aq]!==N[aa])return{...I,pin:j.id,start:j.at,points:Ae(j,$,x,D,aD===n,I[aw].ratio)}
if(L<0)return I
const[E,W]=je(L,$)
return{...I,start:{x:E,y:W},points:De(L,D,aD===n,$,x,I[aw].ratio)}}function We(e,t){if(e[aB]?.at||e[bO])return e[aB]?.at||e[bO]
const n=(e[aw]?.ratio||.75)/.75,a=function(e,t){const n=(t||.75)/.75
return 1===n?e:e.map(([e,t])=>[e,t*n])}(e[a7],e[aw]?.ratio),r=$e(a,Math.min(1,(t||0)/e[cp]))
return r.y/=n,r}function Ae(e,t,n,a,r,o){const i=[e.at.x,e.at.y],s=[],l=(e,t)=>Math.hypot(e[0]-t[0],(e[1]-t[1])*o),c=e=>{const c=e!==a||r?De(e,a,r,t,n,o):[je(e,t)]
c&&(l(i,c[0])>1e-8&&c.unshift(i),c[ab]>1&&s[ap]({path:c,length:c[ax](1)[cA]((e,t,n)=>e+l(c[n],t),0)}))}
for(let e=0;e<t[ab];e++){const n=je(e,t)
for(const a of t[e][ax](2)){const r=je(a,t)
l(n,i)+l(i,r)-l(n,r)<1e-10&&(c(e),c(a))}}return s.sort((e,t)=>e[ab]-t[ab])[0]?.path||null}const Oe="Pending berth",Be=" The offshore marker could not be updated. Check the ship pin and map locks.",Re=Be+" Once unlocked, run"+r+" in this port.",Fe=e=>e&&[e.x,e.y][co](e=>Number[c6](e)&&e>=0&&e<=1)?{x:e.x,y:e.y}:null
function ze(e){const t=[...e[cR],...e.areas||[]],n=t[aK](e=>"dock"===e.exit?.kind&&!e.exit[cX])
if(n)return Fe(n.at||n.center)
for(const e of[/\b(berths?|moorings?|docks?|quays?|piers?|jett(?:y|ies)|anchorages?|wharf|wharves)\b/i,/\b(harbou?rs?|port|landing|marina|waterfront)\b/i]){const n=t[aK](t=>!t.exit?.[cX]&&e[cD]([t[ay],t.exit?.[aH],t[bh]?.[ay]][bc](bu))&&!t[bh]?.[an]?.[al](aj)),a=Fe(n?.at||n?.center)
if(a)return a}return null}const He="Other ships"
async function Ke(game,e,t,n,r,o,i,s){const c=t[aa],d=await Q(game,a1)||{},u=d[c]||s?.[aP],f={referenceId:c,fileTypeSlug:aj},p=e=>e[bh]?.[ac]===c&&!e.exit,m=!e[aw]?.deck&&e[aw]?.[ay]||az,g=new Map
async function w(e){if(!e)return null
const t=l(e)
if(g.has(t))return g.get(t)
const n=await a(game,e)
if(!n)return null
const r=l(n[ak])
if(g.has(r))return g.get(r)
const o=await n.map()
if(!o?.ownMap)return null
const i={f:n,map:o,links:o[cR][ah](p)}
return g.set(r,i),i}let y,k,b,S,v,I,M=!1
const x=()=>I?{warning:Re,pending:I}:{warning:Be}
try{const _=await w(m)
if(s&&(!_||"km"!==_.map[b$]?.unit||_.map[b$][ci]!==e[aw][ci]||!(Math.abs(_.map[b$][cz]-e[aw][ci]*e[aw].ratio)<1)))return x()
if(e[aw]?.ref&&_&&e[aw].ref!==_.f[aa])return i?{}:x()
const T=_?.[a2][aK](t=>t.id===e.pin)
if(i&&(!T||1!==_[a2][ab]||u&&(!u.sea||u.id!==e.pin||u.map!==_.f[ak])||T.at.x!==i.at.x||T.at.y!==i.at.y))return{}
const C=!i&&_?.map[cR][aK](t=>e.pin&&t.id===e.pin&&!t[bh]&&!t.exit&&(t[ay]===e[aj]||t[ay]?.[al](e[aj]+aZ)||t[ay]?.[al](e[aj]+" last known · ")))
C&&_[a2][ap](C)
const P=await w(u?.map)
if(s&&u&&(!P||u.ref&&P.f[aa]!==u.ref||!P[a2][aF](e=>e.id===u.id&&["x","y"][co](t=>Math.abs(e.at[t]-u.at?.[t])<=5001e-8))))return x()
const N=P===_&&u?.sea&&P?.[a2][aF](e=>e.id===u.id)
let j
const L=async()=>j||=await h(game)
async function $(e){const t=(await L())(e)
return[...new Set([e,...(t?.[cf]||[])[ax]().reverse().map(e=>j(e)?.[ay])][ah](Boolean))][ax](0,4)}if(!i&&N&&u.home?.map&&await w(u.home.map),!i&&!N){const K=(await L())(t[cT]),V=new Set([...await $(e[bZ]||e[bJ]),...K?.[cf]||[]])
K?.tags[ad](aj)&&V.add(K.sea),K?.sea||V.add(az)
for(const G of V)await w(j(G)?.[ay]||G)}if(r)for(const Z of await $(r)){const q=await w(Z)
if(!q||q===_)continue
const U=Fe(q[a2][0]?.at)||u?.home?.map===q.f[ak]&&Fe(u.home.at)||ze(q.map)
if(U){y=q,k=U
break}}if(i&&(y?.f[aa]!==i.target||k.x!==i.spot.x||k.y!==i.spot.y))return{}
if(!i&&!s&&r&&o&&y&&T&&Fe(T.at)&&1===_[a2][ab]&&(!u||N&&u.id===T.id)&&[...g[cb]()][co](e=>e===_||!e[a2][ab])&&(I={ship:e[aj],vesselId:c,pin:T.id,at:Fe(T.at),chart:{name:_.f[ak],ref:_.f[aa]},land:r,port:o,target:y.f[aa],spot:k,time:e[av]+n}),!y&&_){if(y=_,r&&(e.goal||e[bP]||l(r)!==l(e[ai]))){const J=await Ee(game,r,aD)
J[aw]?.ref===_.f[aa]&&(k=Fe(J[av]))}!k&&(e[bO]||e[a7]?.[ab]>1)&&(k=Fe(We(e,r?e[cp]:n/60))),k||(k=Fe(_[a2][0]?.at))}const D=!k
if(D&&(s||i||!_))return x()
const E=[...g[cb]()]
b=!D&&(y[a2][aK](t=>p(t)&&t.id===e.pin)||y[a2][aK](p)||y[a2][0])
const W=e[aB]?"watch "+(e[aB].watch+1):Math[aV](n/60)+"h"+(n%60?bu+n%60+"m":""),A=s?e[aj]+" last seen · "+Ie(s[cu]):r?e[aj]:e[aj]+(e[bO]?" last known":"")+aZ+W,O={name:A,at:k,file:f},B=b&&p(b)&&(!s&&r&&y!==_||b[ay]===A&&["x","y"][co](e=>Math.abs(b.at[e]-k[e])<=5001e-8&&(!u||u.id!==b.id||u.at?.[e]===k[e])))
for(const X of E)if(X[a2][ab]>49||X[a2][aF](e=>(e.locked||X.map[cR][aF](t=>t!==e&&t[ay]===e.id))&&(e!==b||!B)))return x()
if(!B&&!D){const Y=await y.f[bl](b?{pins:{[b.id]:O}}:{add:[{kind:"pin",...O,icon:bO}]}),te=Y[cR][aK](e=>p(e)&&(b?e.id===b.id:!y.map[cR][aF](t=>t.id===e.id)))
if(!te){const ne=Y[cR][ah](e=>!y.map[cR][aF](t=>t.id===e.id)),ae=ne[0]
return b||1!==ne[ab]||ae[bh]||ae.exit||ae[ay]!==A||ae.at.x!==k.x||ae.at.y!==k.y||await y.f[bl]({pins:{[ae.id]:null}}),x()}b?p(b)||(v=b):S=te}const R=S||b
for(const re of E){const oe=re[a2][ah](e=>e!==b)
oe[ab]&&await re.f[bl]({pins:Object.fromEntries(oe.map(e=>[e.id,null]))})}if(M=!0,D)return d[c]&&(delete d[c],await ee(game,a1,d)),{}
const F=E[aK](e=>e!==_&&e!==y&&e[a2][aF](p)),z=F?{map:F.f[ak],at:Fe(F[a2][0].at)}:u?.home,H={map:y.f[ak],id:R.id,at:k,sea:!r,...z?{home:z}:{},...s?{ref:y.f[aa],seen:s[cu]}:{}}
return JSON[cG](H)!==JSON[cG](u)&&await ee(game,a1,{...d,[c]:H}),{pin:R.id}}catch(ie){if(M||[a$,"CONFLICT","SERVER_ERROR"][ad](ie?.code))throw ie
return S?await y.f[bl]({pins:{[S.id]:null}}):v&&await y.f[bl]({pins:{[v.id]:{name:v[ay],at:Fe(v.at),file:null}}}),x()}}const Ve=(e,t)=>{const n=t[au],a=e[aw]
return a&&!a.deck&&aO===n?.[bh]?.[an]&&n[ay]===a[ay]&&!!n[bh][ac]&&(a.ref?a.ref===n[bh][ac]:a.id===S({$slug:l(a[ay]),$referenceId:n[bh][ac]}))},Ge=e=>l(String(e||"")[aL](/#[a-f0-9]{8}$/i,"")),Ze=(e,t)=>[e[aj],e[bJ],e[bZ]][aF](e=>e&&Ge(e)===Ge(t))
function qe(e,t,n,a,r){const o=t[au],i=t[ba]
if(!i)return!!Ve(e,t)||!!e[aw]&&a
if(o&&!a&&!Ve(e,t))return!1
const s=e.goal?.[ay]||e[ai],l=String(i.via||"")[cS](),c=t=>/#/[cD](t)?t===S(n):Ge(t)===Ge(e[aj])
if(i.ride&&!(i.ride[ac]?i.ride[ac]===n[aa]:c(i.ride[ay]||i.ride)))return!1
const d=/^(?:the\s+)?([^,]+),\s*sailing\b/i[cg](l)
return!(d&&!/^by sea$/i[cD](d[1])&&!c(d[1]))&&!!(d||/^(?:by\s+)?(sea|ship|boat|sail|sailing|sailboat)\b/i[cD](l)||c(l))&&!!s&&Ge(i.to)===Ge(s)&&(Ze(e,i[bJ])||r&&(!i[bJ]||e[cL].onDeck&&!e[bZ]))}const Ue=e=>Math.max(e[av],e[b0]?.at||0,e[aB]?.[a9]||0,e[av]+(e[aB]?0:Math[cn](1440*(e.day||0))),(e[bm]??e[av])+60*(24*(e[bD]||0)-12))
function Je(e,t,n,a){const o=e[av]+60*e[cp]-t,i=o/60,s=Ie(t),l=t-n,c=s+". "+(o?Math[aV](i)+" h"+(o%60?bu+o%60+cZ:"")+" left.":"The sailing hours are complete.")
return l||a?{time:s,minutes:l,left:i,progress:!0,day_changed:Math[aV](t/1440)!==Math[aV](n/1440),landfall:!o,tell_them:c+(a?" Stop for the encounter.":"")+cW+r+". Do not advance the clock again."}:{tell_them:c+" Keep the clock still."}}async function Xe(game,e,t,n,a,r,o=game.currentTurn){const i=Math[aV](t/1440),s=n[cc],l=n[cM],c=a[a_]?.[bs]||[],d=n[aE],u=!n.Defeat?.gone&&n.Defeat,h=e=>e?.key&&e.key!==s?.key&&!(s?.[bQ]>e[bQ])&&c[ad]("wu:"+e.key+":yes")
if(h(l)||n["Scene cast"]?.recovery?.hold||n["Defeat update"]||d&&!d[cK]&&!c[ad]("finale:"+d.update_key+":no")||u&&(!u.key||null==u.offered))return!1
const[f,p]=String(n[cq]||"")[aG](bv)
if([{turn:u?.offered,key:u?.key},{turn:Number(f),key:"after "+p+" at turn "+f},...Object[cb](n[aQ]||{})][aF]((e,t)=>e[bQ]&&e.key!==s?.key&&!(s?.[bQ]>e[bQ])&&!e.key?.[al]("season:")&&(h(e)||(aR!==r||t<2)&&o<=e[bQ]+2&&!c[ad]("wu:"+e.key+":no"))))return!1
if(i<=Math[aV](e[av]/1440)||i<=s?.day||e[bn]===o)return null
const m="sea:"+i+cI+e[bQ]
return i<=l?.day?l.key===m&&(cw===r?l.at>=Ye(e):l.at===t)&&!c[aF](e=>e[al]("wu:"+m+cI))?m:null:[bt,c$,aJ][ad](r)?(await ee(game,cM,{day:i,at:t,key:m,turn:o}),m):null}const Ye=e=>e[aB]?.[a9]??e[b0]?.at??e[av],Qe=e=>[e>=60&&Math[aV](e/60)+" h",e%60&&e%60+cZ][ah](Boolean)[bc](bu),et={label:"World Update · 1 turn",turn:"Run Do First. Follow the saved choice.",update:!0}
function tt(e,t,n,a,r,o){const i=e[bP]&&!e.goal||e.goal&&e.goal[ay]!==e[ai],s=[(i||Ge(e[bZ])!==Ge(e[ai]))&&e[bZ],i?aD:e[ai]][ah](Boolean)[bc](" → "),l=a===n?i||e[bP]?"Sail to landfall":"Sail to port":a-t===1440?"Sail one day":"Sail up to "+Qe(a-t),c=null!=e[aW],d=n-t,u={label:s,tone:"info",value:t-e[av],max:n-e[av],hideValue:!0,caption:Ie(t)+aZ+(d?Qe(d)+" left":b1)},h=c||!d?[]:[{label:l,turn:"Continue",update:!1}]
o&&h[ap](et)
const f=e.seaRoll&&"Sea roll "+e.seaRoll+" on 1d6",p=(c?[f,e[a3].meet]:[e.checks,!e[bo]&&!e[a3]&&f])[ah](Boolean)[bc](aZ)
return{passage:{ship:e[aj],key:r,update_key:o,meter:u,...!c&&e.rolls&&{rolls:e.rolls},note:p,options:h}}}const nt=["A asks P something personal.","A tells P what worries them about this voyage.","A tells B a story from long ago and gets part of it wrong.","A and B quarrel over something small, and both want P to settle it.","A tries to teach B something, and it goes badly.","A makes a silly bet with B and pulls P into it.","A has a plan for the next port, and B thinks it is a terrible idea."]
async function at(game,e){const t=game.currentTurn,a=await J(game,!1),o=a?.jobs||{},s=a?.[bY]||{},c=o[ag]&&{...o[ag]},d=a?.fight?.now,u=c?.[aB],h=c_!==e.by,f=cw===e.by,p=e=>f?{why:e}:{},m=p("This voyage is over. Play on."),b=s[am],S=[String(s[cq])[aG](bv)[0],s.Defeat?.offered,s[aE]?.offered,...Object[cb](s[aQ]||{}).map(e=>e[bQ])][aF](e=>e==t)
if("wu"===e.by||aJ===e.by&&(S||b?.[al](t+bv)))return S?{wu:S}:"wu"===e.by?{}:{on:b}
if(!c)return m
const v=!i(t)||e[bQ]!==t||!c?.[bI]||u&&(!h||u[c5]||u[cK])||c[cL]||c[aj]!==e[aj]||c[aj]!==s[bR]||!Se(c[av])||!i(c[bQ])||!i(c[bD])||c[bD]<0||!(c[cp]>0)||Object[aS](o)[aF](e=>ag!==e[0]&&function([e,t]){return!(!t||"Battleground left"===e)&&(ag===e?t[aB]:"Recovery"===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}(e))||d?.on||d?.[av]||d?.close||d?.next||s[$],I=s["Scene end"],M=v||I
if(M&&!f){if(!I||![bt,aJ][ad](e.by))return{}
const{people:t,time:a}=await n(game),r=(I.who||[])[bc](bx)
return v||u||null!=c[aW]||!(ve(a)<c[av]+60*c[cp])||t[aF](e=>a6===e.side&&!e.out)?bt===e.by?{held:1}:{}:{held:1,scene:1,step:(r?"The scene with "+r:"A scene")+" is over: run Meet with scene for it. Then run Sail with watch_card true."}}const x=await n(game),_=ve(x[cu]),T=u?u[a9]+it(u,u.home?bk:br):c[av]+60*c[cp]
if(f&&(u?u[cK]&&!u[c5]&&c[ao]:_>=T))return m
const P=x[bH][aK](e=>e[b3])
if(M||!P?.[bh]?.[ac]||P.out||null==_||!Se(T)||_<Ue(c)||_>T||x[bf][aF](e=>[ca,bS,"Sail confirmation"][ad](e[ay]))||x[bH][aF](e=>a6===e.side&&!e.out)||await Ce(game,x))return{}
const N=await game.playerCharacter(),j=await w(game,c[aj])
if(!N||N[aa]!==P[bh][ac]||!j||c[aq]&&c[aq]!==j[aa])return{}
const D=await g(game,x,j[aa])
if(!qe(c,x,j,D))return{}
const E=F(x),W=e=>e?.[ac]?e[ac]===N[aa]:Ge(e?.[ay]||e?.slug||e)===l(N[ak])
if(!(j[aT]?.[ab]?j[aT][aF](e=>a8!==e.role&&W(e[aU])):E?.[a4][aK](e=>ar===e[aH])?.[aS]?.[aF](e=>W(e.ref))))return{}
if(u&&(u.player!==N[aa]||u[a9]!==_&&!f&&aR!==e.by))return{}
const A=!h&&(await game.messages()).at(-1),B=N[a_]?.[bs]?.[aF](e=>/^(sail|watch|act|pol):/[cD](e))
if(B||A&&("player"!==A.role||![N[ak],P[ay]][ad](A[aU])||![t,t-1][ad](A[bQ])||A[bQ]<=c[bQ]||/^\s*wait\b/i[cD](A[bV])))return{}
const R=/^\s*continue\.?\s*$/i[cD](A?.[bV]||""),z=(c[bm]??c[av])+60*(12+24*c[bD]),H=c[b0]
if(!h&&H&&(H.reply===t||A&&A[bQ]<=H.speech)){if(!R||H.reply!==t||A[bQ]!==H.speech||_!==H.at)return{}
const e=!c[a7]&&!c[bO]||c.pin&&c.day===(_-c[av])/60/24
return c[aw]&&e&&_<z&&_<T&&null==c[aW]?Je(c,_,_):Je(c,_,H.before,c[aW]===t)}const K=Math.min(T,z,1440*(Math[aV](_/1440)+1))
if(h&&(!D||x[ba]||c.resume))return{}
if(null!=c[aW]||_>=T)return bt!==e.by||u?{}:(b!==t+bv&&await ee(game,am,t+bv),tt(c,_,T,K,null,null))
if(c.shortTurn===t)return bt===e.by?{held:1}:aJ===e.by?{held:1,step:he}:{}
if(H&&_<H.at)return{}
const V=C(j.notes)
if(V[b7][ab])return{}
const G=s[bg]||[],Z=e=>(G[ab]&&(e[bp]="Incapacitated at sea: "+G[bc](bx)+". Each day without food or water costs Health and a death roll. "+e[bp]),e)
if(z<=_||_<z-1440)return{}
const q=[c[bQ],c[av],u?u.watch:Ye(c),u?u.id:T,j[aa],N[aa]][bc](bv),U=s[am]||"",X=U.indexOf(bv),Q=f?+U[ax](0,X):t
if(f&&U[ax](X+1)!==q)return{}
const te=await Xe(game,c,_,s,N,e.by,Q)
if(aR===e.by)return{eligible:!1!==te,manual:!!u,key:q,now:_}
if(!1===te)return p("Another choice is open. Answer it, or ask for a new sailing card.")
if(h){if(aJ===e.by&&s[cx]!==t&&/^\s*continue\.?\s*$/i[cD]((await game.messages()).at(-1)?.text||"")&&U[ax](X+1)===q&&N[a_]?.[bs]?.[ad](c0+U[ax](0,X)))return await ee(game,cx,t),{held:1,step:"The player pressed the sailing card. Run Do First and follow its step."}
if(N[a_]?.[bs]?.[ad](c0+Q))return p("Already pressed. Say Continue.")
const n=f?U:t+bv+q
if(n!==U&&await ee(game,am,n),u)return f||c$===e.by?{passage:{key:_e(u),update_key:te,turn:Q}}:ut(game,te)
const a=tt(c,_,T,K,n,te)
return a.passage[bQ]=Q,aJ===e.by&&(a[bp]="End the reply at the sailing card. Its button reads: "+a.passage.options[0]?.[aH]+bw),a}if(!R){const e=Je(c,_,_)
return A&&D&&!x[ba]&&!s[am]?.[al](t+bv)&&(e.progress=!0,e[bp]+=cW+r+" for its card."),Z(e)}const ne=c[a3]&&"on the island"!==c[a3].how?Math.max(_,c[av]+Math.ceil(30*c[cp])):1/0,ae=!c[bo]||lt(x,c[bo],ne)?ne:1/0,re=Math.min(K,ae)
re===ae&&(c[aW]=t)
const oe=Je(c,re,_,re===ae),ie=(j[aT]?.[ab]||0)+de(V),se=ie&&O(j)[cl]>=ie&&O(j)[bb]>=ie
return D&&!x[ba]&&c[aq]&&c[bZ]&&c[ai]&&Ge(c[bZ])!==Ge(c[ai])&&null==c[bm]&&!c[bn]&&Math[aV](re/1440)===Math[aV](c[av]/1440)&&re<T&&re<ae&&!V[cF][ab]&&se&&!s[aE]&&!Object[cb](s[aQ]||{})[aF](e=>e?.[bQ]>=c[bQ])&&(c[bn]=t,oe[bp]+=" Then run World Update with no input for its card."),D&&re>_&&re!==ae&&re<T&&(re<z||se)&&!G[ab]&&!V[cF][ab]&&c[bn]!==t&&(c.quiet=(c.quiet??t)+1,oe.quiet=await async function(game,e,t,n,a){if(e[bH][aF](e=>"down"===e.out&&a6!==e.side))return
const r=e=>[e?.[ac]||e?.[bh]?.[ac],e?.[ay]&&L(e[ay])][ah](Boolean),o=e=>new Set(e[cC](r)),i=o([...y(e,cv,aY),...y(e,b2)].map(e=>e.ref)),s=o((t[aT]||[])[ah](e=>a8===e.role).map(e=>e[aU]))
for(const n of await k(game,e,t))s.add(n.who)
const l=e[bH][ah](e=>!e[b3]&&!e.out&&!e.of&&a6!==e.side&&bP!==e[cX]?.how&&e[bh]&&"monster"!==e[bh][an]&&("ally"===e.side||r(e)[aF](e=>i.has(e)))&&!r(e)[aF](e=>s.has(e))).map(e=>e[ay])
if(!l[ab])return
const c=nt[ab],d=Math[aV](a/c),u=l[ab]>1,h=(a+d)%l[ab],f=(h+1+d%(l[ab]-1||1))%l[ab]
return" This happens on the watch: "+nt[a%(u?c:3)][aL](/\b[ABP]\b/g,e=>({A:l[h],B:u?l[f]:n,P:n}[e]))}(game,x,j,P[ay],c.quiet)),c[b0]={speech:A[bQ],reply:t,before:_,at:re},await((game,e,t)=>Y(game,"jobs",ag,t))(game,0,c),re>_&&await game.currentState.update({time:Ie(re)}),Z(oe)}const rt=[.785,.38],ot=(e,t)=>{const{x:n,y:a}=$e(e,t)
return[n,a]},it=(e,t)=>cY===t?e.limit-e.out:e.out+(bk===t?e[bF]:e.span-e[bF])
async function st(game,e){const t=await h(game),n=e.map(t)[ah](e=>az===e?.sea&&![e.key,...e[cf]][aF](e=>[aA,"shell-town"][ad](c(e)))&&!e.tags[aF](e=>aj===e||cr===e))
return(n[ab]?await game.files("Location").getMany(n.map(e=>e[ay])):[])[ah](e=>S(e)&&["Town","Kingdom","Village","Port","Island","City"][ad](e.type))}const lt=(e,t,n)=>{const a=e[bf][aK](e=>"Next canon event"===e[ay])?.[a4][aK](e=>"Dangers"===e[aH])?.items
return a?.[aF](e=>{const a=String(e[bV]||"")[aG](bv)
return a[ab]>=7&&a[ax](0,3)[bc](bv)===t&&("faction"===a[3]||Number(a[3])>=Math[aV](n/1440))})},ct="M94,7 119,18 154,20 158,29 144,43 166,51 177,49 177,40 167,32 174,43 166,32 165,16 175,4 188,0 96,0 94,7ZM226,4 222,11 234,3 222,11 222,13 230,6 237,12 235,15 238,18 247,16 251,21 241,35 225,45 211,46 213,57 230,73 230,62 237,55 244,60 255,57 253,48 258,43 269,40 274,33 302,49 304,62 296,71 296,87 288,95 280,99 279,104 263,119 263,129 277,124 284,128 282,134 272,143 274,159 261,175 251,177 244,186 230,190 216,198 219,219 215,224 204,218 198,227 189,231 178,246 153,256 320,256 320,0 221,0 226,4ZM23,57 14,58 0,71 0,79 3,82 0,91 0,183 9,176 19,176 25,181 31,181 42,173 50,176 59,162 56,153 56,118 75,104 75,98 67,86 70,76 61,73 56,62 34,46 23,57ZM86,126 81,140 87,138 94,145 94,151 106,156 109,154 122,156 127,148 136,145 139,137 125,123 119,112 111,107 106,107 86,126ZM139,256 119,236 116,245 107,255 94,256 139,256Z"
function dt(e,t){const n=([e,t])=>Math[cn](4e3*(e-.725))+","+Math[cn](3e3*(t-.342)),a=n([t.at.x,t.at.y]),r=[e[bJ],e[ai]][aF](e=>aA===l(e))?"Goa Kingdom":"Dawn Island",o=e[a7].map(n)[bc](bu),i="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 256'><defs><pattern id='g' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M40 0H0V40' fill='none' stroke='#6aa4a5' opacity='.45'/></pattern></defs><rect width='320' height='256' fill='#114453'/><rect width='320' height='256' fill='url(#g)'/><path fill='#b9bc82' stroke='#f4dd98' d='"+ct+"'/><path d='M"+o+"' stroke='#ffe194' stroke-width='3' stroke-dasharray='5 4' fill='none'/><path d='M"+n(ot(e[a7],t[bF]/t.span))+"L"+n(rt)+"' stroke='#a2efe7' stroke-width='2' stroke-dasharray='3 4' fill='none'/><g fill='#f4ca78' stroke='#123343' stroke-width='2'><circle cx='180' cy='24' r='5'/><circle cx='140' cy='231' r='5'/><circle cx='240' cy='114' r='4'/></g><g font-family='sans-serif' font-weight='bold' font-size='14' fill='#fff1cc' stroke='#123343' stroke-width='3' paint-order='stroke'><text x='192' y='24'>"+r+"</text><text x='153' y='236'>Shell Town</text><text x='248' y='118'>East</text><text x='20' y='28'>N ↑</text></g><g transform='translate("+a+")'><circle r='13' fill='#0b2936' stroke='#86fbed' stroke-width='2'/><path d='M-8 4H8L5 8H-5Z' fill='#ffac57'/><path d='M-1 -9V2H-7ZM1 -6L7 2H1Z' fill='#fff9dc'/></g></svg>"
return"data:image/svg+xml,"+encodeURIComponent(i)[aL](/['()]/g,e=>"%"+e[cj](0).toString(16))}async function ut(game,e){const t=await J(game,!1),n=t.jobs[ag],a=n[aB],o=game.currentTurn+bv,i=await w(game,n[aj]),s={ahead:n[ai],back:n[bJ],east:"East waypoint",drift:"Drift"},l=Te(a).map(e=>{const t=Math.min(240,it(a,e)),n=t%60?t+cZ:t/60+" h"
return{heading:e,label:s[e]+aZ+(a.lost?"one watch":n)}}),c={ship:n[aj],key:_e(a),options:l,image:a.lost?null:dt(n,a),note:(a[c5]?"Paused":a[cK]?b1:a.lost?"Adrift":a.out?"Off course · retrace to either port":az)+aZ+Ie(a[a9])+" · Food "+O(i)[cl]+" · Water "+O(i)[bb]}
let d=void 0!==e
if(l[ab]){if(a.lost||(c.note+=aZ+Qe(it(a,br))+" to "+n[ai]),!d){const{passage:t}=await at(game,{by:c$,ship:n[aj],turn:game.currentTurn})
e=t?.update_key,d=t}e&&(Object.assign(c,{update_key:e,turn:game.currentTurn}),l[ap](et))}return d||t[bY]?.[am]===o||await ee(game,am,o),{helm:c,tell_them:a[c5]?a[c5]+" After the scene, run"+r+" and resolved true.":a[cK]?n[ao]?a5+(n[cs]||n[ao])+bB+n[aj]+" still the ride. Use Arriving.":"Lost. Run"+r+" and destination naming another real East Blue island.":"Sail keeps time. End the reply at the sailing card. Wait for the player.",...a[cK]&&!a[c5]&&!a.home&&n[ao]?{pursuit:a.pursuit,danger:a.island}:{}}}export default defineScript({visibility:"gm",description:"Internal to Sail.",input:{by:{type:"string"},ship:{type:"string"},origin:{type:"string",optional:true},turn:{type:"integer",optional:true},pilot:{type:"string",optional:true},departed:{type:"string",optional:true},resolved:{type:"boolean",optional:true},restock:{type:"object",optional:true},at_sea:{type:"object",optional:true},destinations:{type:"array",optional:true,items:{type:"string"}},nearest:{type:"number",optional:true},around:{type:"string",optional:true},within:{type:"number",optional:true},on_ship:{type:"boolean",optional:true},guide:{type:"string",optional:true},confirmed_course:{type:"object",optional:true},needle:{type:"string",optional:true},say:{type:"string",optional:true},note:{type:"object",optional:true},practice:{type:"object",optional:true},place:{type:"string",optional:true},sea:{type:"boolean",optional:true}},async run(e,{game}){if([c_,bt,aJ,cw,aR,"wu"][ad](e.by))return at(game,e)
if("bearing"===e.by)return function(e,t){if(!e)return
const n=t.confirmed_course||{},a=String(n[aP]||"")[cS]()
if("Laugh Tale"===e){const e=(n.readings||[]).map(l)[ah](Boolean)
return void(a&&4===e[ab]&&4===new Set(e)[b$]&&"local_guide"===t[c7]||ne(I+"Plot all four distinct deciphered Road Poneglyph readings. Give their sources, the plotted course and guide local_guide."))}"Nakrowa"!==e||a&&!0===n.nakrowa_established||ne(I+"Establish Nakrowa in this game and give the crew’s confirmed bearing."),"Yari"===e&&(a&&[c1,"South-East Calm Belt","South Blue"][ad](n[c8])||ne(I+"Name the Yari approach actually being sailed and the source of its verified bearing."),c1===n[c8]||String(n.belt_passage||"")[cS]()||ne(I+"Give the vessel’s established means of crossing the South-East Calm Belt."))}(e[au],e),{}
if("course"===e.by)return Ee(game,e[bC],e[au],!1,null,!0)
if("sighting"===e.by)return async function(game,e){const t=await Q(game,He),n=t?.[e],a=n?.pending
if(!a||n[aq]!==e||a[bQ]!==game.currentTurn||!Fe(a.at))return{}
const r=await w(game,{referenceId:e,fileTypeSlug:aj})
return r?.[aa]!==e?{}:{plotted:!!(await Ke(game,{ship:r[ak],chart:n[aw],anchor:a.at,destination:a[au],port:n[bZ]},r,0,a[au],a.berth,null,a)).pin}}(game,e[aj])
"sail"!==e.by&&ne("Run Sail to plan a crossing.")
const i={pin:()=>async function(game,e){const t=await J(game,!1),a=t?.jobs?.[ag],r=await n(game),o=a&&await w(game,a[aj]),i=o?.[aa],s=ve(r[cu]),l=e[au]
if(!i||null==s||!Se(a[av]))return{warning:Be}
const c=s-a[av]
if(a[aj]!==e[aj]||a[aq]&&a[aq]!==i||!a[bI]||c!==e[bQ]||c<0)return{warning:Be}
const d=l&&r[au]?.[ay]!==l&&await g(game,r,i)&&(await o[cE]()).inside
if(l&&(r[ba]||r[au]?.[ay]!==l&&d?.[ak]!==l))return{warning:Be}
const u=d?.[aa]||aO===r[au]?.[bh]?.[an]&&r[au][bh][ac]
if(t[bY]?.[He]?.[i]){const e={...t[bY][He]}
delete e[i],await async function(game,e){delete e.due
for(const[t,n]of Object[aS](e))n?.[aq]===t&&Se(n.minute)&&!n.berth&&!n[aW]&&(null==e.due||n.minute<e.due)&&(e.due=n.minute)
await ee(game,He,Object.keys(e)[ab]?e:null)}(game,e)}const h=await Ke(game,a,o,c,l,u)
return l&&a[aB]&&(h.log=function(e,t){const n=e[aB]
if(!n?.autoLeg||!e[ao]||e[ao]===e[ai])return null
const a=C(t.notes)
if(a[b6].at(-1)!==n.autoLeg)return null
const r=Ie(e[av])+bu+e[bJ]+(n.home?" back to ":" adrift to ")+e[ao],o=e[aj]+bu+n.autoLeg,i=e[aj]+bu+r
a[b6][a[b6][ab]-1]=r
for(const e of a[b7])e.key===o&&(e.key=i)
return a[bE]=a[bE].map(e=>e[al](o+bG)?i+e[ax](o[ab]):e),N(a)}(a,o)),h}(game,e),dock:()=>async function(game,e){const t={voyage:null,tell_them:"No confirmed voyage is underway."},a=await Q(game,Oe)
if(!a||[a[aj],a[aq],a.land,a[bZ],a.target,a[aw]?.[ay],a[aw]?.ref,a.pin][aF](e=>aI!=typeof e||!e)||!Se(a[cu])||!Fe(a.at)||!Fe(a.spot)||await te(game,ag)||await Q(game,bR))return t
const r=await n(game),o=ve(r[cu])
if(r[ba]||null==o||o<a[cu]||await Q(game,ch)!==a.land)return t
const i=await w(game,{referenceId:a[aq],fileTypeSlug:aj})
if(!i||i[aa]!==a[aq]||i[ak]!==a[aj]||e&&![a[aj],i[cT],a[aq],S(i)][ad](e)||F(r)&&!Z(r,i))return t
const s=r[au]?.[bh],l=(await i[cE]()).inside
if(l&&l[aa]!==a[bZ]||!(aO===s?.[an]&&s[ac]===a[bZ]&&r[au][ay]===a.land||l?.[aa]===a[bZ]&&await g(game,r,a[aq])))return t
const c=await Ke(game,a,i,0,a.land,a[bZ],a)
return c.warning?{voyage:null,tell_them:Re[cS]()}:(await ee(game,Oe,null),c.pin?{voyage:null,tell_them:"The ship pin is now in port. The voyage is over."}:t)}(game,e[aj]),status:()=>async function(game,e){const a=await n(game),i=await te(game,ag),c=i&&await w(game,i[aj])
if(!c||i[aq]&&i[aq]!==c[aa])return{pause:"Find the original Ship before resuming the crossing."}
const d=await g(game,a,c[aa]),u=a[ba],h=!u&&d,f=await Ce(game,a)
if(f||a[bH][aF](e=>a6===e.side&&!e.out)||a[bf][aF](e=>bS===e[ay]))return{pause:(f||"Finish the encounter first.")+cN+r+bw}
const p=a[au],m=p?.[bh]?.[an],y=u&&[i.goal?.[ay],i[ai],i[ao]][aF](e=>e&&Ge(e)===Ge(u.to))
if((!u||y)&&!d&&(aj===m||aN===m))return{pause:s+" Resume the crossing only when the crew returns. For a new course, run"+o+bw}
const k=!a[ba]&&aO===m&&t[l(p[ay])]
if(k&&!i[aw]){const e=i[bZ]||i[bJ]!==i[aj]&&i[bJ]||"?",t=i[aB]?.lost||i.goal&&i.goal[ay]!==i[ai]
i[aw]=(await Ee(game,e,t?aD:i[ai],!0))[aw]}const b=!a[ba]&&Ve(i,a)
if(k&&!b)return{pause:"Check the actual sea chart and ship before continuing."}
const S=ke(c,d),v=b?ke(c,!1,!1)+bu:"",I=ve(a[cu]),M=!Se(i[av]),x="Set the exact scene time"+E+"Ask if unknown. Run"+r+bw,$=!M&&!i[bI]&&i[cL]
if(u&&(!u.to||y||M)&&!qe(i,a,c,d,$)){if($&&u[bJ]&&!Ze(i,u[bJ]))return{pause:be(i[aj],{kind:av,origin:u[bJ],from:i[bJ]||i[bZ]||""})}
const e=/^with (?:the )?(.+)$/i[cg](u.via)
return $&&!u.ride&&e&&("-"+l(i[aj])).endsWith("-"+l(e[1]))?{pause:S}:{pause:W+"Check the ship, departure port and route before resuming."}}if(null==I)return{pause:v+x}
if(M){if(!h&&!b&&!u)return{pause:S}
const t=ve(e)
if(null==t||t<(i[bm]??0)||t>I||t>i[b0]?.before||t>i[aB]?.[a9]||I<Ue({...i,start:t}))return{pause:v+"Ask when this leg began if unknown. Run"+r+" and departed set to that time"+E+"Respect the elapsed watches and stores already counted."}
i[av]=t}if(Ue(i)>I)return{pause:v+"The clock predates the saved voyage progress. "+x}
if(b&&i[aB])return{pause:S}
if(i[aB]){const e=await J(game,!1),t=await game.playerCharacter()
if(e.jobs?.[cc]||t&&!1===await Xe(game,i,I,e[bY]||{},t,aR))return{pause:"Finish the pending choice first. Run Do First."}}return{aboard:h,sea:!!b,board:S,start:i[av]}}(game,e.departed),step:()=>async function(game,e,t){const a=await te(game,ag),o=a?.[aB]
o||ne("No crossing by hand is underway.")
const i=await n(game),s=ve(i[cu]),c=await w(game,a[aj]),d=await g(game,i,c?.[aa]),u=ke(c,!1),h=e=>({pause:e}),f=await Ce(game,i)
if(f)return h(f+cN+r+bw)
if(i[ba])return h("End the conflicting journey. "+u)
if(!d)return o[cK]&&!o[c5]&&a[ao]&&l(i[au]?.[ay])===l(a[ao])?{docked:!0}:h(u)
if(null==s||a[bI]&&s<o[a9])return h("Restore the clock to "+Ie(o[a9])+" or later. Run"+r+bw)
if(o[cK]&&o.lost&&!a[ao]&&t){const[e]=await st(game,[t])
e&&(a[ao]=e[ak],a[cs]=S(e))}const p=await game.playerCharacter(),m=p?.[a_]?.[bs]?.[aK](e=>e[al]("watch:")),y=m?.[ax](m.lastIndexOf(bv)+1),k=m&&p[aa]===o.player&&m==="watch:"+_e(o)+bv+y&&Te(o)[ad](y)&&a[bI]&&s===o[a9]
return o[cK]||(o[a9]=s),o[c5]&&e&&o[aW]<game.currentTurn&&(o[c5]=null),k&&(function(e,t,n){const a=!e[a3]||br!==t&&"drift"!==t?1/0:e.out+Math.ceil(e.span/2)-e[bF],r=a<=Math.min(240,it(e,t))
e[a3]&&r&&!lt(n,e[bo],e[a9]+a)&&(e[a3]=null)
const o=Math.min(240,it(e,t),e[a3]?a:240)
if(cY===t)e.out+=o
else{const n=Math.min(o,e.out)
e.out-=n,e[bF]+=(bk===t?-1:1)*(o-n),e.home=bk===t}e.watch++,e[a9]+=o,e[cK]=!e.out&&(e.home?0===e[bF]:e[bF]===e.span)}(o,y,i),o[a3]&&o[bF]>=o.span/2&&(o[c5]="Play the encounter at sea. "+o[a3],o[a3]=null,o[aW]=game.currentTurn)),o[cK]&&o.island&&!lt(i,o[bo],Math.max(s,o[a9]))&&(o.island=null),((e,t)=>{if(t.lost)return void(e[a7]&&(t.at=$e(e[a7],t[bF]/t.span)))
const[n,a]=ot(e[a7],t[bF]/t.span)
t.limit=Math.max(1,Math[cn](t.span*Me([n,a],rt)/xe(e[a7])[cA]((e,t)=>e+t))),t.at=$e([[n,a],rt],t.out/t.limit)})(a,o),!o.lost&&o[cK]&&o.home&&(a[ao]=a[bJ],a[cs]=await v(game,a[bJ])),a[cp]=(o[a9]-a[av]+it(o,o.home?bk:br))/60,{voyage:a,order:m||null,time:k?Ie(o[a9]):null}}(game,e.resolved,e[au]),report:()=>ut(game),lost:async()=>({ports:(await st(game,e[bT]||[])).map(e=>e[ak])})}[e.pilot]
if(i)return i()
if(e.at_sea)return async function({ship:e,extra_mouths:t,day:a,ms:r,elapsedDays:i,cook:s,stopOnShortage:l,crew:c},game){const d=Date.now(),u=Math.min(2e3,r||2e3),h=await n(game),f=a||i?[]:String(await Q(game,cd)||"")[aG](bv),p=e&&a?null:await Q(game,$)
e||(e=p||f[0]||c),e||ne(await fe(""))
const g=await w(game,e)
g||ne(await fe(e))
const y=C(g.notes)
let k=i?F(h):Z(h,g)
i&&k&&!K(k,g)&&(await m(game,h,g),k=F(await n(game)))
const b=await async function(e,t,n,game){const a=(e[aT]||[]).map(e=>e&&ae(e[aU]))[ah](Boolean),r={}
let o=""
if(n.other[ad](a0))return{names:a,changes:r,note:o}
if(!a[ab]){const e=function(e){const t=e&&e[a4][aK](e=>aX===e.kind&&ar===e[aH]),n=t&&t[aS]||[],a=new Set,r=[]
for(const e of n){const t=e.ref&&e.ref[ay]
if(!t||a.has(t[af]()))continue
a.add(t[af]())
const n=(e[a4]||[])[aK](e=>bV===e.kind&&bX===e[aH])
r[ap]({name:t,role:j(n&&n[bV])})}return r}(t)
if(!e[ab])return{names:a,changes:r,note:o}
const n=await game.files("Character").getMany(e.map(e=>e[ay])),i=[]
r[aT]=[],e[cH]((e,t)=>{a[ap](e[ay]),n[t]?r[aT][ap]({character:n[t],role:e.role||"Deckhand"}):i[ap](e[ay])}),i[ab]&&(o=" Count "+i[bc](bx)+" in extra_mouths on later days while aboard (no Character file).")}return n.other[ap](a0),r.notes=N(n),{names:a,changes:r,note:o}}(g,k,y,game),S=e=>/^Day \d+$/[cD](String(e||""))?Number(String(e)[ax](4)):null,v=T(a||h[cu]&&(h[cu][aH]||h[cu])||""),M=S(v),x=f[0]&&f[0][af]()===g[ak][af]()&&/^\d+$/[cD](f[2]||"")?Number(f[2]):null,P=[]
if(i)P[ap](...i[ah](e=>!y[bi][ad](e)))
else if(a)null==M&&ne(I+'Run Sail again with day: "Day <N>".'),y[bi][ad](v)?y[b7][ab]||ne(v+" has already been counted for "+g[ak]+": its Food and Water are taken. Nothing was changed."):P[ap](v)
else if(null!=M&&null!=x){const e=Math.max(x,...y[bi].map(S)[ah](e=>null!=e&&e<=M))
for(let t=e+1;t<=M&&P[ab]<7;t++)P[ap](cU+t)}const D=a?null:P[ab]?S(P[P[ab]-1]):M,E=null!=x&&null!=D&&D>x
if(E&&await ee(game,cd,((e,t,n)=>e+bv+(t||"")+bv+(n??""))(f[0],f[1],D)),!P[ab]&&!y[b7][ab]&&E)return{run_again:null,next_call:null,ship:g[ak],days:null,crew:null,tell_them:g[ak]+"'s days at sea are played up to Day "+D+". Nothing else was changed."}
if(!P[ab]&&!y[b7][ab]){if(p&&await _(game,null),i)return{}
ne(I+g[ak]+" has no day at sea due and no sheet to write. To sail, run"+o+bw)}const W=new Set,A=[]
for(const e of b.names){const t=L(e)
t&&!W.has(t)&&(W.add(t),A[ap](e))}const R=t??de(y),z=A[ab]+R
P[ab]&&!z&&ne("Nobody is aboard "+g[ak]+". Run Sail with destination and aboard: [<everyone aboard>].")
const H=O(g),V=H[cl],G=H[bb],q=[],U=[]
for(const e of P){H[cl]+=Math.min(s||0,z)
for(const t of ce(y,A,R,H,e,g[ak]))q[ap](e+bu+t)
if(U[ap](e),l&&q[ab])break}P.splice(U[ab])
const J=P[ab],X={...b.changes}
J?await B(game,g,{food:H[cl]-V,water:H[bb]-G},k,{...X,notes:N(y)}):Object.keys(X)[ab]&&await g[bL](X)
const Y=[],te={rolls:[],up:[],down:[],dead:[]},re=y[b7][ab]?await async function(game,e,t,n,a,r,o){const i=t[b7][ax]()
let s=0
for(let l=0;l<i[ab]&&l<8&&Date.now()-n+s<a;l++){const n=Date.now(),a=i[l],c=e=>!(e.key===a.key&&String(e[ay])[af]()===String(a[ay])[af]()),d=n=>(t[b7]=t[b7][ah](n),e[bL]({notes:N(t)})),u=await game.files("Character").get(a[ay])
if(!u){r[ap](a[ay]+": no Character file, skipped"),await d(c)
continue}const h=u[ak]
if(a.key){const n=String(a.key)[al](e[ak]+bu)?String(a.key)[ax](e[ak][ab]+1):null
if(null==n||!t[bi][ad](n)&&!t[b6][ad](n)){r[ap](h+": "+a.key+" is not a day or leg on the "+e[ak]+"'s notes, skipped"),await d(e=>e!==a)
continue}}const f=a.key?a.key+bG+h:null
if(f&&t[bE][ad](f)){r[ap](h+": already written for "+a.key+", skipped"),t[b7][aF](e=>!c(e))&&await d(c)
continue}const p=await ie(u,a,o.rolls)
p&&r[ap](p),o.up[ap](h),o.down=o.down[ah](e=>e!==h),a.down&&o.down[ap](h),a[bz]&&o[bz][ap](L(h)),f&&t[bE][ap](f),t[b7]=t[b7][ah](c),await e[bL]({notes:N(t),...a[bz]&&{aboard:(e[aT]||[])[ah](e=>L(ae(e[aU]))!==L(h))}}),s=Math.max(s,Date.now()-n)}return t[b7][ab]}(game,g,y,d,u,Y,te):0,oe=te.up[ab]?await le(game,e=>e[ah](e=>!te.up[ad](e))[b8](te.down)):[];(re||p||Y[ab])&&await _(game,re?g[ak]:null)
const se=[]
J&&H[cl]<2*z&&se[ap]("Food "+H[cl]+bU),J&&H[bb]<2*z&&se[ap]("Water "+H[bb]+bU)
const ue=[]
J&&ue[ap](g[ak]+bx+P[bc](bx)+" at sea: "+z+" aboard"+(q[ab]?"":" ate and drank")+"; Food "+H[cl]+c2+H[bb]+" left."+(q[ab]?" Went without: "+q[bc](bx)+bw:"")+(se[ab]?" Low: "+se[bc](bx)+bw:"")),Y[ab]&&ue[ap]("Sheets: "+Y[bc]("; ")+bw),ue[ap](...te.rolls)
const pe=A[ah](e=>!te[bz][ad](L(e)))[ab],me=te[bz][ab]>0&&!pe&&!R,ge=!re&&!me&&oe[ab]>0&&oe[ab]>=pe
ge&&ue[ap]("Everyone aboard has collapsed: the ship drifts.")
const we=me?"Nobody aboard is left alive: the voyage ends. Play the scene.":q[ab]?ge?"Play what finds the ship. If it brings food or water, run Sail with restock.":he:null
return re&&ue[ap](re+" sheet"+(re>1?"s":"")+" still to write."),{run_again:re?"Run Sail again with no input ("+re+" sheet"+(re>1?"s":"")+" left). If this turn has no script runs left, run it next turn.":null,next_call:null,ship:g[ak],days:J?P:null,day:J?P[J-1]:null,aboard:J?z:null,food:J?V+" -> "+H[cl]:null,water:J?G+" -> "+H[bb]:null,went_without:q[ab]?q:null,low_stock:se[ab]?se:null,crew:Y[ab]?Y:null,step:we,...me&&{lost:me},tell_them:ue[bc](bu)+b.note}}({...e.at_sea,ship:e[aj]},game)
if(e.restock)return async function(game,e,{food:t=0,water:a=0,source:r,fed:o,again:i}){const s=await n(game),l=await w(game,o?(await te(game,ag))?.[aj]||"":e)
if(o?!l||!await g(game,s,l[aa]):!l&&ne(await fe(e)))return{}
const c=game.currentTurn,d=String(r)[af](),u=/day \d+/i[cg](s[cu])?.[0]||c,h=!o&&await Q(game,cO)||{},f=h[c]||[],p=h[u]||[]
if(i&&f[b8](p)[ad](d))return{tell_them:"Stores aboard. Play on."}
f[ad](d)&&ne(I+"This reply already restocked from "+r+cy)
const{took:m,...y}=await B(game,l,{food:t,water:a},Z(s,l)),k=(l[aT]||[])[ab]+de(C(l.notes))
return y[cl]>=k&&y[bb]>=k&&await le(game,()=>[]),o||await ee(game,cO,{[u]:[...p,d],[c]:[...f,d]}),{food:y[cl],water:y[bb],took:m,tell_them:l[ak]+" ("+r+"): Food "+y[cl]+c2+y[bb]+cy}}(game,e[aj],e.restock)
const d=e=>({aboard:[],distances:{},roster:"",nearest:[],...e})
if(e.say)return d({note:"noShip"===e.say?await fe(e[aj]):pe[e.say]||""})
if(e[cP]&&e[c7]){const t=we[e[cP]]?.[e[c7]]
return t||ne(I+("log_pose"===e[c7]?"":"Sailing for "+e[au]+" takes independent directions; guide "+e[c7]+" gives none. ")+ye[e[cP]]),{directions:e[au]+" by "+t+" (guide "+e[c7]+")"}}if(e[cP])return d({note:ye[e[cP]]||""})
if(e.note){const t="over"===e.note.kind&&await Q(game,aE)?" Then run Do First again.":""
return d({note:be(e[aj],e.note)+t})}if(e[au]&&!e[bT]&&!e[cQ]){if(e[bC])return{...await Ee(game,e[bC],e[au],!1,e[aj]),place_id:await v(game,e[au])}
const t=e.sea&&(await h(game))(e[au])?.sea,n=t?await a(game,t):null
return d({place_id:await v(game,e[au]),...n?{sea:{name:n[ak],id:await v(game,n[ak])}}:{}})}const b=e[aj]||!e.on_ship?await w(game,e[aj]):null
if(b||!e[aj]&&e.on_ship||ne("Find the vessel and reopen Set sail."),e.practice)return d({training:await ue(game,e.practice,b)})
const M=await n(game)
if(e.on_ship)return await m(game,M,b),d()
const{stop:x}=await scripts.shop({crew_ship:!0,ship:b[ak]})
x&&ne(x)
const P=await g(game,M,b[aa]),D=e[cQ]?[]:await k(game,M,b),A=D.map(e=>e.who),R=(e,t)=>A[ad](e)||A[ad](L(t)),z=function(e,t,n,a){const r=F(e),o=K(r,t)?(r[a4][aK](e=>ar===e[aH])?.[aS]||[])[ah](e=>!a(e.ref?.[ac],e.ref?.[ay])):[],i=new Set(o.map(e=>l(e.ref?.[ay]))),s=e[bH][ah](e=>aU===e[bh]?.[an]&&!e.out&&a6!==e.side&&bP!==e[cX]?.how&&!a(e[bh][ac],e[ay])),c=new Set(y(e,cv,aY)[b8](y(e,b2))[cC](e=>[l(e.ref?.[ay]),e.ref?.[ac]])),d=e=>e[b3]||c.has(l(e[ay]))||c.has(e[bh][ac]),u=s[ah](e=>d(e)&&(n||i.has(l(e[ay]))))
return(u[ab]||o[ab]?u:s[ah](d)).map(e=>({file:e[bh],name:e[ay]}))}(M,b,P,R),H=(b[aT]||[])[cC](({character:e,role:t})=>{const n=aI==typeof e?e[aG]("#")[0]:e?.[ac]||e?.slug
return n&&!R(n,ae(e))?[(a8===t?"!":"")+n]:[]}),V=[...new Set(H[b8](z.map(e=>e[bh][ac]||e[ay]),A.map(e=>"~"+e)))].sort()[bc](bv),G=await async function(game,e,t){if(!t[ab])return{}
const n=await f(game,e),a={}
if(!n)return a
for(const e of t){const t=n[aK](e)
if(!t||t.sea!==n[bC].sea)continue
const r=u(n[aw],t,n[aK])
if(!r)continue
const o=p(n,r.spot)
if(Number[c6](o)&&o>0){const i=[n[bJ].reference,r.reference][ah](Boolean)[bc](" to ")
a[e]={km:Math.max(1,Math[cn](o)),name:t[ay],...i?{reference:i}:{}}}}return a}(game,M,e[bT]||[]),q=e[cQ]?await async function(game,e,t,n,a){let r=await f(game,e)
if(!r||/grand line/i[cD](r[bC].sea))return[]
const o=e=>c((e=>{const t=[]
for(let n=e;n&&!t[ad](n.key);n=r[aK](n[cf][0]))t[ap](n.key)
return t})(e).pop()),i=o(r[bC]),s=new Map,l=new Set([i])
if(n){const e=r[aK](n),t=e&&u(r[aw],e,r[aK])
if(!t)return[]
r={...r,from:t},l.add(o(e))}for(const e of[...r[aw][cR],...r[aw].areas]){const t=e.at||e.center,n=e[bh]&&r[aK](e[bh][ay])
if(!t||!n||n.sea!==r[bC].sea||n.tags[aF](e=>aj===e||cr===e))continue
const a=o(n),i=p(r,t)
l.has(a)||!Number[c6](i)||i<1||s.has(a)&&s.get(a).km<=i||s.set(a,{destination:n[ay],km:Math[cn](i),island:a})}const d=[...s[cb]()].sort((e,t)=>e.km-t.km),h=n?d[ah](e=>e.km<=a):d
return(h[ab]?h:d[ax](0,1))[ax](0,t)}(game,M,e[cQ],e.around,e.within||0):[]
return{aboard:z,ashore:A,shore:D.map(e=>e[ay]),distances:G,roster:V,nearest:q,on_deck:P,deck_id:S(b),boarding:ke(b,P),place_id:e[au]?await v(game,e[au]):null}}})

