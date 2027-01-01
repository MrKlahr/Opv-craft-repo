// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-7a9b6ca260de","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="attack",ac="filter",ad="attacker",af="name",ag="flunky",ah="tell_them",ai="isPlayer",aj="soldier",ak="includes",al="settlement",am="people",an="referenceId",ao="Start a Fight",ap="enemy",aq="Last player end",ar="boost",au="ally",av="end_turn",aw="fighters",ax="slice",ay="technique",az="operationAvailability",aA="defender",aB="neutral",aC="join",aD="count",aE="push",aF="number",aG="valor_offer",aH="square",aI="offer",aJ="startsWith",aK="turn",aL="field",aM="side",aN="fileTypeSlug",aO="valor",aP="reaction",aQ="refused",aR="Support",aS="entries",aT="scene_state",aU="fields",aV="run_again",aW="encounter",aX="trackers",aY="Fight ID",aZ="out_of_reach",a$="hidden",a_="monster",a0="targets",a1="fight",a2="break_off",a3="moved_too_far",a4=" (put their token back on ",a5="round",a6="blow",a7="master",a8=", ",a9="Fighters",ba="concat",bb="signal",bc="rush_through",bd="card_marks",bf="replace",bg="file",bh="Move",bi="current",bj="find",bk="some",bl="next_call",bm="label",bn="text",bo="split",bp="$name",bq="normal",br="string",bs="start",bu="conditions",bv="Flunkies standing",bw=":",bx="marks",bA="Cleared Flunkies",bB="npc_type",bC="Promoted",bD="dead",bE="standard",bF="stringify",bG="row",bH="now",bI="Effects",bJ="defense",bK="toLowerCase",bL="message",bM="every",bN="npcType",bO=".",bP="Rounds closed",bQ="handoff",bR="determination",bS="weather",bT="Run Do First.",bU="out of reach.",bV="details",bW=" ",bX="MOVE_BLOCKED",bY="update",bZ="Attack",b$="watching",b_="sensed",b0="ground",b1="swap",b2="defend",b3="close",b4="test",b5="value",b6="|",b7="spent",b8="down",b9="order",ca="done",cb="Moves used",cc="wait",cd="leaps",cf="Fight spot",cg="settlementSerial",ch="—",ci="character",cj="pending",ck="moved",cl="townsfolk",cm="Takedowns",cn="through",co=" Defends.",cp="transform",cq="dexterity",cr="away",cs="pips",cu="none",cv="starting_valor",cw="receipts",cx="teamwork",cy="forEach",cz="settled:",cA="rush_to",cB="todo",cC=" · ",cD="blocked",cE="stamina",cF="records",cG="$fileTypeSlug",cH="standing",cI="pick",cJ="bonds",cK="children"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aH]||"")
return t?[t[1][bo]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[b4](e)?6.56:/^km/i[b4](e)?.002:2
async function n(game){const e=JSON.parse(JSON[bF](await game.currentState.get())),n=e.map&&e.map.grid&&e.map.grid[aH]
return t=n&&n[b5]?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const i=e(n),o=e(r),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0,l=s>=2?a/s:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const i=e=>a7===e?2:1,o="Valor combat",s=e=>String(e??"")[bK](),l=e=>(e&&e[aX]||[])[bj](e=>e[af]===o),c=e=>{const t=e&&e[bV]||{},a=t.hp??t.HP,n=/^\s*(-?\d+)/.exec(a??"")
return aF==typeof a?a:n?+n[1]:null},u=e=>e?e[ai]?au:e[aM]||aB:aB,d=e=>Boolean(e)&&!e.out,f=Math.max,h=Math.min
function p(e){return e&&ch!==String(e).trim()?String(e)[bo](" | ").map(e=>e.trim())[ac](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[ax](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[b4](a),body:s(a[bf](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function m(e){const t=e.map(e=>e.of&&e.of[af]||e[bg]&&e[bg][af]||e[af])[ax](0,25)
return{label:("Defeated "+[...new Set(t)][aC](a8))[ax](0,80),enemies:t}}function g(e,t){const a=e=>t[bk](t=>s(e[af])===s(t[af])||s(e[af])[aJ](s(t[af])+bW)),n=e=>!e[bg]&&e.of&&(e.of[an]||e.of[af]),r=e[am][ac](a).map(n)[ac](Boolean)
return e=>a(e)||r[ak](n(e))}function w(t){for(const a of t[am])for(const n of t[am]){const t=a!==n&&a.distances?a.distances[n[af]]:null,i=e(a),o=e(n),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0
if(aF==typeof t&&s>=2)return r(t,a,n)/s}return null}async function y(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}const k=new WeakMap,b=(t,a,n)=>(t.terrain[bj](t=>n(t)&&(t=>{let a=k.get(t)
if(!a){k.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[bo](bw).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a})(t).has(a[0]+","+a[1]))||{})[af],_=(e,t)=>b(e,t,e=>/costs double/i[b4](e.note)),v=e=>{const t=e.map&&e.map.grid&&e.map.grid[aH]
return t&&t[b5]?t[b5]/a(t.unit):w(e)},x=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},S=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],T=e=>({col:e[0]-1,row:e[1]-1}),j=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),M=(t,a,n,r)=>{const i=a[am][bj](t=>t!==n&&t[aH]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":((e,t)=>b(e,t,e=>"impassable"===e.kind||cD===e.movement))(t,r)||(i?i[af]+" stands on "+S(r):"")}
function F(t,a,n,r,i,o,s){const l=e(n),c=e(i),u=v(a),d=l&&c&&j(l,c),f=Math.floor(s/u),h=[]
if(!t||!d||!u||cr!==r&&d*u<=s)return null
if(cr===r)h[aE]([0,1].map(e=>l[e]+Math[a5]((l[e]-c[e])/d*Math.max(1,Math.floor(o/u)))))
else for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++)Math.hypot(e,t)*u<=s&&h[aE]([c[0]+e,c[1]+t])
return async function(t,a,n,r,i){const o=e(n),s=v(a),l=i/s+1e-6,c=e=>!M(t,a,n,e)
let u=r[aa]?M(t,a,n,r[0]):"",d=null
for(const e of r[ac](c)[ax](0,4)){const a=await t.walk(T(o),T(e)),n=a.path.map(e=>[e.col+1,e[bG]+1])
if(!a.reachable){u=S(e)+" is cut off by walls or solid ground"
continue}let r=0,f=o,h=0,p=o
for(const e of n[ax](1)){if(r>l)break
const a=p,n=e.map((e,t)=>e-a[t]),o=Math.max(...n.map(Math.abs))
for(let e=1;e<=o;e++){const d=a.map((t,a)=>Math[a5](t+n[a]*e/o)),m=_(t,d),g=x(t,p,d)*(m?2:1)
if(!r&&g>l&&(u="the next square costs "+Math[a5](g*s)+" spaces"+(m?" ("+m+" cost double)":"")+", more than "+i),r+=g,r>l)break
p=d,c(d)&&(f=d,h=r)}}if(r<=l)return{to:e,n:Math[a5](r*s)}
d=d||String(f)!==String(o)&&{to:f,n:Math[a5](h*s),short:1}}return d||{why:u||"no open square in reach"}}(t,a,n,h.sort((e,t)=>j(e,l)-j(t,l)),o)}async function P(game,e,t,a){const r={...a},i=r[aX]&&r[aX][o]||l(await n(game)),c=i&&i[aU][bj](e=>a9===e[bm]),u=c&&c[aS][bj](t=>t.ref&&s(t.ref[af])===s(e)),d=u&&u[aU][bj](e=>bI===e[bm])
if(d&&/▲ ?cover/i[b4](d[bn]||"")){const{name:e,...t}=i
r[aX]={...r[aX],[o]:{...t,fields:i[aU].map(e=>e!==c?e:{...e,entries:e[aS].map(e=>e!==u?e:{...e,fields:e[aU].map(e=>e!==d?e:{...e,text:p(e[bn])[ac](e=>!/^▲ ?cover/i[b4](e.raw)).map(e=>e.raw)[aC](" | ")||ch})})})}}}try{return await game.currentState.update({...r,people:{[e]:{to:T(t)}}}),null}catch(e){if(e&&bX===e.code)return String(e[bL]||cD)
throw e}}const q=(e,t)=>(e&&e.skill_files||[])[ba](e&&e.flaw_files||[]).flatMap(e=>(e&&e.tr||[])[ac](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),N=e=>!!e&&aF==typeof e.hp&&e.hp<=(e=>e&&(e[aO]||0)>=2&&q(e,"falls")[bk](e=>"stand"===e.does)?-(e.health_increment||Math.ceil((e.max_hp||0)/5)):0)(e),C=(e,t)=>e[ac](e=>e.does===t).reduce((e,t)=>e+t.n,0),I=(e,t)=>Boolean(t)&&((e&&e[aT]||{})[bd]||[])[ak]("roll:"+t)
function R(e){throw new Error(e)}function A(){R("This roll can't be changed any more.")}const B="Script Memory",E=async(game,e)=>await game.files(B).get(B)||(e?await game.files(B).create({name:B,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),O=async(game,e,t)=>{const a=await E(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bF](n))}
async function $(game,e,t,a){const n=await E(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[bY]({[e]:r})}const D=(game,e)=>O(game,bx,e),L=(game,e,t)=>$(game,bx,e,t),W=(game,e)=>O(game,"jobs",e),V=(game,e,t)=>$(game,"jobs",e,t),G=e=>e.place?.[bg]?.[an]||e.place?.[af]||JSON[bF](e.travel||null),U=e=>e?.[aU][bj](e=>aY===e[bm])?.[bn]||"legacy"
async function J(game,e,t){const a=await D(game,bA)
return a?.place===G(e)&&a[a1]===U(t)?a.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const H=e=>s(e[af])[bf](/ \d+$/,""),z=(e,t)=>s(e[af])===s(t[af])||e[aD]>1&&H(e)===H(t)
function K(e,t){return t.map(t=>JSON[bF]([G(e),e.time,e.purpose,e[am][ac](e=>z(t,e)).map(e=>[e[af],(e[bg]||e.of)?.[an],e[aM],!!e[ai],"unseen"===e[a$]?.how]).sort()]))}const Q=e=>scripts.fightRoster({...e,by:Ce}),X=e=>scripts.fightBoost({...e,by:Ce}),Y=(e,t)=>e[am][bj](e=>s(e[af])===s(t)),Z=(e,t)=>e[am][bj](e=>e[af]===t)
function ee(e,{d:t,x:a=[],l:n=[],through:r=[]}){const i=[t,...a,...n,...r][ac](Boolean).map(t=>e[am][bj](e=>e[af]===t))
return i[bM](Boolean)&&i.map(e=>[e[bg]?.[an],e.of?.[an],e[aM],e[aH]][aC](b6))[aC](";")}const te=(()=>{const e=[ag,aj,"swarm","summon"],t={hp:{character:{value:"hp",max:"max_hp"}},valor:{character:{value:aO,max:"max_valor"}},stamina:{character:{value:cE,max:"max_stamina"}}}
function a(e,t,a){const n=(e,t=1)=>({kind:aD,label:e,value:t,min:0,max:t,tone:"good",display:cs}),r=[n(bZ,i(e)),n(bh)]
return ag!==e&&r[aE](n(aR,t||1)),r[aE]({kind:bn,label:bI,text:a?"▼ Surprised · 1 rds":ch}),r}const r=[[1,"Hired Thug",ag],[2,"Bandit",ag],[2,"Pirate Deckhand",ag],[2,"Town Guard",ag],[4,"Dockside Brute",aj],[4,"Smuggler",ag],[4,"Street Brawler",aj],[5,"Bounty Hunter",aj],[5,"Castle Guard",ag],[5,"Pirate Raider",ag],[6,"Guard Captain",aj],[6,"Gunslinger",aj],[6,"Hired Blade",ag],[6,"Pirate Gunner",ag],[6,"Wandering Swordsman",aj],[7,"Martial Artist",aj],[7,"Ninja",aj],[8,"Slave Catcher",ag],[9,"Fish-Man Brawler",aj],[9,"Mercenary Sniper",aj],[9,"Pirate Officer",aj],[10,"Seasoned Pirate",ag],[10,"Wandering Samurai",aj],[11,"Assassin",aj],[12,"New World Pirate",ag],[13,"Veteran Bounty Hunter",aj],[13,"Veteran Enforcer",ag],[14,"Elite Ninja",aj],[14,"Royal Knight",aj],[18,"Ronin Master",aj]]
function c(e,t){const a=ag===t||"swarm"===t,n=r[ac](e=>ag===e[2]===a),i=n[ac](t=>t[0]<=e+(a?0:1))
return(i[aa]?i:n).sort((t,a)=>Math.abs(t[0]-e)-Math.abs(a[0]-e)||a[0]-t[0])[ax](0,2)}const u=e=>((e[aX]||[])[bj](e=>"Party"===e[af])?.[aU]||[])[ac](e=>cF===e.kind&&"Player faction"!==e[bm]).flatMap(e=>e[aS]||[]).map(e=>String(e.ref?.[af]||"")[bK]())[ac](Boolean),d=(e,t,a=t[bg]?.[af])=>[t[af],a][bk](t=>t&&e[ak](String(t)[bK]())),f=(e,t)=>{const a=s(t),n=e[am]||[]
return n[bj](e=>s(e[af])===a)||n[bj](e=>s(e[af])[aJ](a+bW)&&/^\d+$/[b4](e[af][ax](a[aa]+1)))||n[bj](e=>s(e[af])[aJ](a+bW))}
async function h(game,e,t,a){if(!t||t[ai]||au===t[aM]||ap===t[aM])return!1
const n=d(u(e),t,a)?au:ap
return await game.currentState.update({people:{[t[af]]:{side:n}}}),t[aM]=n,ap===n}async function p(game,e,t){const a=f(e,t)
if(!a||!a[bg]||"npc"!==a[bg][aN])return null
let n
try{const e=await game.files("NPC").get(a[bg])
n=e?.[a_]&&await game.files("Monster").get(e[a_])}catch(e){}return(n||await game.files("Monster").get(a[af]))?.[bp]||"Townsfolk"}const m=e=>Boolean(e.map?.grid&&!e.map.isParentMap),g=async(game,e)=>e[aH]&&m(await n(game))?{at:/^[A-Z]+\d+/.exec(e[aH])[0]}:null
async function w(game,e,t,a,n,r,i){if(!m(e))return!1
const o=u(e),s=i||(d(o,{name:t},a[bp])?au:ap),l=(e[am]||[])[bj](e=>!e.out&&e[aH]&&(e[ai]?au:e[aM])===s)
return await game.currentState.update({arrive:[{...n||r>1&&ag===a[bB]&&a_===a[cG]?{name:t,of:a}:{file:a},side:s,...l?{at:{beside:l[af]}}:{}}]}),!0}const y=(e,t)=>ag!==e[bB]||!t?.[bV]?.leader&&"npc"!==t?.[bg]?.[aN]?e[bB]||bq:aj
async function k(game,e,t,a,n){const r=await g(game,e),i=e[bg][an],o=(await D(game,"Wounds")||{})[i],s=o&&o.at==G(n)?o.hp:null,l=ag===t[bB]?function(e,t){const a=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e.level+(e.stat_mods?.max_health||0))/2)
return{leader:a,hp:t??a}}(t,s):null!=s?{hp:s}:null
await game.currentState.update({leave:[e[af]]}),await game.currentState.update({arrive:[{name:e[af],of:t,side:e[aM]||ap,...e.area&&!r?{area:e.area}:{},...r,...e[a$]?{hidden:e[a$]}:{},...l&&{details:l}}]}),await L(game,bC,{...await D(game,bC)||{},[e[af]]:{id:i}}),a[aE](e[af]+" fights as one "+t[bp]+(e[aH]&&!r?a4+e[aH]+")":"")+". Do First brings them back by their NPC file after the fight.")}return{troopFor:c,canJoin(e,t){const a=Y(e,t)||{name:t}
return au===a[aM]||ap===a[aM]||d(u(e),a)},async run({fighters:r,encounter:i,close_start:b,orders:_,ambushed:v,requested:x},{game,T0:S,used:T}){const j=game.currentTurn,M=()=>n(game),F=e=>he(game,e)
let P=await M()
const N=await W(game,ao),I=e=>s(e[af]),A=({name:e,of:t,count:a})=>({name:e,...t&&{of:t},...a&&{count:a}}),B=N?N.f[ac](e=>P[am][bk](t=>z(e,t))):[],E=N&&B[aa]<N.f[aa],O=N&&(!r||x&&x===N.requested||r[aa]===B[aa]&&r[bM](e=>B[bk](t=>I(t)===I(e)))),$=O?N.r:null
O&&(i=null,r=B,_||=N.o,v||=N.a)
const L=O&&N[b$],G=L||function(e,t=[]){const a=u(e),n=e=>t[bk](t=>t.turned&&t[af]===e[af])
return e[am][bk](e=>!(ap!==e[aM]||e.out||e[a$]&&b_!==e[a$].how||n(e)))?e[am][ac](e=>!e[ai]&&au!==e[aM]&&(ap!==e[aM]||n(e))&&!d(a,e)).map(e=>s(e[af])):[]}(P,N?.r)
if(!L&&G[aa]){r=r?.[ac](e=>!G[ak](s(f(P,e[af])?.[af])))
const e={}
for(const t of P[am])ap===t[aM]&&G[ak](s(t[af]))&&(e[t[af]]={side:aB},t[aM]=aB)
pe(e)[aa]&&await F({people:e})}if(v&&!["party","foes"][ak](s(v))&&R("ambushed is party or foes: the side caught by surprise"+ie),i||r?.[aa]||R("Set sides with update(), then run Fight with no input."),r?.[aa]>12&&R("The Fighters table holds at most 12 rows. Group Flunkies as {name: <token>, of: <Monster>, count: <number>}."),(!$||E)&&!i){const e=u(P)
r[bk](t=>{const a=f(P,t[af])
return a?!(a.out||a[ai]||au===a[aM]||ap!==a[aM]&&d(e,a)):t.of&&m(P)&&!e[ak](s(t[af]))})||R('Nothing was started: no one in fighters is a foe. Set side: "enemy" with update(), then run Fight.')}let U=[],H=[0,0,0],X=!1
if(!$){const e=i&&(i.level||(await we(game))?.level||1),t=await Q({...i&&{encounter:{...i,level:e,close:!!b,...i.faction?{}:{generic:c(e,ag)[0][1]}}},...b&&{close_start:b},...r&&{fighters:r.map(A)}})
H=t[b7],r=t[aw]||r,U=t.notes,X=t.spread,P=await M()}const Y=[]
for(const e of r){const t=s(e[af])
Y[ak](t)&&R(e[af]+" is named twice. Each fighter and each Flunky group gets one entry."),Y[aE](t)}const Z=e=>(e>=0?"+":"")+e,ee=()=>de.map(e=>bW+e)[aC](""),te=()=>Date[bH]()-S>1500,ae=(e,t)=>(e[bj](e=>I(e)===I(t))||{count:0})[aD]??1,ne=N&&(O||N.n===j)?N.r[ac](e=>ae(r,e)===ae(N.f,e)):[],re=ne.map(e=>({...e,npcType:e[bN]||bq,count:e[aD]||1,valor:e[aO]??"?"})),se=re.map(I),le=r[ac](e=>!se[ak](I(e))),ce=le.findIndex(e=>e[aD]>1),ue=le[ax](0,te()?1:ce+1||12),de=[...U,...X?["The foes spread from the clump. The party holds its position."]:[]]
let fe=0
for(const e of ue)e.of||(e.of=await p(game,P,e[af])||void 0)
const me=ue.map(e=>e.of||f(P,e[af])?.[bg]?.[af]||e[af]),ge=me[aa]?await game.files("Character").getMany(me):[],ke=me[ac]((e,t)=>!ge[t]),be=ke[aa]?await game.files("Monster").getMany(ke):[],_e=e=>ge[e]||be[ke.indexOf(me[e])],ve=me[bj]((e,t)=>!_e(t))
var xe
ve&&R("No Character or Monster file called "+(xe=ve)+(/^marine$/i[b4](xe)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+xe+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'))
const Te=[]
for(const e of r[ac](e=>!f(P,e[af]))){const t=ue.indexOf(e),a=e.of||e[af],n=m(P)&&(t>=0&&_e(t)||await ye(game,a)||await game.files("Monster").get(a))
n?(await w(game,P,e[af],n,e.of,e[aD]),P=await M()):Te[aE](e[af])}Te[aa]&&R("Not in the scene: "+Te[aC](a8)+ie+" Bring each one in with update() (arrive) and place their token. Then run Fight again.")
const je=ue[ce],Me=je&&_e(ce)
ag===Me?.[bB]&&a_===Me[cG]&&(await async function(game,e,t,a,n,r,i){const o=l(e),s=o?await J(game,e,o):[],c=t[aD],u=await(async e=>{const t=await Q({group:e})
return H=H.map((e,a)=>e+(t[b7]?.[a]||0)),t})({name:t[af],of:a[bp],count:c,room:24,others:r,fallen:s.map(e=>e[af])})
return u[cH]<c&&i[aE](t[af]+" has "+u[cH]+" of "+c+" requested Flunkies standing."),t[af]=u[af],t[aD]=Math.max(1,u[cH]),u.arrived}(game,P,je,Me,0,r[ac](e=>e!==je).map(I),de),P=await M())
const Fe=ue[ac]((e,t)=>!function(e,t,a,n){if(bD===t[az]||bD===t.vital_status)throw new Error(n[af]+" is dead and cannot fight.")
if(n.of||aF!=typeof t.hp||t.hp>0)return!0
if(a?.[ai]||d(u(e),n,t[bp]))throw new Error(t[bp]+" is down ("+t.hp+"/"+t.max_hp+" Health). Tell the player they need rest first.")
return!1}(P,_e(t),f(P,e[af]),e))
if(Fe[aa]){r=r[ac](e=>!Fe[ak](e))
const e={}
for(const t of Fe){const a=f(P,t[af])
e[a[af]]={out:a.out||b8},de[aE](t[af]+" is still down.")}await F({people:e})}for(let t=0;t<ue[aa];t++){if(re[ne[aa]]&&(T()+H[0]>14||te())){ue[aa]=t
break}const a=ue[t]
if(Fe[ak](a))continue
const n=_e(t),r=y(n,f(P,a[af])),i=+n.initiative||0,o=await game.roll("1d10"+Z(i),{reason:a[af]+" initiative",kind:"chance",show:cu}),s=!!ge[t]&&!a.of&&!e[ak](r)
s&&aF==typeof n[aO]&&n[aO]!==(n[cv]||0)&&await n[bY]({valor:n[cv]||0})
const l=f(P,a[af]),c=l?{...l}:null,u=await h(game,P,c,n[bp])
if(c&&!c[ai]&&a.of&&"npc"===c[bg]?.[aN]&&I(c)===I(a))await k(game,c,n,de,P)
else if(c&&!c[ai]&&!c[bg]&&!c.of&&I(c)===I(a)){const e=await g(game,c)
await F({leave:[c[af]]})
const t={name:c[af],of:n,side:c[aM]||ap,...c.area&&!e&&{area:c.area},...e,...c.what&&{what:c.what},...c[bV]&&pe(c[bV])[aa]&&{details:c[bV]},...c[a$]&&{hidden:c[a$]}}
await F({arrive:[t]}),de[aE](c[af]+" now stands in the scene as one "+n[bp]+(c[aH]&&!e?a4+c[aH]+")":"")+bO)}const d=n.skill_files?.[bk](e=>"danger-sense"===e?.key)&&{ds:1}
re[aE]({...d,lv:n.level||1,side:c?c[ai]?au:c[aM]||"":"",name:a[af],score:o.total,npcType:r,count:a[aD]||1,sup:1+C(q(n,aK),"support"),valor:s?a7===r?a7:bq:"",...u&&{turned:1}})}if(le[aa]>ue[aa])return O&&(x=N.requested),await V(game,ao,{f:r.map(A),r:re,stamp:K(await M(),r),watching:G,n:j,requested:x,o:_,a:v}),{spent:H,run_again:!0,tell_them:"Initiative so far: "+re.map(e=>e[af]+bW+e.score)[aC](a8)+bO+ee()}
N&&await V(game,ao,null)
const Pe=await D(game,bC)||{}
for(const e of re)ag!==e[bN]||Pe[e[af]]||(fe+=e[aD]||1)
if(re.sort((e,t)=>t.score-e.score),!re[bk](e=>ap===e[aM]))return{spent:H,stopped:!0,tell_them:"No standing foe. Play the scene."}
const qe=re[ac](e=>e.turned).map(oe)
for(const e of P[aX]){if(!Se(e))continue
const{name:t,...a}=e,n=e[aU][ac](e=>b9!==e.kind)
await F({trackers:{[e[af]]:n[aa]?{...a,fields:n}:null}}),de[aE](e[af]+" gave up its turn order to this fight"+(n[aa]?"; its other fields stay.":" and ended."))}const Ne=s(v),Ce=e=>"party"===Ne?au===e[aM]:"foes"===Ne&&au!==e[aM],Ie=e=>re[ac](t=>Ce(t)&&!t.ds===e).map(oe),Re=Ie(!1),Ae=Ie(!0)
Ae[aa]&&de[aE]("Surprised in round 1 (-2 Defense): "+Ae[aC](a8)+bO),Re[aa]&&de[aE]("Danger Sense: "+Re[aC](a8)+" saw it coming and "+(Re[aa]>1?"are":"is")+" not Surprised."),await F({trackers:{[o]:{lasts:"game",fields:[{kind:b9,label:"Turn order",show:["hp",cE,aO],types:[ci,a_],sources:t,entries:re.map(e=>({name:e[af],score:e.score})),round:1},{kind:aD,label:bv,value:fe,min:0,display:aF},{kind:cF,label:a9,each:a(bq),entries:re.map(e=>({ref:{name:e[af]},fields:a(e[bN],e.sup,Ce(e)&&!e.ds)}))},{kind:aD,label:bP,value:0,min:0,display:aF,hidden:!0},{kind:"list",label:"Valor holders",hidden:!0,items:re[ac](e=>e[aO]&&!("?"===e[aO]&&(ag===e[bN]||e[aD]>1)))[ax](0,16).map(e=>({text:e[af],state:ca,...a7===e[aO]&&{note:a7}}))},{kind:"list",label:cb,hidden:!0,items:[]},{kind:bn,label:aY,text:"fight-"+j,hidden:!0}]}}}),_?.[aa]&&de[aE](...(await scripts.challengeShift({orders:{list:_,rows:re.map(e=>({name:e[af],side:e[aM]})),id:"fight-"+j}})).notes)
const Be=(e,t)=>re[ac](a=>a[aM]===e&&aF==typeof a.lv&&(!t||t[ak](s(a[af])))).sort((e,t)=>t.lv-e.lv)[0],Ee=u(P),Oe=P[am][ac](e=>e[ai]).map(e=>s(e[af])),$e=Ee[aa]&&Be(au,[...Ee,...Oe])||Be(au),De=Be(ap),Le=P[am][ac](e=>!e.out&&!e[ai]&&!r[bk](t=>z(t,e)))[ax](0,6).map(e=>e[af]+(e[aM]?" ("+e[aM]+")":"")),We=$e&&De&&De.lv-$e.lv>=5?De[af]+" is level "+De.lv+"; the party's best is level "+$e.lv+". Before the first turn, tell the player in one line of out-of-character table talk that escape is their way out (Escape the fight on their turn card); no character says a level. "+De[af]+" does not kill at this meeting: how they spare follows their personality.":null
return{spent:H,tell_them:"Initiative: "+re.map(e=>e[af]+(ag===e[bN]&&e[aD]>1?" (group of "+e[aD]+")":"")+bW+e.score)[aC](a8)+bO+(qe[aa]?bW+qe[aC](" and ")+" now "+(qe[aa]>1?"fight as foes":"fights as a foe")+bO:"")+(We?" Out of their league: "+We:"")+ee(),watching:G,ambush:v?1:null,not_fighting:Le[aa]?Le:null}}}})(),ae=[20,30,100,40],ne={turn:[5,4,18,1],boost:[2,3,7,3],row:[0,0,0,0],start:[3,6,14,7],join:[6,2,14,1],saw:[0,8,40,0],bonds:[0,9,12,0],award:[6,12,40,2],rest:[6,12,40,0],field:[6,12,20,12]},re={turn:1400,act:2200,saw:1600,bonds:1400,close:2400},ie=". Nothing was rolled.",oe=e=>e[af],se="Run Fight again.",le=" not applied",ce=le+". Send it again with the next Fight call.",ue="Write what is still untold as story text first. Then run playerTurn once now, even if it failed earlier. Wait for the player.",de="Only after that text run playerTurn: it opens the card.",fe={Attack:0,Move:0,Support:0},he=(game,e)=>game.currentState.update(e),pe=Object.keys,me=JSON.stringify,ge=e=>({type:"Actions",props:{align:"stretch"},children:e}),we=game=>game.playerCharacter(),ye=(game,e)=>game.files("Character").get(e),ke=e=>(e?.[aT]?.[bd]||[])[ac](e=>e[aJ]("act:")),be=Object.fromEntries,_e=(e,t,a=e[aT]||{})=>e[bY]({scene_state:{...a,card_marks:t(a[bd]||[])}}),ve=e=>be(e[am][ac](e=>e[aH]).map(e=>[e[af],e[aH]])),xe=(e,t)=>e?.[aU][bj](e=>e[bm]===t),Se=e=>e?.[aU][bj](e=>b9===e.kind),Te=(e,t,a)=>xe(e,a9)?.[aS]?.[bj](e=>e.ref&&s(e.ref[af])===s(t))?.[aU]?.[bj](e=>e[bm]===a),je=e=>t=>t.map(t=>aD===t.kind&&t[bm] in e?{...t,value:-1===e[t[bm]]?f(0,(t[b5]||0)-1):e[t[bm]]}:t),Me=(e,t)=>a=>a.map(a=>{if(bn!==a.kind||bI!==a[bm])return a
const n=p(a[bn]).map(e=>e.raw)[ac](e=>!t?.[bk](t=>s(e)[bf](/^[▲▼]\s*/,"")[aJ](t)))
return e&&!n[bk](t=>s(t)===s(e))&&n[aE](e),{...a,text:n[aa]?n[aC](" | "):ch}}),Fe=e=>e.out||(c(e)??1)<=0,Pe=(e,t)=>e[am][ac](e=>!e[ai]&&ap===e[aM]&&t(e)),qe=async(game,e,t)=>t[ba]((await J(game,e,l(e)))[ac](e=>ap===e[aM]))
async function Ne(game,e,t){const a=g(e,t[aS]),n=Pe(e,a)
if(n[bM](Fe)){const t=await qe(game,e,n)
if(t[aa])return{won:t}}const r=e[am][ac](e=>(e[ai]||au===e[aM])&&a(e)),i=r[ac](e=>!Fe(e))
if(i[aa]&&i[bM](e=>e[ai])){const e=await we(game)
if(e&&N(e))return{lost:!0}}return i[aa]?null:r[aa]?{lost:!0}:{empty:!0}}const Ce="f5x",Ie=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Re=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ae=(e,t)=>Re({gap:cu},[Ie(e,"#fcd34d","font-serif font-bold"),t?Ie(t,"#d9c9a3","text-sm"):null]),Be=e=>/\bpirates$/i[b4]((e=>String(e||"").trim()[bf](/ +\d+$/,""))(e))
function Ee(e){const t=l(e),a=Se(t)
return a&&U(t)+bw+a[a5]+bw+a[bi]}async function Oe(game,e,t){const a=l(e),n=Se(a)
if(!t[cj]||!t[aP]||null==t[cc]||!n)return
const[r,i]=(xe(a,aq)?.[bn]||"")[bo](b6),o=U(a),s=parseInt(t.key?.[ax](o[aa]+1))
if(r!=t[cc]&&(r||1!==s||null!=(t[bQ]??t.cardReply)))return
if(!n[aS][bk](e=>e[af]===i)||ap!==Z(e,i)?.[aM]||xe(a,bP)?.[b5]!==s-1||t.key!==o+bw+s+bw+i||!t[aP][aJ](o+":R"+s+bw+i+bw))return
const c=(await O(game,a1,cw))?.[0]
return c?.[bn]==="id:"+t[aP]&&ca===c.state?{current:i,round:s}:void 0}async function $e({game,result:e},t,a,r){const i=e.attack_card,o=i?.[aG],s=await we(game)
o&&s&&!i.valor_spent&&!I(s,o.id)||A()
const l=t=>({...e,attack_card:{...i,pick:null,...t}})
if(null!=i.at||null!=t){const e=await n(game),c=e[am][bj](e=>e[ai]&&e[af]===o.who),f=await O(game,a1,bH)
if(t&&t===o.id&&f?.[aP]===t&&i.at&&c?.[bg]?.[an]===s.$referenceId&&bD!==s[az]||A(),i.at===Ee(e)||bJ===o[aM]&&i.at===f.key&&await Oe(game,e,f)||A(),!r&&null==a)return null==i[cI]&&A(),l();(r?i[cI]===a:null==i[cI])&&(a?o.crew[ak](a):bJ===o[aM])||A()
const h=a?await ye(game,a):s
if(h?.[aO]>=3||R("Needs 3 Valor."),(bD===h[az]||a&&!((e,t)=>aB===u(t)?[]:e[am][ac](e=>e!==t&&d(e)&&u(e)===u(t)))(e,c)[bk](e=>e[bg]?.[an]===h.$referenceId))&&A(),a){const t=o.target,a=Z(e,t[af])
d(a)&&(ci===a[bg]?.[aN]?(await ye(game,a[bg]))?.$id:null)===t[bg]||A()}if(!r)return l({pick:a})}return l({valor_spent:(await Q({spend:{offer:o,how:a?cx:bR,...a&&{ally:a}}}))[bn]})}export default defineScript({visibility:"player",description:"Use {} for saved choices and run_again. Follow next_call first. On player_turn alone follow tell_them. No helpers. Chat uses attack, boost, join or end_turn. Send settlement before end_turn.",beforeNarrationTrigger:"After Do First, use {} when a card asks for Fight, also run for attacks, ongoing fights or surrender.",input:{fighters:{type:"array",optional:true,description:"Scene sides default. Groups: of, count. Marines: of Marine Sentry.",items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}}},encounter:{type:"object",optional:true,description:"Faction or troops; give entry square or area.",properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1,maximum:24},level:{type:"integer",optional:true,minimum:1},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,description:"Ally orders: attack <foe>, protect <name>, hold.",items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true,description:"Surprised side, party or foes."},close_start:{type:"boolean",optional:true,description:"Start within 8 m."},join:{type:"object",optional:true,description:"A new arrival, or a bystander who comes in: give their side.",properties:{name:{type:"string"},side:{type:"string",optional:true,enum:["ally","enemy"]},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}},attack:{type:"object",optional:true,description:"Chat only. Standing foe starts fight; foe attacking player alone rolls once.",properties:{attacker:{type:"string",optional:true,description:"Current actor or player outside combat."},technique:{type:"string"},defender:{type:"string",optional:true},deathblow:{type:"boolean",optional:true,description:"Explicit intent to kill only."},targets:{type:"array",optional:true,items:{type:"string"}},defense:{type:"string",optional:true,enum:["standard","dodge","resolute","muscle","aura","intuition"]},leaps:{type:"array",optional:true,items:{type:"string"},description:"Chain leaps after defender."},rush_to:{type:"string",optional:true,description:"Landing square; omit to land beyond defender."},rush_through:{type:"array",items:{type:"string"},optional:true,description:"Off-grid Rush foes."},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true}}},boost:{type:"object",optional:true,description:"Chat Boost, Healing, Barrier or active Skill.",properties:{user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},accept:{type:"boolean",optional:true}}},end_turn:{type:"boolean",optional:true,description:"Player ends turn in chat."},settlement:{type:"array",optional:true,items:{type:"string"},description:"All standing foes offering terms; [] to refuse."},break_off:{type:"string",optional:true,description:"Reason for a draw."},field:{type:"object",optional:true,description:"Terrain or storm; outside combat, effect only.",properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true,minimum:0},abundance:{type:"integer",optional:true,minimum:1,maximum:10},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(t,a)=>async function(t,a){const r=a.game,i=r.currentState,p=[0,0,0],k=new Map,game={currentState:{get:()=>i.get(),turnOrder:()=>i.turnOrder(),update:(...e)=>(p[0]++,i[bY](...e))},files:e=>{const t=r.files(e)
return{get:async(a,n)=>{const r=!n&&a&&e+b6+(a[an]||a.slug||a[af]||a),i=r&&k.get(r)
if(i)return i
p[1]++
const o=await t.get(a,n)
return r&&o&&k.set(r,o),o},getMany:(e,...a)=>(p[1]+=(e||[])[aa]||1,t.getMany(e,...a)),create:(...e)=>t.create(...e)}},roll:(...e)=>(p[2]++,r.roll(...e)),playerCharacter:async()=>{const e=k.get("pc")||(p[1]++,await r.playerCharacter())
return e&&k.set("pc",e),e},currentLocation:()=>(p[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},b=await(async(t,{game,spent:a})=>{const r=Date[bH](),i=game.currentTurn,p=[0,0,0,0],k=[],b=[],_=(...e)=>k[aE](...e),j=e=>he(game,e),M=()=>game.currentState.turnOrder(),q=()=>n(game),C=()=>we(game),A=async(e,t)=>{const a=l(await q())
if(!a)return
const{name:n,...r}=a
await j({trackers:{[o]:{...r,fields:a[aU].map(a=>a9!==a[bm]?a:{...a,entries:a[aS].map(a=>a.ref&&s(a.ref[af])===s(e)?{...a,fields:t(a[aU])}:a)})}}})},B=(e,t,a,n)=>A(e,e=>Me(a,n)(je({[t]:-1})(e))),D=e=>B(e,bZ,"▲ Defending"),G=(e,t)=>$(game,a1,e,t)
let J=!1,H=0
const ge=e=>16-(xe(l(e),cb)?.items?.[aa]??16),Ie=e=>H>0&&{turn:[5,2,16,1],boost:[2,2,6,3]}[e]||ne[e]||e,Re=(e,t,a)=>[e+3,e+(H>e?3:4),e+13,e+2].map((n,r)=>n+(t||0)*[5,5,14,3][r]+(a?e*[0,1,2,1][r]:0)),$e=(e,t)=>Re(1+(e[a0]||[])[aa]+(e[cd]||[])[aa]+(e.with||[])[aa],t,e.deathblow),De=e=>{bG!==e&&(J=!0),Ie(e)[cy]((e,t)=>{p[t]+=e})},Le=[],We=(e,t)=>{const a=Ie(e),n=t?.[b7]
p[1]+=n?.[3]||0,t?.fired&&Le[aE](...t.fired),aK!==e&&ar!==e||H--,n&&[0,2,3][cy]((e,t)=>{p[e]+=n[t]-a[e]})},Ve=(e,t)=>(!J||Ie(e)[bM]((e,t)=>p[t]+(1===t?0:a[t?t-1:0])+e<=ae[t]))&&Date[bH]()-r<t
function Ge(e,t=re.act){return!!Ve(e,t)||(et=se,!1)}const Ue=(e,t)=>async(a,n=t)=>{De(n)
const r=await e(a)
return We(n,r),ar===n&&r.action_spent&&it(r[ah][ax](0,160)),r},Je=Ue(X,ar),He=Ue(e=>scripts.fightMoves({...e,by:Ce}),bG),{rounds:ze=[],...Ke}=await O(game,a1,bH)||{}
let Qe=Ke,Xe=!!ze[aa],Ye=null,Ze=null,et=null,tt=[],at=null
p[2]+=2
const nt=e=>{Qe=e,Xe=!0},rt=e=>nt({...Qe,...e}),it=e=>(e&&rt({beats:(Qe.beats||[])[ba](e)[ax](-18)}),e),ot=e=>rt({blow:{...Qe[a6],...e}}),st=(e,t)=>nt({signal:Qe[bb],close:e,haul:t})
if(Qe.next){const{next:e,...a}=Qe
t[aw]?.[aa]||(t={...e,...t}),nt(a)}if(Qe[a6]&&Qe[a6].at!==i&&(Qe[a6][ca]||Qe[a6].pl&&!Qe[a6].fix||!Qe.on)){const{blow:e,...a}=Qe,n=e.struck&&!Qe.on&&!pe(t)[aa]&&await W(game,e.to?ao:cf),r=e.to||n?.to
!n||!r||n.n!==e.at||i-n.n>2||r!==(await q()).place?.[bg]?.[an]?nt(a):ot({to:r,at:i})}const lt=e=>Qe[a6]&&!Qe[a6][ca]&&s(Qe[a6].a[ad])===s(e),ct=Qe[a6]?.no&&t[ab],ut="The declared attack is ",dt=ut+"not made: ",ft=e=>{lt(e)&&(ot({done:1}),_(dt+e+" cannot act."))},ht=()=>Qe[a6][ca]?ut+"settled already.":ut+"kept: Fight makes it on "+Qe[a6].a[ad]+"'s next turn"+(Qe[a6].pl?" in this reply.":bO),pt=(e,t)=>rt({ko:{...Qe.ko,[s(e)]:t}}),mt=e=>{if(e?.code)throw e
return e[bL]},gt=e=>br==typeof e?e:e?.did?.[ac](Boolean)[aC](bW),wt=e=>(Qe[cc]===i&&_("Damage pending. Wait for the player on the Fight card."),{turns:b.map(({did:e,...t})=>t),...Ze&&{attack_card:Ze},...tt[aa]&&{hits:tt[ax](-6)},...e,run_again:et,tell_them:k.map(gt)[ac](Boolean)[aC](bW)||null}),yt=(e,...a)=>((a=a[ac](e=>t[e]?.[aa]??t[e]))[aa]&&_(a[aC](a8)+(a[1]?" were":" was")+e),a),kt=e=>e+"'s action is not made yet. Run Fight with "+(t[av]?"end_turn true":"{}")+" now, before you write."
let bt,_t,vt=Qe.cardReply===i,xt=null
const St=async e=>{if(Ze||et||await Tt(),et===se&&Qe[b3])_(et="The fight is over but not closed yet. Run Fight again now, before you write: any XP, loot and rest come when it closes.")
else if(et===se&&!k[bk](gt)){const e=await M()
e?.[bi]&&_(kt(e[bi]))}at?.[bl]&&(e={...e,next_call:at[bl]},et=at.again)
const t=Le[aa]&&(await q())[am][bj](e=>e[ai])?.[af],a=[...new Map(Le.map(e=>e[bo](b6))[ac](e=>e[0]===t&&!Qe.tg?.[ak](e[1])).map(e=>[e[1],e])).values()][ax](0,2)
a[aa]&&pe(Qe)[aa]&&rt({tg:[...Qe.tg||[],...a.map(e=>e[1])]})
const n=e.player_turn&&!e[bl]&&!et,r=n&&!bt,o=a.map(e=>(r?"After that text run":"Then run")+" Trigger with character: "+e[0]+", trait: "+e[1]+", cause: "+e[2]+". ")[aC]("")
if(o&&!r&&_(o.trim()),ze[aa]&&(et?rt({rounds:ze}):(e.rounds=ze,n||xt||_("Narrate each completed round through its last action."))),r||xt){const e=ze.at(-1)
r&&rt({handoff:i,hk:_t,...null!=Qe[bQ]&&{tell:i,tellAt:Date[bH]()}}),_("Nobody has read this yet. Write it now as story text, in "+(e?.facts[0]?"3 to 6 sentences: what each blow did, and one spoken line from someone here other than the player's character. End on the last action named here.":"1 to 3 sentences.")+" No numbers in the story. "+(xt?xt[1]?xt[0]+". "+de+" Unbreakable on it can bring them back up.":"Your reply ends with that text. "+xt[0]+" and gets no card. Run Fight again in the next reply.":o+de))}if(Ze){Ze={...Ze,at:Ee(await q())}
const e=Ze[aG]
rt({reaction:e.id,wait:bJ===e[aM]?i:null})}else if(Qe[aP]){const{reaction:e,wait:t,...a}=Qe
nt(a)}return Xe&&await G(bH,vt?{...Qe,cardReply:i}:pe(Qe)[aa]?Qe:null),wt(e)}
async function Tt(e,t){e||=await q()
const a=l(e),n=xe(a,bv),r=e[am][ac](e=>e.out&&!e[bg]&&a_===e.of?.[aN])
if(!a||!(t&&n?.[b5]||r[aa]||Se(a)?.[aS][bk](t=>!e[am][bk](e=>e[af]===t[af]||e[af][aJ](t[af]+bW)))))return null
if(!Ge([1,1,2+new Set(r.map(e=>e.of[an]||e.of[af])).size,0]))return null
const i=await scripts.loot({source:"combat_cleanup",key:Ce})
return i.changed?De([i.updates||0,+!!i.archived,i.lookups||0,0]):p[2]+=i.lookups||0,i.changed?await q():null}const jt=await q(),Mt=l(jt)
if(Qe[cc]===i&&((e,t,a)=>e?.[cc]===t&&e[aP]&&!I(a,e[aP]))(Qe,i,await C()))return wt()
if(Qe[bQ]===i&&!Qe[al]&&!ct){if(Qe.tell){const{tell:e,tellAt:t,...a}=Qe
await G(bH,a)}return _(Qe[a6]?.[ca]?ht():"Control already passed back."),yt(ce,al,a2,aC,aL),_(ue),wt({player_turn:jt[am][bj](e=>e[ai])?.[af]})}{const e=await Oe(game,jt,Qe)
if(e){await j({turnOrder:e})
const a=e[bi],n=s(t[ab]?.[ad])===s(a),r=await C()
n&&(_(a+"'s attack is already rolled: the "+(I(r,Qe[aP])?"miss":"hit")+" stands."),t[ab]=null),yt(" not used: "+a+"'s turn was still open."+(t[ar]&&s(t[ar].user||r?.[bp])===s(r?.[bp])?" Send boost again on the player's turn.":""),av,ar),t[av]=t[ar]=null}}if(Mt&&!Se(Mt)?.[aS]?.[aa]&&(await j({trackers:{[o]:null}}),await G("moves",null)),Qe[b3]){const e=await Ut(),a=t[aw]?.[aa]
a&&(at=null,rt({next:t}))
const n=await St(e)
return!n[aV]&&a&&(n[aV]=se,n[ah]=(n[ah]||"")+" That was the last fight's close. The new fight has not started yet: "+se),n}let Ft
if(Mt&&pe(t)[aa]){const e=ke(await C())[aa]
if(vt||e){t={...t}
for(const e of yt(" not used: the player's card action stands.",ab,ar,av))delete t[e]}Ft=e&&!Qe[al]&&(t[al]?.[aa]||t[a2])&&t}if(!Ft){const e=await Pt()
if(e)return e}async function Pt(){if(null!=t[a2]){const e=t[a2].trim()
if(e||R("Give a break_off reason."),!Qe.on&&!l(await q())){if(await V(game,ao,null),Qe[bs]){const{start:e,...t}=Qe
await G(bH,pe(t)[aa]?t:null)}return{closed:!0}}return st({broken:1,label:e[ax](0,100)}),St(await Ut())}if(t[al]||Qe[al]){const e=await q(),a=await M()
a?.tracker!==o&&R("No fight is running. Continue the scene.")
const{name:n,...r}=l(e),c=xe(r,aq),u=xe(r,aY)?.[bn],d=e=>{const[t="",a="",n="",,i]=(c?.[bn]||"")[bo](b6),s={kind:bn,label:aq,text:[t,a,n][ba](i?[e||"",i]:e?[e]:[])[aC](b6),hidden:!0},l=c?r[aU].map(e=>e===c?s:e):r[aU][ba](s)
return j({trackers:{[o]:{...r,fields:l}}})},f=Pe(e,g(e,a[aS])),h=f[ac](e=>!Fe(e)).map(oe),p=t[al]??Qe[al].names
if(p[aa]){const t=new Set(p.map(s))
t.size===h[aa]&&h[bM](e=>t.has(s(e)))||R("A settlement needs every standing foe. Name only foes who offered terms or surrendered. If anyone still fights, continue combat.")
const a=Qe[al]?Qe[cg]:(Qe[cg]||0)+1,n=Qe[al]?.id??[i,a,u][aC](bw),r=await C()
return r?.[aT]?.[bd]?.[ak](cz+n)?(st({...m(await qe(game,e,f)),id:u,label:"Settled "+h[aC](a8)[ax](0,72),step:0,settled:h}),_("The settlement is accepted. Close the fight now."),St(await Ut())):(Qe[al]||await d(n),rt({settlementSerial:a,settlement:{id:n,names:h}}),_("Combat is paused for the settlement. Show the End Fight button. On a refusal run Fight with settlement as an empty list."),St({settlement:Qe[al]}))}{Qe[al]||R("There is no settlement to decline. Use Fight for the player's next action.")
const{settlement:e,...a}=Qe
await d(null),nt(a),_("The settlement is declined."),t[al]=null}}}if(t[aL]){const e={...t[aL],spaces:t[aL].spaces||1}
if("clear"===e[bS])rt({weather:null,storm:null}),_("The storm is over.")
else{let t=await Je({field:e},aL)
for(;t[aV]&&Ve(aL,re.act);)t=await Je({field:{spaces:1}},aL)
_(t[ah]),t[aV]&&(et=se),e[bS]&&l(await q())&&rt({weather:{weather:e[bS],intensity:e.intensity||0,abundance:e.abundance}})}if(!l(await q()))return St({})}let qt,Nt=await q()
if(!l(Nt)){if(vt&&(t[ab]||t[ar]||t[av]))return _("The fight is over: the card's action was played. Tell the story from the results you have."),St({});(t[ab]?.[cA]||t[ab]?.[bc])&&R("Nothing was rolled. Run Fight with the same attack and no rush_to or rush_through.")
let e=[]
if(t[ab]){const a=t[ab],n=await C(),r=await Q({blow:{attacker:a[ad],defender:a[aA],targets:a[a0],leaps:a[cd],start:!(!t[aw]&&!t[aW])}})
if(r[b8])return _(r[b8]),St({})
_(r.go),r.go&&rt({blow:{a:{...Dt(a),...r.kept,...a[cd]&&{leaps:a[cd]}},hp:n?.hp,at:i,...n&&s(n[bp])===s(a[ad])&&{pl:1}}}),t[ab]=r.go?null:{...a,...r.names},e=r.notes}if(t[ab]||t[ar]){const a=t[ab]?await scripts.fightAttack({by:Ce,defense:bE,...t[ab]}):await X(t[ar])
return We([0,0,0,0],a),_(a[ah],...e),t[ab]&&a[ab]&&!(await q())[am][bk](e=>e[ai]&&s(e[af])===s(t[ab][ad]))&&rt({blow:{a:{attacker:t[ab][ad]},at:i,done:1,struck:1}}),t[ab]&&a.outcome&&_(a.outcome),St({attack_card:a[aG]&&!t[ab]?a:null})}(t[aC]||t[av])&&R("No fight is running. Run Fight with no input to start one from the scene.")
const n=await E(game,!1),o=Nt.place?.[bg]
let l=n?.jobs?.[ao]
if(l&&!function(e,t,a,n){if(!(a>=t.n&&a-t.n<=2))return!1
const r=t.f.map(t=>e[am][bj](e=>z(t,e))),i=K(e,t.f)
return r[bM]((e,a)=>e?!(e.out||!((c(e)??1)>0)||e[a$]&&b_!==e[a$].how||t.stamp&&t.stamp[a]!==i[a]):n)&&(n||r[bk](e=>e[ai])&&r[bk](e=>!e[ai]&&ap===e[aM])&&(t.stamp||t.r[bM](e=>r[bk](t=>t[af]===e[af]&&(t[ai]?au:t[aM])===e[aM]))))}(Nt,l,i,l.n===i)&&(await V(game,ao,null),l=null,!t[aw]&&!t[aW]))return _("The scene changed."),St({})
const u=!l&&!Qe[bs]&&n?.[bx]?.Rematch?.[o?.[an]],d=async()=>{const e=await scripts.restAndRecover({by:"rematch"})
We(bG,e),e[b7][0]&&(Nt=await q())}
u&&await d()
const f=t[aw]?.[bk](e=>Be(e[af]))&&me(t[aw].map(e=>[s(e[af]),s(e.of),e[aD]]).sort())
let h={fighters:t[aw],encounter:t[aW],orders:t.orders,ambushed:t.ambushed,close_start:t.close_start}
const m="ship"===o?.[aN]&&!h[aW]&&!h[aw]?.[aa]
if(!l&&(Qe[bs]||[...h[aw]||[],...Nt[am]][bk](e=>Be(e[af])||m&&ap===e[aM]&&e[bg]))){const e=await(async game=>{const e=await W(game,cf)
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),t=await He({roster:me({old:Qe[bs]||[e?.from,e?.to][ak](o?.[an])&&e?.i||void 0,given:h})})
p[1]++,m&&t[b7][0]&&u&&u[bk](e=>!e.token&&!Nt[am][bk](t=>t[bg]?.[an]===e.id))&&await d(),t[bs]&&(h=t[bs],Qe[bs]&&rt({start:null}))}if(!l&&!Qe[bs]){const e=Qe[a6]?.a||{},t=await Q({spot:{...h,named:[e[ad],e[aA],...e[a0]||[],...e[cd]||[]][ac](gt)}})
if(t[bl])return et=t.again,St({next_call:t[bl]})
if(t[ca])return _(t[ca]),St({next_call:bT})
t.left&&_("Too far off to take part: "+t.left+bO),t.input&&(rt({signal:t[bb]}),h=t.input,Nt=await q(),t[ck]&&Qe[a6]?.struck&&ot({to:t[ck]}))}let g=(h[aW]&&l?{}:Qe[bs])||(h[aw]||h[aW]||!l?h:{})
if(f&&(g={...g,requested:f}),!l&&g[aw]?.[bk](e=>cl===s(e.of))){const e=[]
for(const t of g[aw])cl===s(t.of)&&await game.files("Ship").get(t[af])||e[aE](t)
g={...g,fighters:e}}const w=async e=>{const t=await te.run(e,{game,T0:r,used:()=>p[0]+a[0]})
return De(bs),t[b7]?.[cy]((e,t)=>{a[t]+=e}),t},y=await w(g)
return _(y[ah]),y[aV]?(rt({start:await W(game,ao)?null:g}),et=se,St({})):y.stopped?(nt({}),St({})):(await L(game,bA,null),await L(game,"Fight loot paid",null),nt({on:1,signal:Qe[bb],...y[b$]?.[aa]&&{watching:y[b$]},ambush:y.ambush,...Qe[a6]&&{blow:Qe[a6]}}),y.not_fighting&&_("Not fighting: "+y.not_fighting[aC](a8)+bO),St(Ge(bG,re[aK])?await Bt():{}))}if(t[aW]||t[aw]){const e=t[ab]
t={},_("A fight is already running. A newcomer here with a side joins by itself."+(e?Qe[a6]?bW+ht():" The attack was not made: on "+(e[ad]||"the attacker")+"'s turn run Fight with the attack alone, without fighters.":"")),qt=e&&!Qe[a6]&&(e[ad]||!0)}const Ct=await Bt(qt)
if(Ft)if(t=Ft,Ct.player_turn)try{return await Pt()}catch(e){_(mt(e))}else yt(Qe.on?ce:le+": the fight is over.",al,a2)
return St(Ct)
function It(e){return i+b6+s(e[af])+b6+(e[aD]||"")}async function Rt(e){if(e[aM]){const t=await q(),a=Y(t,e[af]),n=(a?[a]:t[am][ac](t=>s(t[af])[bf](/ \d+$/,"")===s(e[af])))[ac](e=>!e[ai]&&!e.out&&![au,ap][ak](e[aM]))[ax](0,e[aD]||1)
n[aa]&&await he(game,{people:Object.fromEntries(n.map(t=>[t[af],{side:e[aM]}]))})}if(Qe[b$]?.[ak](s(e[af]))&&!te.canJoin(await q(),e[af]))return e[af]+' stays out. Run Fight again with join {name: "'+e[af]+'", side: "ally" or "enemy"} if they come in.'
let t=[ne[aC][0],ne[aC][2],ne[aC][3]]
J=!0,p[1]+=ne[aC][1],Qe[aC]&&rt({join:Qe[aC][ac](t=>s(t)!==s(e[af]))})
try{const a=await Q({join:e})
return t=a[b7],a.added&&rt({more:It(e),...a[cc]&&{join:[...Qe[aC]||[],...a[cc]]}}),a[ah]}finally{t[cy]((e,t)=>{a[t]+=e})}}async function At(e){for(;Qe[aC]?.[aa];){if(!Ge(aC))return!0
const[t,...a]=Qe[aC],n=Z(await q(),t)
if(rt({join:a}),n&&!n.out)try{e[aE](await Rt({name:t,...n.of&&!n[bg]&&{of:n.of[af]}}))}catch(a){if("WAITING_FOR_PLAYER"===a?.code)throw a
e[aE](t+" stays out: "+a[bL]),a.code||rt({no:[...Qe.no||[],t]})}}return!1}async function Bt(e){let a=!0,n=!1
H=ge(Nt)
const r=await He({timed:"play"})
if(r.beats&&rt({beats:r.beats}),p[1]+=r.saves+r.held,_(...r.said),t[aC]&&_(Qe.more===It(t[aC])?"They already joined.":await Rt(t[aC])),t[ar]&&_((await Je(t[ar]))[ah]),ct||!t[ab]||!Qe[a6]||t[ab][ad]&&s(t[ab][ad])!==s(Qe[a6].a[ad])||(_(ht()),t[ab]=null),t[ab]?.[ad]){const e=t[ab],a=(await M())?.[bi]||"",n=e=>s(e)[bf](/ \d+$/,""),r=Y(await q(),a)
if(a&&n(a)!==n(e[ad]))if(t[ab]=null,r?.[ai])_("It is "+a+"'s turn. "+e[ad]+"'s attack was not made: Fight plays "+e[ad]+" on their own turn.")
else if(Qe[a6]&&!Qe[a6][ca])_(e[ad]+"'s attack was not made. "+ht())
else{const t=await C()
rt({blow:{a:e,hp:t?.hp,at:i,...t&&s(t[bp])===s(e[ad])&&{pl:1}}}),_(ht())}}const u=t[ab]&&!t[av]&&(await M())?.[bi],d=u&&Y(await q(),u)
if(d?.[ai]&&(!t[ab][ad]||s(t[ab][ad])===s(u))){const e=await Q({heard:u}),a=(e,t)=>s(e)[bo](" (")[0]===s(t)[bo](" (")[0]
e.a&&e.end&&a(e.a[ay],t[ab][ay])&&a(e.a[aA],t[ab][aA])&&(t[av]=!0)}const h=t[ab]&&await Wt({defense:bE,...t[ab],action_id:"typed:"+i+bw+s(t[ab][ay]),find_rush:!0},!0),g=aI===h
if(ct&&(g||h?.[ab])&&ot({no:0}),h&&Ye&&!g)return{}
if((g||h?.[aZ]||h?.[aQ]||h?.already_out)&&(t[av]=null),(h||t[av])&&rt({owe:{at:i,end:t[av]}}),g)return{}
for(let r=0;r<60&&!Ye;r++){Nt=await q(),H=ge(Nt)
const r=await M()
if(r?.tracker!==o)break
const u=await Tt(Nt,a)
if(a=!1,et)break
if(u)continue
if(Qe[b0]&&(await Vt(),et))break
if(Qe[aC]?.[aa]){if(await At(k))break
continue}for(const e of pe(Qe.ko||{})){const t=Y(Nt,e)
if(t&&!t.out&&br==typeof Qe.ko[e]&&(c(t)??1)>0){const{[e]:t,...a}=Qe.ko
rt({ko:a})}}const d=await Ne(game,Nt,r),h=d&&(xe(l(Nt),aY)?.[bn]||""+i)
if(d?.won){const e={},t=Array.isArray,a=Object.values(Qe.ko||{})[bk](t)&&await C(),n=e=>e.of?.[af]||e[bg]?.[af]||e[af]
for(const r of d.won){let i=Qe.ko?.[s(r[af])]
t(i)&&(i=I(a,i[1])&&i[0])
const o=i&&Y(Nt,i),l=o?o[bg]?.[af]||o[af]:i
l&&!(e[l]||=[])[ak](n(r))&&e[l][aE](n(r))}return await $(game,bx,cm,be(Object[aS](await O(game,bx,cm)||{})[ax](-7)[ba]([[h+"-close",e]]))),p[1]++,st({...m(d.won),id:h,step:0},{key:"Loot from "+h,foes:d.won.map(oe)[ax](0,12)}),Ut()}if(d?.lost){const e=await C()
return e?.[aO]>=3&&bD!==e[az]&&!Qe.asked?(rt({asked:1}),_("No ally is standing. "+e[bp]+" has "+e[aO]+" Valor: ask the player once whether they spend Unbreakable (Player Turn with spend Unbreakable), then run Fight."),{lost:!0}):(st({id:h,step:0,lost:1}),_("No ally is standing. The crew is beaten."),{lost:!0,...await Ut()})}if(d?.empty){const e=n?[]:Nt[am][ac](e=>!e.out&&(e[ai]||au===e[aM]&&!e[a$])&&!Qe.no?.[ak](e[af])).map(e=>e[af])
if(n=!0,e[aa]){rt({join:e})
continue}return st({broken:1,label:"nobody of the crew in it"}),_("Nobody of the crew is in this fight."),await Ut()}if(Qe.storm){if(!Ge(aL))break
const e=await Je({field:1===Qe.storm?{...Qe[bS],spaces:1}:{spaces:1}},aL)
rt({storm:e[aV]?2:null}),_(e[ah])
continue}const g=r[bi],w=g&&Y(Nt,g),y=U(l(Nt)),v=y+bw+r[a5]+bw+g
if(Qe[cj]?.[aa]&&Qe.key===v){if(await Et(Qe[cj],v))break
continue}if(Qe[bb]&&("1"===Qe[bb]?w?.[ai]&&!w.out:r[a5]>1&&null!=Qe[bQ])){const e=[1,2,48,0]
if(!Ge(e,re[aK]))break
const t=await He({signal:Qe[bb]},e)
if(rt({signal:t[bb],join:t[aC]}),_(t.said),t.alert&&tt[aE](t.alert),t[aC])continue}let x=null,S=!1
if(w?.[ai]){const a=await C(),n=a?.[aT],o=n?.overdrives_used?.[ak]("da:"+y+bw+(r[a5]-1)+bw+g),c=w.out||a&&N(a)&&!a[bu]?.[ak]("Rising")
if(c&&Qe.dn===i){ft(g),xt=[g+" is "+(w.out||b8),a?.[aO]>=3]
break}if(c||o||Qe.bz===v)x=v
else{const n=new Set
let r=!1,o=!1,c=!1
const u=[...new Set(ke(a))].map(e=>[e,JSON.parse(e[ax](4))])
for(const[e,t]of u){const i=t.batch
if(t[aK]!==v)_("That action expired. Use the current card.")
else if(br==typeof i&&w[aH]!==i?_("Movement failed. Choose again."):(t.d||t[cn])&&t.aim!==ee(await q(),t)&&_("The target changed. The player picks again on the card."))c=!0
else{const e=[t.d||t.to,...t.x||[],...t.l||[],...t[cn]||[]],n=e[aa]
let s="end"===t.k?aK:ab===t.k?Re(n,n,t.dw):ar===t.k||b1===t.k||aO===t.k?ar:bG
if(ab===t.k&&!Ve(s,re.act)){const a=await scripts.fightTurn({by:Ce,strikes:[w[af],...e[ac](Boolean)]})
p[2]+=a[b7][1],s=Re(n,a.strikes,t.dw)}if(!Ge(s,"end"===t.k?re[aK]:re.act)){_(kt(g))
break}if("end"===t.k)x=v,S=!0,r=!0
else{let e=aQ
try{e=await Gt(t,w,a,y)}catch(e){_(mt(e))}aI===e&&(Ye||=e),o=cc===e,aQ===e||o||(r=!0),c=aQ===e||i&&e}}if(c){for(const[t,a]of u)!a.batch&&t!==e||a[aK]!==v||o&&t===e||n.add(t)
break}if(o)break
if(n.add(e),Ye||x||await Tt(),x||Ye||et||r&&ab===t.k)break}if(n.size&&(await _e(await C(),e=>e[ac](e=>!n.has(e))),(r||c)&&(vt=Xe=!0)),Ye||et||o)return{}
if(r&&!x)continue
if(t[av]&&xe(l(Nt),aq)?.[bn]?.[bo](b6)[0]!=i&&(x=v),!x&&!c&&await $t(g,y)){if(Ye||et)return{}
continue}if(!x){if(bt=!(b[0]||tt[0]||vt||k[0]||Ft||e||Qe[bQ]===i||Qe.hk!==v),_t=v,bt){let e=Qe.owe
if(e?.at!==i){const e=await Q({heard:g})
_(e[bn]),rt({owe:{at:i,a:e.a,end:e.end}})}else{if(!t[av]&&(e.a||e.end))return t={attack:e.a,end_turn:e.end},Bt()
R(Qe[aP]?"Wait for the Fight card.":ue)}}else _("It is "+g+"'s turn.")
return{player_turn:g,...e&&(!0===e||s(e)===s(g))&&{next_call:"Run Fight with attack alone."}}}}}if(x&&ft(g),!S&&!Ge(aK,re[aK]))break
const T=await scripts.fightTurn({by:Ce,...x&&{player_done:!0,end_turn_id:x},...Qe.xm&&{extra_move:!0},...Qe.ambush&&1===r[a5]&&{ambush:!0}})
De(aK),We(aK,T),rt({xm:null,far:null,dn:i,...T[a5]>1&&{ambush:null}})
const j={turn:T[aK],round:T[a5],...T.preview,did:[T[ah],T.limits,(T.shoved||[])[aC](bW)]}
if(b[aE](j),_(j),T.round_end&&(ze[aE]({round:T.round_end.round_ended,last:g,facts:Qe.beats||[]}),rt({beats:null}),Qe[bS]&&rt({storm:1})),it(T.beat),T.revert){const e=await scripts.transform({character:T.revert,revert:!0})
j.did[aE](e[ah])}T.missing&&rt({join:T.missing[ac](e=>!Qe.no?.[ak](e))}),T.extra_move&&rt({xm:1})
const F=Y(Nt,T[aK])
if(T[cB]&&!F?.[ai]&&lt(T[aK])){const e=Qe[a6],t=await Q({declared:Lt(e.a)}),a=T[cB].findIndex(e=>ab===e.k&&!/:weaken$/[b4](e.action_id||"")||b2===e.k)
ot({done:1}),j.did[aE](t[bn]),t.go&&(T[cB]=[...T[cB][ax](0,f(0,a)),{k:ab,...Dt(e.a),...t.a,action_id:"blow:"+y,alt:a<0?[]:[T[cB][a]]},...T[cB][ax](a+1)])}const P=e=>ab===e.k&&s(e[ad]||T[aK])===s(Qe[a6]?.a?.[ad])
Qe[a6]?.struck&&T[cB]?.[bk](P)&&(T[cB]=T[cB][ac](e=>!P(e)),ot({struck:0}),j.did[aE](Qe[a6].a[ad]+" struck already as the fight began: no second attack this turn."))
const A=y+bw+T[a5]+bw+T[aK]
if(T.berserk)rt({bz:A}),j.did.unshift(T.berserk.risen,T[aK]+" is berserk: no choices this turn.")
else if(F?.[ai])continue
const B=await At(j.did)
if(!B&&Qe[b0]&&await Vt(),B||et){rt({pending:T[cB],key:A})
break}if(T[cB]?.[aa]&&await Et(T[cB],A,j))break}return{}}async function Et(t,a,n){const r=(e,n)=>(rt({pending:t[ax](e),key:a}),n||(et=se),!0)
n||(n={turn:a[bo](bw).pop(),did:[]},b[aE](n),_(n))
for(let a=0;a<t[aa];a++){const i=t[a]
if(!Ve(ab===i.k?$e(i,i.sb):ar===i.k||b1===i.k?ar:bG,re[aK]))return r(a)
if(ab===i.k){const e=()=>{i.alt&&(t=[...t[ax](0,a+1),...i.alt,...t[ax](a+1)])},o=await q(),s=e=>{const t=Y(o,e)
return!t||Fe(t)}
if(await Ne(game,o,await M()))break
if([i[aA],...i[a0]||[]][bM](s)){n.did[aE](i[ad]+" has no one standing to attack."),e()
continue}let l=null,{alt:c,...u}=i
try{l=await Wt(u,!1,!!c)}catch(e){n.did[aE]((i[ad]||"It")+" does not attack: "+mt(e))}if(c&&(!l||l[aZ]||l[aQ]&&!l[a3])){l&&n.did[aE](dt+(l.notes?.[0]||bU)),e()
continue}if(l?.[cc])return r(a)
if(l?.[aZ]&&n.did[ak](l[ah])||n.did[aE](l?.[ah]),aI===l||l?.[aG])return r(a+1,!0)}else if(ar===i.k)try{n.did[aE]((await Je({user:i.user,technique:i[ay],skill:i.skill,target:i.target}))[ah])}catch(e){n.did[aE](i.user+" skips "+(i[ay]||i.skill)+": "+mt(e))}else if(b2===i.k)await D(i.who),n.did[aE](it(i.who+co))
else if(cs===i.k)await A(i.who,je(fe))
else if(b1===i.k)try{await Ot(i,n.did)}catch(e){n.did[aE](mt(e))}else if("walk"===i.k){const t=await q(),a=await y(game,t),r=Z(t,i.who),o=Z(t,i.from),s=a&&r&&o&&!r.out&&!o.out&&e(r)?await F(a,t,r,cr,o,i.far,0):null
s?.to&&!await P(game,r[af],s.to)&&n.did[aE](i.who+" falls back to "+S(s.to)+a8+s.n+" spaces (Split Move).")}else if("fall"===i.k){const e=await C()
await e[bY]({hp:h(e.hp||0,0),conditions:(e[bu]||[])[ac](e=>!/^(berserk|falls after this turn)/i[b4](e))}),await j({people:{[i.who]:{out:b8}}}),n.did[aE]("The surge is spent: "+i.who+" falls again and stays down until healed.")}}return Qe[cj]&&rt({pending:null,key:null}),!1}async function Ot(e,t){const a=await He({swap:me(e)})
await A(e.who,je({[e.p||bh]:-1})),t[aE](a.said)}async function $t(e,t){const a=Qe[a6]
if(!lt(e))return!1
if(!Ge($e(a.a,0)))return _(kt(e)),!0
const n=await Q({declared:{...Lt(a.a),hp:a.hp}})
ot({at:i,done:1,...n.note&&{note:n.note}})
const r=(...e)=>(_(...e),ot({no:1}),!0),o=t=>r(dt+t+bW+e+" chooses anew.")
if(_(n[bn]),!n.go)return n.ask||r()
const s=async()=>Z(await q(),n.a[ad])?.[aH],l=await s(),c=k[aa]
let u
try{u=await Wt({defense:bE,...Dt(a.a),...n.a,action_id:"blow:"+t,find_rush:!0},!1,!0)}catch(e){return o(mt(e)[bf](/(?<=used\.) .*| (Run|Ask) .*/,""))}if(ck===Ye)return rt({blow:{...a,fix:1}}),_(u[ah]),!0
const d=await s()
return d===l||u.rushed||k.splice(c,0,e+" walks from "+l+" to "+d+" to strike."),u[aZ]?o(u.notes?.[0]||bU):u[aQ]?r(u[ah]):(_(u[ah]),!0)}function Dt({defender:e,targets:t,leaps:a,...n}){return n}function Lt(e){return be([ad,ay,aA,a0,cd][ac](t=>e[t]).map(t=>[t,e[t]]))}async function Wt(t,a,n){let r
if(!t[aA]&&null==t[cA]&&!t[bc]){const e=await q(),[a,...n]=t[a0]||[],r=Y(e,t[ad]||(await M())?.[bi]),i=r?((e,t)=>aB===u(t)?[]:e[am][ac](e=>e!==t&&d(e)&&aB!==u(e)&&u(e)!==u(t)))(e,r)[ac](e=>!e[a$]||b_===e[a$].how).map(oe):[]
a||1===i[aa]||R((i[aa]?"Name the defender: "+i[ax](0,8)[aC](a8):"No defender and no foe standing in the scene")+ie),t={...t,defender:a||i[0],...t[a0]&&{targets:n}}}if(null!=t[cA]||t[bc]){r=await Je({user:t[ad],technique:t[ay],rush_to:t[cA],rush_at:t[aA],rush_through:t[bc]??[]})
const[e,...a]=r.names,{rush_to:n,rush_through:i,...o}=t
t={...o,attacker:r[af],technique:r[ay],defender:e,targets:a,reach_ok:!0,rush:!0}}const i=$e(t,0),o=!J,{k:f,sb:h,rk:p,em:m,...g}=t,k={...g,by:Ce},b=async e=>{De(i),H=0
const t=await scripts.fightAttack(e)
return We(i,t),await(async(e,t)=>{for(const a of t[a0]||[t])/(hit\)\.|\((Incapacitated|down)\))$/[b4](a.outcome||"")&&pt(a[aA]||e[aA],e[ad])
if(!t.countered)return
const a=/^(.+?)'s Counter \(/.exec(t[ah]||""),n=Y(await q(),e[ad])
n?.out&&pt(n[af],a?a[1]:e[aA])})(k,t),t}
let T=await b(k)
if(T.rush)return Wt({...t,technique:T[ay]||t[ay],rush_through:[]},a,n)
if((p||m)&&T[ab]&&await A(t[ad],e=>(p?Me("▼ Reckless: reckless attack "+p,["reckless"]):e=>e)(m?je(fe)(e):e)),r&&T[ab]){const e=T.rush_blocked?r.before?.[T.rush_blocked]:r.to
if(e){const t=await P(game,r[af],e)
if(t){const e=new Error(t)
throw e.code=bX,e}_(r[af]+" rushes to "+S(e)+bO),T.rushed=1}else r.to||_(r[af]+" rushes through the declared path. Use the story positions.")
await A(r[af],je({Move:0}))}if(T[aZ]&&(n?T.gap:T.gap||T.closer)){const n=await q(),r=await y(game,n),i=Z(n,T.who),s=Z(n,T.at),c=i&&Te(l(n),i[af],bh)
let u=!1,d=r?e(i)&&e(s)?c&&!c[b5]?"Move spent":null:"off the map":null
if(r&&!d){const a=await F(r,n,i,"toward",s,T.gap?T.gap+1:T.closer,1.5)
d=a?a.why||(a.to?function(t,a,n,r,i){const[,o,s,,c]=(l(t)?.[aU]?.[bj](e=>aq===e[bm])?.[bn]||"")[bo](b6),u=e({square:s}),d=e(a),f=u&&d&&(i?v(t):w(t))
if(!f||a.out||o!==a[af])return null
return!((i?x(i,u,d):Math.hypot(u[0]-d[0],u[1]-d[1]))*f<=Math.max(0,n)*(r?2:1)+(+c||0)+.75)||null}(n,{...i,square:S(a.to)},T.moveLimit,!0===t.extra_move,r)?"past their Move":await P(game,i[af],a.to):"no open square"):"no way closer",u=!d}if(u&&await A(i[af],je({Move:0})),H=ge(n),!T.gap||!u&&r)r&&(T={...T,dropped:u,tell_them:"Not rolled, out of reach. "+(u?"Fight moved "+i[af]+" closer":T.who+" stays put: "+d)+(a?". The Attack is not spent: the player chooses on the card.":"; no attack this turn.")})
else{if(f&&!o&&!Ve($e(t,h),re[aK]))return{wait:!0}
T=await b({...k,reach_ok:!r,action_id:k.action_id+":2"})}}if(it(T.beat),T.report){const e=T.report
tt[aE]({title:e.title,value:[e.roll,e.damage,e.health][ac](Boolean)[aC](cC)})}const j=T.jobs||{}
j.revert&&await scripts.transform({character:j.revert,revert:!0}),j.slow&&await A(j.slow,je(fe)),j[b0]?.at[aa]&&rt({ground:[...Qe[b0]||[],{...j[b0],u:(await M())[a5]+3}],pos:Qe.pos||ve(await q())})
const N=T[aG]
if(ab===N?.[aM]){const e=N.target,t=e.person||e[af],a=e[ag]?0:e[bg]?(await ye(game,e[bg]))?.hp:c(Z(await q(),t))??e.max
N.hit_for>=a&&pt(t,[N.who,N.id])}const C=s(t[ad])
return T[a3]&&Qe.far!==C?(rt({far:C}),Ye=ck):T[a3]?(rt({far:null}),T={...T,moved_too_far:!1,dropped:1,tell_them:(t[ad]||"They")+" is still past their Move: the attack is dropped, nothing was rolled or paid. Play goes on from where they stand."}):Qe.far&&rt({far:null}),a&&_(T[ah]),N?(Ze=T,Ye=aI,a?aI:T):T}async function Vt(){const t=await q(),a=(await M())[a5],n=Qe[b0][ac](e=>e.u>=a),r=ve(t),i=n[aa]&&await y(game,t),o=[]
for(const a of t[am]){const t=e({square:Qe.pos[a[af]]}),r=e(a)
if(!i||!t||!r||""+t==""+r)continue
const s=(await i.walk(T(t),T(r))).path[ax](1).map(e=>S([e.col+1,e[bG]+1]))
for(const e of n){const t=s[ac](t=>e.at[ak](t))[aa]
if(t)for(const n of e.e)o[aE]({mover:a[af],...a.of&&!a[bg]&&{of:a.of[af]},effect:n,spaces:t,made_by:e.by})}}if(!o[aa]||Ge(ne[aL].map(e=>e*o[aa]))){for(const e of o)try{_((await Je({field:e},aL))[ah])}catch(t){_(e.mover+": "+mt(t))}rt({ground:n[aa]?n:null,pos:n[aa]?r:null})}}async function Gt(e,a,n,r){const i=e=>A(a[af],je(e)),o={...e.x?.[aa]&&{targets:e.x},...e.l?.[aa]&&{leaps:e.l},...e.s0?.[aa]&&{spare:e.s0}}
if(aO===e.k){const t=await He({valor:me(e)})
return p[1]+=t.saves,t.xm&&rt({xm:1}),it(t.beat),_(t.said),null}if(e.batch&&ar!==e.k){const t=cp===e.k?aR:e.p||(e.reload?pe(e.set)[0]:"move"===e.k?bh:e.w?aR:bZ)
Te(l(await q()),a[af],t)?.[b5]||R(t+" already spent. Choose again.")}if(ab===e.k){const t=await Wt({attacker:a[af],technique:e.t,...e.dw&&{deathblow:!0},...e.d&&{defender:e.d},...e.to&&{rush_to:e.to},...e[cn]&&{rush_through:e[cn]},...o,saved:!0,action_id:e.id,...Qe.xm&&{extra_move:!0},...e.rk&&{attack_mod:e.rk,rk:e.rk},...e.em&&{extra_damage:e.em,em:e.em},...e.w&&{pip:e.p||aR}},!0)
return aI===t?aI:t[a3]?cc:t.dropped||t.countered?"interrupted":t[aQ]?aQ:null}if(ar===e.k){const t=await Je({user:a[af],technique:e.t,skill:e.s,target:e.o,...o})
return _(t[ah]),t[aG]?(Ze=t,aI):null}if(b2===e.k)return await D(a[af]),_(it(a[af]+co)),null
if("move"===e.k)return e.p&&bh!==e.p&&rt({xm:1}),await B(a[af],e.p||bh,e.cover?"▲ Cover":null,(e.cover?[]:["cover"])[ba](e.w||[])),_(it(e.cover?a[af]+" takes cover (+2 Defense until they move).":e.w?a[af]+" is no longer "+e.w+bO:a[af]+" moves.")),null
if(b1===e.k)return await Ot({...e,who:a[af]},k),null
if("clear"===e.k)return await B(a[af],e.p||aR,null,[e.w]),null
if(cs===e.k)return e.set[bh]&&rt({xm:1}),await i(e.set),e.reload&&(await _e(await C(),t=>t[ba]("reload:"+r+bw+s(e.reload))),p[1]++),null
if("weak"===e.k)return await He({timed:me({clear:a[af]})}),p[1]++,_(a[af]+"'s Weakens end."),null
if(cp===e.k){const t=await scripts.transform({character:a[af],technique:e.t})
return e.batch||await i({[e.p||aR]:-1}),_(t[ah]),null}if("escape"===e.k){const o=await scripts.challengeShift({actor:a[af],check:"athletic",attribute:cq,opponent:e.foe,opponent_attribute:cq,...e.bonus&&{modifier:e.bonus}})
if(_(o[ah]),o.success)return await n[bY]({valor:f(0,(n[aO]||0)-1)}),st({step:1,escaped:1,id:r}),Ye="escaped",_(a[af]+" gets away with their allies and loses 1 Valor. No XP for this fight: open the next scene near by, the foes still free to hunt them."),await Ut(),aI
await i(fe),t={...t,end_turn:!0}}return null}async function Ut(){const e=()=>(et=se,{fight_over:!0,next_call:"Run Fight."}),t=async()=>(at=await Q({back:!0}),{fight_over:!0,closed:!0})
if(br==typeof Qe[bb]&&"1"!==Qe[bb]){const t=[0,1,2,0]
if(!Ve(t,re[b3]))return e()
await scripts.sceneBonds({by:Ce,request:me({zone:Qe[bb],clear:!0})}),De(t),rt({signal:null})}for(;;){const a=Qe[b3]||{},n=a.saw?a[cJ]?cJ:a.step?"rest":"award":"saw"
if(a.broken&&a.saw){const e=l(await q()),a=xe(e,aY)?.[bn]
return e&&await j({trackers:{[o]:null}}),await G(cw,null),await G("moves",null),nt({}),_("The fight broke off. Continue the scene. Once the crew is safe, run Rest and Recover with pause breather"+(a?" and pause_id "+a+"-rest.":bO)),t()}if(a.saw&&Qe.haul){const t=[0,6,48,4]
if(!Ve(t,1200))return e()
let a
De(t)
try{const e=await scripts.loot({source:a1,...Qe.haul})
_(e[ah]),null!=e.roll&&(a="2d6 → "+e.roll+cC+e.beri.toLocaleString("en-US")+" Beri")}catch(e){if(!/already paid out|No crew ship and no player's character|No Ship called|crew purse is missing|recorded owner is missing/i[b4](e[bL]))throw e;/already paid out/i[b4](e[bL])||_("After fixing the purse, run Loot with source fight, key "+Qe.haul.key+" and foes "+Qe.haul.foes[aC](a8)+bO)}rt({haul:null,plunder:a})
continue}if(!Ve(n,re[n]||re[b3]))return e()
De(n),"award"===n&&a.lost&&Xe&&(await G(bH,Qe),p[1]++)
const r=await X({close:a})
if("saw"!==n&&cJ!==n||(We(n,r),p[1]+=(r.saves||0)-ne[n][1]),r[bu]?.[aa]){const e="Tell it this way at the close: "+r[bu][aC](". ")+bO
k[ak](e)||_(e)}_(r[ah])
const s=Qe.plunder
if(nt(r[b3]?{...Qe,close:r[b3]}:{}),!r[b3]){a.settled&&await j({people:be(a.settled.map(e=>[e,{side:aB}]))})
const e=r.victory_card,n=await q(),o=(e,t)=>xe(n[aX][bj](t=>t[af]===e),t)?.[bn],l=o("Quest log","Current season"),c=+/^Episode (\d+) of /.exec(o("Episode","This episode")||"")?.[1],u=l&&"Not set"!==l&&c
return u&&await L(game,"Episode review",{arc:l,episode:c,turn:i||0,place:n.place?.[af],source:a1}),{...await t(),victory_card:s&&e?{...e,children:[...e[cK],Ae("Loot",s)]}:e,...u&&{next_call:bT}}}if(r[aV])return e()}}})(t,{...a,game,spent:p})
return b}(t,a),card({attack_card:e,turns:t,hits:a,settlement:n,victory_card:r,player_turn:i,fight_over:o}){const s=e?.[aG],l=[]
for(const e of[(t||[])[ax](-6),a||[]])e[aa]&&l[aE]({type:"Facts",props:{items:e.map(e=>({label:(e[aK]||e.title)[ax](0,60),value:(e[aK]?e.plan||"acts":e[b5]||"-")[ax](0,160)}))}})
const c=(e,t,a,n,r)=>({type:"Button",props:{label:e,variant:"choice",...n},on:{press:{action:t,params:a,...!r&&n[aK]&&{confirm:{title:"Spend 3 Valor?",message:n[aK]}}}}})
if(n&&l[aE](Ae("Settlement offered",n.names[aC](a8)),ge([c("End Fight","endFight",{},{turn:"I accept the settlement. End the fight."},1)])),s){const{valor_spent:t,pick:a,report:n}=e,r=ab===s[aM],i=s.id
l[aE](Ae((r?"Missed by "+s.missed_by:"Hit by a margin of "+(s.missed_by-1))+(n?.roll?cC+n.roll:""),t))
const o=(r?s.crew:[""]).map(e=>{const n=a===e,r=t?"Used.":null!=a?n?"Chosen.":"Clear first.":""
return c(e?"Teamwork from "+e+": +3, their 3 Valor":"Determination: +5, 3 Valor",cI,{id:i,ally:e},{description:e?"Hit for "+s.hit_for+bO:"The hit misses you.",selected:n,disabled:!!r,reason:r,...n&&{meta:"#1",className:"ring-1 ring-amber-400"}})})
if(o[aa]){const e=!!t||null==a,n=e?{disabled:e,reason:t?"Used.":"Choose first."}:{}
o[aE](c("Clear",cI,{id:i},n),c("Play reaction",r?cx:bR,r?{id:i,ally:a||""}:{id:i},e?n:{turn:r?a+" spends 3 Valor on Teamwork: my attack on "+s.target[af]+" hits.":"I spend 3 Valor on Determination: the hit misses me."})),l[aE](ge(o))}}const u=l[ac](Boolean)
return r?{...r,children:[r[cK][0],...u,...r[cK][ax](1)]}:u[aa]?(f=i?i+"'s turn":o?"The fight is over":"Fight",d=Re({gap:cu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/13adf297-339b-473a-abc8-6dfcb4b78111",className:"relative self-center w-72 h-24 shrink-0 pt-6 text-center"},[Ie("Fight","#5a3a1a","text-xs tracking-widest uppercase"),Ie(f,"#2b1a0e","max-w-44 truncate text-xl font-serif font-bold italic")]),Re({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[d][ba](u))):null
var d,f},actions:{endFight:{input:{},startsTurn:true,async run(e,{game,result:t}){const a=xe(l(await n(game)),aq),r=a?.[bn][bo](b6)[3]
r&&r===t[al]?.id||R("This offer has expired. Use the current Fight card.")
const i=await we(game),o=cz+r
return i[aT]?.[bd]?.[ak](o)||await _e(i,e=>e[ba](o)),{...t,settlement:null,tell_them:null,gm:"The player accepted the settlement. Run Fight with no input to close it."}}},pick:{input:{id:{type:"string"},ally:{type:"string",optional:true}},run:({id:e,ally:t},a)=>$e(a,e,t,!1)},determination:{input:{id:{type:"string",optional:true}},startsTurn:true,run:({id:e},t)=>$e(t,e,"",!0)},teamwork:{input:{id:{type:"string",optional:true},ally:{type:"string"}},startsTurn:true,run:async({id:e,ally:t},a)=>(t||A(),$e(a,e,t,!0))}}})

