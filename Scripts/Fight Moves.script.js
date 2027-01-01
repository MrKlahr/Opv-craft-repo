// $craft {"referenceId":"01a275f7-551a-726e-b59a-c610e2d7dbf4","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="referenceId",ac="includes",ad="filter",af="$referenceId",ag="people",ah="startsWith",ai="name",aj="fields",ak="fileTypeSlug",al="square",am="scene_state",an="label",ao="Support",ap="isPlayer",aq="temporary_effects",ar="find",au="stringify",av="Last player end",aw="slice",ax="replace",ay="entries",az="An Effects row is full: clear what has ended, then run this again.",aA="Fighters",aB="health_increment",aC="Use the latest card.",aD="count",aE="boost",aF="No open entry square. The reinforcements stay outside.",aG="fighters",aH="push",aI="Fight ID",aJ="trackers",aK="Move",aL="encounter",aM="details",aN="some",aO="card_marks",aP="$name",aQ="critical_health_threshold",aR="enemy",aS="Charging",aT="split",aU="toLowerCase",aV="ally",aW="fight",aX="Fight source",aY="character",aZ="Exceed Limitations",a$="Effects",a_="neutral",a0="file",a1="text",a2="stamina",a3="round",a4="concat",a5="immobilized",a6="operationAvailability",a7="overdrives_used",a8="Indomitable",a9=", ",ba="ammunition-limit",bb="parse",bc="number",bd="hidden",bf=":",bg="join",bh="unknown",bi="valor",bj="movement-limit",bk="target",bl="source",bm="distances",bn="Rounds closed",bo="primaryFaction",bp="—",bq="Grid unavailable. Retry.",br="Attack",bs="max_hp",bt="Fight Weaken",bu="skill_files",bv="set-up-limit",bw="attack",bx=" is no longer available.",bz="test",bA=" ",bB="kind",bC="Fight Boost",bD="Unbreakable",bE="▼",bF="▲",bG="flatMap",bH="update",bI="fromEntries",bJ="targets",bK="impassable",bL="with ",bM="flaw_files",bN="prone",bO="ultimate-valor-limit",bP="Open the map again.",bQ="legacy",bR="not enough Stamina",bS="Where now",bT="passengers",bU="No swap: ",bV="the route changed",bW="act:",bX="dead",bY=" (fight)",bZ="value",b$=" | ",b_="order",b0="skill",b1="Pirate Deckhand",b2="blocked",b3="|",b4=".",b5="Monster",b6="Needs 3 Valor.",b7="sign",b8="isParentMap",b9="names",ca="lastIndexOf",cb="Guests aboard",cc="MOVE_BLOCKED",cd="shapes",cf="side",cg="distance",ch="sensed",ci="enhancement_source",cj=" · ",ck="shaken",cl=" to ",cm="reload",cn="basic-strike",co="Basic Strike",cp="signal",cq="mv:",cr="body",cs=" stands on ",ct="current",cu="fight:boost",cv="Fight flaws",cw="agility",cx="Split Party",cy="exec",cz="trim",cA="Party",cB="strength",cC=": ",cD="clear",cE="active_attributes",cF=" and ",cG="grid",cH="sm:",cI="flunky",cJ="getMany",cK="values",cL="defending",cM="available",cN="member",cO="Support: ",cP="tell_them",cQ="keys",cR=").",cS="move",cT="cleared",cU="does",cV="reckless",cW="launched",cX="receipts",cY="affected",cZ="location",c$="deployed",c_="movement",c0="records",c1="resistance",c2="check",c3="revision"
const e=e=>{throw new Error(e)},t=e=>{const t=/^([A-Z]+)(\d+)/[cy](e&&e[al]||"")
return t?[t[1][aT]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let n=0
const a=e=>/^f/i[bz](e)?6.56:/^km/i[bz](e)?.002:2
async function s(game){const e=JSON[bb](JSON[au](await game.currentState.get())),t=e.map&&e.map[cG]&&e.map[cG][al]
return n=t&&t[bZ]?a(t.unit):0,e}function r(e,a,s){if(n)return e/n
const r=t(a),i=t(s),o=r&&i?Math.hypot(r[0]-i[0],r[1]-i[1]):0,l=o>=2?e/o:1.5
return l>=3.3?e/6.56:l<.2?500*e:e/2}const i={character:"Character",monster:"Monster"},o="Valor combat",l={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},c=e=>String(e??"")[aU](),f=e=>(e&&e[aJ]||[])[ar](e=>e[ai]===o),d=e=>{const t=e&&e[aM]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cy](n??"")
return bc==typeof n?n:a?+a[1]:null},u=e=>e[aN](e=>bE===e[b7]&&"solid"===e[cr])
function m(e){return e&&bp!==String(e)[cz]()?String(e)[aT](b$).map(e=>e[cz]())[ad](Boolean).map(e=>{const t=bF===e[0]||bE===e[0]?e[0]:"",n=(t?e[aw](1):e)[cz]()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[bz](n),body:c(n[ax](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function p(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const s of e){if(!s[b7]||!s[cr][ac](bf))continue
if((t||[])[aN](e=>e&&s[cr][ac](e)))continue
let e=s[cr][ax](/slow to act/g,bA)[ax](/\(slow\)/g,bA)
for(const t of Object[cQ](l)){const s=e.indexOf(t)
if(s<0)continue
const r=/^\s*(?:rank\s*)?(\d+)/[cy](e[aw](s+t[aa])),i=r?Math.max(1,Number(r[1])):1,[o,c,f]=l[t]
n[o]+=c+f*(i-1),a[aH](ie(t[ax](/ /g,"-"))+bA+i),e=e[aw](0,s)+bA+e[aw](s+t[aa])}}return{sum:n,named:a}}const h=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],g=e=>({col:e[0]-1,row:e[1]-1}),w=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),y=(e,n,a,s)=>{const r=n[ag][ar](e=>e!==a&&e[al]&&String(t(e))===String(s))
return s[0]<1||s[1]<1||s[0]>(e[cG].columns||999)||s[1]>(e[cG].rows||999)?"the map's edge":j(e,s)||(r?r[ai]+cs+h(s):"")}
async function b(game,e,t,n){const a={...n},r=a[aJ]&&a[aJ][o]||f(await s(game)),i=r&&r[aj][ar](e=>aA===e[an]),l=i&&i[ay][ar](t=>t.ref&&c(t.ref[ai])===c(e)),d=l&&l[aj][ar](e=>a$===e[an])
if(d&&/▲ ?cover/i[bz](d[a1]||"")){const{name:e,...t}=r
a[aJ]={...a[aJ],[o]:{...t,fields:r[aj].map(e=>e!==i?e:{...e,entries:e[ay].map(e=>e!==l?e:{...e,fields:e[aj].map(e=>e!==d?e:{...e,text:m(e[a1])[ad](e=>!/^▲ ?cover/i[bz](e.raw)).map(e=>e.raw)[bg](b$)||bp})})})}}}try{return await game.currentState.update({...a,people:{[e]:{to:g(t)}}}),null}catch(e){if(e&&cc===e.code)return String(e.message||b2)
throw e}}const k=(e,n,a,s)=>((e,n)=>{const[a,s=a]=String(e?.[al]||"")[aT]("–").map(e=>t({square:e})),r=[]
for(let e=0;e<=(a?s[0]-a[0]:0);e++)for(let t=0;t<=(a?s[1]-a[1]:0);t++)r[aH]([n[0]+e,n[1]+t])
return r})(a,s).map(t=>y(e,n,a,t))[ar](Boolean)||"",v=(e,t)=>Boolean(t)&&((e&&e[am]||{})[aO]||[])[ac]("roll:"+t),S="Script Memory",_=async(game,e)=>await game.files(S).get(S)||(e?await game.files(S).create({name:S,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),x=async(game,e,t)=>{const n=await _(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON[bb](JSON[au](a))},M=(game,e)=>x(game,"marks",e)
async function I(game,e){const t=e.map
if(!t?.[cG]||t[b8])return null
try{const e=await((await game.currentLocation())?.map({include:[cd]}))
if(e?.[cG])return e}catch(e){if(e?.code)throw e}const n=new Error(bq)
throw n.code="GRID",n}const O=new WeakMap,q=e=>{let n=O.get(e)
if(!n){O.set(e,n=new Set)
for(const a of e.squares||[]){const[e,s=e]=a[aT](bf).map(e=>t({square:e}))
for(let t=e[0];t<=s[0];t++)for(let a=e[1];a<=s[1];a++)n.add(t+","+a)}}return n},$=(e,t,n)=>(e.terrain[ar](e=>n(e)&&q(e).has(t[0]+","+t[1]))||{})[ai],j=(e,t)=>$(e,t,e=>bK===e[bB]||b2===e[c_]),N=(e,t)=>$(e,t,e=>/costs double/i[bz](e.note)),P=(e,t)=>({...e,people:e[ag][bG](e=>e!==t&&e[al]?.[ac]("–")?[...q({squares:[e[al][ax]("–",bf)]})].map(t=>({...e,square:h(t[aT](",").map(Number))})):e)})
function F(e,t,n,a){const{name:s,...r}=e,i=e[aj].map(e=>{if(av===e[an]&&(br===n||ao===n)&&a>0){const n=e[a1][aT](b3)
if(n[1]===t)return n[4]=(+n[4]||0)+a,{...e,text:n[bg](b3)}}return aA!==e[an]?e:{...e,entries:e[ay].map(e=>c(e.ref?.[ai])!==c(t)?e:{...e,fields:e[aj].map(e=>e[an]===n?{...e,value:Math.max(0,(e[bZ]||0)-1)}:e)})}})
return{trackers:{[o]:{...r,fields:i}}}}function C(e,t,n){const a=e?.[aj][ar](e=>aA===e[an])?.[ay][ar](e=>c(e.ref?.[ai])===c(t))
return a?.[aj][aN](e=>e[an]===(n||aK)&&e[bZ]>0)}const A=(e,t,n)=>P(e,t)[ag][aN](e=>e!==t&&e[al]===n)?n+" is occupied":""
function T(e,t,n,a){if(!n?.[aa])return""
!function(e,t){const n=(t[ay]||[]).map(e=>c(e[ai]))
for(const t of e[ag])!t[a0]||aV!==t[cf]||t[ap]||n[ac](c(t[ai]))||(t[cf]=a_)}(e,a)
const s=(e=>({...e,people:e[ag][ad](e=>aV!==e[cf]&&!/^(?:down|knocked out|incapacitated|defeated|dead|unconscious|out cold)$/i[bz](e.out))}))(P(e,t))[ag][ar](e=>e!==t&&n[ac](e[al]))
return s?s[ai]+cs+s[al]:""}async function W(game,e){const n=await game.playerCharacter(),a=(n&&n[am]||{})[aO]||[],r=[]
if(!a[aN](e=>/^(hit|mv):/[bz](e)))return r
for(const e of a){const[t,n,a,s,...i]=e[aT](bf)
"hit"===t&&r[aH](await D(game,{hit_for:+n,target:{name:i[bg](bf),flunky:a>0,max:+s}}))}let i=a[ad](e=>!/^(hit|mv):/[bz](e)),o=n[a2]||0
for(const n of a[ad](e=>/^mv:/[bz](e))){const[,a,l,...c]=n[aT](bf),{cost:d=0,split:u,id:m,square:p,distance:h,via:g,routeCost:w}=c[aa]?JSON[bb](c[bg](bf)):{},y=await s(game),k=y[ag][ar](e=>e[ap]),v=f(y),S=v?.[aj][ar](e=>b_===e[bB]),_=(v?.[aj][ar](e=>aI===e[an])?.[a1]||bQ)+bf+S?.[a3]+bf+S?.[ct],x=k&&!k.out&&v?m&&m!==_?"turn changed":p&&p!==k[al]?"your position changed":C(v,k[ai],l)?d>o?bR:T(y,k,g,S)||A(y,k,a)||w&&await V(game,y,k,a,g,w,e)||await b(game,k[ai],t({square:a}),F(v,k[ai],l,h)):"action already spent":"cannot move"
x?(r[aH]("Saved move to "+a+" blocked ("+x+"); pip not spent."),i=i.map(e=>{if(!e[ah](bW))return e
const t=JSON[bb](e[aw](4))
return t.batch===a?bW+JSON[au]({...t,batch:b2}):e})):(r[aH]("Moved to "+a+b4),o-=d,u&&i[aH](cH+m+bf+u),aK===l&&(i=i[ad](e=>!e[ah](cH))))}return await n[bH]({...o!==(n[a2]||0)&&{stamina:o},scene_state:{...n[am],card_marks:i}}),r}async function D(game,e){const t=e[bk],n=await s(game),a=n[ag][ar](e=>c(e[ai])===c(t[ai]))
if(!a||a[a0]||bX===a.out)return t[ai]+": not written."
const r=a.of&&!t.max?await game.files(i[a.of[ak]]||b5).get(a.of):null
if(t[cI]||r&&cI===r.npc_type)return await async function(game,e,t){const n=f(e),a=[][a4](t||[]),s={},r=n&&a[aa]&&await M(game,"Promoted")||{},i=a[aa]?a[ad](e=>!r[e])[aa]:1
if(n){const{name:e,...t}=n
s[aJ]={[o]:{...t,fields:n[aj].map(e=>aD===e[bB]&&"Flunkies standing"===e[an]?{...e,value:Math.max(0,(e[bZ]||0)-i)}:e)}}}return a[aa]&&(s[ag]=Object[bI](a.map(e=>[e,{out:"down"}]))),(s[aJ]||s[ag])&&await game.currentState.update(s),n}(game,n,a[ai]),a[ai]+" falls."
const l=t.max||r&&r[bs]||0,u=(d(a)??l)-e.hit_for
return await game.currentState.update({people:{[a[ai]]:{details:{hp:u},out:u<=0?"down":null}}}),a[ai]+" takes "+e.hit_for+" ("+u+"/"+l+(u>0?cR:", down).")}const E="f5x"
async function B(e,t,n,a){if(!a&&e.by!==E)return async function(game,e="Run Fight."){throw new Error((await _(game))?.[aW]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(t.game)
const s=t.game,r=s.currentState,i=[0,0,0],o=new Map,game={currentState:{get:()=>r.get(),turnOrder:()=>r.turnOrder(),update:(...e)=>(i[0]++,r[bH](...e))},files:e=>{const t=s.files(e)
return{get:async(n,a)=>{const s=!a&&n&&e+b3+(n[ab]||n.slug||n[ai]||n),r=s&&o.get(s)
if(r)return r
i[1]++
const l=await t.get(n,a)
return s&&l&&o.set(s,l),l},getMany:(e,...n)=>(i[1]+=(e||[])[aa]||1,t[cJ](e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(i[2]++,s.roll(...e)),playerCharacter:async()=>{const e=o.get("pc")||(i[1]++,await s.playerCharacter())
return e&&o.set("pc",e),e},currentLocation:()=>(i[1]+=2,s.currentLocation()),get currentTurn(){return s.currentTurn}},l=await n(e,{...t,game,spent:i})
return a||!l||"object"!=typeof l||Array.isArray(l)?l:{...l,spent:i}}const J=game=>game.playerCharacter(),R=game=>game.files("Character")
async function L(game,e,n,a,s,r){const i=t(n)
if(!e.map?.[cG]||e.map[b8]||!i)return null
const o=await game.currentLocation()
let l=await(o?.map())
if(s&&l?.terrain[aN](e=>bK===e[bB]||"normal"!==e[c_]||/costs double/i[bz](e.note))&&(r[1]++,l=await o.map({include:[cd]})),!l?.[cG]){const e=new Error(bq)
throw e.code="GRID",e}if(s&&al!==l[cG][bB])return null
const c=await l.walk(g(i),g(a)),f=[]
if(!c.reachable)return null
let d=i,u=0
for(const e of c.path[aw](1)){const t=[e.col+1,e.row+1].map((e,t)=>e-d[t]),n=Math.max(...t.map(Math.abs)),a=d
for(let e=1;e<=n;e++){const r=a.map((a,s)=>Math[a3](a+t[s]*e/n))
if(s&&(j(l,r)||r[0]!==d[0]&&r[1]!==d[1]&&(j(l,[r[0],d[1]])||j(l,[d[0],r[1]]))))return null
u+=Ne(l,d,r)*(s&&N(l,r)?2:1),f[aH](h(r)),d=r}}return f.pop()===h(a)?{via:f,distance:u*je(e)}:null}async function V(game,e,n,a,s,r,i){const o=await L(game,e,n,t({square:a}),!0,i)
return o&&o[cg]===r&&String(s)===String(o.via)?"":bV}const z=e=>String(e||"")[cz]()[ax](/ +\d+$/,""),U=e=>/\bpirates$/i[bz](z(e))
async function G(game,e,t,n){if(!U(e))return null
const a=await game.files("Faction").get(z(e))
if(!a?.monsters?.[aa])return null
const s=(await game.files("Monster").getMany(a.monsters)).filter(e=>{return cI===e?.npc_type&&(t=e[af],!["01a22d18-5a64-765a-afde-702b9a44dcec","01a22d42-e47a-764c-a878-d69b25b5d875","01a2329e-3663-71bd-8c9e-2e7f24855af1"][ac](t))
var t})
if(!s[aa])return null
const r=t&&await game.files("Monster").get(t),i=n||(await game.playerCharacter())?.level||1
return{source:a,troop:s[ar](e=>e[af]===r?.[af])||s.sort((e,t)=>Math.abs(e.level-i)-Math.abs(t.level-i)||e.level-t.level)[0],files:s}}async function H(game,e){if(!e[aa])return
const t=e.map(({p:e,file:t,of:n})=>{const a=/^[A-Z]+\d+/[cy](String(e[al]||"")),s=a?{at:a[0]}:e.area?{area:e.area}:{}
return{...t?{file:t}:{name:e[ai],of:n,...e.what?{what:String(e.what)[aw](0,160)}:{}},...e[cf]?{side:e[cf]}:{},...s,...e[bd]?{hidden:e[bd]}:{},...!t&&e[aM]&&Object[cQ](e[aM])[aa]?{details:e[aM]}:{}}})
await game.currentState.update({leave:e.map(e=>e.p[ai])}),await game.currentState.update({arrive:t})
const n=e[ad](e=>e.p.out)
n[aa]&&await game.currentState.update({people:Object[bI](n.map(e=>[e[a0]&&e[a0][aP]||e.p[ai],{out:e.p.out}]))})}const Y=e=>((e[aJ]||[])[ar](e=>cA===e[ai])?.[aj]||[])[ad](e=>c0===e[bB]&&"Player faction"!==e[an])[bG](e=>e[ay]||[]).map(e=>String(e.ref?.[ai]||"")[aU]())[ad](Boolean),Z=(e,t,n=t[a0]?.[ai])=>[t[ai],n][aN](t=>t&&e[ac](String(t)[aU]())),K=(e,t)=>e[ap]?aV:e[cf]||(!e[bd]&&Z(t,e)?aV:null),Q=(e,t)=>new RegExp("\\b(?:away|absent|left|departed|deserted|defected|prisoner|captive|captured|imprisoned|chained|unconscious|missing|dead|in custody|no longer|off duty|"+t+")\\b")[bz](e)
function X(e,t){const n=e=>c(e)[ax](/’/g,"'")[cz](),a=n(e.situation),s=n(t[aP])[ax](/^the /,""),r=/^(?:aboard|on board) (?:the )?(.+)$/[cy](a)?.[1]
return!!(s&&r?.[ah](s)&&/^(?:$|[.,;:]|\s+[—–-]| (?:at|in|off|with|as|on)\b)/[bz](r[aw](s[aa])))&&!Q(a,"ashore|loose in")}async function ee(game){const e=e=>new Set(e),t=Object[cQ],n=await game.files("Lore").get("Script Data - Canon Whereabouts"),a=n&&/```json\s*([\s\S]*?)```/[cy](String(n.content||"")),s=a&&JSON[bb](a[1])
if(!s?.trails||!s[ag])throw new Error("Canon Whereabouts is unavailable. Retry this call when the calendar is readable.")
const r=await M(game,bS)||{},i=e(r.wait||[])
for(const e of i)for(const t of s.needed_by?.[e]||[])i.add(t)
const o=e(),l=e()
for(const e of Object[cK](r.conflicts||{})){for(const n of e[ag]||[]){const a=e[b9]?.[n]||t(s[ag])[ar](e=>s[ag][e][7]===n)
a&&(o.add(a),s.trails[a]||=[])}for(const t of e.places||[])l.add(t)}return{unplaced:o,places:l,wait:i,review:t(r.review||{}),local:r.local||[],uncertain:r.uncertain||[],passengers:r[bT]||{},instead:e(t(r.instead||{})),trails:s.trails,people:s[ag],at:r.at||{},off:e(r.off||[]),dead:r[bX]||{}}}const te=e=>{const t=e&&e.time
return t&&Number.isInteger(t.day)?t.day:Number((/\bday\s+(\d+)/i[cy](String(t&&(t[an]||t)||""))||[0,1])[1])}
function ne(e,t,n,a){if(!a&&e[bX]?.[t])return"gone"
const s=function(e,t,n){if(e.unplaced?.has(t))return bh
const a=e[ag][t]?.[7],s=e.trails[t]||[],r=e.at[a]
if(e[bT]?.[a]?.[1]>(r?.[1]??-1))return bh
let i=r?.[0]||null
if(i?.[ah](bL)){const t=s[ar](e=>e[0]===r[1]&&e[2]===i);(!t||e.off.has(t[3])||e.wait?.has(t[3]))&&(i=null)}for(const[t,a,o,l]of s)t>(r?.[1]??-1)&&a<=n&&(e.instead?.has(l)?i=bh:e.off.has(l)||e.wait?.has(l)?i?.[ah](bL)&&(i=bh):o[ah](bL)||(i=o))
return i}(e,t,n)
if(s?.[ah](bL)){const t=s[aw](5)
return!a&&!e[bX]?.[t]&&ne(e,t,n,1)||bh}return"crew"===s?(a||0)<2&&ne(e,"Luffy",n,(a||0)+1)||null:s}function ae(e,t,n,a){const s=e[af],r=e[aP],i=n.at[s]?.[0],o=ne(n,r,a)
if(n[bT][s]||n.unplaced.has(r)||n.places.has(t.$slug)||o&&o!==t[aP]||n[ag][r]&&n[ag][r][7]!==s)return!1
const l=c(e.situation)[cz]()
if(Q(l,"en route"))return!1
if(i)return i===t[aP]
if(/\b(?:aboard|ship|deck|camp|ashore from|offshore|sailing|on board|heading|outside|out of|back to|far from|not in)\b/[bz](l))return!1
const f=c(t[aP]),d=l[aT](/[.,;:—]/)[0][cz](),u=(d[ah](c(r)+bA)?d[aw](r[aa]+1):d)[ax](/^(?:is )?(?:currently )?(?:posted |stationed |standing |waiting |on duty |stands |patrols |stays |waits )?/,"")
return d===f||["at ","in ","on "][aN](e=>u===e+f)}async function se(game,e,n,a,s,r){if(!e.map?.[cG]||e.map[b8])return r?.[aa]?[]:Array(a).fill(null)
if(r&&!r[aa])return[]
const i=t(n)
if(!i)return[]
const o=await I(game,e),l=P(e),c=[],{columns:f,rows:d}=o[cG]
if(r)c[aH](...r.map(e=>t({square:e}))[ad](Boolean))
else{for(let e=1;e<=f;e++)c[aH]([e,1],[e,d])
for(let e=2;e<d;e++)c[aH]([1,e],[f,e])
c.sort((e,t)=>w(e,i)-w(t,i))}const u=[]
for(const e of c){const t=h(e)
if(u[ac](t)||y(o,l,null,e)||!(await o.at(t)).standable||u[aH](t),u[aa]===a)break}return u}async function re(game,e,t,n){const a=e[ag]||[],s=e=>c(e[ai])[ax](/ \d+$/,""),r=a[ad](e=>e.of&&!e[a0]&&!e.out&&aR===e[cf]&&(!e[bd]||ch===e[bd].how)&&/ \d+$/[bz](e[ai]))
let i=n[aG]
if(!i?.[aa]&&!n[aL]){if(t[aL]||!t[aG]||!r[aa])return null
i=[]
for(const e of t[aG])e.of&&e[aD]>1&&!await game.files("Monster").get(e.of)&&!await R(game).get(e.of)||i[aH](e)
if(i[aa]===t[aG][aa])return null}if(i?.[aa]&&i[aa]<=12&&r[aa]){const e=i[ad](e=>e[aD]>1),t=[]
for(const n of i){const o=n.of&&n[aD]>1&&await game.files("Monster").get(n.of),l=o&&r[ad](e=>e.of[ab]===o[af]),f=e=>c(e[ai])===c(n[ai])||s(e)===c(n[ai]),d=l?.[aa]&&1===e[aa]&&!a[aN](f)&&l.every(e=>s(e)===s(l[0]))&&!i[aN](e=>s(e)===s(l[0]))?l[0]:l&&l[ar](f)
t[aH](d?{...n,name:d[ai],of:o[aP]}:n)}i=t}return{fighters:i,encounter:n[aL],orders:n.orders??t.orders,ambushed:n.ambushed??t.ambushed,close_start:n.close_start??t.close_start}}const ie=e=>String(e||"")[aT]("-").map(e=>e[aw](0,1).toUpperCase()+e[aw](1))[bg](bA),oe=e=>e?e[ap]?aV:e[cf]||a_:a_,le=e=>bF===e?cu:"fight:weaken",ce=e=>m(e)[ad](e=>e[b7]&&e.timed),fe=e=>e?.[aj][ar](e=>a$===e[an]),de=e=>(e[b0]||e.flaw).slug||e[b0]||e.flaw,ue=(e,t)=>(e||[]).map(e=>({[t]:e[t],rank:e.rank||1})),me=(e,t)=>"End of round "+(e+ +/·\s*(\d+)\s*rds?\s*$/[cy](t.raw)[1]-1),pe=/^Weakened: .* \(fight\)$/,he=["▲","▼"],ge={defense:"Defense",resistance:"Resistance",physical:"Strength and Agility damage",energy:"Mind and Spirit damage",defense_roll:"Defense rolls",attack_roll:"attack rolls",move:"Move"},we=e=>(e>0?"+":"")+e
function ye(e){const t=e.attacks||{}
return{defense:e.defense,resistance:e[c1],physical:t[cB],energy:t.mind,defense_roll:e.defense_roll_bonus,attack_roll:(e.attack_roll_bonus||0)-!!e[bM]?.[aN](e=>"impaired-accuracy"===e.key),move:e[cS]}}async function be(game,e,t,n,a){const s=le(e[b7]),r=s[aw](6),i=me(t,e),o=e.raw[aw](1)[ax](/\s*·\s*\d+\s*rds?\s*$/,"")[cz](),l=o[ca](cC),f=l<0?"":o[aw](0,l),d=n?.[bl]||f||a?.[bl]||(aE===r?"Boost":"Weaken"),u=l<0?o:o[aw](l+2),m=a&&c(d)===c(a[bl])&&a,p=n||m||f&&await game.files("Technique").get(d)
let h=aE===r?ue(p?.skill_grants,b0):[],g="weaken"===r||n||m||p?.limits?.[aN](e=>"grant-flaw-limit"===e.key)?ue(p?.flaw_grants,"flaw"):[]
const w=[...h,...g]
if(!n&&c(w.map(e=>ie(de(e))+bA+e.rank)[bg](a9))!==c(u)){const e=u[aT](/,\s*/).map(e=>/^([A-Za-z][A-Za-z' -]*?)\s+(?:rank\s+)?([1-9]\d*)$/i[cy](e))
if(e[aa]>8||e[aN](e=>!e))return null
h=[],g=[]
for(const[,t,n]of e){const e=w[ar](e=>c(ie(de(e)))===c(t)),a=aE===r&&(e?.[b0]||!e&&await game.files("Valor Skill").get(t))
if(a)h[aH]({skill:a,rank:+n})
else{const a=e?.flaw||await game.files("Valor Flaw").get(t)
if(!a)return null
g[aH]({flaw:a,rank:+n})}}}return h[aa]||g[aa]?{key:s,kind:r,source:d,expires:i,skill_grants:h,flaw_grants:g}:null}async function ke(game,e,t,n,a,s){const r=e[aq]||[],i=r[ad](e=>!he[aN](t=>e.key===le(t))),o=(a?.gives||[])[ad](e=>"Solid"!==e).map(e=>e+bY)
for(const e of t){const t=r[ar](t=>t.key===le(e[b7])),s=a?.[aE]&&bF===e[b7]||a?.flaws?.[aa]&&bE===e[b7]?a:null,l=await be(game,e,n,s,t)
l&&!i[aN](e=>e[bB]===l[bB]&&e[bl]===l[bl])&&(i[aH](l),"weaken"===l[bB]&&o[aH]("Weakened: "+l.flaw_grants.map(e=>ie(de(e))+bA+e.rank)[bg](a9)+bY))}const l={}
JSON[au](r)!==JSON[au](i)&&(l[aq]=i)
const f=e.conditions||[],d=f[ad](e=>!a?.[cT]?.[ac](c(e))&&!pe[bz](e)&&!o[ac](e))[a4](o)
JSON[au](f)!==JSON[au](d)&&(l.conditions=d)
const u=a?.[aE]&&ye(e)
if(Object[cQ](l)[aa]&&(await e[bH](l),s.saves++),u){const t=ye(e),n=Object[cQ](ge)[ad](e=>t[e]!==u[e]).map(e=>ge[e]+bA+we(t[e]-u[e]))
aE!==(e[ci]||aE)&&n[aH]("inactive while enhancements use "+e[ci]),s[cU][aH](...n)}}function ve(e,t,n,a,s,r){const i={},o=t[aM]||{}
for(const e of he){const t=n[ar](t=>t[b7]===e),s=bF===e?bC:bt
t?i[s]=t.raw[aw](1)[ax](/\s*·\s*\d+\s*rds?\s*$/,"")[cz]()[aw](0,128)+cj+me(a,t):null!=o[s]&&(i[s]=null)}!n[aN](e=>bF===e[b7])&&o[aX]&&(i[aX]=null)
const c=e=>({...e,body:"x: "+e[cr][aw](e[cr][ca](cC)+1)}),f=p(n.map(c),[]).sum,d=[],u=[]
for(const t of n){const n=c(t)[cr][aw](3)[cz]()[aT](/,\s*/)
for(const a of n){const n=/^([a-z][a-z -]*?) (\d+)$/[cy](a)
if(!n)continue
const s=n[1][ax](/ /g,"-"),r=+n[2],i=bE===t[b7]||/^(weak |impaired |slow|energy vulnerability)/[bz](n[1]),o=(e?.[i?bM:bu]||[])[ar](e=>e.key===s)?.rank||0
if((i?u:d)[aH](s+bA+(o+r)),o&&l[n[1]]){const[e,t,a]=l[n[1]]
f[e]+=a-t}"great-accuracy"!==s||o||f.attack_roll++}}for(const[e,t]of[["Fight skills",d],[cv,u]])t[aa]?i[e]=t[bg](a9):null!=o[e]&&(i[e]=null)
for(const t of Object[cQ](ge)){const n=ge[t],a="Fight "+("physical"===t||"energy"===t?t+" damage":n),l=f[t]
l?(i[a]=["defense",c1,cS][ac](t)?Math.max(0,(e?.[t]||0)+l):l,r&&s[cU][aH](n+bA+we(l))):null!=o[a]&&(i[a]=null)}return Object[bI](Object[ay](i)[ad](([e,t])=>t!==o[e]))}async function Se(game,t){if(t[bb])return p(t[bb],[])
const n=await s(game),a=f(n),r={saves:0,does:[]}
if(!a&&!t.end)return r
let l
t.open&&Object.assign(r,function(game,e,{who:t,nr:n,round:a,me:s,isMaster:r,closeNow:i,wraps:o,ambush:l,activeFightId:c,endingPlayer:f}){const d={round:a},p=e[aj][ar](e=>bn===e[an]),h=e[aj][ar](e=>aI===e[an]),g=e[aj][ar](e=>av===e[an]),w=[]
let y={Attack:1,Move:1,Support:1}
const b=[]
let k=e[aj].map(e=>i&&aD===e[bB]&&bn===e[an]?{...e,value:d[a3]}:c0!==e[bB]||aA!==e[an]?e:{...e,entries:e[ay].map(e=>{let n=e
if(i&&(n={...n,fields:n[aj].map(t=>{if(a1!==t[bB]||a$!==t[an])return t
const n=function(e){if(!e||bp===e)return{text:bp,ended:[]}
const t=[],n=[]
for(const a of e[aT](b$)){const e=a[cz](),s=/·\s*(\d+)\s*rds?\s*$/[cy](e)
if(!s){t[aH](e)
continue}const r=s[1]-1
r<=0?n[aH](e[ax](/\s*·\s*\d+\s*rds?\s*$/,"")):t[aH](e[ax](/·\s*\d+\s*rds?\s*$/,"· "+r+" rds"))}return{text:t[aa]?t[bg](b$):bp,ended:n}}(t[a1])
for(const t of n.ended)b[aH](e.ref[ai]+cC+t)
return{...t,text:n[a1]}})}),!n.ref||n.ref[ai][aU]()!==t[aU]())return n
const a=function(e,t,n){const a={}
let s=bp
for(const t of e)aD===t[bB]&&[br,aK,ao][ac](t[an])&&(a[t[an]]=t.max||1),a1===t[bB]&&a$===t[an]&&(s=t[a1])
let r=m(s)
const i=[],o=e=>r[aN](t=>t[cr][ah](e)),l=(e,t)=>{r=r[ad](t=>!t[cr][ah](e)),i[aH](t)}
if(o(cL)&&l(cL,"Defending ended"),o("aim")&&l("aim","Aim ended"),o(cV)&&l(cV,"Reckless ended"),o("guard")&&l("guard","Guard ended"),u(r)&&(r=r[ad](e=>!u([e])),i[aH]("back to their element (Solid ended)")),o(cW)&&l(cW,"back on the ground (Launched ended)"),t&&n){const e={immobilized:"broke free of Immobilized",prone:"stood up from Prone",shaken:"shook off Shaken"},t=[a5,bN,ck][ad](e=>o(e))[aw](0,2),n=t[ac](a5)?a[aK]?aK:a[ao]?ao:null:a[ao]?ao:a[aK]?aK:null
if(2===t[aa]&&n){for(const a of t)l(a,e[a]+" (Master: two with one "+n+" action)")
a[n]-=1}}return t&&(o(a5)&&a[aK]&&(l(a5,"broke free of Immobilized with the Move action"),a[aK]=0),o(bN)&&(a[aK]?(l(bN,"stood up from Prone with the Move action"),a[aK]=0):a[ao]&&(l(bN,"stood up from Prone with the Support action"),a[ao]-=1)),o(ck)&&a[ao]&&(l(ck,"shook off Shaken with the Support action"),a[ao]-=1)),{fields:e.map(e=>aD===e[bB]&&e[an] in a?{...e,value:a[e[an]]}:a1===e[bB]&&a$===e[an]?{...e,text:r[aa]?r.map(e=>e.raw)[bg](b$):bp}:e),cleared:i,pips:a}}(n[aj],!s?.[ap],r)
for(const e of a[cT])w[aH](e)
return y=a.pips,{...n,fields:a[aj]}})})
i&&!p&&(k=[...k,{kind:aD,label:bn,value:d[a3],min:0,display:bc,hidden:!0}]),o&&!0===l&&(k=k.map(e=>"list"===e[bB]&&"Valor holders"===e[an]?{...e,items:(e.items||[]).map(e=>({...e,note:((/master/[bz](e.note)?"master ":"")+"r"+(d[a3]+1))[cz]()}))}:e)),h||k[aH]({kind:a1,label:aI,text:c,hidden:!0})
const v={kind:a1,label:av,text:(f?game.currentTurn:g?g[a1][aT](b3)[0]:"")+b3+(s?.[ai]||t)+b3+(s?.[al]||""),hidden:!0}
return k=g?k.map(e=>e===g?v:e):k[a4]([v]),k=k.map(e=>b_===e[bB]?{...e,current:t,round:n}:e),e[aj]=k,{cleared:w,myPips:y,ended:b}}(game,a,t))
const d=a?.[aj][ar](e=>aA===e[an])?.[ay]||[]
if(t.play){const e=await x(game,aW,"now"),t=e?.beats||[],s=t[ar](e=>e.if_paid)
s&&(v(await J(game),e.reaction)&&(s.result=s.if_paid,delete s.effects),delete s.if_paid,r.beats=t)
const i=n[ag][ar](e=>e[ap]),[,o,l]=a[aj][ar](e=>av===e[an])?.[a1][aT](b3)||[],c=a[aj][ar](e=>b_===e[bB])
if(i&&c?.[ct]===i[ai]){const e="id:"+(a[aj][ar](e=>aI===e[an])?.[a1]||bQ)+bf+c[a3]+bf+i[ai]+bf,n=(await x(game,aW,cX))?.[ar](t=>t[a1]?.[ah](e)),s=/ ~Dx?\d+:\d+:(.+)$/[cy](n?.note)?.[1]
if(s&&v(await J(game),n[a1][aw](3))){const e=[...t].reverse()[ar](e=>e.by===i[ai]&&e.at===s)
"miss"===e?.result&&(e.result="hit",r.beats=t)}if(i[al]&&o===i[ai]&&l&&l!==i[al]){const e=o+" moves from "+l+cl+i[al]+b4
t[ac](e)||(r.beats=[...t,e][aw](-18))}}}if(t[aE]){const a=[]
for(const e of t[aE]){const s=fe(d[ar](t=>c(t.ref?.[ai])===e)),r=ce(s?.[a1])[ar](e=>bF===e[b7]&&!e[cr][ac](bf))
if(r){const a=n[ag][ar](t=>c(t[ai])===e),s=aY===a?.[a0]?.[ak]&&await R(game).get(a[a0]),i=s?.[aq]?.[ar](e=>cu===e.key)?.[bl]||a?.[aM]?.[aX]
if(i?c(i)===c(t[bl]):r[cr]===c(t.skills[bg](a9)))continue}a[aH](e)}a[aa]||e(t[bl]+" is already active on every eligible target. Nothing was used."),t[aE]=a,r.recipients=a}if((t[aE]||t.hit||t[cD])&&(l=function(t,n,a){const s=!!n[aE],r=s?bF:bE,i=s?n[aE]:[c(n.hit||n[cD])],o=new Set
for(const a of t){const t=c(a.ref?.[ai]),l=fe(a)
if(l&&i[ac](t)){const a=m(l[a1]),i=n.skills||n.flaws||[]
n[cD]&&(n[cT]=a[ad](e=>bE===e[b7]).map(e=>e[cr]+bY))
const c=a[ad](e=>n[cD]?bE!==e[b7]:!(i[aa]&&e[b7]===r&&e.timed)).map(e=>e.raw),f=e=>c[a4](i[aa]?[r+bA+e+i[bg](a9)+cj+n.rounds+" rds"]:[],(n.gives||[]).map(e=>"▼ "+e))[bg](b$)||bp,d=f(n[bl]+cC),u=d[aa]<=160?d:f("")
if(u[aa]>160){if(!s)return null
e(az)}l[a1]=u,o.add(t)}if(n.spend&&t===c(n.userName)){const e=a[aj][ar](e=>e[an]===n.spend)
e&&(e[bZ]=Math.max(0,(e[bZ]||0)-1))}}return o.size!==i[aa]&&e(az),a.written=!0,o}(d,t,r),!l))return r
const h={}
if(l||t.open){const{name:e,...t}=a
h[aJ]={[o]:t}}if(!t.open||t.closeNow){const e=await x(game,aW,cY)||[],s=new Set(e),o={},f=new Map(n[ag].map(e=>[c(e[ai]),e])),u=a?.[aj][ar](e=>b_===e[bB])?.[a3]||1,m=new Set
for(const e of d){const n=c(e.ref?.[ai]),a=f.get(n)
if(!a||l&&!l.has(n))continue
const d=r[cU][aa],p=t.end?[]:ce(fe(e)?.[a1]),h=aY===a[a0]?.[ak]&&a[a0][ab]
if(h){if(!l&&!p[aa]&&!s.has(h))continue
const e=await R(game).get(a[a0])
if(!e)continue
await ke(game,e,p,u,l&&t,r),m.add(h),p[aa]?s.add(h):s.delete(h)}else if(!a[a0]&&(p[aa]||a[aM]?.[bC]||a[aM]?.[bt])){const e=i[a.of?.[ak]],n=ve(e&&p[aa]?await game.files(e).get(a.of):null,a,p,u,r,t[aE])
t[aE]&&(n[aX]=t[bl]),Object[cQ](n)[aa]&&(o[a[ai]]={details:n})}if(t[aE]?.[aa]>1){const e=r[cU].splice(d)
r[cU][aH](a[ai]+cC+(e[aa]?e:t.skills)[bg](a9))}}if(!l){for(const t of e)if(!m.has(t)){const e=await R(game).get(t)
e&&await ke(game,e,[],u,null,r),s.delete(t)}for(const e of n[ag])e[a0]||!e[aM]?.[bC]&&!e[aM]?.[bt]||d[aN](t=>c(t.ref?.[ai])===c(e[ai]))||(o[e[ai]]={details:ve(null,e,[],u,r)})}Object[cQ](o)[aa]&&(h[ag]=o),r.held=s.size,(s.size!==e[aa]||e[aN](e=>!s.has(e)))&&(await async function(game,e,t,n){const a=await _(game,!0),s={...a&&a[aW]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[bH]({[e]:s})}(game,aW,cY,s.size?[...s]:null),r.saves++)}if(t.open&&t.nr>3&&t.nr%3==1&&r.myPips[ao]){const e=n[ag][ar](e=>e[ai]===t.me[ai]),a=e?.[a0]||e?.of
if(a&&i[a[ak]]){const n=await game.files(i[a[ak]]).get(a),s={...e[aM],...h[ag]?.[e[ai]]?.[aM]}
if(n?.[bM]?.[aN](e=>"fuel-dependency"===e.key)||/\bfuel-dependency /[bz](s[cv]||"")){const e=d[ar](e=>c(e.ref?.[ai])===c(t.who))?.[aj][ar](e=>ao===e[an])
e&&(e[bZ]=r.myPips[ao]=0),r[cT][aH]("Fuel Dependency: refuelling took the Support action")}}}return Object[cQ](h)[aa]&&await game.currentState.update(h),r[cU]=[...new Set(r[cU])],r}const _e=(e,t)=>(e&&e[bu]||[])[a4](e&&e[bM]||[])[bG](e=>(e&&e.tr||[])[ad](e=>e&&e.when===t).map(t=>({does:t[cU],n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ai]||e.key||"a Skill",crit:!!t.only_critical}))),xe=e=>!!e&&bc==typeof e.hp&&e.hp<=(e=>e&&(e[bi]||0)>=2&&_e(e,"falls")[aN](e=>"stand"===e[cU])?-(e[aB]||Math.ceil((e[bs]||0)/5)):0)(e)
function Me(e){for(const n of e[ag])for(const a of e[ag]){const e=n!==a&&n[bm]?n[bm][a[ai]]:null,s=t(n),i=t(a),o=s&&i?Math.hypot(s[0]-i[0],s[1]-i[1]):0
if(bc==typeof e&&o>=2)return r(e,n,a)/o}return null}const Ie=e=>e?.[ar](e=>aI===e[an])?.[a1]||bQ
function Oe(e,n){const a=f(e)?.[aj][ar](e=>av===e[an]),[,s,r]=String(a?.[a1]||"")[aT](b3),i=t({square:r}),o=t(n),l=Me(e)
return n&&s===n[ai]&&i&&o&&l?Math.hypot(i[0]-o[0],i[1]-o[1])*l:null}const qe=(e,t)=>{const n=t=>((e||[])[ar](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bs]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aB]||0)}
function $e(e,t,n){const a=t=>(e||[])[ar](e=>e.key===t),s=e=>(a(e)||{}).rank||0,r=t.hp||0,i=t[bs]||0,o=s("valor-limit")||s(bO)
if(o&&o>(t[bi]||0))return"Needs Valor "+o+" (has "+(t[bi]||0)+cR
if(s("vitality-limit")&&r<=(t[aQ]??Math[a3](.4*i)))return"Cannot be used at Critical Health."
if(s("injury-limit")&&r>i-(t[aB]||Math[a3](i/5)))return"Only after losing a fifth of their Health."
if(qe(e,t)&&r<=qe(e,t))return"Costs "+qe(e,t)+" Health (has "+r+cR
const l=a("form-limit"),f=c(t.active_form||"base")
if(l&&(l[bk]?c(l[bk])!==f:"base"===f))return"Only in "+(l[bk]||"a transformed")+" form."
if(!n)return null
const d=(n.mine||[])[ad](e=>c(e[cS])===c(n[ai])&&"charge"!==e.at),u=new Set(d[ad](e=>cm!==e.at).map(e=>e[a3])).size,m=d[ad](e=>cm===e.at)[aa]+(t[am]?.[aO]||[])[ad](e=>e==="reload:"+n.fid+bf+c(n[ai]))[aa]
if(s(ba)&&u>=4-s(ba))return"Out of ammunition: "+(4-s(ba))+" uses a fight."
if(s("reload-limit")&&u>m)return"Reload it first: a Support action."
if(s(bv)&&(n[a3]||1)<=s(bv))return"Usable from round "+(s(bv)+1)+b4
const p=a("sequence-limit"),h=(n.mine||[])[ad](e=>cm!==e.at&&"charge"!==e.at).map(e=>c(e[cS]))
return p&&p[bk]&&Math.max(-1,...h.map((e,t)=>e.endsWith(c(p[bk]))?t:-1))<=h[ca](c(n[ai]))?"Use "+p[bk]+" first (Combo).":!s("airborne-limit")&&!s("drop-limit")||n.flying?s("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":s(bj)&&null!=n.moved&&n.moved+.5<s(bj)?"Move "+s(bj)+" spaces first (Run-up).":null:"Only while Flying."}const je=e=>{const t=e.map&&e.map[cG]&&e.map[cG][al]
return t&&t[bZ]?t[bZ]/a(t.unit):Me(e)},Ne=(e,t,n)=>{const a=Math.abs(t[0]-n[0]),s=Math.abs(t[1]-n[1])
return Math.max(a,s)+Math.min(a,s)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e[cG]||{}).measurement]??Math.SQRT2-1)},Pe={Unbreakable:3,"Exceed Limitations":3,"Burst of Speed":3,"Sudden Action":3,Indomitable:3,"Desperate Action":3,Charging:0},Fe={acceleration:"dexterity 1",analysis:"intuition 1","burning-passion":"resolve 1","resolute-aura":"aura 1","strength-of-will":"muscle 1","hardened-defense":"defense 8","hardened-resistance":"resistance 8","fighting-spirit":"strength_attack 8 agility_attack 8","blazing-might":"mind_attack 8 spirit_attack 8"},Ce=(e,t)=>Fe[e][aT](bA).reduce((e,n,a,s)=>a%2?e:e[a4]([{stat:n,amount:Number(s[a+1])+("8"===s[a+1]?4*Math.max(0,(t||1)-1):0)}]),[]),Ae={"Burst of Speed":{Move:1},"Sudden Action":{Support:1},Charging:{Attack:0,Move:0,Support:0}},Te="Determination",We="Desperate Action",De=e=>aS===e?"end":e===Te||e===We||Ae[e]?"play":null,Ee=(e,t)=>"Burst of Speed"===e&&t[aK]?"Spend Move first.":"Sudden Action"===e&&t[ao]?"Spend Support first.":null
function Be(e){const t=e.attacks||{},n=(t[cB]||0)>=(t[cw]||0)?cB:cw
return{key:cn,name:co,core:"damage",core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cE]||{})[cw===n?"dexterity":"muscle"]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}function Je(e,t){const n=e=>t[aN](t=>c(e[ai])===c(t[ai])||c(e[ai])[ah](c(t[ai])+bA)),a=e=>!e[a0]&&e.of&&(e.of[ab]||e.of[ai]),s=e[ag][ad](n).map(a)[ad](Boolean)
return e=>n(e)||s[ac](a(e))}async function Re(e,t){const n=await scripts.fightRoster({by:E,spend:{offer:{id:e.id[aw](3),side:bw,...e.deathblow&&{deathblow:!0},hit_for:e.hit_for,target:{name:e[bk],file:e[bk]}},how:"determination",now:!!t}})
return{said:n[a1],saves:2,chosen:"Determination: the attack on "+e[bk]+" hits.",gm:"3 Valor spent, already written. "+n[a1]+" Narrate the miss turning into a hit."}}const Le=e=>!e[bd]||ch===e[bd].how
async function Ve(e,n,a,s,r,i,o,l){if(k(e,n,a,r))return"Set attack.rush_to to an open square."
const c=async(t,n)=>(await e.walk(g(t),g(n))).path,f=async(f,d)=>{const u="Blocked or too far. Pick a closer square.",m={},p=[s]
let h,g=0,w=s,y=null
for(const s of f){const[r,l]=w,c=s.col+1-r,f=s.row+1-l,b=Math.max(Math.abs(c),Math.abs(f))
if(c&&f&&c*c!==f*f)return u
for(let s=1;s<=b;s++){const k=[r+c*s/b,l+f*s/b]
if(j(e,k)||c&&f&&(j(e,[w[0],k[1]])||j(e,[k[0],w[1]])))return u
if(g+=Ne(e,w,k)*(N(e,k)?2:1)*je(n),g>i+1e-6)return u
const v=n[ag][ad](e=>e!==a&&t(e)+""==k+"")
for(const e of v)!o.has(e)||d&&!Le(e)?h||=!e.out:m[e[ai]]??=y
v[aa]||(y=k),p[aH](w=k)}}if(w+""!=r+"")return u
if(h)return"Rush crosses a non-enemy. Pick another square."
const b=Object[cQ](m)
if(d&&l&&!(l in m))return u
if(b[0]&&d)for(const e in p)if(+e&&2!==(await c(p[e-1],p[e]))[aa])return u
return b[0]?{names:b,before:m}:"Rush crosses no standing foes. Pick a square behind one, or use Move."},d=await f([g(r)],1)
return d[b9]?d:f((await c(s,r))[aw](1))}async function ze(game,{who:n,square:a,moves:r,resolve:i,max:o,to:l,at:d,center:u},g){const w=Date.now(),b=await s(game),v=b[ag][ar](e=>(i||e[ap])&&e[ai]===n),S=t(v),_=!i&&await J(game);(!S||v.out||v[al]!==a||!i&&(!_||v[a0]?.[ab]&&v[a0][ab]!==_[af]))&&e(aC)
const x=await game.currentLocation()
let M=await(x?.map())
M?.terrain[aN](e=>bK===e[bB]||"normal"!==e[c_]||/costs double/i[bz](e.note))&&(M=await x.map({include:[cd]})),M?.[cG]&&al===M[cG][bB]||e("The grid is unavailable.")
const I=f(b)?.[aj][ar](e=>aA===e[an])?.[ay]?.[ar](e=>e.ref?.[ai]===v[ai]),O=i?o:(q=_,$=m(I?.[aj][ar](e=>a$===e[an])?.[a1]),((q?.[cS]||0)+(q?.timed?0:p($,(q?.[aq]||[]).map(e=>c(e[bl]))).sum[cS]))/($[aN](e=>e[cr][ah](bN))?2:1))
var q,$
const j=P(b,v),N=new Set(((e,t)=>a_===oe(t)?[]:e[ag][ad](e=>e!==t&&(e=>Boolean(e)&&!e.out)(e)&&a_!==oe(e)&&oe(e)!==oe(t)))(j,v))
if(g||i){const n=i?l:t({square:g})
!i&&k(M,j,v,n)&&e(g+" isn't open. Choose a square beyond a foe.")
let a=n?await Ve(M,j,v,S,n,O,N,d):""
if(d&&!a[b9]?.[ac](d)){const e=j[ag][ad](e=>e[ai]===d).map(t),[n,a]=[0,1].map(t=>e.reduce((e,n)=>e+n[t],0)/e[aa]),s=e=>(e[0]+S[0]-2*n)**2+(e[1]+S[1]-2*a)**2
for(const t of[...new Map(e[bG](([e,t])=>[-1,0,1][bG](n=>[-1,0,1].map(a=>[e+n,t+a]))).map(e=>[""+e,e]))[cK]()][ad](e=>!y(M,j,v,e)).sort((e,t)=>s(e)-s(t))){const e=Date.now()-w<1e3&&await Ve(M,j,v,S,t,O,N,d)
if(e[b9]?.[ac](d))return{...e,to:t}}return{}}return a[b9]||e(i?"No Rush lands on "+h(n)+". Nothing was used. Run Fight with the same attack and no rush_to.":a),a}const F=[M[cG].columns||b.map?.[cG]?.columns,M[cG].rows||b.map?.[cG]?.rows],C=je(b)
F.every(e=>e>0)&&C>0||e(bP)
const A=r?o??O:O,T=Math.floor((A+1e-6)/C),W=S.map((e,t)=>F[t]<7?Math.ceil(F[t]/2):Math.max(4,Math.min(F[t]-3,e))),D=S.map((e,t)=>Math.min(W[t],Math.max(1,e-T)+3)),E=S.map((e,t)=>Math.max(W[t],Math.min(F[t],e+T)-3)),B=u?t({square:u}):W;(!B||B[aN]((e,t)=>!(e>=D[t]&&e<=E[t]))||u&&h(B)!==u)&&e(bP)
const R=(e,t)=>{const n=B[e]-W[e],a=Math[b7](n)*Math.ceil(Math.abs(n)/6),s=B[aw]()
return s[e]=Math.max(D[e],Math.min(E[e],W[e]+6*(a+t))),s[e]===B[e]?"":h(s)},L=[["←",R(0,-1)],["↑",R(1,-1)],["◎",W+""==B+""?"":h(W)],["↓",R(1,1)],["→",R(0,1)]],V=[],z=[]
let U=!1
for(let e=-3;e<=3;e++)for(let t=-3;t<=3;t++){const n=[B[0]+t,B[1]+e],a=h(n)
if(n[0]<1||n[1]<1||n[0]>F[0]||n[1]>F[1]){z[aH]([bp])
continue}const s=j[ag][ar](e=>e[al]===a&&Le(e))
if(s){const e=s===v?"You":s.out?"Down":aR===oe(s)?"Foe":aV===oe(s)?"Ally":"Here"
"Foe"!==e||V[ac](s[ai])||V[aH](s[ai])
const t="You"===e?["#fcd34d","bg-amber-300/15"]:"Foe"===e?["#fda4af","bg-rose-500/20"]:["#93c5fd","bg-blue-500/20"]
z[aH]([a,e,null,...t])
continue}let i
if(r)i=r[ar](e=>e[ah](a+","))?.[aw](a[aa])[ax](/^, 1 spaces/,", 1 space"),i&&encodeURIComponent(i)[aa]>96&&(i=i[ax](/\([\s\S]+ cost double\)/,"(costs double)"))
else if(Ne(M,n,S)*C<=O+1e-6&&!y(M,j,v,n))if(Date.now()-w>=1e3)U=!0
else{const e=await Ve(M,j,v,S,n,O,N)
if(e[b9]?.every(e=>b[ag][aN](t=>t[ai]===e&&Le(t)))){for(const t of e[b9])V[ac](t)||V[aH](t)
const t=e[b9].map(e=>b[ag][ar](t=>t[ai]===e)[al]),n=t.map((t,n)=>t+bA+e[b9][n])[bg](a9)
i=" via "+(encodeURIComponent(n)[aa]<=48?n:t[bg](a9))}}z[aH](i?[a,"",i]:[a])}const G=V[aw](0,5).map(e=>b[ag][ar](t=>t[ai]===e)[al]+bA+e)[bg](cj),H=r?"Tap a square for its cost.":U?"Some routes were not checked. Try Other squares.":"Tap a landing beyond a foe.",Y="h-11 min-w-0 px-0 text-xs "
return[z,a+cj+A+(1===A?" space. ":" spaces. ")+(L[aN](e=>e[1])?"Arrows pan. ◎ centers. ":"")+(G?G+". ":"")+H,L,7,[Y+"ring-2 ring-amber-400 text-amber-200",Y+"bg-emerald-400/15 text-emerald-200 border-emerald-400/40",Y+"flex items-center justify-center rounded-md border border-stone-700/50 text-center leading-4 whitespace-pre-line "]]}async function Ue(game,e){return Object[cQ]((await x(game,aW,"ff"))?.p||{})[aa]?[(await Ge('{"ff":1}',e)).said[cz]()][ad](Boolean):[]}async function Ge(e,t){const n=await scripts.sceneBonds({by:E,request:e})
return n.spent.forEach((e,n)=>t[n]+=e),n}export default defineScript({visibility:"gm",description:"Internal to Fight and Player Turn. Applies pending movement and hits once.",input:{by:{type:"string"},signal:{type:"string",optional:true},pick:{type:"string",optional:true},swap:{type:"string",optional:true},flee:{type:"string",optional:true},talk:{type:"string",optional:true},valor:{type:"string",optional:true},timed:{type:"string",optional:true},walk:{type:"string",optional:true},roster:{type:"string",optional:true}},run:async(n,a)=>n[cp]?B(n,a,async({signal:e},{game,spent:t})=>{const n=await async function(game,e,t){const n="1"===e?null:JSON[bb](e),a=n?{said:"The call goes unanswered. Continue the fight."}:{},r=await s(game),i=await game.currentState.turnOrder(),l=f(r),u=r.place?.[a0]?.[ab],m=l?.[aj][ar](e=>aI===e[an])?.[a1]
if(!u||!m||i?.tracker!==o||r.travel||cZ!==r.place[a0][ak]||/\b(?:duel|challenge|one[- ]on[- ]one|trial|sparring|tournament)\b/i[bz](r.purpose)||(n?n.at!==u||n[aW]!==m||i[a3]!==n.due:1!==i[a3]))return a
const p=await _(game),h=p?.jobs?.["Fight return"]
if(h&&(h.at!==u||h.c))return a
const g=h?.back||u
if(!g||n&&n.site!==g)return a
const w=await game.files("Location").get(g)
if(w?.[af]!==g||["Sea","Ship","Battle Map"][ac](w.type))return a
const y=new Set(i[ay].map(e=>c(e[ai]))),b=Je(r,i[ay]),k=r[ag][ad](e=>!e[bd]&&!e.out&&(d(e)??1)>0&&b(e)),v=k[ad](e=>aR===e[cf]&&!e[ap]),S=k[ad](e=>e[ap]||aV===e[cf]),x=Math.min(2,12-Math.max(i[ay][aa],l[aj][ar](e=>aA===e[an])?.[ay][aa]||0))
if(x<=0||S[aa]<=1||!n&&S[aa]<=v[aa])return a
const M=v[ad](e=>aY===e[a0]?.[ak]&&e[a0][ab]&&y.has(c(e[ai]))&&(!n||e[a0][ab]===n.boss)),I=p?.marks?.Muster,O=p?.marks?.Reserves?.[I?.key],q=!n&&I?.enabled&&I.at===u&&I.home===g&&O?.site===g&&v[ar](e=>O.kinds[ac]((e.of||e[a0])?.[ab])&&!p.marks.Promoted?.[e[ai]]),$=q?{said:q[ai]+" raises the alarm. Only the faction leader can call reinforcements.",alert:{title:"Alarm",value:q[ai]+" raises the alarm. No reinforcements are on the way."}}:a
if(!M[aa]||M[aa]>6)return $
const j=new Set(y),N=new Set(Y(r))
for(const e of r[ag])for(const t of[e[a0]?.[ab],e.of?.[ab],c(e[ai]),c(e[a0]?.[ai])])j.add(t)
for(const e of h?.d||[])j.add(c(e[ai])),e.f&&j.add(e.f[aT](b3)[0])
for(const e of r[aJ])if([cA,cx,cb][ac](e[ai]))for(const t of e[aj])for(const e of t[ay]||[])e.ref?.[ab]&&N.add(e.ref[ab]),e.ref?.[ai]&&N.add(c(e.ref[ai]))
for(const e of N)j.add(e)
const P=e=>e?.[bo]?.[ab]||e?.[bo],F=e=>!e||[cM,c$][ac](e),C=e=>e?.hp>0&&bX!==e.vital_status&&F(e[a6])&&!e.noncombatant&&!p?.marks?.[bS]?.[bX]?.[e[aP]]&&!N.has(e[af])&&!N.has(c(e[aP])),A=await R(game)[cJ](M.map(e=>e[a0])),T=Array.from(new Set(A[ad](C).map(P)[ad](Boolean)))
if(!T[aa])return $
const W=await game.files("Faction").getMany(T),D=P(await J(game))
for(const e of W){const s=e?.[af],i=e?.boss?.[ab],o=e?.roster||[],l=M[A.findIndex(e=>C(e)&&e[af]===i&&P(e)===s)],f=new Set(o[ad](e=>!F(e.status)).map(e=>e[cN]?.[ab]))
if(!l||l[a0][ab]!==i||N.has(c(l[ai]))||!s||"active"!==e.status||f.has(i)||s===D||N.has(s)||N.has(c(e[aP]))||n&&s!==n.owner||![e.seat,...e.locations||[]][aN](e=>e?.[ab]===g&&cZ===e[ak]))continue
const d=Array.from(new Set(o.map(e=>aY===e[cN]?.[ak]&&e[cN][ab])[ad](e=>e&&!j.has(e)&&!f.has(e)&&(!n||n.ids[ac](e)))))[aw](0,12),h=[],y=[]
if(d[aa]){let e
try{e=await ee(game)}catch(e){if(e.code)throw e}const t=e?await R(game)[cJ](d):[]
for(const n of t)if(C(n)&&d[ac](n[af])&&P(n)===s&&"officer"===n.threat_rank&&!j.has(c(n[aP]))&&!(n[aP][aa]>60)&&(j.add(c(n[aP])),Object[cK](p?.marks?.["Other ships"]||{})[aN](e=>!e.berth&&e.witnesses?.[ac](n[af]))||!ae(n,w,e,te(r))?y[aH](n[aP]):h[aH](n),h[aa]===x))break}const b=h.map(e=>e[af]),k=h.map(e=>({file:e})),v=h.map(e=>e[aP])
let S,_=0
if(h[aa]<x&&(!n||n[bB])){const e=await scripts.sceneBonds({by:E,request:JSON[au]({call:{owner:s,site:g,kind:n?.[bB]}})})
if(e.spent.forEach((e,n)=>t[n]+=e),e.free){const t=e[ai]+" patrol"
if(t[aa]<=58&&![...j][aN](e=>e&&c(z(e))===c(t))&&(_=Math.min(x-h[aa],e.free,n?.[aD]??2),S=e.id,n)){const e=await game.files("Monster").get(S)
if(e?.[af]===S)for(let n=1;n<=_;n++){const a=t+bA+n
k[aH]({name:a,of:e}),v[aH](a)}}}}if(!n){const e=y[aa]?bA+y[aw](0,2)[bg](cF)+(1===y[aa]?" needs":" need")+" a confirmed journey before joining.":""
if(!b[aa]&&!_)return e?{said:l[ai]+" has no local help."+e}:{}
const t=await se(game,r,l,b[aa]+_)
if(!t[aa])return{said:aF}
const n=t[ad](Boolean),a=b[aw](0,t[aa])
_=Math.min(_,t[aa]-a[aa])
const o=v[aw](0,a[aa])[a4](_?[_+" local "+(1===_?"hand":"hands")]:[])[bg](cF),c="In 1 round (round 2)"+(n[aa]?" at "+n[bg](a9):"")+". The call fails if the leader falls."+(n[aa]?" An occupied square blocks entry.":"")+" Expected help from "+o+b4
return{signal:JSON[au]({at:u,site:g,fight:m,owner:s,boss:i,ids:a,..._&&{kind:S},count:_,spots:n,due:2}),alert:{title:l[ai]+" calls for help",value:c},said:l[ai]+" calls for help. "+c+e}}if(!k[aa])return a
const I=await se(game,r,l,k[aa],0,n.spots)
if(!I[aa])return{said:aF}
try{await game.currentState.update({arrive:I.map((e,t)=>({...k[t],side:aR,...e&&{at:e}}))})}catch(e){if(cc===e.code)return{said:"The entry is blocked. The reinforcements stay outside."}
throw e}return{join:v[aw](0,I[aa])}}return $}(game,e,t),a=n[cp]||e
if("1"!==a){const e=await Ge(JSON[au]({zone:a,clear:!n[cp]}),t)
n[cp]&&(n[cp]=e[cp])}return n}):n.pick?B(n,a,async({pick:t},{game})=>{const n=JSON[bb](t)
if(!n.o)return ze(game,n)
const a=function({o:t,base:n,kill:a,grid:s,picks:r,sequence:i,destination:o,spare:l,edge:c}){const f=t[ai],d=(e,t)=>[e,t],u=(t,n)=>{t&&e(n)},m="Weaken"===t[bB],p=m?{w:1,p:t.pays?br:ao}:{}
a&&1===c?.[2]&&(p.dw=1)
const h=n+(m?":weaken":""),g=e=>d({k:bw,id:h,t:f,...e,...p},"Rush: "+f+(e.to?cl+e.to:" through "+e.through[bg](a9))+(p.dw?", Deathblow.":b4))
if(s){const e=String(o||"")[cz]().toUpperCase()
return u(e[aa]>8||!/^[A-Z]+[1-9]\d*$/[bz](e),"Enter an open destination square beyond a foe."),g({to:e})}let w=[]
const y=(i||[])[ad](Boolean)
if(t.chain&&u(!i?.[0]||y[aa]>t.chain+1||new Set(y).size!==y[aa]||y[aN]((e,n)=>!t[bJ][aN](t=>t[ai]===e&&(n||!t.leapOnly))),"Pick the first target and up to "+t.chain+" distinct leaps in order."),t.rush)return g({through:y})
if(t.sweep)u(!t.sweep[aN](e=>!e.endsWith(" (ally)")),"No foe is in the sweep."),w=t.sweep.map(e=>({name:e}))
else{u(!t[bJ][aa],"Nobody is in reach of "+f+b4)
const e=e=>1===e||"1"===e
u(r?.[aN]((n,a)=>e(n)?!t[bJ][a]||t[bJ][a].leapOnly:null!=n&&0!==n&&"0"!==n),"Pick targets again."),w=t[bJ][ad]((t,n)=>e(r?.[n])),t.chain&&(w=[t[bJ][ar](e=>e[ai]===y[0]),...w[ad](e=>!y[ac](e[ai]))]),u(!w[aa],"Pick a target for "+f+b4),u(w[aa]>t.max,f+" takes at most "+t.max+" target(s).")}const b=t.spare?(l||[])[ad](e=>t.spare[ac](e)):[],k={...t.chain&&y[aa]>1&&{l:y[aw](1)},...b[aa]&&{s0:b}},v=f+" on "+w.map(e=>e[ai])[bg](a9)
if(t.support)return d({k:aE,t:f,o:w[0][ai],x:w[aw](1).map(e=>e[ai]),...k},cO+v+b4)
const S=[]
for(const e of w)for(const t of(e.hits||[e[ai]]).map(e=>e[ax](/ \(ally\)$/,"")))b[ac](t)||S[ac](t)||S[aH](t)
u(!S[aa],"Everyone in the area was spared.")
const _=t.reck?Math.max(0,Math.min(t.reck,Math.floor(+c?.[0]||0))):0,x=t.emp&&1===+c?.[1]?t.emp:0
return d({k:bw,id:h,t:f,d:S[0],x:S[aw](1),...k,...p,..._&&{rk:_},...x&&{em:x}},(m?cO:"Attack: ")+v+(p.dw?", Deathblow":"")+(_?", Reckless +"+_:"")+(x?", Empowered":"")+b4)}(n)
return n[cG]?await ze(game,n,a[0].to):bw===a[0].k&&(a[0].aim=function(e,{d:t,x:n=[],l:a=[],through:s=[]}){const r=[t,...n,...a,...s][ad](Boolean).map(t=>e[ag][ar](e=>e[ai]===t))
return r.every(Boolean)&&r.map(e=>[e[a0]?.[ab],e.of?.[ab],e[cf],e[al]][bg](b3))[bg](";")}(await s(game),a[0])),a}):n[bi]?B(n,a,async({valor:t},{game,spent:n})=>{const a=JSON[bb](t),r=await async function(game,t){if(t.direct)return Re(t.direct,t.land)
const{names:n,turn:a,check:r,legacy:i,press:l,needs:u=[]}=t,p=await J(game)
p||e("Join the game to spend Valor."),bX===p[a6]&&e("The dead cannot spend Valor.")
const h=await s(game),g=f(h),w=h[ag][ar](e=>e[ap]&&!e.out),y=await game.currentState.turnOrder(),b=g?.[aj][ar](e=>aI===e[an])?.[a1]||bQ
if(t.rescue)return async function(game,t,n,a,s){const r=await x(game,aW,"now"),i=t[ag][ar](e=>e[ap])
if(!r?.asked||r.close||n?.tracker!==o||!i||!i.out&&!xe(a))return{}
const l=Je(t,n[ay]);(!l(i)||/\b(dead|died|dies|killed|slain|captur\w*|captive|custody|prison\w*|imprisoned|jail\w*|arrested|tied|bound|chain\w*|shackle\w*|\w*cuffed|locked|sealed|brig|cell|caged?|fled|escaped|gone|left(?= the| with| for| town|$))\b/i[bz](i.out||"")||t[ag][aN](e=>e!==i&&aV===e[cf]&&!e.out&&(d(e)??1)>0&&l(e)))&&e("No defeat offer is open.")
const c=a[am]||{},f="rescue:"+s,u=c[a7]||[]
u[ac](f)&&e("This offer was used."),(a[bi]||0)<3&&e(b6)
const m=a[aB]||Math[a3](a[bs]/5)
return await a[bH]({hp:m,valor:a[bi]-3,scene_state:{...c,overdrives_used:u[a4](f)}}),i.out&&await game.currentState.update({people:{[i[ai]]:{out:null}}}),{gm:"Unbreakable spent 3 Valor. "+i[ai]+" has "+m+" Health. Run Fight."}}(game,h,y,p,b)
const k=g?.[aj][ar](e=>aA===e[an])?.[ay][ar](e=>c(e.ref?.[ai])===c(w?.[ai]))
w&&k&&y?.tracker===o&&y[ct]===w[ai]&&a===b+bf+y[a3]+bf+y[ct]||e("This is not your current turn.")
const v=p[am]||{},S=v[aO]||[],M=[...v[a7]||[]];(r||i)&&S[aN](e=>e[ah](bW))&&e(aC)
const I={Move:0,Attack:0,Support:0}
for(const e of k[aj])aD===e[bB]&&e[an] in I&&(I[e[an]]=e[bZ]||0)
let O=p[a2]||0,q=w[al]
if(r)for(const t of S)if(t[ah](cq)){const[,n,s,...r]=t[aT](bf),i=r[aa]?JSON[bb](r[bg](bf)):{};(i.id&&i.id!==a||i[al]&&i[al]!==q||!I[s||aK])&&e("That move has changed. Choose again."),q=n,s&&I[s]--,O-=i.cost||0}r&&t[al]&&t[al]!==q&&e("Your position has changed. Choose again.")
const $=m(fe(k)?.[a1]||"")[aN](e=>bE===e[b7]),{overdrives:j,nearMiss:N}=await async function(game,e,t,n,a,s,r={}){const i=e[bu]||[],o=e[bi]||0,l="id:"+t+bf,c=[][a4]((e[am]||{})[aO]||[],(e[am]||{})[a7]||[]),f=(await x(game,aW,cX)||[])[ar](e=>String(e[a1])[ah](l)),d=f&&!c[ac]("roll:"+f[a1][aw](3))&&/ ~D(x?)(\d+):(\d+):(.+)$/[cy](f.note),u=d?{id:f[a1],...d[1]&&{deathblow:!0},missed_by:+d[2],hit_for:+d[3],target:d[4],off:o<3?"Needs 3 Valor: you have "+o+b4:null}:null,m=Object[ay](Pe).map(([i,l])=>({name:i,cost:l,does:r[i],off:l&&o<l?"Needs "+l+" Valor.":!l&&o>=(e.max_valor||10)?"Valor is full.":bD===i&&(e.hp||0)>=(e[bs]||0)?"Health is full.":aZ===i&&n>=(e.max_stamina||0)?"Stamina is full.":a8!==i||a?"Desperate Action"===i&&c[ac]("da:"+t)?"Desperate Action is already used this turn.":aS===i&&c[ac]("ch:"+t)?"Charging is used this turn.":aS!==i||s?i===We&&s?"Spend an action first.":null:"Charging takes your whole turn.":"Nothing to end.",says:aS===i?"Charging: my whole turn gathers Valor.":a8===i?"Indomitable (3 Valor, paid): my Weakens end.":i+" ("+l+" Valor, paid"+(bD===i||aZ===i?", applied).":"): "+r[i]+b4)}))
for(const e of i){if(!Fe[e&&e.key]||m[aN](t=>t[ai]===e[ai]))continue
const t=Ce(e.key,e.rank).map(e=>e.stat[ax]("_attack"," Attack")+" +"+e.amount)[bg](a9)+" this scene"
m[aH]({name:e[ai],cost:3,does:t,skill:e.key,rank:e.rank||1,off:c[ac]("od:"+e.key)?"Once per scene.":o<3?b6:null,says:e[ai]+" (3 Valor, paid, applied): "+t+b4})}return{overdrives:m,nearMiss:u}}(game,p,a,O,$,((e,t)=>[br,aK,ao].every(n=>e[n]&&e[n]>=((t||[])[ar](e=>e[an]===n)?.max||1)))(I,k[aj]))
n?.[aa]&&new Set(n).size===n[aa]||e("Choose each power only once.")
const P=[],F={valor:p[bi]||0}
for(const s of n){const o=De(s)
if(i||!o||1===n[aa]&&!u[aa]&&t.end===("end"===o)||e("Use this power alone with "+("end"===o?"Play and end turn.":"Play choices.")),s===Te)return(i||!N||N.id!==t.near||N.missed_by>5||!h[ag][aN](e=>e[ai]===N[bk]&&!e.out))&&e("No matching near miss on this turn."),N.off&&e(N.off),r?{}:Re(N,!0)
const l=j[ar](e=>e[ai]===s)
l||e(s+" is not on this card."),l.cost&&F[bi]<l.cost&&e(s+" costs "+l.cost+" Valor; you have "+F[bi]+b4)
const c=l.off||!i&&Ee(s,I)
c&&e(c),F[bi]=l.cost?F[bi]-l.cost:Math.min(p.max_valor||10,F[bi]+2),bD===s&&(F.hp=Math.min(p[bs]||0,(p.hp||0)+(p[aB]||Math[a3]((p[bs]||0)/5)))),aZ===s&&(F[a2]=p.max_stamina||O),l[b0]&&M[aH]("od:"+l[b0]),s!==We&&aS!==s||M[aH]((aS===s?"ch:":"da:")+a),P[aH](l)}let C=F[a2]??O,A=F[bi]
const T=[],W=Je(h,y[ay]),D=(await async function(game,e){const t=f(e)?.[aj]||[],n=e=>t[ar](t=>t[an]===e)?.items||[],a=n("Moves used"),s=n("Ultimates used")[a4](a[aa]>=16?(await async function(game,e){const t=Ie(e),n=(await _(game))?.[aW]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}(game,t)).rows:[],a)
return s[bG](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cy](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}(game,h))[ad](e=>c(e.by)===c(w[ai]))
for(const{slot:t,cost:a,a:s}of u)if(cD===s.k&&n[ac](a8)&&e("Indomitable clears this."),I[t]||e(t+" already spent. Choose again."),I[t]--,(C-=a)<0&&e("Not enough Stamina for these choices."),bw===s.k||aE===s.k){for(const t of[s.o,s.d,...s.x||[],...s.l||[],...s.through||[]]){if(!t)continue
const n=h[ag][ar](e=>e[ai]===t&&!e.out&&W(e))
n||e(t+bx),T[aH]([n===w?q:n[al],oe(n),(n[a0]||n.of)?.[ab]])}if(s.s){const t=p[bu]?.[ar](e=>e[ai]===s.s)
t||e(s.s+bx),"conquerors-pressure"===t.key&&(A-=3)<0&&e("Not enough Valor."),"inspire"===t.key&&((await R(game).get(s.o))?.[bi]??1/0)>=A&&e("Inspire needs an ally with less Valor.")}else if(s.t){const t=co===s.t?Be(p):p.technique_view?.[ar](e=>e[ai]===s.t&&!1!==e.usable)
t&&a===(t[a2]||0)||e(s.t+" has changed. Choose again.")
const n=cn!==t.key&&await game.files("Technique").get(s.t)
if(aE===t.core&&!s.x?.[aa]&&!s.l?.[aa]){const n=s.o||w[ai],a=g[aj][ar](e=>aA===e[an])?.[ay][ar](e=>c(e.ref?.[ai])===c(n))
a&&!m(fe(a)?.[a1]||"")[aN](e=>bF===e[b7]&&(e[cr]===c(t[ai])||e[cr][ah](c(t[ai])+bf)))||e(s.t+" is already active or the target has left.")}const r=[...n?.limits||[],...n?.variant_limits||[]],i=$e(r,{valor:A,hp:F.hp??p.hp,max_hp:p[bs],health_increment:p[aB],critical_health_threshold:p[aQ],active_form:p.active_form,scene_state:v},{name:t[ai],round:y[a3],fid:b,mine:D,moved:Oe(h,w),flying:/flying/i[bz](fe(k)?.[a1]||"")})
i&&e(i)
for(const e of r)[bO,"valor-consumption-limit"][ac](e.key)&&(A-=e.rank||0)}}if(r)return{targets:T}
i||JSON[au](T)===JSON[au](t[bJ])||e("The targets changed. Choose again.")
const E=n[0],B=Ae[E],L=n[ac](a8),V=E===We,z=l&&(B?{k:"pips",set:B}:L&&{k:"weak"})
let U=1
if(L&&!l&&(U+=(await Se(game,{clear:w[ai]})).saves),(B||V)&&!l){const{name:e,...t}=g
k[aj]=k[aj].map(e=>aD===e[bB]&&(V?e[an] in I:e[an] in B)?{...e,value:V?e.max||1:B[e[an]]}:e),V&&(t[aj]=t[aj].map(e=>av===e[an]?{...e,text:String(e[a1]||"")[aT](b3)[0]+b3+w[ai]+b3+(w[al]||"")}:e),M[aH]("dad:"+a)),await game.currentState.update({trackers:{[o]:t}})}if(M[aa]!==(v[a7]||[])[aa]||z){const e={...p[am],overdrives_used:M}
z&&(e[aO]=S[a4](bW+JSON[au]({...z,turn:a}))),F[am]=e}for(const e of P)if(e[b0]){const t="od:"+e[b0]
F[aq]=(F[aq]||p[aq]||[])[ad](e=>e.key!==t)[a4]([{key:t,kind:"other",source:"Overdrive: "+e[ai],expires:"Rest and Recover",stat_adjustments:Ce(e[b0],e.rank)}])}await p[bH](F)
const G=E===We?"Desperate Action: "+w[ai]+" takes a second turn now with Attack, Move and Support back. They skip their next turn.":null
return{saves:U,xm:!!B?.[aK],valor:F[bi],gm:z?"Run Do First. Run Fight with {}. The move and targets are saved.":G,...!i&&{beat:w[ai]+" uses "+n[bg](a9)+b4},said:G||w[ai]+" uses "+n[bg](a9)+". Valor "+F[bi]+b4}}(game,a)
return a[c2]||a.direct||(r.said=[r.said,...await Ue(game,n)][ad](Boolean)[bg](bA)),r}):n.flee?B(n,a,async({flee:e},{game})=>{const t=JSON[bb](e),n=await s(game),a=n[ag][ar](e=>e[ai]===t.who)
if(!a||a.out||a[ap])return{}
if(!t.again)return{ran:1,said:t.who+" looks for a way out."}
const i=n[ag][aN](e=>!e.out&&(e[ap]||aV===e[cf])&&(function(e,t){if(!e||!t||e===t||!e[bm])return null
let n=e[bm][t[ai]]
if(bc!=typeof n){const a=Object[cQ](e[bm])[ar](e=>c(e)===c(t[ai]))
n=a?e[bm][a]:null}return bc==typeof n?r(n,e,t):null}(a,e)??0)<=1.5)
return!i&&t.f<2?{}:(await game.currentState.update({people:{[a[ai]]:{out:i?"surrendered":"fled"}}}),{said:t.who+(i?" throws down their weapon and gives up.":" gets away from the fight.")})}):n.talk?B(n,a,async({talk:t},{game})=>{const n=JSON[bb](t),a=(await s(game))[ag][ad](e=>!e[ap]&&aR===e[cf]&&!e.out),r=a[ar](e=>e[ai]===n.to)
r||e(n.to+" no longer fights. Nothing was rolled.")
const i=await Promise.all(a.map(e=>{const t=e[a0]||e.of
return t?game.files("monster"===t[ak]?b5:"Character").get(t):null})),o=i[a.indexOf(r)],l=e=>e?.level||0,f=await J(game),u=c([o?.personality,o?.behavior][bg](bA)),m=({good:2,bad:-2}[n.offer]||0)+(o&&(e=>!!e&&!xe(e)&&(e.hp||0)<=(e[aQ]||0))(r[a0]?o:((e,t)=>e?Object.create(e,{hp:{value:t??(e[bs]||0)},valor:{value:0}}):e)(o,d(r)))?2:0)-(/fearless|fanatic|zealot|sworn (?:enemy|foe)|never (?:surrender|yield|retreat|back)|unyielding|vengeful|vengeance/[bz](u)?2:0),p=await scripts.challengeShift({actor:f[aP],check:"negotiation",opponent:r[ai],...m&&{modifier:m}})
if(!p.success)return{said:p[cP]+bA+r[ai]+" is not won over and fights on."}
const h=a[ad](e=>e===r||n.g[ac](e[ai]))
return h[aa]===a[aa]||l(o)>=Math.max(...i.map(l))?{all:!0,said:p[cP]+bA+r[ai]+" agrees, and the others follow."}:(await game.currentState.update({people:Object[bI](h.map(e=>[e[ai],{side:a_}]))}),{said:p[cP]+bA+h.map(e=>e[ai])[bg](a9)+(h[aa]>1?" stop":" stops")+" fighting."})}):n.swap?B(n,a,async({swap:n},{game})=>async function(game,n){const a=await s(game),r=await I(game,a),o=[n.who,n.o].map(e=>a[ag][ar](t=>c(t[ai])===c(e))),[l,f]=o,[d,u]=o.map(e=>e&&!e.out&&t(e))
r&&d&&u||e(bU+n.o+" is not on the grid.")
const[m,p]=await Promise.all(o.map(e=>{const t=e[a0]||e.of
return t?game.files(i[t[ak]]||b5).get(t):null})),g=_e(m,cS),k=Math[a3](w(d,u)*je(a)),v=l[a0]&&!g[aN](e=>"free"===e[cU]),S=e=>Math.max(0,...["intuition","aura"].map(t=>e?.[cE]?.[t]||0));(!g[aN](e=>"swap"===e[cU])||k>(e=>e[ad](e=>"swift"===e[cU]).reduce((e,t)=>e+t.n,0))(g)||v&&k>(m[a2]||0))&&e(bU+n.o+" is "+k+" spaces away, more than "+n.who+"'s Swift Step pays for.")
let _=oe(l)===oe(f),x=""
if(!_){const e=await game.roll("1d10+"+S(m),{reason:n.who+": Transposition",kind:c2}),t=await game.roll("1d10+"+S(p),{reason:n.o+" resists",kind:c2})
_=e.total>=t.total,x=" (Intuition or Aura: "+e.total+" against "+t.total+")"}if(_){const t=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].map(e=>[d[0]+e[0],d[1]+e[1]])[ar](e=>!y(r,a,l,e)),s=t?await b(game,l[ai],t)||await b(game,f[ai],d)||await b(game,l[ai],u):"no open square beside "+n.who
s&&(t&&await b(game,l[ai],d),e(bU+s+". Nothing was spent."))}return v&&k&&await m[bH]({stamina:m[a2]-k}),{said:"Transposition: "+n.who+(_?cF+n.o+" trade places"+x+cC+n.who+cl+h(u)+a9+n.o+cl+h(d):" fails to trade places with "+n.o+x+": nobody moves")+". "+(v&&k?k+" Stamina spent, already written. ":"")+"The "+(n.p||aK)+" action is spent."}}(game,JSON[bb](n))):n.timed?B(n,a,async({timed:e},{game,spent:t})=>{if("play"!==e)return Se(game,JSON[bb](e))
const n=await W(game,t),a=await Se(game,{sync:!0,play:!0})
return n[aH](...await Ue(game,t)),{said:n,beats:a.beats,saves:a.saves+!!n[aa],held:a.held||0}}):n.roster?B(n,a,async({roster:e},{game})=>{const{old:t,given:n}=JSON[bb](e),a=await async function(game,e,t,n){const a=(e[ag]||[])[ad](e=>aR===e[cf]&&!e.out&&!e[bd]&&!e[ap]),r=a[ad](e=>!e[a0]),i=e=>U(e[ai])&&(e.of||e[aD]>1),o=(t?.[aG]||[])[ad](i),l=(n[aG]||[])[ad](i),f=new Map,d=e=>c(z(e[ai]))
if(n[aG]?.[aa]>12)return e
for(const e of[...l,...o,...r[ad](i)])f.has(d(e))||f.set(d(e),e)
for(const[i,u]of f){const m=e=>d(e)===i,p=o[ar](m),h=n[aL]||(n[aG]?.[aa]?void 0:t?.[aL]),g=h&&c(h.faction)===i,w=await G(game,u[ai],"string"==typeof u.of&&u.of,h?.level)
if(!w)continue
const y=e=>w.files[ar](t=>t[af]===e.of?.[ab])
let b=r[ad](m)
const k=n[aG]||[]
if(!b[aa]&&1===f.size&&(!h||g)&&a[aN](e=>e[a0]&&w[bl].roster?.[aN](t=>t[cN]?.[ab]===e[a0][ab]))){const e=r[ad](e=>(b1===e.of?.[ai]||y(e))&&/^Pirate Deckhand \d+$/i[bz](e[ai]))
if(p&&!w.files[aN](e=>e[aP]===p.of))b=e
else if(!h&&1===l[aa]&&u.of&&u[aD]>1&&e[aa]===u[aD]&&!k[aN](t=>t!==u&&(t[aD]>1||d(t)===d(e[0])))){const t=await game.files("Monster").get(u.of)
t&&e.every(e=>e.of[ab]===t[af])&&(b=e)}}const v=e=>m(e)||b[aN](t=>c(e[ai])===c(t[ai])||c(e[ai])===d(t))||p&&e[ai]===p.of,S=k[ar](v),_=b.map(y)[ar](Boolean)||w.troop,x=b[ad](e=>!y(e))
if(x[aa]&&(await H(game,x.map(e=>({p:e,of:_}))),e=await s(game)),!(S||p||g&&b[aa]))continue
if(!b[aa]&&!S&&(k[aa]||n[aL]||r[aN](e=>b1===e.of?.[ai])))continue
const M=k[aa]?k:n[aL]||!t?[]:t[aG]||[],I=Math.max(b[aa],S?.[aD]||g&&h[aD]||(b[aa]&&p?b[aa]:u[aD])||1)
n[aG]=[...M[ad](e=>!v(e)),{name:b[0]?.[ai]||u[ai],of:_[aP],count:I}],n[aL]=g&&b[aa]?void 0:h}return e}(game,await s(game),t,n)
return t||n[aL]||n[aG]?.[aa]||await async function(game,e){const t=e.place?.[a0]
if("ship"!==t?.[ak]||!t[ab])return
const n=await game.files("Ship").get(t),a=n?.captain?.[ab],s=n?.faction?.[ab]
if(n?.[af]!==t[ab]||!a||!s)return
const r=e[ag][ar](e=>e[a0]?.[ab]===a)
if(!r||aR!==r[cf]||r[ap]||r.out||r[bd])return
const i=Y(e),o=12-function(e,t=Y(e)){const n=[],a=new Map
for(const s of e[ag]||[]){const e=K(s,t)
if(!(s.out||s[bd]&&ch!==s[bd].how||aV!==e&&aR!==e))if(s.of&&!s[a0]){const t=e+b3+(s.of[ab]||s.of[ai])+b3+s[ai][aU]()[ax](s[aM]?.leader?"":/ \d+$/,""),r=a.get(t)
if(r){r[aD]++
continue}const i={name:s[ai],of:s.of[ai],count:1,side:e}
a.set(t,i),n[aH](i)}else n[aH]({name:s[ai],side:e})}for(const e of n)e[aD]>1||delete e[aD]
return n}(e,i)[aa]
if(o<=0||Z(i,r))return
const l=await game.files("Faction").get(n.faction)
if(l?.[af]!==s||"active"!==l.status||l.flagship?.[ab]!==t[ab]&&!l.ships?.[aN](e=>e[ab]===t[ab]))return
const f=l.roster||[],d=e=>!e||[cM,c$][ac](e),u=f[ar](e=>e[cN]?.[ab]===a)
if(!d(u?.status)||!u&&l.boss?.[ab]!==a)return
const m=new Set(e[ag][bG](e=>[e[a0]?.[ab],e.of?.[ab],c(e[ai]),c(e[a0]?.[ai])]))
for(const t of e[aJ]||[])if([cA,cx,cb][ac](t[ai]))for(const e of t[aj])for(const t of e[ay]||[])t.ref?.[ab]&&m.add(t.ref[ab]),t.ref?.[ai]&&m.add(c(t.ref[ai]))
if(m.has(s)||m.has(c(l[aP])))return
const p=new Map
for(const{member:e,status:t}of f)aY===e?.[ak]&&e[ab]&&!m.has(e[ab])&&(d(t)?p.set(e[ab],e):m.add(e[ab]))
const h=e=>e?.[bo]?.[ab]||e?.[bo]
if(!p.size||h(await J(game))===s)return
const g=[n.captain,...Array.from(p[cK]())[aw](0,12)],[w,...y]=await R(game)[cJ](g),b=await M(game,bS)||{},k=e=>h(e)===s&&!e.noncombatant&&e.hp>0&&bX!==e.vital_status&&d(e[a6])&&!b[bX]?.[e[aP]]
if(w?.[af]!==a||!k(w)||i[ac](c(w[aP])))return
const v=[]
for(const t of y){if(!k(t)||!X(t,n))continue
const a=t[af],s=c(t[aP]),i=b.at?.[a]?.[0]
if(!(!p.has(a)||m.has(a)||m.has(s)||b[bT]?.[a]||i&&![n[aP],bL+w[aP]][ac](i)||Object[cK](b.conflicts||{})[aN](e=>e[ag]?.[ac](a)))&&(m.add(s),v[aH]({file:t,side:aR,...e.map?.[cG]&&r[al]&&{at:{beside:r[ai]}}}),v[aa]>=o))break}v[aa]&&await game.currentState.update({arrive:v})}(game,a),{start:t?await re(game,a,t,n):n}}):B(n,a,async({walk:t},{game,spent:n})=>t?async function(game,t,n,a){if(t[cD])return async function(game,{clear:t,issued:n,walked:a,who:r,id:i,square:l}){const c=await J(game),d=c?.[am]?.[aO]||[],u=await s(game),m=u[ag][ar](e=>e[ap]&&e[ai]===r&&!e.out),p=await game.currentState.turnOrder(),h=f(u),g=await M(game,"Player card"),w=d[ad](e=>e[ah](cq))
c&&m?.[al]&&m[a0]?.[ab]===c[af]&&a?.[aa]&&p?.tracker===o&&p[ct]===r&&i===Ie(h?.[aj])+bf+p[a3]+bf+r&&n&&!(g?g[1]!==n||g[2]:1!==n)&&!d[aN](e=>e[ah](bW))&&1===w[aa]&&w[0]===t&&t[ah](cq+l+bf)||e(aC)
const y=JSON[bb](t[aT](bf)[aw](3)[bg](bf))
y.id===i&&y[al]===m[al]&&y[c3]||e("Your position changed. Use the latest card."),await c[bH]({scene_state:{...c[am],card_marks:d[ad](e=>e!==t)}})
const b=a[aw](0,-1)
return{patch:{revision:y[c3],plan:null,...b[aa]&&{walked:b,moved:b.at(-1).moved}}}}(game,t)
const{pl:r,pip:i,free:l,max:c,fr:d,sw:u,sm:m,sp:p,square:g,who:w,id:y,plan:k,verify:v}=t,S=k?(t[c3]||0)+1:void 0
r?.stay&&e("You already have cover (behind "+r.stay+cR)
const _=r?.to&&h(r.to),x=null==l?0:Math.max(0,(r?.n||0)-l),I=d?0:x,O=p&&aK===i&&r?.n<c?r.n:0,q=O?"":i,$=await J(game),j=await s(game),N=j[ag][ar](e=>e[ap]&&e[ai]===w),P=$?.[am]?.[aO]||[];(!N||N.out||!$||k&&(N[al]!==g||P[aN](e=>e[ah](cq))))&&e(aC),C(f(j),w,q)||e("Action already spent. Use the latest card.")
let W,D=_?x>(u||0)?"Swift Step pays for "+(u||0)+" more spaces at most":I>($[a2]||0)?bR:A(j,N,_):r?.why||"you stand there already",E=r?.via
if(!D&&(v||!E)){const e=await L(game,j,N,r.to,v,a),t=e&&(r.exact?e[cg]>r.exact+1e-6:E&&String(E)!==String(e.via))
!e||v&&(t||Math[a3](e[cg])!==r.n)?D=bV:(E=e.via,W=e[cg])}D||=T(j,N,E,await game.currentState.turnOrder())
const B=n?null:[_,q,I]
let R
if(n&&(D||=await b(game,w,r.to,F(f(j),w,q,r.n))),D&&e("Blocked: "+D+". Pick a shorter move or another way."),B||I||O||m&&aK===i){let e=P
if(B){const t=br===q||ao===q?r.n:void 0
R=cq+_+bf+q+(k||I||O||t||v?bf+JSON[au]({cost:I,split:O,id:y,square:g,distance:t,via:E,revision:S,routeCost:v?W:void 0}):""),e=P[a4](R)}else aK===i&&(e=P[ad](e=>!e[ah](cH)),O&&e[aH](cH+y+bf+O))
await $[bH]({...!B&&I?{stamina:$[a2]-I}:{},scene_state:{...$[am],card_marks:e}})}const V=B?"saved until you play or send a message":"moved by the card"
return{sq:_,how:V,preview:B,gm:w+" goes to "+_+a9+r.n+" spaces"+(r.behind?", behind "+r.behind:"")+" ("+V+cR+(x?" Swift Step: "+(I?I+(B?" Stamina due on arrival.":" Stamina spent, already written."):x+" spaces, free."):"")+(O?" Split Move: the rest of the Move is kept for later this turn.":""),pending:R}}(game,JSON[bb](t),!0===a.game.currentState.canUpdate,n):{said:await W(game,n)})})

