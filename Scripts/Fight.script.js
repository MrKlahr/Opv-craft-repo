// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-7a9b6ca260de","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="attack",ad="attacker",af="name",ag="flunky",ah="tell_them",ai="isPlayer",aj="includes",ak="soldier",al="settlement",am="enemy",an="people",ao="referenceId",ap="Start a Fight",aq="Last player end",ar="boost",au="fighters",av="ally",aw="end_turn",ax="slice",ay="technique",az="operationAvailability",aA="defender",aB="neutral",aC="join",aD="count",aE="push",aF="number",aG="valor_offer",aH="square",aI="offer",aJ="side",aK="startsWith",aL="encounter",aM="turn",aN="field",aO="fileTypeSlug",aP="valor",aQ="reaction",aR="refused",aS="Support",aT="entries",aU="scene_state",aV="fields",aW="run_again",aX="trackers",aY="Fight ID",aZ="out_of_reach",a$="hidden",a_="monster",a0="targets",a1="fight",a2="blow",a3="break_off",a4="moved_too_far",a5=" (put their token back on ",a6="Run Do First.",a7="round",a8="next_call",a9="master",ba=", ",bb="Fighters",bc="concat",bd="signal",bf="rush_through",bg="card_marks",bh="replace",bi="file",bj="Move",bk="current",bl="find",bm="some",bn="label",bo="text",bp="split",bq="$name",br="normal",bs="string",bu="start",bv="conditions",bw="Flunkies standing",bx=":",bA="marks",bB="Cleared Flunkies",bC="npc_type",bD="Promoted",bE="dead",bF="standard",bG="stringify",bH="row",bI="every",bJ="now",bK="Effects",bL="defense",bM="toLowerCase",bN="message",bO="npcType",bP=".",bQ="Rounds closed",bR="handoff",bS="determination",bT="weather",bU="out of reach.",bV="details",bW=" ",bX="MOVE_BLOCKED",bY="update",bZ="Attack",b$="watching",b_="sensed",b0="ground",b1="swap",b2="defend",b3="done",b4="close",b5="test",b6="value",b7="|",b8="spent",b9="down",ca="order",cb="Moves used",cc="wait",cd="leaps",cf="Fight spot",cg="settlementSerial",ch="—",ci="character",cj="pending",ck="moved",cl="townsfolk",cm="Takedowns",cn="through",co=" Defends.",cp="transform",cq="dexterity",cr="away",cs="pips",cu="none",cv="starting_valor",cw="receipts",cx="teamwork",cy="forEach",cz="settled:",cA="rush_to",cB="todo",cC=" · ",cD="blocked",cE="stamina",cF="records",cG="$fileTypeSlug",cH="standing",cI="pick",cJ="bonds",cK="children"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aH]||"")
return t?[t[1][bp]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[b5](e)?6.56:/^km/i[b5](e)?.002:2
async function n(game){const e=JSON.parse(JSON[bG](await game.currentState.get())),n=e.map&&e.map.grid&&e.map.grid[aH]
return t=n&&n[b6]?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const i=e(n),o=e(r),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0,l=s>=2?a/s:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const i=e=>a9===e?2:1,o="Valor combat",s=e=>String(e??"")[bM](),l=e=>(e&&e[aX]||[])[bl](e=>e[af]===o),c=e=>{const t=e&&e[bV]||{},a=t.hp??t.HP,n=/^\s*(-?\d+)/.exec(a??"")
return aF==typeof a?a:n?+n[1]:null},u=e=>e?e[ai]?av:e[aJ]||aB:aB,d=e=>Boolean(e)&&!e.out,f=Math.max,h=Math.min
function p(e){return e&&ch!==String(e).trim()?String(e)[bp](" | ").map(e=>e.trim())[ab](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[ax](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[b5](a),body:s(a[bh](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function m(e){const t=e.map(e=>e.of&&e.of[af]||e[bi]&&e[bi][af]||e[af])[ax](0,25)
return{label:("Defeated "+[...new Set(t)][aC](ba))[ax](0,80),enemies:t}}function w(e,t){const a=e=>t[bm](t=>s(e[af])===s(t[af])||s(e[af])[aK](s(t[af])+bW)),n=e=>!e[bi]&&e.of&&(e.of[ao]||e.of[af]),r=e[an][ab](a).map(n)[ab](Boolean)
return e=>a(e)||r[aj](n(e))}function g(t){for(const a of t[an])for(const n of t[an]){const t=a!==n&&a.distances?a.distances[n[af]]:null,i=e(a),o=e(n),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0
if(aF==typeof t&&s>=2)return r(t,a,n)/s}return null}async function y(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}const k=new WeakMap,b=(t,a,n)=>(t.terrain[bl](t=>n(t)&&(t=>{let a=k.get(t)
if(!a){k.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[bp](bx).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a})(t).has(a[0]+","+a[1]))||{})[af],_=(e,t)=>b(e,t,e=>/costs double/i[b5](e.note)),v=e=>{const t=e.map&&e.map.grid&&e.map.grid[aH]
return t&&t[b6]?t[b6]/a(t.unit):g(e)},x=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},S=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],T=e=>({col:e[0]-1,row:e[1]-1}),j=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),M=(t,a,n,r)=>{const i=a[an][bl](t=>t!==n&&t[aH]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":((e,t)=>b(e,t,e=>"impassable"===e.kind||cD===e.movement))(t,r)||(i?i[af]+" stands on "+S(r):"")}
function F(t,a,n,r,i,o,s){const l=e(n),c=e(i),u=v(a),d=l&&c&&j(l,c),f=Math.floor(s/u),h=[]
if(!t||!d||!u||cr!==r&&d*u<=s)return null
if(cr===r)h[aE]([0,1].map(e=>l[e]+Math[a7]((l[e]-c[e])/d*Math.max(1,Math.floor(o/u)))))
else for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++)Math.hypot(e,t)*u<=s&&h[aE]([c[0]+e,c[1]+t])
return async function(t,a,n,r,i){const o=e(n),s=v(a),l=i/s+1e-6,c=e=>!M(t,a,n,e)
let u=r[aa]?M(t,a,n,r[0]):"",d=null
for(const e of r[ab](c)[ax](0,4)){const a=await t.walk(T(o),T(e)),n=a.path.map(e=>[e.col+1,e[bH]+1])
if(!a.reachable){u=S(e)+" is cut off by walls or solid ground"
continue}let r=0,f=o,h=0,p=o
for(const e of n[ax](1)){if(r>l)break
const a=p,n=e.map((e,t)=>e-a[t]),o=Math.max(...n.map(Math.abs))
for(let e=1;e<=o;e++){const d=a.map((t,a)=>Math[a7](t+n[a]*e/o)),m=_(t,d),w=x(t,p,d)*(m?2:1)
if(!r&&w>l&&(u="the next square costs "+Math[a7](w*s)+" spaces"+(m?" ("+m+" cost double)":"")+", more than "+i),r+=w,r>l)break
p=d,c(d)&&(f=d,h=r)}}if(r<=l)return{to:e,n:Math[a7](r*s)}
d=d||String(f)!==String(o)&&{to:f,n:Math[a7](h*s),short:1}}return d||{why:u||"no open square in reach"}}(t,a,n,h.sort((e,t)=>j(e,l)-j(t,l)),o)}async function P(game,e,t,a){const r={...a},i=r[aX]&&r[aX][o]||l(await n(game)),c=i&&i[aV][bl](e=>bb===e[bn]),u=c&&c[aT][bl](t=>t.ref&&s(t.ref[af])===s(e)),d=u&&u[aV][bl](e=>bK===e[bn])
if(d&&/▲ ?cover/i[b5](d[bo]||"")){const{name:e,...t}=i
r[aX]={...r[aX],[o]:{...t,fields:i[aV].map(e=>e!==c?e:{...e,entries:e[aT].map(e=>e!==u?e:{...e,fields:e[aV].map(e=>e!==d?e:{...e,text:p(e[bo])[ab](e=>!/^▲ ?cover/i[b5](e.raw)).map(e=>e.raw)[aC](" | ")||ch})})})}}}try{return await game.currentState.update({...r,people:{[e]:{to:T(t)}}}),null}catch(e){if(e&&bX===e.code)return String(e[bN]||cD)
throw e}}const q=(e,t)=>(e&&e.skill_files||[])[bc](e&&e.flaw_files||[]).flatMap(e=>(e&&e.tr||[])[ab](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),N=e=>!!e&&aF==typeof e.hp&&e.hp<=(e=>e&&(e[aP]||0)>=2&&q(e,"falls")[bm](e=>"stand"===e.does)?-(e.health_increment||Math.ceil((e.max_hp||0)/5)):0)(e),C=(e,t)=>e[ab](e=>e.does===t).reduce((e,t)=>e+t.n,0),R=(e,t)=>Boolean(t)&&((e&&e[aU]||{})[bg]||[])[aj]("roll:"+t)
function I(e){throw new Error(e)}function A(){I("This roll can't be changed any more.")}const B="Script Memory",E=async(game,e)=>await game.files(B).get(B)||(e?await game.files(B).create({name:B,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),O=async(game,e,t)=>{const a=await E(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bG](n))}
async function D(game,e,t,a){const n=await E(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[bY]({[e]:r})}const $=(game,e)=>O(game,bA,e),L=(game,e,t)=>D(game,bA,e,t),W=(game,e)=>O(game,"jobs",e),V=(game,e,t)=>D(game,"jobs",e,t),G=e=>e.place?.[bi]?.[ao]||e.place?.[af]||JSON[bG](e.travel||null),U=e=>e?.[aV][bl](e=>aY===e[bn])?.[bo]||"legacy"
async function J(game,e,t){const a=await $(game,bB)
return a?.place===G(e)&&a[a1]===U(t)?a.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const H=e=>s(e[af])[bh](/ \d+$/,""),z=(e,t)=>s(e[af])===s(t[af])||e[aD]>1&&H(e)===H(t)
function K(e,t){return t.map(t=>JSON[bG]([G(e),e.time,e.purpose,e[an][ab](e=>z(t,e)).map(e=>[e[af],(e[bi]||e.of)?.[ao],e[aJ],!!e[ai],"unseen"===e[a$]?.how]).sort()]))}const Q=e=>scripts.fightRoster({...e,by:Ce}),X=e=>scripts.fightBoost({...e,by:Ce}),Y=(e,t)=>e[an][bl](e=>s(e[af])===s(t)),Z=(e,t)=>e[an][bl](e=>e[af]===t)
function ee(e,{d:t,x:a=[],l:n=[],through:r=[]}){const i=[t,...a,...n,...r][ab](Boolean).map(t=>e[an][bl](e=>e[af]===t))
return i[bI](Boolean)&&i.map(e=>[e[bi]?.[ao],e.of?.[ao],e[aJ],e[aH]][aC](b7))[aC](";")}const te=(()=>{const e=[ag,ak,"swarm","summon"],t={hp:{character:{value:"hp",max:"max_hp"}},valor:{character:{value:aP,max:"max_valor"}},stamina:{character:{value:cE,max:"max_stamina"}}}
function a(e,t,a){const n=(e,t=1)=>({kind:aD,label:e,value:t,min:0,max:t,tone:"good",display:cs}),r=[n(bZ,i(e)),n(bj)]
return ag!==e&&r[aE](n(aS,t||1)),r[aE]({kind:bo,label:bK,text:a?"▼ Surprised · 1 rds":ch}),r}const r=[[1,"Hired Thug",ag],[2,"Bandit",ag],[2,"Pirate Deckhand",ag],[2,"Town Guard",ag],[4,"Dockside Brute",ak],[4,"Smuggler",ag],[4,"Street Brawler",ak],[5,"Bounty Hunter",ak],[5,"Castle Guard",ag],[5,"Pirate Raider",ag],[6,"Guard Captain",ak],[6,"Gunslinger",ak],[6,"Hired Blade",ag],[6,"Pirate Gunner",ag],[6,"Wandering Swordsman",ak],[7,"Martial Artist",ak],[7,"Ninja",ak],[8,"Slave Catcher",ag],[9,"Fish-Man Brawler",ak],[9,"Mercenary Sniper",ak],[9,"Pirate Officer",ak],[10,"Seasoned Pirate",ag],[10,"Wandering Samurai",ak],[11,"Assassin",ak],[12,"New World Pirate",ag],[13,"Veteran Bounty Hunter",ak],[13,"Veteran Enforcer",ag],[14,"Elite Ninja",ak],[14,"Royal Knight",ak],[18,"Ronin Master",ak]]
function c(e,t){const a=ag===t||"swarm"===t,n=r[ab](e=>ag===e[2]===a),i=n[ab](t=>t[0]<=e+(a?0:1))
return(i[aa]?i:n).sort((t,a)=>Math.abs(t[0]-e)-Math.abs(a[0]-e)||a[0]-t[0])[ax](0,2)}const u=e=>((e[aX]||[])[bl](e=>"Party"===e[af])?.[aV]||[])[ab](e=>cF===e.kind&&"Player faction"!==e[bn]).flatMap(e=>e[aT]||[]).map(e=>String(e.ref?.[af]||"")[bM]())[ab](Boolean),d=(e,t,a=t[bi]?.[af])=>[t[af],a][bm](t=>t&&e[aj](String(t)[bM]())),f=(e,t)=>{const a=s(t),n=e[an]||[]
return n[bl](e=>s(e[af])===a)||n[bl](e=>s(e[af])[aK](a+bW)&&/^\d+$/[b5](e[af][ax](a[aa]+1)))||n[bl](e=>s(e[af])[aK](a+bW))}
async function h(game,e,t,a){if(!t||t[ai]||av===t[aJ]||am===t[aJ])return!1
const n=d(u(e),t,a)?av:am
return await game.currentState.update({people:{[t[af]]:{side:n}}}),t[aJ]=n,am===n}async function p(game,e,t){const a=f(e,t)
if(!a||!a[bi]||"npc"!==a[bi][aO])return null
let n
try{const e=await game.files("NPC").get(a[bi])
n=e?.[a_]&&await game.files("Monster").get(e[a_])}catch(e){}return(n||await game.files("Monster").get(a[af]))?.[bq]||"Townsfolk"}const m=e=>Boolean(e.map?.grid&&!e.map.isParentMap),w=async(game,e)=>e[aH]&&m(await n(game))?{at:/^[A-Z]+\d+/.exec(e[aH])[0]}:null
async function g(game,e,t,a,n,r,i){if(!m(e))return!1
const o=u(e),s=i||(d(o,{name:t},a[bq])?av:am),l=(e[an]||[])[bl](e=>!e.out&&e[aH]&&(e[ai]?av:e[aJ])===s)
return await game.currentState.update({arrive:[{...n||r>1&&ag===a[bC]&&a_===a[cG]?{name:t,of:a}:{file:a},side:s,...l?{at:{beside:l[af]}}:{}}]}),!0}const y=(e,t)=>ag!==e[bC]||!t?.[bV]?.leader&&"npc"!==t?.[bi]?.[aO]?e[bC]||br:ak
async function k(game,e,t,a,n){const r=await w(game,e),i=e[bi][ao],o=(await $(game,"Wounds")||{})[i],s=o&&o.at==G(n)?o.hp:null,l=ag===t[bC]?function(e,t){const a=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e.level+(e.stat_mods?.max_health||0))/2)
return{leader:a,hp:t??a}}(t,s):null!=s?{hp:s}:null
await game.currentState.update({leave:[e[af]]}),await game.currentState.update({arrive:[{name:e[af],of:t,side:e[aJ]||am,...e.area&&!r?{area:e.area}:{},...r,...e[a$]?{hidden:e[a$]}:{},...l&&{details:l}}]}),await L(game,bD,{...await $(game,bD)||{},[e[af]]:{id:i}}),a[aE](e[af]+" fights as one "+t[bq]+(e[aH]&&!r?a5+e[aH]+")":"")+". Do First brings them back by their NPC file after the fight.")}return{troopFor:c,canJoin(e,t){const a=Y(e,t)||{name:t}
return av===a[aJ]||am===a[aJ]||d(u(e),a)},async run({fighters:r,encounter:i,close_start:b,orders:_,ambushed:v,requested:x},{game,T0:S,used:T}){const j=game.currentTurn,M=()=>n(game),F=e=>he(game,e)
let P=await M()
const N=await W(game,ap),R=e=>s(e[af]),A=({name:e,of:t,count:a})=>({name:e,...t&&{of:t},...a&&{count:a}}),B=N?N.f[ab](e=>P[an][bm](t=>z(e,t))):[],E=N&&B[aa]<N.f[aa],O=N&&(!r||x&&x===N.requested||r[aa]===B[aa]&&r[bI](e=>B[bm](t=>R(t)===R(e)))),D=O?N.r:null
O&&(i=null,r=B,_||=N.o,v||=N.a)
const L=O&&N[b$],G=L||function(e,t=[]){const a=u(e),n=e=>t[bm](t=>t.turned&&t[af]===e[af])
return e[an][bm](e=>!(am!==e[aJ]||e.out||e[a$]&&b_!==e[a$].how||n(e)))?e[an][ab](e=>!e[ai]&&av!==e[aJ]&&(am!==e[aJ]||n(e))&&!d(a,e)).map(e=>s(e[af])):[]}(P,N?.r)
if(!L&&G[aa]){r=r?.[ab](e=>!G[aj](s(f(P,e[af])?.[af])))
const e={}
for(const t of P[an])am===t[aJ]&&G[aj](s(t[af]))&&(e[t[af]]={side:aB},t[aJ]=aB)
pe(e)[aa]&&await F({people:e})}if(v&&!["party","foes"][aj](s(v))&&I("ambushed is party or foes: the side caught by surprise"+ie),i||r?.[aa]||I("Set sides with update(), then run Fight with no input."),r?.[aa]>12&&I("The Fighters table holds at most 12 rows. Group Flunkies as {name: <token>, of: <Monster>, count: <number>}."),(!D||E)&&!i){const e=u(P)
r[bm](t=>{const a=f(P,t[af])
return a?!(a.out||a[ai]||av===a[aJ]||am!==a[aJ]&&d(e,a)):t.of&&m(P)&&!e[aj](s(t[af]))})||I('Nothing was started: no one in fighters is a foe. Set side: "enemy" with update(), then run Fight.')}let U=[],H=[0,0,0],X=!1
if(!D){const e=i&&(i.level||(await ge(game))?.level||1),t=await Q({...i&&{encounter:{...i,level:e,close:!!b,...i.faction?{}:{generic:c(e,ag)[0][1]}}},...b&&{close_start:b},...r&&{fighters:r.map(A)}})
H=t[b8],r=t[au]||r,U=t.notes,X=t.spread,P=await M()}const Y=[]
for(const e of r){const t=s(e[af])
Y[aj](t)&&I(e[af]+" is named twice. Each fighter and each Flunky group gets one entry."),Y[aE](t)}const Z=e=>(e>=0?"+":"")+e,ee=()=>de.map(e=>bW+e)[aC](""),te=()=>Date[bJ]()-S>1500,ae=(e,t)=>(e[bl](e=>R(e)===R(t))||{count:0})[aD]??1,ne=N&&(O||N.n===j)?N.r[ab](e=>ae(r,e)===ae(N.f,e)):[],re=ne.map(e=>({...e,npcType:e[bO]||br,count:e[aD]||1,valor:e[aP]??"?"})),se=re.map(R),le=r[ab](e=>!se[aj](R(e))),ce=le.findIndex(e=>e[aD]>1),ue=le[ax](0,te()?1:ce+1||12),de=[...U,...X?["The foes spread from the clump. The party holds its position."]:[]]
let fe=0
for(const e of ue)e.of||(e.of=await p(game,P,e[af])||void 0)
const me=ue.map(e=>e.of||f(P,e[af])?.[bi]?.[af]||e[af]),we=me[aa]?await game.files("Character").getMany(me):[],ke=me[ab]((e,t)=>!we[t]),be=ke[aa]?await game.files("Monster").getMany(ke):[],_e=e=>we[e]||be[ke.indexOf(me[e])],ve=me[bl]((e,t)=>!_e(t))
var xe
ve&&I("No Character or Monster file called "+(xe=ve)+(/^marine$/i[b5](xe)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+xe+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'))
const Te=[]
for(const e of r[ab](e=>!f(P,e[af]))){const t=ue.indexOf(e),a=e.of||e[af],n=m(P)&&(t>=0&&_e(t)||await ye(game,a)||await game.files("Monster").get(a))
n?(await g(game,P,e[af],n,e.of,e[aD]),P=await M()):Te[aE](e[af])}Te[aa]&&I("Not in the scene: "+Te[aC](ba)+ie+" Bring each one in with update() (arrive) and place their token. Then run Fight again.")
const je=ue[ce],Me=je&&_e(ce)
ag===Me?.[bC]&&a_===Me[cG]&&(await async function(game,e,t,a,n,r,i){const o=l(e),s=o?await J(game,e,o):[],c=t[aD],u=await(async e=>{const t=await Q({group:e})
return H=H.map((e,a)=>e+(t[b8]?.[a]||0)),t})({name:t[af],of:a[bq],count:c,room:24,others:r,fallen:s.map(e=>e[af])})
return u[cH]<c&&i[aE](t[af]+" has "+u[cH]+" of "+c+" requested Flunkies standing."),t[af]=u[af],t[aD]=Math.max(1,u[cH]),u.arrived}(game,P,je,Me,0,r[ab](e=>e!==je).map(R),de),P=await M())
const Fe=ue[ab]((e,t)=>!function(e,t,a,n){if(bE===t[az]||bE===t.vital_status)throw new Error(n[af]+" is dead and cannot fight.")
if(n.of||aF!=typeof t.hp||t.hp>0)return!0
if(a?.[ai]||d(u(e),n,t[bq]))throw new Error(t[bq]+" is down ("+t.hp+"/"+t.max_hp+" Health). Tell the player they need rest first.")
return!1}(P,_e(t),f(P,e[af]),e))
if(Fe[aa]){r=r[ab](e=>!Fe[aj](e))
const e={}
for(const t of Fe){const a=f(P,t[af])
e[a[af]]={out:a.out||b9},de[aE](t[af]+" is still down.")}await F({people:e})}for(let t=0;t<ue[aa];t++){if(re[ne[aa]]&&(T()+H[0]>14||te())){ue[aa]=t
break}const a=ue[t]
if(Fe[aj](a))continue
const n=_e(t),r=y(n,f(P,a[af])),i=+n.initiative||0,o=await game.roll("1d10"+Z(i),{reason:a[af]+" initiative",kind:"chance",show:cu}),s=!!we[t]&&!a.of&&!e[aj](r)
s&&aF==typeof n[aP]&&n[aP]!==(n[cv]||0)&&await n[bY]({valor:n[cv]||0})
const l=f(P,a[af]),c=l?{...l}:null,u=await h(game,P,c,n[bq])
if(c&&!c[ai]&&a.of&&"npc"===c[bi]?.[aO]&&R(c)===R(a))await k(game,c,n,de,P)
else if(c&&!c[ai]&&!c[bi]&&!c.of&&R(c)===R(a)){const e=await w(game,c)
await F({leave:[c[af]]})
const t={name:c[af],of:n,side:c[aJ]||am,...c.area&&!e&&{area:c.area},...e,...c.what&&{what:c.what},...c[bV]&&pe(c[bV])[aa]&&{details:c[bV]},...c[a$]&&{hidden:c[a$]}}
await F({arrive:[t]}),de[aE](c[af]+" now stands in the scene as one "+n[bq]+(c[aH]&&!e?a5+c[aH]+")":"")+bP)}const d=n.skill_files?.[bm](e=>"danger-sense"===e?.key)&&{ds:1}
re[aE]({...d,lv:n.level||1,side:c?c[ai]?av:c[aJ]||"":"",name:a[af],score:o.total,npcType:r,count:a[aD]||1,sup:1+C(q(n,aM),"support"),valor:s?a9===r?a9:br:"",...u&&{turned:1}})}if(le[aa]>ue[aa])return O&&(x=N.requested),await V(game,ap,{f:r.map(A),r:re,stamp:K(await M(),r),watching:G,n:j,requested:x,o:_,a:v}),{spent:H,run_again:!0,tell_them:"Initiative so far: "+re.map(e=>e[af]+bW+e.score)[aC](ba)+bP+ee()}
N&&await V(game,ap,null)
const Pe=await $(game,bD)||{}
for(const e of re)ag!==e[bO]||Pe[e[af]]||(fe+=e[aD]||1)
if(re.sort((e,t)=>t.score-e.score),!re[bm](e=>am===e[aJ]))return{spent:H,stopped:!0,tell_them:"No standing foe. Play the scene."}
const qe=re[ab](e=>e.turned).map(oe)
for(const e of P[aX]){if(!Se(e))continue
const{name:t,...a}=e,n=e[aV][ab](e=>ca!==e.kind)
await F({trackers:{[e[af]]:n[aa]?{...a,fields:n}:null}}),de[aE](e[af]+" gave up its turn order to this fight"+(n[aa]?"; its other fields stay.":" and ended."))}const Ne=s(v),Ce=e=>"party"===Ne?av===e[aJ]:"foes"===Ne&&av!==e[aJ],Re=e=>re[ab](t=>Ce(t)&&!t.ds===e).map(oe),Ie=Re(!1),Ae=Re(!0)
Ae[aa]&&de[aE]("Surprised in round 1 (-2 Defense): "+Ae[aC](ba)+bP),Ie[aa]&&de[aE]("Danger Sense: "+Ie[aC](ba)+" saw it coming and "+(Ie[aa]>1?"are":"is")+" not Surprised."),await F({trackers:{[o]:{lasts:"game",fields:[{kind:ca,label:"Turn order",show:["hp",cE,aP],types:[ci,a_],sources:t,entries:re.map(e=>({name:e[af],score:e.score})),round:1},{kind:aD,label:bw,value:fe,min:0,display:aF},{kind:cF,label:bb,each:a(br),entries:re.map(e=>({ref:{name:e[af]},fields:a(e[bO],e.sup,Ce(e)&&!e.ds)}))},{kind:aD,label:bQ,value:0,min:0,display:aF,hidden:!0},{kind:"list",label:"Valor holders",hidden:!0,items:re[ab](e=>e[aP]&&!("?"===e[aP]&&(ag===e[bO]||e[aD]>1)))[ax](0,16).map(e=>({text:e[af],state:b3,...a9===e[aP]&&{note:a9}}))},{kind:"list",label:cb,hidden:!0,items:[]},{kind:bo,label:aY,text:"fight-"+j,hidden:!0}]}}}),_?.[aa]&&de[aE](...(await scripts.challengeShift({orders:{list:_,rows:re.map(e=>({name:e[af],side:e[aJ]})),id:"fight-"+j}})).notes)
const Be=(e,t)=>re[ab](a=>a[aJ]===e&&aF==typeof a.lv&&(!t||t[aj](s(a[af])))).sort((e,t)=>t.lv-e.lv)[0],Ee=u(P),Oe=P[an][ab](e=>e[ai]).map(e=>s(e[af])),De=Ee[aa]&&Be(av,[...Ee,...Oe])||Be(av),$e=Be(am),Le=P[an][ab](e=>!e.out&&!e[ai]&&!r[bm](t=>z(t,e)))[ax](0,6).map(e=>e[af]+(e[aJ]?" ("+e[aJ]+")":"")),We=De&&$e&&$e.lv-De.lv>=5?$e[af]+" is level "+$e.lv+"; the party's best is level "+De.lv+". Before the first turn, tell the player in one line of out-of-character table talk that escape is their way out (Escape the fight on their turn card); no character says a level. "+$e[af]+" does not kill at this meeting: how they spare follows their personality.":null
return{spent:H,tell_them:"Initiative: "+re.map(e=>e[af]+(ag===e[bO]&&e[aD]>1?" (group of "+e[aD]+")":"")+bW+e.score)[aC](ba)+bP+(qe[aa]?bW+qe[aC](" and ")+" now "+(qe[aa]>1?"fight as foes":"fights as a foe")+bP:"")+(We?" Out of their league: "+We:"")+ee(),watching:G,ambush:v?1:null,not_fighting:Le[aa]?Le:null}}}})(),ae=[20,30,100,40],ne={turn:[5,4,18,1],boost:[2,3,7,3],row:[0,0,0,0],start:[3,6,14,7],join:[6,2,14,1],saw:[0,8,40,0],bonds:[0,9,12,0],award:[6,12,40,2],rest:[6,12,40,0],field:[6,12,20,12]},re={turn:1400,act:2200,saw:1600,bonds:1400,close:2400},ie=". Nothing was rolled.",oe=e=>e[af],se="Run Fight again.",le=" not applied",ce=le+". Send it again with the next Fight call.",ue="Write what is still untold as story text first. Then run playerTurn once now, even if it failed earlier. Wait for the player.",de="Only after that text run playerTurn: it opens the card.",fe={Attack:0,Move:0,Support:0},he=(game,e)=>game.currentState.update(e),pe=Object.keys,me=JSON.stringify,we=e=>({type:"Actions",props:{align:"stretch"},children:e}),ge=game=>game.playerCharacter(),ye=(game,e)=>game.files("Character").get(e),ke=e=>(e?.[aU]?.[bg]||[])[ab](e=>e[aK]("act:")),be=Object.fromEntries,_e=(e,t,a=e[aU]||{})=>e[bY]({scene_state:{...a,card_marks:t(a[bg]||[])}}),ve=e=>be(e[an][ab](e=>e[aH]).map(e=>[e[af],e[aH]])),xe=(e,t)=>e?.[aV][bl](e=>e[bn]===t),Se=e=>e?.[aV][bl](e=>ca===e.kind),Te=(e,t,a)=>xe(e,bb)?.[aT]?.[bl](e=>e.ref&&s(e.ref[af])===s(t))?.[aV]?.[bl](e=>e[bn]===a),je=e=>t=>t.map(t=>aD===t.kind&&t[bn] in e?{...t,value:-1===e[t[bn]]?f(0,(t[b6]||0)-1):e[t[bn]]}:t),Me=(e,t)=>a=>a.map(a=>{if(bo!==a.kind||bK!==a[bn])return a
const n=p(a[bo]).map(e=>e.raw)[ab](e=>!t?.[bm](t=>s(e)[bh](/^[▲▼]\s*/,"")[aK](t)))
return e&&!n[bm](t=>s(t)===s(e))&&n[aE](e),{...a,text:n[aa]?n[aC](" | "):ch}}),Fe=e=>e.out||(c(e)??1)<=0,Pe=(e,t)=>e[an][ab](e=>!e[ai]&&am===e[aJ]&&t(e)),qe=async(game,e,t)=>t[bc]((await J(game,e,l(e)))[ab](e=>am===e[aJ]))
async function Ne(game,e,t){const a=w(e,t[aT]),n=Pe(e,a)
if(n[bI](Fe)){const t=await qe(game,e,n)
if(t[aa])return{won:t}}const r=e[an][ab](e=>(e[ai]||av===e[aJ])&&a(e)),i=r[ab](e=>!Fe(e))
if(i[aa]&&i[bI](e=>e[ai])){const e=await ge(game)
if(e&&N(e))return{lost:!0}}return i[aa]?null:r[aa]?{lost:!0}:{empty:!0}}const Ce="f5x",Re=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Ie=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ae=(e,t)=>Ie({gap:cu},[Re(e,"#fcd34d","font-serif font-bold"),t?Re(t,"#d9c9a3","text-sm"):null]),Be=e=>/\bpirates$/i[b5]((e=>String(e||"").trim()[bh](/ +\d+$/,""))(e))
function Ee(e){const t=l(e),a=Se(t)
return a&&U(t)+bx+a[a7]+bx+a[bk]}async function Oe(game,e,t){const a=l(e),n=Se(a)
if(!t[cj]||!t[aQ]||null==t[cc]||!n)return
const[r,i]=(xe(a,aq)?.[bo]||"")[bp](b7),o=U(a),s=parseInt(t.key?.[ax](o[aa]+1))
if(r!=t[cc]&&(r||1!==s||null!=(t[bR]??t.cardReply)))return
if(!n[aT][bm](e=>e[af]===i)||am!==Z(e,i)?.[aJ]||xe(a,bQ)?.[b6]!==s-1||t.key!==o+bx+s+bx+i||!t[aQ][aK](o+":R"+s+bx+i+bx))return
const c=(await O(game,a1,cw))?.[0]
return c?.[bo]==="id:"+t[aQ]&&b3===c.state?{current:i,round:s}:void 0}async function De({game,result:e},t,a,r){const i=e.attack_card,o=i?.[aG],s=await ge(game)
o&&s&&!i.valor_spent&&!R(s,o.id)||A()
const l=t=>({...e,attack_card:{...i,pick:null,...t}})
if(null!=i.at||null!=t){const e=await n(game),c=e[an][bl](e=>e[ai]&&e[af]===o.who),f=await O(game,a1,bJ)
if(t&&t===o.id&&f?.[aQ]===t&&i.at&&c?.[bi]?.[ao]===s.$referenceId&&bE!==s[az]||A(),i.at===Ee(e)||bL===o[aJ]&&i.at===f.key&&await Oe(game,e,f)||A(),!r&&null==a)return null==i[cI]&&A(),l();(r?i[cI]===a:null==i[cI])&&(a?o.crew[aj](a):bL===o[aJ])||A()
const h=a?await ye(game,a):s
if(h?.[aP]>=3||I("Needs 3 Valor."),(bE===h[az]||a&&!((e,t)=>aB===u(t)?[]:e[an][ab](e=>e!==t&&d(e)&&u(e)===u(t)))(e,c)[bm](e=>e[bi]?.[ao]===h.$referenceId))&&A(),a){const t=o.target,a=Z(e,t[af])
d(a)&&(ci===a[bi]?.[aO]?(await ye(game,a[bi]))?.$id:null)===t[bi]||A()}if(!r)return l({pick:a})}return l({valor_spent:(await Q({spend:{offer:o,how:a?cx:bS,...a&&{ally:a}}}))[bo]})}export default defineScript({visibility:"player",description:"Use {} for saved choices and run_again. Follow next_call first. On player_turn alone follow tell_them. No helpers. Chat uses attack, boost, join or end_turn. Send settlement before end_turn.",beforeNarrationTrigger:"After Do First, use {} when a card asks for Fight, also run for attacks, ongoing fights or surrender.",input:{fighters:{type:"array",optional:true,description:"Scene sides default. Groups: of, count. Marines: of Marine Sentry.",items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}}},encounter:{type:"object",optional:true,description:"Faction or troops; give entry square or area.",properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1,maximum:24},level:{type:"integer",optional:true,minimum:1},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,description:"Ally orders: attack <foe>, protect <name>, hold.",items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true,description:"Surprised side, party or foes."},close_start:{type:"boolean",optional:true,description:"Start within 8 m."},join:{type:"object",optional:true,description:"A new arrival, or a bystander who comes in: give their side.",properties:{name:{type:"string"},side:{type:"string",optional:true,enum:["ally","enemy"]},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}},attack:{type:"object",optional:true,description:"Chat only. Standing foe starts fight; foe attacking player alone rolls once.",properties:{attacker:{type:"string",optional:true,description:"Current actor or player outside combat."},technique:{type:"string"},defender:{type:"string",optional:true},deathblow:{type:"boolean",optional:true,description:"Explicit intent to kill only."},targets:{type:"array",optional:true,items:{type:"string"}},defense:{type:"string",optional:true,enum:["standard","dodge","resolute","muscle","aura","intuition"]},leaps:{type:"array",optional:true,items:{type:"string"},description:"Chain leaps after defender."},rush_to:{type:"string",optional:true,description:"Landing square; omit to land beyond defender."},rush_through:{type:"array",items:{type:"string"},optional:true,description:"Off-grid Rush foes."},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true}}},boost:{type:"object",optional:true,description:"Chat Boost, Healing, Barrier or active Skill.",properties:{user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},accept:{type:"boolean",optional:true}}},end_turn:{type:"boolean",optional:true,description:"Player ends turn in chat."},settlement:{type:"array",optional:true,items:{type:"string"},description:"All standing foes offering terms; [] to refuse."},break_off:{type:"string",optional:true,description:"Reason for a draw."},field:{type:"object",optional:true,description:"Terrain or storm; outside combat, effect only.",properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true,minimum:0},abundance:{type:"integer",optional:true,minimum:1,maximum:10},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(t,a)=>async function(t,a){const r=a.game,i=r.currentState,p=[0,0,0],k=new Map,game={currentState:{get:()=>i.get(),turnOrder:()=>i.turnOrder(),update:(...e)=>(p[0]++,i[bY](...e))},files:e=>{const t=r.files(e)
return{get:async(a,n)=>{const r=!n&&a&&e+b7+(a[ao]||a.slug||a[af]||a),i=r&&k.get(r)
if(i)return i
p[1]++
const o=await t.get(a,n)
return r&&o&&k.set(r,o),o},getMany:(e,...a)=>(p[1]+=(e||[])[aa]||1,t.getMany(e,...a)),create:(...e)=>t.create(...e)}},roll:(...e)=>(p[2]++,r.roll(...e)),playerCharacter:async()=>{const e=k.get("pc")||(p[1]++,await r.playerCharacter())
return e&&k.set("pc",e),e},currentLocation:()=>(p[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},b=await(async(t,{game,spent:a})=>{const r=Date[bJ](),i=game.currentTurn,p=[0,0,0,0],k=[],b=[],_=(...e)=>k[aE](...e),j=e=>he(game,e),M=()=>game.currentState.turnOrder(),q=()=>n(game),C=()=>ge(game),A=async(e,t)=>{const a=l(await q())
if(!a)return
const{name:n,...r}=a
await j({trackers:{[o]:{...r,fields:a[aV].map(a=>bb!==a[bn]?a:{...a,entries:a[aT].map(a=>a.ref&&s(a.ref[af])===s(e)?{...a,fields:t(a[aV])}:a)})}}})},B=(e,t,a,n)=>A(e,e=>Me(a,n)(je({[t]:-1})(e))),$=e=>B(e,bZ,"▲ Defending"),G=(e,t)=>D(game,a1,e,t)
let J=!1,H=0
const we=e=>16-(xe(l(e),cb)?.items?.[aa]??16),Re=e=>H>0&&{turn:[5,2,16,1],boost:[2,2,6,3]}[e]||ne[e]||e,Ie=(e,t,a)=>[e+3,e+(H>e?3:4),e+13,e+2].map((n,r)=>n+(t||0)*[5,5,14,3][r]+(a?e*[0,1,2,1][r]:0)),De=(e,t)=>Ie(1+(e[a0]||[])[aa]+(e[cd]||[])[aa]+(e.with||[])[aa],t,e.deathblow),$e=e=>{bH!==e&&(J=!0),Re(e)[cy]((e,t)=>{p[t]+=e})},Le=[],We=(e,t)=>{const a=Re(e),n=t?.[b8]
p[1]+=n?.[3]||0,t?.fired&&Le[aE](...t.fired),aM!==e&&ar!==e||H--,n&&[0,2,3][cy]((e,t)=>{p[e]+=n[t]-a[e]})},Ve=(e,t)=>(!J||Re(e)[bI]((e,t)=>p[t]+(1===t?0:a[t?t-1:0])+e<=ae[t]))&&Date[bJ]()-r<t
function Ge(e,t=re.act){return!!Ve(e,t)||(et=se,!1)}const Ue=(e,t)=>async(a,n=t)=>{$e(n)
const r=await e(a)
return We(n,r),ar===n&&r.action_spent&&it(r[ah][ax](0,160)),r},Je=Ue(X,ar),He=Ue(e=>scripts.fightMoves({...e,by:Ce}),bH),{rounds:ze=[],...Ke}=await O(game,a1,bJ)||{}
let Qe=Ke,Xe=!!ze[aa],Ye=null,Ze=null,et=null,tt=[],at=null
p[2]+=2
const nt=e=>{Qe=e,Xe=!0},rt=e=>nt({...Qe,...e}),it=e=>(e&&rt({beats:(Qe.beats||[])[bc](e)[ax](-18)}),e),ot=e=>rt({blow:{...Qe[a2],...e}}),st=(e,t)=>nt({signal:Qe[bd],close:e,haul:t})
if(Qe.next){const{next:e,...a}=Qe
t[au]?.[aa]||(t={...e,...t}),nt(a)}if(Qe[a2]&&Qe[a2].at!==i&&(Qe[a2][b3]||Qe[a2].pl&&!Qe[a2].fix||!Qe.on)){const{blow:e,...a}=Qe,n=e.struck&&!Qe.on&&!pe(t)[aa]&&await W(game,e.to?ap:cf),r=e.to||n?.to
!n||!r||n.n!==e.at||i-n.n>2||r!==(await q()).place?.[bi]?.[ao]?nt(a):ot({to:r,at:i})}const lt=e=>Qe[a2]&&!Qe[a2][b3]&&s(Qe[a2].a[ad])===s(e),ct=Qe[a2]?.no&&t[ac],ut="The declared attack is ",dt=ut+"not made: ",ft=e=>{lt(e)&&(ot({done:1}),_(dt+e+" cannot act."))},ht=()=>Qe[a2][b3]?ut+"settled already.":ut+"kept: Fight makes it on "+Qe[a2].a[ad]+"'s next turn"+(Qe[a2].pl?" in this reply.":bP),pt=(e,t)=>rt({ko:{...Qe.ko,[s(e)]:t}}),mt=e=>{if(e?.code)throw e
return e[bN]},wt=e=>bs==typeof e?e:e?.did?.[ab](Boolean)[aC](bW),gt=e=>(Qe[cc]===i&&_("Damage pending. Wait for the player on the Fight card."),{turns:b.map(({did:e,...t})=>t),...Ze&&{attack_card:Ze},...tt[aa]&&{hits:tt[ax](-6)},...e,run_again:et,tell_them:k.map(wt)[ab](Boolean)[aC](bW)||null}),yt=(e,...a)=>((a=a[ab](e=>t[e]?.[aa]??t[e]))[aa]&&_(a[aC](ba)+(a[1]?" were":" was")+e),a),kt=e=>e+"'s action is not made yet. Run Fight with "+(t[aw]?"end_turn true":"{}")+" now, before you write."
let bt,_t,vt=Qe.cardReply===i,xt=null
const St=async e=>{if(Ze||et||await Tt(),et===se&&Qe[b4])_(et="The fight is over but not closed yet. Run Fight again now, before you write: any XP, loot and rest come when it closes.")
else if(et===se&&!k[bm](wt)){const e=await M()
e?.[bk]&&_(kt(e[bk]))}at?.[a8]&&(e={...e,next_call:at[a8]},et=at.again)
const t=Le[aa]&&(await q())[an][bl](e=>e[ai])?.[af],a=[...new Map(Le.map(e=>e[bp](b7))[ab](e=>e[0]===t&&!Qe.tg?.[aj](e[1])).map(e=>[e[1],e])).values()][ax](0,2)
a[aa]&&pe(Qe)[aa]&&rt({tg:[...Qe.tg||[],...a.map(e=>e[1])]})
const n=e.player_turn&&!e[a8]&&!et,r=n&&!bt,o=a.map(e=>(r?"After that text run":"Then run")+" Trigger with character: "+e[0]+", trait: "+e[1]+", cause: "+e[2]+". ")[aC]("")
if(o&&!r&&_(o.trim()),ze[aa]&&(et?rt({rounds:ze}):(e.rounds=ze,n||xt||_("Narrate each completed round through its last action."))),r||xt){const e=ze.at(-1)
r&&rt({handoff:i,hk:_t,...null!=Qe[bR]&&{tell:i,tellAt:Date[bJ]()}}),_("Nobody has read this yet. Write it now as story text, in "+(e?.facts[0]?"3 to 6 sentences: what each blow did, and one spoken line from someone here other than the player's character. End on the last action named here.":"1 to 3 sentences.")+" No numbers in the story. "+(xt?xt[1]?xt[0]+". "+de+" Unbreakable on it can bring them back up.":"Your reply ends with that text. "+xt[0]+" and gets no card. Run Fight again in the next reply.":o+de))}if(Ze){Ze={...Ze,at:Ee(await q())}
const e=Ze[aG]
rt({reaction:e.id,wait:bL===e[aJ]?i:null})}else if(Qe[aQ]){const{reaction:e,wait:t,...a}=Qe
nt(a)}return Xe&&await G(bJ,vt?{...Qe,cardReply:i}:pe(Qe)[aa]?Qe:null),gt(e)}
async function Tt(e,t){e||=await q()
const a=l(e),n=xe(a,bw),r=e[an][ab](e=>e.out&&!e[bi]&&a_===e.of?.[aO])
if(!a||!(t&&n?.[b6]||r[aa]||Se(a)?.[aT][bm](t=>!e[an][bm](e=>e[af]===t[af]||e[af][aK](t[af]+bW)))))return null
if(!Ge([1,1,2+new Set(r.map(e=>e.of[ao]||e.of[af])).size,0]))return null
const i=await scripts.loot({source:"combat_cleanup",key:Ce})
return i.changed?$e([i.updates||0,+!!i.archived,i.lookups||0,0]):p[2]+=i.lookups||0,i.changed?await q():null}const jt=await q(),Mt=l(jt)
if(Qe[cc]===i&&((e,t,a)=>e?.[cc]===t&&e[aQ]&&!R(a,e[aQ]))(Qe,i,await C()))return gt()
if(Qe[bR]===i&&!Qe[al]&&!ct){if(Qe.tell){const{tell:e,tellAt:t,...a}=Qe
await G(bJ,a)}return _(Qe[a2]?.[b3]?ht():"Control already passed back."),yt(ce,al,a3,aC,aN),_(ue),gt({player_turn:jt[an][bl](e=>e[ai])?.[af]})}{const e=await Oe(game,jt,Qe)
if(e){await j({turnOrder:e})
const a=e[bk],n=s(t[ac]?.[ad])===s(a),r=await C()
n&&(_(a+"'s attack is already rolled: the "+(R(r,Qe[aQ])?"miss":"hit")+" stands."),t[ac]=null),yt(" not used: "+a+"'s turn was still open."+(t[ar]&&s(t[ar].user||r?.[bq])===s(r?.[bq])?" Send boost again on the player's turn.":""),aw,ar),t[aw]=t[ar]=null}}if(Mt&&!Se(Mt)?.[aT]?.[aa]&&(await j({trackers:{[o]:null}}),await G("moves",null)),Qe[b4]){const e=await Jt(),a=t[au]?.[aa]
a&&(at=null,rt({next:t}))
const n=await St(e)
return!n[aW]&&a&&(n[aW]=se,n[ah]=(n[ah]||"")+" That was the last fight's close. The new fight has not started yet: "+se),n}let Ft
if(Mt&&pe(t)[aa]){const e=ke(await C())[aa]
if(vt||e){t={...t}
for(const e of yt(" not used: the player's card action stands.",ac,ar,aw))delete t[e]}Ft=e&&!Qe[al]&&(t[al]?.[aa]||t[a3])&&t}if(!Ft){const e=await Pt()
if(e)return e}async function Pt(){if(null!=t[a3]){const e=t[a3].trim()
if(e||I("Give a break_off reason."),!Qe.on&&!l(await q())){if(await V(game,ap,null),Qe[bu]){const{start:e,...t}=Qe
await G(bJ,pe(t)[aa]?t:null)}return{closed:!0}}return st({broken:1,label:e[ax](0,100)}),St(await Jt())}if(t[al]||Qe[al]){const e=await q(),a=await M()
a?.tracker!==o&&I("No fight is running. Continue the scene.")
const{name:n,...r}=l(e),c=xe(r,aq),u=xe(r,aY)?.[bo],d=e=>{const[t="",a="",n="",,i]=(c?.[bo]||"")[bp](b7),s={kind:bo,label:aq,text:[t,a,n][bc](i?[e||"",i]:e?[e]:[])[aC](b7),hidden:!0},l=c?r[aV].map(e=>e===c?s:e):r[aV][bc](s)
return j({trackers:{[o]:{...r,fields:l}}})},f=Pe(e,w(e,a[aT])),h=f[ab](e=>!Fe(e)).map(oe),p=t[al]??Qe[al].names
if(p[aa]){const t=new Set(p.map(s))
t.size===h[aa]&&h[bI](e=>t.has(s(e)))||I("A settlement needs every standing foe. Name only foes who offered terms or surrendered. If anyone still fights, continue combat.")
const a=Qe[al]?Qe[cg]:(Qe[cg]||0)+1,n=Qe[al]?.id??[i,a,u][aC](bx),r=await C()
return r?.[aU]?.[bg]?.[aj](cz+n)?(st({...m(await qe(game,e,f)),id:u,label:"Settled "+h[aC](ba)[ax](0,72),step:0,settled:h}),_("The settlement is accepted. Close the fight now."),St(await Jt())):(Qe[al]||await d(n),rt({settlementSerial:a,settlement:{id:n,names:h}}),_("Combat is paused for the settlement. Show the End Fight button. On a refusal run Fight with settlement as an empty list."),St({settlement:Qe[al]}))}{Qe[al]||I("There is no settlement to decline. Use Fight for the player's next action.")
const{settlement:e,...a}=Qe
await d(null),nt(a),_("The settlement is declined."),t[al]=null}}}if(t[aN]){const e={...t[aN],spaces:t[aN].spaces||1}
if("clear"===e[bT])rt({weather:null,storm:null}),_("The storm is over.")
else{let t=await Je({field:e},aN)
for(;t[aW]&&Ve(aN,re.act);)t=await Je({field:{spaces:1}},aN)
_(t[ah]),t[aW]&&(et=se),e[bT]&&l(await q())&&rt({weather:{weather:e[bT],intensity:e.intensity||0,abundance:e.abundance}})}if(!l(await q()))return St({})}let qt,Nt=await q()
if(!l(Nt)){const e=Qe.over?.t===i&&Qe.over,n="The fight is over and closed. Tell how it ended."
if(e&&(t[au]||t[aL]))rt({over:null})
else if(e&&!pe(t)[aa]&&(!Qe[a2]||Qe[a2][b3])&&Nt[an][bI](t=>am!==t[aJ]||t.out||e.f[aj](t[af])))return e.s&&I(n),rt({over:{...e,s:1}}),_(n),St({next_call:a6})
if(vt&&(t[ac]||t[ar]||t[aw]))return _("The fight is over: the card's action was played. Tell the story from the results you have."),St({});(t[ac]?.[cA]||t[ac]?.[bf])&&I("Nothing was rolled. Run Fight with the same attack and no rush_to or rush_through.")
let o=[]
if(t[ac]){const e=t[ac],a=await C(),n=await Q({blow:{attacker:e[ad],defender:e[aA],targets:e[a0],leaps:e[cd],start:!(!t[au]&&!t[aL])}})
if(n[b9])return _(n[b9]),St({})
_(n.go),n.go&&rt({blow:{a:{...$t(e),...n.kept,...e[cd]&&{leaps:e[cd]}},hp:a?.hp,at:i,...a&&s(a[bq])===s(e[ad])&&{pl:1}}}),t[ac]=n.go?null:{...e,...n.names},o=n.notes}if(t[ac]||t[ar]){const e=t[ac]?await scripts.fightAttack({by:Ce,defense:bF,...t[ac]}):await X(t[ar])
return We([0,0,0,0],e),_(e[ah],...o),t[ac]&&e[ac]&&!(await q())[an][bm](e=>e[ai]&&s(e[af])===s(t[ac][ad]))&&rt({blow:{a:{attacker:t[ac][ad]},at:i,done:1,struck:1}}),t[ac]&&e.outcome&&_(e.outcome),St({attack_card:e[aG]&&!t[ac]?e:null})}(t[aC]||t[aw])&&I(e?n:"No fight is running. Run Fight with no input to start one from the scene.")
const l=await E(game,!1),u=Nt.place?.[bi]
let d=l?.jobs?.[ap]
if(d&&!function(e,t,a,n){if(!(a>=t.n&&a-t.n<=2))return!1
const r=t.f.map(t=>e[an][bl](e=>z(t,e))),i=K(e,t.f)
return r[bI]((e,a)=>e?!(e.out||!((c(e)??1)>0)||e[a$]&&b_!==e[a$].how||t.stamp&&t.stamp[a]!==i[a]):n)&&(n||r[bm](e=>e[ai])&&r[bm](e=>!e[ai]&&am===e[aJ])&&(t.stamp||t.r[bI](e=>r[bm](t=>t[af]===e[af]&&(t[ai]?av:t[aJ])===e[aJ]))))}(Nt,d,i,d.n===i)&&(await V(game,ap,null),d=null,!t[au]&&!t[aL]))return _("The scene changed."),St({})
const f=!d&&!Qe[bu]&&l?.[bA]?.Rematch?.[u?.[ao]],h=async()=>{const e=await scripts.restAndRecover({by:"rematch"})
We(bH,e),e[b8][0]&&(Nt=await q())}
f&&await h()
const m=t[au]?.[bm](e=>Be(e[af]))&&me(t[au].map(e=>[s(e[af]),s(e.of),e[aD]]).sort())
let w={fighters:t[au],encounter:t[aL],orders:t.orders,ambushed:t.ambushed,close_start:t.close_start}
const g="ship"===u?.[aO]&&!w[aL]&&!w[au]?.[aa]
if(!d&&(Qe[bu]||[...w[au]||[],...Nt[an]][bm](e=>Be(e[af])||g&&am===e[aJ]&&e[bi]))){const e=await(async game=>{const e=await W(game,cf)
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),t=await He({roster:me({old:Qe[bu]||[e?.from,e?.to][aj](u?.[ao])&&e?.i||void 0,given:w})})
p[1]++,g&&t[b8][0]&&f&&f[bm](e=>!e.token&&!Nt[an][bm](t=>t[bi]?.[ao]===e.id))&&await h(),t[bu]&&(w=t[bu],Qe[bu]&&rt({start:null}))}if(!d&&!Qe[bu]){const e=Qe[a2]?.a||{},t=await Q({spot:{...w,named:[e[ad],e[aA],...e[a0]||[],...e[cd]||[]][ab](wt)}})
if(t[a8])return et=t.again,St({next_call:t[a8]})
if(t[b3])return await Ut(),_(t[b3]),St({next_call:a6})
t.left&&_("Too far off to take part: "+t.left+bP),t.input&&(rt({signal:t[bd]}),w=t.input,Nt=await q(),t[ck]&&Qe[a2]?.struck&&ot({to:t[ck]}))}let y=(w[aL]&&d?{}:Qe[bu])||(w[au]||w[aL]||!d?w:{})
if(m&&(y={...y,requested:m}),!d&&y[au]?.[bm](e=>cl===s(e.of))){const e=[]
for(const t of y[au])cl===s(t.of)&&await game.files("Ship").get(t[af])||e[aE](t)
y={...y,fighters:e}}const k=async e=>{const t=await te.run(e,{game,T0:r,used:()=>p[0]+a[0]})
return $e(bu),t[b8]?.[cy]((e,t)=>{a[t]+=e}),t},b=await k(y)
return _(b[ah]),b[aW]?(rt({start:await W(game,ap)?null:y}),et=se,St({})):b.stopped?(nt({}),St({})):(await L(game,bB,null),await L(game,"Fight loot paid",null),nt({on:1,signal:Qe[bd],...b[b$]?.[aa]&&{watching:b[b$]},ambush:b.ambush,...Qe[a2]&&{blow:Qe[a2]}}),b.not_fighting&&_("Not fighting: "+b.not_fighting[aC](ba)+bP),St(Ge(bH,re[aM])?await Bt():{}))}if(t[aL]||t[au]){const e=t[ac]
t={},_("A fight is already running. A newcomer here with a side joins by itself."+(e?Qe[a2]?bW+ht():" The attack was not made: on "+(e[ad]||"the attacker")+"'s turn run Fight with the attack alone, without fighters.":"")),qt=e&&!Qe[a2]&&(e[ad]||!0)}const Ct=await Bt(qt)
if(Ft)if(t=Ft,Ct.player_turn)try{return await Pt()}catch(e){_(mt(e))}else yt(Qe.on?ce:le+": the fight is over.",al,a3)
return St(Ct)
function Rt(e){return i+b7+s(e[af])+b7+(e[aD]||"")}async function It(e){if(e[aJ]){const t=await q(),a=Y(t,e[af]),n=(a?[a]:t[an][ab](t=>s(t[af])[bh](/ \d+$/,"")===s(e[af])))[ab](e=>!e[ai]&&!e.out&&![av,am][aj](e[aJ]))[ax](0,e[aD]||1)
n[aa]&&await he(game,{people:Object.fromEntries(n.map(t=>[t[af],{side:e[aJ]}]))})}if(Qe[b$]?.[aj](s(e[af]))&&!te.canJoin(await q(),e[af]))return e[af]+' stays out. Run Fight again with join {name: "'+e[af]+'", side: "ally" or "enemy"} if they come in.'
let t=[ne[aC][0],ne[aC][2],ne[aC][3]]
J=!0,p[1]+=ne[aC][1],Qe[aC]&&rt({join:Qe[aC][ab](t=>s(t)!==s(e[af]))})
try{const a=await Q({join:e})
return t=a[b8],a.added&&rt({more:Rt(e),...a[cc]&&{join:[...Qe[aC]||[],...a[cc]]}}),a[ah]}finally{t[cy]((e,t)=>{a[t]+=e})}}async function At(e){for(;Qe[aC]?.[aa];){if(!Ge(aC))return!0
const[t,...a]=Qe[aC],n=Z(await q(),t)
if(rt({join:a}),n&&!n.out)try{e[aE](await It({name:t,...n.of&&!n[bi]&&{of:n.of[af]}}))}catch(a){if("WAITING_FOR_PLAYER"===a?.code)throw a
e[aE](t+" stays out: "+a[bN]),a.code||rt({no:[...Qe.no||[],t]})}}return!1}async function Bt(e){let a=!0,n=!1
H=we(Nt)
const r=await He({timed:"play"})
if(r.beats&&rt({beats:r.beats}),p[1]+=r.saves+r.held,_(...r.said),t[aC]&&_(Qe.more===Rt(t[aC])?"They already joined.":await It(t[aC])),t[ar]&&_((await Je(t[ar]))[ah]),ct||!t[ac]||!Qe[a2]||t[ac][ad]&&s(t[ac][ad])!==s(Qe[a2].a[ad])||(_(ht()),t[ac]=null),t[ac]?.[ad]){const e=t[ac],a=(await M())?.[bk]||"",n=e=>s(e)[bh](/ \d+$/,""),r=Y(await q(),a)
if(a&&n(a)!==n(e[ad]))if(t[ac]=null,r?.[ai])_("It is "+a+"'s turn. "+e[ad]+"'s attack was not made: Fight plays "+e[ad]+" on their own turn.")
else if(Qe[a2]&&!Qe[a2][b3])_(e[ad]+"'s attack was not made. "+ht())
else{const t=await C()
rt({blow:{a:e,hp:t?.hp,at:i,...t&&s(t[bq])===s(e[ad])&&{pl:1}}}),_(ht())}}const u=t[ac]&&!t[aw]&&(await M())?.[bk],d=u&&Y(await q(),u)
if(d?.[ai]&&(!t[ac][ad]||s(t[ac][ad])===s(u))){const e=await Q({heard:u}),a=(e,t)=>s(e)[bp](" (")[0]===s(t)[bp](" (")[0]
e.a&&e.end&&a(e.a[ay],t[ac][ay])&&a(e.a[aA],t[ac][aA])&&(t[aw]=!0)}const h=t[ac]&&await Wt({defense:bF,...t[ac],action_id:"typed:"+i+bx+s(t[ac][ay]),find_rush:!0},!0),w=aI===h
if(ct&&(w||h?.[ac])&&ot({no:0}),h&&Ye&&!w)return{}
if((w||h?.[aZ]||h?.[aR]||h?.already_out)&&(t[aw]=null),(h||t[aw])&&rt({owe:{at:i,end:t[aw]}}),w)return{}
for(let r=0;r<60&&!Ye;r++){Nt=await q(),H=we(Nt)
const r=await M()
if(r?.tracker!==o)break
const u=await Tt(Nt,a)
if(a=!1,et)break
if(u)continue
if(Qe[b0]&&(await Vt(),et))break
if(Qe[aC]?.[aa]){if(await At(k))break
continue}for(const e of pe(Qe.ko||{})){const t=Y(Nt,e)
if(t&&!t.out&&bs==typeof Qe.ko[e]&&(c(t)??1)>0){const{[e]:t,...a}=Qe.ko
rt({ko:a})}}const d=await Ne(game,Nt,r),h=d&&(xe(l(Nt),aY)?.[bo]||""+i)
if(d?.won){const e={},t=Array.isArray,a=Object.values(Qe.ko||{})[bm](t)&&await C(),n=e=>e.of?.[af]||e[bi]?.[af]||e[af]
for(const r of d.won){let i=Qe.ko?.[s(r[af])]
t(i)&&(i=R(a,i[1])&&i[0])
const o=i&&Y(Nt,i),l=o?o[bi]?.[af]||o[af]:i
l&&!(e[l]||=[])[aj](n(r))&&e[l][aE](n(r))}return await D(game,bA,cm,be(Object[aT](await O(game,bA,cm)||{})[ax](-7)[bc]([[h+"-close",e]]))),p[1]++,st({...m(d.won),id:h,step:0},{key:"Loot from "+h,foes:d.won.map(oe)[ax](0,12)}),Jt()}if(d?.lost){const e=await C()
return e?.[aP]>=3&&bE!==e[az]&&!Qe.asked?(rt({asked:1}),_("No ally is standing. "+e[bq]+" has "+e[aP]+" Valor: ask the player once whether they spend Unbreakable (Player Turn with spend Unbreakable), then run Fight."),{lost:!0}):(st({id:h,step:0,lost:1}),_("No ally is standing. The crew is beaten."),{lost:!0,...await Jt()})}if(d?.empty){const e=n?[]:Nt[an][ab](e=>!e.out&&(e[ai]||av===e[aJ]&&!e[a$])&&!Qe.no?.[aj](e[af])).map(e=>e[af])
if(n=!0,e[aa]){rt({join:e})
continue}return st({broken:1,label:"nobody of the crew in it"}),_("Nobody of the crew is in this fight."),await Jt()}if(Qe.storm){if(!Ge(aN))break
const e=await Je({field:1===Qe.storm?{...Qe[bT],spaces:1}:{spaces:1}},aN)
rt({storm:e[aW]?2:null}),_(e[ah])
continue}const w=r[bk],g=w&&Y(Nt,w),y=U(l(Nt)),v=y+bx+r[a7]+bx+w
if(Qe[cj]?.[aa]&&Qe.key===v){if(await Et(Qe[cj],v))break
continue}if(Qe[bd]&&("1"===Qe[bd]?g?.[ai]&&!g.out:r[a7]>1&&null!=Qe[bR])){const e=[1,2,48,0]
if(!Ge(e,re[aM]))break
const t=await He({signal:Qe[bd]},e)
if(rt({signal:t[bd],join:t[aC]}),_(t.said),t.alert&&tt[aE](t.alert),t[aC])continue}let x=null,S=!1
if(g?.[ai]){const a=await C(),n=a?.[aU],o=n?.overdrives_used?.[aj]("da:"+y+bx+(r[a7]-1)+bx+w),c=g.out||a&&N(a)&&!a[bv]?.[aj]("Rising")
if(c&&Qe.dn===i){ft(w),xt=[w+" is "+(g.out||b9),a?.[aP]>=3]
break}if(c||o||Qe.bz===v)x=v
else{const n=new Set
let r=!1,o=!1,c=!1
const u=[...new Set(ke(a))].map(e=>[e,JSON.parse(e[ax](4))])
for(const[e,t]of u){const i=t.batch
if(t[aM]!==v)_("That action expired. Use the current card.")
else if(bs==typeof i&&g[aH]!==i?_("Movement failed. Choose again."):(t.d||t[cn])&&t.aim!==ee(await q(),t)&&_("The target changed. The player picks again on the card."))c=!0
else{const e=[t.d||t.to,...t.x||[],...t.l||[],...t[cn]||[]],n=e[aa]
let s="end"===t.k?aM:ac===t.k?Ie(n,n,t.dw):ar===t.k||b1===t.k||aP===t.k?ar:bH
if(ac===t.k&&!Ve(s,re.act)){const a=await scripts.fightTurn({by:Ce,strikes:[g[af],...e[ab](Boolean)]})
p[2]+=a[b8][1],s=Ie(n,a.strikes,t.dw)}if(!Ge(s,"end"===t.k?re[aM]:re.act)){_(kt(w))
break}if("end"===t.k)x=v,S=!0,r=!0
else{let e=aR
try{e=await Gt(t,g,a,y)}catch(e){_(mt(e))}aI===e&&(Ye||=e),o=cc===e,aR===e||o||(r=!0),c=aR===e||i&&e}}if(c){for(const[t,a]of u)!a.batch&&t!==e||a[aM]!==v||o&&t===e||n.add(t)
break}if(o)break
if(n.add(e),Ye||x||await Tt(),x||Ye||et||r&&ac===t.k)break}if(n.size&&(await _e(await C(),e=>e[ab](e=>!n.has(e))),(r||c)&&(vt=Xe=!0)),Ye||et||o)return{}
if(r&&!x)continue
if(t[aw]&&xe(l(Nt),aq)?.[bo]?.[bp](b7)[0]!=i&&(x=v),!x&&!c&&await Dt(w,y)){if(Ye||et)return{}
continue}if(!x){if(bt=!(b[0]||tt[0]||vt||k[0]||Ft||e||Qe[bR]===i||Qe.hk!==v),_t=v,bt){let e=Qe.owe
if(e?.at!==i){const e=await Q({heard:w})
_(e[bo]),rt({owe:{at:i,a:e.a,end:e.end}})}else{if(!t[aw]&&(e.a||e.end))return t={attack:e.a,end_turn:e.end},Bt()
I(Qe[aQ]?"Wait for the Fight card.":ue)}}else _("It is "+w+"'s turn.")
return{player_turn:w,...e&&(!0===e||s(e)===s(w))&&{next_call:"Run Fight with attack alone."}}}}}if(x&&ft(w),!S&&!Ge(aM,re[aM]))break
const T=await scripts.fightTurn({by:Ce,...x&&{player_done:!0,end_turn_id:x},...Qe.xm&&{extra_move:!0},...Qe.ambush&&1===r[a7]&&{ambush:!0}})
$e(aM),We(aM,T),rt({xm:null,far:null,dn:i,...T[a7]>1&&{ambush:null}})
const j={turn:T[aM],round:T[a7],...T.preview,did:[T[ah],T.limits,(T.shoved||[])[aC](bW)]}
if(b[aE](j),_(j),T.round_end&&(ze[aE]({round:T.round_end.round_ended,last:w,facts:Qe.beats||[]}),rt({beats:null}),Qe[bT]&&rt({storm:1})),it(T.beat),T.revert){const e=await scripts.transform({character:T.revert,revert:!0})
j.did[aE](e[ah])}T.missing&&rt({join:T.missing[ab](e=>!Qe.no?.[aj](e))}),T.extra_move&&rt({xm:1})
const F=Y(Nt,T[aM])
if(T[cB]&&!F?.[ai]&&lt(T[aM])){const e=Qe[a2],t=await Q({declared:Lt(e.a)}),a=T[cB].findIndex(e=>ac===e.k&&!/:weaken$/[b5](e.action_id||"")||b2===e.k)
ot({done:1}),j.did[aE](t[bo]),t.go&&(T[cB]=[...T[cB][ax](0,f(0,a)),{k:ac,...$t(e.a),...t.a,action_id:"blow:"+y,alt:a<0?[]:[T[cB][a]]},...T[cB][ax](a+1)])}const P=e=>ac===e.k&&s(e[ad]||T[aM])===s(Qe[a2]?.a?.[ad])
Qe[a2]?.struck&&T[cB]?.[bm](P)&&(T[cB]=T[cB][ab](e=>!P(e)),ot({struck:0}),j.did[aE](Qe[a2].a[ad]+" struck already as the fight began: no second attack this turn."))
const A=y+bx+T[a7]+bx+T[aM]
if(T.berserk)rt({bz:A}),j.did.unshift(T.berserk.risen,T[aM]+" is berserk: no choices this turn.")
else if(F?.[ai])continue
const B=await At(j.did)
if(!B&&Qe[b0]&&await Vt(),B||et){rt({pending:T[cB],key:A})
break}if(T[cB]?.[aa]&&await Et(T[cB],A,j))break}return{}}async function Et(t,a,n){const r=(e,n)=>(rt({pending:t[ax](e),key:a}),n||(et=se),!0)
n||(n={turn:a[bp](bx).pop(),did:[]},b[aE](n),_(n))
for(let a=0;a<t[aa];a++){const i=t[a]
if(!Ve(ac===i.k?De(i,i.sb):ar===i.k||b1===i.k?ar:bH,re[aM]))return r(a)
if(ac===i.k){const e=()=>{i.alt&&(t=[...t[ax](0,a+1),...i.alt,...t[ax](a+1)])},o=await q(),s=e=>{const t=Y(o,e)
return!t||Fe(t)}
if(await Ne(game,o,await M()))break
if([i[aA],...i[a0]||[]][bI](s)){n.did[aE](i[ad]+" has no one standing to attack."),e()
continue}let l=null,{alt:c,...u}=i
try{l=await Wt(u,!1,!!c)}catch(e){n.did[aE]((i[ad]||"It")+" does not attack: "+mt(e))}if(c&&(!l||l[aZ]||l[aR]&&!l[a4])){l&&n.did[aE](dt+(l.notes?.[0]||bU)),e()
continue}if(l?.[cc])return r(a)
if(l?.[aZ]&&n.did[aj](l[ah])||n.did[aE](l?.[ah]),aI===l||l?.[aG])return r(a+1,!0)}else if(ar===i.k)try{n.did[aE]((await Je({user:i.user,technique:i[ay],skill:i.skill,target:i.target}))[ah])}catch(e){n.did[aE](i.user+" skips "+(i[ay]||i.skill)+": "+mt(e))}else if(b2===i.k)await $(i.who),n.did[aE](it(i.who+co))
else if(cs===i.k)await A(i.who,je(fe))
else if(b1===i.k)try{await Ot(i,n.did)}catch(e){n.did[aE](mt(e))}else if("walk"===i.k){const t=await q(),a=await y(game,t),r=Z(t,i.who),o=Z(t,i.from),s=a&&r&&o&&!r.out&&!o.out&&e(r)?await F(a,t,r,cr,o,i.far,0):null
s?.to&&!await P(game,r[af],s.to)&&n.did[aE](i.who+" falls back to "+S(s.to)+ba+s.n+" spaces (Split Move).")}else if("fall"===i.k){const e=await C()
await e[bY]({hp:h(e.hp||0,0),conditions:(e[bv]||[])[ab](e=>!/^(berserk|falls after this turn)/i[b5](e))}),await j({people:{[i.who]:{out:b9}}}),n.did[aE]("The surge is spent: "+i.who+" falls again and stays down until healed.")}}return Qe[cj]&&rt({pending:null,key:null}),!1}async function Ot(e,t){const a=await He({swap:me(e)})
await A(e.who,je({[e.p||bj]:-1})),t[aE](a.said)}async function Dt(e,t){const a=Qe[a2]
if(!lt(e))return!1
if(!Ge(De(a.a,0)))return _(kt(e)),!0
const n=await Q({declared:{...Lt(a.a),hp:a.hp}})
ot({at:i,done:1,...n.note&&{note:n.note}})
const r=(...e)=>(_(...e),ot({no:1}),!0),o=t=>r(dt+t+bW+e+" chooses anew.")
if(_(n[bo]),!n.go)return n.ask||r()
const s=async()=>Z(await q(),n.a[ad])?.[aH],l=await s(),c=k[aa]
let u
try{u=await Wt({defense:bF,...$t(a.a),...n.a,action_id:"blow:"+t,find_rush:!0},!1,!0)}catch(e){return o(mt(e)[bh](/(?<=used\.) .*| (Run|Ask) .*/,""))}if(ck===Ye)return rt({blow:{...a,fix:1}}),_(u[ah]),!0
const d=await s()
return d===l||u.rushed||k.splice(c,0,e+" walks from "+l+" to "+d+" to strike."),u[aZ]?o(u.notes?.[0]||bU):u[aR]?r(u[ah]):(_(u[ah]),!0)}function $t({defender:e,targets:t,leaps:a,...n}){return n}function Lt(e){return be([ad,ay,aA,a0,cd][ab](t=>e[t]).map(t=>[t,e[t]]))}async function Wt(t,a,n){let r
if(!t[aA]&&null==t[cA]&&!t[bf]){const e=await q(),[a,...n]=t[a0]||[],r=Y(e,t[ad]||(await M())?.[bk]),i=r?((e,t)=>aB===u(t)?[]:e[an][ab](e=>e!==t&&d(e)&&aB!==u(e)&&u(e)!==u(t)))(e,r)[ab](e=>!e[a$]||b_===e[a$].how).map(oe):[]
a||1===i[aa]||I((i[aa]?"Name the defender: "+i[ax](0,8)[aC](ba):"No defender and no foe standing in the scene")+ie),t={...t,defender:a||i[0],...t[a0]&&{targets:n}}}if(null!=t[cA]||t[bf]){r=await Je({user:t[ad],technique:t[ay],rush_to:t[cA],rush_at:t[aA],rush_through:t[bf]??[]})
const[e,...a]=r.names,{rush_to:n,rush_through:i,...o}=t
t={...o,attacker:r[af],technique:r[ay],defender:e,targets:a,reach_ok:!0,rush:!0}}const i=De(t,0),o=!J,{k:f,sb:h,rk:p,em:m,...w}=t,k={...w,by:Ce},b=async e=>{$e(i),H=0
const t=await scripts.fightAttack(e)
return We(i,t),await(async(e,t)=>{for(const a of t[a0]||[t])/(hit\)\.|\((Incapacitated|down)\))$/[b5](a.outcome||"")&&pt(a[aA]||e[aA],e[ad])
if(!t.countered)return
const a=/^(.+?)'s Counter \(/.exec(t[ah]||""),n=Y(await q(),e[ad])
n?.out&&pt(n[af],a?a[1]:e[aA])})(k,t),t}
let T=await b(k)
if(T.rush)return Wt({...t,technique:T[ay]||t[ay],rush_through:[]},a,n)
if((p||m)&&T[ac]&&await A(t[ad],e=>(p?Me("▼ Reckless: reckless attack "+p,["reckless"]):e=>e)(m?je(fe)(e):e)),r&&T[ac]){const e=T.rush_blocked?r.before?.[T.rush_blocked]:r.to
if(e){const t=await P(game,r[af],e)
if(t){const e=new Error(t)
throw e.code=bX,e}_(r[af]+" rushes to "+S(e)+bP),T.rushed=1}else r.to||_(r[af]+" rushes through the declared path. Use the story positions.")
await A(r[af],je({Move:0}))}if(T[aZ]&&(n?T.gap:T.gap||T.closer)){const n=await q(),r=await y(game,n),i=Z(n,T.who),s=Z(n,T.at),c=i&&Te(l(n),i[af],bj)
let u=!1,d=r?e(i)&&e(s)?c&&!c[b6]?"Move spent":null:"off the map":null
if(r&&!d){const a=await F(r,n,i,"toward",s,T.gap?T.gap+1:T.closer,1.5)
d=a?a.why||(a.to?function(t,a,n,r,i){const[,o,s,,c]=(l(t)?.[aV]?.[bl](e=>aq===e[bn])?.[bo]||"")[bp](b7),u=e({square:s}),d=e(a),f=u&&d&&(i?v(t):g(t))
if(!f||a.out||o!==a[af])return null
return!((i?x(i,u,d):Math.hypot(u[0]-d[0],u[1]-d[1]))*f<=Math.max(0,n)*(r?2:1)+(+c||0)+.75)||null}(n,{...i,square:S(a.to)},T.moveLimit,!0===t.extra_move,r)?"past their Move":await P(game,i[af],a.to):"no open square"):"no way closer",u=!d}if(u&&await A(i[af],je({Move:0})),H=we(n),!T.gap||!u&&r)r&&(T={...T,dropped:u,tell_them:"Not rolled, out of reach. "+(u?"Fight moved "+i[af]+" closer":T.who+" stays put: "+d)+(a?". The Attack is not spent: the player chooses on the card.":"; no attack this turn.")})
else{if(f&&!o&&!Ve(De(t,h),re[aM]))return{wait:!0}
T=await b({...k,reach_ok:!r,action_id:k.action_id+":2"})}}if(it(T.beat),T.report){const e=T.report
tt[aE]({title:e.title,value:[e.roll,e.damage,e.health][ab](Boolean)[aC](cC)})}const j=T.jobs||{}
j.revert&&await scripts.transform({character:j.revert,revert:!0}),j.slow&&await A(j.slow,je(fe)),j[b0]?.at[aa]&&rt({ground:[...Qe[b0]||[],{...j[b0],u:(await M())[a7]+3}],pos:Qe.pos||ve(await q())})
const N=T[aG]
if(ac===N?.[aJ]){const e=N.target,t=e.person||e[af],a=e[ag]?0:e[bi]?(await ye(game,e[bi]))?.hp:c(Z(await q(),t))??e.max
N.hit_for>=a&&pt(t,[N.who,N.id])}const C=s(t[ad])
return T[a4]&&Qe.far!==C?(rt({far:C}),Ye=ck):T[a4]?(rt({far:null}),T={...T,moved_too_far:!1,dropped:1,tell_them:(t[ad]||"They")+" is still past their Move: the attack is dropped, nothing was rolled or paid. Play goes on from where they stand."}):Qe.far&&rt({far:null}),a&&_(T[ah]),N?(Ze=T,Ye=aI,a?aI:T):T}async function Vt(){const t=await q(),a=(await M())[a7],n=Qe[b0][ab](e=>e.u>=a),r=ve(t),i=n[aa]&&await y(game,t),o=[]
for(const a of t[an]){const t=e({square:Qe.pos[a[af]]}),r=e(a)
if(!i||!t||!r||""+t==""+r)continue
const s=(await i.walk(T(t),T(r))).path[ax](1).map(e=>S([e.col+1,e[bH]+1]))
for(const e of n){const t=s[ab](t=>e.at[aj](t))[aa]
if(t)for(const n of e.e)o[aE]({mover:a[af],...a.of&&!a[bi]&&{of:a.of[af]},effect:n,spaces:t,made_by:e.by})}}if(!o[aa]||Ge(ne[aN].map(e=>e*o[aa]))){for(const e of o)try{_((await Je({field:e},aN))[ah])}catch(t){_(e.mover+": "+mt(t))}rt({ground:n[aa]?n:null,pos:n[aa]?r:null})}}async function Gt(e,a,n,r){const i=e=>A(a[af],je(e)),o={...e.x?.[aa]&&{targets:e.x},...e.l?.[aa]&&{leaps:e.l},...e.s0?.[aa]&&{spare:e.s0}}
if(aP===e.k){const t=await He({valor:me(e)})
return p[1]+=t.saves,t.xm&&rt({xm:1}),it(t.beat),_(t.said),null}if(e.batch&&ar!==e.k){const t=cp===e.k?aS:e.p||(e.reload?pe(e.set)[0]:"move"===e.k?bj:e.w?aS:bZ)
Te(l(await q()),a[af],t)?.[b6]||I(t+" already spent. Choose again.")}if(ac===e.k){const t=await Wt({attacker:a[af],technique:e.t,...e.dw&&{deathblow:!0},...e.d&&{defender:e.d},...e.to&&{rush_to:e.to},...e[cn]&&{rush_through:e[cn]},...o,saved:!0,action_id:e.id,...Qe.xm&&{extra_move:!0},...e.rk&&{attack_mod:e.rk,rk:e.rk},...e.em&&{extra_damage:e.em,em:e.em},...e.w&&{pip:e.p||aS}},!0)
return aI===t?aI:t[a4]?cc:t.dropped||t.countered?"interrupted":t[aR]?aR:null}if(ar===e.k){const t=await Je({user:a[af],technique:e.t,skill:e.s,target:e.o,...o})
return _(t[ah]),t[aG]?(Ze=t,aI):null}if(b2===e.k)return await $(a[af]),_(it(a[af]+co)),null
if("move"===e.k)return e.p&&bj!==e.p&&rt({xm:1}),await B(a[af],e.p||bj,e.cover?"▲ Cover":null,(e.cover?[]:["cover"])[bc](e.w||[])),_(it(e.cover?a[af]+" takes cover (+2 Defense until they move).":e.w?a[af]+" is no longer "+e.w+bP:a[af]+" moves.")),null
if(b1===e.k)return await Ot({...e,who:a[af]},k),null
if("clear"===e.k)return await B(a[af],e.p||aS,null,[e.w]),null
if(cs===e.k)return e.set[bj]&&rt({xm:1}),await i(e.set),e.reload&&(await _e(await C(),t=>t[bc]("reload:"+r+bx+s(e.reload))),p[1]++),null
if("weak"===e.k)return await He({timed:me({clear:a[af]})}),p[1]++,_(a[af]+"'s Weakens end."),null
if(cp===e.k){const t=await scripts.transform({character:a[af],technique:e.t})
return e.batch||await i({[e.p||aS]:-1}),_(t[ah]),null}if("escape"===e.k){const o=await scripts.challengeShift({actor:a[af],check:"athletic",attribute:cq,opponent:e.foe,opponent_attribute:cq,...e.bonus&&{modifier:e.bonus}})
if(_(o[ah]),o.success)return await n[bY]({valor:f(0,(n[aP]||0)-1)}),st({step:1,escaped:1,id:r}),Ye="escaped",_(a[af]+" gets away with their allies and loses 1 Valor. No XP for this fight: open the next scene near by, the foes still free to hunt them."),await Jt(),aI
await i(fe),t={...t,end_turn:!0}}return null}async function Ut(){rt({over:{t:i,f:(await q())[an][ab](e=>am===e[aJ]).map(e=>e[af])}})}async function Jt(){const e=()=>(et=se,{fight_over:!0,next_call:"Run Fight."}),t=async()=>(at=await Q({back:!0}),at?.[a8]||await Ut(),{fight_over:!0,closed:!0})
if(bs==typeof Qe[bd]&&"1"!==Qe[bd]){const t=[0,1,2,0]
if(!Ve(t,re[b4]))return e()
await scripts.sceneBonds({by:Ce,request:me({zone:Qe[bd],clear:!0})}),$e(t),rt({signal:null})}for(;;){const a=Qe[b4]||{},n=a.saw?a[cJ]?cJ:a.step?"rest":"award":"saw"
if(a.broken&&a.saw){const e=l(await q()),a=xe(e,aY)?.[bo]
return e&&await j({trackers:{[o]:null}}),await G(cw,null),await G("moves",null),nt({}),_("The fight broke off. Continue the scene. Once the crew is safe, run Rest and Recover with pause breather"+(a?" and pause_id "+a+"-rest.":bP)),t()}if(a.saw&&Qe.haul){const t=[0,6,48,4]
if(!Ve(t,1200))return e()
let a
$e(t)
try{const e=await scripts.loot({source:a1,...Qe.haul})
_(e[ah]),null!=e.roll&&(a="2d6 → "+e.roll+cC+e.beri.toLocaleString("en-US")+" Beri")}catch(e){if(!/already paid out|No crew ship and no player's character|No Ship called|crew purse is missing|recorded owner is missing/i[b5](e[bN]))throw e;/already paid out/i[b5](e[bN])||_("After fixing the purse, run Loot with source fight, key "+Qe.haul.key+" and foes "+Qe.haul.foes[aC](ba)+bP)}rt({haul:null,plunder:a})
continue}if(!Ve(n,re[n]||re[b4]))return e()
$e(n),"award"===n&&a.lost&&Xe&&(await G(bJ,Qe),p[1]++)
const r=await X({close:a})
if("saw"!==n&&cJ!==n||(We(n,r),p[1]+=(r.saves||0)-ne[n][1]),r[bv]?.[aa]){const e="Tell it this way at the close: "+r[bv][aC](". ")+bP
k[aj](e)||_(e)}_(r[ah])
const s=Qe.plunder
if(nt(r[b4]?{...Qe,close:r[b4]}:{}),!r[b4]){a.settled&&await j({people:be(a.settled.map(e=>[e,{side:aB}]))})
const e=r.victory_card,n=await q(),o=(e,t)=>xe(n[aX][bl](t=>t[af]===e),t)?.[bo],l=o("Quest log","Current season"),c=+/^Episode (\d+) of /.exec(o("Episode","This episode")||"")?.[1],u=l&&"Not set"!==l&&c
return u&&await L(game,"Episode review",{arc:l,episode:c,turn:i||0,place:n.place?.[af],source:a1}),{...await t(),victory_card:s&&e?{...e,children:[...e[cK],Ae("Loot",s)]}:e,...u&&{next_call:a6}}}if(r[aW])return e()}}})(t,{...a,game,spent:p})
return b}(t,a),card({attack_card:e,turns:t,hits:a,settlement:n,victory_card:r,player_turn:i,fight_over:o}){const s=e?.[aG],l=[]
for(const e of[(t||[])[ax](-6),a||[]])e[aa]&&l[aE]({type:"Facts",props:{items:e.map(e=>({label:(e[aM]||e.title)[ax](0,60),value:(e[aM]?e.plan||"acts":e[b6]||"-")[ax](0,160)}))}})
const c=(e,t,a,n,r)=>({type:"Button",props:{label:e,variant:"choice",...n},on:{press:{action:t,params:a,...!r&&n[aM]&&{confirm:{title:"Spend 3 Valor?",message:n[aM]}}}}})
if(n&&l[aE](Ae("Settlement offered",n.names[aC](ba)),we([c("End Fight","endFight",{},{turn:"I accept the settlement. End the fight."},1)])),s){const{valor_spent:t,pick:a,report:n}=e,r=ac===s[aJ],i=s.id
l[aE](Ae((r?"Missed by "+s.missed_by:"Hit by a margin of "+(s.missed_by-1))+(n?.roll?cC+n.roll:""),t))
const o=(r?s.crew:[""]).map(e=>{const n=a===e,r=t?"Used.":null!=a?n?"Chosen.":"Clear first.":""
return c(e?"Teamwork from "+e+": +3, their 3 Valor":"Determination: +5, 3 Valor",cI,{id:i,ally:e},{description:e?"Hit for "+s.hit_for+bP:"The hit misses you.",selected:n,disabled:!!r,reason:r,...n&&{meta:"#1",className:"ring-1 ring-amber-400"}})})
if(o[aa]){const e=!!t||null==a,n=e?{disabled:e,reason:t?"Used.":"Choose first."}:{}
o[aE](c("Clear",cI,{id:i},n),c("Play reaction",r?cx:bS,r?{id:i,ally:a||""}:{id:i},e?n:{turn:r?a+" spends 3 Valor on Teamwork: my attack on "+s.target[af]+" hits.":"I spend 3 Valor on Determination: the hit misses me."})),l[aE](we(o))}}const u=l[ab](Boolean)
return r?{...r,children:[r[cK][0],...u,...r[cK][ax](1)]}:u[aa]?(f=i?i+"'s turn":o?"The fight is over":"Fight",d=Ie({gap:cu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/13adf297-339b-473a-abc8-6dfcb4b78111",className:"relative self-center w-72 h-24 shrink-0 pt-6 text-center"},[Re("Fight","#5a3a1a","text-xs tracking-widest uppercase"),Re(f,"#2b1a0e","max-w-44 truncate text-xl font-serif font-bold italic")]),Ie({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[d][bc](u))):null
var d,f},actions:{endFight:{input:{},startsTurn:true,async run(e,{game,result:t}){const a=xe(l(await n(game)),aq),r=a?.[bo][bp](b7)[3]
r&&r===t[al]?.id||I("This offer has expired. Use the current Fight card.")
const i=await ge(game),o=cz+r
return i[aU]?.[bg]?.[aj](o)||await _e(i,e=>e[bc](o)),{...t,settlement:null,tell_them:null,gm:"The player accepted the settlement. Run Fight with no input to close it."}}},pick:{input:{id:{type:"string"},ally:{type:"string",optional:true}},run:({id:e,ally:t},a)=>De(a,e,t,!1)},determination:{input:{id:{type:"string",optional:true}},startsTurn:true,run:({id:e},t)=>De(t,e,"",!0)},teamwork:{input:{id:{type:"string",optional:true},ally:{type:"string"}},startsTurn:true,run:async({id:e,ally:t},a)=>(t||A(),De(a,e,t,!0))}}})

