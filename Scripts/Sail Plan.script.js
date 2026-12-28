// $craft {"referenceId":"01a25133-9e86-74b7-be6b-445ee2f27431","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="referenceId",ad="includes",af="toLowerCase",ag="Sail voyage",ah="filter",ai="destination",aj="ship",ak="$name",al="startsWith",am="Sailing card",an="landfall",ao="push",ap="vesselId",aq="fileTypeSlug",ar="Crew & Stations",au="place",av="chart",aw="start",ax="name",ay="slice",az="East Blue",aA="goa-kingdom",aB="manual",aC="Log Pose",aD="Out to sea",aE="split",aF="string",aG="find",aH="label",aI="some",aJ="operationAvailability",aK="ship-compartment",aL="location",aM="source",aN="World departures",aO="eligible",aP="entries",aQ="replace",aR="records",aS="LIMIT_EXCEEDED",aT=" · ",aU="[aboard manifest reconciled]",aV="floor",aW="aboard",aX="Ship pins",aY="links",aZ="danger",a$="fields",a_="Set place to ",a0="Season finale",a1="stopped",a2="points",a3="clock",a4="travel",a5="reopen",a6="character",a7="water",a8="dawn-island",a9="trackers",ba="join",bb="Down at sea",bc="counted",bd="trainee",bf="back",bg="updateMap",bh="rationStart",bi="dangerKey",bj="tell_them",bk="Course & Destination",bl="ahead",bm="scene_state",bn="file",bo=" ",bp="|",bq="dead",br="mentor",bs=" with ",bt=".",bu="origin",bv="rationDays",bw="written",bx="along",bz=", ",bA="Prisoner",bB="card",bC=" | ",bD="started",bE="from",bF="count",bG="update",bH=". Set place to ",bI="The crew is at ",bJ="anchor",bK="turn",bL="Voyage underway",bM="Challenge Meter",bN="destinations",bO=" (under 2 days)",bP="text",bQ="Not set",bR="Role & Station",bS="marks",bT="port",bU="card_marks",bV="Player faction",bW="size",bX="no water day ",bY="advance",bZ="updateAsked",b$="Land in sight",b_="number",b0="Voyage & ETA",b1="sailed",b2="todo",b3="concat",b4="no food day ",b5="Valor combat",b6="values",b7="World update",b8="Landfall due",b9="parents",ca="exec",cb="Known place",cc="width",cd="charCodeAt",cf="Current Sea",cg="food",ch="Cannon Ammo",ci="round",cj="every",ck="World offer",cl="compartment",cm="landfallId",cn="time",co="press",cp="enemy",cq=". Play on.",cr="height",cs="people",cu="reduce",cv="Condition",cw="relations",cx="stringify",cy="forEach",cz=":",cA="transaction_key",cB="done",cC="hours",cD="unseen",cE="departure",cF="Sea offer",cG="Scene end",cH=" Then run",cI="Restocked",cJ="needle",cK="nearest",cL="pins",cM="trim",cN="$slug",cO="Day ",cP="starving",cQ="test",cR=" Run",cS="east",cT=" min",cU="helm",cV="continue",cW="Paradise",cX=", Water ",cY="isPlayer",cZ="Unknown",c$="short",c_="no food",c0="stop",c1="isFinite",c2="guide",c3="yari_approach"
const e={km:1,m:.001,ft:3048e-7,mi:1.609344},t={"east-blue":"East Blue","north-blue":"North Blue","south-blue":"South Blue","west-blue":"West Blue",paradise:"Grand Line Paradise","grand-line-paradise":"Grand Line Paradise","new-world":"Grand Line New World","grand-line-new-world":"Grand Line New World"},n=game=>game.currentState.get(),a=(game,e)=>game.files("Location").get(e),r=" Sail with progress true",i=" Sail with plan true",o=Number.isInteger,s="Boarding at sea keeps the crew at the encounter. Ignore the boarded ship's home dock.",l=e=>String(e||"")[af]().normalize("NFD")[aQ](/[\u0300-\u036f'’"]/g,"")[aQ](/[^a-z0-9]+/g,"-")[aQ](/^-+|-+$/g,"")
const c=e=>a8===e?aA:e,d=e=>[e.key,...e[b9][ay]().reverse()]
function u(e,t,n){const a=d(t)
aA===c(t.key)&&a[ao](a8===t.key?aA:a8)
for(const r of a){const a=n(r)?.[ax]||r,i=l(a),o=e=>e[bn]&&(l(e[bn][ax])===i||l(e[bn][ax])===r),s=e[cL][aG](o),c=s?.at||e.areas[aG](o)?.center
if(c)return{spot:c,reference:r===t.key?"":a}}return null}const h=async game=>function(e){const n=new Map,a=new Map
for(const r of e)for(const e of String(r?.content||"")[aE]("\n")){if(!e[al]("- place | "))continue
const[,r,i,o,,,s]=e[aE](bC),c=/^(.*?) \[([^\]]+)\]$/[ca](r||""),d=o?.[aE](bo)[aG](e=>Object.hasOwn(t,e))||o?.[aE](bo)[ad]("blues")&&l(s?.[aE](";")[0])
if(!c||!Object.hasOwn(t,d))continue
const u={name:c[1],key:c[2],parents:(i||"")[aE](";")[ah](Boolean),sea:t[d],tags:(o||"")[aE](bo)}
n.set(u.key,u)
for(const e of[u[ax],...(s||"")[aE](";")][ah](Boolean).map(l))a.has(e)?a.get(e)!==u&&a.set(e,null):a.set(e,u)}return e=>{return t=l(e),n.get(t)||a.get(t)||(e=>{if(e[ab]<6)return null
const t=new Set([...n,...a][ah](([t,n])=>n&&((e,t)=>{if(Math.abs(e[ab]-t[ab])>1)return!1
let n=0,a=0,r=0
for(;n<e[ab]&&a<t[ab];)if(e[n]!==t[a]){if(++r>1)return!1
e[ab]>t[ab]?n++:(t[ab]>e[ab]||n++,a++)}else n++,a++
return r+(e[ab]-n)+(t[ab]-a)<=1})(e,t)).map(([,e])=>e))
return 1===t[bW]?[...t][0]:null})(t)
var t}}(await game.files("Lore").getMany(["Index - Places 1","Index - Places 2"]))
async function f(game,n){const r=await h(game)
let i=null
const o=()=>Y(game,cb)
z(n)&&(i=r(await o())),i||(i=r(n[au]?.[ax]))
const s=t[l(n[au]?.[ax])]
if(i||(i=r(await o())),!i&&!s)return null
const c=await a(game,s||i.sea),d=c&&await c.map(),f=e[d?.[bW]?.unit]
if(!(d?.ownMap&&f&&d[bW][cc]>0&&d[bW][cr]>0))return null
const p=!n.map?.isParentMap&&l(n.map?.[ax])===l(n[au]?.[ax])&&n.map?.grid,m=s&&p?.columns&&p?.rows&&/^([A-Z]+)(\d+)/[ca](n[cs]?.[aG](e=>e[cY])?.square||""),y=p?.square?.value*e[p?.square?.unit]/f,k=(e,t,n)=>y>0?(e-.5)*y/n:(e-.5)/t,b=await ee(game,ag),S=Se(n[cn]),v=b?.[bD]&&b[av]?.ref===c[aa]&&b[a2]?.[ab]>1&&null!=S&&be(b[aw])&&S>=b[aw]&&await g(game,n,(await w(game,b[aj]))?.[aa])?{spot:Ee(b,(S-b[aw])/60),reference:"Current position"}:m?{spot:{x:k([...m[1]][cu]((e,t)=>26*e+t[cd](0)-64,0),p.columns,d[bW][cc]),y:k(Number(m[2]),p.rows,d[bW][cr])},reference:""}:!i||s&&i.sea!==s?null:u(d,i,r)
return i=i?s&&i.sea!==s?{...i,sea:s}:i:{name:n[au][ax],key:l(s),parents:[],sea:s,tags:[]},v?{origin:i,chart:d,scale:f,from:v,find:r}:null}const p=(e,t)=>e.scale*Math.hypot((t.x-e[bE].spot.x)*e[av][bW][cc],(t.y-e[bE].spot.y)*e[av][bW][cr])
async function m(game,e,t){const n=F(e),a=(await ee(game,ag))?.[aj]
if(a&&l(a)!==l(t?.[ak])&&te("The crew sails "+a+" until this voyage ends. Nothing was changed."),!t&&!n)return
const r=(e,t)=>({kind:bP,label:e,text:t}),i=(e,t,n)=>({kind:bF,label:e,value:t,min:0,start:0,display:b_,...n?{tone:n}:{}}),o=(e,t,n)=>({kind:aR,label:e,entries:[],each:[r(t,n)]}),s=O(t),c=[t&&H(n,t),...A(n)].map(e=>e?.[a$]?.[aG](e=>aC===e[aH])?.[bP])[aG](e=>e&&bQ!==e)||await Y(game,aC)
await Q(game,aC,t?null:c)
const d={kind:aR,label:"Vessel",entries:[],each:[r(cv,cZ),r(aC,bQ)],...n?.[a$][aG](B)},u=[t?K([d],t)[0]:{...d,entries:[]},o(cf,"Sea & Weather","Calm seas, clear skies"),r(bk,"In port"),r(b0,"Moored"),i("Food",s[cg],"good"),i("Water",s[a7],"good"),i(ch,s.ammo),o(ar,bR,"Deckhand — Main Deck")]
t&&(u[0][aP][0][a$]=[...u[0][aP][0][a$][ah](e=>aC!==e[aH]),r(aC,c||bQ)])
const h=(n?.[a$]||[])[ah](e=>!B(e))[ay](0,7),f=e=>h[aG](t=>t[aH]===e),p=[ar,bk,b0,"Food","Water",cf,ch][ah](e=>!f(e))[ay](0,7-h[ab]),m=u[ah](e=>B(e)||f(e[aH])||p[ad](e[aH])).map(e=>{const t=f(e[aH])
return t?bF===t.kind&&bF===e.kind?{...t,value:e.value}:t:e}),{name:g,...w}=n||{lasts:"game"}
await game.currentState.update({trackers:{"On Ship":{...w,fields:[...m,...h[ah](e=>!u[aI](t=>t[aH]===e[aH]))]}}})}const g=async(game,e,t)=>!!t&&(await G(game,e))?.[ac]===t,w=(game,e)=>game.files("Ship").get(e),y=(e,t,n)=>(e[a9][aG](e=>e[ax]===t)?.[a$]||[]).flatMap(e=>aR===e.kind&&e[aH]!==n&&e[aP]||[])
async function k(game,e,t){if(!e||!t)return!1
const n="object"==typeof t?t:null,a=n?.[aq],r=n?.[ac],i=String((n?n[ax]:t)||"")[cM]()[af](),o=[e[ak],e[cN]][aI](e=>e&&String(e)[af]()===i)
if(aj===a)return r?r===e[aa]:o
if(!a&&o)return!0
try{if(!a||aK===a){const t=await game.files("Ship Compartment").get(n||i)
if(t)return t[aj]?.[ac]===e[aa]}if(a&&aL!==a)return!1
const t=await game.files("Location").get(n||i)
if("Ship"===t?.type)return(t.tags||[])[ad](e[ak])
if("Sea"===t?.type)return(await e[cw]()).inside?.[aa]===t[aa]}catch(e){if(e&&aS===e.code)throw e}return!1}const b=e=>e&&e[cN]&&e[aa]?e[cN]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t[cd](e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const r=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)r[e]=0|Math[aV](4294967296*Math.abs(Math.sin(e+1)))
let o=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=o,n=s,d=l,u=c
for(let o=0;o<64;o++){const s=o>>4,l=0===s?o:1===s?(5*o+1)%16:2===s?(3*o+5)%16:7*o%16,c=u,h=i[4*s+o%4],f=t+(0===s?n&d|~n&u:1===s?n&u|d&~u:2===s?n^d^u:d^(n|~u))+r[o]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}o=o+t|0,s=s+n|0,l=l+d|0,c=c+u|0}return[o,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[ba](""))[ba]("")}(e[aa])[ay](0,8):null,S=async(game,e)=>{try{const t=e&&await a(game,e)
return t?b(t):null}catch(e){if(e&&aS===e.code)throw e
return null}},v="Nothing was changed. ",I=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],M=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,x="Sheets due",$=(game,e)=>Q(game,x,e||null)
function _(e){const t=/day\s*(\d+)/i[ca](String(e||""))
return t?cO+Number(t[1]):String(e||"")[cM]()}function C(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const n of String(e||"")[aE]("\n")){const e=n[cM]()
let a=/^\[sailed: (.*)\]$/[ca](e)
a?t[b1][ao](a[1]):(a=/^\[supplies counted: (.*)\]$/[ca](e),a?t[bc][ao](_(a[1])):(a=/^\[short of rations: (.*)\]$/[ca](e),a?t[c$]=a[1][aE](",").map(e=>e[cM]())[ah](Boolean):(a=/^\[sheet written: (.*)\]$/[ca](e),a?t[bw][ao](a[1]):(a=M[ca](e),a?t[b2][ao]({key:a[1],name:a[2],days:Number(a[3]),no_food:Number(a[4]),no_water:Number(a[5]),heal:"1"===a[6],lift:"1"===a[7]}):t.other[ao](n)))))}return t}const T=e=>"[sheet to write: "+e.key+bC+e[ax]+bC+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][ba](",")+"]"
function N(e){const t=e.other[ay](),n=e[b1][ay](-5),a=e[bc][ay](-10)
for(;t[ab]&&!t[t[ab]-1][cM]();)t.pop()
for(const e of n)t[ao]("[sailed: "+e+"]")
for(const e of a)t[ao]("[supplies counted: "+e+"]")
e[c$][ab]&&t[ao]("[short of rations: "+e[c$][ba](bz)+"]")
for(const n of e[b2])t[ao](T(n))
const r=a[b3](n)
for(const n of e[bw][ah](e=>{const t=e[aE](bC)[0]
return r[aI](e=>t.endsWith(bo+e))}))t[ao]("[sheet written: "+n+"]")
return t[ba]("\n")}function j(e){const t=String(e||"")[aE](/\s[—–-]\s/)[0][cM]()[af]()
return t&&(I[aG](e=>e[af]()===t)||I[aG](e=>e[af]()[aE](" / ")[ad](t)))||null}function L(e){return String(e||"")[af]()[aQ](/['’"]/g,"")[aQ](/[^\p{L}\p{N}]+/gu,"-")[aQ](/^-+|-+$/g,"")}const P=/^\[nameless aboard: (\d+)\]$/,D=" in Day N, HH:MM format. ",E="The course does not match the saved voyage. ",W={food:"Food",water:"Water",ammo:"Cannon Ammo"},O=e=>{const t=e?.supplies||{},n={}
for(const e in W)n[e]=Math.max(0,Math[aV](t[e]||0))
return n}
async function R(game,e,t,n,a){const r=O(e),i={},o={}
for(const e in r)i[e]=Math.max(0,r[e]+Math[aV](t[e]||0)),o[e]=r[e]-i[e]
return await e[bG]({...a,supplies:{...e.supplies,...i}}),n&&await V(game,n,((e,t)=>e.map(e=>{const n=bF===e.kind&&Object.keys(W)[aG](n=>W[n]===e[aH]&&null!=t[n])
return n?{...e,value:t[n]}:e}))(n[a$],i),e),{...i,took:o}}const B=e=>aR===e.kind&&"Vessel"===e[aH],F=e=>e[a9][aG](e=>"On Ship"===e[ax]),A=e=>e?.[a$]?.[aG](B)?.[aP]||[],z=e=>[aj,aK][ad](e[au]?.[bn]?.[aq]),H=(e,t)=>{const n=A(e)
return n[aG](e=>e.ref?.[ac]===t[aa])||n[aG](e=>!e.ref?.[ac]&&[t[ak],t[cN]][aI](t=>String(t)[af]()===String(e.ref?.[ax])[af]()))},K=(e,t)=>e.map(e=>{const n=B(e)&&(H({fields:[e]},t)||{fields:[{kind:bP,label:cv,text:t.condition||cZ}]})
return n?{...e,entries:[{fields:[],...n,ref:n.ref?.[ax]?n.ref:{fileTypeSlug:aj,name:t[ak],referenceId:t[aa]}}]}:e}),V=(game,e,t,n)=>{const{name:a,...r}=e
return H(e,n)&&game.currentState.update({trackers:{"On Ship":{...r,fields:K(t,n)}}})},Z=(e,t)=>{const n=F(e)
return!n||!H(n,t)&&A(n)[aI](e=>e.ref?.[ax])?null:n},G=async(game,e)=>{const t=e[au]?.[bn]
return z(e)?aj===t[aq]?t:(await game.files("Ship Compartment").get(t))?.ship:null},U="Script Memory",q=async(game,e)=>await game.files(U).get(U)||(e?await game.files(U).create({name:U,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),J=async(game,e,t)=>{const n=await q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[cx](a))}
async function X(game,e,t,n){const a=await q(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bG]({[e]:r})}const Y=(game,e)=>J(game,bS,e),Q=(game,e,t)=>X(game,bS,e,t),ee=(game,e)=>J(game,"jobs",e),te=e=>{throw new Error(e)},ne=e=>e?aF==typeof e?e[aE]("#")[0]:e[ak]||e.slug||e[ac]||null:null,ae=(e,t)=>+(e.map(e=>new RegExp("^"+t+": day (\\d+)$","i")[ca](e))[aG](Boolean)?.[1]||0),re=(e,t)=>e[ah](e=>!t[aI](t=>String(e)[af]()[al](t)))
async function ie(e,t,n){if(bq===e[aJ]||bq===e.vital_status)return null
let a=(e.conditions||[])[ay](),r=e.hp||0,i=e.stamina||0
const o=e.health_increment||0,s=e.stamina_increment||0,l=[],c={},d=e.max_hp||0,u=Math.max(0,t.days||0),h=Math.min(u,Math.max(0,t.no_food||0)),f=Math.min(u,Math.max(0,t.no_water||0))
for(let p=1;p<=u&&!c[aJ];p++){const m=p<=u-h,g=p<=u-f
let w=ae(a,"No Food"),y=0,k=""
const b=ae(a,"No Water"),S=w||b
m?(w&&l[ao]("eats again: Hungry ends"+(w>=3?", Starving ends after a night's rest":"")),a=re(a,[c_,"hungry"]),w>=3&&(a=re(a,[cP]),a[ao]("Starving (until a night's rest)"))):(w+=1,a=re(a,[c_,"hungry",cP]),a[ao]("No Food: day "+w),w>=3?(a[ao]("Starving"),y=o,k="Hunger",l[ao](b4+w+": Starving, -"+o+" HP")):(a[ao]("Hungry"),l[ao](b4+w+": Hungry")))
let v=b
a=re(a,["no water","parched"]),g?v&&l[ao]("drinks again: Parched ends"):(v+=1,a[ao]("No Water: day "+v),a[ao]("Parched"),v>=2?(y+=o,k=k?k+" and thirst":"Thirst",i=Math.max(0,i-s),l[ao](bX+v+": -"+o+" HP, -"+s+" Stamina, Valor capped at 0")):l[ao](bX+v+": Parched"))
const I=a[ad](oe)
if(y){if(r=Math.max(-d,r-y),r<=0&&!I&&(a[ao](oe),l[ao]("collapsed at "+r+" Health: Incapacitated")),r<0){const a=await scripts.fightRoster({by:"f5x",fate:{name:e[ak],after:r,max:d,sheet:e[ak],cause:k}})
n[ao](/ against \d+%: /[cQ](a[bP])?a[bP]:k+" at "+r+" Health: "+a[bP]),a[bq]&&(c[aJ]=bq,t[bq]=1,r=-d)}}else I&&S&&(a=a[ah](e=>e!==oe),r=Math.max(r,o),l[ao]("the collapse ends, Health "+r))}if(t.down=a[ad](oe)&&!t[bq],u&&(c.conditions=a,c.hp=r,c.stamina=i),t.heal&&!t[bq]&&b_==typeof e.max_hp&&r<e.max_hp&&o>0){const t=Math.min(e.max_hp,r+o)
l[ao]("the Doctor: +"+(t-r)+" HP"),r=t,c.hp=r}if(t.lift&&!t[bq]){const t=b_==typeof e.max_valor?e.max_valor:10,n=Math.min(t,(e.starting_valor||0)+1);(e.valor||0)<n&&(c.valor=n,l[ao]("high spirits: starts the next fight at +1 Valor"))}return l[ab]&&await e[bG](c),e[ak]+": "+(l[ab]?l[ba]("; "):"nothing to change")}const oe="Incapacitated"
async function se(game,e){const t=await Y(game,bb)||[],n=e(t)
return n[ba]()!==t[ba]()&&await Q(game,bb,n[ab]?n:null),n}function le(e,t,n,a,r,i){const o=t[ab]+n,s=Math.min(a[cg],o),l=Math.min(a[a7],o)
a[cg]-=s,a[a7]-=l
const c=e[c$].map(L),d=[],u=[]
return t[cy]((t,n)=>{const a=n<s,o=n<l
a&&o||(d[ao](String(t)),u[ao](String(t)+(a?"":" (no food)")+(o?"":" (no water)"))),a&&o&&!c[ad](L(t))||e[b2][ao]({name:String(t),key:i+bo+r,days:1,no_food:a?0:1,no_water:o?0:1})}),n&&(s<o||l<o)&&u[ao]("Unlisted aboard: "+Math.min(n,o-s)+" without Food, "+Math.min(n,o-l)+" without Water"),e[bc][ao](r),e[c$]=d,u}const ce=e=>Number(e.other.map(e=>P[ca](e[cM]()))[aG](Boolean)?.[1]||0)
async function de(game,e,t){const{sea:n,labels:a}=e,r=(t[aW]||[]).map(({character:e,role:t})=>({key:e,slug:e?.[cN]||e?.slug||L(ne(e)),label:ne(e),role:t}))
let i
const s=l(e[bd]),c=l(e[br]),d=l(e[aM]),u=e=>r[aG](t=>bA!==t.role&&(L(t.slug)===L(e)||L(t[aH])===L(e))),h=u(e[bd]),f=u(e[br])
if(s!==c&&h&&f){const[t,r]=await game.files("Character").getMany([h.key,f.key]),s=e=>{const t=(e&&e.source_mastery||[])[aG](e=>e[aM]&&[e[aM].slug,e[aM][ax],e[aM]][aI](e=>aF==typeof e&&l(e)===d))
return t&&t.tier||0},u=t&&t.advancement_history||[],p="trained:"+c+cz+n,m=e=>"train:"+c+cz+d+cz+n+cz+e
if(t&&r)if(u[aI](e=>e[cA]===p))i={done:!1,note:e[bd]+" has already trained with "+e[br]+" in this sea."}
else if(1!==s(t))i={done:!1,note:e[bd]+"'s "+e[aM]+" is at Tier "+s(t)+": training at sea only raises Tier 1 to 2."}
else if(s(r)<2)i={done:!1,note:e[br]+" holds "+e[aM]+" at Tier "+s(r)+": a mentor needs Tier 2 or more."}
else{const r="train:"+c+cz+d+cz+n+cz,s=new Set(u[ah](e=>String(e[cA]||"")[al](r)).map(e=>e.day)),l=a.map(e=>Number(String(e)[ay](4)))[ah](e=>o(e)&&!s.has(e))[ay](0,Math.max(0,3-s[bW])),h=l.map(t=>({day:t,kind:"training",label:"Practised "+e[aM]+bs+e[br]+" ("+n[aQ]("_",bo)+")",transaction_key:m(t)})),f=s[bW]+l[ab],g=f>=3
g&&l[ab]&&h[ao]({day:l[l[ab]-1],kind:"training-complete",label:e[aM]+" training with "+e[br]+" complete",transaction_key:p}),h[ab]&&await t[bG]({advancement_history:u[b3](h)}),i={done:g,days:Math.min(3,f),note:g?"Training complete: "+e[bd]+" may raise "+e[aM]+" from Tier 1 to 2. Follow Advance Source Mastery (downtime training).":e[bd]+" practises "+e[aM]+bs+e[br]+": "+f+" of 3 days."}}else i={done:!1,note:"No training: "+(t?e[br]:e[bd])+" has no Character file."}}else i={done:!1,note:"No training: trainee and mentor must be two different people aboard."}
return i}const ue="Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock.",he=async e=>v+function(e,t,n){const a=" again with ship",r=String(n||"")[aE](bp)
return(t?"No Ship called "+t+bt:n?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+bo+(n?"Run Sail"+a+": "+(r[1]?"the player's pick of "+r[ba](" or "):n)+bt:"Run Shop with new_ship: name, ship_type, port and crew true. Then run Sail"+a+": <its name>.")}(0,e||"",(await scripts.shop({crew_ship:!0})).ships),fe={noPorts:"Sail has no ports to offer from here. Ask which port the player wants to sail to, then run"+i+" and destination."},pe="directions from someone who knows the way ",me="a guide who knows where Zunesha walks",ge={"punk hazard":{eternal_pose:"an Eternal Pose or a course supplied for Punk Hazard",local_guide:pe+"to Punk Hazard"},zou:{eternal_pose:"a Vivre Card leading to someone on Zou",local_guide:me+", or a sighting of the elephant"}},we={"punk hazard":"No Log Pose needle leads to Punk Hazard, whatever it has recorded. Sail there by "+pe+"(guide local_guide) or a course supplied by an Eternal Pose (guide eternal_pose).",zou:"Zou moves on Zunesha's back, so no Log Pose can hold a course to it. Follow a Vivre Card (guide eternal_pose), or "+me+" or a sighting of the elephant (guide local_guide)."},ye=(e,t,n=!0)=>(t?"Stay aboard "+e[ak]+bt:a_+b(e)+". Keep the crew aboard.")+" Leave travel unset."+(n?cR+r+bt:"")
function ke(e,t){const n=bs+e+" as the ride.",a=": run"+i+" for a voyage from there.",o=e=>"The voyage to "+t.goal+" is closed: the crew "+e+". Nothing was charged. For a new voyage, run"+i+bt,l=t.aim,c="Keep the saved course and clock. "+s
return{going:()=>(t.hidden?"Keep the landfall hidden until land is in sight. ":"")+c,reveal:()=>"The leg is complete and land is in sight: "+t[an]+bH+t.set+n,landfall:()=>"The leg is complete. "+(t.set?a_+t.set+n:"Use Arriving."),dropped:()=>"The old voyage was never sailed and is dropped.",short:()=>ue,redirect:()=>"Course changed. Run Sail with plan false, destination the new port and ship the current vessel. Use the sea chart square or pass km only for a known remaining distance. Start timing here. Ignore any boarded ship's home dock.",pick:()=>"Land in sight. Run"+r+" and destination set to another reachable island in this sea, neither "+t[bT]+" nor "+t[ai]+bt,course:()=>"The crew has changed course. Follow their actual route.",over:()=>"The voyage is over. Open the scene from the actual arrival point.",depart:()=>l+(!1===t.stay?"":" To stay, "+(t[aW]?"go ashore":"play on in port")+bt+(!1!==t.closes&&t.port_hours?" Sail closes the voyage "+t.port_hours+" hours after it began.":"")),lost:()=>"She is lost. Keep the landfall hidden. "+l,sea:()=>"The crew is still at sea. "+t.left+" hours remain. "+l,sight:()=>"The hours are up and land is in sight: "+t[an]+bH+t.set+bt,ashore:()=>o("is ashore at "+t.here),back:()=>o("is back at "+t[bT]),waited:()=>o("has not left "+t[bT]),early:()=>E+bI+t.here+" already: move the time on by "+(e=>{const t=Math[ci](e)
return 1===t?"1 hour":t<48?t+" hours":Math[ci](t/24*10)/10+" days ("+t+" hours)"})(t.left)+bt,elsewhere:()=>E+bI+t.here+a,start:()=>E+"The journey starts at "+t[bu]+", the voyage at "+t[bE]+a,travel:()=>E+l+" Another port: run"+i+bt}[t.kind]()}const be=e=>Number.isSafeInteger(e)&&e>=0
function Se(e){const t=e?.[aH]??e,n=aF==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[ca](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][af]()?12:0))
const r=60*(24*+n[1]+a)+ +n[3]
return be(r)?r:null}function ve(e){const t=e%1440,n=Math[aV](t/60)
return cO+Math[aV](e/1440)+bz+(n%12||12)+cz+String(t%60).padStart(2,"0")+bo+(n<12?"am":"pm")}const Ie=([e,t],[n,a])=>Math.hypot(e-n,.75*(t-a)),Me=e=>e[ay](1).map((t,n)=>Ie(t,e[n]))
function xe(e,t){const n=Me(e)
let a=n[cu]((e,t)=>e+t,0)*t,r=0
for(;a>n[r]&&r<n[ab]-1;)a-=n[r++]
const[i,o]=e[r],[s,l]=e[r+1],c=a/n[r]
return{x:i+(s-i)*c,y:o+(l-o)*c}}const $e=e=>[e.id,e.watch,e[a3]][ba](bp),_e=e=>e[cB]||e[c0]?[]:e.lost?["drift"]:[bl,...e[bx]||e.out?[bf]:[],...e.out<e.limit?[cS]:[]]
async function Ce(game,e){if(e[a9][aI](e=>b5===e[ax]))return"Finish the fight first."
const t=await ee(game,"Fight return"),n=e[au]?.[bn]?.[ac]
return t?.c&&n&&(game.currentTurn||0)-(t.n||0)<=2&&(n===t.at||n===t[bf])?"Run Fight to return to the ship.":""}const Te=[["North Pole",1288,225],["Baratie",4522,9005],["Big Top",5518,6611],["Miss Love Duck",7707,5424],["Dreadnought Sabre",4200,9500],["Shark Superb",5725,3306],["Briking",3695,8324],["World Economic Newspaper headquarters",5160,1350],["16th Branch",6271,3499],["Foosha Village",7852,3389],["Goat Island",7907,5092],["Tequila Wolf",7459,7800],["Conomi Archipelago",5706,2885],["Gecko Archipelago",4731,6428],["Pole Star Archipelago",1389,8145],["Clockwork Island",3363,7809],["Porco Kingdom",1879,4963],["Bulgemore Futuredom",3135,2143],["Frauce Kingdom",4185,3600],["Shimotsuki Village",8443,1541],["Shell Town",7900,4300],["Goa Kingdom",8038,3055],["Rare Animal Island",5629,4892],["Oykot Kingdom",5444,5344],["Kumate Island",7052,5975],["Mirrorball Island",5480,5779],["Organ Archipelago",5458,6334],["Woonan's Island",4158,7909],["Shipbuilding Island",2671,7639],["Warship Island",2028,5588],["Cozia",2287,5367],["Sixis",8739,2441]],Ne=[[1290,328],[4522,9005],[5543,6643],[7707,5424],[4200,9500,1],[5725,3306],[3695,8324,4,1],[5160,1350],[6218,3373,5],[7818,3489],[7869,4976],[7529,7707],[5740,3137,5],[5078,6300],[1501,8508],[3532,8038,6],[1807,4760],[3213,1910],[3955,3580],[8323,1533],[7600,4190],[7700,3500,9],[5527,4831],[5371,5329],[6913,5817],[5380,5778],[5262,6306],[4221,7846],[2650,7692],[1976,5650],[2312,5439],[8744,2502],[1400,800,0],[2200,4533],[2200,6667,29],[2200,8800],[2600,1333,32],[2600,4533,23],[2600,7200,30],[3e3,4e3,33],[3e3,4533,37],[3e3,6667,23],[3e3,8800,4,28],[3e3,9333,28,35],[3400,3467,32,30,39,18],[3400,5600,23,30],[3400,8800,43,42],[3400,9333,35,4],[3800,1333,7],[3800,1867,7,44],[3800,5600,25,30],[3800,7200,30,27],[4200,1867,22,49],[4200,4533,27,30,5,22,23],[4200,6667,27],[4200,7733,15,27],[4600,2400,7,49],[4600,4533,54],[4600,5600,54,23],[5e3,3467,56],[5e3,4e3,41,40,5,22,59],[5e3,4533,25],[5e3,5600,37,41,53,26],[5400,1867,57,7],[5400,3467,61,5],[5400,5067,22,23],[5400,7200,1,27],[5400,7733,1,27],[5800,1333,19,7],[5800,4533,20,12],[5800,7200,66],[6200,1867,7],[6200,4e3,49,10],[6200,5067,5],[6200,5600,3,70,65,24,73],[6200,6667,70],[6600,2400,71],[6600,2933,7],[6600,3467,69,77],[6600,5067,24],[6600,5600,70,3,24],[6600,6133,70],[7e3,2933],[7e3,4533,5,10,78,79],[7e3,6667,65,11,81],[7400,1867,82],[7400,3467,7,82],[7400,4533,3],[7400,5067,10],[7400,7200,3],[7800,1333,78,76,85,19],[8600,800,90],[9e3,1333,91],[9e3,1867,92],[9e3,4e3,10,31],[5640,6713,67,70,2],[3640,8453,46,6],[6220,3227,76,8],[6275,3247,78,8],[6315,3300,82,98],[7775,5047,3,10],[7475,7580,89,11],[5135,6173,13],[1555,8633,35,14],[1860,4633,37,33,16],[3160,1780,36,17],[3215,1760,49,17],[3270,1780,48,17],[3900,3707,53,18],[7490,4187,88,83,87,20],[7545,4060,83],[7700,3647,20,110,86,21],[5470,4707,69,22],[5275,5400,23],[5315,5200,22],[6820,5893,75,81,24],[5285,5853,114,13,26,25],[5325,5653,113,25],[5165,6380,66,102],[5205,6180,13,26],[4275,7973,1,27],[4125,7773,15,51],[4165,7720,6,27],[2555,7620,41,34,38,28],[2070,5720,30,29],[2365,5313,33,30],[8840,2573,93],[8800,2627,31,126]],je=(e,t=Ne)=>[t[e][0]/1e4,t[e][1]/1e4]
function Le(e,t,n){if(!t)return-1
for(const a of d(t)){const t=n.findIndex(([e])=>l(e)===c(a))
if(t<0)continue
const[r,i,o]=n[t],s=e=>l(e[bn]?.[ax])===l(r),d=e[cL]?.[aG](s)?.at||e.areas?.[aG](s)?.center
if(d&&Math.abs(1e4*d.x-i)<=2&&Math.abs(1e4*d.y-o)<=2)return t}return-1}function Pe(e,t,n,a=Ne,r=Te,i=.75){const o=a.map(()=>[])
if(a[cy]((e,t)=>e[ay](2)[cy](e=>{o[t][ao](e),o[e][ao](t)})),n&&(t=o[e][aG](e=>e>=r[ab])??o[e][0]),null==t||t<0||e===t)return null
const s=new Set([e]),l=[],c=[]
for(l[e]=0;s[bW];){const e=[...s][cu]((e,t)=>l[e]<l[t]?e:t)
if(e===t){const t=[]
for(let n=e;null!=n;n=c[n])t.unshift(je(n,a))
return t}s.delete(e)
for(const t of o[e]){const n=l[e]+Math.hypot(a[e][0]-a[t][0],(a[e][1]-a[t][1])*i);(null==l[t]||n<l[t])&&(l[t]=n,c[t]=e,s.add(t))}}return null}async function De(game,e,n,r,i,s){const c=await h(game),d=c(e),u=c(n),f=az,p=(e,t)=>e[aI](([e])=>l(e)===l(t)),m=az===d?.sea||p(Te,e)?{}:await async function(game){const e=await game.files("Lore").get("Script Data - Sea Lanes")
try{const n=JSON.parse(/```json\s*([\s\S]*?)```/[ca](e?.content)[1]),a=(e,t)=>[e,t][cj](e=>o(e)&&e>=0&&e<=1e4)
return Object.fromEntries(Object[aP](n)[ah](([e,{ports:n,lanes:r}])=>Object.hasOwn(t,l(e))&&n[ab]<=r[ab]&&r[ab]<1500&&n[cj](([e,t,n])=>aF==typeof e&&a(t,n))&&r[cj](([e,t,...n],r)=>a(e,t)&&n[cj](e=>o(e)&&e>=0&&e<r))))}catch(e){}return{}}(game),g={...m,[f]:{ports:Te,lanes:Ne,width:2e3,height:1500}},y=Object.keys(g)[ah](t=>p(g[t].ports,e)),k=1===y[ab]?y[0]:d?.sea||u?.sea,S=k&&await a(game,"North Blue"===k?"North blue":k),v=b(S),I={chart:v?{id:v,name:S[ak],ref:S[aa]}:null,points:null}
if(!v||r)return I
const M=g[S[ak]]
if(!M)return I
const{ports:x,lanes:$,width:_,height:C}=M,T=await S.map()
if(!(T?.ownMap&&"km"===T[bW]?.unit&&T[bW][cc]===_&&Math.abs(T[bW][cr]-C)<1))return I
const N=(e,n)=>p(x,e)?{key:l(e),parents:[]}:n?.sea===t[l(k)]?n:null,j=i&&await w(game,i),L=j&&(await Y(game,aX))?.[j[aa]],P=Le(T,N(e,d),x),D=Le(T,N(n,u),x)
if(I[av].ratio=C/_,s&&(I[av][cc]=_),L?.sea&&null==L.seen&&L.map===S[ak]&&T[cL][aI](e=>e.id===L.id&&e[bn]?.[ac]===j[aa])&&(await Y(game,Oe))?.[ap]!==j[aa])return{...I,pin:L.id,start:L.at,points:We(L,$,x,D,aD===n,I[av].ratio)}
if(P<0)return I
const[E,W]=je(P,$)
return{...I,start:{x:E,y:W},points:Pe(P,D,aD===n,$,x,I[av].ratio)}}function Ee(e,t){if(e[aB]?.at||e[bJ])return e[aB]?.at||e[bJ]
const n=(e[av]?.ratio||.75)/.75,a=function(e,t){const n=(t||.75)/.75
return 1===n?e:e.map(([e,t])=>[e,t*n])}(e[a2],e[av]?.ratio),r=xe(a,Math.min(1,(t||0)/e[cC]))
return r.y/=n,r}function We(e,t,n,a,r,i){const o=[e.at.x,e.at.y],s=[],l=(e,t)=>Math.hypot(e[0]-t[0],(e[1]-t[1])*i),c=e=>{const c=e!==a||r?Pe(e,a,r,t,n,i):[je(e,t)]
c&&(l(o,c[0])>1e-8&&c.unshift(o),c[ab]>1&&s[ao]({path:c,length:c[ay](1)[cu]((e,t,n)=>e+l(c[n],t),0)}))}
for(let e=0;e<t[ab];e++){const n=je(e,t)
for(const a of t[e][ay](2)){const r=je(a,t)
l(n,o)+l(o,r)-l(n,r)<1e-10&&(c(e),c(a))}}return s.sort((e,t)=>e[ab]-t[ab])[0]?.path||null}const Oe="Pending berth",Re=" The offshore marker could not be updated. Check the ship pin and map locks.",Be=Re+" Once unlocked, run"+r+" in this port.",Fe=e=>e&&[e.x,e.y][cj](e=>Number[c1](e)&&e>=0&&e<=1)?{x:e.x,y:e.y}:null
function Ae(e){const t=[...e[cL],...e.areas||[]],n=t[aG](e=>"dock"===e.exit?.kind&&!e.exit.hidden)
if(n)return Fe(n.at||n.center)
for(const e of[/\b(berths?|moorings?|docks?|quays?|piers?|jett(?:y|ies)|anchorages?|wharf|wharves)\b/i,/\b(harbou?rs?|port|landing|marina|waterfront)\b/i]){const n=t[aG](t=>!t.exit?.hidden&&e[cQ]([t[ax],t.exit?.[aH],t[bn]?.[ax]][ba](bo))&&!t[bn]?.[aq]?.[al](aj)),a=Fe(n?.at||n?.center)
if(a)return a}return null}const ze="Other ships"
async function He(game,e,t,n,r,i,o,s){const c=t[aa],d=await Y(game,aX)||{},u=d[c]||s?.[aM],f={referenceId:c,fileTypeSlug:aj},p=e=>e[bn]?.[ac]===c&&!e.exit,m=!e[av]?.deck&&e[av]?.[ax]||az,g=new Map
async function w(e){if(!e)return null
const t=l(e)
if(g.has(t))return g.get(t)
const n=await a(game,e)
if(!n)return null
const r=l(n[ak])
if(g.has(r))return g.get(r)
const i=await n.map()
if(!i?.ownMap)return null
const o={f:n,map:i,links:i[cL][ah](p)}
return g.set(r,o),o}let y,k,b,S,v,I,M=!1
const x=()=>I?{warning:Be,pending:I}:{warning:Re}
try{const _=await w(m)
if(s&&(!_||"km"!==_.map[bW]?.unit||_.map[bW][cc]!==e[av][cc]||!(Math.abs(_.map[bW][cr]-e[av][cc]*e[av].ratio)<1)))return x()
if(e[av]?.ref&&_&&e[av].ref!==_.f[aa])return o?{}:x()
const C=_?.[aY][aG](t=>t.id===e.pin)
if(o&&(!C||1!==_[aY][ab]||u&&(!u.sea||u.id!==e.pin||u.map!==_.f[ak])||C.at.x!==o.at.x||C.at.y!==o.at.y))return{}
const T=!o&&_?.map[cL][aG](t=>e.pin&&t.id===e.pin&&!t[bn]&&!t.exit&&(t[ax]===e[aj]||t[ax]?.[al](e[aj]+aT)||t[ax]?.[al](e[aj]+" last known · ")))
T&&_[aY][ao](T)
const N=await w(u?.map)
if(s&&u&&(!N||u.ref&&N.f[aa]!==u.ref||!N[aY][aI](e=>e.id===u.id&&["x","y"][cj](t=>Math.abs(e.at[t]-u.at?.[t])<=5001e-8))))return x()
const j=N===_&&u?.sea&&N?.[aY][aI](e=>e.id===u.id)
let L
const P=async()=>L||=await h(game)
async function $(e){const t=(await P())(e)
return[...new Set([e,...(t?.[b9]||[])[ay]().reverse().map(e=>L(e)?.[ax])][ah](Boolean))][ay](0,4)}if(!o&&j&&u.home?.map&&await w(u.home.map),!o&&!j){const K=(await P())(t[cN]),V=new Set([...await $(e[bT]||e[bE]),...K?.[b9]||[]])
K?.tags[ad](aj)&&V.add(K.sea),K?.sea||V.add(az)
for(const Z of V)await w(L(Z)?.[ax]||Z)}if(r)for(const G of await $(r)){const U=await w(G)
if(!U||U===_)continue
const q=Fe(U[aY][0]?.at)||u?.home?.map===U.f[ak]&&Fe(u.home.at)||Ae(U.map)
if(q){y=U,k=q
break}}if(o&&(y?.f[aa]!==o.target||k.x!==o.spot.x||k.y!==o.spot.y))return{}
if(!o&&!s&&r&&i&&y&&C&&Fe(C.at)&&1===_[aY][ab]&&(!u||j&&u.id===C.id)&&[...g[b6]()][cj](e=>e===_||!e[aY][ab])&&(I={ship:e[aj],vesselId:c,pin:C.id,at:Fe(C.at),chart:{name:_.f[ak],ref:_.f[aa]},land:r,port:i,target:y.f[aa],spot:k,time:e[aw]+n}),!y&&_){if(y=_,r&&(e.goal||e[cD]||l(r)!==l(e[ai]))){const J=await De(game,r,aD)
J[av]?.ref===_.f[aa]&&(k=Fe(J[aw]))}!k&&(e[bJ]||e[a2]?.[ab]>1)&&(k=Fe(Ee(e,r?e[cC]:n/60))),k||(k=Fe(_[aY][0]?.at))}const D=!k
if(D&&(s||o||!_))return x()
const E=[...g[b6]()]
b=!D&&(y[aY][aG](t=>p(t)&&t.id===e.pin)||y[aY][aG](p)||y[aY][0])
const W=e[aB]?"watch "+(e[aB].watch+1):Math[aV](n/60)+"h"+(n%60?bo+n%60+"m":""),O=s?e[aj]+" last seen · "+ve(s[cn]):r?e[aj]:e[aj]+(e[bJ]?" last known":"")+aT+W,R={name:O,at:k,file:f},B=b&&p(b)&&(!s&&r&&y!==_||b[ax]===O&&["x","y"][cj](e=>Math.abs(b.at[e]-k[e])<=5001e-8&&(!u||u.id!==b.id||u.at?.[e]===k[e])))
for(const X of E)if(X[aY][ab]>49||X[aY][aI](e=>(e.locked||X.map[cL][aI](t=>t!==e&&t[ax]===e.id))&&(e!==b||!B)))return x()
if(!B&&!D){const ee=await y.f[bg](b?{pins:{[b.id]:R}}:{add:[{kind:"pin",...R,icon:bJ}]}),te=ee[cL][aG](e=>p(e)&&(b?e.id===b.id:!y.map[cL][aI](t=>t.id===e.id)))
if(!te){const ne=ee[cL][ah](e=>!y.map[cL][aI](t=>t.id===e.id)),ae=ne[0]
return b||1!==ne[ab]||ae[bn]||ae.exit||ae[ax]!==O||ae.at.x!==k.x||ae.at.y!==k.y||await y.f[bg]({pins:{[ae.id]:null}}),x()}b?p(b)||(v=b):S=te}const F=S||b
for(const re of E){const ie=re[aY][ah](e=>e!==b)
ie[ab]&&await re.f[bg]({pins:Object.fromEntries(ie.map(e=>[e.id,null]))})}if(M=!0,D)return d[c]&&(delete d[c],await Q(game,aX,d)),{}
const A=E[aG](e=>e!==_&&e!==y&&e[aY][aI](p)),z=A?{map:A.f[ak],at:Fe(A[aY][0].at)}:u?.home,H={map:y.f[ak],id:F.id,at:k,sea:!r,...z?{home:z}:{},...s?{ref:y.f[aa],seen:s[cn]}:{}}
return JSON[cx](H)!==JSON[cx](u)&&await Q(game,aX,{...d,[c]:H}),{pin:F.id}}catch(oe){if(M||[aS,"CONFLICT","SERVER_ERROR"][ad](oe?.code))throw oe
return S?await y.f[bg]({pins:{[S.id]:null}}):v&&await y.f[bg]({pins:{[v.id]:{name:v[ax],at:Fe(v.at),file:null}}}),x()}}const Ke=(e,t)=>{const n=t[au],a=e[av]
return a&&!a.deck&&aL===n?.[bn]?.[aq]&&n[ax]===a[ax]&&!!n[bn][ac]&&(a.ref?a.ref===n[bn][ac]:a.id===b({$slug:l(a[ax]),$referenceId:n[bn][ac]}))},Ve=e=>l(String(e||"")[aQ](/#[a-f0-9]{8}$/i,"")),Ze=(e,t)=>[e[aj],e[bE],e[bT]][aI](e=>e&&Ve(e)===Ve(t))
function Ge(e,t,n,a,r){const i=t[au],o=t[a4]
if(!o)return!!Ke(e,t)||!!e[av]&&a
if(i&&!a&&!Ke(e,t))return!1
const s=e.goal?.[ax]||e[ai],l=String(o.via||"")[cM](),c=t=>/#/[cQ](t)?t===b(n):Ve(t)===Ve(e[aj])
if(o.ride&&!(o.ride[ac]?o.ride[ac]===n[aa]:c(o.ride[ax]||o.ride)))return!1
const d=/^(?:the\s+)?([^,]+),\s*sailing\b/i[ca](l)
return!(d&&!/^by sea$/i[cQ](d[1])&&!c(d[1]))&&!!(d||/^(?:by\s+)?(sea|ship|boat|sail|sailing|sailboat)\b/i[cQ](l)||c(l))&&!!s&&Ve(o.to)===Ve(s)&&(Ze(e,o[bE])||r&&(!o[bE]||e[cE].onDeck&&!e[bT]))}const Ue=e=>Math.max(e[aw],e[bY]?.at||0,e[aB]?.[a3]||0,e[aw]+(e[aB]?0:Math[ci](1440*(e.day||0))),(e[bh]??e[aw])+60*(24*(e[bv]||0)-12))
function qe(e,t,n,a){const i=e[aw]+60*e[cC]-t,o=i/60,s=ve(t),l=t-n,c=s+". "+(i?Math[aV](o)+" h"+(i%60?bo+i%60+cT:"")+" left.":"The sailing hours are complete.")
return l||a?{time:s,minutes:l,left:o,progress:!0,day_changed:Math[aV](t/1440)!==Math[aV](n/1440),landfall:!i,tell_them:c+(a?" Stop for the encounter.":"")+cR+r+". Do not advance the clock again."}:{tell_them:c+" Keep the clock still."}}async function Je(game,e,t,n,a,r,i=game.currentTurn){const o=Math[aV](t/1440),s=n[b7],l=n[cF],c=a[bm]?.[bU]||[],d=n[a0],u=!n.Defeat?.gone&&n.Defeat,h=e=>e?.key&&e.key!==s?.key&&!(s?.[bK]>e[bK])&&c[ad]("wu:"+e.key+":yes")
if(h(l)||n["Scene cast"]?.recovery?.hold||n["Defeat update"]||d&&!d[cB]&&!c[ad]("finale:"+d.update_key+":no")||u&&(!u.key||null==u.offered))return!1
const[f,p]=String(n[ck]||"")[aE](bp)
if([{turn:u?.offered,key:u?.key},{turn:Number(f),key:"after "+p+" at turn "+f},...Object[b6](n[aN]||{})][aI]((e,t)=>e[bK]&&e.key!==s?.key&&!(s?.[bK]>e[bK])&&!e.key?.[al]("season:")&&(h(e)||(aO!==r||t<2)&&i<=e[bK]+2&&!c[ad]("wu:"+e.key+":no"))))return!1
if(o<=Math[aV](e[aw]/1440)||o<=s?.day||e[bZ]===i)return null
const m="sea:"+o+cz+e[bK]
return o<=l?.day?l.key===m&&(co===r?l.at>=Xe(e):l.at===t)&&!c[aI](e=>e[al]("wu:"+m+cz))?m:null:[bB,cU,a5][ad](r)?(await Q(game,cF,{day:o,at:t,key:m,turn:i}),m):null}const Xe=e=>e[aB]?.[a3]??e[bY]?.at??e[aw],Ye=e=>[e>=60&&Math[aV](e/60)+" h",e%60&&e%60+cT][ah](Boolean)[ba](bo),Qe={label:"World Update · 1 turn",turn:"Run Do First. Follow the saved choice.",update:!0}
function et(e,t,n,a,r,i){const o=e[cD]&&!e.goal||e.goal&&e.goal[ax]!==e[ai],s=[(o||Ve(e[bT])!==Ve(e[ai]))&&e[bT],o?aD:e[ai]][ah](Boolean)[ba](" → "),l=a===n?o||e[cD]?"Sail to landfall":"Sail to port":a-t===1440?"Sail one day":"Sail up to "+Ye(a-t),c=null!=e[a1],d=n-t,u={label:s,tone:"info",value:t-e[aw],max:n-e[aw],hideValue:!0,caption:ve(t)+aT+(d?Ye(d)+" left":b$)},h=c||!d?[]:[{label:l,turn:"Continue",update:!1}]
i&&h[ao](Qe)
const f=e.seaRoll&&"Sea roll "+e.seaRoll+" on 1d6",p=(c?[f,e[aZ].meet]:[e.checks,!e[bi]&&!e[aZ]&&f])[ah](Boolean)[ba](aT)
return{passage:{ship:e[aj],key:r,update_key:i,meter:u,note:p,options:h}}}async function tt(game,e){const t=game.currentTurn,a=await q(game,!1),i=a?.jobs||{},s=a?.[bS]||{},c=i[ag]&&{...i[ag]},d=a?.fight?.now,u=c?.[aB],h=cV!==e.by,f=co===e.by,p=e=>f?{why:e}:{},m=p("This voyage is over. Play on."),y=s[am],k=[String(s[ck])[aE](bp)[0],s.Defeat?.offered,s[a0]?.offered,...Object[b6](s[aN]||{}).map(e=>e[bK])][aI](e=>e==t)
if("wu"===e.by||a5===e.by&&(k||y?.[al](t+bp)))return k?{wu:k}:"wu"===e.by?{}:{on:y}
if(!c)return m
const b=!o(t)||e[bK]!==t||!c?.[bD]||u&&(!h||u[c0]||u[cB])||c[cE]||c[aj]!==e[aj]||c[aj]!==s[bL]||!be(c[aw])||!o(c[bK])||!o(c[bv])||c[bv]<0||!(c[cC]>0)||Object[aP](i)[aI](e=>ag!==e[0]&&function([e,t]){return!(!t||"Battleground left"===e)&&(ag===e?t[aB]:"Recovery"===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}(e))||s[cG]||d?.on||d?.[aw]||d?.close||d?.next||s[x]
if(b&&!f)return bB===e.by&&s[cG]?{held:1}:{}
const S=await n(game),v=Se(S[cn]),I=u?u[a3]+rt(u,u.home?bf:bl):c[aw]+60*c[cC]
if(f&&(u?u[cB]&&!u[c0]&&c[an]:v>=I))return m
const M=S[cs][aG](e=>e[cY])
if(b||!M?.[bn]?.[ac]||M.out||null==v||!be(I)||v<Ue(c)||v>I||S[a9][aI](e=>[b5,bM,"Sail confirmation"][ad](e[ax]))||S[cs][aI](e=>cp===e.side&&!e.out)||await Ce(game,S))return{}
const $=await game.playerCharacter(),_=await w(game,c[aj])
if(!$||$[aa]!==M[bn][ac]||!_||c[ap]&&c[ap]!==_[aa])return{}
const T=await g(game,S,_[aa])
if(!Ge(c,S,_,T))return{}
const N=F(S),j=e=>e?.[ac]?e[ac]===$[aa]:Ve(e?.[ax]||e?.slug||e)===l($[ak])
if(!(_[aW]?.[ab]?_[aW][aI](e=>bA!==e.role&&j(e[a6])):N?.[a$][aG](e=>ar===e[aH])?.[aP]?.[aI](e=>j(e.ref))))return{}
if(u&&(u.player!==$[aa]||u[a3]!==v&&!f&&aO!==e.by))return{}
const L=!h&&(await game.messages()).at(-1),P=$[bm]?.[bU]?.[aI](e=>/^(sail|watch|act|pol):/[cQ](e))
if(P||L&&("player"!==L.role||![$[ak],M[ax]][ad](L[a6])||![t,t-1][ad](L[bK])||L[bK]<=c[bK]||/^\s*wait\b/i[cQ](L[bP])))return{}
const D=/^\s*continue\.?\s*$/i[cQ](L?.[bP]||""),E=(c[bh]??c[aw])+60*(12+24*c[bv]),W=c[bY]
if(!h&&W&&(W.reply===t||L&&L[bK]<=W.speech)){if(!D||W.reply!==t||L[bK]!==W.speech||v!==W.at)return{}
const e=!c[a2]&&!c[bJ]||c.pin&&c.day===(v-c[aw])/60/24
return c[av]&&e&&v<E&&v<I&&null==c[a1]?qe(c,v,v):qe(c,v,W.before,c[a1]===t)}const R=Math.min(I,E,1440*(Math[aV](v/1440)+1))
if(h&&(!T||S[a4]||c.resume))return{}
if(null!=c[a1]||v>=I)return bB!==e.by||u?{}:(y!==t+bp&&await Q(game,am,t+bp),et(c,v,I,R,null,null))
if(c.shortTurn===t)return bB===e.by?{held:1}:a5===e.by?{held:1,step:ue}:{}
if(W&&v<W.at)return{}
const B=C(_.notes)
if(B[b2][ab])return{}
const A=s[bb]||[],z=e=>(A[ab]&&(e[bj]="Incapacitated at sea: "+A[ba](bz)+". Each day without food or water costs Health and a death roll. "+e[bj]),e)
if(E<=v||v<E-1440)return{}
const H=[c[bK],c[aw],u?u.watch:Xe(c),u?u.id:I,_[aa],$[aa]][ba](bp),K=s[am]||"",V=K.indexOf(bp),Z=f?+K[ay](0,V):t
if(f&&K[ay](V+1)!==H)return{}
const G=await Je(game,c,v,s,$,e.by,Z)
if(aO===e.by)return{eligible:!1!==G,manual:!!u,key:H,now:v}
if(!1===G)return p("Another choice is open. Answer it, or ask for a new sailing card.")
if(h){if($[bm]?.[bU]?.[ad]("passage:"+Z))return p("Already pressed. Say Continue.")
const n=f?K:t+bp+H
if(n!==K&&await Q(game,am,n),u)return f||cU===e.by?{passage:{key:$e(u),update_key:G,turn:Z}}:ct(game,G)
const a=et(c,v,I,R,n,G)
return a.passage[bK]=Z,a5===e.by&&(a[bj]="End the reply at the sailing card."),a}if(!D){const e=qe(c,v,v)
return L&&T&&!S[a4]&&!s[am]?.[al](t+bp)&&(e.progress=!0,e[bj]+=cR+r+" for its card."),z(e)}const U=c[aZ]&&"on the island"!==c[aZ].how?Math.max(v,c[aw]+Math.ceil(30*c[cC])):1/0,J=!c[bi]||ot(S,c[bi],U)?U:1/0,Y=Math.min(R,J)
Y===J&&(c[a1]=t)
const ee=qe(c,Y,v,Y===J),te=(_[aW]?.[ab]||0)+ce(B)
return T&&!S[a4]&&c[ap]&&c[bT]&&c[ai]&&Ve(c[bT])!==Ve(c[ai])&&null==c[bh]&&!c[bZ]&&Math[aV](Y/1440)===Math[aV](c[aw]/1440)&&Y<I&&Y<J&&!B[c$][ab]&&te&&O(_)[cg]>=te&&O(_)[a7]>=te&&!s[a0]&&!Object[b6](s[aN]||{})[aI](e=>e?.[bK]>=c[bK])&&(c[bZ]=t,ee[bj]+=" Then run World Update with no input for its card."),c[bY]={speech:L[bK],reply:t,before:v,at:Y},await((game,e,t)=>X(game,"jobs",ag,t))(game,0,c),Y>v&&await game.currentState.update({time:ve(Y)}),z(ee)}const nt=[.785,.38],at=(e,t)=>{const{x:n,y:a}=xe(e,t)
return[n,a]},rt=(e,t)=>cS===t?e.limit-e.out:e.out+(bf===t?e[bx]:e.span-e[bx])
async function it(game,e){const t=await h(game),n=e.map(t)[ah](e=>az===e?.sea&&![e.key,...e[b9]][aI](e=>[aA,"shell-town"][ad](c(e)))&&!e.tags[aI](e=>aj===e||cl===e))
return(n[ab]?await game.files("Location").getMany(n.map(e=>e[ax])):[])[ah](e=>b(e)&&["Town","Kingdom","Village","Port","Island","City"][ad](e.type))}const ot=(e,t,n)=>{const a=e[a9][aG](e=>"Next canon event"===e[ax])?.[a$][aG](e=>"Dangers"===e[aH])?.items
return a?.[aI](e=>{const a=String(e[bP]||"")[aE](bp)
return a[ab]>=7&&a[ay](0,3)[ba](bp)===t&&("faction"===a[3]||Number(a[3])>=Math[aV](n/1440))})},st="M94,7 119,18 154,20 158,29 144,43 166,51 177,49 177,40 167,32 174,43 166,32 165,16 175,4 188,0 96,0 94,7ZM226,4 222,11 234,3 222,11 222,13 230,6 237,12 235,15 238,18 247,16 251,21 241,35 225,45 211,46 213,57 230,73 230,62 237,55 244,60 255,57 253,48 258,43 269,40 274,33 302,49 304,62 296,71 296,87 288,95 280,99 279,104 263,119 263,129 277,124 284,128 282,134 272,143 274,159 261,175 251,177 244,186 230,190 216,198 219,219 215,224 204,218 198,227 189,231 178,246 153,256 320,256 320,0 221,0 226,4ZM23,57 14,58 0,71 0,79 3,82 0,91 0,183 9,176 19,176 25,181 31,181 42,173 50,176 59,162 56,153 56,118 75,104 75,98 67,86 70,76 61,73 56,62 34,46 23,57ZM86,126 81,140 87,138 94,145 94,151 106,156 109,154 122,156 127,148 136,145 139,137 125,123 119,112 111,107 106,107 86,126ZM139,256 119,236 116,245 107,255 94,256 139,256Z"
function lt(e,t){const n=([e,t])=>Math[ci](4e3*(e-.725))+","+Math[ci](3e3*(t-.342)),a=n([t.at.x,t.at.y]),r=[e[bE],e[ai]][aI](e=>aA===l(e))?"Goa Kingdom":"Dawn Island",i=e[a2].map(n)[ba](bo),o="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 256'><defs><pattern id='g' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M40 0H0V40' fill='none' stroke='#6aa4a5' opacity='.45'/></pattern></defs><rect width='320' height='256' fill='#114453'/><rect width='320' height='256' fill='url(#g)'/><path fill='#b9bc82' stroke='#f4dd98' d='"+st+"'/><path d='M"+i+"' stroke='#ffe194' stroke-width='3' stroke-dasharray='5 4' fill='none'/><path d='M"+n(at(e[a2],t[bx]/t.span))+"L"+n(nt)+"' stroke='#a2efe7' stroke-width='2' stroke-dasharray='3 4' fill='none'/><g fill='#f4ca78' stroke='#123343' stroke-width='2'><circle cx='180' cy='24' r='5'/><circle cx='140' cy='231' r='5'/><circle cx='240' cy='114' r='4'/></g><g font-family='sans-serif' font-weight='bold' font-size='14' fill='#fff1cc' stroke='#123343' stroke-width='3' paint-order='stroke'><text x='192' y='24'>"+r+"</text><text x='153' y='236'>Shell Town</text><text x='248' y='118'>East</text><text x='20' y='28'>N ↑</text></g><g transform='translate("+a+")'><circle r='13' fill='#0b2936' stroke='#86fbed' stroke-width='2'/><path d='M-8 4H8L5 8H-5Z' fill='#ffac57'/><path d='M-1 -9V2H-7ZM1 -6L7 2H1Z' fill='#fff9dc'/></g></svg>"
return"data:image/svg+xml,"+encodeURIComponent(o)[aQ](/['()]/g,e=>"%"+e[cd](0).toString(16))}async function ct(game,e){const t=await q(game,!1),n=t.jobs[ag],a=n[aB],i=game.currentTurn+bp,o=await w(game,n[aj]),s={ahead:n[ai],back:n[bE],east:"East waypoint",drift:"Drift"},l=_e(a).map(e=>{const t=Math.min(240,rt(a,e)),n=t%60?t+cT:t/60+" h"
return{heading:e,label:s[e]+aT+(a.lost?"one watch":n)}}),c={ship:n[aj],key:$e(a),options:l,image:a.lost?null:lt(n,a),note:(a[c0]?"Paused":a[cB]?b$:a.lost?"Adrift":a.out?"Off course · retrace to either port":az)+aT+ve(a[a3])+" · Food "+O(o)[cg]+" · Water "+O(o)[a7]}
let d=void 0!==e
if(l[ab]){if(a.lost||(c.note+=aT+Ye(rt(a,bl))+" to "+n[ai]),!d){const{passage:t}=await tt(game,{by:cU,ship:n[aj],turn:game.currentTurn})
e=t?.update_key,d=t}e&&(Object.assign(c,{update_key:e,turn:game.currentTurn}),l[ao](Qe))}return d||t[bS]?.[am]===i||await Q(game,am,i),{helm:c,tell_them:a[c0]?a[c0]+" After the scene, run"+r+" and resolved true.":a[cB]?n[an]?a_+(n[cm]||n[an])+bs+n[aj]+" still the ride. Use Arriving.":"Lost. Run"+r+" and destination naming another real East Blue island.":"Sail keeps time. End the reply at the sailing card. Wait for the player.",...a[cB]&&!a[c0]&&!a.home&&n[an]?{pursuit:a.pursuit,danger:a.island}:{}}}export default defineScript({visibility:"gm",description:"Internal to Sail.",input:{by:{type:"string"},ship:{type:"string"},origin:{type:"string",optional:true},turn:{type:"integer",optional:true},pilot:{type:"string",optional:true},departed:{type:"string",optional:true},resolved:{type:"boolean",optional:true},restock:{type:"object",optional:true},at_sea:{type:"object",optional:true},destinations:{type:"array",optional:true,items:{type:"string"}},nearest:{type:"number",optional:true},around:{type:"string",optional:true},within:{type:"number",optional:true},on_ship:{type:"boolean",optional:true},guide:{type:"string",optional:true},confirmed_course:{type:"object",optional:true},needle:{type:"string",optional:true},say:{type:"string",optional:true},note:{type:"object",optional:true},practice:{type:"object",optional:true},place:{type:"string",optional:true},sea:{type:"boolean",optional:true}},async run(e,{game}){if([cV,bB,a5,co,aO,"wu"][ad](e.by))return tt(game,e)
if("bearing"===e.by)return function(e,t){if(!e)return
const n=t.confirmed_course||{},a=String(n[aM]||"")[cM]()
if("Laugh Tale"===e){const e=(n.readings||[]).map(l)[ah](Boolean)
return void(a&&4===e[ab]&&4===new Set(e)[bW]&&"local_guide"===t[c2]||te(v+"Plot all four distinct deciphered Road Poneglyph readings. Give their sources, the plotted course and guide local_guide."))}"Nakrowa"!==e||a&&!0===n.nakrowa_established||te(v+"Establish Nakrowa in this game and give the crew’s confirmed bearing."),"Yari"===e&&(a&&[cW,"South-East Calm Belt","South Blue"][ad](n[c3])||te(v+"Name the Yari approach actually being sailed and the source of its verified bearing."),cW===n[c3]||String(n.belt_passage||"")[cM]()||te(v+"Give the vessel’s established means of crossing the South-East Calm Belt."))}(e[au],e),{}
if("course"===e.by)return De(game,e[bu],e[au],!1,null,!0)
if("sighting"===e.by)return async function(game,e){const t=await Y(game,ze),n=t?.[e],a=n?.pending
if(!a||n[ap]!==e||a[bK]!==game.currentTurn||!Fe(a.at))return{}
const r=await w(game,{referenceId:e,fileTypeSlug:aj})
return r?.[aa]!==e?{}:{plotted:!!(await He(game,{ship:r[ak],chart:n[av],anchor:a.at,destination:a[au],port:n[bT]},r,0,a[au],a.berth,null,a)).pin}}(game,e[aj])
"sail"!==e.by&&te("Run Sail to plan a crossing.")
const o={pin:()=>async function(game,e){const t=await q(game,!1),a=t?.jobs?.[ag],r=await n(game),i=a&&await w(game,a[aj]),o=i?.[aa],s=Se(r[cn]),l=e[au]
if(!o||null==s||!be(a[aw]))return{warning:Re}
const c=s-a[aw]
if(a[aj]!==e[aj]||a[ap]&&a[ap]!==o||!a[bD]||c!==e[bK]||c<0)return{warning:Re}
const d=l&&r[au]?.[ax]!==l&&await g(game,r,o)&&(await i[cw]()).inside
if(l&&(r[a4]||r[au]?.[ax]!==l&&d?.[ak]!==l))return{warning:Re}
const u=d?.[aa]||aL===r[au]?.[bn]?.[aq]&&r[au][bn][ac]
if(t[bS]?.[ze]?.[o]){const e={...t[bS][ze]}
delete e[o],await async function(game,e){delete e.due
for(const[t,n]of Object[aP](e))n?.[ap]===t&&be(n.minute)&&!n.berth&&!n[a1]&&(null==e.due||n.minute<e.due)&&(e.due=n.minute)
await Q(game,ze,Object.keys(e)[ab]?e:null)}(game,e)}const h=await He(game,a,i,c,l,u)
return l&&a[aB]&&(h.log=function(e,t){const n=e[aB]
if(!n?.autoLeg||!e[an]||e[an]===e[ai])return null
const a=C(t.notes)
if(a[b1].at(-1)!==n.autoLeg)return null
const r=ve(e[aw])+bo+e[bE]+(n.home?" back to ":" adrift to ")+e[an],i=e[aj]+bo+n.autoLeg,o=e[aj]+bo+r
a[b1][a[b1][ab]-1]=r
for(const e of a[b2])e.key===i&&(e.key=o)
return a[bw]=a[bw].map(e=>e[al](i+bC)?o+e[ay](i[ab]):e),N(a)}(a,i)),h}(game,e),dock:()=>async function(game,e){const t={voyage:null,tell_them:"No confirmed voyage is underway."},a=await Y(game,Oe)
if(!a||[a[aj],a[ap],a.land,a[bT],a.target,a[av]?.[ax],a[av]?.ref,a.pin][aI](e=>aF!=typeof e||!e)||!be(a[cn])||!Fe(a.at)||!Fe(a.spot)||await ee(game,ag)||await Y(game,bL))return t
const r=await n(game),i=Se(r[cn])
if(r[a4]||null==i||i<a[cn]||await Y(game,cb)!==a.land)return t
const o=await w(game,{referenceId:a[ap],fileTypeSlug:aj})
if(!o||o[aa]!==a[ap]||o[ak]!==a[aj]||e&&![a[aj],o[cN],a[ap],b(o)][ad](e)||F(r)&&!Z(r,o))return t
const s=r[au]?.[bn],l=(await o[cw]()).inside
if(l&&l[aa]!==a[bT]||!(aL===s?.[aq]&&s[ac]===a[bT]&&r[au][ax]===a.land||l?.[aa]===a[bT]&&await g(game,r,a[ap])))return t
const c=await He(game,a,o,0,a.land,a[bT],a)
return c.warning?{voyage:null,tell_them:Be[cM]()}:(await Q(game,Oe,null),c.pin?{voyage:null,tell_them:"The ship pin is now in port. The voyage is over."}:t)}(game,e[aj]),status:()=>async function(game,e){const a=await n(game),o=await ee(game,ag),c=o&&await w(game,o[aj])
if(!c||o[ap]&&o[ap]!==c[aa])return{pause:"Find the original Ship before resuming the crossing."}
const d=await g(game,a,c[aa]),u=a[a4],h=!u&&d,f=await Ce(game,a)
if(f||a[cs][aI](e=>cp===e.side&&!e.out)||a[a9][aI](e=>bM===e[ax]))return{pause:(f||"Finish the encounter first.")+cH+r+bt}
const p=a[au],m=p?.[bn]?.[aq],y=u&&[o.goal?.[ax],o[ai],o[an]][aI](e=>e&&Ve(e)===Ve(u.to))
if((!u||y)&&!d&&(aj===m||aK===m))return{pause:s+" Resume the crossing only when the crew returns. For a new course, run"+i+bt}
const k=!a[a4]&&aL===m&&t[l(p[ax])]
if(k&&!o[av]){const e=o[bT]||o[bE]!==o[aj]&&o[bE]||"?",t=o[aB]?.lost||o.goal&&o.goal[ax]!==o[ai]
o[av]=(await De(game,e,t?aD:o[ai],!0))[av]}const b=!a[a4]&&Ke(o,a)
if(k&&!b)return{pause:"Check the actual sea chart and ship before continuing."}
const S=ye(c,d),v=b?ye(c,!1,!1)+bo:"",I=Se(a[cn]),M=!be(o[aw]),x="Set the exact scene time"+D+"Ask if unknown. Run"+r+bt,$=!M&&!o[bD]&&o[cE]
if(u&&(!u.to||y||M)&&!Ge(o,a,c,d,$)){if($&&u[bE]&&!Ze(o,u[bE]))return{pause:ke(o[aj],{kind:aw,origin:u[bE],from:o[bE]||o[bT]||""})}
const e=/^with (?:the )?(.+)$/i[ca](u.via)
return $&&!u.ride&&e&&("-"+l(o[aj])).endsWith("-"+l(e[1]))?{pause:S}:{pause:E+"Check the ship, departure port and route before resuming."}}if(null==I)return{pause:v+x}
if(M){if(!h&&!b&&!u)return{pause:S}
const t=Se(e)
if(null==t||t<(o[bh]??0)||t>I||t>o[bY]?.before||t>o[aB]?.[a3]||I<Ue({...o,start:t}))return{pause:v+"Ask when this leg began if unknown. Run"+r+" and departed set to that time"+D+"Respect the elapsed watches and stores already counted."}
o[aw]=t}if(Ue(o)>I)return{pause:v+"The clock predates the saved voyage progress. "+x}
if(b&&o[aB])return{pause:S}
if(o[aB]){const e=await q(game,!1),t=await game.playerCharacter()
if(e.jobs?.[b7]||t&&!1===await Je(game,o,I,e[bS]||{},t,aO))return{pause:"Finish the pending choice first. Run Do First."}}return{aboard:h,sea:!!b,board:S,start:o[aw]}}(game,e.departed),step:()=>async function(game,e,t){const a=await ee(game,ag),i=a?.[aB]
i||te("No crossing by hand is underway.")
const o=await n(game),s=Se(o[cn]),c=await w(game,a[aj]),d=await g(game,o,c?.[aa]),u=ye(c,!1),h=e=>({pause:e}),f=await Ce(game,o)
if(f)return h(f+cH+r+bt)
if(o[a4])return h("End the conflicting journey. "+u)
if(!d)return i[cB]&&!i[c0]&&a[an]&&l(o[au]?.[ax])===l(a[an])?{docked:!0}:h(u)
if(null==s||a[bD]&&s<i[a3])return h("Restore the clock to "+ve(i[a3])+" or later. Run"+r+bt)
if(i[cB]&&i.lost&&!a[an]&&t){const[e]=await it(game,[t])
e&&(a[an]=e[ak],a[cm]=b(e))}const p=await game.playerCharacter(),m=p?.[bm]?.[bU]?.[aG](e=>e[al]("watch:")),y=m?.[ay](m.lastIndexOf(bp)+1),k=m&&p[aa]===i.player&&m==="watch:"+$e(i)+bp+y&&_e(i)[ad](y)&&a[bD]&&s===i[a3]
return i[cB]||(i[a3]=s),i[c0]&&e&&i[a1]<game.currentTurn&&(i[c0]=null),k&&(function(e,t,n){const a=!e[aZ]||bl!==t&&"drift"!==t?1/0:e.out+Math.ceil(e.span/2)-e[bx],r=a<=Math.min(240,rt(e,t))
e[aZ]&&r&&!ot(n,e[bi],e[a3]+a)&&(e[aZ]=null)
const i=Math.min(240,rt(e,t),e[aZ]?a:240)
if(cS===t)e.out+=i
else{const n=Math.min(i,e.out)
e.out-=n,e[bx]+=(bf===t?-1:1)*(i-n),e.home=bf===t}e.watch++,e[a3]+=i,e[cB]=!e.out&&(e.home?0===e[bx]:e[bx]===e.span)}(i,y,o),i[aZ]&&i[bx]>=i.span/2&&(i[c0]="Play the encounter at sea. "+i[aZ],i[aZ]=null,i[a1]=game.currentTurn)),i[cB]&&i.island&&!ot(o,i[bi],Math.max(s,i[a3]))&&(i.island=null),((e,t)=>{if(t.lost)return void(e[a2]&&(t.at=xe(e[a2],t[bx]/t.span)))
const[n,a]=at(e[a2],t[bx]/t.span)
t.limit=Math.max(1,Math[ci](t.span*Ie([n,a],nt)/Me(e[a2])[cu]((e,t)=>e+t))),t.at=xe([[n,a],nt],t.out/t.limit)})(a,i),!i.lost&&i[cB]&&i.home&&(a[an]=a[bE],a[cm]=await S(game,a[bE])),a[cC]=(i[a3]-a[aw]+rt(i,i.home?bf:bl))/60,{voyage:a,order:m||null,time:k?ve(i[a3]):null}}(game,e.resolved,e[au]),report:()=>ct(game),lost:async()=>({ports:(await it(game,e[bN]||[])).map(e=>e[ak])})}[e.pilot]
if(o)return o()
if(e.at_sea)return async function({ship:e,extra_mouths:t,day:a,ms:r,elapsedDays:o,cook:s,stopOnShortage:l,crew:c},game){const d=Date.now(),u=Math.min(2e3,r||2e3),h=await n(game),f=a||o?[]:String(await Y(game,b8)||"")[aE](bp),p=e&&a?null:await Y(game,x)
e||(e=p||f[0]||c),e||te(await he(""))
const g=await w(game,e)
g||te(await he(e))
const y=C(g.notes)
let k=o?F(h):Z(h,g)
o&&k&&!H(k,g)&&(await m(game,h,g),k=F(await n(game)))
const b=await async function(e,t,n,game){const a=(e[aW]||[]).map(e=>e&&ne(e[a6]))[ah](Boolean),r={}
let i=""
if(n.other[ad](aU))return{names:a,changes:r,note:i}
if(!a[ab]){const e=function(e){const t=e&&e[a$][aG](e=>aR===e.kind&&ar===e[aH]),n=t&&t[aP]||[],a=new Set,r=[]
for(const e of n){const t=e.ref&&e.ref[ax]
if(!t||a.has(t[af]()))continue
a.add(t[af]())
const n=(e[a$]||[])[aG](e=>bP===e.kind&&bR===e[aH])
r[ao]({name:t,role:j(n&&n[bP])})}return r}(t)
if(!e[ab])return{names:a,changes:r,note:i}
const n=await game.files("Character").getMany(e.map(e=>e[ax])),o=[]
r[aW]=[],e[cy]((e,t)=>{a[ao](e[ax]),n[t]?r[aW][ao]({character:n[t],role:e.role||"Deckhand"}):o[ao](e[ax])}),o[ab]&&(i=" Count "+o[ba](bz)+" in extra_mouths on later days while aboard (no Character file).")}return n.other[ao](aU),r.notes=N(n),{names:a,changes:r,note:i}}(g,k,y,game),S=e=>/^Day \d+$/[cQ](String(e||""))?Number(String(e)[ay](4)):null,I=_(a||h[cn]&&(h[cn][aH]||h[cn])||""),M=S(I),T=f[0]&&f[0][af]()===g[ak][af]()&&/^\d+$/[cQ](f[2]||"")?Number(f[2]):null,P=[]
if(o)P[ao](...o[ah](e=>!y[bc][ad](e)))
else if(a)null==M&&te(v+'Run Sail again with day: "Day <N>".'),y[bc][ad](I)?y[b2][ab]||te(I+" has already been counted for "+g[ak]+": its Food and Water are taken. Nothing was changed."):P[ao](I)
else if(null!=M&&null!=T){const e=Math.max(T,...y[bc].map(S)[ah](e=>null!=e&&e<=M))
for(let t=e+1;t<=M&&P[ab]<7;t++)P[ao](cO+t)}const D=a?null:P[ab]?S(P[P[ab]-1]):M,E=null!=T&&null!=D&&D>T
if(E&&await Q(game,b8,((e,t,n)=>e+bp+(t||"")+bp+(n??""))(f[0],f[1],D)),!P[ab]&&!y[b2][ab]&&E)return{run_again:null,next_call:null,ship:g[ak],days:null,crew:null,tell_them:g[ak]+"'s days at sea are played up to Day "+D+". Nothing else was changed."}
if(!P[ab]&&!y[b2][ab]){if(p&&await $(game,null),o)return{}
te(v+g[ak]+" has no day at sea due and no sheet to write. To sail, run"+i+bt)}const W=new Set,B=[]
for(const e of b.names){const t=L(e)
t&&!W.has(t)&&(W.add(t),B[ao](e))}const A=t??ce(y),z=B[ab]+A
P[ab]&&!z&&te("Nobody is aboard "+g[ak]+". Run Sail with destination and aboard: [<everyone aboard>].")
const K=O(g),V=K[cg],G=K[a7],U=[],q=[]
for(const e of P){K[cg]+=Math.min(s||0,z)
for(const t of le(y,B,A,K,e,g[ak]))U[ao](e+bo+t)
if(q[ao](e),l&&U[ab])break}P.splice(q[ab])
const J=P[ab],X={...b.changes}
J?await R(game,g,{food:K[cg]-V,water:K[a7]-G},k,{...X,notes:N(y)}):Object.keys(X)[ab]&&await g[bG](X)
const ee=[],ae={rolls:[],up:[],down:[],dead:[]},re=y[b2][ab]?await async function(game,e,t,n,a,r,i){const o=t[b2][ay]()
let s=0
for(let l=0;l<o[ab]&&l<8&&Date.now()-n+s<a;l++){const n=Date.now(),a=o[l],c=e=>!(e.key===a.key&&String(e[ax])[af]()===String(a[ax])[af]()),d=n=>(t[b2]=t[b2][ah](n),e[bG]({notes:N(t)})),u=await game.files("Character").get(a[ax])
if(!u){r[ao](a[ax]+": no Character file, skipped"),await d(c)
continue}const h=u[ak]
if(a.key){const n=String(a.key)[al](e[ak]+bo)?String(a.key)[ay](e[ak][ab]+1):null
if(null==n||!t[bc][ad](n)&&!t[b1][ad](n)){r[ao](h+": "+a.key+" is not a day or leg on the "+e[ak]+"'s notes, skipped"),await d(e=>e!==a)
continue}}const f=a.key?a.key+bC+h:null
if(f&&t[bw][ad](f)){r[ao](h+": already written for "+a.key+", skipped"),t[b2][aI](e=>!c(e))&&await d(c)
continue}const p=await ie(u,a,i.rolls)
p&&r[ao](p),i.up[ao](h),i.down=i.down[ah](e=>e!==h),a.down&&i.down[ao](h),a[bq]&&i[bq][ao](L(h)),f&&t[bw][ao](f),t[b2]=t[b2][ah](c),await e[bG]({notes:N(t),...a[bq]&&{aboard:(e[aW]||[])[ah](e=>L(ne(e[a6]))!==L(h))}}),s=Math.max(s,Date.now()-n)}return t[b2][ab]}(game,g,y,d,u,ee,ae):0,oe=ae.up[ab]?await se(game,e=>e[ah](e=>!ae.up[ad](e))[b3](ae.down)):[];(re||p||ee[ab])&&await $(game,re?g[ak]:null)
const de=[]
J&&K[cg]<2*z&&de[ao]("Food "+K[cg]+bO),J&&K[a7]<2*z&&de[ao]("Water "+K[a7]+bO)
const fe=[]
J&&fe[ao](g[ak]+bz+P[ba](bz)+" at sea: "+z+" aboard"+(U[ab]?"":" ate and drank")+"; Food "+K[cg]+cX+K[a7]+" left."+(U[ab]?" Went without: "+U[ba](bz)+bt:"")+(de[ab]?" Low: "+de[ba](bz)+bt:"")),ee[ab]&&fe[ao]("Sheets: "+ee[ba]("; ")+bt),fe[ao](...ae.rolls)
const pe=B[ah](e=>!ae[bq][ad](L(e)))[ab],me=ae[bq][ab]>0&&!pe&&!A,ge=!re&&!me&&oe[ab]>0&&oe[ab]>=pe
ge&&fe[ao]("Everyone aboard has collapsed: the ship drifts.")
const we=me?"Nobody aboard is left alive: the voyage ends. Play the scene.":U[ab]?ge?"Play what finds the ship. If it brings food or water, run Sail with restock.":ue:null
return re&&fe[ao](re+" sheet"+(re>1?"s":"")+" still to write."),{run_again:re?"Run Sail again with no input ("+re+" sheet"+(re>1?"s":"")+" left). If this turn has no script runs left, run it next turn.":null,next_call:null,ship:g[ak],days:J?P:null,day:J?P[J-1]:null,aboard:J?z:null,food:J?V+" -> "+K[cg]:null,water:J?G+" -> "+K[a7]:null,went_without:U[ab]?U:null,low_stock:de[ab]?de:null,crew:ee[ab]?ee:null,step:we,...me&&{lost:me},tell_them:fe[ba](bo)+b.note}}({...e.at_sea,ship:e[aj]},game)
if(e.restock)return async function(game,e,{food:t=0,water:a=0,source:r,fed:i,again:o}){const s=await n(game),l=await w(game,i?(await ee(game,ag))?.[aj]||"":e)
if(i?!l||!await g(game,s,l[aa]):!l&&te(await he(e)))return{}
const c=game.currentTurn,d=String(r)[af](),u=/day \d+/i[ca](s[cn])?.[0]||c,h=!i&&await Y(game,cI)||{},f=h[c]||[],p=h[u]||[]
if(o&&f[b3](p)[ad](d))return{tell_them:"Stores aboard. Play on."}
f[ad](d)&&te(v+"This reply already restocked from "+r+cq)
const{took:m,...y}=await R(game,l,{food:t,water:a},Z(s,l)),k=(l[aW]||[])[ab]+ce(C(l.notes))
return y[cg]>=k&&y[a7]>=k&&await se(game,()=>[]),i||await Q(game,cI,{[u]:[...p,d],[c]:[...f,d]}),{food:y[cg],water:y[a7],took:m,tell_them:l[ak]+" ("+r+"): Food "+y[cg]+cX+y[a7]+cq}}(game,e[aj],e.restock)
const d=e=>({aboard:[],distances:{},roster:"",nearest:[],...e})
if(e.say)return d({note:"noShip"===e.say?await he(e[aj]):fe[e.say]||""})
if(e[cJ]&&e[c2]){const t=ge[e[cJ]]?.[e[c2]]
return t||te(v+("log_pose"===e[c2]?"":"Sailing for "+e[au]+" takes independent directions; guide "+e[c2]+" gives none. ")+we[e[cJ]]),{directions:e[au]+" by "+t+" (guide "+e[c2]+")"}}if(e[cJ])return d({note:we[e[cJ]]||""})
if(e.note)return d({note:ke(e[aj],e.note)})
if(e[au]&&!e[bN]&&!e[cK]){if(e[bu])return{...await De(game,e[bu],e[au],!1,e[aj]),place_id:await S(game,e[au])}
const t=e.sea&&(await h(game))(e[au])?.sea,n=t?await a(game,t):null
return d({place_id:await S(game,e[au]),...n?{sea:{name:n[ak],id:await S(game,n[ak])}}:{}})}const I=e[aj]||!e.on_ship?await w(game,e[aj]):null
if(I||!e[aj]&&e.on_ship||te("Find the vessel and reopen Set sail."),e.practice)return d({training:await de(game,e.practice,I)})
const M=await n(game)
if(e.on_ship)return await m(game,M,I),d()
const{stop:T}=await scripts.shop({crew_ship:!0,ship:I[ak]})
T&&te(T)
const P=await g(game,M,I[aa]),W=e[cK]?[]:await async function(game,e,t){const n=e=>e?.[ac]||e?.[bn]?.[ac]||(aF==typeof e?.[bn]?e[bn]:""),a=y(e,"Party",bV),r=[]
for(const{ref:i,fields:o}of y(e,"Split Party")){const e=n(i)||(i?.[ax]?L(i[ax]):""),s=o?.[aG](e=>"Whereabouts & Task"===e[aH])?.[bP]||""
!e||/^with the party/i[cQ](s)||a[aI](e=>{return t=e.ref,a=i,n(t)&&n(a)?n(t)===n(a):!!t?.[ax]&&l(t[ax])===l(a?.[ax])
var t,a})||await k(game,t,s[aE](aT)[0][aE](bz)[0][cM]())||r[ao]({who:e,name:i[ax]||e})}return r}(game,M,I),B=W.map(e=>e.who),A=(e,t)=>B[ad](e)||B[ad](L(t)),z=function(e,t,n,a){const r=F(e),i=H(r,t)?(r[a$][aG](e=>ar===e[aH])?.[aP]||[])[ah](e=>!a(e.ref?.[ac],e.ref?.[ax])):[],o=new Set(i.map(e=>l(e.ref?.[ax]))),s=e[cs][ah](e=>a6===e[bn]?.[aq]&&!e.out&&cp!==e.side&&cD!==e.hidden?.how&&!a(e[bn][ac],e[ax])),c=new Set(y(e,"Party",bV)[b3](y(e,"Guests aboard")).flatMap(e=>[l(e.ref?.[ax]),e.ref?.[ac]])),d=e=>e[cY]||c.has(l(e[ax]))||c.has(e[bn][ac]),u=s[ah](e=>d(e)&&(n||o.has(l(e[ax]))))
return(u[ab]||i[ab]?u:s[ah](d)).map(e=>({file:e[bn],name:e[ax]}))}(M,I,P,A),K=(I[aW]||[]).flatMap(({character:e,role:t})=>{const n=aF==typeof e?e[aE]("#")[0]:e?.[ac]||e?.slug
return n&&!A(n,ne(e))?[(bA===t?"!":"")+n]:[]}),V=[...new Set(K[b3](z.map(e=>e[bn][ac]||e[ax]),B.map(e=>"~"+e)))].sort()[ba](bp),G=await async function(game,e,t){if(!t[ab])return{}
const n=await f(game,e),a={}
if(!n)return a
for(const e of t){const t=n[aG](e)
if(!t||t.sea!==n[bu].sea)continue
const r=u(n[av],t,n[aG])
if(!r)continue
const i=p(n,r.spot)
if(Number[c1](i)&&i>0){const o=[n[bE].reference,r.reference][ah](Boolean)[ba](" to ")
a[e]={km:Math.max(1,Math[ci](i)),name:t[ax],...o?{reference:o}:{}}}}return a}(game,M,e[bN]||[]),U=e[cK]?await async function(game,e,t,n,a){let r=await f(game,e)
if(!r||/grand line/i[cQ](r[bu].sea))return[]
const i=e=>c((e=>{const t=[]
for(let n=e;n&&!t[ad](n.key);n=r[aG](n[b9][0]))t[ao](n.key)
return t})(e).pop()),o=i(r[bu]),s=new Map,l=new Set([o])
if(n){const e=r[aG](n),t=e&&u(r[av],e,r[aG])
if(!t)return[]
r={...r,from:t},l.add(i(e))}for(const e of[...r[av][cL],...r[av].areas]){const t=e.at||e.center,n=e[bn]&&r[aG](e[bn][ax])
if(!t||!n||n.sea!==r[bu].sea||n.tags[aI](e=>aj===e||cl===e))continue
const a=i(n),o=p(r,t)
l.has(a)||!Number[c1](o)||o<1||s.has(a)&&s.get(a).km<=o||s.set(a,{destination:n[ax],km:Math[ci](o),island:a})}const d=[...s[b6]()].sort((e,t)=>e.km-t.km),h=n?d[ah](e=>e.km<=a):d
return(h[ab]?h:d[ay](0,1))[ay](0,t)}(game,M,e[cK],e.around,e.within||0):[]
return{aboard:z,ashore:B,shore:W.map(e=>e[ax]),distances:G,roster:V,nearest:U,on_deck:P,deck_id:b(I),boarding:ye(I,P),place_id:e[au]?await S(game,e[au]):null}}})

