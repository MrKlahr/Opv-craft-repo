// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-7a9b6ca260de","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="attack",ad="attacker",af="flunky",ag="name",ah="tell_them",ai="soldier",aj="isPlayer",ak="includes",al="settlement",am="referenceId",an="Start a Fight",ao="people",ap="enemy",aq="Last player end",ar="boost",au="fighters",av="ally",aw="slice",ax="end_turn",ay="operationAvailability",az="neutral",aA="join",aB="push",aC="count",aD="number",aE="valor_offer",aF="technique",aG="square",aH="defender",aI="offer",aJ="startsWith",aK="turn",aL="field",aM="fileTypeSlug",aN="reaction",aO="refused",aP="valor",aQ="Support",aR="entries",aS="scene_state",aT="side",aU="fields",aV="run_again",aW="encounter",aX="trackers",aY="Fight ID",aZ="out_of_reach",a$="monster",a_="targets",a0="fight",a1="hidden",a2="break_off",a3="moved_too_far",a4=" (put their token back on ",a5="replace",a6="round",a7="blow",a8="master",a9=", ",ba="Fighters",bb="concat",bc="signal",bd="rush_through",bf="card_marks",bg="file",bh="Move",bi="find",bj="some",bk="next_call",bl="label",bm="text",bn="$name",bo="normal",bp="current",bq="string",br="start",bs="conditions",bu="Flunkies standing",bv=":",bw="marks",bx="Cleared Flunkies",bA="npc_type",bB="Promoted",bC="dead",bD="standard",bE="stringify",bF="row",bG="split",bH="Effects",bI=".",bJ="defense",bK="toLowerCase",bL=" ",bM="message",bN="every",bO="npcType",bP="Rounds closed",bQ="determination",bR="weather",bS="Run Do First.",bT="out of reach.",bU="details",bV="MOVE_BLOCKED",bW="update",bX="Attack",bY="watching",bZ="sensed",b$="now",b_="ground",b0="swap",b1="defend",b2="close",b3="test",b4="value",b5="|",b6="spent",b7="down",b8="order",b9="done",ca="Moves used",cb="wait",cc="leaps",cd="Fight spot",cf="settlementSerial",cg="—",ch="character",ci="pending",cj="handoff",ck="moved",cl="townsfolk",cm="Takedowns",cn="through",co=" Defends.",cp="transform",cq="dexterity",cr="away",cs="pips",cu="none",cv="starting_valor",cw="receipts",cx="teamwork",cy="forEach",cz="move",cA="settled:",cB="rush_to",cC="todo",cD=" · ",cE="blocked",cF="stamina",cG="records",cH="$fileTypeSlug",cI="standing",cJ="pick",cK="bonds",cL="children"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aG]||"")
return t?[t[1][bG]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[b3](e)?6.56:/^km/i[b3](e)?.002:2
async function n(game){const e=JSON.parse(JSON[bE](await game.currentState.get())),n=e.map&&e.map.grid&&e.map.grid[aG]
return t=n&&n[b4]?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const i=e(n),o=e(r),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0,l=s>=2?a/s:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const i=e=>a8===e?2:1,o="Valor combat",s=e=>String(e??"")[bK](),l=e=>(e&&e[aX]||[])[bi](e=>e[ag]===o),c=e=>{const t=e&&e[bU]||{},a=t.hp??t.HP,n=/^\s*(-?\d+)/.exec(a??"")
return aD==typeof a?a:n?+n[1]:null},u=e=>e?e[aj]?av:e[aT]||az:az,d=e=>Boolean(e)&&!e.out,f=Math.max,p=Math.min
function h(e){return e&&cg!==String(e).trim()?String(e)[bG](" | ").map(e=>e.trim())[ab](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[aw](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[b3](a),body:s(a[a5](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function m(e){const t=e.map(e=>e.of&&e.of[ag]||e[bg]&&e[bg][ag]||e[ag])[aw](0,25)
return{label:("Defeated "+[...new Set(t)][aA](a9))[aw](0,80),enemies:t}}function g(e,t){const a=e=>t[bj](t=>s(e[ag])===s(t[ag])||s(e[ag])[aJ](s(t[ag])+bL)),n=e=>!e[bg]&&e.of&&(e.of[am]||e.of[ag]),r=e[ao][ab](a).map(n)[ab](Boolean)
return e=>a(e)||r[ak](n(e))}function w(t){for(const a of t[ao])for(const n of t[ao]){const t=a!==n&&a.distances?a.distances[n[ag]]:null,i=e(a),o=e(n),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0
if(aD==typeof t&&s>=2)return r(t,a,n)/s}return null}async function y(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}const k=new WeakMap,b=(t,a,n)=>(t.terrain[bi](t=>n(t)&&(t=>{let a=k.get(t)
if(!a){k.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[bG](bv).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a})(t).has(a[0]+","+a[1]))||{})[ag],_=(e,t)=>b(e,t,e=>/costs double/i[b3](e.note)),v=e=>{const t=e.map&&e.map.grid&&e.map.grid[aG]
return t&&t[b4]?t[b4]/a(t.unit):w(e)},x=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},S=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],T=e=>({col:e[0]-1,row:e[1]-1}),M=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),j=(t,a,n,r)=>{const i=a[ao][bi](t=>t!==n&&t[aG]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":((e,t)=>b(e,t,e=>"impassable"===e.kind||cE===e.movement))(t,r)||(i?i[ag]+" stands on "+S(r):"")}
function F(t,a,n,r,i,o,s){const l=e(n),c=e(i),u=v(a),d=l&&c&&M(l,c),f=Math.floor(s/u),p=[]
if(!t||!d||!u||cr!==r&&d*u<=s)return null
if(cr===r)p[aB]([0,1].map(e=>l[e]+Math[a6]((l[e]-c[e])/d*Math.max(1,Math.floor(o/u)))))
else for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++)Math.hypot(e,t)*u<=s&&p[aB]([c[0]+e,c[1]+t])
return async function(t,a,n,r,i){const o=e(n),s=v(a),l=i/s+1e-6,c=e=>!j(t,a,n,e)
let u=r[aa]?j(t,a,n,r[0]):"",d=null
for(const e of r[ab](c)[aw](0,4)){const a=await t.walk(T(o),T(e)),n=a.path.map(e=>[e.col+1,e[bF]+1])
if(!a.reachable){u=S(e)+" is cut off by walls or solid ground"
continue}let r=0,f=o,p=0,h=o
for(const e of n[aw](1)){if(r>l)break
const a=h,n=e.map((e,t)=>e-a[t]),o=Math.max(...n.map(Math.abs))
for(let e=1;e<=o;e++){const d=a.map((t,a)=>Math[a6](t+n[a]*e/o)),m=_(t,d),g=x(t,h,d)*(m?2:1)
if(!r&&g>l&&(u="the next square costs "+Math[a6](g*s)+" spaces"+(m?" ("+m+" cost double)":"")+", more than "+i),r+=g,r>l)break
h=d,c(d)&&(f=d,p=r)}}if(r<=l)return{to:e,n:Math[a6](r*s)}
d=d||String(f)!==String(o)&&{to:f,n:Math[a6](p*s),short:1}}return d||{why:u||"no open square in reach"}}(t,a,n,p.sort((e,t)=>M(e,l)-M(t,l)),o)}async function P(game,e,t,a){const r={...a},i=r[aX]&&r[aX][o]||l(await n(game)),c=i&&i[aU][bi](e=>ba===e[bl]),u=c&&c[aR][bi](t=>t.ref&&s(t.ref[ag])===s(e)),d=u&&u[aU][bi](e=>bH===e[bl])
if(d&&/▲ ?cover/i[b3](d[bm]||"")){const{name:e,...t}=i
r[aX]={...r[aX],[o]:{...t,fields:i[aU].map(e=>e!==c?e:{...e,entries:e[aR].map(e=>e!==u?e:{...e,fields:e[aU].map(e=>e!==d?e:{...e,text:h(e[bm])[ab](e=>!/^▲ ?cover/i[b3](e.raw)).map(e=>e.raw)[aA](" | ")||cg})})})}}}try{return await game.currentState.update({...r,people:{[e]:{to:T(t)}}}),null}catch(e){if(e&&bV===e.code)return String(e[bM]||cE)
throw e}}const q=(e,t)=>(e&&e.skill_files||[])[bb](e&&e.flaw_files||[]).flatMap(e=>(e&&e.tr||[])[ab](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ag]||e.key||"a Skill",crit:!!t.only_critical}))),N=e=>!!e&&aD==typeof e.hp&&e.hp<=(e=>e&&(e[aP]||0)>=2&&q(e,"falls")[bj](e=>"stand"===e.does)?-(e.health_increment||Math.ceil((e.max_hp||0)/5)):0)(e),C=(e,t)=>e[ab](e=>e.does===t).reduce((e,t)=>e+t.n,0),I=(e,t)=>Boolean(t)&&((e&&e[aS]||{})[bf]||[])[ak]("roll:"+t)
function R(e){throw new Error(e)}function A(){R("This roll can't be changed any more.")}const B="Script Memory",E=async(game,e)=>await game.files(B).get(B)||(e?await game.files(B).create({name:B,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),O=async(game,e,t)=>{const a=await E(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bE](n))}
async function $(game,e,t,a){const n=await E(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[bW]({[e]:r})}const D=(game,e)=>O(game,bw,e),L=(game,e,t)=>$(game,bw,e,t),W=(game,e)=>O(game,"jobs",e),V=(game,e,t)=>$(game,"jobs",e,t),G=e=>e.place?.[bg]?.[am]||e.place?.[ag]||JSON[bE](e.travel||null),U=e=>e?.[aU][bi](e=>aY===e[bl])?.[bm]||"legacy"
async function J(game,e,t){const a=await D(game,bx)
return a?.place===G(e)&&a[a0]===U(t)?a.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const H=e=>s(e[ag])[a5](/ \d+$/,""),z=(e,t)=>s(e[ag])===s(t[ag])||e[aC]>1&&H(e)===H(t)
function K(e,t){return t.map(t=>JSON[bE]([G(e),e.time,e.purpose,e[ao][ab](e=>z(t,e)).map(e=>[e[ag],(e[bg]||e.of)?.[am],e[aT],!!e[aj],"unseen"===e[a1]?.how]).sort()]))}const Q=e=>scripts.fightRoster({...e,by:Ne}),X=e=>scripts.fightBoost({...e,by:Ne}),Z=(e,t)=>e[ao][bi](e=>s(e[ag])===s(t)),Y=(e,t)=>e[ao][bi](e=>e[ag]===t)
function ee(e,{d:t,x:a=[],l:n=[],through:r=[]}){const i=[t,...a,...n,...r][ab](Boolean).map(t=>e[ao][bi](e=>e[ag]===t))
return i[bN](Boolean)&&i.map(e=>[e[bg]?.[am],e.of?.[am],e[aT],e[aG]][aA](b5))[aA](";")}const te=(()=>{const e=[af,ai,"swarm","summon"],t={hp:{character:{value:"hp",max:"max_hp"}},valor:{character:{value:aP,max:"max_valor"}},stamina:{character:{value:cF,max:"max_stamina"}}}
function a(e,t,a){const n=(e,t=1)=>({kind:aC,label:e,value:t,min:0,max:t,tone:"good",display:cs}),r=[n(bX,i(e)),n(bh)]
return af!==e&&r[aB](n(aQ,t||1)),r[aB]({kind:bm,label:bH,text:a?"▼ Surprised · 1 rds":cg}),r}const r=[[1,"Hired Thug",af],[2,"Bandit",af],[2,"Pirate Deckhand",af],[2,"Town Guard",af],[4,"Dockside Brute",ai],[4,"Smuggler",af],[4,"Street Brawler",ai],[5,"Bounty Hunter",ai],[5,"Castle Guard",af],[5,"Pirate Raider",af],[6,"Guard Captain",ai],[6,"Gunslinger",ai],[6,"Hired Blade",af],[6,"Pirate Gunner",af],[6,"Wandering Swordsman",ai],[7,"Martial Artist",ai],[7,"Ninja",ai],[8,"Slave Catcher",af],[9,"Fish-Man Brawler",ai],[9,"Mercenary Sniper",ai],[9,"Pirate Officer",ai],[10,"Seasoned Pirate",af],[10,"Wandering Samurai",ai],[11,"Assassin",ai],[12,"New World Pirate",af],[13,"Veteran Bounty Hunter",ai],[13,"Veteran Enforcer",af],[14,"Elite Ninja",ai],[14,"Royal Knight",ai],[18,"Ronin Master",ai]]
function c(e,t){const a=af===t||"swarm"===t,n=r[ab](e=>af===e[2]===a),i=n[ab](t=>t[0]<=e+(a?0:1))
return(i[aa]?i:n).sort((t,a)=>Math.abs(t[0]-e)-Math.abs(a[0]-e)||a[0]-t[0])[aw](0,2)}const u=e=>((e[aX]||[])[bi](e=>"Party"===e[ag])?.[aU]||[])[ab](e=>cG===e.kind&&"Player faction"!==e[bl]).flatMap(e=>e[aR]||[]).map(e=>String(e.ref?.[ag]||"")[bK]())[ab](Boolean),d=(e,t,a=t[bg]?.[ag])=>[t[ag],a][bj](t=>t&&e[ak](String(t)[bK]())),f=(e,t)=>{const a=s(t),n=e[ao]||[]
return n[bi](e=>s(e[ag])===a)||n[bi](e=>s(e[ag])[aJ](a+bL)&&/^\d+$/[b3](e[ag][aw](a[aa]+1)))||n[bi](e=>s(e[ag])[aJ](a+bL))}
async function p(game,e,t,a){if(!t||t[aj]||av===t[aT]||ap===t[aT])return!1
const n=d(u(e),t,a)?av:ap
return await game.currentState.update({people:{[t[ag]]:{side:n}}}),t[aT]=n,ap===n}async function h(game,e,t){const a=f(e,t)
if(!a||!a[bg]||"npc"!==a[bg][aM])return null
let n
try{const e=await game.files("NPC").get(a[bg])
n=e?.[a$]&&await game.files("Monster").get(e[a$])}catch(e){}return(n||await game.files("Monster").get(a[ag]))?.[bn]||"Townsfolk"}const m=e=>Boolean(e.map?.grid&&!e.map.isParentMap),g=async(game,e)=>e[aG]&&m(await n(game))?{at:/^[A-Z]+\d+/.exec(e[aG])[0]}:null
async function w(game,e,t,a,n,r){if(!m(e))return!1
const i=u(e),o=d(i,{name:t},a[bn])?av:ap,s=(e[ao]||[])[bi](e=>!e.out&&e[aG]&&(e[aj]?av:e[aT])===o)
return await game.currentState.update({arrive:[{...n||r>1&&af===a[bA]&&a$===a[cH]?{name:t,of:a}:{file:a},side:o,...s?{at:{beside:s[ag]}}:{}}]}),!0}const y=(e,t)=>af!==e[bA]||!t?.[bU]?.leader&&"npc"!==t?.[bg]?.[aM]?e[bA]||bo:ai
async function k(game,e,t,a,n){const r=await g(game,e),i=e[bg][am],o=(await D(game,"Wounds")||{})[i],s=o&&o.at==G(n)?o.hp:null,l=af===t[bA]?function(e,t){const a=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e.level+(e.stat_mods?.max_health||0))/2)
return{leader:a,hp:t??a}}(t,s):null!=s?{hp:s}:null
await game.currentState.update({leave:[e[ag]]}),await game.currentState.update({arrive:[{name:e[ag],of:t,side:e[aT]||ap,...e.area&&!r?{area:e.area}:{},...r,...e[a1]?{hidden:e[a1]}:{},...l&&{details:l}}]}),await L(game,bB,{...await D(game,bB)||{},[e[ag]]:{id:i}}),a[aB](e[ag]+" fights as one "+t[bn]+(e[aG]&&!r?a4+e[aG]+")":"")+". Do First brings them back by their NPC file after the fight.")}return{troopFor:c,canJoin(e,t){const a=Z(e,t)||{name:t}
return av===a[aT]||ap===a[aT]||d(u(e),a)},async run({fighters:r,encounter:i,close_start:b,orders:_,ambushed:v,requested:x},{game,T0:S,used:T}){const M=game.currentTurn,j=()=>n(game),F=e=>fe(game,e)
let P=await j()
const N=await W(game,an),I=e=>s(e[ag]),A=({name:e,of:t,count:a})=>({name:e,...t&&{of:t},...a&&{count:a}}),B=N?N.f[ab](e=>P[ao][bj](t=>z(e,t))):[],E=N&&B[aa]<N.f[aa],O=N&&(!r||x&&x===N.requested||r[aa]===B[aa]&&r[bN](e=>B[bj](t=>I(t)===I(e)))),$=O?N.r:null
O&&(i=null,r=B,_||=N.o,v||=N.a)
const L=O&&N[bY],G=L||function(e,t=[]){const a=u(e),n=e=>t[bj](t=>t.turned&&t[ag]===e[ag])
return e[ao][bj](e=>!(ap!==e[aT]||e.out||e[a1]&&bZ!==e[a1].how||n(e)))?e[ao][ab](e=>!e[aj]&&av!==e[aT]&&(ap!==e[aT]||n(e))&&!d(a,e)).map(e=>s(e[ag])):[]}(P,N?.r)
if(!L&&G[aa]){r=r?.[ab](e=>!G[ak](s(f(P,e[ag])?.[ag])))
const e={}
for(const t of P[ao])ap===t[aT]&&G[ak](s(t[ag]))&&(e[t[ag]]={side:az},t[aT]=az)
pe(e)[aa]&&await F({people:e})}if(v&&!["party","foes"][ak](s(v))&&R("ambushed is party or foes: the side caught by surprise"+ie),i||r?.[aa]||R("Set sides with update(), then run Fight with no input."),r?.[aa]>12&&R("The Fighters table holds at most 12 rows. Group Flunkies as {name: <token>, of: <Monster>, count: <number>}."),(!$||E)&&!i){const e=u(P)
r[bj](t=>{const a=f(P,t[ag])
return a?!(a.out||a[aj]||av===a[aT]||ap!==a[aT]&&d(e,a)):t.of&&m(P)&&!e[ak](s(t[ag]))})||R('Nothing was started: no one in fighters is a foe. Set side: "enemy" with update(), then run Fight.')}let U=[],H=[0,0,0],X=!1
if(!$){const e=i&&(i.level||(await ge(game))?.level||1),t=await Q({...i&&{encounter:{...i,level:e,close:!!b,...i.faction?{}:{generic:c(e,af)[0][1]}}},...b&&{close_start:b},...r&&{fighters:r.map(A)}})
H=t[b6],r=t[au]||r,U=t.notes,X=t.spread,P=await j()}const Z=[]
for(const e of r){const t=s(e[ag])
Z[ak](t)&&R(e[ag]+" is named twice. Each fighter and each Flunky group gets one entry."),Z[aB](t)}const Y=e=>(e>=0?"+":"")+e,ee=()=>de.map(e=>bL+e)[aA](""),te=()=>Date[b$]()-S>1500,ae=(e,t)=>(e[bi](e=>I(e)===I(t))||{count:0})[aC]??1,ne=N&&(O||N.n===M)?N.r[ab](e=>ae(r,e)===ae(N.f,e)):[],re=ne.map(e=>({...e,npcType:e[bO]||bo,count:e[aC]||1,valor:e[aP]??"?"})),se=re.map(I),le=r[ab](e=>!se[ak](I(e))),ce=le.findIndex(e=>e[aC]>1),ue=le[aw](0,te()?1:ce+1||12),de=[...U,...X?["The foes spread from the clump. The party holds its position."]:[]]
let he=0
for(const e of ue)e.of||(e.of=await h(game,P,e[ag])||void 0)
const me=ue.map(e=>e.of||f(P,e[ag])?.[bg]?.[ag]||e[ag]),ye=me[aa]?await game.files("Character").getMany(me):[],ke=me[ab]((e,t)=>!ye[t]),be=ke[aa]?await game.files("Monster").getMany(ke):[],_e=e=>ye[e]||be[ke.indexOf(me[e])],ve=me[bi]((e,t)=>!_e(t))
var Se
ve&&R("No Character or Monster file called "+(Se=ve)+(/^marine$/i[b3](Se)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+Se+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'))
const Te=[]
for(const e of r[ab](e=>!f(P,e[ag]))){const t=ue.indexOf(e),a=e.of||e[ag],n=m(P)&&(t>=0&&_e(t)||await we(game,a)||await game.files("Monster").get(a))
n?(await w(game,P,e[ag],n,e.of,e[aC]),P=await j()):Te[aB](e[ag])}Te[aa]&&R("Not in the scene: "+Te[aA](a9)+ie+" Bring each one in with update() (arrive) and place their token. Then run Fight again.")
const Me=ue[ce],je=Me&&_e(ce)
af===je?.[bA]&&a$===je[cH]&&(await async function(game,e,t,a,n,r,i){const o=l(e),s=o?await J(game,e,o):[],c=t[aC],u=await(async e=>{const t=await Q({group:e})
return H=H.map((e,a)=>e+(t[b6]?.[a]||0)),t})({name:t[ag],of:a[bn],count:c,room:24,others:r,fallen:s.map(e=>e[ag])})
return u[cI]<c&&i[aB](t[ag]+" has "+u[cI]+" of "+c+" requested Flunkies standing."),t[ag]=u[ag],t[aC]=Math.max(1,u[cI]),u.arrived}(game,P,Me,je,0,r[ab](e=>e!==Me).map(I),de),P=await j())
const Fe=ue[ab]((e,t)=>!function(e,t,a,n){if(bC===t[ay]||bC===t.vital_status)throw new Error(n[ag]+" is dead and cannot fight.")
if(n.of||aD!=typeof t.hp||t.hp>0)return!0
if(a?.[aj]||d(u(e),n,t[bn]))throw new Error(t[bn]+" is down ("+t.hp+"/"+t.max_hp+" Health). Tell the player they need rest first.")
return!1}(P,_e(t),f(P,e[ag]),e))
if(Fe[aa]){r=r[ab](e=>!Fe[ak](e))
const e={}
for(const t of Fe){const a=f(P,t[ag])
e[a[ag]]={out:a.out||b7},de[aB](t[ag]+" is still down.")}await F({people:e})}for(let t=0;t<ue[aa];t++){if(re[ne[aa]]&&(T()+H[0]>14||te())){ue[aa]=t
break}const a=ue[t]
if(Fe[ak](a))continue
const n=_e(t),r=y(n,f(P,a[ag])),i=+n.initiative||0,o=await game.roll("1d10"+Y(i),{reason:a[ag]+" initiative",kind:"chance",show:cu}),s=!!ye[t]&&!a.of&&!e[ak](r)
s&&aD==typeof n[aP]&&n[aP]!==(n[cv]||0)&&await n[bW]({valor:n[cv]||0})
const l=f(P,a[ag]),c=l?{...l}:null,u=await p(game,P,c,n[bn])
if(c&&!c[aj]&&a.of&&"npc"===c[bg]?.[aM]&&I(c)===I(a))await k(game,c,n,de,P)
else if(c&&!c[aj]&&!c[bg]&&!c.of&&I(c)===I(a)){const e=await g(game,c)
await F({leave:[c[ag]]})
const t={name:c[ag],of:n,side:c[aT]||ap,...c.area&&!e&&{area:c.area},...e,...c.what&&{what:c.what},...c[bU]&&pe(c[bU])[aa]&&{details:c[bU]},...c[a1]&&{hidden:c[a1]}}
await F({arrive:[t]}),de[aB](c[ag]+" now stands in the scene as one "+n[bn]+(c[aG]&&!e?a4+c[aG]+")":"")+bI)}const d=n.skill_files?.[bj](e=>"danger-sense"===e?.key)&&{ds:1}
re[aB]({...d,lv:n.level||1,side:c?c[aj]?av:c[aT]||"":"",name:a[ag],score:o.total,npcType:r,count:a[aC]||1,sup:1+C(q(n,aK),"support"),valor:s?a8===r?a8:bo:"",...u&&{turned:1}})}if(le[aa]>ue[aa])return O&&(x=N.requested),await V(game,an,{f:r.map(A),r:re,stamp:K(await j(),r),watching:G,n:M,requested:x,o:_,a:v}),{spent:H,run_again:!0,tell_them:"Initiative so far: "+re.map(e=>e[ag]+bL+e.score)[aA](a9)+bI+ee()}
N&&await V(game,an,null)
const Pe=await D(game,bB)||{}
for(const e of re)af!==e[bO]||Pe[e[ag]]||(he+=e[aC]||1)
if(re.sort((e,t)=>t.score-e.score),!re[bj](e=>ap===e[aT]))return{spent:H,stopped:!0,tell_them:"No standing foe. Play the scene."}
const qe=re[ab](e=>e.turned).map(oe)
for(const e of P[aX]){if(!xe(e))continue
const{name:t,...a}=e,n=e[aU][ab](e=>b8!==e.kind)
await F({trackers:{[e[ag]]:n[aa]?{...a,fields:n}:null}}),de[aB](e[ag]+" gave up its turn order to this fight"+(n[aa]?"; its other fields stay.":" and ended."))}const Ne=s(v),Ce=e=>"party"===Ne?av===e[aT]:"foes"===Ne&&av!==e[aT],Ie=e=>re[ab](t=>Ce(t)&&!t.ds===e).map(oe),Re=Ie(!1),Ae=Ie(!0)
Ae[aa]&&de[aB]("Surprised in round 1 (-2 Defense): "+Ae[aA](a9)+bI),Re[aa]&&de[aB]("Danger Sense: "+Re[aA](a9)+" saw it coming and "+(Re[aa]>1?"are":"is")+" not Surprised."),await F({trackers:{[o]:{lasts:"game",fields:[{kind:b8,label:"Turn order",show:["hp",cF,aP],types:[ch,a$],sources:t,entries:re.map(e=>({name:e[ag],score:e.score})),round:1},{kind:aC,label:bu,value:he,min:0,display:aD},{kind:cG,label:ba,each:a(bo),entries:re.map(e=>({ref:{name:e[ag]},fields:a(e[bO],e.sup,Ce(e)&&!e.ds)}))},{kind:aC,label:bP,value:0,min:0,display:aD,hidden:!0},{kind:"list",label:"Valor holders",hidden:!0,items:re[ab](e=>e[aP]&&!("?"===e[aP]&&(af===e[bO]||e[aC]>1)))[aw](0,16).map(e=>({text:e[ag],state:b9,...a8===e[aP]&&{note:a8}}))},{kind:"list",label:ca,hidden:!0,items:[]},{kind:bm,label:aY,text:"fight-"+M,hidden:!0}]}}}),_?.[aa]&&de[aB](...(await scripts.challengeShift({orders:{list:_,rows:re.map(e=>({name:e[ag],side:e[aT]})),id:"fight-"+M}})).notes)
const Be=(e,t)=>re[ab](a=>a[aT]===e&&aD==typeof a.lv&&(!t||t[ak](s(a[ag])))).sort((e,t)=>t.lv-e.lv)[0],Ee=u(P),Oe=P[ao][ab](e=>e[aj]).map(e=>s(e[ag])),$e=Ee[aa]&&Be(av,[...Ee,...Oe])||Be(av),De=Be(ap),Le=P[ao][ab](e=>!e.out&&!e[aj]&&!r[bj](t=>z(t,e)))[aw](0,6).map(e=>e[ag]+(e[aT]?" ("+e[aT]+")":"")),We=$e&&De&&De.lv-$e.lv>=5?De[ag]+" is level "+De.lv+"; the party's best is level "+$e.lv+". Before the first turn, tell the player in one line of out-of-character table talk that escape is their way out (Escape the fight on their turn card); no character says a level. "+De[ag]+" does not kill at this meeting: how they spare follows their personality.":null
return{spent:H,tell_them:"Initiative: "+re.map(e=>e[ag]+(af===e[bO]&&e[aC]>1?" (group of "+e[aC]+")":"")+bL+e.score)[aA](a9)+bI+(qe[aa]?bL+qe[aA](" and ")+" now "+(qe[aa]>1?"fight as foes":"fights as a foe")+bI:"")+(We?" Out of their league: "+We:"")+ee(),watching:G,ambush:v?1:null,not_fighting:Le[aa]?Le:null}}}})(),ae=[20,30,100,40],ne={turn:[5,4,18,1],boost:[2,3,7,3],row:[0,0,0,0],start:[3,6,14,7],join:[6,2,14,1],saw:[0,8,40,0],bonds:[0,9,12,0],award:[6,12,40,2],rest:[6,12,40,0],field:[6,12,20,12]},re={turn:1400,act:2200,saw:1600,bonds:1400,close:2400},ie=". Nothing was rolled.",oe=e=>e[ag],se="Run Fight again.",le=" not applied",ce=le+". Send it again with the next Fight call.",ue="Narrate first. Run playerTurn once now, even if it failed earlier. Use recap only for the untold scene. Wait for the player.",de={Attack:0,Move:0,Support:0},fe=(game,e)=>game.currentState.update(e),pe=Object.keys,he=JSON.stringify,me=e=>({type:"Actions",props:{align:"stretch"},children:e}),ge=game=>game.playerCharacter(),we=(game,e)=>game.files("Character").get(e),ye=e=>(e?.[aS]?.[bf]||[])[ab](e=>e[aJ]("act:")),ke=Object.fromEntries,be=(e,t,a=e[aS]||{})=>e[bW]({scene_state:{...a,card_marks:t(a[bf]||[])}}),_e=e=>ke(e[ao][ab](e=>e[aG]).map(e=>[e[ag],e[aG]])),ve=(e,t)=>e?.[aU][bi](e=>e[bl]===t),xe=e=>e?.[aU][bi](e=>b8===e.kind),Se=(e,t,a)=>ve(e,ba)?.[aR]?.[bi](e=>e.ref&&s(e.ref[ag])===s(t))?.[aU]?.[bi](e=>e[bl]===a),Te=e=>t=>t.map(t=>aC===t.kind&&t[bl] in e?{...t,value:-1===e[t[bl]]?f(0,(t[b4]||0)-1):e[t[bl]]}:t),Me=(e,t)=>a=>a.map(a=>{if(bm!==a.kind||bH!==a[bl])return a
const n=h(a[bm]).map(e=>e.raw)[ab](e=>!t?.[bj](t=>s(e)[a5](/^[▲▼]\s*/,"")[aJ](t)))
return e&&!n[bj](t=>s(t)===s(e))&&n[aB](e),{...a,text:n[aa]?n[aA](" | "):cg}}),je=e=>e.out||(c(e)??1)<=0,Fe=(e,t)=>e[ao][ab](e=>!e[aj]&&ap===e[aT]&&t(e)),Pe=async(game,e,t)=>t[bb]((await J(game,e,l(e)))[ab](e=>ap===e[aT]))
async function qe(game,e,t){const a=g(e,t[aR]),n=Fe(e,a)
if(n[bN](je)){const t=await Pe(game,e,n)
if(t[aa])return{won:t}}const r=e[ao][ab](e=>(e[aj]||av===e[aT])&&a(e)),i=r[ab](e=>!je(e))
if(i[aa]&&i[bN](e=>e[aj])){const e=await ge(game)
if(e&&N(e))return{lost:!0}}return!i[aa]&&r[aa]?{lost:!0}:null}const Ne="f5x",Ce=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Ie=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Re=(e,t)=>Ie({gap:cu},[Ce(e,"#fcd34d","font-serif font-bold"),t?Ce(t,"#d9c9a3","text-sm"):null]),Ae=e=>/\bpirates$/i[b3]((e=>String(e||"").trim()[a5](/ +\d+$/,""))(e))
function Be(e){const t=l(e),a=xe(t)
return a&&U(t)+bv+a[a6]+bv+a[bp]}async function Ee(game,e,t){const a=l(e),n=xe(a)
if(!t[ci]||!t[aN]||null==t[cb]||!n)return
const[r,i]=(ve(a,aq)?.[bm]||"")[bG](b5),o=U(a),s=parseInt(t.key?.[aw](o[aa]+1))
if(r!=t[cb]&&(r||1!==s||null!=(t[cj]??t.cardReply)))return
if(!n[aR][bj](e=>e[ag]===i)||ap!==Y(e,i)?.[aT]||ve(a,bP)?.[b4]!==s-1||t.key!==o+bv+s+bv+i||!t[aN][aJ](o+":R"+s+bv+i+bv))return
const c=(await O(game,a0,cw))?.[0]
return c?.[bm]==="id:"+t[aN]&&b9===c.state?{current:i,round:s}:void 0}async function Oe({game,result:e},t,a,r){const i=e.attack_card,o=i?.[aE],s=await ge(game)
o&&s&&!i.valor_spent&&!I(s,o.id)||A()
const l=t=>({...e,attack_card:{...i,pick:null,...t}})
if(null!=i.at||null!=t){const e=await n(game),c=e[ao][bi](e=>e[aj]&&e[ag]===o.who),f=await O(game,a0,b$)
if(t&&t===o.id&&f?.[aN]===t&&i.at&&c?.[bg]?.[am]===s.$referenceId&&bC!==s[ay]||A(),i.at===Be(e)||bJ===o[aT]&&i.at===f.key&&await Ee(game,e,f)||A(),!r&&null==a)return null==i[cJ]&&A(),l();(r?i[cJ]===a:null==i[cJ])&&(a?o.crew[ak](a):bJ===o[aT])||A()
const p=a?await we(game,a):s
if(p?.[aP]>=3||R("Needs 3 Valor."),(bC===p[ay]||a&&!((e,t)=>az===u(t)?[]:e[ao][ab](e=>e!==t&&d(e)&&u(e)===u(t)))(e,c)[bj](e=>e[bg]?.[am]===p.$referenceId))&&A(),a){const t=o.target,a=Y(e,t[ag])
d(a)&&(ch===a[bg]?.[aM]?(await we(game,a[bg]))?.$id:null)===t[bg]||A()}if(!r)return l({pick:a})}return l({valor_spent:(await Q({spend:{offer:o,how:a?cx:bQ,...a&&{ally:a}}}))[bm]})}export default defineScript({visibility:"player",description:"Use {} for saved choices and run_again. Follow next_call first. On player_turn alone follow tell_them. No helpers. Chat uses attack, boost or end_turn. Send settlement before end_turn.",beforeNarrationTrigger:"After Do First, use {} when a card asks for Fight, also run for attacks, ongoing fights or surrender.",input:{fighters:{type:"array",optional:true,description:"Scene sides default. Groups: of, count. Marines: of Marine Sentry.",items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}}},encounter:{type:"object",optional:true,description:"Faction or troops; give entry square or area.",properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1,maximum:24},level:{type:"integer",optional:true,minimum:1},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,description:"Ally orders: attack <foe>, protect <name>, hold.",items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true,description:"Surprised side, party or foes."},close_start:{type:"boolean",optional:true,description:"Start within 8 m."},join:{type:"object",optional:true,description:"A new arrival.",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}},attack:{type:"object",optional:true,description:"Chat only. Standing foe starts fight; foe attacking player alone rolls once.",properties:{attacker:{type:"string",optional:true,description:"Current actor or player outside combat."},technique:{type:"string"},defender:{type:"string",optional:true},deathblow:{type:"boolean",optional:true,description:"Explicit intent to kill only."},targets:{type:"array",optional:true,items:{type:"string"}},defense:{type:"string",optional:true,enum:["standard","dodge","resolute","muscle","aura","intuition"]},leaps:{type:"array",optional:true,items:{type:"string"},description:"Chain leaps after defender."},rush_to:{type:"string",optional:true,description:"Landing square; omit to land beyond defender."},rush_through:{type:"array",items:{type:"string"},optional:true,description:"Off-grid Rush foes."},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true}}},boost:{type:"object",optional:true,description:"Chat Boost, Healing, Barrier or active Skill.",properties:{user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},accept:{type:"boolean",optional:true}}},end_turn:{type:"boolean",optional:true,description:"Player ends turn in chat."},settlement:{type:"array",optional:true,items:{type:"string"},description:"All standing foes offering terms; [] to refuse."},break_off:{type:"string",optional:true,description:"Reason for a draw."},field:{type:"object",optional:true,description:"Terrain or storm; outside combat, effect only.",properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true,minimum:0},abundance:{type:"integer",optional:true,minimum:1,maximum:10},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(t,a)=>async function(t,a){const r=a.game,i=r.currentState,h=[0,0,0],k=new Map,game={currentState:{get:()=>i.get(),turnOrder:()=>i.turnOrder(),update:(...e)=>(h[0]++,i[bW](...e))},files:e=>{const t=r.files(e)
return{get:async(a,n)=>{const r=!n&&a&&e+b5+(a[am]||a.slug||a[ag]||a),i=r&&k.get(r)
if(i)return i
h[1]++
const o=await t.get(a,n)
return r&&o&&k.set(r,o),o},getMany:(e,...a)=>(h[1]+=(e||[])[aa]||1,t.getMany(e,...a)),create:(...e)=>t.create(...e)}},roll:(...e)=>(h[2]++,r.roll(...e)),playerCharacter:async()=>{const e=k.get("pc")||(h[1]++,await r.playerCharacter())
return e&&k.set("pc",e),e},currentLocation:()=>(h[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},b=await(async(t,{game,spent:a})=>{const r=Date[b$](),i=game.currentTurn,h=[0,0,0,0],k=[],b=[],_=(...e)=>k[aB](...e),M=e=>fe(game,e),j=()=>game.currentState.turnOrder(),q=()=>n(game),C=()=>ge(game),A=async(e,t)=>{const a=l(await q())
if(!a)return
const{name:n,...r}=a
await M({trackers:{[o]:{...r,fields:a[aU].map(a=>ba!==a[bl]?a:{...a,entries:a[aR].map(a=>a.ref&&s(a.ref[ag])===s(e)?{...a,fields:t(a[aU])}:a)})}}})},B=(e,t,a,n)=>A(e,e=>Me(a,n)(Te({[t]:-1})(e))),D=e=>B(e,bX,"▲ Defending"),G=(e,t)=>$(game,a0,e,t)
let J=!1,H=0
const me=e=>16-(ve(l(e),ca)?.items?.[aa]??16),Ce=e=>H>0&&{turn:[5,2,16,1],boost:[2,2,6,3]}[e]||ne[e]||e,Ie=(e,t,a)=>[e+3,e+(H>e?3:4),e+13,e+2].map((n,r)=>n+(t||0)*[5,5,14,3][r]+(a?e*[0,1,2,1][r]:0)),Oe=(e,t)=>Ie(1+(e[a_]||[])[aa]+(e[cc]||[])[aa]+(e.with||[])[aa],t,e.deathblow),$e=e=>{bF!==e&&(J=!0),Ce(e)[cy]((e,t)=>{h[t]+=e})},De=[],Le=(e,t)=>{const a=Ce(e),n=t?.[b6]
h[1]+=n?.[3]||0,t?.fired&&De[aB](...t.fired),aK!==e&&ar!==e||H--,n&&[0,2,3][cy]((e,t)=>{h[e]+=n[t]-a[e]})},We=(e,t)=>(!J||Ce(e)[bN]((e,t)=>h[t]+(1===t?0:a[t?t-1:0])+e<=ae[t]))&&Date[b$]()-r<t
function Ve(e,t=re.act){return!!We(e,t)||(Ye=se,!1)}const Ge=(e,t)=>async(a,n=t)=>{$e(n)
const r=await e(a)
return Le(n,r),ar===n&&r.action_spent&&it(r[ah][aw](0,160)),r},Ue=Ge(X,ar),Je=Ge(e=>scripts.fightMoves({...e,by:Ne}),bF),{rounds:He=[],...ze}=await O(game,a0,b$)||{}
let Ke=ze,Qe=!!He[aa],Xe=null,Ze=null,Ye=null,et=[],tt=null
h[2]+=2
const at=e=>{Ke=e,Qe=!0},nt=e=>at({...Ke,...e})
let rt
const it=e=>(e&&nt({beats:(Ke.beats||[])[bb](e)[aw](-18)}),e),ot=e=>nt({blow:{...Ke[a7],...e}}),st=(e,t)=>at({signal:Ke[bc],close:e,haul:t})
if(Ke.next){const{next:e,...a}=Ke
t[au]?.[aa]||(t={...e,...t}),at(a)}if(Ke[a7]&&Ke[a7].at!==i&&(Ke[a7][b9]||Ke[a7].pl&&!Ke[a7].fix||!Ke.on)){const{blow:e,...a}=Ke,n=e.struck&&!Ke.on&&!pe(t)[aa]&&await W(game,e.to?an:cd),r=e.to||n?.to
!n||!r||n.n!==e.at||i-n.n>2||r!==(await q()).place?.[bg]?.[am]?at(a):ot({to:r,at:i})}const lt=e=>Ke[a7]&&!Ke[a7][b9]&&s(Ke[a7].a[ad])===s(e),ct=Ke[a7]?.no&&t[ac],ut="The declared attack is ",dt=ut+"not made: ",ft=e=>{lt(e)&&(ot({done:1}),_(dt+e+" cannot act."))},pt=()=>Ke[a7][b9]?ut+"settled already.":ut+"kept: Fight makes it on "+Ke[a7].a[ad]+"'s next turn"+(Ke[a7].pl?" in this reply.":bI),ht=(e,t)=>nt({ko:{...Ke.ko,[s(e)]:t}}),mt=e=>{if(e?.code)throw e
return e[bM]},gt=e=>bq==typeof e?e:e?.did?.[ab](Boolean)[aA](bL),wt=e=>(Ke[cb]===i&&_("Damage pending. Wait for the player on the Fight card."),{turns:b.map(({did:e,...t})=>t),...Ze&&{attack_card:Ze},...et[aa]&&{hits:et[aw](-6)},...e,run_again:Ye,tell_them:k.map(gt)[ab](Boolean)[aA](bL)||null}),yt=(e,...a)=>((a=a[ab](e=>t[e]?.[aa]??t[e]))[aa]&&_(a[aA](a9)+(a[1]?" were":" was")+e),a),kt=e=>e+"'s action is not made yet. Run Fight with "+(t[ax]?"end_turn true":"{}")+" now, before you write."
let bt,_t,vt=Ke.cardReply===i
const xt=async e=>{if(Ze||Ye||await St(),Ye===se&&Ke[b2])_(Ye="The fight is over but not closed yet. Run Fight again now, before you write: any XP, loot and rest come when it closes.")
else if(Ye===se&&!k[bj](gt)){const e=await j()
e?.[bp]&&_(kt(e[bp]))}tt?.[bk]&&(e={...e,next_call:tt[bk]},Ye=tt.again)
const t=De[aa]&&(await q())[ao][bi](e=>e[aj])?.[ag],a=[...new Map(De.map(e=>e[bG](b5))[ab](e=>e[0]===t&&!Ke.tg?.[ak](e[1])).map(e=>[e[1],e])).values()][aw](0,2)
a[aa]&&(pe(Ke)[aa]&&nt({tg:[...Ke.tg||[],...a.map(e=>e[1])]}),_(a.map(e=>"Then run Trigger with character: "+e[0]+", trait: "+e[1]+", cause: "+e[2]+bI)[aA](bL)))
const n=e.player_turn&&!e[bk]&&!Ye
if(He[aa]&&(Ye?nt({rounds:He}):(e.rounds=He,n||_("Narrate each completed round through its last action."))),n&&!bt){nt({handoff:i,hk:_t})
const e=He.at(-1),t=e?.facts.at(-1),a=e=>"hit"===e?.result
_(e&&rt?rt[a5]("@",a(e.facts[0])?"impact":cz)[a5]("#",()=>a(t)&&t.by===e.last?e.last+"'s hit":"the last action by "+e.last):vt&&et[aa]?"Run playerTurn once now. Set recap to a string telling the action in one vivid sentence. No numbers or dialogue. Wait for the player.":ue)}if(Ze){Ze={...Ze,at:Be(await q())}
const e=Ze[aE]
nt({reaction:e.id,wait:bJ===e[aT]?i:null})}else if(Ke[aN]){const{reaction:e,wait:t,...a}=Ke
at(a)}return Qe&&await G(b$,vt?{...Ke,cardReply:i}:pe(Ke)[aa]?Ke:null),wt(e)}
async function St(e,t){e||=await q()
const a=l(e),n=ve(a,bu),r=e[ao][ab](e=>e.out&&!e[bg]&&a$===e.of?.[aM])
if(!a||!(t&&n?.[b4]||r[aa]||xe(a)?.[aR][bj](t=>!e[ao][bj](e=>e[ag]===t[ag]||e[ag][aJ](t[ag]+bL)))))return null
if(!Ve([1,1,2+new Set(r.map(e=>e.of[am]||e.of[ag])).size,0]))return null
const i=await scripts.loot({source:"combat_cleanup",key:Ne})
return i.changed?$e([i.updates||0,+!!i.archived,i.lookups||0,0]):h[2]+=i.lookups||0,i.changed?await q():null}const Tt=await q(),Mt=l(Tt)
if(Ke[cb]===i&&((e,t,a)=>e?.[cb]===t&&e[aN]&&!I(a,e[aN]))(Ke,i,await C()))return wt()
if(Ke[cj]===i&&!Ke[al]&&!ct)return _(Ke[a7]?.[b9]?pt():"Control already passed back."),yt(ce,al,a2,aA,aL),_(ue),wt({player_turn:Tt[ao][bi](e=>e[aj])?.[ag]})
{const e=await Ee(game,Tt,Ke)
if(e){await M({turnOrder:e})
const a=e[bp],n=s(t[ac]?.[ad])===s(a),r=await C()
n&&(_(a+"'s attack is already rolled: the "+(I(r,Ke[aN])?"miss":"hit")+" stands."),t[ac]=null),yt(" not used: "+a+"'s turn was still open."+(t[ar]&&s(t[ar].user||r?.[bn])===s(r?.[bn])?" Send boost again on the player's turn.":""),ax,ar),t[ax]=t[ar]=null}}if(Mt&&!xe(Mt)?.[aR]?.[aa]&&(await M({trackers:{[o]:null}}),await G("moves",null)),Ke[b2]){const e=await Gt(),a=t[au]?.[aa]
a&&(tt=null,nt({next:t}))
const n=await xt(e)
return!n[aV]&&a&&(n[aV]=se,n[ah]=(n[ah]||"")+" That was the last fight's close. The new fight has not started yet: "+se),n}let jt
if(Mt&&pe(t)[aa]){const e=ye(await C())[aa]
if(vt||e){t={...t}
for(const e of yt(" not used: the player's card action stands.",ac,ar,ax))delete t[e]}jt=e&&!Ke[al]&&(t[al]?.[aa]||t[a2])&&t}if(!jt){const e=await Ft()
if(e)return e}async function Ft(){if(null!=t[a2]){const e=t[a2].trim()
if(e||R("Give a break_off reason."),!Ke.on&&!l(await q())){if(await V(game,an,null),Ke[br]){const{start:e,...t}=Ke
await G(b$,pe(t)[aa]?t:null)}return{closed:!0}}return st({broken:1,label:e[aw](0,100)}),xt(await Gt())}if(t[al]||Ke[al]){const e=await q(),a=await j()
a?.tracker!==o&&R("No fight is running. Continue the scene.")
const{name:n,...r}=l(e),c=ve(r,aq),u=ve(r,aY)?.[bm],d=e=>{const[t="",a="",n="",,i]=(c?.[bm]||"")[bG](b5),s={kind:bm,label:aq,text:[t,a,n][bb](i?[e||"",i]:e?[e]:[])[aA](b5),hidden:!0},l=c?r[aU].map(e=>e===c?s:e):r[aU][bb](s)
return M({trackers:{[o]:{...r,fields:l}}})},f=Fe(e,g(e,a[aR])),p=f[ab](e=>!je(e)).map(oe),h=t[al]??Ke[al].names
if(h[aa]){const t=new Set(h.map(s))
t.size===p[aa]&&p[bN](e=>t.has(s(e)))||R("A settlement needs every standing foe. Name only foes who offered terms or surrendered. If anyone still fights, continue combat.")
const a=Ke[al]?Ke[cf]:(Ke[cf]||0)+1,n=Ke[al]?.id??[i,a,u][aA](bv),r=await C()
return r?.[aS]?.[bf]?.[ak](cA+n)?(st({...m(await Pe(game,e,f)),id:u,label:"Settled "+p[aA](a9)[aw](0,72),step:0,settled:p}),_("The settlement is accepted. Close the fight now."),xt(await Gt())):(Ke[al]||await d(n),nt({settlementSerial:a,settlement:{id:n,names:p}}),_("Combat is paused for the settlement. Show the End Fight button. On a refusal run Fight with settlement as an empty list."),xt({settlement:Ke[al]}))}{Ke[al]||R("There is no settlement to decline. Use Fight for the player's next action.")
const{settlement:e,...a}=Ke
await d(null),at(a),_("The settlement is declined."),t[al]=null}}}if(t[aL]){const e={...t[aL],spaces:t[aL].spaces||1}
if("clear"===e[bR])nt({weather:null,storm:null}),_("The storm is over.")
else{let t=await Ue({field:e},aL)
for(;t[aV]&&We(aL,re.act);)t=await Ue({field:{spaces:1}},aL)
_(t[ah]),t[aV]&&(Ye=se),e[bR]&&l(await q())&&nt({weather:{weather:e[bR],intensity:e.intensity||0,abundance:e.abundance}})}if(!l(await q()))return xt({})}let Pt,qt=await q()
if(!l(qt)){if(vt&&(t[ac]||t[ar]||t[ax]))return _("The fight is over: the card's action was played. Tell the story from the results you have."),xt({});(t[ac]?.[cB]||t[ac]?.[bd])&&R("Nothing was rolled. Run Fight with the same attack and no rush_to or rush_through.")
let e=[]
if(t[ac]){const a=t[ac],n=await C(),r=await Q({blow:{attacker:a[ad],defender:a[aH],targets:a[a_],leaps:a[cc],start:!(!t[au]&&!t[aW])}})
if(r[b7])return _(r[b7]),xt({})
_(r.go),r.go&&nt({blow:{a:{...$t(a),...r.kept,...a[cc]&&{leaps:a[cc]}},hp:n?.hp,at:i,...n&&s(n[bn])===s(a[ad])&&{pl:1}}}),t[ac]=r.go?null:{...a,...r.names},e=r.notes}if(t[ac]||t[ar]){const a=t[ac]?await scripts.fightAttack({by:Ne,defense:bD,...t[ac]}):await X(t[ar])
return Le([0,0,0,0],a),_(a[ah],...e),t[ac]&&a[ac]&&!(await q())[ao][bj](e=>e[aj]&&s(e[ag])===s(t[ac][ad]))&&nt({blow:{a:{attacker:t[ac][ad]},at:i,done:1,struck:1}}),t[ac]&&a.outcome&&_(a.outcome),xt({attack_card:a[aE]&&!t[ac]?a:null})}(t[aA]||t[ax])&&R("No fight is running. Run Fight with no input to start one from the scene.")
const n=await E(game,!1),o=qt.place?.[bg]
let l=n?.jobs?.[an]
if(l&&!function(e,t,a,n){if(!(a>=t.n&&a-t.n<=2))return!1
const r=t.f.map(t=>e[ao][bi](e=>z(t,e))),i=K(e,t.f)
return r[bN]((e,a)=>e?!(e.out||!((c(e)??1)>0)||e[a1]&&bZ!==e[a1].how||t.stamp&&t.stamp[a]!==i[a]):n)&&(n||r[bj](e=>e[aj])&&r[bj](e=>!e[aj]&&ap===e[aT])&&(t.stamp||t.r[bN](e=>r[bj](t=>t[ag]===e[ag]&&(t[aj]?av:t[aT])===e[aT]))))}(qt,l,i,l.n===i)&&(await V(game,an,null),l=null,!t[au]&&!t[aW]))return _("The scene changed."),xt({})
const u=!l&&!Ke[br]&&n?.[bw]?.Rematch?.[o?.[am]],d=async()=>{const e=await scripts.restAndRecover({by:"rematch"})
Le(bF,e),e[b6][0]&&(qt=await q())}
u&&await d()
const f=t[au]?.[bj](e=>Ae(e[ag]))&&he(t[au].map(e=>[s(e[ag]),s(e.of),e[aC]]).sort())
let p={fighters:t[au],encounter:t[aW],orders:t.orders,ambushed:t.ambushed,close_start:t.close_start}
const m="ship"===o?.[aM]&&!p[aW]&&!p[au]?.[aa]
if(!l&&(Ke[br]||[...p[au]||[],...qt[ao]][bj](e=>Ae(e[ag])||m&&ap===e[aT]&&e[bg]))){const e=await(async game=>{const e=await W(game,cd)
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),t=await Je({roster:he({old:Ke[br]||[e?.from,e?.to][ak](o?.[am])&&e?.i||void 0,given:p})})
h[1]++,m&&t[b6][0]&&u&&u[bj](e=>!e.token&&!qt[ao][bj](t=>t[bg]?.[am]===e.id))&&await d(),t[br]&&(p=t[br],Ke[br]&&nt({start:null}))}if(!l&&!Ke[br]){const e=Ke[a7]?.a||{},t=await Q({spot:{...p,named:[e[ad],e[aH],...e[a_]||[],...e[cc]||[]][ab](gt)}})
if(t[bk])return Ye=t.again,xt({next_call:t[bk]})
if(t[b9])return _(t[b9]),xt({next_call:bS})
t.left&&_("Too far off to take part: "+t.left+bI),t.input&&(nt({signal:t[bc]}),p=t.input,qt=await q(),t[ck]&&Ke[a7]?.struck&&ot({to:t[ck]}))}let g=(p[aW]&&l?{}:Ke[br])||(p[au]||p[aW]||!l?p:{})
if(f&&(g={...g,requested:f}),!l&&g[au]?.[bj](e=>cl===s(e.of))){const e=[]
for(const t of g[au])cl===s(t.of)&&await game.files("Ship").get(t[ag])||e[aB](t)
g={...g,fighters:e}}const w=async e=>{const t=await te.run(e,{game,T0:r,used:()=>h[0]+a[0]})
return $e(br),t[b6]?.[cy]((e,t)=>{a[t]+=e}),t},y=await w(g)
return _(y[ah]),y[aV]?(nt({start:await W(game,an)?null:g}),Ye=se,xt({})):y.stopped?(at({}),xt({})):(await L(game,bx,null),await L(game,"Fight loot paid",null),at({on:1,signal:Ke[bc],...y[bY]?.[aa]&&{watching:y[bY]},ambush:y.ambush,...Ke[a7]&&{blow:Ke[a7]}}),y.not_fighting&&_("Not fighting: "+y.not_fighting[aA](a9)+bI),xt(Ve(bF,re[aK])?await At():{}))}if(t[aW]||t[au]){const e=t[ac]
t={},_("A fight is already running. A newcomer here with a side joins by itself."+(e?Ke[a7]?bL+pt():" The attack was not made: on "+(e[ad]||"the attacker")+"'s turn run Fight with the attack alone, without fighters.":"")),Pt=e&&!Ke[a7]&&(e[ad]||!0)}const Nt=await At(Pt)
if(jt)if(t=jt,Nt.player_turn)try{return await Ft()}catch(e){_(mt(e))}else yt(Ke.on?ce:le+": the fight is over.",al,a2)
return xt(Nt)
function Ct(e){return i+b5+s(e[ag])+b5+(e[aC]||"")}async function It(e){if(Ke[bY]?.[ak](s(e[ag]))&&!te.canJoin(await q(),e[ag]))return e[ag]+" stays out. Set their side before joining."
let t=[ne[aA][0],ne[aA][2],ne[aA][3]]
J=!0,h[1]+=ne[aA][1],Ke[aA]&&nt({join:Ke[aA][ab](t=>s(t)!==s(e[ag]))})
try{const a=await Q({join:e})
return t=a[b6],a.added&&nt({more:Ct(e),...a[cb]&&{join:[...Ke[aA]||[],...a[cb]]}}),a[ah]}finally{t[cy]((e,t)=>{a[t]+=e})}}async function Rt(e){for(;Ke[aA]?.[aa];){if(!Ve(aA))return!0
const[t,...a]=Ke[aA],n=Y(await q(),t)
if(nt({join:a}),n&&!n.out)try{e[aB](await It({name:t,...n.of&&!n[bg]&&{of:n.of[ag]}}))}catch(a){if("WAITING_FOR_PLAYER"===a?.code)throw a
e[aB](t+" stays out: "+a[bM]),a.code||nt({no:[...Ke.no||[],t]})}}return!1}async function At(e){let a=!0
H=me(qt)
const n=await Je({timed:"play"})
if(rt=n.cue,n.beats&&nt({beats:n.beats}),h[1]+=n.saves+n.held,_(...n.said),t[aA]&&_(Ke.more===Ct(t[aA])?"They already joined.":await It(t[aA])),t[ar]&&_((await Ue(t[ar]))[ah]),ct||!t[ac]||!Ke[a7]||t[ac][ad]&&s(t[ac][ad])!==s(Ke[a7].a[ad])||(_(pt()),t[ac]=null),t[ac]?.[ad]){const e=t[ac],a=(await j())?.[bp]||"",n=e=>s(e)[a5](/ \d+$/,""),r=Z(await q(),a)
if(a&&n(a)!==n(e[ad]))if(t[ac]=null,r?.[aj])_("It is "+a+"'s turn. "+e[ad]+"'s attack was not made: Fight plays "+e[ad]+" on their own turn.")
else if(Ke[a7]&&!Ke[a7][b9])_(e[ad]+"'s attack was not made. "+pt())
else{const t=await C()
nt({blow:{a:e,hp:t?.hp,at:i,...t&&s(t[bn])===s(e[ad])&&{pl:1}}}),_(pt())}}const r=t[ac]&&await Lt({defense:bD,...t[ac],action_id:"typed:"+i+bv+s(t[ac][aF]),find_rush:!0},!0),u=aI===r
if(ct&&(u||r?.[ac])&&ot({no:0}),r&&Xe&&!u)return{}
if((u||r?.[aZ]||r?.[aO]||r?.already_out)&&(t[ax]=null),(r||t[ax])&&nt({owe:{at:i,end:t[ax]}}),u)return{}
for(let n=0;n<60&&!Xe;n++){qt=await q(),H=me(qt)
const n=await j()
if(n?.tracker!==o)break
const r=await St(qt,a)
if(a=!1,Ye)break
if(r)continue
if(Ke[b_]&&(await Wt(),Ye))break
if(Ke[aA]?.[aa]){if(await Rt(k))break
continue}for(const e of pe(Ke.ko||{})){const t=Z(qt,e)
if(t&&!t.out&&bq==typeof Ke.ko[e]&&(c(t)??1)>0){const{[e]:t,...a}=Ke.ko
nt({ko:a})}}const u=await qe(game,qt,n),d=u&&(ve(l(qt),aY)?.[bm]||""+i)
if(u?.won){const e={},t=Array.isArray,a=Object.values(Ke.ko||{})[bj](t)&&await C(),n=e=>e.of?.[ag]||e[bg]?.[ag]||e[ag]
for(const r of u.won){let i=Ke.ko?.[s(r[ag])]
t(i)&&(i=I(a,i[1])&&i[0])
const o=i&&Z(qt,i),l=o?o[bg]?.[ag]||o[ag]:i
l&&!(e[l]||=[])[ak](n(r))&&e[l][aB](n(r))}return await $(game,bw,cm,ke(Object[aR](await O(game,bw,cm)||{})[aw](-7)[bb]([[d+"-close",e]]))),h[1]++,st({...m(u.won),id:d,step:0},{key:"Loot from "+d,foes:u.won.map(oe)[aw](0,12)}),Gt()}if(u?.lost){const e=await C()
return e?.[aP]>=3&&bC!==e[ay]&&!Ke.asked?(nt({asked:1}),_("No ally is standing. "+e[bn]+" has "+e[aP]+" Valor: ask the player once whether they spend Unbreakable (Player Turn with spend Unbreakable), then run Fight."),{lost:!0}):(st({id:d,step:0,lost:1}),_("No ally is standing. The crew is beaten."),{lost:!0,...await Gt()})}if(Ke.storm){if(!Ve(aL))break
const e=await Ue({field:1===Ke.storm?{...Ke[bR],spaces:1}:{spaces:1}},aL)
nt({storm:e[aV]?2:null}),_(e[ah])
continue}const p=n[bp],g=p&&Z(qt,p),w=U(l(qt)),y=w+bv+n[a6]+bv+p
if(Ke[ci]?.[aa]&&Ke.key===y){if(await Bt(Ke[ci],y))break
continue}if(Ke[bc]&&("1"===Ke[bc]?g?.[aj]&&!g.out:n[a6]>1&&null!=Ke[cj])){const e=[1,2,48,0]
if(!Ve(e,re[aK]))break
const t=await Je({signal:Ke[bc]},e)
if(nt({signal:t[bc],join:t[aA]}),_(t.said),t.alert&&et[aB](t.alert),t[aA])continue}let v=null,x=!1
if(g?.[aj]){const a=await C(),r=a?.[aS],o=r?.overdrives_used?.[ak]("da:"+w+bv+(n[a6]-1)+bv+p),c=g.out||a&&N(a)&&!a[bs]?.[ak]("Rising")
if(c&&Ke.dn===i){ft(p),_(p+" is "+(g.out||b7)+". Wait for the player, then run Fight again in the next reply.")
break}if(c||o||Ke.bz===y)v=y
else{const n=new Set
let r=!1,o=!1,c=!1
const u=[...new Set(ye(a))].map(e=>[e,JSON.parse(e[aw](4))])
for(const[e,t]of u){const i=t.batch
if(t[aK]!==y)_("That action expired. Use the current card.")
else if(bq==typeof i&&g[aG]!==i?_("Movement failed. Choose again."):(t.d||t[cn])&&t.aim!==ee(await q(),t)&&_("The target changed. The player picks again on the card."))c=!0
else{const e=[t.d||t.to,...t.x||[],...t.l||[],...t[cn]||[]],n=e[aa]
let s="end"===t.k?aK:ac===t.k?Ie(n,n,t.dw):ar===t.k||b0===t.k||aP===t.k?ar:bF
if(ac===t.k&&!We(s,re.act)){const a=await scripts.fightTurn({by:Ne,strikes:[g[ag],...e[ab](Boolean)]})
h[2]+=a[b6][1],s=Ie(n,a.strikes,t.dw)}if(!Ve(s,"end"===t.k?re[aK]:re.act)){_(kt(p))
break}if("end"===t.k)v=y,x=!0,r=!0
else{let e=aO
try{e=await Vt(t,g,a,w)}catch(e){_(mt(e))}aI===e&&(Xe||=e),o=cb===e,aO===e||o||(r=!0),c=aO===e||i&&e}}if(c){for(const[t,a]of u)!a.batch&&t!==e||a[aK]!==y||o&&t===e||n.add(t)
break}if(o)break
if(n.add(e),Xe||v||await St(),v||Xe||Ye||r&&ac===t.k)break}if(n.size&&(await be(await C(),e=>e[ab](e=>!n.has(e))),(r||c)&&(vt=Qe=!0)),Xe||Ye||o)return{}
if(r&&!v)continue
if(t[ax]&&ve(l(qt),aq)?.[bm]?.[bG](b5)[0]!=i&&(v=y),!v&&!c&&await Ot(p,w)){if(Xe||Ye)return{}
continue}if(!v){if(bt=!(b[0]||et[0]||vt||k[0]||jt||e||Ke[cj]===i||Ke.hk!==y),_t=y,bt){let e=Ke.owe
if(e?.at!==i){const e=await Q({heard:p})
_(e[bm]),nt({owe:{at:i,a:e.a,end:e.end}})}else{if(!t[ax]&&(e.a||e.end))return t={attack:e.a,end_turn:e.end},At()
R(Ke[aN]?"Wait for the Fight card.":ue)}}else _("It is "+p+"'s turn.")
return{player_turn:p,...e&&(!0===e||s(e)===s(p))&&{next_call:"Run Fight with attack alone."}}}}}if(v&&ft(p),!x&&!Ve(aK,re[aK]))break
const S=await scripts.fightTurn({by:Ne,...v&&{player_done:!0,end_turn_id:v},...Ke.xm&&{extra_move:!0},...Ke.ambush&&1===n[a6]&&{ambush:!0}})
$e(aK),Le(aK,S),nt({xm:null,far:null,dn:i,...S[a6]>1&&{ambush:null}})
const T={turn:S[aK],round:S[a6],...S.preview,did:[S[ah],S.limits,(S.shoved||[])[aA](bL)]}
if(b[aB](T),_(T),S.round_end&&(He[aB]({round:S.round_end.round_ended,last:p,facts:Ke.beats||[]}),nt({beats:null}),Ke[bR]&&nt({storm:1})),it(S.beat),S.revert){const e=await scripts.transform({character:S.revert,revert:!0})
T.did[aB](e[ah])}S.missing&&nt({join:S.missing[ab](e=>!Ke.no?.[ak](e))}),S.extra_move&&nt({xm:1})
const M=Z(qt,S[aK])
if(S[cC]&&!M?.[aj]&&lt(S[aK])){const e=Ke[a7],t=await Q({declared:Dt(e.a)}),a=S[cC].findIndex(e=>ac===e.k&&!/:weaken$/[b3](e.action_id||"")||b1===e.k)
ot({done:1}),T.did[aB](t[bm]),t.go&&(S[cC]=[...S[cC][aw](0,f(0,a)),{k:ac,...$t(e.a),...t.a,action_id:"blow:"+w,alt:a<0?[]:[S[cC][a]]},...S[cC][aw](a+1)])}const F=e=>ac===e.k&&s(e[ad]||S[aK])===s(Ke[a7]?.a?.[ad])
Ke[a7]?.struck&&S[cC]?.[bj](F)&&(S[cC]=S[cC][ab](e=>!F(e)),ot({struck:0}),T.did[aB](Ke[a7].a[ad]+" struck already as the fight began: no second attack this turn."))
const P=w+bv+S[a6]+bv+S[aK]
if(S.berserk)nt({bz:P}),T.did.unshift(S.berserk.risen,S[aK]+" is berserk: no choices this turn.")
else if(M?.[aj])continue
const A=await Rt(T.did)
if(!A&&Ke[b_]&&await Wt(),A||Ye){nt({pending:S[cC],key:P})
break}if(S[cC]?.[aa]&&await Bt(S[cC],P,T))break}return{}}async function Bt(t,a,n){const r=(e,n)=>(nt({pending:t[aw](e),key:a}),n||(Ye=se),!0)
n||(n={turn:a[bG](bv).pop(),did:[]},b[aB](n),_(n))
for(let a=0;a<t[aa];a++){const i=t[a]
if(!We(ac===i.k?Oe(i,i.sb):ar===i.k||b0===i.k?ar:bF,re[aK]))return r(a)
if(ac===i.k){const e=()=>{i.alt&&(t=[...t[aw](0,a+1),...i.alt,...t[aw](a+1)])},o=await q(),s=e=>{const t=Z(o,e)
return!t||je(t)}
if(await qe(game,o,await j()))break
if([i[aH],...i[a_]||[]][bN](s)){n.did[aB](i[ad]+" has no one standing to attack."),e()
continue}let l=null,{alt:c,...u}=i
try{l=await Lt(u,!1,!!c)}catch(e){n.did[aB]((i[ad]||"It")+" does not attack: "+mt(e))}if(c&&(!l||l[aZ]||l[aO]&&!l[a3])){l&&n.did[aB](dt+(l.notes?.[0]||bT)),e()
continue}if(l?.[cb])return r(a)
if(l?.[aZ]&&n.did[ak](l[ah])||n.did[aB](l?.[ah]),aI===l||l?.[aE])return r(a+1,!0)}else if(ar===i.k)try{n.did[aB]((await Ue({user:i.user,technique:i[aF],skill:i.skill,target:i.target}))[ah])}catch(e){n.did[aB](i.user+" skips "+(i[aF]||i.skill)+": "+mt(e))}else if(b1===i.k)await D(i.who),n.did[aB](it(i.who+co))
else if(cs===i.k)await A(i.who,Te(de))
else if(b0===i.k)try{await Et(i,n.did)}catch(e){n.did[aB](mt(e))}else if("walk"===i.k){const t=await q(),a=await y(game,t),r=Y(t,i.who),o=Y(t,i.from),s=a&&r&&o&&!r.out&&!o.out&&e(r)?await F(a,t,r,cr,o,i.far,0):null
s?.to&&!await P(game,r[ag],s.to)&&n.did[aB](i.who+" falls back to "+S(s.to)+a9+s.n+" spaces (Split Move).")}else if("fall"===i.k){const e=await C()
await e[bW]({hp:p(e.hp||0,0),conditions:(e[bs]||[])[ab](e=>!/^(berserk|falls after this turn)/i[b3](e))}),await M({people:{[i.who]:{out:b7}}}),n.did[aB]("The surge is spent: "+i.who+" falls again and stays down until healed.")}}return Ke[ci]&&nt({pending:null,key:null}),!1}async function Et(e,t){const a=await Je({swap:he(e)})
await A(e.who,Te({[e.p||bh]:-1})),t[aB](a.said)}async function Ot(e,t){const a=Ke[a7]
if(!lt(e))return!1
if(!Ve(Oe(a.a,0)))return _(kt(e)),!0
const n=await Q({declared:{...Dt(a.a),hp:a.hp}})
ot({at:i,done:1,...n.note&&{note:n.note}})
const r=(...e)=>(_(...e),ot({no:1}),!0),o=t=>r(dt+t+bL+e+" chooses anew.")
if(_(n[bm]),!n.go)return n.ask||r()
const s=async()=>Y(await q(),n.a[ad])?.[aG],l=await s(),c=k[aa]
let u
try{u=await Lt({defense:bD,...$t(a.a),...n.a,action_id:"blow:"+t,find_rush:!0},!1,!0)}catch(e){return o(mt(e)[a5](/(?<=used\.) .*| (Run|Ask) .*/,""))}if(ck===Xe)return nt({blow:{...a,fix:1}}),_(u[ah]),!0
const d=await s()
return d===l||u.rushed||k.splice(c,0,e+" walks from "+l+" to "+d+" to strike."),u[aZ]?o(u.notes?.[0]||bT):u[aO]?r(u[ah]):(_(u[ah]),!0)}function $t({defender:e,targets:t,leaps:a,...n}){return n}function Dt(e){return ke([ad,aF,aH,a_,cc][ab](t=>e[t]).map(t=>[t,e[t]]))}async function Lt(t,a,n){let r
if(!t[aH]&&null==t[cB]&&!t[bd]){const e=await q(),[a,...n]=t[a_]||[],r=Z(e,t[ad]||(await j())?.[bp]),i=r?((e,t)=>az===u(t)?[]:e[ao][ab](e=>e!==t&&d(e)&&az!==u(e)&&u(e)!==u(t)))(e,r)[ab](e=>!e[a1]||bZ===e[a1].how).map(oe):[]
a||1===i[aa]||R((i[aa]?"Name the defender: "+i[aw](0,8)[aA](a9):"No defender and no foe standing in the scene")+ie),t={...t,defender:a||i[0],...t[a_]&&{targets:n}}}if(null!=t[cB]||t[bd]){r=await Ue({user:t[ad],technique:t[aF],rush_to:t[cB],rush_at:t[aH],rush_through:t[bd]??[]})
const[e,...a]=r.names,{rush_to:n,rush_through:i,...o}=t
t={...o,attacker:r[ag],technique:r[aF],defender:e,targets:a,reach_ok:!0,rush:!0}}const i=Oe(t,0),o=!J,{k:f,sb:p,rk:h,em:m,...g}=t,k={...g,by:Ne},b=async e=>{$e(i),H=0
const t=await scripts.fightAttack(e)
return Le(i,t),await(async(e,t)=>{for(const a of t[a_]||[t])/(hit\)\.|\((Incapacitated|down)\))$/[b3](a.outcome||"")&&ht(a[aH]||e[aH],e[ad])
if(!t.countered)return
const a=/^(.+?)'s Counter \(/.exec(t[ah]||""),n=Z(await q(),e[ad])
n?.out&&ht(n[ag],a?a[1]:e[aH])})(k,t),t}
let T=await b(k)
if(T.rush)return Lt({...t,technique:T[aF]||t[aF],rush_through:[]},a,n)
if((h||m)&&T[ac]&&await A(t[ad],e=>(h?Me("▼ Reckless: reckless attack "+h,["reckless"]):e=>e)(m?Te(de)(e):e)),r&&T[ac]){const e=T.rush_blocked?r.before?.[T.rush_blocked]:r.to
if(e){const t=await P(game,r[ag],e)
if(t){const e=new Error(t)
throw e.code=bV,e}_(r[ag]+" rushes to "+S(e)+bI),T.rushed=1}else r.to||_(r[ag]+" rushes through the declared path. Use the story positions.")
await A(r[ag],Te({Move:0}))}if(T[aZ]&&(n?T.gap:T.gap||T.closer)){const n=await q(),r=await y(game,n),i=Y(n,T.who),s=Y(n,T.at),c=i&&Se(l(n),i[ag],bh)
let u=!1,d=r?e(i)&&e(s)?c&&!c[b4]?"Move spent":null:"off the map":null
if(r&&!d){const a=await F(r,n,i,"toward",s,T.gap?T.gap+1:T.closer,1.5)
d=a?a.why||(a.to?function(t,a,n,r,i){const[,o,s,,c]=(l(t)?.[aU]?.[bi](e=>aq===e[bl])?.[bm]||"")[bG](b5),u=e({square:s}),d=e(a),f=u&&d&&(i?v(t):w(t))
if(!f||a.out||o!==a[ag])return null
return!((i?x(i,u,d):Math.hypot(u[0]-d[0],u[1]-d[1]))*f<=Math.max(0,n)*(r?2:1)+(+c||0)+.75)||null}(n,{...i,square:S(a.to)},T.moveLimit,!0===t.extra_move,r)?"past their Move":await P(game,i[ag],a.to):"no open square"):"no way closer",u=!d}if(u&&await A(i[ag],Te({Move:0})),H=me(n),!T.gap||!u&&r)r&&(T={...T,dropped:u,tell_them:"Not rolled, out of reach. "+(u?"Fight moved "+i[ag]+" closer":T.who+" stays put: "+d)+(a?". The Attack is not spent: the player chooses on the card.":"; no attack this turn.")})
else{if(f&&!o&&!We(Oe(t,p),re[aK]))return{wait:!0}
T=await b({...k,reach_ok:!r,action_id:k.action_id+":2"})}}if(it(T.beat),T.report){const e=T.report
et[aB]({title:e.title,value:[e.roll,e.damage,e.health][ab](Boolean)[aA](cD)})}const M=T.jobs||{}
M.revert&&await scripts.transform({character:M.revert,revert:!0}),M.slow&&await A(M.slow,Te(de)),M[b_]?.at[aa]&&nt({ground:[...Ke[b_]||[],{...M[b_],u:(await j())[a6]+3}],pos:Ke.pos||_e(await q())})
const N=T[aE]
if(ac===N?.[aT]){const e=N.target,t=e.person||e[ag],a=e[af]?0:e[bg]?(await we(game,e[bg]))?.hp:c(Y(await q(),t))??e.max
N.hit_for>=a&&ht(t,[N.who,N.id])}const C=s(t[ad])
return T[a3]&&Ke.far!==C?(nt({far:C}),Xe=ck):T[a3]?(nt({far:null}),T={...T,moved_too_far:!1,dropped:1,tell_them:(t[ad]||"They")+" is still past their Move: the attack is dropped, nothing was rolled or paid. Play goes on from where they stand."}):Ke.far&&nt({far:null}),a&&_(T[ah]),N?(Ze=T,Xe=aI,a?aI:T):T}async function Wt(){const t=await q(),a=(await j())[a6],n=Ke[b_][ab](e=>e.u>=a),r=_e(t),i=n[aa]&&await y(game,t),o=[]
for(const a of t[ao]){const t=e({square:Ke.pos[a[ag]]}),r=e(a)
if(!i||!t||!r||""+t==""+r)continue
const s=(await i.walk(T(t),T(r))).path[aw](1).map(e=>S([e.col+1,e[bF]+1]))
for(const e of n){const t=s[ab](t=>e.at[ak](t))[aa]
if(t)for(const n of e.e)o[aB]({mover:a[ag],...a.of&&!a[bg]&&{of:a.of[ag]},effect:n,spaces:t,made_by:e.by})}}if(!o[aa]||Ve(ne[aL].map(e=>e*o[aa]))){for(const e of o)try{_((await Ue({field:e},aL))[ah])}catch(t){_(e.mover+": "+mt(t))}nt({ground:n[aa]?n:null,pos:n[aa]?r:null})}}async function Vt(e,a,n,r){const i=e=>A(a[ag],Te(e)),o={...e.x?.[aa]&&{targets:e.x},...e.l?.[aa]&&{leaps:e.l},...e.s0?.[aa]&&{spare:e.s0}}
if(aP===e.k){const t=await Je({valor:he(e)})
return h[1]+=t.saves,t.xm&&nt({xm:1}),it(t.beat),_(t.said),null}if(e.batch&&ar!==e.k){const t=cp===e.k?aQ:e.p||(e.reload?pe(e.set)[0]:cz===e.k?bh:e.w?aQ:bX)
Se(l(await q()),a[ag],t)?.[b4]||R(t+" already spent. Choose again.")}if(ac===e.k){const t=await Lt({attacker:a[ag],technique:e.t,...e.dw&&{deathblow:!0},...e.d&&{defender:e.d},...e.to&&{rush_to:e.to},...e[cn]&&{rush_through:e[cn]},...o,saved:!0,action_id:e.id,...Ke.xm&&{extra_move:!0},...e.rk&&{attack_mod:e.rk,rk:e.rk},...e.em&&{extra_damage:e.em,em:e.em},...e.w&&{pip:e.p||aQ}},!0)
return aI===t?aI:t[a3]?cb:t.dropped||t.countered?"interrupted":t[aO]?aO:null}if(ar===e.k){const t=await Ue({user:a[ag],technique:e.t,skill:e.s,target:e.o,...o})
return _(t[ah]),t[aE]?(Ze=t,aI):null}if(b1===e.k)return await D(a[ag]),_(it(a[ag]+co)),null
if(cz===e.k)return e.p&&bh!==e.p&&nt({xm:1}),await B(a[ag],e.p||bh,e.cover?"▲ Cover":null,(e.cover?[]:["cover"])[bb](e.w||[])),_(it(e.cover?a[ag]+" takes cover (+2 Defense until they move).":e.w?a[ag]+" is no longer "+e.w+bI:a[ag]+" moves.")),null
if(b0===e.k)return await Et({...e,who:a[ag]},k),null
if("clear"===e.k)return await B(a[ag],e.p||aQ,null,[e.w]),null
if(cs===e.k)return e.set[bh]&&nt({xm:1}),await i(e.set),e.reload&&(await be(await C(),t=>t[bb]("reload:"+r+bv+s(e.reload))),h[1]++),null
if("weak"===e.k)return await Je({timed:he({clear:a[ag]})}),h[1]++,_(a[ag]+"'s Weakens end."),null
if(cp===e.k){const t=await scripts.transform({character:a[ag],technique:e.t})
return e.batch||await i({[e.p||aQ]:-1}),_(t[ah]),null}if("escape"===e.k){const o=await scripts.challengeShift({actor:a[ag],check:"athletic",attribute:cq,opponent:e.foe,opponent_attribute:cq,...e.bonus&&{modifier:e.bonus}})
if(_(o[ah]),o.success)return await n[bW]({valor:f(0,(n[aP]||0)-1)}),st({step:1,escaped:1,id:r}),Xe="escaped",_(a[ag]+" gets away with their allies and loses 1 Valor. No XP for this fight: open the next scene near by, the foes still free to hunt them."),await Gt(),aI
await i(de),t={...t,end_turn:!0}}return null}async function Gt(){const e=()=>(Ye=se,{fight_over:!0,next_call:"Run Fight."}),t=async()=>(tt=await Q({back:!0}),{fight_over:!0,closed:!0})
if(bq==typeof Ke[bc]&&"1"!==Ke[bc]){const t=[0,1,2,0]
if(!We(t,re[b2]))return e()
await scripts.sceneBonds({by:Ne,request:he({zone:Ke[bc],clear:!0})}),$e(t),nt({signal:null})}for(;;){const a=Ke[b2]||{},n=a.saw?a[cK]?cK:a.step?"rest":"award":"saw"
if(a.broken&&a.saw){const e=l(await q()),a=ve(e,aY)?.[bm]
return e&&await M({trackers:{[o]:null}}),await G(cw,null),await G("moves",null),at({}),_("The fight broke off. Continue the scene. Once the crew is safe, run Rest and Recover with pause breather"+(a?" and pause_id "+a+"-rest.":bI)),t()}if(a.saw&&Ke.haul){const t=[0,6,48,4]
if(!We(t,1200))return e()
let a
$e(t)
try{const e=await scripts.loot({source:a0,...Ke.haul})
_(e[ah]),null!=e.roll&&(a="2d6 → "+e.roll+cD+e.beri.toLocaleString("en-US")+" Beri")}catch(e){if(!/already paid out|No crew ship and no player's character|No Ship called|crew purse is missing|recorded owner is missing/i[b3](e[bM]))throw e;/already paid out/i[b3](e[bM])||_("After fixing the purse, run Loot with source fight, key "+Ke.haul.key+" and foes "+Ke.haul.foes[aA](a9)+bI)}nt({haul:null,plunder:a})
continue}if(!We(n,re[n]||re[b2]))return e()
$e(n),"award"===n&&a.lost&&Qe&&(await G(b$,Ke),h[1]++)
const r=await X({close:a})
if("saw"!==n&&cK!==n||(Le(n,r),h[1]+=(r.saves||0)-ne[n][1]),r[bs]?.[aa]){const e="Tell it this way at the close: "+r[bs][aA](". ")+bI
k[ak](e)||_(e)}_(r[ah])
const s=Ke.plunder
if(at(r[b2]?{...Ke,close:r[b2]}:{}),!r[b2]){a.settled&&await M({people:ke(a.settled.map(e=>[e,{side:az}]))})
const e=r.victory_card,n=await q(),o=(e,t)=>ve(n[aX][bi](t=>t[ag]===e),t)?.[bm],l=o("Quest log","Current season"),c=+/^Episode (\d+) of /.exec(o("Episode","This episode")||"")?.[1],u=l&&"Not set"!==l&&c
return u&&await L(game,"Episode review",{arc:l,episode:c,turn:i||0,place:n.place?.[ag],source:a0}),{...await t(),victory_card:s&&e?{...e,children:[...e[cL],Re("Loot",s)]}:e,...u&&{next_call:bS}}}if(r[aV])return e()}}})(t,{...a,game,spent:h})
return b}(t,a),card({attack_card:e,turns:t,hits:a,settlement:n,victory_card:r,player_turn:i,fight_over:o}){const s=e?.[aE],l=[]
for(const e of[(t||[])[aw](-6),a||[]])e[aa]&&l[aB]({type:"Facts",props:{items:e.map(e=>({label:(e[aK]||e.title)[aw](0,60),value:(e[aK]?e.plan||"acts":e[b4]||"-")[aw](0,160)}))}})
const c=(e,t,a,n,r)=>({type:"Button",props:{label:e,variant:"choice",...n},on:{press:{action:t,params:a,...!r&&n[aK]&&{confirm:{title:"Spend 3 Valor?",message:n[aK]}}}}})
if(n&&l[aB](Re("Settlement offered",n.names[aA](a9)),me([c("End Fight","endFight",{},{turn:"I accept the settlement. End the fight."},1)])),s){const{valor_spent:t,pick:a,report:n}=e,r=ac===s[aT],i=s.id
l[aB](Re((r?"Missed by "+s.missed_by:"Hit by a margin of "+(s.missed_by-1))+(n?.roll?cD+n.roll:""),t))
const o=(r?s.crew:[""]).map(e=>{const n=a===e,r=t?"Used.":null!=a?n?"Chosen.":"Clear first.":""
return c(e?"Teamwork from "+e+": +3, their 3 Valor":"Determination: +5, 3 Valor",cJ,{id:i,ally:e},{description:e?"Hit for "+s.hit_for+bI:"The hit misses you.",selected:n,disabled:!!r,reason:r,...n&&{meta:"#1",className:"ring-1 ring-amber-400"}})})
if(o[aa]){const e=!!t||null==a,n=e?{disabled:e,reason:t?"Used.":"Choose first."}:{}
o[aB](c("Clear",cJ,{id:i},n),c("Play reaction",r?cx:bQ,r?{id:i,ally:a||""}:{id:i},e?n:{turn:r?a+" spends 3 Valor on Teamwork: my attack on "+s.target[ag]+" hits.":"I spend 3 Valor on Determination: the hit misses me."})),l[aB](me(o))}}const u=l[ab](Boolean)
return r?{...r,children:[r[cL][0],...u,...r[cL][aw](1)]}:u[aa]?(f=i?i+"'s turn":o?"The fight is over":"Fight",d=Ie({gap:cu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/13adf297-339b-473a-abc8-6dfcb4b78111",className:"relative self-center w-72 h-24 shrink-0 pt-6 text-center"},[Ce("Fight","#5a3a1a","text-xs tracking-widest uppercase"),Ce(f,"#2b1a0e","max-w-44 truncate text-xl font-serif font-bold italic")]),Ie({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[d][bb](u))):null
var d,f},actions:{endFight:{input:{},startsTurn:true,async run(e,{game,result:t}){const a=ve(l(await n(game)),aq),r=a?.[bm][bG](b5)[3]
r&&r===t[al]?.id||R("This offer has expired. Use the current Fight card.")
const i=await ge(game),o=cA+r
return i[aS]?.[bf]?.[ak](o)||await be(i,e=>e[bb](o)),{...t,settlement:null,tell_them:null,gm:"The player accepted the settlement. Run Fight with no input to close it."}}},pick:{input:{id:{type:"string"},ally:{type:"string",optional:true}},run:({id:e,ally:t},a)=>Oe(a,e,t,!1)},determination:{input:{id:{type:"string",optional:true}},startsTurn:true,run:({id:e},t)=>Oe(t,e,"",!0)},teamwork:{input:{id:{type:"string",optional:true},ally:{type:"string"}},startsTurn:true,run:async({id:e,ally:t},a)=>(t||A(),Oe(a,e,t,!0))}}})

