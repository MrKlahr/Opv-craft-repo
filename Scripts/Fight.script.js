// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-7a9b6ca260de","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="attack",ac="filter",ad="attacker",af="name",ag="flunky",ah="tell_them",ai="isPlayer",aj="soldier",ak="includes",al="settlement",am="referenceId",an="Start a Fight",ao="people",ap="enemy",aq="Last player end",ar="boost",au="end_turn",av="fighters",aw="ally",ax="slice",ay="technique",az="operationAvailability",aA="defender",aB="neutral",aC="join",aD="count",aE="push",aF="number",aG="valor_offer",aH="square",aI="offer",aJ="startsWith",aK="turn",aL="field",aM="fileTypeSlug",aN="side",aO="reaction",aP="refused",aQ="valor",aR="Support",aS="entries",aT="scene_state",aU="fields",aV="run_again",aW="encounter",aX="trackers",aY="Fight ID",aZ="out_of_reach",a$="monster",a_="targets",a0="fight",a1="hidden",a2="break_off",a3="moved_too_far",a4=" (put their token back on ",a5="round",a6="blow",a7="master",a8=", ",a9="Fighters",ba="concat",bb="signal",bc="rush_through",bd="card_marks",bf="replace",bg="file",bh="Move",bi="current",bj="find",bk="some",bl="next_call",bm="label",bn="text",bo="split",bp="$name",bq="normal",br="string",bs="start",bu="conditions",bv="Flunkies standing",bw=":",bx="marks",bA="Cleared Flunkies",bB="npc_type",bC="Promoted",bD="dead",bE="standard",bF="stringify",bG="row",bH="now",bI="Effects",bJ="defense",bK="toLowerCase",bL="message",bM="every",bN="npcType",bO=".",bP="Rounds closed",bQ="handoff",bR="determination",bS="weather",bT="Run Do First.",bU="out of reach.",bV="details",bW=" ",bX="MOVE_BLOCKED",bY="update",bZ="Attack",b$="watching",b_="sensed",b0="ground",b1="swap",b2="defend",b3="close",b4="test",b5="value",b6="|",b7="spent",b8="down",b9="order",ca="done",cb="Moves used",cc="wait",cd="leaps",cf="Fight spot",cg="settlementSerial",ch="—",ci="character",cj="pending",ck="moved",cl="townsfolk",cm="Takedowns",cn="through",co=" Defends.",cp="transform",cq="dexterity",cr="away",cs="pips",cu="none",cv="starting_valor",cw="receipts",cx="teamwork",cy="forEach",cz="settled:",cA="rush_to",cB="todo",cC=" · ",cD="blocked",cE="stamina",cF="records",cG="$fileTypeSlug",cH="standing",cI="pick",cJ="bonds",cK="children"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aH]||"")
return t?[t[1][bo]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[b4](e)?6.56:/^km/i[b4](e)?.002:2
async function n(game){const e=JSON.parse(JSON[bF](await game.currentState.get())),n=e.map&&e.map.grid&&e.map.grid[aH]
return t=n&&n[b5]?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const i=e(n),o=e(r),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0,l=s>=2?a/s:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const i=e=>a7===e?2:1,o="Valor combat",s=e=>String(e??"")[bK](),l=e=>(e&&e[aX]||[])[bj](e=>e[af]===o),c=e=>{const t=e&&e[bV]||{},a=t.hp??t.HP,n=/^\s*(-?\d+)/.exec(a??"")
return aF==typeof a?a:n?+n[1]:null},u=e=>e?e[ai]?aw:e[aN]||aB:aB,d=e=>Boolean(e)&&!e.out,f=Math.max,h=Math.min
function p(e){return e&&ch!==String(e).trim()?String(e)[bo](" | ").map(e=>e.trim())[ac](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[ax](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[b4](a),body:s(a[bf](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function m(e){const t=e.map(e=>e.of&&e.of[af]||e[bg]&&e[bg][af]||e[af])[ax](0,25)
return{label:("Defeated "+[...new Set(t)][aC](a8))[ax](0,80),enemies:t}}function g(e,t){const a=e=>t[bk](t=>s(e[af])===s(t[af])||s(e[af])[aJ](s(t[af])+bW)),n=e=>!e[bg]&&e.of&&(e.of[am]||e.of[af]),r=e[ao][ac](a).map(n)[ac](Boolean)
return e=>a(e)||r[ak](n(e))}function w(t){for(const a of t[ao])for(const n of t[ao]){const t=a!==n&&a.distances?a.distances[n[af]]:null,i=e(a),o=e(n),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0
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
return t})(e[0])+e[1],T=e=>({col:e[0]-1,row:e[1]-1}),j=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),M=(t,a,n,r)=>{const i=a[ao][bj](t=>t!==n&&t[aH]&&String(e(t))===String(r))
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
throw e}}const q=(e,t)=>(e&&e.skill_files||[])[ba](e&&e.flaw_files||[]).flatMap(e=>(e&&e.tr||[])[ac](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),N=e=>!!e&&aF==typeof e.hp&&e.hp<=(e=>e&&(e[aQ]||0)>=2&&q(e,"falls")[bk](e=>"stand"===e.does)?-(e.health_increment||Math.ceil((e.max_hp||0)/5)):0)(e),C=(e,t)=>e[ac](e=>e.does===t).reduce((e,t)=>e+t.n,0),I=(e,t)=>Boolean(t)&&((e&&e[aT]||{})[bd]||[])[ak]("roll:"+t)
function R(e){throw new Error(e)}function A(){R("This roll can't be changed any more.")}const B="Script Memory",E=async(game,e)=>await game.files(B).get(B)||(e?await game.files(B).create({name:B,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),O=async(game,e,t)=>{const a=await E(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bF](n))}
async function $(game,e,t,a){const n=await E(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[bY]({[e]:r})}const D=(game,e)=>O(game,bx,e),L=(game,e,t)=>$(game,bx,e,t),W=(game,e)=>O(game,"jobs",e),V=(game,e,t)=>$(game,"jobs",e,t),G=e=>e.place?.[bg]?.[am]||e.place?.[af]||JSON[bF](e.travel||null),J=e=>e?.[aU][bj](e=>aY===e[bm])?.[bn]||"legacy"
async function U(game,e,t){const a=await D(game,bA)
return a?.place===G(e)&&a[a0]===J(t)?a.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const H=e=>s(e[af])[bf](/ \d+$/,""),z=(e,t)=>s(e[af])===s(t[af])||e[aD]>1&&H(e)===H(t)
function K(e,t){return t.map(t=>JSON[bF]([G(e),e.time,e.purpose,e[ao][ac](e=>z(t,e)).map(e=>[e[af],(e[bg]||e.of)?.[am],e[aN],!!e[ai],"unseen"===e[a1]?.how]).sort()]))}const Q=e=>scripts.fightRoster({...e,by:Ne}),X=e=>scripts.fightBoost({...e,by:Ne}),Z=(e,t)=>e[ao][bj](e=>s(e[af])===s(t)),Y=(e,t)=>e[ao][bj](e=>e[af]===t)
function ee(e,{d:t,x:a=[],l:n=[],through:r=[]}){const i=[t,...a,...n,...r][ac](Boolean).map(t=>e[ao][bj](e=>e[af]===t))
return i[bM](Boolean)&&i.map(e=>[e[bg]?.[am],e.of?.[am],e[aN],e[aH]][aC](b6))[aC](";")}const te=(()=>{const e=[ag,aj,"swarm","summon"],t={hp:{character:{value:"hp",max:"max_hp"}},valor:{character:{value:aQ,max:"max_valor"}},stamina:{character:{value:cE,max:"max_stamina"}}}
function a(e,t,a){const n=(e,t=1)=>({kind:aD,label:e,value:t,min:0,max:t,tone:"good",display:cs}),r=[n(bZ,i(e)),n(bh)]
return ag!==e&&r[aE](n(aR,t||1)),r[aE]({kind:bn,label:bI,text:a?"▼ Surprised · 1 rds":ch}),r}const r=[[1,"Hired Thug",ag],[2,"Bandit",ag],[2,"Pirate Deckhand",ag],[2,"Town Guard",ag],[4,"Dockside Brute",aj],[4,"Smuggler",ag],[4,"Street Brawler",aj],[5,"Bounty Hunter",aj],[5,"Castle Guard",ag],[5,"Pirate Raider",ag],[6,"Guard Captain",aj],[6,"Gunslinger",aj],[6,"Hired Blade",ag],[6,"Pirate Gunner",ag],[6,"Wandering Swordsman",aj],[7,"Martial Artist",aj],[7,"Ninja",aj],[8,"Slave Catcher",ag],[9,"Fish-Man Brawler",aj],[9,"Mercenary Sniper",aj],[9,"Pirate Officer",aj],[10,"Seasoned Pirate",ag],[10,"Wandering Samurai",aj],[11,"Assassin",aj],[12,"New World Pirate",ag],[13,"Veteran Bounty Hunter",aj],[13,"Veteran Enforcer",ag],[14,"Elite Ninja",aj],[14,"Royal Knight",aj],[18,"Ronin Master",aj]]
function c(e,t){const a=ag===t||"swarm"===t,n=r[ac](e=>ag===e[2]===a),i=n[ac](t=>t[0]<=e+(a?0:1))
return(i[aa]?i:n).sort((t,a)=>Math.abs(t[0]-e)-Math.abs(a[0]-e)||a[0]-t[0])[ax](0,2)}const u=e=>((e[aX]||[])[bj](e=>"Party"===e[af])?.[aU]||[])[ac](e=>cF===e.kind&&"Player faction"!==e[bm]).flatMap(e=>e[aS]||[]).map(e=>String(e.ref?.[af]||"")[bK]())[ac](Boolean),d=(e,t,a=t[bg]?.[af])=>[t[af],a][bk](t=>t&&e[ak](String(t)[bK]())),f=(e,t)=>{const a=s(t),n=e[ao]||[]
return n[bj](e=>s(e[af])===a)||n[bj](e=>s(e[af])[aJ](a+bW)&&/^\d+$/[b4](e[af][ax](a[aa]+1)))||n[bj](e=>s(e[af])[aJ](a+bW))}
async function h(game,e,t,a){if(!t||t[ai]||aw===t[aN]||ap===t[aN])return!1
const n=d(u(e),t,a)?aw:ap
return await game.currentState.update({people:{[t[af]]:{side:n}}}),t[aN]=n,ap===n}async function p(game,e,t){const a=f(e,t)
if(!a||!a[bg]||"npc"!==a[bg][aM])return null
let n
try{const e=await game.files("NPC").get(a[bg])
n=e?.[a$]&&await game.files("Monster").get(e[a$])}catch(e){}return(n||await game.files("Monster").get(a[af]))?.[bp]||"Townsfolk"}const m=e=>Boolean(e.map?.grid&&!e.map.isParentMap),g=async(game,e)=>e[aH]&&m(await n(game))?{at:/^[A-Z]+\d+/.exec(e[aH])[0]}:null
async function w(game,e,t,a,n,r,i){if(!m(e))return!1
const o=u(e),s=i||(d(o,{name:t},a[bp])?aw:ap),l=(e[ao]||[])[bj](e=>!e.out&&e[aH]&&(e[ai]?aw:e[aN])===s)
return await game.currentState.update({arrive:[{...n||r>1&&ag===a[bB]&&a$===a[cG]?{name:t,of:a}:{file:a},side:s,...l?{at:{beside:l[af]}}:{}}]}),!0}const y=(e,t)=>ag!==e[bB]||!t?.[bV]?.leader&&"npc"!==t?.[bg]?.[aM]?e[bB]||bq:aj
async function k(game,e,t,a,n){const r=await g(game,e),i=e[bg][am],o=(await D(game,"Wounds")||{})[i],s=o&&o.at==G(n)?o.hp:null,l=ag===t[bB]?function(e,t){const a=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e.level+(e.stat_mods?.max_health||0))/2)
return{leader:a,hp:t??a}}(t,s):null!=s?{hp:s}:null
await game.currentState.update({leave:[e[af]]}),await game.currentState.update({arrive:[{name:e[af],of:t,side:e[aN]||ap,...e.area&&!r?{area:e.area}:{},...r,...e[a1]?{hidden:e[a1]}:{},...l&&{details:l}}]}),await L(game,bC,{...await D(game,bC)||{},[e[af]]:{id:i}}),a[aE](e[af]+" fights as one "+t[bp]+(e[aH]&&!r?a4+e[aH]+")":"")+". Do First brings them back by their NPC file after the fight.")}return{troopFor:c,canJoin(e,t){const a=Z(e,t)||{name:t}
return aw===a[aN]||ap===a[aN]||d(u(e),a)},async run({fighters:r,encounter:i,close_start:b,orders:_,ambushed:v,requested:x},{game,T0:S,used:T}){const j=game.currentTurn,M=()=>n(game),F=e=>fe(game,e)
let P=await M()
const N=await W(game,an),I=e=>s(e[af]),A=({name:e,of:t,count:a})=>({name:e,...t&&{of:t},...a&&{count:a}}),B=N?N.f[ac](e=>P[ao][bk](t=>z(e,t))):[],E=N&&B[aa]<N.f[aa],O=N&&(!r||x&&x===N.requested||r[aa]===B[aa]&&r[bM](e=>B[bk](t=>I(t)===I(e)))),$=O?N.r:null
O&&(i=null,r=B,_||=N.o,v||=N.a)
const L=O&&N[b$],G=L||function(e,t=[]){const a=u(e),n=e=>t[bk](t=>t.turned&&t[af]===e[af])
return e[ao][bk](e=>!(ap!==e[aN]||e.out||e[a1]&&b_!==e[a1].how||n(e)))?e[ao][ac](e=>!e[ai]&&aw!==e[aN]&&(ap!==e[aN]||n(e))&&!d(a,e)).map(e=>s(e[af])):[]}(P,N?.r)
if(!L&&G[aa]){r=r?.[ac](e=>!G[ak](s(f(P,e[af])?.[af])))
const e={}
for(const t of P[ao])ap===t[aN]&&G[ak](s(t[af]))&&(e[t[af]]={side:aB},t[aN]=aB)
he(e)[aa]&&await F({people:e})}if(v&&!["party","foes"][ak](s(v))&&R("ambushed is party or foes: the side caught by surprise"+ie),i||r?.[aa]||R("Set sides with update(), then run Fight with no input."),r?.[aa]>12&&R("The Fighters table holds at most 12 rows. Group Flunkies as {name: <token>, of: <Monster>, count: <number>}."),(!$||E)&&!i){const e=u(P)
r[bk](t=>{const a=f(P,t[af])
return a?!(a.out||a[ai]||aw===a[aN]||ap!==a[aN]&&d(e,a)):t.of&&m(P)&&!e[ak](s(t[af]))})||R('Nothing was started: no one in fighters is a foe. Set side: "enemy" with update(), then run Fight.')}let J=[],H=[0,0,0],X=!1
if(!$){const e=i&&(i.level||(await ge(game))?.level||1),t=await Q({...i&&{encounter:{...i,level:e,close:!!b,...i.faction?{}:{generic:c(e,ag)[0][1]}}},...b&&{close_start:b},...r&&{fighters:r.map(A)}})
H=t[b7],r=t[av]||r,J=t.notes,X=t.spread,P=await M()}const Z=[]
for(const e of r){const t=s(e[af])
Z[ak](t)&&R(e[af]+" is named twice. Each fighter and each Flunky group gets one entry."),Z[aE](t)}const Y=e=>(e>=0?"+":"")+e,ee=()=>de.map(e=>bW+e)[aC](""),te=()=>Date[bH]()-S>1500,ae=(e,t)=>(e[bj](e=>I(e)===I(t))||{count:0})[aD]??1,ne=N&&(O||N.n===j)?N.r[ac](e=>ae(r,e)===ae(N.f,e)):[],re=ne.map(e=>({...e,npcType:e[bN]||bq,count:e[aD]||1,valor:e[aQ]??"?"})),se=re.map(I),le=r[ac](e=>!se[ak](I(e))),ce=le.findIndex(e=>e[aD]>1),ue=le[ax](0,te()?1:ce+1||12),de=[...J,...X?["The foes spread from the clump. The party holds its position."]:[]]
let pe=0
for(const e of ue)e.of||(e.of=await p(game,P,e[af])||void 0)
const me=ue.map(e=>e.of||f(P,e[af])?.[bg]?.[af]||e[af]),ye=me[aa]?await game.files("Character").getMany(me):[],ke=me[ac]((e,t)=>!ye[t]),be=ke[aa]?await game.files("Monster").getMany(ke):[],_e=e=>ye[e]||be[ke.indexOf(me[e])],ve=me[bj]((e,t)=>!_e(t))
var Se
ve&&R("No Character or Monster file called "+(Se=ve)+(/^marine$/i[b4](Se)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+Se+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'))
const Te=[]
for(const e of r[ac](e=>!f(P,e[af]))){const t=ue.indexOf(e),a=e.of||e[af],n=m(P)&&(t>=0&&_e(t)||await we(game,a)||await game.files("Monster").get(a))
n?(await w(game,P,e[af],n,e.of,e[aD]),P=await M()):Te[aE](e[af])}Te[aa]&&R("Not in the scene: "+Te[aC](a8)+ie+" Bring each one in with update() (arrive) and place their token. Then run Fight again.")
const je=ue[ce],Me=je&&_e(ce)
ag===Me?.[bB]&&a$===Me[cG]&&(await async function(game,e,t,a,n,r,i){const o=l(e),s=o?await U(game,e,o):[],c=t[aD],u=await(async e=>{const t=await Q({group:e})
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
const n=_e(t),r=y(n,f(P,a[af])),i=+n.initiative||0,o=await game.roll("1d10"+Y(i),{reason:a[af]+" initiative",kind:"chance",show:cu}),s=!!ye[t]&&!a.of&&!e[ak](r)
s&&aF==typeof n[aQ]&&n[aQ]!==(n[cv]||0)&&await n[bY]({valor:n[cv]||0})
const l=f(P,a[af]),c=l?{...l}:null,u=await h(game,P,c,n[bp])
if(c&&!c[ai]&&a.of&&"npc"===c[bg]?.[aM]&&I(c)===I(a))await k(game,c,n,de,P)
else if(c&&!c[ai]&&!c[bg]&&!c.of&&I(c)===I(a)){const e=await g(game,c)
await F({leave:[c[af]]})
const t={name:c[af],of:n,side:c[aN]||ap,...c.area&&!e&&{area:c.area},...e,...c.what&&{what:c.what},...c[bV]&&he(c[bV])[aa]&&{details:c[bV]},...c[a1]&&{hidden:c[a1]}}
await F({arrive:[t]}),de[aE](c[af]+" now stands in the scene as one "+n[bp]+(c[aH]&&!e?a4+c[aH]+")":"")+bO)}const d=n.skill_files?.[bk](e=>"danger-sense"===e?.key)&&{ds:1}
re[aE]({...d,lv:n.level||1,side:c?c[ai]?aw:c[aN]||"":"",name:a[af],score:o.total,npcType:r,count:a[aD]||1,sup:1+C(q(n,aK),"support"),valor:s?a7===r?a7:bq:"",...u&&{turned:1}})}if(le[aa]>ue[aa])return O&&(x=N.requested),await V(game,an,{f:r.map(A),r:re,stamp:K(await M(),r),watching:G,n:j,requested:x,o:_,a:v}),{spent:H,run_again:!0,tell_them:"Initiative so far: "+re.map(e=>e[af]+bW+e.score)[aC](a8)+bO+ee()}
N&&await V(game,an,null)
const Pe=await D(game,bC)||{}
for(const e of re)ag!==e[bN]||Pe[e[af]]||(pe+=e[aD]||1)
if(re.sort((e,t)=>t.score-e.score),!re[bk](e=>ap===e[aN]))return{spent:H,stopped:!0,tell_them:"No standing foe. Play the scene."}
const qe=re[ac](e=>e.turned).map(oe)
for(const e of P[aX]){if(!xe(e))continue
const{name:t,...a}=e,n=e[aU][ac](e=>b9!==e.kind)
await F({trackers:{[e[af]]:n[aa]?{...a,fields:n}:null}}),de[aE](e[af]+" gave up its turn order to this fight"+(n[aa]?"; its other fields stay.":" and ended."))}const Ne=s(v),Ce=e=>"party"===Ne?aw===e[aN]:"foes"===Ne&&aw!==e[aN],Ie=e=>re[ac](t=>Ce(t)&&!t.ds===e).map(oe),Re=Ie(!1),Ae=Ie(!0)
Ae[aa]&&de[aE]("Surprised in round 1 (-2 Defense): "+Ae[aC](a8)+bO),Re[aa]&&de[aE]("Danger Sense: "+Re[aC](a8)+" saw it coming and "+(Re[aa]>1?"are":"is")+" not Surprised."),await F({trackers:{[o]:{lasts:"game",fields:[{kind:b9,label:"Turn order",show:["hp",cE,aQ],types:[ci,a$],sources:t,entries:re.map(e=>({name:e[af],score:e.score})),round:1},{kind:aD,label:bv,value:pe,min:0,display:aF},{kind:cF,label:a9,each:a(bq),entries:re.map(e=>({ref:{name:e[af]},fields:a(e[bN],e.sup,Ce(e)&&!e.ds)}))},{kind:aD,label:bP,value:0,min:0,display:aF,hidden:!0},{kind:"list",label:"Valor holders",hidden:!0,items:re[ac](e=>e[aQ]&&!("?"===e[aQ]&&(ag===e[bN]||e[aD]>1)))[ax](0,16).map(e=>({text:e[af],state:ca,...a7===e[aQ]&&{note:a7}}))},{kind:"list",label:cb,hidden:!0,items:[]},{kind:bn,label:aY,text:"fight-"+j,hidden:!0}]}}}),_?.[aa]&&de[aE](...(await scripts.challengeShift({orders:{list:_,rows:re.map(e=>({name:e[af],side:e[aN]})),id:"fight-"+j}})).notes)
const Be=(e,t)=>re[ac](a=>a[aN]===e&&aF==typeof a.lv&&(!t||t[ak](s(a[af])))).sort((e,t)=>t.lv-e.lv)[0],Ee=u(P),Oe=P[ao][ac](e=>e[ai]).map(e=>s(e[af])),$e=Ee[aa]&&Be(aw,[...Ee,...Oe])||Be(aw),De=Be(ap),Le=P[ao][ac](e=>!e.out&&!e[ai]&&!r[bk](t=>z(t,e)))[ax](0,6).map(e=>e[af]+(e[aN]?" ("+e[aN]+")":"")),We=$e&&De&&De.lv-$e.lv>=5?De[af]+" is level "+De.lv+"; the party's best is level "+$e.lv+". Before the first turn, tell the player in one line of out-of-character table talk that escape is their way out (Escape the fight on their turn card); no character says a level. "+De[af]+" does not kill at this meeting: how they spare follows their personality.":null
return{spent:H,tell_them:"Initiative: "+re.map(e=>e[af]+(ag===e[bN]&&e[aD]>1?" (group of "+e[aD]+")":"")+bW+e.score)[aC](a8)+bO+(qe[aa]?bW+qe[aC](" and ")+" now "+(qe[aa]>1?"fight as foes":"fights as a foe")+bO:"")+(We?" Out of their league: "+We:"")+ee(),watching:G,ambush:v?1:null,not_fighting:Le[aa]?Le:null}}}})(),ae=[20,30,100,40],ne={turn:[5,4,18,1],boost:[2,3,7,3],row:[0,0,0,0],start:[3,6,14,7],join:[6,2,14,1],saw:[0,8,40,0],bonds:[0,9,12,0],award:[6,12,40,2],rest:[6,12,40,0],field:[6,12,20,12]},re={turn:1400,act:2200,saw:1600,bonds:1400,close:2400},ie=". Nothing was rolled.",oe=e=>e[af],se="Run Fight again.",le=" not applied",ce=le+". Send it again with the next Fight call.",ue="Write what is still untold as story text first. Then run playerTurn once now, even if it failed earlier. Wait for the player.",de={Attack:0,Move:0,Support:0},fe=(game,e)=>game.currentState.update(e),he=Object.keys,pe=JSON.stringify,me=e=>({type:"Actions",props:{align:"stretch"},children:e}),ge=game=>game.playerCharacter(),we=(game,e)=>game.files("Character").get(e),ye=e=>(e?.[aT]?.[bd]||[])[ac](e=>e[aJ]("act:")),ke=Object.fromEntries,be=(e,t,a=e[aT]||{})=>e[bY]({scene_state:{...a,card_marks:t(a[bd]||[])}}),_e=e=>ke(e[ao][ac](e=>e[aH]).map(e=>[e[af],e[aH]])),ve=(e,t)=>e?.[aU][bj](e=>e[bm]===t),xe=e=>e?.[aU][bj](e=>b9===e.kind),Se=(e,t,a)=>ve(e,a9)?.[aS]?.[bj](e=>e.ref&&s(e.ref[af])===s(t))?.[aU]?.[bj](e=>e[bm]===a),Te=e=>t=>t.map(t=>aD===t.kind&&t[bm] in e?{...t,value:-1===e[t[bm]]?f(0,(t[b5]||0)-1):e[t[bm]]}:t),je=(e,t)=>a=>a.map(a=>{if(bn!==a.kind||bI!==a[bm])return a
const n=p(a[bn]).map(e=>e.raw)[ac](e=>!t?.[bk](t=>s(e)[bf](/^[▲▼]\s*/,"")[aJ](t)))
return e&&!n[bk](t=>s(t)===s(e))&&n[aE](e),{...a,text:n[aa]?n[aC](" | "):ch}}),Me=e=>e.out||(c(e)??1)<=0,Fe=(e,t)=>e[ao][ac](e=>!e[ai]&&ap===e[aN]&&t(e)),Pe=async(game,e,t)=>t[ba]((await U(game,e,l(e)))[ac](e=>ap===e[aN]))
async function qe(game,e,t){const a=g(e,t[aS]),n=Fe(e,a)
if(n[bM](Me)){const t=await Pe(game,e,n)
if(t[aa])return{won:t}}const r=e[ao][ac](e=>(e[ai]||aw===e[aN])&&a(e)),i=r[ac](e=>!Me(e))
if(i[aa]&&i[bM](e=>e[ai])){const e=await ge(game)
if(e&&N(e))return{lost:!0}}return!i[aa]&&r[aa]?{lost:!0}:null}const Ne="f5x",Ce=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Ie=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Re=(e,t)=>Ie({gap:cu},[Ce(e,"#fcd34d","font-serif font-bold"),t?Ce(t,"#d9c9a3","text-sm"):null]),Ae=e=>/\bpirates$/i[b4]((e=>String(e||"").trim()[bf](/ +\d+$/,""))(e))
function Be(e){const t=l(e),a=xe(t)
return a&&J(t)+bw+a[a5]+bw+a[bi]}async function Ee(game,e,t){const a=l(e),n=xe(a)
if(!t[cj]||!t[aO]||null==t[cc]||!n)return
const[r,i]=(ve(a,aq)?.[bn]||"")[bo](b6),o=J(a),s=parseInt(t.key?.[ax](o[aa]+1))
if(r!=t[cc]&&(r||1!==s||null!=(t[bQ]??t.cardReply)))return
if(!n[aS][bk](e=>e[af]===i)||ap!==Y(e,i)?.[aN]||ve(a,bP)?.[b5]!==s-1||t.key!==o+bw+s+bw+i||!t[aO][aJ](o+":R"+s+bw+i+bw))return
const c=(await O(game,a0,cw))?.[0]
return c?.[bn]==="id:"+t[aO]&&ca===c.state?{current:i,round:s}:void 0}async function Oe({game,result:e},t,a,r){const i=e.attack_card,o=i?.[aG],s=await ge(game)
o&&s&&!i.valor_spent&&!I(s,o.id)||A()
const l=t=>({...e,attack_card:{...i,pick:null,...t}})
if(null!=i.at||null!=t){const e=await n(game),c=e[ao][bj](e=>e[ai]&&e[af]===o.who),f=await O(game,a0,bH)
if(t&&t===o.id&&f?.[aO]===t&&i.at&&c?.[bg]?.[am]===s.$referenceId&&bD!==s[az]||A(),i.at===Be(e)||bJ===o[aN]&&i.at===f.key&&await Ee(game,e,f)||A(),!r&&null==a)return null==i[cI]&&A(),l();(r?i[cI]===a:null==i[cI])&&(a?o.crew[ak](a):bJ===o[aN])||A()
const h=a?await we(game,a):s
if(h?.[aQ]>=3||R("Needs 3 Valor."),(bD===h[az]||a&&!((e,t)=>aB===u(t)?[]:e[ao][ac](e=>e!==t&&d(e)&&u(e)===u(t)))(e,c)[bk](e=>e[bg]?.[am]===h.$referenceId))&&A(),a){const t=o.target,a=Y(e,t[af])
d(a)&&(ci===a[bg]?.[aM]?(await we(game,a[bg]))?.$id:null)===t[bg]||A()}if(!r)return l({pick:a})}return l({valor_spent:(await Q({spend:{offer:o,how:a?cx:bR,...a&&{ally:a}}}))[bn]})}export default defineScript({visibility:"player",description:"Use {} for saved choices and run_again. Follow next_call first. On player_turn alone follow tell_them. No helpers. Chat uses attack, boost, join or end_turn. Send settlement before end_turn.",beforeNarrationTrigger:"After Do First, use {} when a card asks for Fight, also run for attacks, ongoing fights or surrender.",input:{fighters:{type:"array",optional:true,description:"Scene sides default. Groups: of, count. Marines: of Marine Sentry.",items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}}},encounter:{type:"object",optional:true,description:"Faction or troops; give entry square or area.",properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1,maximum:24},level:{type:"integer",optional:true,minimum:1},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,description:"Ally orders: attack <foe>, protect <name>, hold.",items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true,description:"Surprised side, party or foes."},close_start:{type:"boolean",optional:true,description:"Start within 8 m."},join:{type:"object",optional:true,description:"A new arrival, or a bystander who comes in: give their side.",properties:{name:{type:"string"},side:{type:"string",optional:true,enum:["ally","enemy"]},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}},attack:{type:"object",optional:true,description:"Chat only. Standing foe starts fight; foe attacking player alone rolls once.",properties:{attacker:{type:"string",optional:true,description:"Current actor or player outside combat."},technique:{type:"string"},defender:{type:"string",optional:true},deathblow:{type:"boolean",optional:true,description:"Explicit intent to kill only."},targets:{type:"array",optional:true,items:{type:"string"}},defense:{type:"string",optional:true,enum:["standard","dodge","resolute","muscle","aura","intuition"]},leaps:{type:"array",optional:true,items:{type:"string"},description:"Chain leaps after defender."},rush_to:{type:"string",optional:true,description:"Landing square; omit to land beyond defender."},rush_through:{type:"array",items:{type:"string"},optional:true,description:"Off-grid Rush foes."},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true}}},boost:{type:"object",optional:true,description:"Chat Boost, Healing, Barrier or active Skill.",properties:{user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},accept:{type:"boolean",optional:true}}},end_turn:{type:"boolean",optional:true,description:"Player ends turn in chat."},settlement:{type:"array",optional:true,items:{type:"string"},description:"All standing foes offering terms; [] to refuse."},break_off:{type:"string",optional:true,description:"Reason for a draw."},field:{type:"object",optional:true,description:"Terrain or storm; outside combat, effect only.",properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true,minimum:0},abundance:{type:"integer",optional:true,minimum:1,maximum:10},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(t,a)=>async function(t,a){const r=a.game,i=r.currentState,p=[0,0,0],k=new Map,game={currentState:{get:()=>i.get(),turnOrder:()=>i.turnOrder(),update:(...e)=>(p[0]++,i[bY](...e))},files:e=>{const t=r.files(e)
return{get:async(a,n)=>{const r=!n&&a&&e+b6+(a[am]||a.slug||a[af]||a),i=r&&k.get(r)
if(i)return i
p[1]++
const o=await t.get(a,n)
return r&&o&&k.set(r,o),o},getMany:(e,...a)=>(p[1]+=(e||[])[aa]||1,t.getMany(e,...a)),create:(...e)=>t.create(...e)}},roll:(...e)=>(p[2]++,r.roll(...e)),playerCharacter:async()=>{const e=k.get("pc")||(p[1]++,await r.playerCharacter())
return e&&k.set("pc",e),e},currentLocation:()=>(p[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},b=await(async(t,{game,spent:a})=>{const r=Date[bH](),i=game.currentTurn,p=[0,0,0,0],k=[],b=[],_=(...e)=>k[aE](...e),j=e=>fe(game,e),M=()=>game.currentState.turnOrder(),q=()=>n(game),C=()=>ge(game),A=async(e,t)=>{const a=l(await q())
if(!a)return
const{name:n,...r}=a
await j({trackers:{[o]:{...r,fields:a[aU].map(a=>a9!==a[bm]?a:{...a,entries:a[aS].map(a=>a.ref&&s(a.ref[af])===s(e)?{...a,fields:t(a[aU])}:a)})}}})},B=(e,t,a,n)=>A(e,e=>je(a,n)(Te({[t]:-1})(e))),D=e=>B(e,bZ,"▲ Defending"),G=(e,t)=>$(game,a0,e,t)
let U=!1,H=0
const me=e=>16-(ve(l(e),cb)?.items?.[aa]??16),Ce=e=>H>0&&{turn:[5,2,16,1],boost:[2,2,6,3]}[e]||ne[e]||e,Ie=(e,t,a)=>[e+3,e+(H>e?3:4),e+13,e+2].map((n,r)=>n+(t||0)*[5,5,14,3][r]+(a?e*[0,1,2,1][r]:0)),Oe=(e,t)=>Ie(1+(e[a_]||[])[aa]+(e[cd]||[])[aa]+(e.with||[])[aa],t,e.deathblow),$e=e=>{bG!==e&&(U=!0),Ce(e)[cy]((e,t)=>{p[t]+=e})},De=[],Le=(e,t)=>{const a=Ce(e),n=t?.[b7]
p[1]+=n?.[3]||0,t?.fired&&De[aE](...t.fired),aK!==e&&ar!==e||H--,n&&[0,2,3][cy]((e,t)=>{p[e]+=n[t]-a[e]})},We=(e,t)=>(!U||Ce(e)[bM]((e,t)=>p[t]+(1===t?0:a[t?t-1:0])+e<=ae[t]))&&Date[bH]()-r<t
function Ve(e,t=re.act){return!!We(e,t)||(Ye=se,!1)}const Ge=(e,t)=>async(a,n=t)=>{$e(n)
const r=await e(a)
return Le(n,r),ar===n&&r.action_spent&&rt(r[ah][ax](0,160)),r},Je=Ge(X,ar),Ue=Ge(e=>scripts.fightMoves({...e,by:Ne}),bG),{rounds:He=[],...ze}=await O(game,a0,bH)||{}
let Ke=ze,Qe=!!He[aa],Xe=null,Ze=null,Ye=null,et=[],tt=null
p[2]+=2
const at=e=>{Ke=e,Qe=!0},nt=e=>at({...Ke,...e}),rt=e=>(e&&nt({beats:(Ke.beats||[])[ba](e)[ax](-18)}),e),it=e=>nt({blow:{...Ke[a6],...e}}),ot=(e,t)=>at({signal:Ke[bb],close:e,haul:t})
if(Ke.next){const{next:e,...a}=Ke
t[av]?.[aa]||(t={...e,...t}),at(a)}if(Ke[a6]&&Ke[a6].at!==i&&(Ke[a6][ca]||Ke[a6].pl&&!Ke[a6].fix||!Ke.on)){const{blow:e,...a}=Ke,n=e.struck&&!Ke.on&&!he(t)[aa]&&await W(game,e.to?an:cf),r=e.to||n?.to
!n||!r||n.n!==e.at||i-n.n>2||r!==(await q()).place?.[bg]?.[am]?at(a):it({to:r,at:i})}const st=e=>Ke[a6]&&!Ke[a6][ca]&&s(Ke[a6].a[ad])===s(e),lt=Ke[a6]?.no&&t[ab],ct="The declared attack is ",ut=ct+"not made: ",dt=e=>{st(e)&&(it({done:1}),_(ut+e+" cannot act."))},ft=()=>Ke[a6][ca]?ct+"settled already.":ct+"kept: Fight makes it on "+Ke[a6].a[ad]+"'s next turn"+(Ke[a6].pl?" in this reply.":bO),ht=(e,t)=>nt({ko:{...Ke.ko,[s(e)]:t}}),pt=e=>{if(e?.code)throw e
return e[bL]},mt=e=>br==typeof e?e:e?.did?.[ac](Boolean)[aC](bW),gt=e=>(Ke[cc]===i&&_("Damage pending. Wait for the player on the Fight card."),{turns:b.map(({did:e,...t})=>t),...Ze&&{attack_card:Ze},...et[aa]&&{hits:et[ax](-6)},...e,run_again:Ye,tell_them:k.map(mt)[ac](Boolean)[aC](bW)||null}),wt=(e,...a)=>((a=a[ac](e=>t[e]?.[aa]??t[e]))[aa]&&_(a[aC](a8)+(a[1]?" were":" was")+e),a),yt=e=>e+"'s action is not made yet. Run Fight with "+(t[au]?"end_turn true":"{}")+" now, before you write."
let kt,bt,_t=Ke.cardReply===i
const vt=async e=>{if(Ze||Ye||await xt(),Ye===se&&Ke[b3])_(Ye="The fight is over but not closed yet. Run Fight again now, before you write: any XP, loot and rest come when it closes.")
else if(Ye===se&&!k[bk](mt)){const e=await M()
e?.[bi]&&_(yt(e[bi]))}tt?.[bl]&&(e={...e,next_call:tt[bl]},Ye=tt.again)
const t=De[aa]&&(await q())[ao][bj](e=>e[ai])?.[af],a=[...new Map(De.map(e=>e[bo](b6))[ac](e=>e[0]===t&&!Ke.tg?.[ak](e[1])).map(e=>[e[1],e])).values()][ax](0,2)
a[aa]&&he(Ke)[aa]&&nt({tg:[...Ke.tg||[],...a.map(e=>e[1])]})
const n=e.player_turn&&!e[bl]&&!Ye,r=n&&!kt,o=a.map(e=>(r?"After that text run":"Then run")+" Trigger with character: "+e[0]+", trait: "+e[1]+", cause: "+e[2]+". ")[aC]("")
if(o&&!r&&_(o.trim()),He[aa]&&(Ye?nt({rounds:He}):(e.rounds=He,n||_("Narrate each completed round through its last action."))),r){const e=He.at(-1)
nt({handoff:i,hk:bt,...null!=Ke[bQ]&&{tell:i}}),_("Nobody has read this yet. Write it now as story text, in "+(e?.facts[0]?"3 to 6 sentences: what each blow did, and one spoken line from someone here other than the player's character. End on the last action named here.":"1 to 3 sentences.")+" No numbers in the story. "+o+"Only after that text run Fight with no input: it opens the card.")}if(Ze){Ze={...Ze,at:Be(await q())}
const e=Ze[aG]
nt({reaction:e.id,wait:bJ===e[aN]?i:null})}else if(Ke[aO]){const{reaction:e,wait:t,...a}=Ke
at(a)}return Qe&&await G(bH,_t?{...Ke,cardReply:i}:he(Ke)[aa]?Ke:null),gt(e)}
async function xt(e,t){e||=await q()
const a=l(e),n=ve(a,bv),r=e[ao][ac](e=>e.out&&!e[bg]&&a$===e.of?.[aM])
if(!a||!(t&&n?.[b5]||r[aa]||xe(a)?.[aS][bk](t=>!e[ao][bk](e=>e[af]===t[af]||e[af][aJ](t[af]+bW)))))return null
if(!Ve([1,1,2+new Set(r.map(e=>e.of[am]||e.of[af])).size,0]))return null
const i=await scripts.loot({source:"combat_cleanup",key:Ne})
return i.changed?$e([i.updates||0,+!!i.archived,i.lookups||0,0]):p[2]+=i.lookups||0,i.changed?await q():null}const St=await q(),Tt=l(St)
if(Ke[cc]===i&&((e,t,a)=>e?.[cc]===t&&e[aO]&&!I(a,e[aO]))(Ke,i,await C()))return gt()
if(Ke[bQ]===i&&!Ke[al]&&!lt){if(Ke.tell){const{tell:e,...t}=Ke
await G(bH,t)}return _(Ke[a6]?.[ca]?ft():"Control already passed back."),wt(ce,al,a2,aC,aL),_(ue),gt({player_turn:St[ao][bj](e=>e[ai])?.[af]})}{const e=await Ee(game,St,Ke)
if(e){await j({turnOrder:e})
const a=e[bi],n=s(t[ab]?.[ad])===s(a),r=await C()
n&&(_(a+"'s attack is already rolled: the "+(I(r,Ke[aO])?"miss":"hit")+" stands."),t[ab]=null),wt(" not used: "+a+"'s turn was still open."+(t[ar]&&s(t[ar].user||r?.[bp])===s(r?.[bp])?" Send boost again on the player's turn.":""),au,ar),t[au]=t[ar]=null}}if(Tt&&!xe(Tt)?.[aS]?.[aa]&&(await j({trackers:{[o]:null}}),await G("moves",null)),Ke[b3]){const e=await Vt(),a=t[av]?.[aa]
a&&(tt=null,nt({next:t}))
const n=await vt(e)
return!n[aV]&&a&&(n[aV]=se,n[ah]=(n[ah]||"")+" That was the last fight's close. The new fight has not started yet: "+se),n}let jt
if(Tt&&he(t)[aa]){const e=ye(await C())[aa]
if(_t||e){t={...t}
for(const e of wt(" not used: the player's card action stands.",ab,ar,au))delete t[e]}jt=e&&!Ke[al]&&(t[al]?.[aa]||t[a2])&&t}if(!jt){const e=await Mt()
if(e)return e}async function Mt(){if(null!=t[a2]){const e=t[a2].trim()
if(e||R("Give a break_off reason."),!Ke.on&&!l(await q())){if(await V(game,an,null),Ke[bs]){const{start:e,...t}=Ke
await G(bH,he(t)[aa]?t:null)}return{closed:!0}}return ot({broken:1,label:e[ax](0,100)}),vt(await Vt())}if(t[al]||Ke[al]){const e=await q(),a=await M()
a?.tracker!==o&&R("No fight is running. Continue the scene.")
const{name:n,...r}=l(e),c=ve(r,aq),u=ve(r,aY)?.[bn],d=e=>{const[t="",a="",n="",,i]=(c?.[bn]||"")[bo](b6),s={kind:bn,label:aq,text:[t,a,n][ba](i?[e||"",i]:e?[e]:[])[aC](b6),hidden:!0},l=c?r[aU].map(e=>e===c?s:e):r[aU][ba](s)
return j({trackers:{[o]:{...r,fields:l}}})},f=Fe(e,g(e,a[aS])),h=f[ac](e=>!Me(e)).map(oe),p=t[al]??Ke[al].names
if(p[aa]){const t=new Set(p.map(s))
t.size===h[aa]&&h[bM](e=>t.has(s(e)))||R("A settlement needs every standing foe. Name only foes who offered terms or surrendered. If anyone still fights, continue combat.")
const a=Ke[al]?Ke[cg]:(Ke[cg]||0)+1,n=Ke[al]?.id??[i,a,u][aC](bw),r=await C()
return r?.[aT]?.[bd]?.[ak](cz+n)?(ot({...m(await Pe(game,e,f)),id:u,label:"Settled "+h[aC](a8)[ax](0,72),step:0,settled:h}),_("The settlement is accepted. Close the fight now."),vt(await Vt())):(Ke[al]||await d(n),nt({settlementSerial:a,settlement:{id:n,names:h}}),_("Combat is paused for the settlement. Show the End Fight button. On a refusal run Fight with settlement as an empty list."),vt({settlement:Ke[al]}))}{Ke[al]||R("There is no settlement to decline. Use Fight for the player's next action.")
const{settlement:e,...a}=Ke
await d(null),at(a),_("The settlement is declined."),t[al]=null}}}if(t[aL]){const e={...t[aL],spaces:t[aL].spaces||1}
if("clear"===e[bS])nt({weather:null,storm:null}),_("The storm is over.")
else{let t=await Je({field:e},aL)
for(;t[aV]&&We(aL,re.act);)t=await Je({field:{spaces:1}},aL)
_(t[ah]),t[aV]&&(Ye=se),e[bS]&&l(await q())&&nt({weather:{weather:e[bS],intensity:e.intensity||0,abundance:e.abundance}})}if(!l(await q()))return vt({})}let Ft,Pt=await q()
if(!l(Pt)){if(_t&&(t[ab]||t[ar]||t[au]))return _("The fight is over: the card's action was played. Tell the story from the results you have."),vt({});(t[ab]?.[cA]||t[ab]?.[bc])&&R("Nothing was rolled. Run Fight with the same attack and no rush_to or rush_through.")
let e=[]
if(t[ab]){const a=t[ab],n=await C(),r=await Q({blow:{attacker:a[ad],defender:a[aA],targets:a[a_],leaps:a[cd],start:!(!t[av]&&!t[aW])}})
if(r[b8])return _(r[b8]),vt({})
_(r.go),r.go&&nt({blow:{a:{...Ot(a),...r.kept,...a[cd]&&{leaps:a[cd]}},hp:n?.hp,at:i,...n&&s(n[bp])===s(a[ad])&&{pl:1}}}),t[ab]=r.go?null:{...a,...r.names},e=r.notes}if(t[ab]||t[ar]){const a=t[ab]?await scripts.fightAttack({by:Ne,defense:bE,...t[ab]}):await X(t[ar])
return Le([0,0,0,0],a),_(a[ah],...e),t[ab]&&a[ab]&&!(await q())[ao][bk](e=>e[ai]&&s(e[af])===s(t[ab][ad]))&&nt({blow:{a:{attacker:t[ab][ad]},at:i,done:1,struck:1}}),t[ab]&&a.outcome&&_(a.outcome),vt({attack_card:a[aG]&&!t[ab]?a:null})}(t[aC]||t[au])&&R("No fight is running. Run Fight with no input to start one from the scene.")
const n=await E(game,!1),o=Pt.place?.[bg]
let l=n?.jobs?.[an]
if(l&&!function(e,t,a,n){if(!(a>=t.n&&a-t.n<=2))return!1
const r=t.f.map(t=>e[ao][bj](e=>z(t,e))),i=K(e,t.f)
return r[bM]((e,a)=>e?!(e.out||!((c(e)??1)>0)||e[a1]&&b_!==e[a1].how||t.stamp&&t.stamp[a]!==i[a]):n)&&(n||r[bk](e=>e[ai])&&r[bk](e=>!e[ai]&&ap===e[aN])&&(t.stamp||t.r[bM](e=>r[bk](t=>t[af]===e[af]&&(t[ai]?aw:t[aN])===e[aN]))))}(Pt,l,i,l.n===i)&&(await V(game,an,null),l=null,!t[av]&&!t[aW]))return _("The scene changed."),vt({})
const u=!l&&!Ke[bs]&&n?.[bx]?.Rematch?.[o?.[am]],d=async()=>{const e=await scripts.restAndRecover({by:"rematch"})
Le(bG,e),e[b7][0]&&(Pt=await q())}
u&&await d()
const f=t[av]?.[bk](e=>Ae(e[af]))&&pe(t[av].map(e=>[s(e[af]),s(e.of),e[aD]]).sort())
let h={fighters:t[av],encounter:t[aW],orders:t.orders,ambushed:t.ambushed,close_start:t.close_start}
const m="ship"===o?.[aM]&&!h[aW]&&!h[av]?.[aa]
if(!l&&(Ke[bs]||[...h[av]||[],...Pt[ao]][bk](e=>Ae(e[af])||m&&ap===e[aN]&&e[bg]))){const e=await(async game=>{const e=await W(game,cf)
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),t=await Ue({roster:pe({old:Ke[bs]||[e?.from,e?.to][ak](o?.[am])&&e?.i||void 0,given:h})})
p[1]++,m&&t[b7][0]&&u&&u[bk](e=>!e.token&&!Pt[ao][bk](t=>t[bg]?.[am]===e.id))&&await d(),t[bs]&&(h=t[bs],Ke[bs]&&nt({start:null}))}if(!l&&!Ke[bs]){const e=Ke[a6]?.a||{},t=await Q({spot:{...h,named:[e[ad],e[aA],...e[a_]||[],...e[cd]||[]][ac](mt)}})
if(t[bl])return Ye=t.again,vt({next_call:t[bl]})
if(t[ca])return _(t[ca]),vt({next_call:bT})
t.left&&_("Too far off to take part: "+t.left+bO),t.input&&(nt({signal:t[bb]}),h=t.input,Pt=await q(),t[ck]&&Ke[a6]?.struck&&it({to:t[ck]}))}let g=(h[aW]&&l?{}:Ke[bs])||(h[av]||h[aW]||!l?h:{})
if(f&&(g={...g,requested:f}),!l&&g[av]?.[bk](e=>cl===s(e.of))){const e=[]
for(const t of g[av])cl===s(t.of)&&await game.files("Ship").get(t[af])||e[aE](t)
g={...g,fighters:e}}const w=async e=>{const t=await te.run(e,{game,T0:r,used:()=>p[0]+a[0]})
return $e(bs),t[b7]?.[cy]((e,t)=>{a[t]+=e}),t},y=await w(g)
return _(y[ah]),y[aV]?(nt({start:await W(game,an)?null:g}),Ye=se,vt({})):y.stopped?(at({}),vt({})):(await L(game,bA,null),await L(game,"Fight loot paid",null),at({on:1,signal:Ke[bb],...y[b$]?.[aa]&&{watching:y[b$]},ambush:y.ambush,...Ke[a6]&&{blow:Ke[a6]}}),y.not_fighting&&_("Not fighting: "+y.not_fighting[aC](a8)+bO),vt(Ve(bG,re[aK])?await Rt():{}))}if(t[aW]||t[av]){const e=t[ab]
t={},_("A fight is already running. A newcomer here with a side joins by itself."+(e?Ke[a6]?bW+ft():" The attack was not made: on "+(e[ad]||"the attacker")+"'s turn run Fight with the attack alone, without fighters.":"")),Ft=e&&!Ke[a6]&&(e[ad]||!0)}const qt=await Rt(Ft)
if(jt)if(t=jt,qt.player_turn)try{return await Mt()}catch(e){_(pt(e))}else wt(Ke.on?ce:le+": the fight is over.",al,a2)
return vt(qt)
function Nt(e){return i+b6+s(e[af])+b6+(e[aD]||"")}async function Ct(e){if(e[aN]){const t=await q(),a=Z(t,e[af]),n=(a?[a]:t[ao][ac](t=>s(t[af])[bf](/ \d+$/,"")===s(e[af])))[ac](e=>!e[ai]&&!e.out&&![aw,ap][ak](e[aN]))[ax](0,e[aD]||1)
n[aa]&&await fe(game,{people:Object.fromEntries(n.map(t=>[t[af],{side:e[aN]}]))})}if(Ke[b$]?.[ak](s(e[af]))&&!te.canJoin(await q(),e[af]))return e[af]+' stays out. Run Fight again with join {name: "'+e[af]+'", side: "ally" or "enemy"} if they come in.'
let t=[ne[aC][0],ne[aC][2],ne[aC][3]]
U=!0,p[1]+=ne[aC][1],Ke[aC]&&nt({join:Ke[aC][ac](t=>s(t)!==s(e[af]))})
try{const a=await Q({join:e})
return t=a[b7],a.added&&nt({more:Nt(e),...a[cc]&&{join:[...Ke[aC]||[],...a[cc]]}}),a[ah]}finally{t[cy]((e,t)=>{a[t]+=e})}}async function It(e){for(;Ke[aC]?.[aa];){if(!Ve(aC))return!0
const[t,...a]=Ke[aC],n=Y(await q(),t)
if(nt({join:a}),n&&!n.out)try{e[aE](await Ct({name:t,...n.of&&!n[bg]&&{of:n.of[af]}}))}catch(a){if("WAITING_FOR_PLAYER"===a?.code)throw a
e[aE](t+" stays out: "+a[bL]),a.code||nt({no:[...Ke.no||[],t]})}}return!1}async function Rt(e){let a=!0
H=me(Pt)
const n=await Ue({timed:"play"})
if(n.beats&&nt({beats:n.beats}),p[1]+=n.saves+n.held,_(...n.said),t[aC]&&_(Ke.more===Nt(t[aC])?"They already joined.":await Ct(t[aC])),t[ar]&&_((await Je(t[ar]))[ah]),lt||!t[ab]||!Ke[a6]||t[ab][ad]&&s(t[ab][ad])!==s(Ke[a6].a[ad])||(_(ft()),t[ab]=null),t[ab]?.[ad]){const e=t[ab],a=(await M())?.[bi]||"",n=e=>s(e)[bf](/ \d+$/,""),r=Z(await q(),a)
if(a&&n(a)!==n(e[ad]))if(t[ab]=null,r?.[ai])_("It is "+a+"'s turn. "+e[ad]+"'s attack was not made: Fight plays "+e[ad]+" on their own turn.")
else if(Ke[a6]&&!Ke[a6][ca])_(e[ad]+"'s attack was not made. "+ft())
else{const t=await C()
nt({blow:{a:e,hp:t?.hp,at:i,...t&&s(t[bp])===s(e[ad])&&{pl:1}}}),_(ft())}}const r=t[ab]&&!t[au]&&(await M())?.[bi],u=r&&Z(await q(),r)
if(u?.[ai]&&(!t[ab][ad]||s(t[ab][ad])===s(r))){const e=await Q({heard:r}),a=(e,t)=>s(e)[bo](" (")[0]===s(t)[bo](" (")[0]
e.a&&e.end&&a(e.a[ay],t[ab][ay])&&a(e.a[aA],t[ab][aA])&&(t[au]=!0)}const d=t[ab]&&await Dt({defense:bE,...t[ab],action_id:"typed:"+i+bw+s(t[ab][ay]),find_rush:!0},!0),h=aI===d
if(lt&&(h||d?.[ab])&&it({no:0}),d&&Xe&&!h)return{}
if((h||d?.[aZ]||d?.[aP]||d?.already_out)&&(t[au]=null),(d||t[au])&&nt({owe:{at:i,end:t[au]}}),h)return{}
for(let n=0;n<60&&!Xe;n++){Pt=await q(),H=me(Pt)
const n=await M()
if(n?.tracker!==o)break
const r=await xt(Pt,a)
if(a=!1,Ye)break
if(r)continue
if(Ke[b0]&&(await Lt(),Ye))break
if(Ke[aC]?.[aa]){if(await It(k))break
continue}for(const e of he(Ke.ko||{})){const t=Z(Pt,e)
if(t&&!t.out&&br==typeof Ke.ko[e]&&(c(t)??1)>0){const{[e]:t,...a}=Ke.ko
nt({ko:a})}}const u=await qe(game,Pt,n),d=u&&(ve(l(Pt),aY)?.[bn]||""+i)
if(u?.won){const e={},t=Array.isArray,a=Object.values(Ke.ko||{})[bk](t)&&await C(),n=e=>e.of?.[af]||e[bg]?.[af]||e[af]
for(const r of u.won){let i=Ke.ko?.[s(r[af])]
t(i)&&(i=I(a,i[1])&&i[0])
const o=i&&Z(Pt,i),l=o?o[bg]?.[af]||o[af]:i
l&&!(e[l]||=[])[ak](n(r))&&e[l][aE](n(r))}return await $(game,bx,cm,ke(Object[aS](await O(game,bx,cm)||{})[ax](-7)[ba]([[d+"-close",e]]))),p[1]++,ot({...m(u.won),id:d,step:0},{key:"Loot from "+d,foes:u.won.map(oe)[ax](0,12)}),Vt()}if(u?.lost){const e=await C()
return e?.[aQ]>=3&&bD!==e[az]&&!Ke.asked?(nt({asked:1}),_("No ally is standing. "+e[bp]+" has "+e[aQ]+" Valor: ask the player once whether they spend Unbreakable (Player Turn with spend Unbreakable), then run Fight."),{lost:!0}):(ot({id:d,step:0,lost:1}),_("No ally is standing. The crew is beaten."),{lost:!0,...await Vt()})}if(Ke.storm){if(!Ve(aL))break
const e=await Je({field:1===Ke.storm?{...Ke[bS],spaces:1}:{spaces:1}},aL)
nt({storm:e[aV]?2:null}),_(e[ah])
continue}const h=n[bi],g=h&&Z(Pt,h),w=J(l(Pt)),y=w+bw+n[a5]+bw+h
if(Ke[cj]?.[aa]&&Ke.key===y){if(await At(Ke[cj],y))break
continue}if(Ke[bb]&&("1"===Ke[bb]?g?.[ai]&&!g.out:n[a5]>1&&null!=Ke[bQ])){const e=[1,2,48,0]
if(!Ve(e,re[aK]))break
const t=await Ue({signal:Ke[bb]},e)
if(nt({signal:t[bb],join:t[aC]}),_(t.said),t.alert&&et[aE](t.alert),t[aC])continue}let v=null,x=!1
if(g?.[ai]){const a=await C(),r=a?.[aT],o=r?.overdrives_used?.[ak]("da:"+w+bw+(n[a5]-1)+bw+h),c=g.out||a&&N(a)&&!a[bu]?.[ak]("Rising")
if(c&&Ke.dn===i){dt(h),_(h+" is "+(g.out||b8)+". Wait for the player, then run Fight again in the next reply.")
break}if(c||o||Ke.bz===y)v=y
else{const n=new Set
let r=!1,o=!1,c=!1
const u=[...new Set(ye(a))].map(e=>[e,JSON.parse(e[ax](4))])
for(const[e,t]of u){const i=t.batch
if(t[aK]!==y)_("That action expired. Use the current card.")
else if(br==typeof i&&g[aH]!==i?_("Movement failed. Choose again."):(t.d||t[cn])&&t.aim!==ee(await q(),t)&&_("The target changed. The player picks again on the card."))c=!0
else{const e=[t.d||t.to,...t.x||[],...t.l||[],...t[cn]||[]],n=e[aa]
let s="end"===t.k?aK:ab===t.k?Ie(n,n,t.dw):ar===t.k||b1===t.k||aQ===t.k?ar:bG
if(ab===t.k&&!We(s,re.act)){const a=await scripts.fightTurn({by:Ne,strikes:[g[af],...e[ac](Boolean)]})
p[2]+=a[b7][1],s=Ie(n,a.strikes,t.dw)}if(!Ve(s,"end"===t.k?re[aK]:re.act)){_(yt(h))
break}if("end"===t.k)v=y,x=!0,r=!0
else{let e=aP
try{e=await Wt(t,g,a,w)}catch(e){_(pt(e))}aI===e&&(Xe||=e),o=cc===e,aP===e||o||(r=!0),c=aP===e||i&&e}}if(c){for(const[t,a]of u)!a.batch&&t!==e||a[aK]!==y||o&&t===e||n.add(t)
break}if(o)break
if(n.add(e),Xe||v||await xt(),v||Xe||Ye||r&&ab===t.k)break}if(n.size&&(await be(await C(),e=>e[ac](e=>!n.has(e))),(r||c)&&(_t=Qe=!0)),Xe||Ye||o)return{}
if(r&&!v)continue
if(t[au]&&ve(l(Pt),aq)?.[bn]?.[bo](b6)[0]!=i&&(v=y),!v&&!c&&await Et(h,w)){if(Xe||Ye)return{}
continue}if(!v){if(kt=!(b[0]||et[0]||_t||k[0]||jt||e||Ke[bQ]===i||Ke.hk!==y),bt=y,kt){let e=Ke.owe
if(e?.at!==i){const e=await Q({heard:h})
_(e[bn]),nt({owe:{at:i,a:e.a,end:e.end}})}else{if(!t[au]&&(e.a||e.end))return t={attack:e.a,end_turn:e.end},Rt()
R(Ke[aO]?"Wait for the Fight card.":ue)}}else _("It is "+h+"'s turn.")
return{player_turn:h,...e&&(!0===e||s(e)===s(h))&&{next_call:"Run Fight with attack alone."}}}}}if(v&&dt(h),!x&&!Ve(aK,re[aK]))break
const S=await scripts.fightTurn({by:Ne,...v&&{player_done:!0,end_turn_id:v},...Ke.xm&&{extra_move:!0},...Ke.ambush&&1===n[a5]&&{ambush:!0}})
$e(aK),Le(aK,S),nt({xm:null,far:null,dn:i,...S[a5]>1&&{ambush:null}})
const T={turn:S[aK],round:S[a5],...S.preview,did:[S[ah],S.limits,(S.shoved||[])[aC](bW)]}
if(b[aE](T),_(T),S.round_end&&(He[aE]({round:S.round_end.round_ended,last:h,facts:Ke.beats||[]}),nt({beats:null}),Ke[bS]&&nt({storm:1})),rt(S.beat),S.revert){const e=await scripts.transform({character:S.revert,revert:!0})
T.did[aE](e[ah])}S.missing&&nt({join:S.missing[ac](e=>!Ke.no?.[ak](e))}),S.extra_move&&nt({xm:1})
const j=Z(Pt,S[aK])
if(S[cB]&&!j?.[ai]&&st(S[aK])){const e=Ke[a6],t=await Q({declared:$t(e.a)}),a=S[cB].findIndex(e=>ab===e.k&&!/:weaken$/[b4](e.action_id||"")||b2===e.k)
it({done:1}),T.did[aE](t[bn]),t.go&&(S[cB]=[...S[cB][ax](0,f(0,a)),{k:ab,...Ot(e.a),...t.a,action_id:"blow:"+w,alt:a<0?[]:[S[cB][a]]},...S[cB][ax](a+1)])}const F=e=>ab===e.k&&s(e[ad]||S[aK])===s(Ke[a6]?.a?.[ad])
Ke[a6]?.struck&&S[cB]?.[bk](F)&&(S[cB]=S[cB][ac](e=>!F(e)),it({struck:0}),T.did[aE](Ke[a6].a[ad]+" struck already as the fight began: no second attack this turn."))
const P=w+bw+S[a5]+bw+S[aK]
if(S.berserk)nt({bz:P}),T.did.unshift(S.berserk.risen,S[aK]+" is berserk: no choices this turn.")
else if(j?.[ai])continue
const A=await It(T.did)
if(!A&&Ke[b0]&&await Lt(),A||Ye){nt({pending:S[cB],key:P})
break}if(S[cB]?.[aa]&&await At(S[cB],P,T))break}return{}}async function At(t,a,n){const r=(e,n)=>(nt({pending:t[ax](e),key:a}),n||(Ye=se),!0)
n||(n={turn:a[bo](bw).pop(),did:[]},b[aE](n),_(n))
for(let a=0;a<t[aa];a++){const i=t[a]
if(!We(ab===i.k?Oe(i,i.sb):ar===i.k||b1===i.k?ar:bG,re[aK]))return r(a)
if(ab===i.k){const e=()=>{i.alt&&(t=[...t[ax](0,a+1),...i.alt,...t[ax](a+1)])},o=await q(),s=e=>{const t=Z(o,e)
return!t||Me(t)}
if(await qe(game,o,await M()))break
if([i[aA],...i[a_]||[]][bM](s)){n.did[aE](i[ad]+" has no one standing to attack."),e()
continue}let l=null,{alt:c,...u}=i
try{l=await Dt(u,!1,!!c)}catch(e){n.did[aE]((i[ad]||"It")+" does not attack: "+pt(e))}if(c&&(!l||l[aZ]||l[aP]&&!l[a3])){l&&n.did[aE](ut+(l.notes?.[0]||bU)),e()
continue}if(l?.[cc])return r(a)
if(l?.[aZ]&&n.did[ak](l[ah])||n.did[aE](l?.[ah]),aI===l||l?.[aG])return r(a+1,!0)}else if(ar===i.k)try{n.did[aE]((await Je({user:i.user,technique:i[ay],skill:i.skill,target:i.target}))[ah])}catch(e){n.did[aE](i.user+" skips "+(i[ay]||i.skill)+": "+pt(e))}else if(b2===i.k)await D(i.who),n.did[aE](rt(i.who+co))
else if(cs===i.k)await A(i.who,Te(de))
else if(b1===i.k)try{await Bt(i,n.did)}catch(e){n.did[aE](pt(e))}else if("walk"===i.k){const t=await q(),a=await y(game,t),r=Y(t,i.who),o=Y(t,i.from),s=a&&r&&o&&!r.out&&!o.out&&e(r)?await F(a,t,r,cr,o,i.far,0):null
s?.to&&!await P(game,r[af],s.to)&&n.did[aE](i.who+" falls back to "+S(s.to)+a8+s.n+" spaces (Split Move).")}else if("fall"===i.k){const e=await C()
await e[bY]({hp:h(e.hp||0,0),conditions:(e[bu]||[])[ac](e=>!/^(berserk|falls after this turn)/i[b4](e))}),await j({people:{[i.who]:{out:b8}}}),n.did[aE]("The surge is spent: "+i.who+" falls again and stays down until healed.")}}return Ke[cj]&&nt({pending:null,key:null}),!1}async function Bt(e,t){const a=await Ue({swap:pe(e)})
await A(e.who,Te({[e.p||bh]:-1})),t[aE](a.said)}async function Et(e,t){const a=Ke[a6]
if(!st(e))return!1
if(!Ve(Oe(a.a,0)))return _(yt(e)),!0
const n=await Q({declared:{...$t(a.a),hp:a.hp}})
it({at:i,done:1,...n.note&&{note:n.note}})
const r=(...e)=>(_(...e),it({no:1}),!0),o=t=>r(ut+t+bW+e+" chooses anew.")
if(_(n[bn]),!n.go)return n.ask||r()
const s=async()=>Y(await q(),n.a[ad])?.[aH],l=await s(),c=k[aa]
let u
try{u=await Dt({defense:bE,...Ot(a.a),...n.a,action_id:"blow:"+t,find_rush:!0},!1,!0)}catch(e){return o(pt(e)[bf](/(?<=used\.) .*| (Run|Ask) .*/,""))}if(ck===Xe)return nt({blow:{...a,fix:1}}),_(u[ah]),!0
const d=await s()
return d===l||u.rushed||k.splice(c,0,e+" walks from "+l+" to "+d+" to strike."),u[aZ]?o(u.notes?.[0]||bU):u[aP]?r(u[ah]):(_(u[ah]),!0)}function Ot({defender:e,targets:t,leaps:a,...n}){return n}function $t(e){return ke([ad,ay,aA,a_,cd][ac](t=>e[t]).map(t=>[t,e[t]]))}async function Dt(t,a,n){let r
if(!t[aA]&&null==t[cA]&&!t[bc]){const e=await q(),[a,...n]=t[a_]||[],r=Z(e,t[ad]||(await M())?.[bi]),i=r?((e,t)=>aB===u(t)?[]:e[ao][ac](e=>e!==t&&d(e)&&aB!==u(e)&&u(e)!==u(t)))(e,r)[ac](e=>!e[a1]||b_===e[a1].how).map(oe):[]
a||1===i[aa]||R((i[aa]?"Name the defender: "+i[ax](0,8)[aC](a8):"No defender and no foe standing in the scene")+ie),t={...t,defender:a||i[0],...t[a_]&&{targets:n}}}if(null!=t[cA]||t[bc]){r=await Je({user:t[ad],technique:t[ay],rush_to:t[cA],rush_at:t[aA],rush_through:t[bc]??[]})
const[e,...a]=r.names,{rush_to:n,rush_through:i,...o}=t
t={...o,attacker:r[af],technique:r[ay],defender:e,targets:a,reach_ok:!0,rush:!0}}const i=Oe(t,0),o=!U,{k:f,sb:h,rk:p,em:m,...g}=t,k={...g,by:Ne},b=async e=>{$e(i),H=0
const t=await scripts.fightAttack(e)
return Le(i,t),await(async(e,t)=>{for(const a of t[a_]||[t])/(hit\)\.|\((Incapacitated|down)\))$/[b4](a.outcome||"")&&ht(a[aA]||e[aA],e[ad])
if(!t.countered)return
const a=/^(.+?)'s Counter \(/.exec(t[ah]||""),n=Z(await q(),e[ad])
n?.out&&ht(n[af],a?a[1]:e[aA])})(k,t),t}
let T=await b(k)
if(T.rush)return Dt({...t,technique:T[ay]||t[ay],rush_through:[]},a,n)
if((p||m)&&T[ab]&&await A(t[ad],e=>(p?je("▼ Reckless: reckless attack "+p,["reckless"]):e=>e)(m?Te(de)(e):e)),r&&T[ab]){const e=T.rush_blocked?r.before?.[T.rush_blocked]:r.to
if(e){const t=await P(game,r[af],e)
if(t){const e=new Error(t)
throw e.code=bX,e}_(r[af]+" rushes to "+S(e)+bO),T.rushed=1}else r.to||_(r[af]+" rushes through the declared path. Use the story positions.")
await A(r[af],Te({Move:0}))}if(T[aZ]&&(n?T.gap:T.gap||T.closer)){const n=await q(),r=await y(game,n),i=Y(n,T.who),s=Y(n,T.at),c=i&&Se(l(n),i[af],bh)
let u=!1,d=r?e(i)&&e(s)?c&&!c[b5]?"Move spent":null:"off the map":null
if(r&&!d){const a=await F(r,n,i,"toward",s,T.gap?T.gap+1:T.closer,1.5)
d=a?a.why||(a.to?function(t,a,n,r,i){const[,o,s,,c]=(l(t)?.[aU]?.[bj](e=>aq===e[bm])?.[bn]||"")[bo](b6),u=e({square:s}),d=e(a),f=u&&d&&(i?v(t):w(t))
if(!f||a.out||o!==a[af])return null
return!((i?x(i,u,d):Math.hypot(u[0]-d[0],u[1]-d[1]))*f<=Math.max(0,n)*(r?2:1)+(+c||0)+.75)||null}(n,{...i,square:S(a.to)},T.moveLimit,!0===t.extra_move,r)?"past their Move":await P(game,i[af],a.to):"no open square"):"no way closer",u=!d}if(u&&await A(i[af],Te({Move:0})),H=me(n),!T.gap||!u&&r)r&&(T={...T,dropped:u,tell_them:"Not rolled, out of reach. "+(u?"Fight moved "+i[af]+" closer":T.who+" stays put: "+d)+(a?". The Attack is not spent: the player chooses on the card.":"; no attack this turn.")})
else{if(f&&!o&&!We(Oe(t,h),re[aK]))return{wait:!0}
T=await b({...k,reach_ok:!r,action_id:k.action_id+":2"})}}if(rt(T.beat),T.report){const e=T.report
et[aE]({title:e.title,value:[e.roll,e.damage,e.health][ac](Boolean)[aC](cC)})}const j=T.jobs||{}
j.revert&&await scripts.transform({character:j.revert,revert:!0}),j.slow&&await A(j.slow,Te(de)),j[b0]?.at[aa]&&nt({ground:[...Ke[b0]||[],{...j[b0],u:(await M())[a5]+3}],pos:Ke.pos||_e(await q())})
const N=T[aG]
if(ab===N?.[aN]){const e=N.target,t=e.person||e[af],a=e[ag]?0:e[bg]?(await we(game,e[bg]))?.hp:c(Y(await q(),t))??e.max
N.hit_for>=a&&ht(t,[N.who,N.id])}const C=s(t[ad])
return T[a3]&&Ke.far!==C?(nt({far:C}),Xe=ck):T[a3]?(nt({far:null}),T={...T,moved_too_far:!1,dropped:1,tell_them:(t[ad]||"They")+" is still past their Move: the attack is dropped, nothing was rolled or paid. Play goes on from where they stand."}):Ke.far&&nt({far:null}),a&&_(T[ah]),N?(Ze=T,Xe=aI,a?aI:T):T}async function Lt(){const t=await q(),a=(await M())[a5],n=Ke[b0][ac](e=>e.u>=a),r=_e(t),i=n[aa]&&await y(game,t),o=[]
for(const a of t[ao]){const t=e({square:Ke.pos[a[af]]}),r=e(a)
if(!i||!t||!r||""+t==""+r)continue
const s=(await i.walk(T(t),T(r))).path[ax](1).map(e=>S([e.col+1,e[bG]+1]))
for(const e of n){const t=s[ac](t=>e.at[ak](t))[aa]
if(t)for(const n of e.e)o[aE]({mover:a[af],...a.of&&!a[bg]&&{of:a.of[af]},effect:n,spaces:t,made_by:e.by})}}if(!o[aa]||Ve(ne[aL].map(e=>e*o[aa]))){for(const e of o)try{_((await Je({field:e},aL))[ah])}catch(t){_(e.mover+": "+pt(t))}nt({ground:n[aa]?n:null,pos:n[aa]?r:null})}}async function Wt(e,a,n,r){const i=e=>A(a[af],Te(e)),o={...e.x?.[aa]&&{targets:e.x},...e.l?.[aa]&&{leaps:e.l},...e.s0?.[aa]&&{spare:e.s0}}
if(aQ===e.k){const t=await Ue({valor:pe(e)})
return p[1]+=t.saves,t.xm&&nt({xm:1}),rt(t.beat),_(t.said),null}if(e.batch&&ar!==e.k){const t=cp===e.k?aR:e.p||(e.reload?he(e.set)[0]:"move"===e.k?bh:e.w?aR:bZ)
Se(l(await q()),a[af],t)?.[b5]||R(t+" already spent. Choose again.")}if(ab===e.k){const t=await Dt({attacker:a[af],technique:e.t,...e.dw&&{deathblow:!0},...e.d&&{defender:e.d},...e.to&&{rush_to:e.to},...e[cn]&&{rush_through:e[cn]},...o,saved:!0,action_id:e.id,...Ke.xm&&{extra_move:!0},...e.rk&&{attack_mod:e.rk,rk:e.rk},...e.em&&{extra_damage:e.em,em:e.em},...e.w&&{pip:e.p||aR}},!0)
return aI===t?aI:t[a3]?cc:t.dropped||t.countered?"interrupted":t[aP]?aP:null}if(ar===e.k){const t=await Je({user:a[af],technique:e.t,skill:e.s,target:e.o,...o})
return _(t[ah]),t[aG]?(Ze=t,aI):null}if(b2===e.k)return await D(a[af]),_(rt(a[af]+co)),null
if("move"===e.k)return e.p&&bh!==e.p&&nt({xm:1}),await B(a[af],e.p||bh,e.cover?"▲ Cover":null,(e.cover?[]:["cover"])[ba](e.w||[])),_(rt(e.cover?a[af]+" takes cover (+2 Defense until they move).":e.w?a[af]+" is no longer "+e.w+bO:a[af]+" moves.")),null
if(b1===e.k)return await Bt({...e,who:a[af]},k),null
if("clear"===e.k)return await B(a[af],e.p||aR,null,[e.w]),null
if(cs===e.k)return e.set[bh]&&nt({xm:1}),await i(e.set),e.reload&&(await be(await C(),t=>t[ba]("reload:"+r+bw+s(e.reload))),p[1]++),null
if("weak"===e.k)return await Ue({timed:pe({clear:a[af]})}),p[1]++,_(a[af]+"'s Weakens end."),null
if(cp===e.k){const t=await scripts.transform({character:a[af],technique:e.t})
return e.batch||await i({[e.p||aR]:-1}),_(t[ah]),null}if("escape"===e.k){const o=await scripts.challengeShift({actor:a[af],check:"athletic",attribute:cq,opponent:e.foe,opponent_attribute:cq,...e.bonus&&{modifier:e.bonus}})
if(_(o[ah]),o.success)return await n[bY]({valor:f(0,(n[aQ]||0)-1)}),ot({step:1,escaped:1,id:r}),Xe="escaped",_(a[af]+" gets away with their allies and loses 1 Valor. No XP for this fight: open the next scene near by, the foes still free to hunt them."),await Vt(),aI
await i(de),t={...t,end_turn:!0}}return null}async function Vt(){const e=()=>(Ye=se,{fight_over:!0,next_call:"Run Fight."}),t=async()=>(tt=await Q({back:!0}),{fight_over:!0,closed:!0})
if(br==typeof Ke[bb]&&"1"!==Ke[bb]){const t=[0,1,2,0]
if(!We(t,re[b3]))return e()
await scripts.sceneBonds({by:Ne,request:pe({zone:Ke[bb],clear:!0})}),$e(t),nt({signal:null})}for(;;){const a=Ke[b3]||{},n=a.saw?a[cJ]?cJ:a.step?"rest":"award":"saw"
if(a.broken&&a.saw){const e=l(await q()),a=ve(e,aY)?.[bn]
return e&&await j({trackers:{[o]:null}}),await G(cw,null),await G("moves",null),at({}),_("The fight broke off. Continue the scene. Once the crew is safe, run Rest and Recover with pause breather"+(a?" and pause_id "+a+"-rest.":bO)),t()}if(a.saw&&Ke.haul){const t=[0,6,48,4]
if(!We(t,1200))return e()
let a
$e(t)
try{const e=await scripts.loot({source:a0,...Ke.haul})
_(e[ah]),null!=e.roll&&(a="2d6 → "+e.roll+cC+e.beri.toLocaleString("en-US")+" Beri")}catch(e){if(!/already paid out|No crew ship and no player's character|No Ship called|crew purse is missing|recorded owner is missing/i[b4](e[bL]))throw e;/already paid out/i[b4](e[bL])||_("After fixing the purse, run Loot with source fight, key "+Ke.haul.key+" and foes "+Ke.haul.foes[aC](a8)+bO)}nt({haul:null,plunder:a})
continue}if(!We(n,re[n]||re[b3]))return e()
$e(n),"award"===n&&a.lost&&Qe&&(await G(bH,Ke),p[1]++)
const r=await X({close:a})
if("saw"!==n&&cJ!==n||(Le(n,r),p[1]+=(r.saves||0)-ne[n][1]),r[bu]?.[aa]){const e="Tell it this way at the close: "+r[bu][aC](". ")+bO
k[ak](e)||_(e)}_(r[ah])
const s=Ke.plunder
if(at(r[b3]?{...Ke,close:r[b3]}:{}),!r[b3]){a.settled&&await j({people:ke(a.settled.map(e=>[e,{side:aB}]))})
const e=r.victory_card,n=await q(),o=(e,t)=>ve(n[aX][bj](t=>t[af]===e),t)?.[bn],l=o("Quest log","Current season"),c=+/^Episode (\d+) of /.exec(o("Episode","This episode")||"")?.[1],u=l&&"Not set"!==l&&c
return u&&await L(game,"Episode review",{arc:l,episode:c,turn:i||0,place:n.place?.[af],source:a0}),{...await t(),victory_card:s&&e?{...e,children:[...e[cK],Re("Loot",s)]}:e,...u&&{next_call:bT}}}if(r[aV])return e()}}})(t,{...a,game,spent:p})
return b}(t,a),card({attack_card:e,turns:t,hits:a,settlement:n,victory_card:r,player_turn:i,fight_over:o}){const s=e?.[aG],l=[]
for(const e of[(t||[])[ax](-6),a||[]])e[aa]&&l[aE]({type:"Facts",props:{items:e.map(e=>({label:(e[aK]||e.title)[ax](0,60),value:(e[aK]?e.plan||"acts":e[b5]||"-")[ax](0,160)}))}})
const c=(e,t,a,n,r)=>({type:"Button",props:{label:e,variant:"choice",...n},on:{press:{action:t,params:a,...!r&&n[aK]&&{confirm:{title:"Spend 3 Valor?",message:n[aK]}}}}})
if(n&&l[aE](Re("Settlement offered",n.names[aC](a8)),me([c("End Fight","endFight",{},{turn:"I accept the settlement. End the fight."},1)])),s){const{valor_spent:t,pick:a,report:n}=e,r=ab===s[aN],i=s.id
l[aE](Re((r?"Missed by "+s.missed_by:"Hit by a margin of "+(s.missed_by-1))+(n?.roll?cC+n.roll:""),t))
const o=(r?s.crew:[""]).map(e=>{const n=a===e,r=t?"Used.":null!=a?n?"Chosen.":"Clear first.":""
return c(e?"Teamwork from "+e+": +3, their 3 Valor":"Determination: +5, 3 Valor",cI,{id:i,ally:e},{description:e?"Hit for "+s.hit_for+bO:"The hit misses you.",selected:n,disabled:!!r,reason:r,...n&&{meta:"#1",className:"ring-1 ring-amber-400"}})})
if(o[aa]){const e=!!t||null==a,n=e?{disabled:e,reason:t?"Used.":"Choose first."}:{}
o[aE](c("Clear",cI,{id:i},n),c("Play reaction",r?cx:bR,r?{id:i,ally:a||""}:{id:i},e?n:{turn:r?a+" spends 3 Valor on Teamwork: my attack on "+s.target[af]+" hits.":"I spend 3 Valor on Determination: the hit misses me."})),l[aE](me(o))}}const u=l[ac](Boolean)
return r?{...r,children:[r[cK][0],...u,...r[cK][ax](1)]}:u[aa]?(f=i?i+"'s turn":o?"The fight is over":"Fight",d=Ie({gap:cu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/13adf297-339b-473a-abc8-6dfcb4b78111",className:"relative self-center w-72 h-24 shrink-0 pt-6 text-center"},[Ce("Fight","#5a3a1a","text-xs tracking-widest uppercase"),Ce(f,"#2b1a0e","max-w-44 truncate text-xl font-serif font-bold italic")]),Ie({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[d][ba](u))):null
var d,f},actions:{endFight:{input:{},startsTurn:true,async run(e,{game,result:t}){const a=ve(l(await n(game)),aq),r=a?.[bn][bo](b6)[3]
r&&r===t[al]?.id||R("This offer has expired. Use the current Fight card.")
const i=await ge(game),o=cz+r
return i[aT]?.[bd]?.[ak](o)||await be(i,e=>e[ba](o)),{...t,settlement:null,tell_them:null,gm:"The player accepted the settlement. Run Fight with no input to close it."}}},pick:{input:{id:{type:"string"},ally:{type:"string",optional:true}},run:({id:e,ally:t},a)=>Oe(a,e,t,!1)},determination:{input:{id:{type:"string",optional:true}},startsTurn:true,run:({id:e},t)=>Oe(t,e,"",!0)},teamwork:{input:{id:{type:"string",optional:true},ally:{type:"string"}},startsTurn:true,run:async({id:e,ally:t},a)=>(t||A(),Oe(a,e,t,!0))}}})

