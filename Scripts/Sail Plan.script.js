// $craft {"referenceId":"01a25133-9e86-74b7-be6b-445ee2f27431","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="length",ac="referenceId",ad="includes",af="toLowerCase",ag="filter",ah="Sail voyage",ai="destination",aj="ship",ak="$name",al="fileTypeSlug",am="startsWith",an="Sailing card",ao="landfall",ap="push",aq="vesselId",ar="Crew & Stations",au="place",av="start",aw="chart",ax="slice",ay="name",az="East Blue",aA="goa-kingdom",aB="manual",aC="Log Pose",aD="Out to sea",aE="Season finale",aF="character",aG="split",aH="label",aI="some",aJ="string",aK="reopen",aL="find",aM="replace",aN="operationAvailability",aO="ship-compartment",aP="location",aQ="source",aR="World departures",aS="eligible",aT="entries",aU="aboard",aV="stopped",aW="records",aX=" · ",aY="LIMIT_EXCEEDED",aZ="scene_state",a$="[aboard manifest reconciled]",a_="floor",a0="Ship pins",a1="links",a2="danger",a3="fields",a4="Set place to ",a5="points",a6="Prisoner",a7="clock",a8="travel",a9="water",ba="join",bb="dawn-island",bc="trackers",bd="Down at sea",bf="file",bg="counted",bh="trainee",bi="back",bj="updateMap",bk="rationStart",bl="updateAsked",bm="dangerKey",bn="tell_them",bo="Course & Destination",bp="ahead",bq="card_marks",br="card",bs=" ",bt="|",bu=".",bv=", ",bw="dead",bx="mentor",bz=" with ",bA="origin",bB="rationDays",bC="written",bD="along",bE=" | ",bF="people",bG="started",bH="from",bI="count",bJ="enemy",bK="update",bL=". Set place to ",bM="The crew is at ",bN="anchor",bO="turn",bP="Voyage underway",bQ="Challenge Meter",bR="destinations",bS=" (under 2 days)",bT="text",bU="Not set",bV="Role & Station",bW="Player faction",bX="marks",bY="port",bZ="size",b$="no water day ",b_="advance",b0="Land in sight",b1="isPlayer",b2="number",b3="Voyage & ETA",b4="sailed",b5="todo",b6="concat",b7="no food day ",b8="Valor combat",b9="values",ca="World update",cb="Landfall due",cc="parents",cd="exec",cf="Known place",cg="width",ch="charCodeAt",ci="Current Sea",cj="food",ck="Cannon Ammo",cl="round",cm="every",cn="hours",co="World offer",cp="compartment",cq="landfallId",cr="time",cs="press",cu="Press told",cv=". Play on.",cw="height",cx="reduce",cy="Condition",cz="flatMap",cA="test",cB="relations",cC="short",cD="stringify",cE="forEach",cF=":",cG="transaction_key",cH="done",cI="unseen",cJ="departure",cK="Sea offer",cL=" Then run",cM="Restocked",cN="needle",cO="nearest",cP="pins",cQ="trim",cR="$slug",cS="Day ",cT="starving",cU=" Run",cV="hidden",cW="east",cX=" min",cY="helm",cZ="continue",c$="passage:",c_="Paradise",c0=", Water ",c1="Unknown",c2="no food",c3="stop",c4="isFinite",c5="guide",c6="yari_approach"
const e={km:1,m:.001,ft:3048e-7,mi:1.609344},t={"east-blue":"East Blue","north-blue":"North Blue","south-blue":"South Blue","west-blue":"West Blue",paradise:"Grand Line Paradise","grand-line-paradise":"Grand Line Paradise","new-world":"Grand Line New World","grand-line-new-world":"Grand Line New World"},n=game=>game.currentState.get(),a=(game,e)=>game.files("Location").get(e),r=" Sail with progress true",i=" Sail with plan true",o=Number.isInteger,s="Boarding at sea keeps the crew at the encounter. Ignore the boarded ship's home dock.",l=e=>String(e||"")[af]().normalize("NFD")[aM](/[\u0300-\u036f'’"]/g,"")[aM](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aM](/^-|-$/g,"")
const c=e=>bb===e?aA:e,d=e=>[e.key,...e[cc][ax]().reverse()]
function u(e,t,n){const a=d(t)
aA===c(t.key)&&a[ap](bb===t.key?aA:bb)
for(const r of a){const a=n(r)?.[ay]||r,i=l(a),o=e=>e[bf]&&(l(e[bf][ay])===i||l(e[bf][ay])===r),s=e[cP][aL](o),c=s?.at||e.areas[aL](o)?.center
if(c)return{spot:c,reference:r===t.key?"":a}}return null}const h=async game=>function(e){const n=new Map,a=new Map
for(const r of e)for(const e of String(r?.content||"")[aG]("\n")){if(!e[am]("- place | "))continue
const[,r,i,o,,,s]=e[aG](bE),c=/^(.*?) \[([^\]]+)\]$/[cd](r||""),d=o?.[aG](bs)[aL](e=>Object.hasOwn(t,e))||o?.[aG](bs)[ad]("blues")&&l(s?.[aG](";")[0])
if(!c||!Object.hasOwn(t,d))continue
const u={name:c[1],key:c[2],parents:(i||"")[aG](";")[ag](Boolean),sea:t[d],tags:(o||"")[aG](bs)}
n.set(u.key,u)
for(const e of[u[ay],...(s||"")[aG](";")][ag](Boolean).map(l))a.has(e)?a.get(e)!==u&&a.set(e,null):a.set(e,u)}return e=>{return t=l(e),n.get(t)||a.get(t)||(e=>{if(e[ab]<6)return null
const t=new Set([...n,...a][ag](([t,n])=>n&&((e,t)=>{if(Math.abs(e[ab]-t[ab])>1)return!1
let n=0,a=0,r=0
for(;n<e[ab]&&a<t[ab];)if(e[n]!==t[a]){if(++r>1)return!1
e[ab]>t[ab]?n++:(t[ab]>e[ab]||n++,a++)}else n++,a++
return r+(e[ab]-n)+(t[ab]-a)<=1})(e,t)).map(([,e])=>e))
return 1===t[bZ]?[...t][0]:null})(t)
var t}}(await game.files("Lore").getMany(["Index - Places 1","Index - Places 2"]))
async function f(game,n){const r=await h(game)
let i=null
const o=()=>ne(game,cf)
Z(n)&&(i=r(await o())),i||(i=r(n[au]?.[ay]))
const s=t[l(n[au]?.[ay])]
if(i||(i=r(await o())),!i&&!s)return null
const c=await a(game,s||i.sea),d=c&&await c.map(),f=e[d?.[bZ]?.unit]
if(!(d?.ownMap&&f&&d[bZ][cg]>0&&d[bZ][cw]>0))return null
const p=!n.map?.isParentMap&&l(n.map?.[ay])===l(n[au]?.[ay])&&n.map?.grid,m=s&&p?.columns&&p?.rows&&/^([A-Z]+)(\d+)/[cd](n[bF]?.[aL](e=>e[b1])?.square||""),y=p?.square?.value*e[p?.square?.unit]/f,k=(e,t,n)=>y>0?(e-.5)*y/n:(e-.5)/t,b=await re(game,ah),S=xe(n[cr]),v=b?.[bG]&&b[aw]?.ref===c[aa]&&b[a5]?.[ab]>1&&null!=S&&Me(b[av])&&S>=b[av]&&await g(game,n,(await w(game,b[aj]))?.[aa])?{spot:Be(b,(S-b[av])/60),reference:"Current position"}:m?{spot:{x:k([...m[1]][cx]((e,t)=>26*e+t[ch](0)-64,0),p.columns,d[bZ][cg]),y:k(Number(m[2]),p.rows,d[bZ][cw])},reference:""}:!i||s&&i.sea!==s?null:u(d,i,r)
return i=i?s&&i.sea!==s?{...i,sea:s}:i:{name:n[au][ay],key:l(s),parents:[],sea:s,tags:[]},v?{origin:i,chart:d,scale:f,from:v,find:r}:null}const p=(e,t)=>e.scale*Math.hypot((t.x-e[bH].spot.x)*e[aw][bZ][cg],(t.y-e[bH].spot.y)*e[aw][bZ][cw])
async function m(game,e,t){const n=K(e),a=(await re(game,ah))?.[aj]
if(a&&l(a)!==l(t?.[ak])&&ie("The crew sails "+a+" until this voyage ends. Nothing was changed."),!t&&!n)return
const r=(e,t)=>({kind:bT,label:e,text:t}),i=(e,t,n)=>({kind:bI,label:e,value:t,min:0,start:0,display:b2,...n?{tone:n}:{}}),o=(e,t,n)=>({kind:aW,label:e,entries:[],each:[r(t,n)]}),s=F(t),c=[t&&q(n,t),...V(n)].map(e=>e?.[a3]?.[aL](e=>aC===e[aH])?.[bT])[aL](e=>e&&bU!==e)||await ne(game,aC)
await ae(game,aC,t?null:c)
const d={kind:aW,label:"Vessel",entries:[],each:[r(cy,c1),r(aC,bU)],...n?.[a3][aL](H)},u=[t?G([d],t)[0]:{...d,entries:[]},o(ci,"Sea & Weather","Calm seas, clear skies"),r(bo,"In port"),r(b3,"Moored"),i("Food",s[cj],"good"),i("Water",s[a9],"good"),i(ck,s.ammo),o(ar,bV,"Deckhand — Main Deck")]
t&&(u[0][aT][0][a3]=[...u[0][aT][0][a3][ag](e=>aC!==e[aH]),r(aC,c||bU)])
const h=(n?.[a3]||[])[ag](e=>!H(e))[ax](0,7),f=e=>h[aL](t=>t[aH]===e),p=[ar,bo,b3,"Food","Water",ci,ck][ag](e=>!f(e))[ax](0,7-h[ab]),m=u[ag](e=>H(e)||f(e[aH])||p[ad](e[aH])).map(e=>{const t=f(e[aH])
return t?bI===t.kind&&bI===e.kind?{...t,value:e.value}:t:e}),{name:g,...w}=n||{lasts:"game"}
await game.currentState.update({trackers:{"On Ship":{...w,fields:[...m,...h[ag](e=>!u[aI](t=>t[aH]===e[aH]))]}}})}const g=async(game,e,t)=>!!t&&(await X(game,e))?.[ac]===t,w=(game,e)=>game.files("Ship").get(e),y=(e,t,n)=>(e[bc][aL](e=>e[ay]===t)?.[a3]||[])[cz](e=>aW===e.kind&&e[aH]!==n&&e[aT]||[])
async function k(game,e,t){const n=e=>e?.[ac]||e?.[bf]?.[ac]||(aJ==typeof e?.[bf]?e[bf]:""),a=y(e,"Party",bW),r=[]
for(const{ref:i,fields:o}of y(e,"Split Party")){const e=n(i)||(i?.[ay]?W(i[ay]):""),s=o?.[aL](e=>"Whereabouts & Task"===e[aH])?.[bT]||""
!e||/^with the party/i[cA](s)||a[aI](e=>{return t=e.ref,a=i,n(t)&&n(a)?n(t)===n(a):!!t?.[ay]&&l(t[ay])===l(a?.[ay])
var t,a})||await b(game,t,s[aG](aX)[0][aG](bv)[0][cQ]())||r[ap]({who:e,name:i[ay]||e})}return r}async function b(game,e,t){if(!e||!t)return!1
const n="object"==typeof t?t:null,a=n?.[al],r=n?.[ac],i=String((n?n[ay]:t)||"")[cQ]()[af](),o=[e[ak],e[cR]][aI](e=>e&&String(e)[af]()===i)
if(aj===a)return r?r===e[aa]:o
if(!a&&o)return!0
try{if(!a||aO===a){const t=await game.files("Ship Compartment").get(n||i)
if(t)return t[aj]?.[ac]===e[aa]}if(a&&aP!==a)return!1
const t=await game.files("Location").get(n||i)
if("Ship"===t?.type)return(t.tags||[])[ad](e[ak])
if("Sea"===t?.type)return(await e[cB]()).inside?.[aa]===t[aa]}catch(e){if(e&&aY===e.code)throw e}return!1}const S=e=>e[aI](e=>bJ===e.side&&!e.out),v=e=>[e?.[ac]||e?.[bf]?.[ac],e?.[ay]&&l(e[ay])][ag](Boolean),I=e=>new Set([...y(e,"Party",bW),...y(e,"Guests aboard")][cz](e=>v(e.ref))),M=e=>e&&e[cR]&&e[aa]?e[cR]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t[ch](e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const r=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)r[e]=0|Math[a_](4294967296*Math.abs(Math.sin(e+1)))
let o=1732584193,s=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=o,n=s,d=l,u=c
for(let o=0;o<64;o++){const s=o>>4,l=0===s?o:1===s?(5*o+1)%16:2===s?(3*o+5)%16:7*o%16,c=u,h=i[4*s+o%4],f=t+(0===s?n&d|~n&u:1===s?n&u|d&~u:2===s?n^d^u:d^(n|~u))+r[o]+a[e+l]|0
u=d,d=n,n=n+(f<<h|f>>>32-h)|0,t=c}o=o+t|0,s=s+n|0,l=l+d|0,c=c+u|0}return[o,s,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[ba](""))[ba]("")}(e[aa])[ax](0,8):null,x=async(game,e)=>{try{const t=e&&await a(game,e)
return t?M(t):null}catch(e){if(e&&aY===e.code)throw e
return null}},$="Nothing was changed. ",_=["Captain","First Mate","Navigator","Cook","Sniper / Gunner","Doctor","Shipwright","Helmsman","Musician","Lookout","Deckhand","Officer","Passenger","Prisoner"],T=/^\[sheet to write: (.*) \| (.*) \| (\d+),(\d+),(\d+),([01]),([01])\]$/,C="Sheets due",P=(game,e)=>ae(game,C,e||null)
function N(e){const t=/day\s*(\d+)/i[cd](String(e||""))
return t?cS+Number(t[1]):String(e||"")[cQ]()}function j(e){const t={other:[],sailed:[],counted:[],short:[],written:[],todo:[]}
for(const n of String(e||"")[aG]("\n")){const e=n[cQ]()
let a=/^\[sailed: (.*)\]$/[cd](e)
a?t[b4][ap](a[1]):(a=/^\[supplies counted: (.*)\]$/[cd](e),a?t[bg][ap](N(a[1])):(a=/^\[short of rations: (.*)\]$/[cd](e),a?t[cC]=a[1][aG](",").map(e=>e[cQ]())[ag](Boolean):(a=/^\[sheet written: (.*)\]$/[cd](e),a?t[bC][ap](a[1]):(a=T[cd](e),a?t[b5][ap]({key:a[1],name:a[2],days:Number(a[3]),no_food:Number(a[4]),no_water:Number(a[5]),heal:"1"===a[6],lift:"1"===a[7]}):t.other[ap](n)))))}return t}const L=e=>"[sheet to write: "+e.key+bE+e[ay]+bE+[e.days||0,e.no_food||0,e.no_water||0,e.heal?1:0,e.lift?1:0][ba](",")+"]"
function D(e){const t=e.other[ax](),n=e[b4][ax](-5),a=e[bg][ax](-10)
for(;t[ab]&&!t[t[ab]-1][cQ]();)t.pop()
for(const e of n)t[ap]("[sailed: "+e+"]")
for(const e of a)t[ap]("[supplies counted: "+e+"]")
e[cC][ab]&&t[ap]("[short of rations: "+e[cC][ba](bv)+"]")
for(const n of e[b5])t[ap](L(n))
const r=a[b6](n)
for(const n of e[bC][ag](e=>{const t=e[aG](bE)[0]
return r[aI](e=>t.endsWith(bs+e))}))t[ap]("[sheet written: "+n+"]")
return t[ba]("\n")}function E(e){const t=String(e||"")[aG](/\s[—–-]\s/)[0][cQ]()[af]()
return t&&(_[aL](e=>e[af]()===t)||_[aL](e=>e[af]()[aG](" / ")[ad](t)))||null}const W=e=>String(e||"")[af]()[aM](/['’"]/g,"")[aM](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aM](/^-|-$/g,""),A=/^\[nameless aboard: (\d+)\]$/,O=" in Day N, HH:MM format. ",B="The course does not match the saved voyage. ",R={food:"Food",water:"Water",ammo:"Cannon Ammo"},F=e=>{const t=e?.supplies||{},n={}
for(const e in R)n[e]=Math.max(0,Math[a_](t[e]||0))
return n}
async function z(game,e,t,n,a){const r=F(e),i={},o={}
for(const e in r)i[e]=Math.max(0,r[e]+Math[a_](t[e]||0)),o[e]=r[e]-i[e]
return await e[bK]({...a,supplies:{...e.supplies,...i}}),n&&await U(game,n,((e,t)=>e.map(e=>{const n=bI===e.kind&&Object.keys(R)[aL](n=>R[n]===e[aH]&&null!=t[n])
return n?{...e,value:t[n]}:e}))(n[a3],i),e),{...i,took:o}}const H=e=>aW===e.kind&&"Vessel"===e[aH],K=e=>e[bc][aL](e=>"On Ship"===e[ay]),V=e=>e?.[a3]?.[aL](H)?.[aT]||[],Z=e=>[aj,aO][ad](e[au]?.[bf]?.[al]),q=(e,t)=>{const n=V(e)
return n[aL](e=>e.ref?.[ac]===t[aa])||n[aL](e=>!e.ref?.[ac]&&[t[ak],t[cR]][aI](t=>String(t)[af]()===String(e.ref?.[ay])[af]()))},G=(e,t)=>e.map(e=>{const n=H(e)&&(q({fields:[e]},t)||{fields:[{kind:bT,label:cy,text:t.condition||c1}]})
return n?{...e,entries:[{fields:[],...n,ref:n.ref?.[ay]?n.ref:{fileTypeSlug:aj,name:t[ak],referenceId:t[aa]}}]}:e}),U=(game,e,t,n)=>{const{name:a,...r}=e
return q(e,n)&&game.currentState.update({trackers:{"On Ship":{...r,fields:G(t,n)}}})},J=(e,t)=>{const n=K(e)
return!n||!q(n,t)&&V(n)[aI](e=>e.ref?.[ay])?null:n},X=async(game,e)=>{const t=e[au]?.[bf]
return Z(e)?aj===t[al]?t:(await game.files("Ship Compartment").get(t))?.ship:null},Y="Script Memory",Q=async(game,e)=>await game.files(Y).get(Y)||(e?await game.files(Y).create({name:Y,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),ee=async(game,e,t)=>{const n=await Q(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[cD](a))}
async function te(game,e,t,n){const a=await Q(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bK]({[e]:r})}const ne=(game,e)=>ee(game,bX,e),ae=(game,e,t)=>te(game,bX,e,t),re=(game,e)=>ee(game,"jobs",e),ie=e=>{throw new Error(e)},oe=e=>e?aJ==typeof e?e[aG]("#")[0]:e[ak]||e.slug||e[ac]||null:null,se=(e,t)=>+(e.map(e=>new RegExp("^"+t+": day (\\d+)$","i")[cd](e))[aL](Boolean)?.[1]||0),le=(e,t)=>e[ag](e=>!t[aI](t=>String(e)[af]()[am](t)))
async function ce(e,t,n){if(bw===e[aN]||bw===e.vital_status)return null
let a=(e.conditions||[])[ax](),r=e.hp||0,i=e.stamina||0
const o=e.health_increment||0,s=e.stamina_increment||0,l=[],c={},d=e.max_hp||0,u=Math.max(0,t.days||0),h=Math.min(u,Math.max(0,t.no_food||0)),f=Math.min(u,Math.max(0,t.no_water||0))
for(let p=1;p<=u&&!c[aN];p++){const m=p<=u-h,g=p<=u-f
let w=se(a,"No Food"),y=0,k=""
const b=se(a,"No Water"),S=w||b
m?(w&&l[ap]("eats again: Hungry ends"+(w>=3?", Starving ends after a night's rest":"")),a=le(a,[c2,"hungry"]),w>=3&&(a=le(a,[cT]),a[ap]("Starving (until a night's rest)"))):(w+=1,a=le(a,[c2,"hungry",cT]),a[ap]("No Food: day "+w),w>=3?(a[ap]("Starving"),y=o,k="Hunger",l[ap](b7+w+": Starving, -"+o+" HP")):(a[ap]("Hungry"),l[ap](b7+w+": Hungry")))
let v=b
a=le(a,["no water","parched"]),g?v&&l[ap]("drinks again: Parched ends"):(v+=1,a[ap]("No Water: day "+v),a[ap]("Parched"),v>=2?(y+=o,k=k?k+" and thirst":"Thirst",i=Math.max(0,i-s),l[ap](b$+v+": -"+o+" HP, -"+s+" Stamina, Valor capped at 0")):l[ap](b$+v+": Parched"))
const I=a[ad](de)
if(y){if(r=Math.max(-d,r-y),r<=0&&!I&&(a[ap](de),l[ap]("collapsed at "+r+" Health: Incapacitated")),r<0){const a=await scripts.fightRoster({by:"f5x",fate:{name:e[ak],after:r,max:d,sheet:e[ak],cause:k}})
n[ap](/ against \d+%: /[cA](a[bT])?a[bT]:k+" at "+r+" Health: "+a[bT]),a[bw]&&(c[aN]=bw,t[bw]=1,r=-d)}}else I&&S&&(a=a[ag](e=>e!==de),r=Math.max(r,o),l[ap]("the collapse ends, Health "+r))}if(t.down=a[ad](de)&&!t[bw],u&&(c.conditions=a,c.hp=r,c.stamina=i),t.heal&&!t[bw]&&b2==typeof e.max_hp&&r<e.max_hp&&o>0){const t=Math.min(e.max_hp,r+o)
l[ap]("the Doctor: +"+(t-r)+" HP"),r=t,c.hp=r}if(t.lift&&!t[bw]){const t=b2==typeof e.max_valor?e.max_valor:10,n=Math.min(t,(e.starting_valor||0)+1);(e.valor||0)<n&&(c.valor=n,l[ap]("high spirits: starts the next fight at +1 Valor"))}return l[ab]&&await e[bK](c),e[ak]+": "+(l[ab]?l[ba]("; "):"nothing to change")}const de="Incapacitated"
async function ue(game,e){const t=await ne(game,bd)||[],n=e(t)
return n[ba]()!==t[ba]()&&await ae(game,bd,n[ab]?n:null),n}function he(e,t,n,a,r,i){const o=t[ab]+n,s=Math.min(a[cj],o),l=Math.min(a[a9],o)
a[cj]-=s,a[a9]-=l
const c=e[cC].map(W),d=[],u=[]
return t[cE]((t,n)=>{const a=n<s,o=n<l
a&&o||(d[ap](String(t)),u[ap](String(t)+(a?"":" (no food)")+(o?"":" (no water)"))),a&&o&&!c[ad](W(t))||e[b5][ap]({name:String(t),key:i+bs+r,days:1,no_food:a?0:1,no_water:o?0:1})}),n&&(s<o||l<o)&&u[ap]("Unlisted aboard: "+Math.min(n,o-s)+" without Food, "+Math.min(n,o-l)+" without Water"),e[bg][ap](r),e[cC]=d,u}const fe=e=>Number(e.other.map(e=>A[cd](e[cQ]()))[aL](Boolean)?.[1]||0)
async function pe(game,e,t){const{sea:n,labels:a}=e,r=(t[aU]||[]).map(({character:e,role:t})=>({key:e,slug:e?.[cR]||e?.slug||W(oe(e)),label:oe(e),role:t}))
let i
const s=l(e[bh]),c=l(e[bx]),d=l(e[aQ]),u=e=>r[aL](t=>a6!==t.role&&(W(t.slug)===W(e)||W(t[aH])===W(e))),h=u(e[bh]),f=u(e[bx])
if(s!==c&&h&&f){const[t,r]=await game.files("Character").getMany([h.key,f.key]),s=e=>{const t=(e&&e.source_mastery||[])[aL](e=>e[aQ]&&[e[aQ].slug,e[aQ][ay],e[aQ]][aI](e=>aJ==typeof e&&l(e)===d))
return t&&t.tier||0},u=t&&t.advancement_history||[],p="trained:"+c+cF+n,m=e=>"train:"+c+cF+d+cF+n+cF+e
if(t&&r)if(u[aI](e=>e[cG]===p))i={done:!1,note:e[bh]+" has already trained with "+e[bx]+" in this sea."}
else if(1!==s(t))i={done:!1,note:e[bh]+"'s "+e[aQ]+" is at Tier "+s(t)+": training at sea only raises Tier 1 to 2."}
else if(s(r)<2)i={done:!1,note:e[bx]+" holds "+e[aQ]+" at Tier "+s(r)+": a mentor needs Tier 2 or more."}
else{const r="train:"+c+cF+d+cF+n+cF,s=new Set(u[ag](e=>String(e[cG]||"")[am](r)).map(e=>e.day)),l=a.map(e=>Number(String(e)[ax](4)))[ag](e=>o(e)&&!s.has(e))[ax](0,Math.max(0,3-s[bZ])),h=l.map(t=>({day:t,kind:"training",label:"Practised "+e[aQ]+bz+e[bx]+" ("+n[aM]("_",bs)+")",transaction_key:m(t)})),f=s[bZ]+l[ab],g=f>=3
g&&l[ab]&&h[ap]({day:l[l[ab]-1],kind:"training-complete",label:e[aQ]+" training with "+e[bx]+" complete",transaction_key:p}),h[ab]&&await t[bK]({advancement_history:u[b6](h)}),i={done:g,days:Math.min(3,f),note:g?"Training complete: "+e[bh]+" may raise "+e[aQ]+" from Tier 1 to 2. Follow Advance Source Mastery (downtime training).":e[bh]+" practises "+e[aQ]+bz+e[bx]+": "+f+" of 3 days."}}else i={done:!1,note:"No training: "+(t?e[bx]:e[bh])+" has no Character file."}}else i={done:!1,note:"No training: trainee and mentor must be two different people aboard."}
return i}const me="Play the crew's response to the shortage. If the crew finds food or water, run Sail with restock.",ge=async e=>$+function(e,t,n){const a=" again with ship",r=String(n||"")[aG](bt)
return(t?"No Ship called "+t+bu:n?"No ship is named.":"No ship is named and the crew has no Ship file on record.")+bs+(n?"Run Sail"+a+": "+(r[1]?"the player's pick of "+r[ba](" or "):n)+bu:"Run Shop with new_ship: name, ship_type, port and crew true. Then run Sail"+a+": <its name>.")}(0,e||"",(await scripts.shop({crew_ship:!0})).ships),we={noPorts:"Sail has no ports to offer from here. Ask which port the player wants to sail to, then run"+i+" and destination."},ye="directions from someone who knows the way ",ke="a guide who knows where Zunesha walks",be={"punk hazard":{eternal_pose:"an Eternal Pose or a course supplied for Punk Hazard",local_guide:ye+"to Punk Hazard"},zou:{eternal_pose:"a Vivre Card leading to someone on Zou",local_guide:ke+", or a sighting of the elephant"}},Se={"punk hazard":"No Log Pose needle leads to Punk Hazard, whatever it has recorded. Sail there by "+ye+"(guide local_guide) or a course supplied by an Eternal Pose (guide eternal_pose).",zou:"Zou moves on Zunesha's back, so no Log Pose can hold a course to it. Follow a Vivre Card (guide eternal_pose), or "+ke+" or a sighting of the elephant (guide local_guide)."},ve=(e,t,n=!0)=>(t?"Stay aboard "+e[ak]+bu:a4+M(e)+". Keep the crew aboard.")+" Leave travel unset."+(n?cU+r+bu:"")
function Ie(e,t){const n=bz+e+" as the ride.",a=": run"+i+" for a voyage from there.",o=e=>"The voyage to "+t.goal+" is closed: the crew "+e+". Nothing was charged. For a new voyage, run"+i+bu,l=t.aim,c="Keep the saved course and clock. "+s
return{going:()=>(t[cV]?"Keep the landfall hidden until land is in sight. ":"")+c,reveal:()=>"The leg is complete and land is in sight: "+t[ao]+bL+t.set+n,landfall:()=>"The leg is complete. "+(t.set?a4+t.set+n:"Use Arriving."),dropped:()=>"The old voyage was never sailed and is dropped.",short:()=>me,redirect:()=>"Course changed. Run Sail with plan false, destination the new port and ship the current vessel. Use the sea chart square or pass km only for a known remaining distance. Start timing here. Ignore any boarded ship's home dock.",pick:()=>"Land in sight. Run"+r+" and destination set to another reachable island in this sea, neither "+t[bY]+" nor "+t[ai]+bu,course:()=>"The crew has changed course. Follow their actual route.",over:()=>"The voyage is over. Open the scene from the actual arrival point.",depart:()=>l+(!1===t.stay?"":" To stay, "+(t[aU]?"go ashore":"play on in port")+bu+(!1!==t.closes&&t.port_hours?" Sail closes the voyage "+t.port_hours+" hours after it began.":"")),lost:()=>"She is lost. Keep the landfall hidden. "+l,sea:()=>"The crew is still at sea. "+t.left+" hours remain. "+l,sight:()=>"The hours are up and land is in sight: "+t[ao]+bL+t.set+bu,ashore:()=>o("is ashore at "+t.here),back:()=>o("is back at "+t[bY]),waited:()=>o("has not left "+t[bY]),early:()=>B+bM+t.here+" already: move the time on by "+(e=>{const t=Math[cl](e)
return 1===t?"1 hour":t<48?t+" hours":Math[cl](t/24*10)/10+" days ("+t+" hours)"})(t.left)+bu,elsewhere:()=>B+bM+t.here+a,start:()=>B+"The journey starts at "+t[bA]+", the voyage at "+t[bH]+a,travel:()=>B+l+" Another port: run"+i+bu}[t.kind]()}const Me=e=>Number.isSafeInteger(e)&&e>=0
function xe(e){const t=e?.[aH]??e,n=aJ==typeof t&&/^\s*day\s+(\d+)(?:\s*[,–—:·|-]\s*|\s+(?:at\s+)?)(\d{1,2}):([0-5]\d)(?:\s*(am|pm))?\s*$/i[cd](t)
if(!n)return null
let a=+n[2]
if(n[4]?!a||a>12:a>23)return null
n[4]&&(a=a%12+("pm"===n[4][af]()?12:0))
const r=60*(24*+n[1]+a)+ +n[3]
return Me(r)?r:null}function $e(e){const t=e%1440,n=Math[a_](t/60)
return cS+Math[a_](e/1440)+bv+(n%12||12)+cF+String(t%60).padStart(2,"0")+bs+(n<12?"am":"pm")}const _e=([e,t],[n,a])=>Math.hypot(e-n,.75*(t-a)),Te=e=>e[ax](1).map((t,n)=>_e(t,e[n]))
function Ce(e,t){const n=Te(e)
let a=n[cx]((e,t)=>e+t,0)*t,r=0
for(;a>n[r]&&r<n[ab]-1;)a-=n[r++]
const[i,o]=e[r],[s,l]=e[r+1],c=a/n[r]
return{x:i+(s-i)*c,y:o+(l-o)*c}}const Pe=e=>[e.id,e.watch,e[a7]][ba](bt),Ne=e=>e[cH]||e[c3]?[]:e.lost?["drift"]:[bp,...e[bD]||e.out?[bi]:[],...e.out<e.limit?[cW]:[]]
async function je(game,e){if(e[bc][aI](e=>b8===e[ay]))return"Finish the fight first."
const t=await re(game,"Fight return"),n=e[au]?.[bf]?.[ac]
return t?.c&&n&&(game.currentTurn||0)-(t.n||0)<=2&&(n===t.at||n===t[bi])?"Run Fight to return to the ship.":""}const Le=[["North Pole",1288,225],["Baratie",4522,9005],["Big Top",5518,6611],["Miss Love Duck",7707,5424],["Dreadnought Sabre",4200,9500],["Shark Superb",5725,3306],["Briking",3695,8324],["World Economic Newspaper headquarters",5160,1350],["16th Branch",6271,3499],["Foosha Village",7852,3389],["Goat Island",7907,5092],["Tequila Wolf",7459,7800],["Conomi Archipelago",5706,2885],["Gecko Archipelago",4731,6428],["Pole Star Archipelago",1389,8145],["Clockwork Island",3363,7809],["Porco Kingdom",1879,4963],["Bulgemore Futuredom",3135,2143],["Frauce Kingdom",4185,3600],["Shimotsuki Village",8443,1541],["Shell Town",7900,4300],["Goa Kingdom",8038,3055],["Rare Animal Island",5629,4892],["Oykot Kingdom",5444,5344],["Kumate Island",7052,5975],["Mirrorball Island",5480,5779],["Organ Archipelago",5458,6334],["Woonan's Island",4158,7909],["Shipbuilding Island",2671,7639],["Warship Island",2028,5588],["Cozia",2287,5367],["Sixis",8739,2441]],De=[[1290,328],[4522,9005],[5543,6643],[7707,5424],[4200,9500,1],[5725,3306],[3695,8324,4,1],[5160,1350],[6218,3373,5],[7818,3489],[7869,4976],[7529,7707],[5740,3137,5],[5078,6300],[1501,8508],[3532,8038,6],[1807,4760],[3213,1910],[3955,3580],[8323,1533],[7600,4190],[7700,3500,9],[5527,4831],[5371,5329],[6913,5817],[5380,5778],[5262,6306],[4221,7846],[2650,7692],[1976,5650],[2312,5439],[8744,2502],[1400,800,0],[2200,4533],[2200,6667,29],[2200,8800],[2600,1333,32],[2600,4533,23],[2600,7200,30],[3e3,4e3,33],[3e3,4533,37],[3e3,6667,23],[3e3,8800,4,28],[3e3,9333,28,35],[3400,3467,32,30,39,18],[3400,5600,23,30],[3400,8800,43,42],[3400,9333,35,4],[3800,1333,7],[3800,1867,7,44],[3800,5600,25,30],[3800,7200,30,27],[4200,1867,22,49],[4200,4533,27,30,5,22,23],[4200,6667,27],[4200,7733,15,27],[4600,2400,7,49],[4600,4533,54],[4600,5600,54,23],[5e3,3467,56],[5e3,4e3,41,40,5,22,59],[5e3,4533,25],[5e3,5600,37,41,53,26],[5400,1867,57,7],[5400,3467,61,5],[5400,5067,22,23],[5400,7200,1,27],[5400,7733,1,27],[5800,1333,19,7],[5800,4533,20,12],[5800,7200,66],[6200,1867,7],[6200,4e3,49,10],[6200,5067,5],[6200,5600,3,70,65,24,73],[6200,6667,70],[6600,2400,71],[6600,2933,7],[6600,3467,69,77],[6600,5067,24],[6600,5600,70,3,24],[6600,6133,70],[7e3,2933],[7e3,4533,5,10,78,79],[7e3,6667,65,11,81],[7400,1867,82],[7400,3467,7,82],[7400,4533,3],[7400,5067,10],[7400,7200,3],[7800,1333,78,76,85,19],[8600,800,90],[9e3,1333,91],[9e3,1867,92],[9e3,4e3,10,31],[5640,6713,67,70,2],[3640,8453,46,6],[6220,3227,76,8],[6275,3247,78,8],[6315,3300,82,98],[7775,5047,3,10],[7475,7580,89,11],[5135,6173,13],[1555,8633,35,14],[1860,4633,37,33,16],[3160,1780,36,17],[3215,1760,49,17],[3270,1780,48,17],[3900,3707,53,18],[7490,4187,88,83,87,20],[7545,4060,83],[7700,3647,20,110,86,21],[5470,4707,69,22],[5275,5400,23],[5315,5200,22],[6820,5893,75,81,24],[5285,5853,114,13,26,25],[5325,5653,113,25],[5165,6380,66,102],[5205,6180,13,26],[4275,7973,1,27],[4125,7773,15,51],[4165,7720,6,27],[2555,7620,41,34,38,28],[2070,5720,30,29],[2365,5313,33,30],[8840,2573,93],[8800,2627,31,126]],Ee=(e,t=De)=>[t[e][0]/1e4,t[e][1]/1e4]
function We(e,t,n){if(!t)return-1
for(const a of d(t)){const t=n.findIndex(([e])=>l(e)===c(a))
if(t<0)continue
const[r,i,o]=n[t],s=e=>l(e[bf]?.[ay])===l(r),d=e[cP]?.[aL](s)?.at||e.areas?.[aL](s)?.center
if(d&&Math.abs(1e4*d.x-i)<=2&&Math.abs(1e4*d.y-o)<=2)return t}return-1}function Ae(e,t,n,a=De,r=Le,i=.75){const o=a.map(()=>[])
if(a[cE]((e,t)=>e[ax](2)[cE](e=>{o[t][ap](e),o[e][ap](t)})),n&&(t=o[e][aL](e=>e>=r[ab])??o[e][0]),null==t||t<0||e===t)return null
const s=new Set([e]),l=[],c=[]
for(l[e]=0;s[bZ];){const e=[...s][cx]((e,t)=>l[e]<l[t]?e:t)
if(e===t){const t=[]
for(let n=e;null!=n;n=c[n])t.unshift(Ee(n,a))
return t}s.delete(e)
for(const t of o[e]){const n=l[e]+Math.hypot(a[e][0]-a[t][0],(a[e][1]-a[t][1])*i);(null==l[t]||n<l[t])&&(l[t]=n,c[t]=e,s.add(t))}}return null}async function Oe(game,e,n,r,i,s){const c=await h(game),d=c(e),u=c(n),f=az,p=(e,t)=>e[aI](([e])=>l(e)===l(t)),m=az===d?.sea||p(Le,e)?{}:await async function(game){const e=await game.files("Lore").get("Script Data - Sea Lanes")
try{const n=JSON.parse(/```json\s*([\s\S]*?)```/[cd](e?.content)[1]),a=(e,t)=>[e,t][cm](e=>o(e)&&e>=0&&e<=1e4)
return Object.fromEntries(Object[aT](n)[ag](([e,{ports:n,lanes:r}])=>Object.hasOwn(t,l(e))&&n[ab]<=r[ab]&&r[ab]<1500&&n[cm](([e,t,n])=>aJ==typeof e&&a(t,n))&&r[cm](([e,t,...n],r)=>a(e,t)&&n[cm](e=>o(e)&&e>=0&&e<r))))}catch(e){}return{}}(game),g={...m,[f]:{ports:Le,lanes:De,width:2e3,height:1500}},y=Object.keys(g)[ag](t=>p(g[t].ports,e)),k=1===y[ab]?y[0]:d?.sea||u?.sea,b=k&&await a(game,"North Blue"===k?"North blue":k),S=M(b),v={chart:S?{id:S,name:b[ak],ref:b[aa]}:null,points:null}
if(!S||r)return v
const I=g[b[ak]]
if(!I)return v
const{ports:x,lanes:$,width:_,height:T}=I,C=await b.map()
if(!(C?.ownMap&&"km"===C[bZ]?.unit&&C[bZ][cg]===_&&Math.abs(C[bZ][cw]-T)<1))return v
const P=(e,n)=>p(x,e)?{key:l(e),parents:[]}:n?.sea===t[l(k)]?n:null,N=i&&await w(game,i),j=N&&(await ne(game,a0))?.[N[aa]],L=We(C,P(e,d),x),D=We(C,P(n,u),x)
if(v[aw].ratio=T/_,s&&(v[aw][cg]=_),j?.sea&&null==j.seen&&j.map===b[ak]&&C[cP][aI](e=>e.id===j.id&&e[bf]?.[ac]===N[aa])&&(await ne(game,Fe))?.[aq]!==N[aa])return{...v,pin:j.id,start:j.at,points:Re(j,$,x,D,aD===n,v[aw].ratio)}
if(L<0)return v
const[E,W]=Ee(L,$)
return{...v,start:{x:E,y:W},points:Ae(L,D,aD===n,$,x,v[aw].ratio)}}function Be(e,t){if(e[aB]?.at||e[bN])return e[aB]?.at||e[bN]
const n=(e[aw]?.ratio||.75)/.75,a=function(e,t){const n=(t||.75)/.75
return 1===n?e:e.map(([e,t])=>[e,t*n])}(e[a5],e[aw]?.ratio),r=Ce(a,Math.min(1,(t||0)/e[cn]))
return r.y/=n,r}function Re(e,t,n,a,r,i){const o=[e.at.x,e.at.y],s=[],l=(e,t)=>Math.hypot(e[0]-t[0],(e[1]-t[1])*i),c=e=>{const c=e!==a||r?Ae(e,a,r,t,n,i):[Ee(e,t)]
c&&(l(o,c[0])>1e-8&&c.unshift(o),c[ab]>1&&s[ap]({path:c,length:c[ax](1)[cx]((e,t,n)=>e+l(c[n],t),0)}))}
for(let e=0;e<t[ab];e++){const n=Ee(e,t)
for(const a of t[e][ax](2)){const r=Ee(a,t)
l(n,o)+l(o,r)-l(n,r)<1e-10&&(c(e),c(a))}}return s.sort((e,t)=>e[ab]-t[ab])[0]?.path||null}const Fe="Pending berth",ze=" The offshore marker could not be updated. Check the ship pin and map locks.",He=ze+" Once unlocked, run"+r+" in this port.",Ke=e=>e&&[e.x,e.y][cm](e=>Number[c4](e)&&e>=0&&e<=1)?{x:e.x,y:e.y}:null
function Ve(e){const t=[...e[cP],...e.areas||[]],n=t[aL](e=>"dock"===e.exit?.kind&&!e.exit[cV])
if(n)return Ke(n.at||n.center)
for(const e of[/\b(berths?|moorings?|docks?|quays?|piers?|jett(?:y|ies)|anchorages?|wharf|wharves)\b/i,/\b(harbou?rs?|port|landing|marina|waterfront)\b/i]){const n=t[aL](t=>!t.exit?.[cV]&&e[cA]([t[ay],t.exit?.[aH],t[bf]?.[ay]][ba](bs))&&!t[bf]?.[al]?.[am](aj)),a=Ke(n?.at||n?.center)
if(a)return a}return null}const Ze="Other ships"
async function qe(game,e,t,n,r,i,o,s){const c=t[aa],d=await ne(game,a0)||{},u=d[c]||s?.[aQ],f={referenceId:c,fileTypeSlug:aj},p=e=>e[bf]?.[ac]===c&&!e.exit,m=!e[aw]?.deck&&e[aw]?.[ay]||az,g=new Map
async function w(e){if(!e)return null
const t=l(e)
if(g.has(t))return g.get(t)
const n=await a(game,e)
if(!n)return null
const r=l(n[ak])
if(g.has(r))return g.get(r)
const i=await n.map()
if(!i?.ownMap)return null
const o={f:n,map:i,links:i[cP][ag](p)}
return g.set(r,o),o}let y,k,b,S,v,I,M=!1
const x=()=>I?{warning:He,pending:I}:{warning:ze}
try{const _=await w(m)
if(s&&(!_||"km"!==_.map[bZ]?.unit||_.map[bZ][cg]!==e[aw][cg]||!(Math.abs(_.map[bZ][cw]-e[aw][cg]*e[aw].ratio)<1)))return x()
if(e[aw]?.ref&&_&&e[aw].ref!==_.f[aa])return o?{}:x()
const T=_?.[a1][aL](t=>t.id===e.pin)
if(o&&(!T||1!==_[a1][ab]||u&&(!u.sea||u.id!==e.pin||u.map!==_.f[ak])||T.at.x!==o.at.x||T.at.y!==o.at.y))return{}
const C=!o&&_?.map[cP][aL](t=>e.pin&&t.id===e.pin&&!t[bf]&&!t.exit&&(t[ay]===e[aj]||t[ay]?.[am](e[aj]+aX)||t[ay]?.[am](e[aj]+" last known · ")))
C&&_[a1][ap](C)
const P=await w(u?.map)
if(s&&u&&(!P||u.ref&&P.f[aa]!==u.ref||!P[a1][aI](e=>e.id===u.id&&["x","y"][cm](t=>Math.abs(e.at[t]-u.at?.[t])<=5001e-8))))return x()
const N=P===_&&u?.sea&&P?.[a1][aI](e=>e.id===u.id)
let j
const L=async()=>j||=await h(game)
async function $(e){const t=(await L())(e)
return[...new Set([e,...(t?.[cc]||[])[ax]().reverse().map(e=>j(e)?.[ay])][ag](Boolean))][ax](0,4)}if(!o&&N&&u.home?.map&&await w(u.home.map),!o&&!N){const K=(await L())(t[cR]),V=new Set([...await $(e[bY]||e[bH]),...K?.[cc]||[]])
K?.tags[ad](aj)&&V.add(K.sea),K?.sea||V.add(az)
for(const Z of V)await w(j(Z)?.[ay]||Z)}if(r)for(const q of await $(r)){const G=await w(q)
if(!G||G===_)continue
const U=Ke(G[a1][0]?.at)||u?.home?.map===G.f[ak]&&Ke(u.home.at)||Ve(G.map)
if(U){y=G,k=U
break}}if(o&&(y?.f[aa]!==o.target||k.x!==o.spot.x||k.y!==o.spot.y))return{}
if(!o&&!s&&r&&i&&y&&T&&Ke(T.at)&&1===_[a1][ab]&&(!u||N&&u.id===T.id)&&[...g[b9]()][cm](e=>e===_||!e[a1][ab])&&(I={ship:e[aj],vesselId:c,pin:T.id,at:Ke(T.at),chart:{name:_.f[ak],ref:_.f[aa]},land:r,port:i,target:y.f[aa],spot:k,time:e[av]+n}),!y&&_){if(y=_,r&&(e.goal||e[cI]||l(r)!==l(e[ai]))){const J=await Oe(game,r,aD)
J[aw]?.ref===_.f[aa]&&(k=Ke(J[av]))}!k&&(e[bN]||e[a5]?.[ab]>1)&&(k=Ke(Be(e,r?e[cn]:n/60))),k||(k=Ke(_[a1][0]?.at))}const D=!k
if(D&&(s||o||!_))return x()
const E=[...g[b9]()]
b=!D&&(y[a1][aL](t=>p(t)&&t.id===e.pin)||y[a1][aL](p)||y[a1][0])
const W=e[aB]?"watch "+(e[aB].watch+1):Math[a_](n/60)+"h"+(n%60?bs+n%60+"m":""),A=s?e[aj]+" last seen · "+$e(s[cr]):r?e[aj]:e[aj]+(e[bN]?" last known":"")+aX+W,O={name:A,at:k,file:f},B=b&&p(b)&&(!s&&r&&y!==_||b[ay]===A&&["x","y"][cm](e=>Math.abs(b.at[e]-k[e])<=5001e-8&&(!u||u.id!==b.id||u.at?.[e]===k[e])))
for(const X of E)if(X[a1][ab]>49||X[a1][aI](e=>(e.locked||X.map[cP][aI](t=>t!==e&&t[ay]===e.id))&&(e!==b||!B)))return x()
if(!B&&!D){const Y=await y.f[bj](b?{pins:{[b.id]:O}}:{add:[{kind:"pin",...O,icon:bN}]}),Q=Y[cP][aL](e=>p(e)&&(b?e.id===b.id:!y.map[cP][aI](t=>t.id===e.id)))
if(!Q){const ee=Y[cP][ag](e=>!y.map[cP][aI](t=>t.id===e.id)),te=ee[0]
return b||1!==ee[ab]||te[bf]||te.exit||te[ay]!==A||te.at.x!==k.x||te.at.y!==k.y||await y.f[bj]({pins:{[te.id]:null}}),x()}b?p(b)||(v=b):S=Q}const R=S||b
for(const re of E){const ie=re[a1][ag](e=>e!==b)
ie[ab]&&await re.f[bj]({pins:Object.fromEntries(ie.map(e=>[e.id,null]))})}if(M=!0,D)return d[c]&&(delete d[c],await ae(game,a0,d)),{}
const F=E[aL](e=>e!==_&&e!==y&&e[a1][aI](p)),z=F?{map:F.f[ak],at:Ke(F[a1][0].at)}:u?.home,H={map:y.f[ak],id:R.id,at:k,sea:!r,...z?{home:z}:{},...s?{ref:y.f[aa],seen:s[cr]}:{}}
return JSON[cD](H)!==JSON[cD](u)&&await ae(game,a0,{...d,[c]:H}),{pin:R.id}}catch(oe){if(M||[aY,"CONFLICT","SERVER_ERROR"][ad](oe?.code))throw oe
return S?await y.f[bj]({pins:{[S.id]:null}}):v&&await y.f[bj]({pins:{[v.id]:{name:v[ay],at:Ke(v.at),file:null}}}),x()}}const Ge=(e,t)=>{const n=t[au],a=e[aw]
return a&&!a.deck&&aP===n?.[bf]?.[al]&&n[ay]===a[ay]&&!!n[bf][ac]&&(a.ref?a.ref===n[bf][ac]:a.id===M({$slug:l(a[ay]),$referenceId:n[bf][ac]}))},Ue=e=>l(String(e||"")[aM](/#[a-f0-9]{8}$/i,"")),Je=(e,t)=>[e[aj],e[bH],e[bY]][aI](e=>e&&Ue(e)===Ue(t))
function Xe(e,t,n,a,r){const i=t[au],o=t[a8]
if(!o)return!!Ge(e,t)||!!e[aw]&&a
if(i&&!a&&!Ge(e,t))return!1
const s=e.goal?.[ay]||e[ai],l=String(o.via||"")[cQ](),c=t=>/#/[cA](t)?t===M(n):Ue(t)===Ue(e[aj])
if(o.ride&&!(o.ride[ac]?o.ride[ac]===n[aa]:c(o.ride[ay]||o.ride)))return!1
const d=/^(?:the\s+)?([^,]+),\s*sailing\b/i[cd](l)
return!(d&&!/^by sea$/i[cA](d[1])&&!c(d[1]))&&!!(d||/^(?:by\s+)?(sea|ship|boat|sail|sailing|sailboat)\b/i[cA](l)||c(l))&&!!s&&Ue(o.to)===Ue(s)&&(Je(e,o[bH])||r&&(!o[bH]||e[cJ].onDeck&&!e[bY]))}const Ye=e=>Math.max(e[av],e[b_]?.at||0,e[aB]?.[a7]||0,e[av]+(e[aB]?0:Math[cl](1440*(e.day||0))),(e[bk]??e[av])+60*(24*(e[bB]||0)-12))
function Qe(e,t,n,a){const i=e[av]+60*e[cn]-t,o=i/60,s=$e(t),l=t-n,c=s+". "+(i?Math[a_](o)+" h"+(i%60?bs+i%60+cX:"")+" left.":"The sailing hours are complete.")
return l||a?{time:s,minutes:l,left:o,progress:!0,day_changed:Math[a_](t/1440)!==Math[a_](n/1440),landfall:!i,tell_them:c+(a?" Stop for the encounter.":"")+cU+r+". Do not advance the clock again."}:{tell_them:c+" Keep the clock still."}}async function et(game,e,t,n,a,r,i=game.currentTurn){const o=Math[a_](t/1440),s=n[ca],l=n[cK],c=a[aZ]?.[bq]||[],d=n[aE],u=!n.Defeat?.gone&&n.Defeat,h=e=>e?.key&&e.key!==s?.key&&!(s?.[bO]>e[bO])&&c[ad]("wu:"+e.key+":yes")
if(h(l)||n["Scene cast"]?.recovery?.hold||n["Defeat update"]||d&&!d[cH]&&!c[ad]("finale:"+d.update_key+":no")||u&&(!u.key||null==u.offered))return!1
const[f,p]=String(n[co]||"")[aG](bt)
if([{turn:u?.offered,key:u?.key},{turn:Number(f),key:"after "+p+" at turn "+f},...Object[b9](n[aR]||{})][aI]((e,t)=>e[bO]&&e.key!==s?.key&&!(s?.[bO]>e[bO])&&!e.key?.[am]("season:")&&(h(e)||(aS!==r||t<2)&&i<=e[bO]+2&&!c[ad]("wu:"+e.key+":no"))))return!1
if(o<=Math[a_](e[av]/1440)||o<=s?.day||e[bl]===i)return null
const m="sea:"+o+cF+e[bO]
return o<=l?.day?l.key===m&&(cs===r?l.at>=tt(e):l.at===t)&&!c[aI](e=>e[am]("wu:"+m+cF))?m:null:[br,cY,aK][ad](r)?(await ae(game,cK,{day:o,at:t,key:m,turn:i}),m):null}const tt=e=>e[aB]?.[a7]??e[b_]?.at??e[av],nt=e=>[e>=60&&Math[a_](e/60)+" h",e%60&&e%60+cX][ag](Boolean)[ba](bs),at={label:"World Update · 1 turn",turn:"Run Do First. Follow the saved choice.",update:!0}
function rt(e,t,n,a,r,i){const o=e[cI]&&!e.goal||e.goal&&e.goal[ay]!==e[ai],s=[(o||Ue(e[bY])!==Ue(e[ai]))&&e[bY],o?aD:e[ai]][ag](Boolean)[ba](" → "),l=a===n?o||e[cI]?"Sail to landfall":"Sail to port":a-t===1440?"Sail one day":"Sail up to "+nt(a-t),c=null!=e[aV],d=n-t,u={label:s,tone:"info",value:t-e[av],max:n-e[av],hideValue:!0,caption:$e(t)+aX+(d?nt(d)+" left":b0)},h=c||!d?[]:[{label:l,turn:"Continue",update:!1}]
i&&h[ap](at)
const f=e.seaRoll&&"Sea roll "+e.seaRoll+" on 1d6",p=(c?[f,e[a2].meet]:[e.checks,!e[bm]&&!e[a2]&&f])[ag](Boolean)[ba](aX)
return{passage:{ship:e[aj],key:r,update_key:i,meter:u,...!c&&e.rolls&&{rolls:e.rolls},note:p,options:h}}}const it=["A asks P something personal.","A tells P what worries them about this voyage.","A tells B a story from long ago and gets part of it wrong.","A and B quarrel over something small, and both want P to settle it.","A tries to teach B something, and it goes badly.","A makes a silly bet with B and pulls P into it.","A has a plan for the next port, and B thinks it is a terrible idea."]
function ot(e,t,n,a){const r=I(e),i=new Set((t[aU]||[])[ag](e=>a6===e.role)[cz](e=>v(e[aF]))[b6](a.map(l)))
return e[bF][ag](e=>!e[b1]&&!e.out&&!e.of&&bJ!==e.side&&!/nse/[cA](e[cV]?.how)&&"monster"!==e[bf]?.[al]&&(n&&"ally"===e.side||v(e)[aI](e=>r.has(e)))&&!v(e)[aI](e=>i.has(e)))}async function st(game,e){const t=game.currentTurn,a=await Q(game,!1),i=a?.jobs||{},s=a?.[bX]||{},c=i[ah]&&{...i[ah]},d=a?.fight?.now,u=c?.[aB],h=cZ!==e.by,f=cs===e.by,p=e=>f?{why:e}:{},m=p("This voyage is over. Play on."),y=s[an],b=[String(s[co])[aG](bt)[0],s.Defeat?.offered,s[aE]?.offered,...Object[b9](s[aR]||{}).map(e=>e[bO])][aI](e=>e==t)
if("wu"===e.by||aK===e.by&&(b||y?.[am](t+bt)))return b?{wu:b}:"wu"===e.by?{}:{on:y}
if(!c)return m
const v=!o(t)||e[bO]!==t||!c?.[bG]||u&&(!h||u[c3]||u[cH])||c[cJ]||c[aj]!==e[aj]||c[aj]!==s[bP]||!Me(c[av])||!o(c[bO])||!o(c[bB])||c[bB]<0||!(c[cn]>0)||Object[aT](i)[aI](e=>ah!==e[0]&&function([e,t]){return!(!t||"Battleground left"===e)&&(ah===e?t[aB]:"Recovery"===e||"Awards"===e?null!==t.pending:"Checks"!==e||null!==t.id)}(e))||d?.on||d?.[av]||d?.close||d?.next||s[C],I=s["Scene end"],M=v||I
if(M&&!f){if(!I||![br,aK][ad](e.by))return{}
const{people:t,time:a}=await n(game),r=(I.who||[])[ba](bv)
return v||u||null!=c[aV]||!(xe(a)<c[av]+60*c[cn])||S(t)?br===e.by?{held:1}:{}:{held:1,scene:1,step:(r?"The scene with "+r:"A scene")+" is over: run Meet with scene for it. Then run Sail with watch_card true."}}const x=await n(game),$=xe(x[cr]),_=u?u[a7]+dt(u,u.home?bi:bp):c[av]+60*c[cn]
if(f&&(u?u[cH]&&!u[c3]&&c[ao]:$>=_))return m
const T=x[bF][aL](e=>e[b1])
if(M||!T?.[bf]?.[ac]||T.out||null==$||!Me(_)||$<Ye(c)||$>_||x[bc][aI](e=>[b8,bQ,"Sail confirmation"][ad](e[ay]))||S(x[bF])||await je(game,x))return{}
const P=await game.playerCharacter(),N=await w(game,c[aj])
if(!P||P[aa]!==T[bf][ac]||!N||c[aq]&&c[aq]!==N[aa])return{}
const L=await g(game,x,N[aa])
if(!Xe(c,x,N,L))return{}
const D=K(x),E=e=>e?.[ac]?e[ac]===P[aa]:Ue(e?.[ay]||e?.slug||e)===l(P[ak])
if(!(N[aU]?.[ab]?N[aU][aI](e=>a6!==e.role&&E(e[aF])):D?.[a3][aL](e=>ar===e[aH])?.[aT]?.[aI](e=>E(e.ref))))return{}
if(u&&(u.player!==P[aa]||u[a7]!==$&&!f&&aS!==e.by))return{}
const W=!h&&(await game.messages()).at(-1),A=P[aZ]?.[bq]?.[aI](e=>/^(sail|watch|act|pol):/[cA](e))
if(A||W&&("player"!==W.role||![P[ak],T[ay]][ad](W[aF])||![t,t-1][ad](W[bO])||W[bO]<=c[bO]||/^\s*wait\b/i[cA](W[bT])))return{}
const O=W&&(await scripts.shop({sail_words:c[ai]})).order,B=(c[bk]??c[av])+60*(12+24*c[bB]),R=c[b_]
if(!h&&R&&(R.reply===t||W&&W[bO]<=R.speech)){if(!O||R.reply!==t||W[bO]!==R.speech||$!==R.at)return{}
const e=!c[a5]&&!c[bN]||c.pin&&c.day===($-c[av])/60/24
return c[aw]&&e&&$<B&&$<_&&null==c[aV]?Qe(c,$,$):Qe(c,$,R.before,c[aV]===t)}const z=Math.min(_,B,$-$%1440+1440)
if(h&&(!L||x[a8]||c.resume))return{}
if(null!=c[aV]||$>=_)return br!==e.by||u?{}:(y!==t+bt&&await ae(game,an,t+bt),rt(c,$,_,z,null,null))
if(c.shortTurn===t)return br===e.by?{held:1}:aK===e.by?{held:1,step:me}:{}
if(R&&$<R.at)return{}
const H=j(N.notes)
if(H[b5][ab])return{}
const V=s[bd]||[],Z=e=>(V[ab]&&(e[bn]="Incapacitated at sea: "+V[ba](bv)+". Each day without food or water costs Health and a death roll. "+e[bn]),e)
if(B<=$||$<B-1440)return{}
const q=[c[bO],c[av],u?u.watch:tt(c),u?u.id:_,N[aa],P[aa]][ba](bt),G=s[an]||"",U=G.indexOf(bt),J=f?+G[ax](0,U):t
if(f&&G[ax](U+1)!==q)return{}
const X=await et(game,c,$,s,P,e.by,J)
if(aS===e.by)return{eligible:!1!==X,manual:!!u,key:q,now:$}
if(!1===X)return p("Another choice is open. Answer it, or ask for a new sailing card.")
if(h){if(aK===e.by&&s[cu]!==t&&/^\s*continue\.?\s*$/i[cA]((await game.messages()).at(-1)?.text)&&G[ax](U+1)===q&&P[aZ]?.[bq]?.[ad](c$+G[ax](0,U)))return await ae(game,cu,t),{held:1,step:"The player pressed the sailing card. Run Do First and follow its step."}
if(P[aZ]?.[bq]?.[ad](c$+J))return p("Already pressed. Say Continue.")
const n=f?G:t+bt+q
if(n!==G&&await ae(game,an,n),u)return f||cY===e.by?{passage:{key:Pe(u),update_key:X,turn:J}}:mt(game,X)
const a=rt(c,$,_,z,n,X)
return a.passage[bO]=J,aK===e.by&&(a[bn]="End the reply at the sailing card. Its button reads: "+a.passage.options[0]?.[aH]+bu),a}if(!O){const e=Qe(c,$,$)
return W&&L&&!x[a8]&&!s[an]?.[am](t+bt)&&(e.progress=!0,e[bn]+=cU+r+" for its card."),Z(e)}const Y=c[a2]&&"on the island"!==c[a2].how?Math.max($,c[av]+Math.ceil(30*c[cn])):1/0,ee=!c[bm]||ht(x,c[bm],Y)?Y:1/0,ne=Math.min(z,ee)
ne===ee&&(c[aV]=t)
const re=Qe(c,ne,$,ne===ee),ie=(N[aU]?.[ab]||0)+fe(H),oe=ie&&F(N)[cj]>=ie&&F(N)[a9]>=ie
return L&&!x[a8]&&c[aq]&&c[bY]&&c[ai]&&Ue(c[bY])!==Ue(c[ai])&&null==c[bk]&&!c[bl]&&Math[a_](ne/1440)===Math[a_](c[av]/1440)&&ne<_&&ne<ee&&!H[cC][ab]&&oe&&!s[aE]&&!Object[b9](s[aR]||{})[aI](e=>e?.[bO]>=c[bO])&&(c[bl]=t,re[bn]+=" Then run World Update with no input for its card."),L&&ne>$&&ne!==ee&&ne<_&&(ne<B||oe)&&!V[ab]&&!H[cC][ab]&&c[bl]!==t&&(c.quiet=(c.quiet??t)+1,re.quiet=await async function(game,e,t,n,a){if(e[bF][aI](e=>"down"===e.out&&bJ!==e.side))return
const r=ot(e,t,!0,(await k(game,e,t)).map(e=>e.who))[ag](e=>e[bf]).map(e=>e[ay])
if(!r[ab])return
const i=it[ab],o=Math[a_](a/i),s=r[ab]>1,l=(a+o)%r[ab],c=(l+1+o%(r[ab]-1||1))%r[ab]
return" This happens on the watch: "+it[a%(s?i:3)][aM](/\b[ABP]\b/g,e=>({A:r[l],B:s?r[c]:n,P:n}[e]))}(game,x,N,T[ay],c.quiet)),c[b_]={speech:W[bO],reply:t,before:$,at:ne},await((game,e,t)=>te(game,"jobs",ah,t))(game,0,c),ne>$&&await game.currentState.update({time:$e(ne)}),Z(re)}const lt=[.785,.38],ct=(e,t)=>{const{x:n,y:a}=Ce(e,t)
return[n,a]},dt=(e,t)=>cW===t?e.limit-e.out:e.out+(bi===t?e[bD]:e.span-e[bD])
async function ut(game,e){const t=await h(game),n=e.map(t)[ag](e=>az===e?.sea&&![e.key,...e[cc]][aI](e=>[aA,"shell-town"][ad](c(e)))&&!e.tags[aI](e=>aj===e||cp===e))
return(n[ab]?await game.files("Location").getMany(n.map(e=>e[ay])):[])[ag](e=>M(e)&&["Town","Kingdom","Village","Port","Island","City"][ad](e.type))}const ht=(e,t,n)=>{const a=e[bc][aL](e=>"Next canon event"===e[ay])?.[a3][aL](e=>"Dangers"===e[aH])?.items
return a?.[aI](e=>{const a=String(e[bT]||"")[aG](bt)
return a[ab]>=7&&a[ax](0,3)[ba](bt)===t&&("faction"===a[3]||Number(a[3])>=Math[a_](n/1440))})},ft="M94,7 119,18 154,20 158,29 144,43 166,51 177,49 177,40 167,32 174,43 166,32 165,16 175,4 188,0 96,0 94,7ZM226,4 222,11 234,3 222,11 222,13 230,6 237,12 235,15 238,18 247,16 251,21 241,35 225,45 211,46 213,57 230,73 230,62 237,55 244,60 255,57 253,48 258,43 269,40 274,33 302,49 304,62 296,71 296,87 288,95 280,99 279,104 263,119 263,129 277,124 284,128 282,134 272,143 274,159 261,175 251,177 244,186 230,190 216,198 219,219 215,224 204,218 198,227 189,231 178,246 153,256 320,256 320,0 221,0 226,4ZM23,57 14,58 0,71 0,79 3,82 0,91 0,183 9,176 19,176 25,181 31,181 42,173 50,176 59,162 56,153 56,118 75,104 75,98 67,86 70,76 61,73 56,62 34,46 23,57ZM86,126 81,140 87,138 94,145 94,151 106,156 109,154 122,156 127,148 136,145 139,137 125,123 119,112 111,107 106,107 86,126ZM139,256 119,236 116,245 107,255 94,256 139,256Z"
function pt(e,t){const n=([e,t])=>Math[cl](4e3*(e-.725))+","+Math[cl](3e3*(t-.342)),a=n([t.at.x,t.at.y]),r=[e[bH],e[ai]][aI](e=>aA===l(e))?"Goa Kingdom":"Dawn Island",i=e[a5].map(n)[ba](bs),o="<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 256'><defs><pattern id='g' width='40' height='40' patternUnits='userSpaceOnUse'><path d='M40 0H0V40' fill='none' stroke='#6aa4a5' opacity='.45'/></pattern></defs><rect width='320' height='256' fill='#114453'/><rect width='320' height='256' fill='url(#g)'/><path fill='#b9bc82' stroke='#f4dd98' d='"+ft+"'/><path d='M"+i+"' stroke='#ffe194' stroke-width='3' stroke-dasharray='5 4' fill='none'/><path d='M"+n(ct(e[a5],t[bD]/t.span))+"L"+n(lt)+"' stroke='#a2efe7' stroke-width='2' stroke-dasharray='3 4' fill='none'/><g fill='#f4ca78' stroke='#123343' stroke-width='2'><circle cx='180' cy='24' r='5'/><circle cx='140' cy='231' r='5'/><circle cx='240' cy='114' r='4'/></g><g font-family='sans-serif' font-weight='bold' font-size='14' fill='#fff1cc' stroke='#123343' stroke-width='3' paint-order='stroke'><text x='192' y='24'>"+r+"</text><text x='153' y='236'>Shell Town</text><text x='248' y='118'>East</text><text x='20' y='28'>N ↑</text></g><g transform='translate("+a+")'><circle r='13' fill='#0b2936' stroke='#86fbed' stroke-width='2'/><path d='M-8 4H8L5 8H-5Z' fill='#ffac57'/><path d='M-1 -9V2H-7ZM1 -6L7 2H1Z' fill='#fff9dc'/></g></svg>"
return"data:image/svg+xml,"+encodeURIComponent(o)[aM](/['()]/g,e=>"%"+e[ch](0).toString(16))}async function mt(game,e){const t=await Q(game,!1),n=t.jobs[ah],a=n[aB],i=game.currentTurn+bt,o=await w(game,n[aj]),s={ahead:n[ai],back:n[bH],east:"East waypoint",drift:"Drift"},l=Ne(a).map(e=>{const t=Math.min(240,dt(a,e)),n=t%60?t+cX:t/60+" h"
return{heading:e,label:s[e]+aX+(a.lost?"one watch":n)}}),c={ship:n[aj],key:Pe(a),options:l,image:a.lost?null:pt(n,a),note:(a[c3]?"Paused":a[cH]?b0:a.lost?"Adrift":a.out?"Off course · retrace to either port":az)+aX+$e(a[a7])+" · Food "+F(o)[cj]+" · Water "+F(o)[a9]}
let d=void 0!==e
if(l[ab]){if(a.lost||(c.note+=aX+nt(dt(a,bp))+" to "+n[ai]),!d){const{passage:t}=await st(game,{by:cY,ship:n[aj],turn:game.currentTurn})
e=t?.update_key,d=t}e&&(Object.assign(c,{update_key:e,turn:game.currentTurn}),l[ap](at))}return d||t[bX]?.[an]===i||await ae(game,an,i),{helm:c,tell_them:a[c3]?a[c3]+" After the scene, run"+r+" and resolved true.":a[cH]?n[ao]?a4+(n[cq]||n[ao])+bz+n[aj]+" still the ride. Use Arriving.":"Lost. Run"+r+" and destination naming another real East Blue island.":"Sail keeps time. End the reply at the sailing card. Wait for the player.",...a[cH]&&!a[c3]&&!a.home&&n[ao]?{pursuit:a.pursuit,danger:a.island}:{}}}export default defineScript({visibility:"gm",description:"Internal to Sail.",input:{by:{type:"string"},ship:{type:"string"},origin:{type:"string",optional:true},turn:{type:"integer",optional:true},pilot:{type:"string",optional:true},departed:{type:"string",optional:true},resolved:{type:"boolean",optional:true},restock:{type:"object",optional:true},at_sea:{type:"object",optional:true},destinations:{type:"array",optional:true,items:{type:"string"}},nearest:{type:"number",optional:true},around:{type:"string",optional:true},within:{type:"number",optional:true},on_ship:{type:"boolean",optional:true},guide:{type:"string",optional:true},confirmed_course:{type:"object",optional:true},needle:{type:"string",optional:true},say:{type:"string",optional:true},note:{type:"object",optional:true},practice:{type:"object",optional:true},place:{type:"string",optional:true},sea:{type:"boolean",optional:true}},async run(e,{game}){if([cZ,br,aK,cs,aS,"wu"][ad](e.by))return st(game,e)
if("bearing"===e.by)return function(e,t){if(!e)return
const n=t.confirmed_course||{},a=String(n[aQ]||"")[cQ]()
if("Laugh Tale"===e){const e=(n.readings||[]).map(l)[ag](Boolean)
return void(a&&4===e[ab]&&4===new Set(e)[bZ]&&"local_guide"===t[c5]||ie($+"Plot all four distinct deciphered Road Poneglyph readings. Give their sources, the plotted course and guide local_guide."))}"Nakrowa"!==e||a&&!0===n.nakrowa_established||ie($+"Establish Nakrowa in this game and give the crew’s confirmed bearing."),"Yari"===e&&(a&&[c_,"South-East Calm Belt","South Blue"][ad](n[c6])||ie($+"Name the Yari approach actually being sailed and the source of its verified bearing."),c_===n[c6]||String(n.belt_passage||"")[cQ]()||ie($+"Give the vessel’s established means of crossing the South-East Calm Belt."))}(e[au],e),{}
if("course"===e.by)return Oe(game,e[bA],e[au],!1,null,!0)
if("sighting"===e.by)return async function(game,e){const t=await ne(game,Ze),n=t?.[e],a=n?.pending
if(!a||n[aq]!==e||a[bO]!==game.currentTurn||!Ke(a.at))return{}
const r=await w(game,{referenceId:e,fileTypeSlug:aj})
return r?.[aa]!==e?{}:{plotted:!!(await qe(game,{ship:r[ak],chart:n[aw],anchor:a.at,destination:a[au],port:n[bY]},r,0,a[au],a.berth,null,a)).pin}}(game,e[aj])
"sail"!==e.by&&ie("Run Sail to plan a crossing.")
const o={pin:()=>async function(game,e){const t=await Q(game,!1),a=t?.jobs?.[ah],r=await n(game),i=a&&await w(game,a[aj]),o=i?.[aa],s=xe(r[cr]),l=e[au]
if(!o||null==s||!Me(a[av]))return{warning:ze}
const c=s-a[av]
if(a[aj]!==e[aj]||a[aq]&&a[aq]!==o||!a[bG]||c!==e[bO]||c<0)return{warning:ze}
const d=l&&r[au]?.[ay]!==l&&await g(game,r,o)&&(await i[cB]()).inside
if(l&&(r[a8]||r[au]?.[ay]!==l&&d?.[ak]!==l))return{warning:ze}
const u=d?.[aa]||aP===r[au]?.[bf]?.[al]&&r[au][bf][ac]
if(t[bX]?.[Ze]?.[o]){const e={...t[bX][Ze]}
delete e[o],await async function(game,e){delete e.due
for(const[t,n]of Object[aT](e))n?.[aq]===t&&Me(n.minute)&&!n.berth&&!n[aV]&&(null==e.due||n.minute<e.due)&&(e.due=n.minute)
await ae(game,Ze,Object.keys(e)[ab]?e:null)}(game,e)}const h=await qe(game,a,i,c,l,u)
return l&&a[aB]&&(h.log=function(e,t){const n=e[aB]
if(!n?.autoLeg||!e[ao]||e[ao]===e[ai])return null
const a=j(t.notes)
if(a[b4].at(-1)!==n.autoLeg)return null
const r=$e(e[av])+bs+e[bH]+(n.home?" back to ":" adrift to ")+e[ao],i=e[aj]+bs+n.autoLeg,o=e[aj]+bs+r
a[b4][a[b4][ab]-1]=r
for(const e of a[b5])e.key===i&&(e.key=o)
return a[bC]=a[bC].map(e=>e[am](i+bE)?o+e[ax](i[ab]):e),D(a)}(a,i)),h}(game,e),dock:()=>async function(game,e){const t={voyage:null,tell_them:"No confirmed voyage is underway."},a=await ne(game,Fe)
if(!a||[a[aj],a[aq],a.land,a[bY],a.target,a[aw]?.[ay],a[aw]?.ref,a.pin][aI](e=>aJ!=typeof e||!e)||!Me(a[cr])||!Ke(a.at)||!Ke(a.spot)||await re(game,ah)||await ne(game,bP))return t
const r=await n(game),i=xe(r[cr])
if(r[a8]||null==i||i<a[cr]||await ne(game,cf)!==a.land)return t
const o=await w(game,{referenceId:a[aq],fileTypeSlug:aj})
if(!o||o[aa]!==a[aq]||o[ak]!==a[aj]||e&&![a[aj],o[cR],a[aq],M(o)][ad](e)||K(r)&&!J(r,o))return t
const s=r[au]?.[bf],l=(await o[cB]()).inside
if(l&&l[aa]!==a[bY]||!(aP===s?.[al]&&s[ac]===a[bY]&&r[au][ay]===a.land||l?.[aa]===a[bY]&&await g(game,r,a[aq])))return t
const c=await qe(game,a,o,0,a.land,a[bY],a)
return c.warning?{voyage:null,tell_them:He[cQ]()}:(await ae(game,Fe,null),c.pin?{voyage:null,tell_them:"The ship pin is now in port. The voyage is over."}:t)}(game,e[aj]),status:()=>async function(game,e){const a=await n(game),o=await re(game,ah),c=o&&await w(game,o[aj])
if(!c||o[aq]&&o[aq]!==c[aa])return{pause:"Find the original Ship before resuming the crossing."}
const d=await g(game,a,c[aa]),u=a[a8],h=!u&&d,f=await je(game,a)
if(f||S(a[bF])||a[bc][aI](e=>bQ===e[ay]))return{pause:(f||"Finish the encounter first.")+cL+r+bu}
const p=a[au],m=p?.[bf]?.[al],y=u&&[o.goal?.[ay],o[ai],o[ao]][aI](e=>e&&Ue(e)===Ue(u.to))
if((!u||y)&&!d&&(aj===m||aO===m))return{pause:s+" Resume the crossing only when the crew returns. For a new course, run"+i+bu}
const k=!a[a8]&&aP===m&&t[l(p[ay])]
if(k&&!o[aw]){const e=o[bY]||o[bH]!==o[aj]&&o[bH]||"?",t=o[aB]?.lost||o.goal&&o.goal[ay]!==o[ai]
o[aw]=(await Oe(game,e,t?aD:o[ai],!0))[aw]}const b=!a[a8]&&Ge(o,a)
if(k&&!b)return{pause:"Check the actual sea chart and ship before continuing."}
const v=ve(c,d),I=b?ve(c,!1,!1)+bs:"",M=xe(a[cr]),x=!Me(o[av]),$="Set the exact scene time"+O+"Ask if unknown. Run"+r+bu,_=!x&&!o[bG]&&o[cJ]
if(u&&(!u.to||y||x)&&!Xe(o,a,c,d,_)){if(_&&u[bH]&&!Je(o,u[bH]))return{pause:Ie(o[aj],{kind:av,origin:u[bH],from:o[bH]||o[bY]||""})}
const e=/^with (?:the )?(.+)$/i[cd](u.via)
return _&&!u.ride&&e&&("-"+l(o[aj])).endsWith("-"+l(e[1]))?{pause:v}:{pause:B+"Check the ship, departure port and route before resuming."}}if(null==M)return{pause:I+$}
if(x){if(!h&&!b&&!u)return{pause:v}
const t=xe(e)
if(null==t||t<(o[bk]??0)||t>M||t>o[b_]?.before||t>o[aB]?.[a7]||M<Ye({...o,start:t}))return{pause:I+"Ask when this leg began if unknown. Run"+r+" and departed set to that time"+O+"Respect the elapsed watches and stores already counted."}
o[av]=t}if(Ye(o)>M)return{pause:I+"The clock predates the saved voyage progress. "+$}
if(b&&o[aB])return{pause:v}
if(o[aB]){const e=await Q(game,!1),t=await game.playerCharacter()
if(e.jobs?.[ca]||t&&!1===await et(game,o,M,e[bX]||{},t,aS))return{pause:"Finish the pending choice first. Run Do First."}}return{aboard:h,sea:!!b,board:v,start:o[av]}}(game,e.departed),step:()=>async function(game,e,t){const a=await re(game,ah),i=a?.[aB]
i||ie("No crossing by hand is underway.")
const o=await n(game),s=xe(o[cr]),c=await w(game,a[aj]),d=await g(game,o,c?.[aa]),u=ve(c,!1),h=e=>({pause:e}),f=await je(game,o)
if(f)return h(f+cL+r+bu)
if(o[a8])return h("End the conflicting journey. "+u)
if(!d)return i[cH]&&!i[c3]&&a[ao]&&l(o[au]?.[ay])===l(a[ao])?{docked:!0}:h(u)
if(null==s||a[bG]&&s<i[a7])return h("Restore the clock to "+$e(i[a7])+" or later. Run"+r+bu)
if(i[cH]&&i.lost&&!a[ao]&&t){const[e]=await ut(game,[t])
e&&(a[ao]=e[ak],a[cq]=M(e))}const p=await game.playerCharacter(),m=p?.[aZ]?.[bq]?.[aL](e=>e[am]("watch:")),y=m?.[ax](m.lastIndexOf(bt)+1),k=m&&p[aa]===i.player&&m==="watch:"+Pe(i)+bt+y&&Ne(i)[ad](y)&&a[bG]&&s===i[a7]
return i[cH]||(i[a7]=s),i[c3]&&e&&i[aV]<game.currentTurn&&(i[c3]=null),k&&(function(e,t,n){const a=!e[a2]||bp!==t&&"drift"!==t?1/0:e.out+Math.ceil(e.span/2)-e[bD],r=a<=Math.min(240,dt(e,t))
e[a2]&&r&&!ht(n,e[bm],e[a7]+a)&&(e[a2]=null)
const i=Math.min(240,dt(e,t),e[a2]?a:240)
if(cW===t)e.out+=i
else{const n=Math.min(i,e.out)
e.out-=n,e[bD]+=(bi===t?-1:1)*(i-n),e.home=bi===t}e.watch++,e[a7]+=i,e[cH]=!e.out&&(e.home?0===e[bD]:e[bD]===e.span)}(i,y,o),i[a2]&&i[bD]>=i.span/2&&(i[c3]="Play the encounter at sea. "+i[a2],i[a2]=null,i[aV]=game.currentTurn)),i[cH]&&i.island&&!ht(o,i[bm],Math.max(s,i[a7]))&&(i.island=null),((e,t)=>{if(t.lost)return void(e[a5]&&(t.at=Ce(e[a5],t[bD]/t.span)))
const[n,a]=ct(e[a5],t[bD]/t.span)
t.limit=Math.max(1,Math[cl](t.span*_e([n,a],lt)/Te(e[a5])[cx]((e,t)=>e+t))),t.at=Ce([[n,a],lt],t.out/t.limit)})(a,i),!i.lost&&i[cH]&&i.home&&(a[ao]=a[bH],a[cq]=await x(game,a[bH])),a[cn]=(i[a7]-a[av]+dt(i,i.home?bi:bp))/60,{voyage:a,order:m||null,time:k?$e(i[a7]):null}}(game,e.resolved,e[au]),report:()=>mt(game),lost:async()=>({ports:(await ut(game,e[bR]||[])).map(e=>e[ak])})}[e.pilot]
if(o)return o()
if(e.at_sea)return async function({ship:e,extra_mouths:t,day:a,ms:r,elapsedDays:o,cook:s,stopOnShortage:l,crew:c},game){const d=Date.now(),u=Math.min(2e3,r||2e3),h=await n(game),f=a||o?[]:String(await ne(game,cb)||"")[aG](bt),p=e&&a?null:await ne(game,C)
e||(e=p||f[0]||c),e||ie(await ge(""))
const g=await w(game,e)
g||ie(await ge(e))
const y=j(g.notes)
let k=o?K(h):J(h,g)
o&&k&&!q(k,g)&&(await m(game,h,g),k=K(await n(game)))
const b=await async function(e,t,n,game){const a=(e[aU]||[]).map(e=>e&&oe(e[aF]))[ag](Boolean),r={}
let i=""
if(n.other[ad](a$))return{names:a,changes:r,note:i}
if(!a[ab]){const e=function(e){const t=e&&e[a3][aL](e=>aW===e.kind&&ar===e[aH]),n=t&&t[aT]||[],a=new Set,r=[]
for(const e of n){const t=e.ref&&e.ref[ay]
if(!t||a.has(t[af]()))continue
a.add(t[af]())
const n=(e[a3]||[])[aL](e=>bT===e.kind&&bV===e[aH])
r[ap]({name:t,role:E(n&&n[bT])})}return r}(t)
if(!e[ab])return{names:a,changes:r,note:i}
const n=await game.files("Character").getMany(e.map(e=>e[ay])),o=[]
r[aU]=[],e[cE]((e,t)=>{a[ap](e[ay]),n[t]?r[aU][ap]({character:n[t],role:e.role||"Deckhand"}):o[ap](e[ay])}),o[ab]&&(i=" Count "+o[ba](bv)+" in extra_mouths on later days while aboard (no Character file).")}return n.other[ap](a$),r.notes=D(n),{names:a,changes:r,note:i}}(g,k,y,game),S=e=>/^Day \d+$/[cA](String(e||""))?Number(String(e)[ax](4)):null,v=N(a||h[cr]&&(h[cr][aH]||h[cr])||""),I=S(v),M=f[0]&&f[0][af]()===g[ak][af]()&&/^\d+$/[cA](f[2]||"")?Number(f[2]):null,x=[]
if(o)x[ap](...o[ag](e=>!y[bg][ad](e)))
else if(a)null==I&&ie($+'Run Sail again with day: "Day <N>".'),y[bg][ad](v)?y[b5][ab]||ie(v+" has already been counted for "+g[ak]+": its Food and Water are taken. Nothing was changed."):x[ap](v)
else if(null!=I&&null!=M){const e=Math.max(M,...y[bg].map(S)[ag](e=>null!=e&&e<=I))
for(let t=e+1;t<=I&&x[ab]<7;t++)x[ap](cS+t)}const _=a?null:x[ab]?S(x[x[ab]-1]):I,T=null!=M&&null!=_&&_>M
if(T&&await ae(game,cb,((e,t,n)=>e+bt+(t||"")+bt+(n??""))(f[0],f[1],_)),!x[ab]&&!y[b5][ab]&&T)return{run_again:null,next_call:null,ship:g[ak],days:null,crew:null,tell_them:g[ak]+"'s days at sea are played up to Day "+_+". Nothing else was changed."}
if(!x[ab]&&!y[b5][ab]){if(p&&await P(game,null),o)return{}
ie($+g[ak]+" has no day at sea due and no sheet to write. To sail, run"+i+bu)}const L=new Set,A=[]
for(const e of b.names){const t=W(e)
t&&!L.has(t)&&(L.add(t),A[ap](e))}const O=t??fe(y),B=A[ab]+O
x[ab]&&!B&&ie("Nobody is aboard "+g[ak]+". Run Sail with destination and aboard: [<everyone aboard>].")
const R=F(g),H=R[cj],V=R[a9],Z=[],G=[]
for(const e of x){R[cj]+=Math.min(s||0,B)
for(const t of he(y,A,O,R,e,g[ak]))Z[ap](e+bs+t)
if(G[ap](e),l&&Z[ab])break}x.splice(G[ab])
const U=x[ab],X={...b.changes}
U?await z(game,g,{food:R[cj]-H,water:R[a9]-V},k,{...X,notes:D(y)}):Object.keys(X)[ab]&&await g[bK](X)
const Y=[],Q={rolls:[],up:[],down:[],dead:[]},ee=y[b5][ab]?await async function(game,e,t,n,a,r,i){const o=t[b5][ax]()
let s=0
for(let l=0;l<o[ab]&&l<8&&Date.now()-n+s<a;l++){const n=Date.now(),a=o[l],c=e=>!(e.key===a.key&&String(e[ay])[af]()===String(a[ay])[af]()),d=n=>(t[b5]=t[b5][ag](n),e[bK]({notes:D(t)})),u=await game.files("Character").get(a[ay])
if(!u){r[ap](a[ay]+": no Character file, skipped"),await d(c)
continue}const h=u[ak]
if(a.key){const n=String(a.key)[am](e[ak]+bs)?String(a.key)[ax](e[ak][ab]+1):null
if(null==n||!t[bg][ad](n)&&!t[b4][ad](n)){r[ap](h+": "+a.key+" is not a day or leg on the "+e[ak]+"'s notes, skipped"),await d(e=>e!==a)
continue}}const f=a.key?a.key+bE+h:null
if(f&&t[bC][ad](f)){r[ap](h+": already written for "+a.key+", skipped"),t[b5][aI](e=>!c(e))&&await d(c)
continue}const p=await ce(u,a,i.rolls)
p&&r[ap](p),i.up[ap](h),i.down=i.down[ag](e=>e!==h),a.down&&i.down[ap](h),a[bw]&&i[bw][ap](W(h)),f&&t[bC][ap](f),t[b5]=t[b5][ag](c),await e[bK]({notes:D(t),...a[bw]&&{aboard:(e[aU]||[])[ag](e=>W(oe(e[aF]))!==W(h))}}),s=Math.max(s,Date.now()-n)}return t[b5][ab]}(game,g,y,d,u,Y,Q):0,te=Q.up[ab]?await ue(game,e=>e[ag](e=>!Q.up[ad](e))[b6](Q.down)):[];(ee||p||Y[ab])&&await P(game,ee?g[ak]:null)
const re=[]
U&&R[cj]<2*B&&re[ap]("Food "+R[cj]+bS),U&&R[a9]<2*B&&re[ap]("Water "+R[a9]+bS)
const se=[]
U&&se[ap](g[ak]+bv+x[ba](bv)+" at sea: "+B+" aboard"+(Z[ab]?"":" ate and drank")+"; Food "+R[cj]+c0+R[a9]+" left."+(Z[ab]?" Went without: "+Z[ba](bv)+bu:"")+(re[ab]?" Low: "+re[ba](bv)+bu:"")),Y[ab]&&se[ap]("Sheets: "+Y[ba]("; ")+bu),se[ap](...Q.rolls)
const le=A[ag](e=>!Q[bw][ad](W(e)))[ab],de=Q[bw][ab]>0&&!le&&!O,pe=!ee&&!de&&te[ab]>0&&te[ab]>=le
pe&&se[ap]("Everyone aboard has collapsed: the ship drifts.")
const we=de?"Nobody aboard is left alive: the voyage ends. Play the scene.":Z[ab]?pe?"Play what finds the ship. If it brings food or water, run Sail with restock.":me:null
return ee&&se[ap](ee+" sheet"+(ee>1?"s":"")+" still to write."),{run_again:ee?"Run Sail again with no input ("+ee+" sheet"+(ee>1?"s":"")+" left). If this turn has no script runs left, run it next turn.":null,next_call:null,ship:g[ak],days:U?x:null,day:U?x[U-1]:null,aboard:U?B:null,food:U?H+" -> "+R[cj]:null,water:U?V+" -> "+R[a9]:null,went_without:Z[ab]?Z:null,low_stock:re[ab]?re:null,crew:Y[ab]?Y:null,step:we,...de&&{lost:de},tell_them:se[ba](bs)+b.note}}({...e.at_sea,ship:e[aj]},game)
if(e.restock)return async function(game,e,{food:t=0,water:a=0,source:r,fed:i,again:o}){const s=await n(game),l=await w(game,i?(await re(game,ah))?.[aj]||"":e)
if(i?!l||!await g(game,s,l[aa]):!l&&ie(await ge(e)))return{}
const c=game.currentTurn,d=String(r)[af](),u=/day \d+/i[cd](s[cr])?.[0]||c,h=!i&&await ne(game,cM)||{},f=h[c]||[],p=h[u]||[]
if(o&&f[b6](p)[ad](d))return{tell_them:"Stores aboard. Play on."}
f[ad](d)&&ie($+"This reply already restocked from "+r+cv)
const{took:m,...y}=await z(game,l,{food:t,water:a},J(s,l)),k=(l[aU]||[])[ab]+fe(j(l.notes))
return y[cj]>=k&&y[a9]>=k&&await ue(game,()=>[]),i||await ae(game,cM,{[u]:[...p,d],[c]:[...f,d]}),{food:y[cj],water:y[a9],took:m,tell_them:l[ak]+" ("+r+"): Food "+y[cj]+c0+y[a9]+cv}}(game,e[aj],e.restock)
const d=e=>({aboard:[],distances:{},roster:"",nearest:[],...e})
if(e.say)return d({note:"noShip"===e.say?await ge(e[aj]):we[e.say]||""})
if(e[cN]&&e[c5]){const t=be[e[cN]]?.[e[c5]]
return t||ie($+("log_pose"===e[c5]?"":"Sailing for "+e[au]+" takes independent directions; guide "+e[c5]+" gives none. ")+Se[e[cN]]),{directions:e[au]+" by "+t+" (guide "+e[c5]+")"}}if(e[cN])return d({note:Se[e[cN]]||""})
if(e.note){const t="over"===e.note.kind&&await ne(game,aE)?" Then run Do First again.":""
return d({note:Ie(e[aj],e.note)+t})}if(e[au]&&!e[bR]&&!e[cO]){if(e[bA])return{...await Oe(game,e[bA],e[au],!1,e[aj]),place_id:await x(game,e[au])}
const t=e.sea&&(await h(game))(e[au])?.sea,n=t?await a(game,t):null
return d({place_id:await x(game,e[au]),...n?{sea:{name:n[ak],id:await x(game,n[ak])}}:{}})}const y=e[aj]||!e.on_ship?await w(game,e[aj]):null
if(y||!e[aj]&&e.on_ship||ie("Find the vessel and reopen Set sail."),e.practice)return d({training:await pe(game,e.practice,y)})
const b=await n(game)
if(e.on_ship)return await m(game,b,y),d()
const{stop:_}=await scripts.shop({crew_ship:!0,ship:y[ak]})
_&&ie(_)
const T=await g(game,b,y[aa]),L=e[cO]?[]:await k(game,b,y),A=L.map(e=>e.who),R=(e,t)=>A[ad](e)||A[ad](W(t)),H=function(e,t,n,a){const r=K(e),i=q(r,t)?(r[a3][aL](e=>ar===e[aH])?.[aT]||[])[ag](e=>!a(e.ref?.[ac],e.ref?.[ay])):[],o=new Set(i.map(e=>l(e.ref?.[ay]))),s=e[bF][ag](e=>aF===e[bf]?.[al]&&!e.out&&bJ!==e.side&&cI!==e[cV]?.how&&!a(e[bf][ac],e[ay])),c=I(e),d=e=>e[b1]||v(e)[aI](e=>c.has(e)),u=s[ag](e=>d(e)&&(n||o.has(l(e[ay]))))
return(u[ab]||i[ab]?u:s[ag](d)).map(e=>({file:e[bf],name:e[ay]}))}(b,y,T,R),V=(y[aU]||[])[cz](({character:e,role:t})=>{const n=aJ==typeof e?e[aG]("#")[0]:e?.[ac]||e?.slug
return n&&!R(n,oe(e))?[(a6===t?"!":"")+n]:[]}),Z=[...new Set(V[b6](H.map(e=>e[bf][ac]||e[ay]),A.map(e=>"~"+e)))].sort()[ba](bt),G=await async function(game,e,t){if(!t[ab])return{}
const n=await f(game,e),a={}
if(!n)return a
for(const e of t){const t=n[aL](e)
if(!t||t.sea!==n[bA].sea)continue
const r=u(n[aw],t,n[aL])
if(!r)continue
const i=p(n,r.spot)
if(Number[c4](i)&&i>0){const o=[n[bH].reference,r.reference][ag](Boolean)[ba](" to ")
a[e]={km:Math.max(1,Math[cl](i)),name:t[ay],...o?{reference:o}:{}}}}return a}(game,b,e[bR]||[]),U=e[cO]?await async function(game,e,t,n,a){let r=await f(game,e)
if(!r||/grand line/i[cA](r[bA].sea))return[]
const i=e=>c((e=>{const t=[]
for(let n=e;n&&!t[ad](n.key);n=r[aL](n[cc][0]))t[ap](n.key)
return t})(e).pop()),o=i(r[bA]),s=new Map,l=new Set([o])
if(n){const e=r[aL](n),t=e&&u(r[aw],e,r[aL])
if(!t)return[]
r={...r,from:t},l.add(i(e))}for(const e of[...r[aw][cP],...r[aw].areas]){const t=e.at||e.center,n=e[bf]&&r[aL](e[bf][ay])
if(!t||!n||n.sea!==r[bA].sea||n.tags[aI](e=>aj===e||cp===e))continue
const a=i(n),o=p(r,t)
l.has(a)||!Number[c4](o)||o<1||s.has(a)&&s.get(a).km<=o||s.set(a,{destination:n[ay],km:Math[cl](o),island:a})}const d=[...s[b9]()].sort((e,t)=>e.km-t.km),h=n?d[ag](e=>e.km<=a):d
return(h[ab]?h:d[ax](0,1))[ax](0,t)}(game,b,e[cO],e.around,e.within||0):[]
return{aboard:H,hands:ot(b,y,T,A)[ag](e=>aF!==e[bf]?.[al]).map(e=>e[ay]),ashore:A,shore:L.map(e=>e[ay]),distances:G,roster:Z,nearest:U,on_deck:T,deck_id:M(y),boarding:ve(y,T),place_id:e[au]?await x(game,e[au]):null}}})

