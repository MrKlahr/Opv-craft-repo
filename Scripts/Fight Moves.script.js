// $craft {"referenceId":"01a275f7-551a-726e-b59a-c610e2d7dbf4","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="includes",ad="filter",af="$referenceId",ag="people",ah="startsWith",ai="name",aj="fields",ak="square",al="scene_state",am="fileTypeSlug",an="label",ao="Support",ap="temporary_effects",aq="find",ar="isPlayer",au="stringify",av="Last player end",aw="slice",ax="replace",ay="entries",az="An Effects row is full: clear what has ended, then run this again.",aA="Fighters",aB="health_increment",aC="Use the latest card.",aD="count",aE="boost",aF="No open entry square. The reinforcements stay outside.",aG="fighters",aH="push",aI="Fight ID",aJ="trackers",aK="Move",aL="encounter",aM="details",aN="some",aO="card_marks",aP="$name",aQ="Charging",aR="split",aS="toLowerCase",aT="ally",aU="fight",aV="Fight source",aW="character",aX="Exceed Limitations",aY="Effects",aZ="enemy",a$="text",a_="stamina",a0="round",a1="concat",a2="immobilized",a3="operationAvailability",a4="overdrives_used",a5="Indomitable",a6="file",a7="ammunition-limit",a8="number",a9="hidden",ba=", ",bb="parse",bc=":",bd="neutral",bf="unknown",bg="valor",bh="movement-limit",bi="target",bj="source",bk="distances",bl="join",bm="Rounds closed",bn="primaryFaction",bo="—",bp="Grid unavailable. Retry.",bq="Attack",br="Fight Weaken",bs="skill_files",bt="set-up-limit",bu="attack",bv=" is no longer available.",bw="test",bx="kind",bz="Fight Boost",bA="Unbreakable",bB="▼",bC="▲",bD="flatMap",bE="update",bF="max_hp",bG="targets",bH="impassable",bI="with ",bJ="flaw_files",bK="prone",bL="ultimate-valor-limit",bM="critical_health_threshold",bN="Open the map again.",bO=" ",bP="legacy",bQ="not enough Stamina",bR="Where now",bS="passengers",bT="No swap: ",bU="the route changed",bV="act:",bW="dead",bX=" (fight)",bY="value",bZ=" | ",b$="order",b_="skill",b0="Pirate Deckhand",b1="blocked",b2="|",b3=".",b4="Needs 3 Valor.",b5="sign",b6="isParentMap",b7="fromEntries",b8="names",b9="lastIndexOf",ca="Guests aboard",cb="MOVE_BLOCKED",cc="shapes",cd="distance",cf="sensed",cg="enhancement_source",ch=" · ",ci="shaken",cj=" to ",ck="reload",cl="basic-strike",cm="Basic Strike",cn="signal",co="mv:",cp="body",cq=" stands on ",cr="side",cs="current",ct="fight:boost",cu="Fight flaws",cv="agility",cw="Split Party",cx="exec",cy="trim",cz="Party",cA="strength",cB=": ",cC="clear",cD="active_attributes",cE=" and ",cF="grid",cG="sm:",cH="flunky",cI="getMany",cJ="values",cK="defending",cL="available",cM="member",cN="Support: ",cO="keys",cP=").",cQ="move",cR="cleared",cS="does",cT="reckless",cU="launched",cV="receipts",cW="affected",cX="location",cY="deployed",cZ="movement",c$="Monster",c_="records",c0="resistance",c1="check",c2="revision"
const e=e=>{throw new Error(e)},t=e=>{const t=/^([A-Z]+)(\d+)/[cx](e&&e[ak]||"")
return t?[t[1][aR]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let n=0
const a=e=>/^f/i[bw](e)?6.56:/^km/i[bw](e)?.002:2
async function s(game){const e=JSON[bb](JSON[au](await game.currentState.get())),t=e.map&&e.map[cF]&&e.map[cF][ak]
return n=t&&t[bY]?a(t.unit):0,e}function r(e,a,s){if(n)return e/n
const r=t(a),i=t(s),o=r&&i?Math.hypot(r[0]-i[0],r[1]-i[1]):0,l=o>=2?e/o:1.5
return l>=3.3?e/6.56:l<.2?500*e:e/2}const i={character:"Character",monster:"Monster"},o="Valor combat",l={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},c=e=>String(e??"")[aS](),f=e=>(e&&e[aJ]||[])[aq](e=>e[ai]===o),d=e=>{const t=e&&e[aM]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cx](n??"")
return a8==typeof n?n:a?+a[1]:null},u=e=>e[aN](e=>bB===e[b5]&&"solid"===e[cp])
function m(e){return e&&bo!==String(e)[cy]()?String(e)[aR](bZ).map(e=>e[cy]())[ad](Boolean).map(e=>{const t=bC===e[0]||bB===e[0]?e[0]:"",n=(t?e[aw](1):e)[cy]()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[bw](n),body:c(n[ax](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function p(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const s of e){if(!s[b5]||!s[cp][ac](bc))continue
if((t||[])[aN](e=>e&&s[cp][ac](e)))continue
let e=s[cp][ax](/slow to act/g,bO)[ax](/\(slow\)/g,bO)
for(const t of Object[cO](l)){const s=e.indexOf(t)
if(s<0)continue
const r=/^\s*(?:rank\s*)?(\d+)/[cx](e[aw](s+t[aa])),i=r?Math.max(1,Number(r[1])):1,[o,c,f]=l[t]
n[o]+=c+f*(i-1),a[aH](ie(t[ax](/ /g,"-"))+bO+i),e=e[aw](0,s)+bO+e[aw](s+t[aa])}}return{sum:n,named:a}}const h=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],g=e=>({col:e[0]-1,row:e[1]-1}),w=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),y=(e,n,a,s)=>{const r=n[ag][aq](e=>e!==a&&e[ak]&&String(t(e))===String(s))
return s[0]<1||s[1]<1||s[0]>(e[cF].columns||999)||s[1]>(e[cF].rows||999)?"the map's edge":j(e,s)||(r?r[ai]+cq+h(s):"")}
async function b(game,e,t,n){const a={...n},r=a[aJ]&&a[aJ][o]||f(await s(game)),i=r&&r[aj][aq](e=>aA===e[an]),l=i&&i[ay][aq](t=>t.ref&&c(t.ref[ai])===c(e)),d=l&&l[aj][aq](e=>aY===e[an])
if(d&&/▲ ?cover/i[bw](d[a$]||"")){const{name:e,...t}=r
a[aJ]={...a[aJ],[o]:{...t,fields:r[aj].map(e=>e!==i?e:{...e,entries:e[ay].map(e=>e!==l?e:{...e,fields:e[aj].map(e=>e!==d?e:{...e,text:m(e[a$])[ad](e=>!/^▲ ?cover/i[bw](e.raw)).map(e=>e.raw)[bl](bZ)||bo})})})}}}try{return await game.currentState.update({...a,people:{[e]:{to:g(t)}}}),null}catch(e){if(e&&cb===e.code)return String(e.message||b1)
throw e}}const k=(e,n,a,s)=>((e,n)=>{const[a,s=a]=String(e?.[ak]||"")[aR]("–").map(e=>t({square:e})),r=[]
for(let e=0;e<=(a?s[0]-a[0]:0);e++)for(let t=0;t<=(a?s[1]-a[1]:0);t++)r[aH]([n[0]+e,n[1]+t])
return r})(a,s).map(t=>y(e,n,a,t))[aq](Boolean)||"",v=(e,t)=>Boolean(t)&&((e&&e[al]||{})[aO]||[])[ac]("roll:"+t),S="Script Memory",_=async(game,e)=>await game.files(S).get(S)||(e?await game.files(S).create({name:S,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),x=async(game,e,t)=>{const n=await _(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON[bb](JSON[au](a))},M=(game,e)=>x(game,"marks",e)
async function I(game,e){const t=e.map
if(!t?.[cF]||t[b6])return null
try{const e=await((await game.currentLocation())?.map({include:[cc]}))
if(e?.[cF])return e}catch(e){if(e?.code)throw e}const n=new Error(bp)
throw n.code="GRID",n}const O=new WeakMap,q=e=>{let n=O.get(e)
if(!n){O.set(e,n=new Set)
for(const a of e.squares||[]){const[e,s=e]=a[aR](bc).map(e=>t({square:e}))
for(let t=e[0];t<=s[0];t++)for(let a=e[1];a<=s[1];a++)n.add(t+","+a)}}return n},$=(e,t,n)=>(e.terrain[aq](e=>n(e)&&q(e).has(t[0]+","+t[1]))||{})[ai],j=(e,t)=>$(e,t,e=>bH===e[bx]||b1===e[cZ]),N=(e,t)=>$(e,t,e=>/costs double/i[bw](e.note)),F=(e,t)=>({...e,people:e[ag][bD](e=>e!==t&&e[ak]?.[ac]("–")?[...q({squares:[e[ak][ax]("–",bc)]})].map(t=>({...e,square:h(t[aR](",").map(Number))})):e)})
function P(e,t,n,a){const{name:s,...r}=e,i=e[aj].map(e=>{if(av===e[an]&&(bq===n||ao===n)&&a>0){const n=e[a$][aR](b2)
if(n[1]===t)return n[4]=(+n[4]||0)+a,{...e,text:n[bl](b2)}}return aA!==e[an]?e:{...e,entries:e[ay].map(e=>c(e.ref?.[ai])!==c(t)?e:{...e,fields:e[aj].map(e=>e[an]===n?{...e,value:Math.max(0,(e[bY]||0)-1)}:e)})}})
return{trackers:{[o]:{...r,fields:i}}}}function C(e,t,n){const a=e?.[aj][aq](e=>aA===e[an])?.[ay][aq](e=>c(e.ref?.[ai])===c(t))
return a?.[aj][aN](e=>e[an]===(n||aK)&&e[bY]>0)}const A=(e,t,n)=>F(e,t)[ag][aN](e=>e!==t&&e[ak]===n)?n+" is occupied":""
function T(e,t,n,a){if(!n?.[aa])return""
!function(e,t){const n=(t[ay]||[]).map(e=>c(e[ai]))
for(const t of e[ag])!t[a6]||aT!==t[cr]||t[ar]||n[ac](c(t[ai]))||(t[cr]=bd)}(e,a)
const s=(e=>({...e,people:e[ag][ad](e=>aT!==e[cr]&&!/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[bw](e.out))}))(F(e,t))[ag][aq](e=>e!==t&&n[ac](e[ak]))
return s?s[ai]+cq+s[ak]:""}async function W(game,e){const n=await game.playerCharacter(),a=(n&&n[al]||{})[aO]||[],r=[]
if(!a[aN](e=>/^(hit|mv):/[bw](e)))return r
for(const e of a){const[t,n,a,s,...i]=e[aR](bc)
"hit"===t&&r[aH](await D(game,{hit_for:+n,target:{name:i[bl](bc),flunky:a>0,max:+s}}))}let i=a[ad](e=>!/^(hit|mv):/[bw](e)),o=n[a_]||0
for(const n of a[ad](e=>/^mv:/[bw](e))){const[,a,l,...c]=n[aR](bc),{cost:d=0,split:u,id:m,square:p,distance:h,via:g,routeCost:w}=c[aa]?JSON[bb](c[bl](bc)):{},y=await s(game),k=y[ag][aq](e=>e[ar]),v=f(y),S=v?.[aj][aq](e=>b$===e[bx]),_=(v?.[aj][aq](e=>aI===e[an])?.[a$]||bP)+bc+S?.[a0]+bc+S?.[cs],x=k&&!k.out&&v?m&&m!==_?"turn changed":p&&p!==k[ak]?"your position changed":C(v,k[ai],l)?d>o?bQ:T(y,k,g,S)||A(y,k,a)||w&&await V(game,y,k,a,g,w,e)||await b(game,k[ai],t({square:a}),P(v,k[ai],l,h)):"action already spent":"cannot move"
x?(r[aH]("Saved move to "+a+" blocked ("+x+"); pip not spent."),i=i.map(e=>{if(!e[ah](bV))return e
const t=JSON[bb](e[aw](4))
return t.batch===a?bV+JSON[au]({...t,batch:b1}):e})):(r[aH]("Moved to "+a+b3),o-=d,u&&i[aH](cG+m+bc+u),aK===l&&(i=i[ad](e=>!e[ah](cG))))}return await n[bE]({...o!==(n[a_]||0)&&{stamina:o},scene_state:{...n[al],card_marks:i}}),r}async function D(game,e){const t=e[bi],n=await s(game),a=n[ag][aq](e=>c(e[ai])===c(t[ai]))
if(!a||a[a6]||bW===a.out)return t[ai]+": not written."
const r=a.of&&!t.max?await game.files(i[a.of[am]]||c$).get(a.of):null
if(t[cH]||r&&cH===r.npc_type)return await async function(game,e,t){const n=f(e),a=[][a1](t||[]),s={},r=n&&a[aa]&&await M(game,"Promoted")||{},i=a[aa]?a[ad](e=>!r[e])[aa]:1
if(n){const{name:e,...t}=n
s[aJ]={[o]:{...t,fields:n[aj].map(e=>aD===e[bx]&&"Flunkies standing"===e[an]?{...e,value:Math.max(0,(e[bY]||0)-i)}:e)}}}return a[aa]&&(s[ag]=Object[b7](a.map(e=>[e,{out:"down"}]))),(s[aJ]||s[ag])&&await game.currentState.update(s),n}(game,n,a[ai]),a[ai]+" falls."
const l=t.max||r&&r[bF]||0,u=(d(a)??l)-e.hit_for
return await game.currentState.update({people:{[a[ai]]:{details:{hp:u},out:u<=0?"down":null}}}),a[ai]+" takes "+e.hit_for+" ("+u+"/"+l+(u>0?cP:", down).")}const E="f5x"
async function B(e,t,n,a){if(!a&&e.by!==E)return async function(game,e="Run Fight."){throw new Error((await _(game))?.[aU]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(t.game)
const s=t.game,r=s.currentState,i=[0,0,0],o=new Map,game={currentState:{get:()=>r.get(),turnOrder:()=>r.turnOrder(),update:(...e)=>(i[0]++,r[bE](...e))},files:e=>{const t=s.files(e)
return{get:async(n,a)=>{const s=!a&&n&&e+b2+(n[ab]||n.slug||n[ai]||n),r=s&&o.get(s)
if(r)return r
i[1]++
const l=await t.get(n,a)
return s&&l&&o.set(s,l),l},getMany:(e,...n)=>(i[1]+=(e||[])[aa]||1,t[cI](e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(i[2]++,s.roll(...e)),playerCharacter:async()=>{const e=o.get("pc")||(i[1]++,await s.playerCharacter())
return e&&o.set("pc",e),e},currentLocation:()=>(i[1]+=2,s.currentLocation()),get currentTurn(){return s.currentTurn}},l=await n(e,{...t,game,spent:i})
return a||!l||"object"!=typeof l||Array.isArray(l)?l:{...l,spent:i}}const R=game=>game.playerCharacter(),J=game=>game.files("Character")
async function L(game,e,n,a,s,r){const i=t(n)
if(!e.map?.[cF]||e.map[b6]||!i)return null
const o=await game.currentLocation()
let l=await(o?.map())
if(s&&l?.terrain[aN](e=>bH===e[bx]||"normal"!==e[cZ]||/costs double/i[bw](e.note))&&(r[1]++,l=await o.map({include:[cc]})),!l?.[cF]){const e=new Error(bp)
throw e.code="GRID",e}if(s&&ak!==l[cF][bx])return null
const c=await l.walk(g(i),g(a)),f=[]
if(!c.reachable)return null
let d=i,u=0
for(const e of c.path[aw](1)){const t=[e.col+1,e.row+1].map((e,t)=>e-d[t]),n=Math.max(...t.map(Math.abs)),a=d
for(let e=1;e<=n;e++){const r=a.map((a,s)=>Math[a0](a+t[s]*e/n))
if(s&&(j(l,r)||r[0]!==d[0]&&r[1]!==d[1]&&(j(l,[r[0],d[1]])||j(l,[d[0],r[1]]))))return null
u+=je(l,d,r)*(s&&N(l,r)?2:1),f[aH](h(r)),d=r}}return f.pop()===h(a)?{via:f,distance:u*$e(e)}:null}async function V(game,e,n,a,s,r,i){const o=await L(game,e,n,t({square:a}),!0,i)
return o&&o[cd]===r&&String(s)===String(o.via)?"":bU}const z=e=>String(e||"")[cy]()[ax](/ +\d+$/,""),U=e=>/\bpirates$/i[bw](z(e))
async function G(game,e,t,n){if(!U(e))return null
const a=await game.files("Faction").get(z(e))
if(!a?.monsters?.[aa])return null
const s=(await game.files("Monster").getMany(a.monsters)).filter(e=>{return cH===e?.npc_type&&(t=e[af],!["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ac](t))
var t})
if(!s[aa])return null
const r=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:s[aq](e=>e[af]===r?.[af])||s.sort((e,t)=>Math.abs(e.level-i)-Math.abs(t.level-i)||e.level-t.level)[0],files:s}}async function H(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[cx](String(e[ak]||"")),s=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ai],of:n,...e.what?{what:String(e.what)[aw](0,160)}:{}},...e[cr]?{side:e[cr]}:{},...s,...e[a9]?{hidden:e[a9]}:{},...!t&&e[aM]&&Object[cO](e[aM])[aa]?{details:e[aM]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ai])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object[b7](n.map(e=>[e[a6]&&e[a6][aP]||e.p[ai],{out:e.p.out}]))})}const Y=e=>((e[aJ]||[])[aq](e=>cz===e[ai])?.[aj]||[])[ad](e=>c_===e[bx]&&"Player faction"!==e[an])[bD](e=>e[ay]||[]).map(e=>String(e.ref?.[ai]||"")[aS]())[ad](Boolean),Z=(e,t,n=t[a6]?.[ai])=>[t[ai],n][aN](t=>t&&e[ac](String(t)[aS]())),K=(e,t)=>e[ar]?aT:e[cr]||(!e[a9]&&Z(t,e)?aT:null),Q=(e,t)=>new RegExp("\\b(?:away|absent|left|departed|deserted|defected|prisoner|captive|captured|imprisoned|chained|unconscious|missing|dead|in custody|no longer|off duty|"+t+")\\b")[bw](e)
function X(e,t){const n=e=>c(e)[ax](/’/g,"'")[cy](),a=n(e.situation),s=n(t[aP])[ax](/^the /,""),r=/^(?:aboard|on board) (?:the )?(.+)$/[cx](a)?.[1]
return!!(s&&r?.[ah](s)&&/^(?:$|[.,;:]|\s+[—–-]| (?:at|in|off|with|as|on)\b)/[bw](r[aw](s[aa])))&&!Q(a,"ashore|loose in")}async function ee(game){const e=e=>new Set(e),t=Object[cO],n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[cx](String(n.content||"")),s=a&&JSON[bb](a[1])
if(!s?.trails||!s[ag])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const r=await M(game,bR)||{},i=e(r.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const o=e(),l=e()
for(const e of Object[cJ](r.conflicts||{})){for(const n of e[ag]||[]){const a=e[b8]?.[n]||t(s[ag])[aq](e=>s[ag][e][7]===n)
a&&(o.add(a),s.trails[a]||=[])}for(const t of e.places||[])l.add(t)}return{unplaced:o,places:l,wait:i,review:t(r.review||{}),local:r.local||[],uncertain:r.uncertain||[],passengers:r[bS]||{},instead:e(t(r.instead||{})),trails:s.trails,people:s[ag],at:r.at||{},off:e(r.off||[]),dead:r[bW]||{}}}const te=e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[cx](String(t&&(t[an]||t)||""))||[0,1])[1])}
function ne(e,t,n,a){if(!a&&e[bW]?.[t])return"gone"
const s=function(e,t,n){if(e.unplaced?.has(t))return bf
const a=e[ag][t]?.[7],s=e.trails[t]||[],r=e.at[a]
if(e[bS]?.[a]?.[1]>(r?.[1]??-1))return bf
let i=r?.[0]||null
if(i?.[ah](bI)){const t=s[aq](e=>e[0]===r[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,o,l]of s)t>(r?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=bf:e.off.has(l)||e.wait?.has(l)?i?.[ah](bI)&&(i=bf):o[ah](bI)||(i=o))
return i}(e,t,n)
if(s?.[ah](bI)){const t=s[aw](5)
return!a&&!e[bW]?.[t]&&ne(e,t,n,1)||bf}return"crew"===s?(a||0)<2&&ne(e,"Luffy",n,(a||0)+1)||null:s}function ae(e,t,n,a){const s=e[af],r=e[aP],i=n.at[s]?.[0],o=ne(n,r,a)
if(n[bS][s]||n.unplaced.has(r)||n.places.has(t.$slug)||o&&o!==t[aP]||n[ag][r]&&n[ag][r][7]!==s)return!1
const l=c(e.situation)[cy]()
if(Q(l,"en route"))return!1
if(i)return i===t[aP]
if(/\b(?:aboard|ship|deck|camp|ashore from|offshore|sailing|on board|heading|outside|out of|back to|far from|not in)\b/[bw](l))return!1
const f=c(t[aP]),d=l[aR](/[.,;:—]/)[0][cy](),u=(d[ah](c(r)+bO)?d[aw](r[aa]+1):d)[ax](/^(?:is )?(?:currently )?(?:posted |stationed |standing |waiting |on duty |stands |patrols |stays |waits )?/,"")
return d===f||["at ","in ","on "][aN](e=>u===e+f)}async function se(game,e,n,a,s,r){if(!e.map?.[cF]||e.map[b6])return r?.[aa]?[]:Array(a).fill(null)
if(r&&!r[aa])return[]
const i=t(n)
if(!i)return[]
const o=await I(game,e),l=F(e),c=[],{columns:f,rows:d}=o[cF]
if(r)c[aH](...r.map(e=>t({square:e}))[ad](Boolean))
else{for(let e=1;e<=f;e++)c[aH]([e,1],[e,d])
for(let e=2;e<d;e++)c[aH]([1,e],[f,e])
c.sort((e,t)=>w(e,i)-w(t,i))}const u=[]
for(const e of c){const t=h(e)
if(u[ac](t)||y(o,l,null,e)||!(await o.at(t)).standable||u[aH](t),u[aa]===a)break}return u}async function re(game,e,t,n){const a=e[ag]||[],s=e=>c(e[ai])[ax](/ \d+$/,""),r=a[ad](e=>e.of&&!e[a6]&&!e.out&&aZ===e[cr]&&(!e[a9]||cf===e[a9].how)&&/ \d+$/[bw](e[ai]))
let i=n[aG]
if(!i?.[aa]&&!n[aL]){if(t[aL]||!t[aG]||!r[aa])return null
i=[]
for(const e of t[aG])e.of&&e[aD]>1&&!await game.files("Monster").get(e.of)&&!await J(game).get(e.of)||i[aH](e)
if(i[aa]===t[aG][aa])return null}if(i?.[aa]&&i[aa]<=12&&r[aa]){const e=i[ad](e=>e[aD]>1),t=[]
for(const n of i){const o=n.of&&n[aD]>1&&await game.files("Monster").get(n.of),l=o&&r[ad](e=>e.of[ab]===o[af]),f=e=>c(e[ai])===c(n[ai])||s(e)===c(n[ai]),d=l?.[aa]&&1===e[aa]&&!a[aN](f)&&l.every(e=>s(e)===s(l[0]))&&!i[aN](e=>s(e)===s(l[0]))?l[0]:l&&l[aq](f)
t[aH](d?{...n,name:d[ai],of:o[aP]}:n)}i=t}return{fighters:i,encounter:n[aL],orders:n.orders??t.orders,ambushed:n.ambushed??t.ambushed,close_start:n.close_start??t.close_start}}const ie=e=>String(e||"")[aR]("-").map(e=>e[aw](0,1).toUpperCase()+e[aw](1))[bl](bO),oe=e=>e?e[ar]?aT:e[cr]||bd:bd,le=e=>bC===e?ct:"fight:weaken",ce=e=>m(e)[ad](e=>e[b5]&&e.timed),fe=e=>e?.[aj][aq](e=>aY===e[an]),de=e=>(e[b_]||e.flaw).slug||e[b_]||e.flaw,ue=(e,t)=>(e||[]).map(e=>({[t]:e[t],rank:e.rank||1})),me=(e,t)=>"End of round "+(e+ +/·\s*(\d+)\s*rds?\s*$/[cx](t.raw)[1]-1),pe=/^Weakened: .* \(fight\)$/,he=["▲","▼"],ge={defense:"Defense",resistance:"Resistance",physical:"Strength and Agility damage",energy:"Mind and Spirit damage",defense_roll:"Defense rolls",attack_roll:"attack rolls",move:"Move"},we=e=>(e>0?"+":"")+e
function ye(e){const t=e.attacks||{}
return{defense:e.defense,resistance:e[c0],physical:t[cA],energy:t.mind,defense_roll:e.defense_roll_bonus,attack_roll:(e.attack_roll_bonus||0)-!!e[bJ]?.[aN](e=>"impaired-accuracy"===e.key),move:e[cQ]}}async function be(game,e,t,n,a){const s=le(e[b5]),r=s[aw](6),i=me(t,e),o=e.raw[aw](1)[ax](/\s*·\s*\d+\s*rds?\s*$/,"")[cy](),l=o[b9](cB),f=l<0?"":o[aw](0,l),d=n?.[bj]||f||a?.[bj]||(aE===r?"Boost":"Weaken"),u=l<0?o:o[aw](l+2),m=a&&c(d)===c(a[bj])&&a,p=n||m||f&&await game.files("Technique").get(d)
let h=aE===r?ue(p?.skill_grants,b_):[],g="weaken"===r||n||m||p?.limits?.[aN](e=>"grant-flaw-limit"===e.key)?ue(p?.flaw_grants,"flaw"):[]
const w=[...h,...g]
if(!n&&c(w.map(e=>ie(de(e))+bO+e.rank)[bl](ba))!==c(u)){const e=u[aR](/,\s*/).map(e=>/^([A-Za-z][A-Za-z' -]*?)\s+(?:rank\s+)?([1-9]\d*)$/i[cx](e))
if(e[aa]>8||e[aN](e=>!e))return null
h=[],g=[]
for(const[,t,n]of e){const e=w[aq](e=>c(ie(de(e)))===c(t)),a=aE===r&&(e?.[b_]||!e&&await game.files("Valor Skill").get(t))
if(a)h[aH]({skill:a,rank:+n})
else{const a=e?.flaw||await game.files("Valor Flaw").get(t)
if(!a)return null
g[aH]({flaw:a,rank:+n})}}}return h[aa]||g[aa]?{key:s,kind:r,source:d,expires:i,skill_grants:h,flaw_grants:g}:null}async function ke(game,e,t,n,a,s){const r=e[ap]||[],i=r[ad](e=>!he[aN](t=>e.key===le(t))),o=(a?.gives||[])[ad](e=>"Solid"!==e).map(e=>e+bX)
for(const e of t){const t=r[aq](t=>t.key===le(e[b5])),s=a?.[aE]&&bC===e[b5]||a?.flaws?.[aa]&&bB===e[b5]?a:null,l=await be(game,e,n,s,t)
l&&!i[aN](e=>e[bx]===l[bx]&&e[bj]===l[bj])&&(i[aH](l),"weaken"===l[bx]&&o[aH]("Weakened: "+l.flaw_grants.map(e=>ie(de(e))+bO+e.rank)[bl](ba)+bX))}const l={}
JSON[au](r)!==JSON[au](i)&&(l[ap]=i)
const f=e.conditions||[],d=f[ad](e=>!a?.[cR]?.[ac](c(e))&&!pe[bw](e)&&!o[ac](e))[a1](o)
JSON[au](f)!==JSON[au](d)&&(l.conditions=d)
const u=a?.[aE]&&ye(e)
if(Object[cO](l)[aa]&&(await e[bE](l),s.saves++),u){const t=ye(e),n=Object[cO](ge)[ad](e=>t[e]!==u[e]).map(e=>ge[e]+bO+we(t[e]-u[e]))
aE!==(e[cg]||aE)&&n[aH]("inactive while enhancements use "+e[cg]),s[cS][aH](...n)}}function ve(e,t,n,a,s,r){const i={},o=t[aM]||{}
for(const e of he){const t=n[aq](t=>t[b5]===e),s=bC===e?bz:br
t?i[s]=t.raw[aw](1)[ax](/\s*·\s*\d+\s*rds?\s*$/,"")[cy]()[aw](0,128)+ch+me(a,t):null!=o[s]&&(i[s]=null)}!n[aN](e=>bC===e[b5])&&o[aV]&&(i[aV]=null)
const c=e=>({...e,body:"x: "+e[cp][aw](e[cp][b9](cB)+1)}),f=p(n.map(c),[]).sum,d=[],u=[]
for(const t of n){const n=c(t)[cp][aw](3)[cy]()[aR](/,\s*/)
for(const a of n){const n=/^([a-z][a-z -]*?) (\d+)$/[cx](a)
if(!n)continue
const s=n[1][ax](/ /g,"-"),r=+n[2],i=bB===t[b5]||/^(weak |impaired |slow|energy vulnerability)/[bw](n[1]),o=(e?.[i?bJ:bs]||[])[aq](e=>e.key===s)?.rank||0
if((i?u:d)[aH](s+bO+(o+r)),o&&l[n[1]]){const[e,t,a]=l[n[1]]
f[e]+=a-t}"great-accuracy"!==s||o||f.attack_roll++}}for(const[e,t]of[["Fight skills",d],[cu,u]])t[aa]?i[e]=t[bl](ba):null!=o[e]&&(i[e]=null)
for(const t of Object[cO](ge)){const n=ge[t],a="Fight "+("physical"===t||"energy"===t?t+" damage":n),l=f[t]
l?(i[a]=["defense",c0,cQ][ac](t)?Math.max(0,(e?.[t]||0)+l):l,r&&s[cS][aH](n+bO+we(l))):null!=o[a]&&(i[a]=null)}return Object[b7](Object[ay](i)[ad](([e,t])=>t!==o[e]))}async function Se(game,t){if(t[bb])return p(t[bb],[])
const n=await s(game),a=f(n),r={saves:0,does:[]}
if(!a&&!t.end)return r
let l
t.open&&Object.assign(r,function(game,e,{who:t,nr:n,round:a,me:s,isMaster:r,closeNow:i,wraps:o,ambush:l,activeFightId:c,endingPlayer:f}){const d={round:a},p=e[aj][aq](e=>bm===e[an]),h=e[aj][aq](e=>aI===e[an]),g=e[aj][aq](e=>av===e[an]),w=[]
let y={Attack:1,Move:1,Support:1}
const b=[]
let k=e[aj].map(e=>i&&aD===e[bx]&&bm===e[an]?{...e,value:d[a0]}:c_!==e[bx]||aA!==e[an]?e:{...e,entries:e[ay].map(e=>{let n=e
if(i&&(n={...n,fields:n[aj].map(t=>{if(a$!==t[bx]||aY!==t[an])return t
const n=function(e){if(!e||bo===e)return{text:bo,ended:[]}
const t=[],n=[]
for(const a of e[aR](bZ)){const e=a[cy](),s=/·\s*(\d+)\s*rds?\s*$/[cx](e)
if(!s){t[aH](e)
continue}const r=s[1]-1
r<=0?n[aH](e[ax](/\s*·\s*\d+\s*rds?\s*$/,"")):t[aH](e[ax](/·\s*\d+\s*rds?\s*$/,"· "+r+" rds"))}return{text:t[aa]?t[bl](bZ):bo,ended:n}}(t[a$])
for(const t of n.ended)b[aH](e.ref[ai]+cB+t)
return{...t,text:n[a$]}})}),!n.ref||n.ref[ai][aS]()!==t[aS]())return n
const a=function(e,t,n){const a={}
let s=bo
for(const t of e)aD===t[bx]&&[bq,aK,ao][ac](t[an])&&(a[t[an]]=t.max||1),a$===t[bx]&&aY===t[an]&&(s=t[a$])
let r=m(s)
const i=[],o=e=>r[aN](t=>t[cp][ah](e)),l=(e,t)=>{r=r[ad](t=>!t[cp][ah](e)),i[aH](t)}
if(o(cK)&&l(cK,"Defending ended"),o("aim")&&l("aim","Aim ended"),o(cT)&&l(cT,"Reckless ended"),o("guard")&&l("guard","Guard ended"),u(r)&&(r=r[ad](e=>!u([e])),i[aH]("back to their element (Solid ended)")),o(cU)&&l(cU,"back on the ground (Launched ended)"),t&&n){const e={immobilized:"broke free of Immobilized",prone:"stood up from Prone",shaken:"shook off Shaken"},t=[a2,bK,ci][ad](e=>o(e))[aw](0,2),n=t[ac](a2)?a[aK]?aK:a[ao]?ao:null:a[ao]?ao:a[aK]?aK:null
if(2===t[aa]&&n){for(const a of t)l(a,e[a]+" (Master: two with one "+n+" action)")
a[n]-=1}}return t&&(o(a2)&&a[aK]&&(l(a2,"broke free of Immobilized with the Move action"),a[aK]=0),o(bK)&&(a[aK]?(l(bK,"stood up from Prone with the Move action"),a[aK]=0):a[ao]&&(l(bK,"stood up from Prone with the Support action"),a[ao]-=1)),o(ci)&&a[ao]&&(l(ci,"shook off Shaken with the Support action"),a[ao]-=1)),{fields:e.map(e=>aD===e[bx]&&e[an] in a?{...e,value:a[e[an]]}:a$===e[bx]&&aY===e[an]?{...e,text:r[aa]?r.map(e=>e.raw)[bl](bZ):bo}:e),cleared:i,pips:a}}(n[aj],!s?.[ar],r)
for(const e of a[cR])w[aH](e)
return y=a.pips,{...n,fields:a[aj]}})})
i&&!p&&(k=[...k,{kind:aD,label:bm,value:d[a0],min:0,display:a8,hidden:!0}]),o&&!0===l&&(k=k.map(e=>"list"===e[bx]&&"Valor holders"===e[an]?{...e,items:(e.items||[]).map(e=>({...e,note:((/master/[bw](e.note)?"master ":"")+"r"+(d[a0]+1))[cy]()}))}:e)),h||k[aH]({kind:a$,label:aI,text:c,hidden:!0})
const v={kind:a$,label:av,text:(f?game.currentTurn:g?g[a$][aR](b2)[0]:"")+b2+(s?.[ai]||t)+b2+(s?.[ak]||""),hidden:!0}
return k=g?k.map(e=>e===g?v:e):k[a1]([v]),k=k.map(e=>b$===e[bx]?{...e,current:t,round:n}:e),e[aj]=k,{cleared:w,myPips:y,ended:b}}(game,a,t))
const d=a?.[aj][aq](e=>aA===e[an])?.[ay]||[]
if(t.play){const e=await x(game,aU,"now"),t=e?.beats||[],s=t[aq](e=>e.if_paid)
s&&(v(await R(game),e.reaction)&&(s.result=s.if_paid,delete s.effects),delete s.if_paid,r.beats=t)
const i=n[ag][aq](e=>e[ar]),[,o,l]=a[aj][aq](e=>av===e[an])?.[a$][aR](b2)||[],c=a[aj][aq](e=>b$===e[bx])
if(i&&c?.[cs]===i[ai]){const e="id:"+(a[aj][aq](e=>aI===e[an])?.[a$]||bP)+bc+c[a0]+bc+i[ai]+bc,n=(await x(game,aU,cV))?.[aq](t=>t[a$]?.[ah](e)),s=/ ~Dx?\d+:\d+:(.+)$/[cx](n?.note)?.[1]
if(s&&v(await R(game),n[a$][aw](3))){const e=[...t].reverse()[aq](e=>e.by===i[ai]&&e.at===s)
"miss"===e?.result&&(e.result="hit",r.beats=t)}if(i[ak]&&o===i[ai]&&l&&l!==i[ak]){const e=o+" moves from "+l+cj+i[ak]+b3
t[ac](e)||(r.beats=[...t,e][aw](-18))}}}if(t[aE]){const a=[]
for(const e of t[aE]){const s=fe(d[aq](t=>c(t.ref?.[ai])===e)),r=ce(s?.[a$])[aq](e=>bC===e[b5]&&!e[cp][ac](bc))
if(r){const a=n[ag][aq](t=>c(t[ai])===e),s=aW===a?.[a6]?.[am]&&await J(game).get(a[a6]),i=s?.[ap]?.[aq](e=>ct===e.key)?.[bj]||a?.[aM]?.[aV]
if(i?c(i)===c(t[bj]):r[cp]===c(t.skills[bl](ba)))continue}a[aH](e)}a[aa]||e(t[bj]+" is already active on every eligible target. Nothing was used."),t[aE]=a,r.recipients=a}if((t[aE]||t.hit||t[cC])&&(l=function(t,n,a){const s=!!n[aE],r=s?bC:bB,i=s?n[aE]:[c(n.hit||n[cC])],o=new Set
for(const a of t){const t=c(a.ref?.[ai]),l=fe(a)
if(l&&i[ac](t)){const a=m(l[a$]),i=n.skills||n.flaws||[]
n[cC]&&(n[cR]=a[ad](e=>bB===e[b5]).map(e=>e[cp]+bX))
const c=a[ad](e=>n[cC]?bB!==e[b5]:!(i[aa]&&e[b5]===r&&e.timed)).map(e=>e.raw),f=e=>c[a1](i[aa]?[r+bO+e+i[bl](ba)+ch+n.rounds+" rds"]:[],(n.gives||[]).map(e=>"▼ "+e))[bl](bZ)||bo,d=f(n[bj]+cB),u=d[aa]<=160?d:f("")
if(u[aa]>160){if(!s)return null
e(az)}l[a$]=u,o.add(t)}if(n.spend&&t===c(n.userName)){const e=a[aj][aq](e=>e[an]===n.spend)
e&&(e[bY]=Math.max(0,(e[bY]||0)-1))}}return o.size!==i[aa]&&e(az),a.written=!0,o}(d,t,r),!l))return r
const h={}
if(l||t.open){const{name:e,...t}=a
h[aJ]={[o]:t}}if(!t.open||t.closeNow){const e=await x(game,aU,cW)||[],s=new Set(e),o={},f=new Map(n[ag].map(e=>[c(e[ai]),e])),u=a?.[aj][aq](e=>b$===e[bx])?.[a0]||1,m=new Set
for(const e of d){const n=c(e.ref?.[ai]),a=f.get(n)
if(!a||l&&!l.has(n))continue
const d=r[cS][aa],p=t.end?[]:ce(fe(e)?.[a$]),h=aW===a[a6]?.[am]&&a[a6][ab]
if(h){if(!l&&!p[aa]&&!s.has(h))continue
const e=await J(game).get(a[a6])
if(!e)continue
await ke(game,e,p,u,l&&t,r),m.add(h),p[aa]?s.add(h):s.delete(h)}else if(!a[a6]&&(p[aa]||a[aM]?.[bz]||a[aM]?.[br])){const e=i[a.of?.[am]],n=ve(e&&p[aa]?await game.files(e).get(a.of):null,a,p,u,r,t[aE])
t[aE]&&(n[aV]=t[bj]),Object[cO](n)[aa]&&(o[a[ai]]={details:n})}if(t[aE]?.[aa]>1){const e=r[cS].splice(d)
r[cS][aH](a[ai]+cB+(e[aa]?e:t.skills)[bl](ba))}}if(!l){for(const t of e)if(!m.has(t)){const e=await J(game).get(t)
e&&await ke(game,e,[],u,null,r),s.delete(t)}for(const e of n[ag])e[a6]||!e[aM]?.[bz]&&!e[aM]?.[br]||d[aN](t=>c(t.ref?.[ai])===c(e[ai]))||(o[e[ai]]={details:ve(null,e,[],u,r)})}Object[cO](o)[aa]&&(h[ag]=o),r.held=s.size,(s.size!==e[aa]||e[aN](e=>!s.has(e)))&&(await async function(game,e,t,n){const a=await _(game,!0),s={...a&&a[aU]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[bE]({[e]:s})}(game,aU,cW,s.size?[...s]:null),r.saves++)}if(t.open&&t.nr>3&&t.nr%3==1&&r.myPips[ao]){const e=n[ag][aq](e=>e[ai]===t.me[ai]),a=e?.[a6]||e?.of
if(a&&i[a[am]]){const n=await game.files(i[a[am]]).get(a),s={...e[aM],...h[ag]?.[e[ai]]?.[aM]}
if(n?.[bJ]?.[aN](e=>"fuel-dependency"===e.key)||/\bfuel-dependency /[bw](s[cu]||"")){const e=d[aq](e=>c(e.ref?.[ai])===c(t.who))?.[aj][aq](e=>ao===e[an])
e&&(e[bY]=r.myPips[ao]=0),r[cR][aH]("Fuel Dependency: refuelling took the Support action")}}}return Object[cO](h)[aa]&&await game.currentState.update(h),r[cS]=[...new Set(r[cS])],r}const _e=(e,t)=>(e&&e[bs]||[])[a1](e&&e[bJ]||[])[bD](e=>(e&&e.tr||[])[ad](e=>e&&e.when===t).map(t=>({does:t[cS],n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ai]||e.key||"a Skill",crit:!!t.only_critical})))
function xe(e){for(const n of e[ag])for(const a of e[ag]){const e=n!==a&&n[bk]?n[bk][a[ai]]:null,s=t(n),i=t(a),o=s&&i?Math.hypot(s[0]-i[0],s[1]-i[1]):0
if(a8==typeof e&&o>=2)return r(e,n,a)/o}return null}const Me=e=>e?.[aq](e=>aI===e[an])?.[a$]||bP
function Ie(e,n){const a=f(e)?.[aj][aq](e=>av===e[an]),[,s,r]=String(a?.[a$]||"")[aR](b2),i=t({square:r}),o=t(n),l=xe(e)
return n&&s===n[ai]&&i&&o&&l?Math.hypot(i[0]-o[0],i[1]-o[1])*l:null}const Oe=(e,t)=>{const n=t=>((e||[])[aq](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bF]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aB]||0)}
function qe(e,t,n){const a=t=>(e||[])[aq](e=>e.key===t),s=e=>(a(e)||{}).rank||0,r=t.hp||0,i=t[bF]||0,o=s("valor-limit")||s(bL)
if(o&&o>(t[bg]||0))return"Needs Valor "+o+" (has "+(t[bg]||0)+cP
if(s("vitality-limit")&&r<=(t[bM]??Math[a0](.4*i)))return"Cannot be used at Critical Health."
if(s("injury-limit")&&r>i-(t[aB]||Math[a0](i/5)))return"Only after losing a fifth of their Health."
if(Oe(e,t)&&r<=Oe(e,t))return"Costs "+Oe(e,t)+" Health (has "+r+cP
const l=a("form-limit"),f=c(t.active_form||"base")
if(l&&(l[bi]?c(l[bi])!==f:"base"===f))return"Only in "+(l[bi]||"a transformed")+" form."
if(!n)return null
const d=(n.mine||[])[ad](e=>c(e[cQ])===c(n[ai])&&"charge"!==e.at),u=new Set(d[ad](e=>ck!==e.at).map(e=>e[a0])).size,m=d[ad](e=>ck===e.at)[aa]+(t[al]?.[aO]||[])[ad](e=>e==="reload:"+n.fid+bc+c(n[ai]))[aa]
if(s(a7)&&u>=4-s(a7))return"Out of ammunition: "+(4-s(a7))+" uses a fight."
if(s("reload-limit")&&u>m)return"Reload it first: a Support action."
if(s(bt)&&(n[a0]||1)<=s(bt))return"Usable from round "+(s(bt)+1)+b3
const p=a("sequence-limit"),h=(n.mine||[])[ad](e=>ck!==e.at&&"charge"!==e.at).map(e=>c(e[cQ]))
return p&&p[bi]&&Math.max(-1,...h.map((e,t)=>e.endsWith(c(p[bi]))?t:-1))<=h[b9](c(n[ai]))?"Use "+p[bi]+" first (Combo).":!s("airborne-limit")&&!s("drop-limit")||n.flying?s("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":s(bh)&&null!=n.moved&&n.moved+.5<s(bh)?"Move "+s(bh)+" spaces first (Run-up).":null:"Only while Flying."}const $e=e=>{const t=e.map&&e.map[cF]&&e.map[cF][ak]
return t&&t[bY]?t[bY]/a(t.unit):xe(e)},je=(e,t,n)=>{const a=Math.abs(t[0]-n[0]),s=Math.abs(t[1]-n[1])
return Math.max(a,s)+Math.min(a,s)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e[cF]||{}).measurement]??Math.SQRT2-1)},Ne={Unbreakable:3,"Exceed Limitations":3,"Burst of Speed":3,"Sudden Action":3,Indomitable:3,"Desperate Action":3,Charging:0},Fe={acceleration:"dexterity 1",analysis:"intuition 1","burning-passion":"resolve 1","resolute-aura":"aura 1","strength-of-will":"muscle 1","hardened-defense":"defense 8","hardened-resistance":"resistance 8","fighting-spirit":"strength_attack 8 agility_attack 8","blazing-might":"mind_attack 8 spirit_attack 8"},Pe=(e,t)=>Fe[e][aR](bO).reduce((e,n,a,s)=>a%2?e:e[a1]([{stat:n,amount:Number(s[a+1])+("8"===s[a+1]?4*Math.max(0,(t||1)-1):0)}]),[]),Ce={"Burst of Speed":{Move:1},"Sudden Action":{Support:1},Charging:{Attack:0,Move:0,Support:0}},Ae="Determination",Te="Desperate Action",We=e=>aQ===e?"end":e===Ae||e===Te||Ce[e]?"play":null,De=(e,t)=>"Burst of Speed"===e&&t[aK]?"Spend Move first.":"Sudden Action"===e&&t[ao]?"Spend Support first.":null
function Ee(e){const t=e.attacks||{},n=(t[cA]||0)>=(t[cv]||0)?cA:cv
return{key:cl,name:cm,core:"damage",core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cD]||{})[cv===n?"dexterity":"muscle"]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}function Be(e,t){const n=e=>t[aN](t=>c(e[ai])===c(t[ai])||c(e[ai])[ah](c(t[ai])+bO)),a=e=>!e[a6]&&e.of&&(e.of[ab]||e.of[ai]),s=e[ag][ad](n).map(a)[ad](Boolean)
return e=>n(e)||s[ac](a(e))}async function Re(e,t){const n=await scripts.fightRoster({by:E,spend:{offer:{id:e.id[aw](3),side:bu,...e.deathblow&&{deathblow:!0},hit_for:e.hit_for,target:{name:e[bi],file:e[bi]}},how:"determination",now:!!t}})
return{said:n[a$],saves:2,chosen:"Determination: the attack on "+e[bi]+" hits.",gm:"3 Valor spent, already written. "+n[a$]+" Narrate the miss turning into a hit."}}const Je=e=>!e[a9]||cf===e[a9].how
async function Le(e,n,a,s,r,i,o,l){if(k(e,n,a,r))return"Set attack.rush_to to an open square."
const c=async(t,n)=>(await e.walk(g(t),g(n))).path,f=async(f,d)=>{const u="Blocked or too far. Pick a closer square.",m={},p=[s]
let h,g=0,w=s,y=null
for(const s of f){const[r,l]=w,c=s.col+1-r,f=s.row+1-l,b=Math.max(Math.abs(c),Math.abs(f))
if(c&&f&&c*c!==f*f)return u
for(let s=1;s<=b;s++){const k=[r+c*s/b,l+f*s/b]
if(j(e,k)||c&&f&&(j(e,[w[0],k[1]])||j(e,[k[0],w[1]])))return u
if(g+=je(e,w,k)*(N(e,k)?2:1)*$e(n),g>i+1e-6)return u
const v=n[ag][ad](e=>e!==a&&t(e)+""==k+"")
for(const e of v)!o.has(e)||d&&!Je(e)?h||=!e.out:m[e[ai]]??=y
v[aa]||(y=k),p[aH](w=k)}}if(w+""!=r+"")return u
if(h)return"Rush crosses a non-enemy. Pick another square."
const b=Object[cO](m)
if(d&&l&&!(l in m))return u
if(b[0]&&d)for(const e in p)if(+e&&2!==(await c(p[e-1],p[e]))[aa])return u
return b[0]?{names:b,before:m}:"Rush crosses no standing foes. Pick a square behind one, or use Move."},d=await f([g(r)],1)
return d[b8]?d:f((await c(s,r))[aw](1))}async function Ve(game,{who:n,square:a,moves:r,resolve:i,max:o,to:l,at:d,center:u},g){const w=Date.now(),b=await s(game),v=b[ag][aq](e=>(i||e[ar])&&e[ai]===n),S=t(v),_=!i&&await R(game);(!S||v.out||v[ak]!==a||!i&&(!_||v[a6]?.[ab]&&v[a6][ab]!==_[af]))&&e(aC)
const x=await game.currentLocation()
let M=await(x?.map())
M?.terrain[aN](e=>bH===e[bx]||"normal"!==e[cZ]||/costs double/i[bw](e.note))&&(M=await x.map({include:[cc]})),M?.[cF]&&ak===M[cF][bx]||e("The grid is unavailable.")
const I=f(b)?.[aj][aq](e=>aA===e[an])?.[ay]?.[aq](e=>e.ref?.[ai]===v[ai]),O=i?o:(q=_,$=m(I?.[aj][aq](e=>aY===e[an])?.[a$]),((q?.[cQ]||0)+(q?.timed?0:p($,(q?.[ap]||[]).map(e=>c(e[bj]))).sum[cQ]))/($[aN](e=>e[cp][ah](bK))?2:1))
var q,$
const j=F(b,v),N=new Set(((e,t)=>bd===oe(t)?[]:e[ag][ad](e=>e!==t&&(e=>Boolean(e)&&!e.out)(e)&&bd!==oe(e)&&oe(e)!==oe(t)))(j,v))
if(g||i){const n=i?l:t({square:g})
!i&&k(M,j,v,n)&&e(g+" isn't open. Choose a square beyond a foe.")
let a=n?await Le(M,j,v,S,n,O,N,d):""
if(d&&!a[b8]?.[ac](d)){const e=j[ag][ad](e=>e[ai]===d).map(t),[n,a]=[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e[aa]),s=e=>(e[0]+S[0]-2*n)**2+(e[1]+S[1]-2*a)**2
for(const t of[...new Map(e[bD](([e,t])=>[-1,0,1][bD](n=>[-1,0,1].map(a=>[e+n,t+a]))).map(e=>[""+e,e]))[cJ]()][ad](e=>!y(M,j,v,e)).sort((e,t)=>s(e)-s(t))){const e=Date.now()-w<1e3&&await Le(M,j,v,S,t,O,N,d)
if(e[b8]?.[ac](d))return{...e,to:t}}return{}}return a[b8]||e(i?"No Rush lands on "+h(n)+". Nothing was used. Run Fight with the same attack and no rush_to.":a),a}const P=[M[cF].columns||b.map?.[cF]?.columns,M[cF].rows||b.map?.[cF]?.rows],C=$e(b)
P.every(e=>e>0)&&C>0||e(bN)
const A=r?o??O:O,T=Math.floor((A+1e-6)/C),W=S.map((e,t)=>P[t]<7?Math.ceil(P[t]/2):Math.max(4,Math.min(P[t]-3,e))),D=S.map((e,t)=>Math.min(W[t],Math.max(1,e-T)+3)),E=S.map((e,t)=>Math.max(W[t],Math.min(P[t],e+T)-3)),B=u?t({square:u}):W;(!B||B[aN]((e,t)=>!(e>=D[t]&&e<=E[t]))||u&&h(B)!==u)&&e(bN)
const J=(e,t)=>{const n=B[e]-W[e],a=Math[b5](n)*Math.ceil(Math.abs(n)/6),s=B[aw]()
return s[e]=Math.max(D[e],Math.min(E[e],W[e]+6*(a+t))),s[e]===B[e]?"":h(s)},L=[["←",J(0,-1)],["↑",J(1,-1)],["◎",W+""==B+""?"":h(W)],["↓",J(1,1)],["→",J(0,1)]],V=[],z=[]
let U=!1
for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){const n=[B[0]+t,B[1]+e],a=h(n)
if(n[0]<1||n[1]<1||n[0]>P[0]||n[1]>P[1]){z[aH]([bo])
continue}const s=j[ag][aq](e=>e[ak]===a&&Je(e))
if(s){const e=s===v?"You":s.out?"Down":aZ===oe(s)?"Foe":aT===oe(s)?"Ally":"Here"
"Foe"!==e||V[ac](s[ai])||V[aH](s[ai])
const t="You"===e?["#fcd34d","bg-amber-300/15"]:"Foe"===e?["#fda4af","bg-rose-500/20"]:["#93c5fd","bg-blue-500/20"]
z[aH]([a,e,null,...t])
continue}let i
if(r)i=r[aq](e=>e[ah](a+","))?.[aw](a[aa])[ax](/^, 1 spaces/,", 1 space"),i&&encodeURIComponent(i)[aa]>96&&(i=i[ax](/\([\s\S]+ cost double\)/,"(costs double)"))
else if(je(M,n,S)*C<=O+1e-6&&!y(M,j,v,n))if(Date.now()-w>=1e3)U=!0
else{const e=await Le(M,j,v,S,n,O,N)
if(e[b8]?.every(e=>b[ag][aN](t=>t[ai]===e&&Je(t)))){for(const t of e[b8])V[ac](t)||V[aH](t)
const t=e[b8].map(e=>b[ag][aq](t=>t[ai]===e)[ak]),n=t.map((t,n)=>t+bO+e[b8][n])[bl](ba)
i=" via "+(encodeURIComponent(n)[aa]<=48?n:t[bl](ba))}}z[aH](i?[a,"",i]:[a])}const G=V[aw](0,5).map(e=>b[ag][aq](t=>t[ai]===e)[ak]+bO+e)[bl](ch),H=r?"Tap a square for its cost.":U?"Some routes were not checked. Try Other squares.":"Tap a landing beyond a foe.",Y="h-11 min-w-0 px-0 text-xs "
return[z,a+ch+A+(1===A?" space. ":" spaces. ")+(L[aN](e=>e[1])?"Arrows pan. ◎ centers. ":"")+(G?G+". ":"")+H,L,7,[Y+"ring-2 ring-amber-400 text-amber-200",Y+"bg-emerald-400/15 text-emerald-200 border-emerald-400/40",Y+"flex items-center justify-center rounded-md border border-stone-700/50 text-center leading-4 whitespace-pre-line "]]}async function ze(game,e){return Object[cO]((await x(game,aU,"ff"))?.p||{})[aa]?[(await Ue('{"ff":1}',e)).said[cy]()][ad](Boolean):[]}async function Ue(e,t){const n=await scripts.sceneBonds({by:E,request:e})
return n.spent.forEach((e,n)=>t[n]+=e),n}export default defineScript({visibility:"gm",description:"Internal to Fight and Player Turn. Applies pending movement and hits once.",input:{by:{type:"string"},signal:{type:"string",optional:true},pick:{type:"string",optional:true},swap:{type:"string",optional:true},flee:{type:"string",optional:true},valor:{type:"string",optional:true},timed:{type:"string",optional:true},walk:{type:"string",optional:true},roster:{type:"string",optional:true}},run:async(n,a)=>n[cn]?B(n,a,async({signal:e},{game,spent:t})=>{const n=await async function(game,e,t){const n="1"===e?null:JSON[bb](e),a=n?{said:"The call goes unanswered. Continue the fight."}:{},r=await s(game),i=await game.currentState.turnOrder(),l=f(r),u=r.place?.[a6]?.[ab],m=l?.[aj][aq](e=>aI===e[an])?.[a$]
if(!u||!m||i?.tracker!==o||r.travel||cX!==r.place[a6][am]||/\b(?:duel|challenge|one[- ]on[- ]one|trial|sparring|tournament)\b/i[bw](r.purpose)||(n?n.at!==u||n[aU]!==m||i[a0]!==n.due:1!==i[a0]))return a
const p=await _(game),h=p?.jobs?.["Fight return"]
if(h&&(h.at!==u||h.c))return a
const g=h?.back||u
if(!g||n&&n.site!==g)return a
const w=await game.files("Location").get(g)
if(w?.[af]!==g||["Sea","Ship","Battle Map"][ac](w.type))return a
const y=new Set(i[ay].map(e=>c(e[ai]))),b=Be(r,i[ay]),k=r[ag][ad](e=>!e[a9]&&!e.out&&(d(e)??1)>0&&b(e)),v=k[ad](e=>aZ===e[cr]&&!e[ar]),S=k[ad](e=>e[ar]||aT===e[cr]),x=Math.min(2,12-Math.max(i[ay][aa],l[aj][aq](e=>aA===e[an])?.[ay][aa]||0))
if(x<=0||S[aa]<=1||!n&&S[aa]<=v[aa])return a
const M=v[ad](e=>aW===e[a6]?.[am]&&e[a6][ab]&&y.has(c(e[ai]))&&(!n||e[a6][ab]===n.boss)),I=p?.marks?.Muster,O=p?.marks?.Reserves?.[I?.key],q=!n&&I?.enabled&&I.at===u&&I.home===g&&O?.site===g&&v[aq](e=>O.kinds[ac]((e.of||e[a6])?.[ab])&&!p.marks.Promoted?.[e[ai]]),$=q?{said:q[ai]+" raises the alarm. Only the faction leader can call reinforcements.",alert:{title:"Alarm",value:q[ai]+" raises the alarm. No reinforcements are on the way."}}:a
if(!M[aa]||M[aa]>6)return $
const j=new Set(y),N=new Set(Y(r))
for(const e of r[ag])for(const t of[e[a6]?.[ab],e.of?.[ab],c(e[ai]),c(e[a6]?.[ai])])j.add(t)
for(const e of h?.d||[])j.add(c(e[ai])),e.f&&j.add(e.f[aR](b2)[0])
for(const e of r[aJ])if([cz,cw,ca][ac](e[ai]))for(const t of e[aj])for(const e of t[ay]||[])e.ref?.[ab]&&N.add(e.ref[ab]),e.ref?.[ai]&&N.add(c(e.ref[ai]))
for(const e of N)j.add(e)
const F=e=>e?.[bn]?.[ab]||e?.[bn],P=e=>!e||[cL,cY][ac](e),C=e=>e?.hp>0&&bW!==e.vital_status&&P(e[a3])&&!e.noncombatant&&!p?.marks?.[bR]?.[bW]?.[e[aP]]&&!N.has(e[af])&&!N.has(c(e[aP])),A=await J(game)[cI](M.map(e=>e[a6])),T=Array.from(new Set(A[ad](C).map(F)[ad](Boolean)))
if(!T[aa])return $
const W=await game.files("Faction").getMany(T),D=F(await R(game))
for(const e of W){const s=e?.[af],i=e?.boss?.[ab],o=e?.roster||[],l=M[A.findIndex(e=>C(e)&&e[af]===i&&F(e)===s)],f=new Set(o[ad](e=>!P(e.status)).map(e=>e[cM]?.[ab]))
if(!l||l[a6][ab]!==i||N.has(c(l[ai]))||!s||"active"!==e.status||f.has(i)||s===D||N.has(s)||N.has(c(e[aP]))||n&&s!==n.owner||![e.seat,...e.locations||[]][aN](e=>e?.[ab]===g&&cX===e[am]))continue
const d=Array.from(new Set(o.map(e=>aW===e[cM]?.[am]&&e[cM][ab])[ad](e=>e&&!j.has(e)&&!f.has(e)&&(!n||n.ids[ac](e)))))[aw](0,12),h=[],y=[]
if(d[aa]){let e
try{e=await ee(game)}catch(e){if(e.code)throw e}const t=e?await J(game)[cI](d):[]
for(const n of t)if(C(n)&&d[ac](n[af])&&F(n)===s&&"officer"===n.threat_rank&&!j.has(c(n[aP]))&&!(n[aP][aa]>60)&&(j.add(c(n[aP])),Object[cJ](p?.marks?.["Other ships"]||{})[aN](e=>!e.berth&&e.witnesses?.[ac](n[af]))||!ae(n,w,e,te(r))?y[aH](n[aP]):h[aH](n),h[aa]===x))break}const b=h.map(e=>e[af]),k=h.map(e=>({file:e})),v=h.map(e=>e[aP])
let S,_=0
if(h[aa]<x&&(!n||n[bx])){const e=await scripts.sceneBonds({by:E,request:JSON[au]({call:{owner:s,site:g,kind:n?.[bx]}})})
if(e.spent.forEach((e,n)=>t[n]+=e),e.free){const t=e[ai]+" patrol"
if(t[aa]<=58&&![...j][aN](e=>e&&c(z(e))===c(t))&&(_=Math.min(x-h[aa],e.free,n?.[aD]??2),S=e.id,n)){const e=await game.files("Monster").get(S)
if(e?.[af]===S)for(let n=1;n<=_;n++){const a=t+bO+n
k[aH]({name:a,of:e}),v[aH](a)}}}}if(!n){const e=y[aa]?bO+y[aw](0,2)[bl](cE)+(1===y[aa]?" needs":" need")+" a confirmed journey before joining.":""
if(!b[aa]&&!_)return e?{said:l[ai]+" has no local help."+e}:{}
const t=await se(game,r,l,b[aa]+_)
if(!t[aa])return{said:aF}
const n=t[ad](Boolean),a=b[aw](0,t[aa])
_=Math.min(_,t[aa]-a[aa])
const o=v[aw](0,a[aa])[a1](_?[_+" local "+(1===_?"hand":"hands")]:[])[bl](cE),c="In 1 round (round 2)"+(n[aa]?" at "+n[bl](ba):"")+". The call fails if the leader falls."+(n[aa]?" An occupied square blocks entry.":"")+" Expected help from "+o+b3
return{signal:JSON[au]({at:u,site:g,fight:m,owner:s,boss:i,ids:a,..._&&{kind:S},count:_,spots:n,due:2}),alert:{title:l[ai]+" calls for help",value:c},said:l[ai]+" calls for help. "+c+e}}if(!k[aa])return a
const I=await se(game,r,l,k[aa],0,n.spots)
if(!I[aa])return{said:aF}
try{await game.currentState.update({arrive:I.map((e,t)=>({...k[t],side:aZ,...e&&{at:e}}))})}catch(e){if(cb===e.code)return{said:"The entry is blocked. The reinforcements stay outside."}
throw e}return{join:v[aw](0,I[aa])}}return $}(game,e,t),a=n[cn]||e
if("1"!==a){const e=await Ue(JSON[au]({zone:a,clear:!n[cn]}),t)
n[cn]&&(n[cn]=e[cn])}return n}):n.pick?B(n,a,async({pick:t},{game})=>{const n=JSON[bb](t)
if(!n.o)return Ve(game,n)
const a=function({o:t,base:n,kill:a,grid:s,picks:r,sequence:i,destination:o,spare:l,edge:c}){const f=t[ai],d=(e,t)=>[e,t],u=(t,n)=>{t&&e(n)},m="Weaken"===t[bx],p=m?{w:1,p:t.pays?bq:ao}:{}
a&&1===c?.[2]&&(p.dw=1)
const h=n+(m?":weaken":""),g=e=>d({k:bu,id:h,t:f,...e,...p},"Rush: "+f+(e.to?cj+e.to:" through "+e.through[bl](ba))+(p.dw?", Deathblow.":b3))
if(s){const e=String(o||"")[cy]().toUpperCase()
return u(e[aa]>8||!/^[A-Z]+[1-9]\d*$/[bw](e),"Enter an open destination square beyond a foe."),g({to:e})}let w=[]
const y=(i||[])[ad](Boolean)
if(t.chain&&u(!i?.[0]||y[aa]>t.chain+1||new Set(y).size!==y[aa]||y[aN]((e,n)=>!t[bG][aN](t=>t[ai]===e&&(n||!t.leapOnly))),"Pick the first target and up to "+t.chain+" distinct leaps in order."),t.rush)return g({through:y})
if(t.sweep)u(!t.sweep[aN](e=>!e.endsWith(" (ally)")),"No foe is in the sweep."),w=t.sweep.map(e=>({name:e}))
else{u(!t[bG][aa],"Nobody is in reach of "+f+b3)
const e=e=>1===e||"1"===e
u(r?.[aN]((n,a)=>e(n)?!t[bG][a]||t[bG][a].leapOnly:null!=n&&0!==n&&"0"!==n),"Pick targets again."),w=t[bG][ad]((t,n)=>e(r?.[n])),t.chain&&(w=[t[bG][aq](e=>e[ai]===y[0]),...w[ad](e=>!y[ac](e[ai]))]),u(!w[aa],"Pick a target for "+f+b3),u(w[aa]>t.max,f+" takes at most "+t.max+" target(s).")}const b=t.spare?(l||[])[ad](e=>t.spare[ac](e)):[],k={...t.chain&&y[aa]>1&&{l:y[aw](1)},...b[aa]&&{s0:b}},v=f+" on "+w.map(e=>e[ai])[bl](ba)
if(t.support)return d({k:aE,t:f,o:w[0][ai],x:w[aw](1).map(e=>e[ai]),...k},cN+v+b3)
const S=[]
for(const e of w)for(const t of(e.hits||[e[ai]]).map(e=>e[ax](/ \(ally\)$/,"")))b[ac](t)||S[ac](t)||S[aH](t)
u(!S[aa],"Everyone in the area was spared.")
const _=t.reck?Math.max(0,Math.min(t.reck,Math.floor(+c?.[0]||0))):0,x=t.emp&&1===+c?.[1]?t.emp:0
return d({k:bu,id:h,t:f,d:S[0],x:S[aw](1),...k,...p,..._&&{rk:_},...x&&{em:x}},(m?cN:"Attack: ")+v+(p.dw?", Deathblow":"")+(_?", Reckless +"+_:"")+(x?", Empowered":"")+b3)}(n)
return n[cF]?await Ve(game,n,a[0].to):bu===a[0].k&&(a[0].aim=function(e,{d:t,x:n=[],l:a=[],through:s=[]}){const r=[t,...n,...a,...s][ad](Boolean).map(t=>e[ag][aq](e=>e[ai]===t))
return r.every(Boolean)&&r.map(e=>[e[a6]?.[ab],e.of?.[ab],e[cr],e[ak]][bl](b2))[bl](";")}(await s(game),a[0])),a}):n[bg]?B(n,a,async({valor:t},{game,spent:n})=>{const a=JSON[bb](t),r=await async function(game,t){if(t.direct)return Re(t.direct,t.land)
const{names:n,turn:a,check:r,legacy:i,press:l,needs:u=[]}=t,p=await R(game)
p||e("Join the game to spend Valor."),bW===p[a3]&&e("The dead cannot spend Valor.")
const h=await s(game),g=f(h),w=h[ag][aq](e=>e[ar]&&!e.out),y=await game.currentState.turnOrder(),b=g?.[aj][aq](e=>aI===e[an])?.[a$]||bP
if(t.rescue)return async function(game,t,n,a,s){const r=await x(game,aU,"now"),i=t[ag][aq](e=>e[ar])
if(!r?.asked||r.close||n?.tracker!==o||!i||!i.out&&!((l=a)&&a8==typeof l.hp&&l.hp<=(e=>e&&(e[bg]||0)>=2&&_e(e,"falls")[aN](e=>"stand"===e[cS])?-(e[aB]||Math.ceil((e[bF]||0)/5)):0)(l)))return{}
var l
const c=Be(t,n[ay]);(!c(i)||/\b(dead|died|dies|killed|slain|captur\w*|captive|custody|prison\w*|imprisoned|jail\w*|arrested|tied|bound|chain\w*|shackle\w*|\w*cuffed|locked|sealed|brig|cell|caged?|fled|escaped|gone|left(?= the| with| for| town|$))\b/i[bw](i.out||"")||t[ag][aN](e=>e!==i&&aT===e[cr]&&!e.out&&(d(e)??1)>0&&c(e)))&&e("No defeat offer is open.")
const f=a[al]||{},u="rescue:"+s,m=f[a4]||[]
m[ac](u)&&e("This offer was used."),(a[bg]||0)<3&&e(b4)
const p=a[aB]||Math[a0](a[bF]/5)
return await a[bE]({hp:p,valor:a[bg]-3,scene_state:{...f,overdrives_used:m[a1](u)}}),i.out&&await game.currentState.update({people:{[i[ai]]:{out:null}}}),{gm:"Unbreakable spent 3 Valor. "+i[ai]+" has "+p+" Health. Run Fight."}}(game,h,y,p,b)
const k=g?.[aj][aq](e=>aA===e[an])?.[ay][aq](e=>c(e.ref?.[ai])===c(w?.[ai]))
w&&k&&y?.tracker===o&&y[cs]===w[ai]&&a===b+bc+y[a0]+bc+y[cs]||e("This is not your current turn.")
const v=p[al]||{},S=v[aO]||[],M=[...v[a4]||[]];(r||i)&&S[aN](e=>e[ah](bV))&&e(aC)
const I={Move:0,Attack:0,Support:0}
for(const e of k[aj])aD===e[bx]&&e[an] in I&&(I[e[an]]=e[bY]||0)
let O=p[a_]||0,q=w[ak]
if(r)for(const t of S)if(t[ah](co)){const[,n,s,...r]=t[aR](bc),i=r[aa]?JSON[bb](r[bl](bc)):{};(i.id&&i.id!==a||i[ak]&&i[ak]!==q||!I[s||aK])&&e("That move has changed. Choose again."),q=n,s&&I[s]--,O-=i.cost||0}r&&t[ak]&&t[ak]!==q&&e("Your position has changed. Choose again.")
const $=m(fe(k)?.[a$]||"")[aN](e=>bB===e[b5]),{overdrives:j,nearMiss:N}=await async function(game,e,t,n,a,s,r={}){const i=e[bs]||[],o=e[bg]||0,l="id:"+t+bc,c=[][a1]((e[al]||{})[aO]||[],(e[al]||{})[a4]||[]),f=(await x(game,aU,cV)||[])[aq](e=>String(e[a$])[ah](l)),d=f&&!c[ac]("roll:"+f[a$][aw](3))&&/ ~D(x?)(\d+):(\d+):(.+)$/[cx](f.note),u=d?{id:f[a$],...d[1]&&{deathblow:!0},missed_by:+d[2],hit_for:+d[3],target:d[4],off:o<3?"Needs 3 Valor: you have "+o+b3:null}:null,m=Object[ay](Ne).map(([i,l])=>({name:i,cost:l,does:r[i],off:l&&o<l?"Needs "+l+" Valor.":!l&&o>=(e.max_valor||10)?"Valor is full.":bA===i&&(e.hp||0)>=(e[bF]||0)?"Health is full.":aX===i&&n>=(e.max_stamina||0)?"Stamina is full.":a5!==i||a?"Desperate Action"===i&&c[ac]("da:"+t)?"Desperate Action is already used this turn.":aQ===i&&c[ac]("ch:"+t)?"Charging is used this turn.":aQ!==i||s?i===Te&&s?"Spend an action first.":null:"Charging takes your whole turn.":"Nothing to end.",says:aQ===i?"Charging: my whole turn gathers Valor.":a5===i?"Indomitable (3 Valor, paid): my Weakens end.":i+" ("+l+" Valor, paid"+(bA===i||aX===i?", applied).":"): "+r[i]+b3)}))
for(const e of i){if(!Fe[e&&e.key]||m[aN](t=>t[ai]===e[ai]))continue
const t=Pe(e.key,e.rank).map(e=>e.stat[ax]("_attack"," Attack")+" +"+e.amount)[bl](ba)+" this scene"
m[aH]({name:e[ai],cost:3,does:t,skill:e.key,rank:e.rank||1,off:c[ac]("od:"+e.key)?"Once per scene.":o<3?b4:null,says:e[ai]+" (3 Valor, paid, applied): "+t+b3})}return{overdrives:m,nearMiss:u}}(game,p,a,O,$,((e,t)=>[bq,aK,ao].every(n=>e[n]&&e[n]>=((t||[])[aq](e=>e[an]===n)?.max||1)))(I,k[aj]))
n?.[aa]&&new Set(n).size===n[aa]||e("Choose each power only once.")
const F=[],P={valor:p[bg]||0}
for(const s of n){const o=We(s)
if(i||!o||1===n[aa]&&!u[aa]&&t.end===("end"===o)||e("Use this power alone with "+("end"===o?"Play and end turn.":"Play choices.")),s===Ae)return(i||!N||N.id!==t.near||N.missed_by>5||!h[ag][aN](e=>e[ai]===N[bi]&&!e.out))&&e("No matching near miss on this turn."),N.off&&e(N.off),r?{}:Re(N,!0)
const l=j[aq](e=>e[ai]===s)
l||e(s+" is not on this card."),l.cost&&P[bg]<l.cost&&e(s+" costs "+l.cost+" Valor; you have "+P[bg]+b3)
const c=l.off||!i&&De(s,I)
c&&e(c),P[bg]=l.cost?P[bg]-l.cost:Math.min(p.max_valor||10,P[bg]+2),bA===s&&(P.hp=Math.min(p[bF]||0,(p.hp||0)+(p[aB]||Math[a0]((p[bF]||0)/5)))),aX===s&&(P[a_]=p.max_stamina||O),l[b_]&&M[aH]("od:"+l[b_]),s!==Te&&aQ!==s||M[aH]((aQ===s?"ch:":"da:")+a),F[aH](l)}let C=P[a_]??O,A=P[bg]
const T=[],W=Be(h,y[ay]),D=(await async function(game,e){const t=f(e)?.[aj]||[],n=e=>t[aq](t=>t[an]===e)?.items||[],a=n("Moves used"),s=n("Ultimates used")[a1](a[aa]>=16?(await async function(game,e){const t=Me(e),n=(await _(game))?.[aU]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}(game,t)).rows:[],a)
return s[bD](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cx](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}(game,h))[ad](e=>c(e.by)===c(w[ai]))
for(const{slot:t,cost:a,a:s}of u)if(cC===s.k&&n[ac](a5)&&e("Indomitable clears this."),I[t]||e(t+" already spent. Choose again."),I[t]--,(C-=a)<0&&e("Not enough Stamina for these choices."),bu===s.k||aE===s.k){for(const t of[s.o,s.d,...s.x||[],...s.l||[],...s.through||[]]){if(!t)continue
const n=h[ag][aq](e=>e[ai]===t&&!e.out&&W(e))
n||e(t+bv),T[aH]([n===w?q:n[ak],oe(n),(n[a6]||n.of)?.[ab]])}if(s.s){const t=p[bs]?.[aq](e=>e[ai]===s.s)
t||e(s.s+bv),"conquerors-pressure"===t.key&&(A-=3)<0&&e("Not enough Valor."),"inspire"===t.key&&((await J(game).get(s.o))?.[bg]??1/0)>=A&&e("Inspire needs an ally with less Valor.")}else if(s.t){const t=cm===s.t?Ee(p):p.technique_view?.[aq](e=>e[ai]===s.t&&!1!==e.usable)
t&&a===(t[a_]||0)||e(s.t+" has changed. Choose again.")
const n=cl!==t.key&&await game.files("Technique").get(s.t)
if(aE===t.core&&!s.x?.[aa]&&!s.l?.[aa]){const n=s.o||w[ai],a=g[aj][aq](e=>aA===e[an])?.[ay][aq](e=>c(e.ref?.[ai])===c(n))
a&&!m(fe(a)?.[a$]||"")[aN](e=>bC===e[b5]&&(e[cp]===c(t[ai])||e[cp][ah](c(t[ai])+bc)))||e(s.t+" is already active or the target has left.")}const r=[...n?.limits||[],...n?.variant_limits||[]],i=qe(r,{valor:A,hp:P.hp??p.hp,max_hp:p[bF],health_increment:p[aB],critical_health_threshold:p[bM],active_form:p.active_form,scene_state:v},{name:t[ai],round:y[a0],fid:b,mine:D,moved:Ie(h,w),flying:/flying/i[bw](fe(k)?.[a$]||"")})
i&&e(i)
for(const e of r)[bL,"valor-consumption-limit"][ac](e.key)&&(A-=e.rank||0)}}if(r)return{targets:T}
i||JSON[au](T)===JSON[au](t[bG])||e("The targets changed. Choose again.")
const E=n[0],B=Ce[E],L=n[ac](a5),V=E===Te,z=l&&(B?{k:"pips",set:B}:L&&{k:"weak"})
let U=1
if(L&&!l&&(U+=(await Se(game,{clear:w[ai]})).saves),(B||V)&&!l){const{name:e,...t}=g
k[aj]=k[aj].map(e=>aD===e[bx]&&(V?e[an] in I:e[an] in B)?{...e,value:V?e.max||1:B[e[an]]}:e),V&&(t[aj]=t[aj].map(e=>av===e[an]?{...e,text:String(e[a$]||"")[aR](b2)[0]+b2+w[ai]+b2+(w[ak]||"")}:e),M[aH]("dad:"+a)),await game.currentState.update({trackers:{[o]:t}})}if(M[aa]!==(v[a4]||[])[aa]||z){const e={...p[al],overdrives_used:M}
z&&(e[aO]=S[a1](bV+JSON[au]({...z,turn:a}))),P[al]=e}for(const e of F)if(e[b_]){const t="od:"+e[b_]
P[ap]=(P[ap]||p[ap]||[])[ad](e=>e.key!==t)[a1]([{key:t,kind:"other",source:"Overdrive: "+e[ai],expires:"Rest and Recover",stat_adjustments:Pe(e[b_],e.rank)}])}await p[bE](P)
const G=E===Te?"Desperate Action: "+w[ai]+" takes a second turn now with Attack, Move and Support back. They skip their next turn.":null
return{saves:U,xm:!!B?.[aK],valor:P[bg],gm:z?"Run Do First. Run Fight with {}. The move and targets are saved.":G,...!i&&{beat:w[ai]+" uses "+n[bl](ba)+b3},said:G||w[ai]+" uses "+n[bl](ba)+". Valor "+P[bg]+b3}}(game,a)
return a[c1]||a.direct||(r.said=[r.said,...await ze(game,n)][ad](Boolean)[bl](bO)),r}):n.flee?B(n,a,async({flee:e},{game})=>{const t=JSON[bb](e),n=await s(game),a=n[ag][aq](e=>e[ai]===t.who)
if(!a||a.out||a[ar])return{}
if(!t.again)return{ran:1,said:t.who+" looks for a way out."}
const i=n[ag][aN](e=>!e.out&&(e[ar]||aT===e[cr])&&(function(e,t){if(!e||!t||e===t||!e[bk])return null
let n=e[bk][t[ai]]
if(a8!=typeof n){const a=Object[cO](e[bk])[aq](e=>c(e)===c(t[ai]))
n=a?e[bk][a]:null}return a8==typeof n?r(n,e,t):null}(a,e)??0)<=1.5)
return!i&&t.f<2?{}:(await game.currentState.update({people:{[a[ai]]:{out:i?"surrendered":"fled"}}}),{said:t.who+(i?" throws down their weapon and gives up.":" gets away from the fight.")})}):n.swap?B(n,a,async({swap:n},{game})=>async function(game,n){const a=await s(game),r=await I(game,a),o=[n.who,n.o].map(e=>a[ag][aq](t=>c(t[ai])===c(e))),[l,f]=o,[d,u]=o.map(e=>e&&!e.out&&t(e))
r&&d&&u||e(bT+n.o+" is not on the grid.")
const[m,p]=await Promise.all(o.map(e=>{const t=e[a6]||e.of
return t?game.files(i[t[am]]||c$).get(t):null})),g=_e(m,cQ),k=Math[a0](w(d,u)*$e(a)),v=l[a6]&&!g[aN](e=>"free"===e[cS]),S=e=>Math.max(0,...["intuition","aura"].map(t=>e?.[cD]?.[t]||0));(!g[aN](e=>"swap"===e[cS])||k>(e=>e[ad](e=>"swift"===e[cS]).reduce((e,t)=>e+t.n,0))(g)||v&&k>(m[a_]||0))&&e(bT+n.o+" is "+k+" spaces away, more than "+n.who+"'s Swift Step pays for.")
let _=oe(l)===oe(f),x=""
if(!_){const e=await game.roll("1d10+"+S(m),{reason:n.who+": Transposition",kind:c1}),t=await game.roll("1d10+"+S(p),{reason:n.o+" resists",kind:c1})
_=e.total>=t.total,x=" (Intuition or Aura: "+e.total+" against "+t.total+")"}if(_){const t=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(e=>[d[0]+e[0],d[1]+e[1]])[aq](e=>!y(r,a,l,e)),s=t?await b(game,l[ai],t)||await b(game,f[ai],d)||await b(game,l[ai],u):"no open square beside "+n.who
s&&(t&&await b(game,l[ai],d),e(bT+s+". Nothing was spent."))}return v&&k&&await m[bE]({stamina:m[a_]-k}),{said:"Transposition: "+n.who+(_?cE+n.o+" trade places"+x+cB+n.who+cj+h(u)+ba+n.o+cj+h(d):" fails to trade places with "+n.o+x+": nobody moves")+". "+(v&&k?k+" Stamina spent, already written. ":"")+"The "+(n.p||aK)+" action is spent."}}(game,JSON[bb](n))):n.timed?B(n,a,async({timed:e},{game,spent:t})=>{if("play"!==e)return Se(game,JSON[bb](e))
const n=await W(game,t),a=await Se(game,{sync:!0,play:!0})
return n[aH](...await ze(game,t)),{said:n,beats:a.beats,saves:a.saves+!!n[aa],held:a.held||0}}):n.roster?B(n,a,async({roster:e},{game})=>{const{old:t,given:n}=JSON[bb](e),a=await async function(game,e,t,n){const a=(e[ag]||[])[ad](e=>aZ===e[cr]&&!e.out&&!e[a9]&&!e[ar]),r=a[ad](e=>!e[a6]),i=e=>U(e[ai])&&(e.of||e[aD]>1),o=(t?.[aG]||[])[ad](i),l=(n[aG]||[])[ad](i),f=new Map,d=e=>c(z(e[ai]))
if(n[aG]?.[aa]>12)return e
for(const e of[...l,...o,...r[ad](i)])f.has(d(e))||f.set(d(e),e)
for(const[i,u]of f){const m=e=>d(e)===i,p=o[aq](m),h=n[aL]||(n[aG]?.[aa]?void 0:t?.[aL]),g=h&&c(h.faction)===i,w=await G(game,u[ai],"string"==typeof u.of&&u.of,h?.level)
if(!w)continue
const y=e=>w.files[aq](t=>t[af]===e.of?.[ab])
let b=r[ad](m)
const k=n[aG]||[]
if(!b[aa]&&1===f.size&&(!h||g)&&a[aN](e=>e[a6]&&w[bj].roster?.[aN](t=>t[cM]?.[ab]===e[a6][ab]))){const e=r[ad](e=>(b0===e.of?.[ai]||y(e))&&/^Pirate Deckhand \d+$/i[bw](e[ai]))
if(p&&!w.files[aN](e=>e[aP]===p.of))b=e
else if(!h&&1===l[aa]&&u.of&&u[aD]>1&&e[aa]===u[aD]&&!k[aN](t=>t!==u&&(t[aD]>1||d(t)===d(e[0])))){const t=await game.files("Monster").get(u.of)
t&&e.every(e=>e.of[ab]===t[af])&&(b=e)}}const v=e=>m(e)||b[aN](t=>c(e[ai])===c(t[ai])||c(e[ai])===d(t))||p&&e[ai]===p.of,S=k[aq](v),_=b.map(y)[aq](Boolean)||w.troop,x=b[ad](e=>!y(e))
if(x[aa]&&(await H(game,x.map(e=>({p:e,of:_}))),e=await s(game)),!(S||p||g&&b[aa]))continue
if(!b[aa]&&!S&&(k[aa]||n[aL]||r[aN](e=>b0===e.of?.[ai])))continue
const M=k[aa]?k:n[aL]||!t?[]:t[aG]||[],I=Math.max(b[aa],S?.[aD]||g&&h[aD]||(b[aa]&&p?b[aa]:u[aD])||1)
n[aG]=[...M[ad](e=>!v(e)),{name:b[0]?.[ai]||u[ai],of:_[aP],count:I}],n[aL]=g&&b[aa]?void 0:h}return e}(game,await s(game),t,n)
return t||n[aL]||n[aG]?.[aa]||await async function(game,e){const t=e.place?.[a6]
if("ship"!==t?.[am]||!t[ab])return
const n=await game.files("Ship").get(t),a=n?.captain?.[ab],s=n?.faction?.[ab]
if(n?.[af]!==t[ab]||!a||!s)return
const r=e[ag][aq](e=>e[a6]?.[ab]===a)
if(!r||aZ!==r[cr]||r[ar]||r.out||r[a9])return
const i=Y(e),o=12-function(e,t=Y(e)){const n=[],a=new Map
for(const s of e[ag]||[]){const e=K(s,t)
if(!(s.out||s[a9]&&cf!==s[a9].how||aT!==e&&aZ!==e))if(s.of&&!s[a6]){const t=e+b2+(s.of[ab]||s.of[ai])+b2+s[ai][aS]()[ax](s[aM]?.leader?"":/ \d+$/,""),r=a.get(t)
if(r){r[aD]++
continue}const i={name:s[ai],of:s.of[ai],count:1,side:e}
a.set(t,i),n[aH](i)}else n[aH]({name:s[ai],side:e})}for(const e of n)e[aD]>1||delete e[aD]
return n}(e,i)[aa]
if(o<=0||Z(i,r))return
const l=await game.files("Faction").get(n.faction)
if(l?.[af]!==s||"active"!==l.status||l.flagship?.[ab]!==t[ab]&&!l.ships?.[aN](e=>e[ab]===t[ab]))return
const f=l.roster||[],d=e=>!e||[cL,cY][ac](e),u=f[aq](e=>e[cM]?.[ab]===a)
if(!d(u?.status)||!u&&l.boss?.[ab]!==a)return
const m=new Set(e[ag][bD](e=>[e[a6]?.[ab],e.of?.[ab],c(e[ai]),c(e[a6]?.[ai])]))
for(const t of e[aJ]||[])if([cz,cw,ca][ac](t[ai]))for(const e of t[aj])for(const t of e[ay]||[])t.ref?.[ab]&&m.add(t.ref[ab]),t.ref?.[ai]&&m.add(c(t.ref[ai]))
if(m.has(s)||m.has(c(l[aP])))return
const p=new Map
for(const{member:e,status:t}of f)aW===e?.[am]&&e[ab]&&!m.has(e[ab])&&(d(t)?p.set(e[ab],e):m.add(e[ab]))
const h=e=>e?.[bn]?.[ab]||e?.[bn]
if(!p.size||h(await R(game))===s)return
const g=[n.captain,...Array.from(p[cJ]())[aw](0,12)],[w,...y]=await J(game)[cI](g),b=await M(game,bR)||{},k=e=>h(e)===s&&!e.noncombatant&&e.hp>0&&bW!==e.vital_status&&d(e[a3])&&!b[bW]?.[e[aP]]
if(w?.[af]!==a||!k(w)||i[ac](c(w[aP])))return
const v=[]
for(const t of y){if(!k(t)||!X(t,n))continue
const a=t[af],s=c(t[aP]),i=b.at?.[a]?.[0]
if(!(!p.has(a)||m.has(a)||m.has(s)||b[bS]?.[a]||i&&![n[aP],bI+w[aP]][ac](i)||Object[cJ](b.conflicts||{})[aN](e=>e[ag]?.[ac](a)))&&(m.add(s),v[aH]({file:t,side:aZ,...e.map?.[cF]&&r[ak]&&{at:{beside:r[ai]}}}),v[aa]>=o))break}v[aa]&&await game.currentState.update({arrive:v})}(game,a),{start:t?await re(game,a,t,n):n}}):B(n,a,async({walk:t},{game,spent:n})=>t?async function(game,t,n,a){if(t[cC])return async function(game,{clear:t,issued:n,walked:a,who:r,id:i,square:l}){const c=await R(game),d=c?.[al]?.[aO]||[],u=await s(game),m=u[ag][aq](e=>e[ar]&&e[ai]===r&&!e.out),p=await game.currentState.turnOrder(),h=f(u),g=await M(game,"Player card"),w=d[ad](e=>e[ah](co))
c&&m?.[ak]&&m[a6]?.[ab]===c[af]&&a?.[aa]&&p?.tracker===o&&p[cs]===r&&i===Me(h?.[aj])+bc+p[a0]+bc+r&&n&&!(g?g[1]!==n||g[2]:1!==n)&&!d[aN](e=>e[ah](bV))&&1===w[aa]&&w[0]===t&&t[ah](co+l+bc)||e(aC)
const y=JSON[bb](t[aR](bc)[aw](3)[bl](bc))
y.id===i&&y[ak]===m[ak]&&y[c2]||e("Your position changed. Use the latest card."),await c[bE]({scene_state:{...c[al],card_marks:d[ad](e=>e!==t)}})
const b=a[aw](0,-1)
return{patch:{revision:y[c2],plan:null,...b[aa]&&{walked:b,moved:b.at(-1).moved}}}}(game,t)
const{pl:r,pip:i,free:l,max:c,fr:d,sw:u,sm:m,sp:p,square:g,who:w,id:y,plan:k,verify:v}=t,S=k?(t[c2]||0)+1:void 0
r?.stay&&e("You already have cover (behind "+r.stay+cP)
const _=r?.to&&h(r.to),x=null==l?0:Math.max(0,(r?.n||0)-l),I=d?0:x,O=p&&aK===i&&r?.n<c?r.n:0,q=O?"":i,$=await R(game),j=await s(game),N=j[ag][aq](e=>e[ar]&&e[ai]===w),F=$?.[al]?.[aO]||[];(!N||N.out||!$||k&&(N[ak]!==g||F[aN](e=>e[ah](co))))&&e(aC),C(f(j),w,q)||e("Action already spent. Use the latest card.")
let W,D=_?x>(u||0)?"Swift Step pays for "+(u||0)+" more spaces at most":I>($[a_]||0)?bQ:A(j,N,_):r?.why||"you stand there already",E=r?.via
if(!D&&(v||!E)){const e=await L(game,j,N,r.to,v,a),t=e&&(r.exact?e[cd]>r.exact+1e-6:E&&String(E)!==String(e.via))
!e||v&&(t||Math[a0](e[cd])!==r.n)?D=bU:(E=e.via,W=e[cd])}D||=T(j,N,E,await game.currentState.turnOrder())
const B=n?null:[_,q,I]
let J
if(n&&(D||=await b(game,w,r.to,P(f(j),w,q,r.n))),D&&e("Blocked: "+D+". Pick a shorter move or another way."),B||I||O||m&&aK===i){let e=F
if(B){const t=bq===q||ao===q?r.n:void 0
J=co+_+bc+q+(k||I||O||t||v?bc+JSON[au]({cost:I,split:O,id:y,square:g,distance:t,via:E,revision:S,routeCost:v?W:void 0}):""),e=F[a1](J)}else aK===i&&(e=F[ad](e=>!e[ah](cG)),O&&e[aH](cG+y+bc+O))
await $[bE]({...!B&&I?{stamina:$[a_]-I}:{},scene_state:{...$[al],card_marks:e}})}const V=B?"saved until you play or send a message":"moved by the card"
return{sq:_,how:V,preview:B,gm:w+" goes to "+_+ba+r.n+" spaces"+(r.behind?", behind "+r.behind:"")+" ("+V+cP+(x?" Swift Step: "+(I?I+(B?" Stamina due on arrival.":" Stamina spent, already written."):x+" spaces, free."):"")+(O?" Split Move: the rest of the Move is kept for later this turn.":""),pending:J}}(game,JSON[bb](t),!0===a.game.currentState.canUpdate,n):{said:await W(game,n)})})

