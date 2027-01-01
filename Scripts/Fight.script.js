// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-7a9b6ca260de","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="filter",ac="attack",ad="attacker",af="name",ag="isPlayer",ah="tell_them",ai="includes",aj="settlement",ak="enemy",al="people",am="referenceId",an="Start a Fight",ao="Last player end",ap="boost",aq="fighters",ar="ally",au="end_turn",av="neutral",aw="slice",ax="technique",ay="flunky",az="operationAvailability",aA="defender",aB="offer",aC="join",aD="count",aE="push",aF="number",aG="entries",aH="valor_offer",aI="square",aJ="side",aK="Fight ID",aL="turn",aM="startsWith",aN="encounter",aO="field",aP="fileTypeSlug",aQ="valor",aR="reaction",aS="refused",aT="Support",aU="scene_state",aV="fields",aW="run_again",aX="trackers",aY="out_of_reach",aZ="hidden",a$="monster",a_="targets",a0="concat",a1="fight",a2="blow",a3="break_off",a4="moved_too_far",a5="round",a6=" (put their token back on ",a7="Run Do First.",a8="next_call",a9="master",ba=", ",bb="Fighters",bc="signal",bd="rush_through",bf="card_marks",bg="replace",bh="file",bi="some",bj="Move",bk="current",bl="find",bm="details",bn="label",bo="text",bp="split",bq="$name",br="normal",bs="string",bu="start",bv="conditions",bw="every",bx="Flunkies standing",bA=":",bB="marks",bC="Cleared Flunkies",bD="npc_type",bE="Promoted",bF="dead",bG="standard",bH="stringify",bI="row",bJ="now",bK="Effects",bL=".",bM="defense",bN="test",bO="toLowerCase",bP="message",bQ="npcType",bR="Rounds closed",bS="handoff",bT="determination",bU="weather",bV="out of reach.",bW=" ",bX="MOVE_BLOCKED",bY="update",bZ="Attack",b$="watching",b_="sensed",b0="ground",b1="swap",b2="defend",b3="done",b4="close",b5="value",b6="|",b7="spent",b8="down",b9="order",ca="Moves used",cb="wait",cc="leaps",cd="Fight spot",cf="settlementSerial",cg="—",ch="character",ci="pending",cj="moved",ck="townsfolk",cl="Takedowns",cm="through",cn=" Defends.",co="transform",cp="dexterity",cq="away",cr="pips",cs="foes",cu="none",cv="starting_valor",cw="receipts",cx="teamwork",cy="forEach",cz="settled:",cA="rush_to",cB="todo",cC=" · ",cD="blocked",cE="soldier",cF="stamina",cG="records",cH="$fileTypeSlug",cI="standing",cJ="pick",cK="bonds",cL="children"
const e=e=>{const t=/^([A-Z]+)(\d+)/.exec(e&&e[aI]||"")
return t?[t[1][bp]("").reduce((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const a=e=>/^f/i[bN](e)?6.56:/^km/i[bN](e)?.002:2
async function n(game){const e=JSON.parse(JSON[bH](await game.currentState.get())),n=e.map&&e.map.grid&&e.map.grid[aI]
return t=n&&n[b5]?a(n.unit):0,e}function r(a,n,r){if(t)return a/t
const i=e(n),o=e(r),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0,l=s>=2?a/s:1.5
return l>=3.3?a/6.56:l<.2?500*a:a/2}const i=e=>a9===e?2:1,o="Valor combat",s=e=>String(e??"")[bO](),l=e=>(e&&e[aX]||[])[bl](e=>e[af]===o),c=e=>{const t=e&&e[bm]||{},a=t.hp??t.HP,n=/^\s*(-?\d+)/.exec(a??"")
return aF==typeof a?a:n?+n[1]:null},u=e=>e?e[ag]?ar:e[aJ]||av:av,d=e=>Boolean(e)&&!e.out,f=Math.max,p=Math.min
function h(e){return e&&cg!==String(e).trim()?String(e)[bp](" | ").map(e=>e.trim())[ab](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",a=(t?e[aw](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[bN](a),body:s(a[bg](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function m(e){const t=e.map(e=>e.of&&e.of[af]||e[bh]&&e[bh][af]||e[af])[aw](0,25)
return{label:("Defeated "+[...new Set(t)][aC](ba))[aw](0,80),enemies:t}}function w(e,t){const a=e=>t[bi](t=>s(e[af])===s(t[af])||s(e[af])[aM](s(t[af])+bW)),n=e=>!e[bh]&&e.of&&(e.of[am]||e.of[af]),r=e[al][ab](a).map(n)[ab](Boolean)
return e=>a(e)||r[ai](n(e))}function g(t){for(const a of t[al])for(const n of t[al]){const t=a!==n&&a.distances?a.distances[n[af]]:null,i=e(a),o=e(n),s=i&&o?Math.hypot(i[0]-o[0],i[1]-o[1]):0
if(aF==typeof t&&s>=2)return r(t,a,n)/s}return null}async function y(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const a=new Error("Grid unavailable. Retry.")
throw a.code="GRID",a}const k=new WeakMap,b=(t,a,n)=>(t.terrain[bl](t=>n(t)&&(t=>{let a=k.get(t)
if(!a){k.set(t,a=new Set)
for(const n of t.squares||[]){const[t,r=t]=n[bp](bA).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let n=t[1];n<=r[1];n++)a.add(e+","+n)}}return a})(t).has(a[0]+","+a[1]))||{})[af],_=(e,t)=>b(e,t,e=>/costs double/i[bN](e.note)),v=e=>{const t=e.map&&e.map.grid&&e.map.grid[aI]
return t&&t[b5]?t[b5]/a(t.unit):g(e)},x=(e,t,a)=>{const n=Math.abs(t[0]-a[0]),r=Math.abs(t[1]-a[1])
return Math.max(n,r)+Math.min(n,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},S=e=>(e=>{let t=""
for(;e>0;e=Math.floor((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],T=e=>({col:e[0]-1,row:e[1]-1}),j=(e,t)=>Math.hypot(e[0]-t[0],e[1]-t[1]),M=(t,a,n,r)=>{const i=a[al][bl](t=>t!==n&&t[aI]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":((e,t)=>b(e,t,e=>"impassable"===e.kind||cD===e.movement))(t,r)||(i?i[af]+" stands on "+S(r):"")}
function F(t,a,n,r,i,o,s){const l=e(n),c=e(i),u=v(a),d=l&&c&&j(l,c),f=Math.floor(s/u),p=[]
if(!t||!d||!u||cq!==r&&d*u<=s)return null
if(cq===r)p[aE]([0,1].map(e=>l[e]+Math[a5]((l[e]-c[e])/d*Math.max(1,Math.floor(o/u)))))
else for(let e=-f;e<=f;e++)for(let t=-f;t<=f;t++)Math.hypot(e,t)*u<=s&&p[aE]([c[0]+e,c[1]+t])
return async function(t,a,n,r,i){const o=e(n),s=v(a),l=i/s+1e-6,c=e=>!M(t,a,n,e)
let u=r[aa]?M(t,a,n,r[0]):"",d=null
for(const e of r[ab](c)[aw](0,4)){const a=await t.walk(T(o),T(e)),n=a.path.map(e=>[e.col+1,e[bI]+1])
if(!a.reachable){u=S(e)+" is cut off by walls or solid ground"
continue}let r=0,f=o,p=0,h=o
for(const e of n[aw](1)){if(r>l)break
const a=h,n=e.map((e,t)=>e-a[t]),o=Math.max(...n.map(Math.abs))
for(let e=1;e<=o;e++){const d=a.map((t,a)=>Math[a5](t+n[a]*e/o)),m=_(t,d),w=x(t,h,d)*(m?2:1)
if(!r&&w>l&&(u="the next square costs "+Math[a5](w*s)+" spaces"+(m?" ("+m+" cost double)":"")+", more than "+i),r+=w,r>l)break
h=d,c(d)&&(f=d,p=r)}}if(r<=l)return{to:e,n:Math[a5](r*s)}
d=d||String(f)!==String(o)&&{to:f,n:Math[a5](p*s),short:1}}return d||{why:u||"no open square in reach"}}(t,a,n,p.sort((e,t)=>j(e,l)-j(t,l)),o)}async function q(game,e,t,a){const r={...a},i=r[aX]&&r[aX][o]||l(await n(game)),c=i&&i[aV][bl](e=>bb===e[bn]),u=c&&c[aG][bl](t=>t.ref&&s(t.ref[af])===s(e)),d=u&&u[aV][bl](e=>bK===e[bn])
if(d&&/▲ ?cover/i[bN](d[bo]||"")){const{name:e,...t}=i
r[aX]={...r[aX],[o]:{...t,fields:i[aV].map(e=>e!==c?e:{...e,entries:e[aG].map(e=>e!==u?e:{...e,fields:e[aV].map(e=>e!==d?e:{...e,text:h(e[bo])[ab](e=>!/^▲ ?cover/i[bN](e.raw)).map(e=>e.raw)[aC](" | ")||cg})})})}}}try{return await game.currentState.update({...r,people:{[e]:{to:T(t)}}}),null}catch(e){if(e&&bX===e.code)return String(e[bP]||cD)
throw e}}const P=(e,t)=>(e&&e.skill_files||[])[a0](e&&e.flaw_files||[]).flatMap(e=>(e&&e.tr||[])[ab](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),N=e=>!!e&&aF==typeof e.hp&&e.hp<=(e=>e&&(e[aQ]||0)>=2&&P(e,"falls")[bi](e=>"stand"===e.does)?-(e.health_increment||Math.ceil((e.max_hp||0)/5)):0)(e),I=(e,t)=>e[ab](e=>e.does===t).reduce((e,t)=>e+t.n,0),C=(e,t)=>Boolean(t)&&((e&&e[aU]||{})[bf]||[])[ai]("roll:"+t)
function R(e){throw new Error(e)}function O(){R("This roll can't be changed any more.")}const A="Script Memory",E=async(game,e)=>await game.files(A).get(A)||(e?await game.files(A).create({name:A,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),$=async(game,e,t)=>{const a=await E(game,!1),n=a&&a[e]&&a[e][t]
return null==n?null:JSON.parse(JSON[bH](n))}
async function D(game,e,t,a){const n=await E(game,!0),r={...n&&n[e]||{}}
if(null==a||""===a){if(!(t in r))return
delete r[t]}else r[t]=a
await n[bY]({[e]:r})}const B=(game,e)=>$(game,bB,e),L=(game,e,t)=>D(game,bB,e,t),W=(game,e)=>$(game,"jobs",e),V=(game,e,t)=>D(game,"jobs",e,t),J=/\b(down(?! (?:the|a|to|into|from)\b)|dead|died|dying|killed|slain|knocked|unconscious|out cold|collapsed|incapacitated|defeated|beaten|capt(?:ured|ives?)|arrest\w*|custody|prison\w*|tied|chain\w*|surrender\w*|yield\w*|g[ai]ves? (?:up|in))\b/i,U=/\b(fle(?:d|es|eing)|escap\w+|^gone(?! limp)|leav(?:es|ing)|departed|overboard|turned tail|retreat\w*|withdr\w+|teleport\w*|vanish\w*|disappear\w*|driven off|(?:g[eo]ts?|r[au]n(?:s|ning)?|walk\w*|sw[au]m|slip\w*|sail\w*|fl(?:ew|ies|own)) (?:away|off|for it|into)|left(?= the| with| for| town| on| by| in a|$))\b/i,G=e=>e.place?.[bh]?.[am]||e.place?.[af]||JSON[bH](e.travel||null),z=e=>e?.[aV][bl](e=>aK===e[bn])?.[bo]||"legacy"
async function H(game,e,t){const a=await B(game,bC)
return a?.place===G(e)&&a[a1]===z(t)?a.tokens.map(e=>({...e,of:{...e.of,name:e.kindName}})):[]}const K=e=>s(e[af])[bg](/ \d+$/,""),Q=(e,t)=>s(e[af])===s(t[af])||e[aD]>1&&K(e)===K(t)
function X(e,t){return t.map(t=>JSON[bH]([G(e),e.time,e.purpose,e[al][ab](e=>Q(t,e)).map(e=>[e[af],(e[bh]||e.of)?.[am],e[aJ],!!e[ag],"unseen"===e[aZ]?.how]).sort()]))}const Y=e=>scripts.fightRoster({...e,by:Re}),Z=e=>scripts.fightBoost({...e,by:Re}),ee=(e,t)=>e[al][bl](e=>s(e[af])===s(t)),te=(e,t)=>e[al][bl](e=>e[af]===t)
function ae(e,{d:t,x:a=[],l:n=[],through:r=[]}){const i=[t,...a,...n,...r][ab](Boolean).map(t=>e[al][bl](e=>e[af]===t))
return i[bw](Boolean)&&i.map(e=>[e[bh]?.[am],e.of?.[am],e[aJ],e[aI]][aC](b6))[aC](";")}const ne=(()=>{const e=[ay,cE,"swarm","summon"],t={hp:{character:{value:"hp",max:"max_hp"}},valor:{character:{value:aQ,max:"max_valor"}},stamina:{character:{value:cF,max:"max_stamina"}}}
function a(e,t,a){const n=(e,t=1)=>({kind:aD,label:e,value:t,min:0,max:t,tone:"good",display:cr}),r=[n(bZ,i(e)),n(bj)]
return ay!==e&&r[aE](n(aT,t||1)),r[aE]({kind:bo,label:bK,text:a?"▼ Surprised · 1 rds":cg}),r}const r=e=>((e[aX]||[])[bl](e=>"Party"===e[af])?.[aV]||[])[ab](e=>cG===e.kind&&"Player faction"!==e[bn]).flatMap(e=>e[aG]||[]).map(e=>String(e.ref?.[af]||"")[bO]())[ab](Boolean),c=(e,t,a=t[bh]?.[af])=>[t[af],a][bi](t=>t&&e[ai](String(t)[bO]())),u=(e,t)=>{const a=s(t),n=e[al]||[]
return n[bl](e=>s(e[af])===a)||n[bl](e=>s(e[af])[aM](a+bW)&&/^\d+$/[bN](e[af][aw](a[aa]+1)))||n[bl](e=>s(e[af])[aM](a+bW))}
async function d(game,e,t,a){if(!t||t[ag]||ar===t[aJ]||ak===t[aJ])return!1
const n=c(r(e),t,a)?ar:ak
return await game.currentState.update({people:{[t[af]]:{side:n}}}),t[aJ]=n,ak===n}async function f(game,e,t){const a=u(e,t)
if(!a||!a[bh]||"npc"!==a[bh][aP])return null
let n
try{const e=await game.files("NPC").get(a[bh])
n=e?.[a$]&&await game.files("Monster").get(e[a$])}catch(e){}return(n||await game.files("Monster").get(a[af]))?.[bq]||"Townsfolk"}const p=e=>Boolean(e.map?.grid&&!e.map.isParentMap),h=async(game,e)=>e[aI]&&p(await n(game))?{at:/^[A-Z]+\d+/.exec(e[aI])[0]}:null
async function m(game,e,t,a,n,i,o){if(!p(e))return!1
const s=r(e),l=o||(c(s,{name:t},a[bq])?ar:ak),u=(e[al]||[])[bl](e=>!e.out&&e[aI]&&(e[ag]?ar:e[aJ])===l)
return await game.currentState.update({arrive:[{...n||i>1&&ay===a[bD]&&a$===a[cH]?{name:t,of:a}:{file:a},side:l,...u?{at:{beside:u[af]}}:{}}]}),!0}const w=(e,t)=>ay!==e[bD]||!t?.[bm]?.leader&&"npc"!==t?.[bh]?.[aP]?e[bD]||br:cE
async function g(game,e,t,a,n){const r=await h(game,e),i=e[bh][am],o=(await B(game,"Wounds")||{})[i],s=o&&o.at==G(n)?o.hp:null,l=ay===t[bD]?function(e,t){const a=Math.ceil((50+5*e.attributes.strength+10*e.attributes.guts+10*e.level+(e.stat_mods?.max_health||0))/2)
return{leader:a,hp:t??a}}(t,s):null!=s?{hp:s}:null
await game.currentState.update({leave:[e[af]]}),await game.currentState.update({arrive:[{name:e[af],of:t,side:e[aJ]||ak,...e.area&&!r?{area:e.area}:{},...r,...e[aZ]?{hidden:e[aZ]}:{},...l&&{details:l}}]}),await L(game,bE,{...await B(game,bE)||{},[e[af]]:{id:i}}),a[aE](e[af]+" fights as one "+t[bq]+(e[aI]&&!r?a6+e[aI]+")":"")+". Do First brings them back by their NPC file after the fight.")}return{canJoin(e,t){const a=ee(e,t)||{name:t}
return ar===a[aJ]||ak===a[aJ]||c(r(e),a)},async run({fighters:i,encounter:y,close_start:k,orders:b,ambushed:_,requested:v},{game,T0:x,used:S}){const T=game.currentTurn,j=()=>n(game),M=e=>me(game,e)
let F=await j()
const q=await W(game,an),N=e=>s(e[af]),C=({name:e,of:t,count:a})=>({name:e,...t&&{of:t},...a&&{count:a}}),O=q?q.f[ab](e=>F[al][bi](t=>Q(e,t))):[],A=q&&O[aa]<q.f[aa],E=q&&(!i||v&&v===q.requested||i[aa]===O[aa]&&i[bw](e=>O[bi](t=>N(t)===N(e)))),$=E?q.r:null
E&&(y=null,i=O,b||=q.o,_||=q.a)
const D=E&&q[b$],L=D||function(e,t=[]){const a=r(e),n=e=>t[bi](t=>t.turned&&t[af]===e[af])
return e[al][bi](e=>!(ak!==e[aJ]||e.out||e[aZ]&&b_!==e[aZ].how||n(e)))?e[al][ab](e=>!e[ag]&&ar!==e[aJ]&&(ak!==e[aJ]||n(e))&&!c(a,e)).map(e=>s(e[af])):[]}(F,q?.r)
if(!D&&L[aa]){i=i?.[ab](e=>!L[ai](s(u(F,e[af])?.[af])))
const e={}
for(const t of F[al])ak===t[aJ]&&L[ai](s(t[af]))&&(e[t[af]]={side:av},t[aJ]=av)
we(e)[aa]&&await M({people:e})}if(_&&!["party",cs][ai](s(_))&&R("ambushed is party or foes: the side caught by surprise"+se),y||i?.[aa]||R("Set sides with update(), then run Fight with no input."),i?.[aa]>12&&R("The Fighters table holds at most 12 rows. Group Flunkies as {name: <token>, of: <Monster>, count: <number>}."),(!$||A)&&!y){const e=r(F)
i[bi](t=>{const a=u(F,t[af])
return a?!(a.out||a[ag]||ar===a[aJ]||ak!==a[aJ]&&c(e,a)):t.of&&p(F)&&!e[ai](s(t[af]))})||R('Nothing was started: no one in fighters is a foe. Set side: "enemy" with update(), then run Fight.')}let J=[],U=[0,0,0],G=!1
if(!$){const e=y&&(y.level||(await ke(game))?.level||1),t=await Y({...y&&{encounter:{...y,level:e,close:!!k}},...k&&{close_start:k},...i&&{fighters:i.map(C)}})
U=t[b7],i=t[aq]||i,J=t.notes,G=t.spread,F=await j()}const z=[]
for(const e of i){const t=s(e[af])
z[ai](t)&&R(e[af]+" is named twice. Each fighter and each Flunky group gets one entry."),z[aE](t)}const K=e=>(e>=0?"+":"")+e,Z=()=>ue.map(e=>bW+e)[aC](""),ee=()=>Date[bJ]()-x>1500,te=(e,t)=>(e[bl](e=>N(e)===N(t))||{count:0})[aD]??1,ae=q&&(E||q.n===T)?q.r[ab](e=>te(i,e)===te(q.f,e)):[],ne=ae.map(e=>({...e,npcType:e[bQ]||br,count:e[aD]||1,valor:e[aQ]??"?"})),re=ne.map(N),ie=i[ab](e=>!re[ai](N(e))),oe=ie.findIndex(e=>e[aD]>1),ce=ie[aw](0,ee()?1:oe+1||12),ue=[...J,...G?["The foes spread from the clump. The party holds its position."]:[]]
let de=0
for(const e of ce)e.of||(e.of=await f(game,F,e[af])||void 0)
const fe=ce.map(e=>e.of||u(F,e[af])?.[bh]?.[af]||e[af]),pe=fe[aa]?await game.files("Character").getMany(fe):[],he=fe[ab]((e,t)=>!pe[t]),ge=he[aa]?await game.files("Monster").getMany(he):[],ye=e=>pe[e]||ge[he.indexOf(fe[e])],_e=fe[bl]((e,t)=>!ye(t))
var ve
_e&&R("No Character or Monster file called "+(ve=_e)+(/^marine$/i[bN](ve)?'. Set fighters[].of to "Marine Sentry", keeping names and count. Retry.':'. Run Fight again with fighters: [{name: "'+ve+'", of: "<the Character or Monster file it is one of>"}]. Generic troops include Bandit and Town Guard.'))
const xe=[]
for(const e of i[ab](e=>!u(F,e[af]))){const t=ce.indexOf(e),a=e.of||e[af],n=p(F)&&(t>=0&&ye(t)||await be(game,a)||await game.files("Monster").get(a))
n?(await m(game,F,e[af],n,e.of,e[aD]),F=await j()):xe[aE](e[af])}xe[aa]&&R("Not in the scene: "+xe[aC](ba)+se+" Bring each one in with update() (arrive) and place their token. Then run Fight again.")
const Se=ce[oe],Te=Se&&ye(oe)
ay===Te?.[bD]&&a$===Te[cH]&&(await async function(game,e,t,a,n,r,i){const o=l(e),s=o?await H(game,e,o):[],c=t[aD],u=await(async e=>{const t=await Y({group:e})
return U=U.map((e,a)=>e+(t[b7]?.[a]||0)),t})({name:t[af],of:a[bq],count:c,room:24,others:r,fallen:s.map(e=>e[af])})
return u[cI]<c&&i[aE](t[af]+" has "+u[cI]+" of "+c+" requested Flunkies standing."),t[af]=u[af],t[aD]=Math.max(1,u[cI]),u.arrived}(game,F,Se,Te,0,i[ab](e=>e!==Se).map(N),ue),F=await j())
const Me=ce[ab]((e,t)=>!function(e,t,a,n){if(bF===t[az]||bF===t.vital_status)throw new Error(n[af]+" is dead and cannot fight.")
if(n.of||aF!=typeof t.hp||t.hp>0)return!0
if(a?.[ag]||c(r(e),n,t[bq]))throw new Error(t[bq]+" is down ("+t.hp+"/"+t.max_hp+" Health). Tell the player they need rest first.")
return!1}(F,ye(t),u(F,e[af]),e))
if(Me[aa]){i=i[ab](e=>!Me[ai](e))
const e={}
for(const t of Me){const a=u(F,t[af])
e[a[af]]={out:a.out||b8},ue[aE](t[af]+" is still down.")}await M({people:e})}for(let t=0;t<ce[aa];t++){if(ne[ae[aa]]&&(S()+U[0]>14||ee())){ce[aa]=t
break}const a=ce[t]
if(Me[ai](a))continue
const n=ye(t),r=w(n,u(F,a[af])),i=+n.initiative||0,o=await game.roll("1d10"+K(i),{reason:a[af]+" initiative",kind:"chance",show:cu}),s=!!pe[t]&&!a.of&&!e[ai](r)
s&&aF==typeof n[aQ]&&n[aQ]!==(n[cv]||0)&&await n[bY]({valor:n[cv]||0})
const l=u(F,a[af]),c=l?{...l}:null,f=await d(game,F,c,n[bq])
if(c&&!c[ag]&&a.of&&"npc"===c[bh]?.[aP]&&N(c)===N(a))await g(game,c,n,ue,F)
else if(c&&!c[ag]&&!c[bh]&&!c.of&&N(c)===N(a)){const e=await h(game,c)
await M({leave:[c[af]]})
const t={name:c[af],of:n,side:c[aJ]||ak,...c.area&&!e&&{area:c.area},...e,...c.what&&{what:c.what},...c[bm]&&we(c[bm])[aa]&&{details:c[bm]},...c[aZ]&&{hidden:c[aZ]}}
await M({arrive:[t]}),ue[aE](c[af]+" now stands in the scene as one "+n[bq]+(c[aI]&&!e?a6+c[aI]+")":"")+bL)}const p=n.skill_files?.[bi](e=>"danger-sense"===e?.key)&&{ds:1}
ne[aE]({...p,lv:n.level||1,side:c?c[ag]?ar:c[aJ]||"":"",name:a[af],score:o.total,npcType:r,count:a[aD]||1,sup:1+I(P(n,aL),"support"),valor:s?a9===r?a9:br:"",...f&&{turned:1}})}if(ie[aa]>ce[aa])return E&&(v=q.requested),await V(game,an,{f:i.map(C),r:ne,stamp:X(await j(),i),watching:L,n:T,requested:v,o:b,a:_}),{spent:U,run_again:!0,tell_them:"Initiative so far: "+ne.map(e=>e[af]+bW+e.score)[aC](ba)+bL+Z()}
q&&await V(game,an,null)
const Fe=await B(game,bE)||{}
for(const e of ne)ay!==e[bQ]||Fe[e[af]]||(de+=e[aD]||1)
if(ne.sort((e,t)=>t.score-e.score),!ne[bi](e=>ak===e[aJ]))return{spent:U,stopped:!0,tell_them:"No standing foe. Play the scene."}
const qe=ne[ab](e=>e.turned).map(le)
for(const e of F[aX]){if(!je(e))continue
const{name:t,...a}=e,n=e[aV][ab](e=>b9!==e.kind)
await M({trackers:{[e[af]]:n[aa]?{...a,fields:n}:null}}),ue[aE](e[af]+" gave up its turn order to this fight"+(n[aa]?"; its other fields stay.":" and ended."))}const Pe=s(_),Ne=e=>"party"===Pe?ar===e[aJ]:cs===Pe&&ar!==e[aJ],Ie=e=>ne[ab](t=>Ne(t)&&!t.ds===e).map(le),Ce=Ie(!1),Re=Ie(!0)
Re[aa]&&ue[aE]("Surprised in round 1 (-2 Defense): "+Re[aC](ba)+bL),Ce[aa]&&ue[aE]("Danger Sense: "+Ce[aC](ba)+" saw it coming and "+(Ce[aa]>1?"are":"is")+" not Surprised."),await M({trackers:{[o]:{lasts:"game",fields:[{kind:b9,label:"Turn order",show:["hp",cF,aQ],types:[ch,a$],sources:t,entries:ne.map(e=>({name:e[af],score:e.score})),round:1},{kind:aD,label:bx,value:de,min:0,display:aF},{kind:cG,label:bb,each:a(br),entries:ne.map(e=>({ref:{name:e[af]},fields:a(e[bQ],e.sup,Ne(e)&&!e.ds)}))},{kind:aD,label:bR,value:0,min:0,display:aF,hidden:!0},{kind:"list",label:"Valor holders",hidden:!0,items:ne[ab](e=>e[aQ]&&!("?"===e[aQ]&&(ay===e[bQ]||e[aD]>1)))[aw](0,16).map(e=>({text:e[af],state:b3,...a9===e[aQ]&&{note:a9}}))},{kind:"list",label:ca,hidden:!0,items:[]},{kind:bo,label:aK,text:"fight-"+T,hidden:!0}]}}}),b?.[aa]&&ue[aE](...(await scripts.challengeShift({orders:{list:b,rows:ne.map(e=>({name:e[af],side:e[aJ]})),id:"fight-"+T}})).notes)
const Oe=(e,t)=>ne[ab](a=>a[aJ]===e&&aF==typeof a.lv&&(!t||t[ai](s(a[af])))).sort((e,t)=>t.lv-e.lv)[0],Ae=r(F),Ee=F[al][ab](e=>e[ag]).map(e=>s(e[af])),$e=Ae[aa]&&Oe(ar,[...Ae,...Ee])||Oe(ar),De=Oe(ak),Be=F[al][ab](e=>!e.out&&!e[ag]&&!i[bi](t=>Q(t,e)))[aw](0,6).map(e=>e[af]+(e[aJ]?" ("+e[aJ]+")":"")),Le=$e&&De&&De.lv-$e.lv>=5?De[af]+" is level "+De.lv+"; the party's best is level "+$e.lv+". Before the first turn, tell the player in one line of table talk that escape is their way out (Escape the fight on their turn card); no character says a level. "+De[af]+" does not kill at this meeting: how they spare follows their personality.":null
return{spent:U,tell_them:"Initiative: "+ne.map(e=>e[af]+(ay===e[bQ]&&e[aD]>1?" (group of "+e[aD]+")":"")+bW+e.score)[aC](ba)+bL+(qe[aa]?bW+qe[aC](" and ")+" now "+(qe[aa]>1?"fight as foes":"fights as a foe")+bL:"")+(Le?" Out of their league: "+Le:"")+Z(),watching:L,ambush:_?1:null,not_fighting:Be[aa]?Be:null}}}})(),re=[20,30,100,40],ie={turn:[5,4,18,1],boost:[2,3,7,3],row:[0,0,0,0],start:[3,6,14,7],join:[6,2,14,1],saw:[0,8,40,0],bonds:[0,9,12,0],award:[6,12,40,2],rest:[6,12,40,0],field:[6,12,20,12]},oe={turn:1400,act:2200,saw:1600,bonds:1400,close:2400},se=". Nothing was rolled.",le=e=>e[af],ce="Run Fight again.",ue=" not applied",de=ue+". Send it again with the next Fight call.",fe="Write what is still untold as story text first. Then run playerTurn once now, even if it failed earlier. Wait for the player.",pe="Only after that text run playerTurn: it opens the card.",he={Attack:0,Move:0,Support:0},me=(game,e)=>game.currentState.update(e),we=Object.keys,ge=JSON.stringify,ye=e=>({type:"Actions",props:{align:"stretch"},children:e}),ke=game=>game.playerCharacter(),be=(game,e)=>game.files("Character").get(e),_e=e=>(e?.[aU]?.[bf]||[])[ab](e=>e[aM]("act:")),ve=Object.fromEntries,xe=(e,t,a=e[aU]||{})=>e[bY]({scene_state:{...a,card_marks:t(a[bf]||[])}}),Se=e=>ve(e[al][ab](e=>e[aI]).map(e=>[e[af],e[aI]])),Te=(e,t)=>e?.[aV][bl](e=>e[bn]===t),je=e=>e?.[aV][bl](e=>b9===e.kind),Me=(e,t,a)=>Te(e,bb)?.[aG]?.[bl](e=>e.ref&&s(e.ref[af])===s(t))?.[aV]?.[bl](e=>e[bn]===a),Fe=e=>t=>t.map(t=>aD===t.kind&&t[bn] in e?{...t,value:-1===e[t[bn]]?f(0,(t[b5]||0)-1):e[t[bn]]}:t),qe=(e,t)=>a=>a.map(a=>{if(bo!==a.kind||bK!==a[bn])return a
const n=h(a[bo]).map(e=>e.raw)[ab](e=>!t?.[bi](t=>s(e)[bg](/^[▲▼]\s*/,"")[aM](t)))
return e&&!n[bi](t=>s(t)===s(e))&&n[aE](e),{...a,text:n[aa]?n[aC](" | "):cg}}),Pe=e=>e.out||(c(e)??1)<=0,Ne=(e,t)=>e[al][ab](e=>!e[ag]&&(ak===e[aJ]||av===e[aJ]&&J[bN](e.out))&&t(e)),Ie=async(game,e,t)=>t[ab](e=>!(e=>U[bN](e.out||"")&&!J[bN](e.out)&&!(parseInt(e[bm]?.hp??e[bm]?.HP)<=0))(e))[a0]((await H(game,e,l(e)))[ab](e=>ak===e[aJ]))
async function Ce(game,e,t){const a=w(e,t[aG]),n=Ne(e,a)
if(n[bw](Pe)){const t=await Ie(game,e,n)
if(t[aa])return{won:t}}const r=e[al][ab](e=>(e[ag]||ar===e[aJ])&&a(e)),i=r[ab](e=>!Pe(e))
if(i[aa]&&i[bw](e=>e[ag])){const e=await ke(game)
if(e&&N(e))return{lost:!0}}return i[aa]?n[bw](Pe)&&r[bi](e=>e[ag])?{fled:!0}:null:r[aa]?{lost:!0}:{empty:!0}}const Re="f5x",Oe=(e,t,a)=>({type:"Text",props:{text:e,color:t,className:a}}),Ae=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ee=(e,t)=>Ae({gap:cu},[Oe(e,"#fcd34d","font-serif font-bold"),t?Oe(t,"#d9c9a3","text-sm"):null]),$e=e=>/\bpirates$/i[bN]((e=>String(e||"").trim()[bg](/ +\d+$/,""))(e))
function De(e){const t=l(e),a=je(t)
return a&&z(t)+bA+a[a5]+bA+a[bk]}async function Be(game,e,t){const a=l(e),n=je(a)
if(!t[ci]||!t[aR]||null==t[cb]||!n)return
const[r,i]=(Te(a,ao)?.[bo]||"")[bp](b6),o=z(a),s=parseInt(t.key?.[aw](o[aa]+1))
if(r!=t[cb]&&(r||1!==s||null!=(t[bS]??t.cardReply)))return
if(!n[aG][bi](e=>e[af]===i)||ak!==te(e,i)?.[aJ]||Te(a,bR)?.[b5]!==s-1||t.key!==o+bA+s+bA+i||!t[aR][aM](o+":R"+s+bA+i+bA))return
const c=(await $(game,a1,cw))?.[0]
return c?.[bo]==="id:"+t[aR]&&b3===c.state?{current:i,round:s}:void 0}async function Le({game,result:e},t,a,r){const i=e.attack_card,o=i?.[aH],s=await ke(game)
o&&s&&!i.valor_spent&&!C(s,o.id)||O()
const l=t=>({...e,attack_card:{...i,pick:null,...t}})
if(null!=i.at||null!=t){const e=await n(game),c=e[al][bl](e=>e[ag]&&e[af]===o.who),f=await $(game,a1,bJ)
if(t&&t===o.id&&f?.[aR]===t&&i.at&&c?.[bh]?.[am]===s.$referenceId&&bF!==s[az]||O(),i.at===De(e)||bM===o[aJ]&&i.at===f.key&&await Be(game,e,f)||O(),!r&&null==a)return null==i[cJ]&&O(),l();(r?i[cJ]===a:null==i[cJ])&&(a?o.crew[ai](a):bM===o[aJ])||O()
const p=a?await be(game,a):s
if(p?.[aQ]>=3||R("Needs 3 Valor."),(bF===p[az]||a&&!((e,t)=>av===u(t)?[]:e[al][ab](e=>e!==t&&d(e)&&u(e)===u(t)))(e,c)[bi](e=>e[bh]?.[am]===p.$referenceId))&&O(),a){const t=o.target,a=te(e,t[af])
d(a)&&(ch===a[bh]?.[aP]?(await be(game,a[bh]))?.$id:null)===t[bh]||O()}if(!r)return l({pick:a})}return l({valor_spent:(await Y({spend:{offer:o,how:a?cx:bT,...a&&{ally:a}}}))[bo]})}export default defineScript({visibility:"player",description:"Use {} for saved choices and run_again. Follow next_call first. On player_turn alone follow tell_them. No helpers. Chat uses attack, boost, join or end_turn. Send settlement before end_turn.",beforeNarrationTrigger:"After Do First, use {} when a card asks for Fight, also run for attacks, ongoing fights or surrender.",input:{fighters:{type:"array",optional:true,description:"Scene sides default. Groups: of, count. Marines: of Marine Sentry.",items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}}},encounter:{type:"object",optional:true,description:"Faction or troops; give entry square or area.",properties:{faction:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1,maximum:24},level:{type:"integer",optional:true,minimum:1},entry:{type:"string",optional:true}}},orders:{type:"array",optional:true,description:"Ally orders: attack <foe>, protect <name>, hold.",items:{type:"object",properties:{name:{type:"string"},order:{type:"string"}}}},ambushed:{type:"string",optional:true,description:"Surprised side, party or foes."},close_start:{type:"boolean",optional:true,description:"Start within 8 m."},join:{type:"object",optional:true,description:"A new arrival, or a bystander who comes in: give their side.",properties:{name:{type:"string"},side:{type:"string",optional:true,enum:["ally","enemy"]},of:{type:"string",optional:true},count:{type:"integer",optional:true,minimum:1}}},attack:{type:"object",optional:true,description:"Chat only. Standing foe starts fight; foe attacking player alone rolls once.",properties:{attacker:{type:"string",optional:true,description:"Current actor or player outside combat."},technique:{type:"string"},defender:{type:"string",optional:true},deathblow:{type:"boolean",optional:true,description:"Explicit intent to kill only."},targets:{type:"array",optional:true,items:{type:"string"}},defense:{type:"string",optional:true,enum:["standard","dodge","resolute","muscle","aura","intuition"]},leaps:{type:"array",optional:true,items:{type:"string"},description:"Chain leaps after defender."},rush_to:{type:"string",optional:true,description:"Landing square; omit to land beyond defender."},rush_through:{type:"array",items:{type:"string"},optional:true,description:"Off-grid Rush foes."},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true}}},boost:{type:"object",optional:true,description:"Chat Boost, Healing, Barrier or active Skill.",properties:{user:{type:"string",optional:true},technique:{type:"string",optional:true},skill:{type:"string",optional:true},target:{type:"string",optional:true},targets:{type:"array",items:{type:"string"},optional:true},leaps:{type:"array",items:{type:"string"},optional:true},accept:{type:"boolean",optional:true}}},end_turn:{type:"boolean",optional:true,description:"Player ends turn in chat."},offer:{type:"string",optional:true,enum:["good","bad"],description:"Negotiate words."},settlement:{type:"array",optional:true,items:{type:"string"},description:"All standing foes offering terms; [] to refuse."},break_off:{type:"string",optional:true,description:"Why the fight stopped with no winner."},field:{type:"object",optional:true,description:"Terrain or storm; outside combat, effect only.",properties:{mover:{type:"string",optional:true},of:{type:"string",optional:true},effect:{type:"string",optional:true,enum:["wet","flammable","icy","electrified","aflame","ablaze"]},spaces:{type:"integer",optional:true,minimum:1},made_by:{type:"string",optional:true},already_hurt:{type:"boolean",optional:true},weather:{type:"string",optional:true,enum:["lightning","hail","hurricane","tornado","clear"]},intensity:{type:"integer",optional:true,minimum:0},abundance:{type:"integer",optional:true,minimum:1,maximum:10},people:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},of:{type:"string",optional:true}}}}}}},run:async(t,a)=>async function(t,a){const r=a.game,i=r.currentState,h=[0,0,0],k=new Map,game={currentState:{get:()=>i.get(),turnOrder:()=>i.turnOrder(),update:(...e)=>(h[0]++,i[bY](...e))},files:e=>{const t=r.files(e)
return{get:async(a,n)=>{const r=!n&&a&&e+b6+(a[am]||a.slug||a[af]||a),i=r&&k.get(r)
if(i)return i
h[1]++
const o=await t.get(a,n)
return r&&o&&k.set(r,o),o},getMany:(e,...a)=>(h[1]+=(e||[])[aa]||1,t.getMany(e,...a)),create:(...e)=>t.create(...e)}},roll:(...e)=>(h[2]++,r.roll(...e)),playerCharacter:async()=>{const e=k.get("pc")||(h[1]++,await r.playerCharacter())
return e&&k.set("pc",e),e},currentLocation:()=>(h[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},b=await(async(t,{game,spent:a})=>{const r=Date[bJ](),i=game.currentTurn,h=[0,0,0,0],k=[],b=[],_=(...e)=>k[aE](...e),j=e=>me(game,e),M=()=>game.currentState.turnOrder(),P=()=>n(game),I=()=>ke(game),O=async(e,t)=>{const a=l(await P())
if(!a)return
const{name:n,...r}=a
await j({trackers:{[o]:{...r,fields:a[aV].map(a=>bb!==a[bn]?a:{...a,entries:a[aG].map(a=>a.ref&&s(a.ref[af])===s(e)?{...a,fields:t(a[aV])}:a)})}}})},A=(e,t,a,n)=>O(e,e=>qe(a,n)(Fe({[t]:-1})(e))),B=e=>A(e,bZ,"▲ Defending"),J=(e,t)=>D(game,a1,e,t)
let U=!1,G=0
const H=e=>16-(Te(l(e),ca)?.items?.[aa]??16),K=e=>G>0&&{turn:[5,2,16,1],boost:[2,2,6,3]}[e]||ie[e]||e,ye=(e,t,a)=>[e+3,e+(G>e?3:4),e+13,e+2].map((n,r)=>n+(t||0)*[5,5,14,3][r]+(a?e*[0,1,2,1][r]:0)),Oe=(e,t)=>ye(1+(e[a_]||[])[aa]+(e[cc]||[])[aa]+(e.with||[])[aa],t,e.deathblow),Ae=e=>{bI!==e&&(U=!0),K(e)[cy]((e,t)=>{h[t]+=e})},Le=[],We=(e,t)=>{const a=K(e),n=t?.[b7]
h[1]+=n?.[3]||0,t?.fired&&Le[aE](...t.fired),aL!==e&&ap!==e||G--,n&&[0,2,3][cy]((e,t)=>{h[e]+=n[t]-a[e]})},Ve=(e,t)=>(!U||K(e)[bw]((e,t)=>h[t]+(1===t?0:a[t?t-1:0])+e<=re[t]))&&Date[bJ]()-r<t
function Je(e,t=oe.act){return!!Ve(e,t)||(et=ce,!1)}const Ue=(e,t)=>async(a,n=t)=>{Ae(n)
const r=await e(a)
return We(n,r),ap===n&&r.action_spent&&it(r[ah][aw](0,160)),r},Ge=Ue(Z,ap),ze=Ue(e=>scripts.fightMoves({...e,by:Re}),bI),{rounds:He=[],...Ke}=await $(game,a1,bJ)||{}
let Qe=Ke,Xe=!!He[aa],Ye=null,Ze=null,et=null,tt=[],at=null
h[2]+=2
const nt=e=>{Qe=e,Xe=!0},rt=e=>nt({...Qe,...e}),it=e=>(e&&rt({beats:(Qe.beats||[])[a0](e)[aw](-18)}),e),ot=e=>rt({blow:{...Qe[a2],...e}}),st=(e,t)=>nt({signal:Qe[bc],close:e,haul:t}),lt=async e=>{const t=await M(),a=await P(),n=Te(l(a),aK)?.[bo],r=Qe[cs]||{}
return st(n&&t?.[a5]>1&&!(await Ce(game,a,t))?.lost?{broken:2,label:e,id:n,enemies:Object.values(r)}:{broken:1,label:e}),Kt()},ct=async e=>{const t=await P(),a=w(t,(await M())[aG]),n=Ne(t,e=>!e.out||a(e)),r=n[ab](e=>!Pe(e)).map(le)
st({...m(await Ie(game,t,n)),id:e,label:"Settled "+r[aC](ba)[aw](0,72),step:0,settled:r})},ut=(e,t)=>{const a=Ne(e,w(e,t[aG]))[ab](e=>!Qe[cs]?.[e[af]])
a[0]&&rt({foes:{...Qe[cs],...Object.fromEntries(a.map(e=>[e[af],m([e]).enemies[0]]))}})}
if(Qe.next){const{next:e,...a}=Qe
t[aq]?.[aa]||(t={...e,...t}),nt(a)}if(Qe[a2]&&Qe[a2].at!==i&&(Qe[a2][b3]||Qe[a2].pl&&!Qe[a2].fix||!Qe.on)){const{blow:e,...a}=Qe,n=e.struck&&!Qe.on&&!we(t)[aa]&&await W(game,e.to?an:cd),r=e.to||n?.to
!n||!r||n.n!==e.at||i-n.n>2||r!==(await P()).place?.[bh]?.[am]?nt(a):ot({to:r,at:i})}const dt=e=>Qe[a2]&&!Qe[a2][b3]&&s(Qe[a2].a[ad])===s(e),ft=Qe[a2]?.no&&t[ac],pt="The declared attack is ",ht=pt+"not made: ",mt=e=>{dt(e)&&(ot({done:1}),_(ht+e+" cannot act."))},wt=()=>Qe[a2][b3]?pt+"settled already.":pt+"kept: Fight makes it on "+Qe[a2].a[ad]+"'s next turn"+(Qe[a2].pl?" in this reply.":bL),gt=(e,t)=>rt({ko:{...Qe.ko,[s(e)]:t}}),yt=e=>{if(e?.code)throw e
return e[bP]},kt=e=>bs==typeof e?e:e?.did?.[ab](Boolean)[aC](bW),bt=e=>(Qe[cb]===i&&_("Damage pending. Wait for the player on the Fight card."),{turns:b.map(({did:e,...t})=>t),...Ze&&{attack_card:Ze},...tt[aa]&&{hits:tt[aw](-6)},...e,run_again:et,tell_them:k.map(kt)[ab](Boolean)[aC](bW)||null}),_t=(e,...a)=>((a=a[ab](e=>t[e]?.[aa]??t[e]))[aa]&&_(a[aC](ba)+(a[1]?" were":" was")+e),a),vt=e=>e+"'s action is not made yet. Run Fight with "+(t[au]?"end_turn true":"{}")+" now, before you write."
let xt,St,Tt=Qe.cardReply===i,jt=null
const Mt=async e=>{if(Ze||et||await Ft(),et===ce&&Qe[b4])_(et="The fight is over but not closed. Run Fight again before you write: XP, loot and rest come when it closes.")
else if(et===ce&&!k[bi](kt)){const e=await M()
e?.[bk]&&_(vt(e[bk]))}at?.[a8]&&(e={...e,next_call:at[a8]},et=at.again)
const t=Le[aa]&&(await P())[al][bl](e=>e[ag])?.[af],a=[...new Map(Le.map(e=>e[bp](b6))[ab](e=>e[0]===t&&!Qe.tg?.[ai](e[1])).map(e=>[e[1],e])).values()][aw](0,2)
a[aa]&&we(Qe)[aa]&&rt({tg:[...Qe.tg||[],...a.map(e=>e[1])]})
const n=e.player_turn&&!e[a8]&&!et,r=n&&!xt,o=a.map(e=>(r?"After that text run":"Then run")+" Trigger with character: "+e[0]+", trait: "+e[1]+", cause: "+e[2]+". ")[aC]("")
if(o&&!r&&_(o.trim()),He[aa]&&(et?rt({rounds:He}):(e.rounds=He,n||jt||_("Narrate each completed round through its last action."))),r||jt){const e=He.at(-1)
r&&rt({handoff:i,hk:St,...null!=Qe[bS]&&{tell:i,tellAt:Date[bJ]()}}),_("Nobody has read this yet. Write it now as story text, in "+(e?.facts[0]?"3 to 6 sentences: what each blow did, and one spoken line from someone here other than the player's character. End on the last action named here.":"1 to 3 sentences.")+" No numbers in the story. "+(jt?jt[1]?jt[0]+". "+pe+" Unbreakable on it can bring them back up.":"Your reply ends with that text. "+jt[0]+" and gets no card. Run Fight again in the next reply.":o+pe))}if(Ze){Ze={...Ze,at:De(await P())}
const e=Ze[aH]
rt({reaction:e.id,wait:bM===e[aJ]?i:null})}else if(Qe[aR]){const{reaction:e,wait:t,...a}=Qe
nt(a)}return Xe&&await J(bJ,Tt?{...Qe,cardReply:i}:we(Qe)[aa]?Qe:null),bt(e)}
async function Ft(e,t){e||=await P()
const a=l(e),n=Te(a,bx),r=e[al][ab](e=>e.out&&!e[bh]&&a$===e.of?.[aP])
if(!a||!(t&&n?.[b5]||r[aa]||je(a)?.[aG][bi](t=>!e[al][bi](e=>e[af]===t[af]||e[af][aM](t[af]+bW)))))return null
if(!Je([1,1,2+new Set(r.map(e=>e.of[am]||e.of[af])).size,0]))return null
const i=await scripts.loot({source:"combat_cleanup",key:Re})
return i.changed?Ae([i.updates||0,+!!i.archived,i.lookups||0,0]):h[2]+=i.lookups||0,i.changed?await P():null}const qt=await P(),Pt=l(qt)
if(Qe[cb]===i&&((e,t,a)=>e?.[cb]===t&&e[aR]&&!C(a,e[aR]))(Qe,i,await I()))return bt()
if(Qe[bS]===i&&!Qe[aj]&&!ft){if(Qe.tell){const{tell:e,tellAt:t,...a}=Qe
await J(bJ,a)}return _(Qe[a2]?.[b3]?wt():"Control already passed back."),Qe.tr===Qe.hk&&(t[aj]=null),_t(de,aj,a3,aC,aO),_(fe),bt({player_turn:qt[al][bl](e=>e[ag])?.[af]})}{const e=await Be(game,qt,Qe)
if(e){await j({turnOrder:e})
const a=e[bk],n=s(t[ac]?.[ad])===s(a),r=await I()
n&&(_(a+"'s attack is already rolled: the "+(C(r,Qe[aR])?"miss":"hit")+" stands."),t[ac]=null),_t(" not used: "+a+"'s turn was still open."+(t[ap]&&s(t[ap].user||r?.[bq])===s(r?.[bq])?" Send boost again on the player's turn.":""),au,ap),t[au]=t[ap]=null}}if(Pt&&!je(Pt)?.[aG]?.[aa]&&(await j({trackers:{[o]:null}}),await J("moves",null)),Qe[b4]){const e=await Kt(),a=t[aq]?.[aa]
a&&(at=null,rt({next:t}))
const n=await Mt(e)
return!n[aW]&&a&&(n[aW]=ce,n[ah]=(n[ah]||"")+" The last fight is closed. The new one has not started: "+ce),n}let Nt
if(Pt&&we(t)[aa]){const e=_e(await I())[aa]
if(Tt||e){t={...t}
for(const e of _t(" not used: the player's card action stands.",ac,ap,au))delete t[e]}Nt=e&&!Qe[aj]&&(t[aj]?.[aa]||t[a3])&&t}if(!Nt){const e=await It()
if(e)return e}async function It(){if(null!=t[a3]){const e=t[a3].trim(),a=await M()
if(a&&ut(await P(),a),e||R("Give a break_off reason."),!Qe.on&&!l(await P())){if(await V(game,an,null),Qe[bu]){const{start:e,...t}=Qe
await J(bJ,we(t)[aa]?t:null)}return{closed:!0}}return Mt(await lt(e[aw](0,100)))}if(t[aj]||Qe[aj]){const e=await P(),a=await M()
a?.tracker!==o&&R("No fight is running. Continue the scene.")
const{name:n,...r}=l(e),c=Te(r,ao),u=Te(r,aK)?.[bo],d=e=>{const[t="",a="",n="",,i]=(c?.[bo]||"")[bp](b6),s={kind:bo,label:ao,text:[t,a,n][a0](i?[e||"",i]:e?[e]:[])[aC](b6),hidden:!0},l=c?r[aV].map(e=>e===c?s:e):r[aV][a0](s)
return j({trackers:{[o]:{...r,fields:l}}})},f=Ne(e,w(e,a[aG]))[ab](e=>!Pe(e)).map(le),p=t[aj]??Qe[aj].names
if(p[aa]){const e=new Set(p.map(s))
e.size===f[aa]&&f[bw](t=>e.has(s(t)))||R("A settlement needs every standing foe.")
const t=Qe[aj]?Qe[cf]:(Qe[cf]||0)+1,a=Qe[aj]?.id??[i,t,u][aC](bA),n=await I()
return n?.[aU]?.[bf]?.[ai](cz+a)?(await ct(u),_("Settled."),Mt(await Kt())):(Qe[aj]||await d(a),rt({settlementSerial:t,settlement:{id:a,names:f}}),_("Combat is paused. Show the End Fight button. Refused: run Fight with settlement []."),Mt({settlement:Qe[aj]}))}{Qe[aj]||R("There is no settlement to decline.")
const{settlement:e,...a}=Qe
await d(null),nt(a),_("The settlement is declined."),t[aj]=null}}}if(t[aO]){const e={...t[aO],spaces:t[aO].spaces||1}
if("clear"===e[bU])rt({weather:null,storm:null}),_("The storm is over.")
else{let t=await Ge({field:e},aO)
for(;t[aW]&&Ve(aO,oe.act);)t=await Ge({field:{spaces:1}},aO)
_(t[ah]),t[aW]&&(et=ce),e[bU]&&l(await P())&&rt({weather:{weather:e[bU],intensity:e.intensity||0,abundance:e.abundance}})}if(!l(await P()))return Mt({})}let Ct,Rt=await P()
if(!l(Rt)){const e=Qe.over?.t===i&&Qe.over,n="The fight is over and closed. Tell how it ended."
if(e&&(t[aq]||t[aN]))rt({over:null})
else if(e&&!we(t)[aa]&&(!Qe[a2]||Qe[a2][b3])&&Rt[al][bw](t=>ak!==t[aJ]||t.out||e.f[ai](t[af])))return e.s&&R(n),rt({over:{...e,s:1}}),_(n),Mt({next_call:a7})
if(Tt&&(t[ac]||t[ap]||t[au]))return _("The fight is over: the card's action ended it."),Mt({});(t[ac]?.[cA]||t[ac]?.[bd])&&R("Nothing was rolled. Run Fight with the same attack and no rush_to or rush_through.")
let o=[]
if(t[ac]){const e=t[ac],a=await I(),n=await Y({blow:{attacker:e[ad],defender:e[aA],targets:e[a_],leaps:e[cc],start:!(!t[aq]&&!t[aN])}})
if(n[b8])return _(n[b8]),Mt({})
_(n.go),n.go&&rt({blow:{a:{...Vt(e),...n.kept,...e[cc]&&{leaps:e[cc]}},hp:a?.hp,at:i,...a&&s(a[bq])===s(e[ad])&&{pl:1}}}),t[ac]=n.go?null:{...e,...n.names},o=n.notes}if(t[ac]||t[ap]){const e=t[ac]?await scripts.fightAttack({by:Re,defense:bG,...t[ac]}):await Z(t[ap])
return We([0,0,0,0],e),_(e[ah],...o),t[ac]&&e[ac]&&!(await P())[al][bi](e=>e[ag]&&s(e[af])===s(t[ac][ad]))&&rt({blow:{a:{attacker:t[ac][ad]},at:i,done:1,struck:1}}),t[ac]&&e.outcome&&_(e.outcome),Mt({attack_card:e[aH]&&!t[ac]?e:null})}(t[aC]||t[au])&&R(e?n:"No fight is running. Run Fight with no input to start one.")
const l=await E(game,!1),u=Rt.place?.[bh]
let d=l?.jobs?.[an]
if(d&&!function(e,t,a,n){if(!(a>=t.n&&a-t.n<=2))return!1
const r=t.f.map(t=>e[al][bl](e=>Q(t,e))),i=X(e,t.f)
return r[bw]((e,a)=>e?!(e.out||!((c(e)??1)>0)||e[aZ]&&b_!==e[aZ].how||t.stamp&&t.stamp[a]!==i[a]):n)&&(n||r[bi](e=>e[ag])&&r[bi](e=>!e[ag]&&ak===e[aJ])&&(t.stamp||t.r[bw](e=>r[bi](t=>t[af]===e[af]&&(t[ag]?ar:t[aJ])===e[aJ]))))}(Rt,d,i,d.n===i)&&(await V(game,an,null),d=null,!t[aq]&&!t[aN]))return _("The scene changed."),Mt({})
const f=!d&&!Qe[bu]&&l?.[bB]?.Rematch?.[u?.[am]],p=async()=>{const e=await scripts.restAndRecover({by:"rematch"})
We(bI,e),e[b7][0]&&(Rt=await P())}
f&&await p()
const m=t[aq]?.[bi](e=>$e(e[af]))&&ge(t[aq].map(e=>[s(e[af]),s(e.of),e[aD]]).sort())
let w={fighters:t[aq],encounter:t[aN],orders:t.orders,ambushed:t.ambushed,close_start:t.close_start}
const g="ship"===u?.[aP]&&!w[aN]&&!w[aq]?.[aa]
if(!d&&(Qe[bu]||[...w[aq]||[],...Rt[al]][bi](e=>$e(e[af])||g&&ak===e[aJ]&&e[bh]))){const e=await(async game=>{const e=await W(game,cd)
return e&&(game.currentTurn||0)-(e.n||0)<=2?e:null})(game),t=await ze({roster:ge({old:Qe[bu]||[e?.from,e?.to][ai](u?.[am])&&e?.i||void 0,given:w})})
h[1]++,g&&t[b7][0]&&f&&f[bi](e=>!e.token&&!Rt[al][bi](t=>t[bh]?.[am]===e.id))&&await p(),t[bu]&&(w=t[bu],Qe[bu]&&rt({start:null}))}if(!d&&!Qe[bu]){const e=Qe[a2]?.a||{},t=await Y({spot:{...w,named:[e[ad],e[aA],...e[a_]||[],...e[cc]||[]][ab](kt)}})
if(t[a8])return et=t.again,Mt({next_call:t[a8]})
if(t[b3])return await Ht(),_(t[b3]),Mt({next_call:a7})
t.left&&_("Too far off to take part: "+t.left+bL),t.input&&(rt({signal:t[bc]}),w=t.input,Rt=await P(),t[cj]&&Qe[a2]?.struck&&ot({to:t[cj]}))}let y=(w[aN]&&d?{}:Qe[bu])||(w[aq]||w[aN]||!d?w:{})
if(m&&(y={...y,requested:m}),!d&&y[aq]?.[bi](e=>ck===s(e.of))){const e=[]
for(const t of y[aq])ck===s(t.of)&&await game.files("Ship").get(t[af])||e[aE](t)
y={...y,fighters:e}}const k=async e=>{const t=await ne.run(e,{game,T0:r,used:()=>h[0]+a[0]})
return Ae(bu),t[b7]?.[cy]((e,t)=>{a[t]+=e}),t},b=await k(y)
return _(b[ah]),b[aW]?(rt({start:await W(game,an)?null:y}),et=ce,Mt({})):b.stopped?(nt({}),Mt({})):(await L(game,bC,null),await L(game,"Fight loot paid",null),nt({on:1,signal:Qe[bc],...b[b$]?.[aa]&&{watching:b[b$]},ambush:b.ambush,...Qe[a2]&&{blow:Qe[a2]}}),b.not_fighting&&_("Not fighting: "+b.not_fighting[aC](ba)+bL),Mt(Je(bI,oe[aL])?await Dt():{}))}if(t[aN]||t[aq]){const e=t[ac]
t={},_("A fight is already running. A newcomer here with a side joins by itself."+(e?Qe[a2]?bW+wt():" The attack was not made: on "+(e[ad]||"the attacker")+"'s turn run Fight with the attack alone.":"")),Ct=e&&!Qe[a2]&&(e[ad]||!0)}const Ot=await Dt(Ct)
if(Nt)if(t=Nt,Ot.player_turn)try{const e=await It()
if(e)return e}catch(e){_(yt(e))}else _t(Qe.on?de:ue+": the fight is over.",aj,a3)
return Mt(Ot)
function At(e){return i+b6+s(e[af])+b6+(e[aD]||"")}async function Et(e){if(e[aJ]){const t=await P(),a=ee(t,e[af]),n=(a?[a]:t[al][ab](t=>s(t[af])[bg](/ \d+$/,"")===s(e[af])))[ab](e=>!e[ag]&&!e.out&&![ar,ak][ai](e[aJ]))[aw](0,e[aD]||1)
n[aa]&&await me(game,{people:Object.fromEntries(n.map(t=>[t[af],{side:e[aJ]}]))})}if(Qe[b$]?.[ai](s(e[af]))&&!ne.canJoin(await P(),e[af]))return e[af]+' stays out. Run Fight again with join {name: "'+e[af]+'", side: "ally" or "enemy"} if they come in.'
let t=[ie[aC][0],ie[aC][2],ie[aC][3]]
U=!0,h[1]+=ie[aC][1],Qe[aC]&&rt({join:Qe[aC][ab](t=>s(t)!==s(e[af]))})
try{const a=await Y({join:e})
return t=a[b7],a.added&&rt({more:At(e),...a[cb]&&{join:[...Qe[aC]||[],...a[cb]]}}),a[ah]}finally{t[cy]((e,t)=>{a[t]+=e})}}async function $t(e){for(;Qe[aC]?.[aa];){if(!Je(aC))return!0
const[t,...a]=Qe[aC],n=te(await P(),t)
if(rt({join:a}),n&&!n.out)try{e[aE](await Et({name:t,...n.of&&!n[bh]&&{of:n.of[af]}}))}catch(a){if("WAITING_FOR_PLAYER"===a?.code)throw a
e[aE](t+" stays out: "+a[bP]),a.code||rt({no:[...Qe.no||[],t]})}}return!1}async function Dt(e){let a=!0,n=!1
G=H(Rt)
const r=await ze({timed:"play"})
if(r.beats&&rt({beats:r.beats}),h[1]+=r.saves+r.held,_(...r.said),t[aC]&&_(Qe.more===At(t[aC])?"They already joined.":await Et(t[aC])),t[ap]&&_((await Ge(t[ap]))[ah]),ft||!t[ac]||!Qe[a2]||t[ac][ad]&&s(t[ac][ad])!==s(Qe[a2].a[ad])||(_(wt()),t[ac]=null),t[ac]?.[ad]){const e=t[ac],a=(await M())?.[bk]||"",n=e=>s(e)[bg](/ \d+$/,""),r=ee(await P(),a)
if(a&&n(a)!==n(e[ad]))if(t[ac]=null,r?.[ag])_("It is "+a+"'s turn. "+e[ad]+"'s attack was not made: Fight plays "+e[ad]+" on their own turn.")
else if(Qe[a2]&&!Qe[a2][b3])_(e[ad]+"'s attack was not made. "+wt())
else{const t=await I()
rt({blow:{a:e,hp:t?.hp,at:i,...t&&s(t[bq])===s(e[ad])&&{pl:1}}}),_(wt())}}const u=t[ac]&&!t[au]&&(await M())?.[bk],d=u&&ee(await P(),u)
if(d?.[ag]&&(!t[ac][ad]||s(t[ac][ad])===s(u))){const e=await Y({heard:u}),a=(e,t)=>s(e)[bp](" (")[0]===s(t)[bp](" (")[0]
e.a&&e.end&&a(e.a[ax],t[ac][ax])&&a(e.a[aA],t[ac][aA])&&(t[au]=!0)}const p=t[ac]&&await Ut({defense:bG,...t[ac],action_id:"typed:"+i+bA+s(t[ac][ax]),find_rush:!0},!0),w=aB===p
if(ft&&(w||p?.[ac])&&ot({no:0}),p&&Ye&&!w)return{}
if((w||p?.[aY]||p?.[aS]||p?.already_out)&&(t[au]=null),(p||t[au])&&rt({owe:{at:i,end:t[au]}}),w)return{}
for(let r=0;r<60&&!Ye;r++){Rt=await P(),G=H(Rt)
const r=await M()
if(r?.tracker!==o)break
const u=await Ft(Rt,a)
if(a=!1,et)break
if(u)continue
if(Qe[b0]&&(await Gt(),et))break
if(Qe[aC]?.[aa]){if(await $t(k))break
continue}for(const e of we(Qe.ko||{})){const t=ee(Rt,e)
if(t&&!t.out&&bs==typeof Qe.ko[e]&&(c(t)??1)>0){const{[e]:t,...a}=Qe.ko
rt({ko:a})}}ut(Rt,r)
const d=await Ce(game,Rt,r),p=d&&(Te(l(Rt),aK)?.[bo]||""+i)
if(d?.won){const e={},t=Array.isArray,a=Object.values(Qe.ko||{})[bi](t)&&await I(),n=e=>e.of?.[af]||e[bh]?.[af]||e[af]
for(const r of d.won){let i=Qe.ko?.[s(r[af])]
t(i)&&(i=C(a,i[1])&&i[0])
const o=i&&ee(Rt,i),l=o?o[bh]?.[af]||o[af]:i
l&&!(e[l]||=[])[ai](n(r))&&e[l][aE](n(r))}return await D(game,bB,cl,ve(Object[aG](await $(game,bB,cl)||{})[aw](-7)[a0]([[p+"-close",e]]))),h[1]++,st({...m(d.won),id:p,step:0},{key:"Loot from "+p,foes:d.won.map(le)[aw](0,12)}),Kt()}if(d?.lost){const e=await I()
return e?.[aQ]>=3&&bF!==e[az]&&!Qe.asked?(rt({asked:1}),_("No ally is standing. "+e[bq]+" has "+e[aQ]+" Valor: ask the player once whether they spend Unbreakable (Player Turn with spend Unbreakable), then run Fight."),{lost:!0}):(st({id:p,step:0,lost:1}),_("No ally is standing. The crew is beaten."),{lost:!0,...await Kt()})}if(d?.fled)return lt("no foe is left fighting")
if(d?.empty){const e=n?[]:Rt[al][ab](e=>!e.out&&(e[ag]||ar===e[aJ]&&!e[aZ])&&!Qe.no?.[ai](e[af])).map(e=>e[af])
if(n=!0,e[aa]){rt({join:e})
continue}return st({broken:1,label:"nobody of the crew in it"}),_("Nobody of the crew is in this fight."),await Kt()}if(Qe.storm){if(!Je(aO))break
const e=await Ge({field:1===Qe.storm?{...Qe[bU],spaces:1}:{spaces:1}},aO)
rt({storm:e[aW]?2:null}),_(e[ah])
continue}const w=r[bk],g=w&&ee(Rt,w),y=z(l(Rt)),v=y+bA+r[a5]+bA+w
if(Qe[ci]?.[aa]&&Qe.key===v){if(await Bt(Qe[ci],v))break
continue}if(Qe[bc]&&("1"===Qe[bc]?g?.[ag]&&!g.out:r[a5]>1&&null!=Qe[bS])){const e=[1,2,48,0]
if(!Je(e,oe[aL]))break
const t=await ze({signal:Qe[bc]},e)
if(rt({signal:t[bc],join:t[aC]}),_(t.said),t.alert&&tt[aE](t.alert),t[aC])continue}let x=null,S=!1
if(g?.[ag]){const a=await I(),n=a?.[aU],o=n?.overdrives_used?.[ai]("da:"+y+bA+(r[a5]-1)+bA+w),c=g.out||a&&N(a)&&!a[bv]?.[ai]("Rising")
if(c&&Qe.dn===i){mt(w),jt=[w+" is "+(g.out||b8),a?.[aQ]>=3]
break}if(c||o||Qe.bz===v)x=v
else{const n=new Set
let r=!1,o=!1,c=!1
const u=[...new Set(_e(a))].map(e=>[e,JSON.parse(e[aw](4))])
for(const[e,t]of u){const i=t.batch
if(t[aL]!==v)_("That action expired. Use the current card.")
else if(bs==typeof i&&g[aI]!==i?_("Movement failed. Choose again."):(t.d||t[cm])&&t.aim!==ae(await P(),t)&&_("The target changed. The player picks again on the card."))c=!0
else{const e=[t.d||t.to,...t.x||[],...t.l||[],...t[cm]||[]],n=e[aa]
let s="end"===t.k?aL:ac===t.k?ye(n,n,t.dw):ap===t.k||b1===t.k||aQ===t.k?ap:bI
if(ac===t.k&&!Ve(s,oe.act)){const a=await scripts.fightTurn({by:Re,strikes:[g[af],...e[ab](Boolean)]})
h[2]+=a[b7][1],s=ye(n,a.strikes,t.dw)}if(!Je(s,"end"===t.k?oe[aL]:oe.act)){_(vt(w))
break}if("end"===t.k)x=v,S=!0,r=!0
else{let e=aS
try{e=await zt(t,g,a,y)}catch(e){_(yt(e))}aB===e&&(Ye||=e),o=cb===e,aS===e||o||(r=!0),c=aS===e||i&&e}}if(c){for(const[t,a]of u)!a.batch&&t!==e||a[aL]!==v||o&&t===e||n.add(t)
break}if(o)break
if(n.add(e),Ye||x||await Ft(),x||Ye||et||r&&ac===t.k)break}if(n.size&&(await xe(await I(),e=>e[ab](e=>!n.has(e))),(r||c)&&(Tt=Xe=!0)),Ye||et||o)return{}
if(r&&!x)continue
if(t[au]&&Te(l(Rt),ao)?.[bo]?.[bp](b6)[0]!=i&&(x=v),!x&&!c&&await Wt(w,y)){if(Ye||et)return{}
continue}if(!x){if(xt=!(b[0]||tt[0]||Tt||k[0]||Nt||e||Qe[bS]===i||Qe.hk!==v),St=v,xt){let e=Qe.owe
if(e?.at!==i){const e=await Y({heard:w})
_(e[bo]),rt({owe:{at:i,a:e.a,end:e.end}})}else{if(!t[au]&&(e.a||e.end))return t={attack:e.a,end_turn:e.end},Dt()
R(Qe[aR]?"Wait for the Fight card.":fe)}}else _("It is "+w+"'s turn.")
return{player_turn:w,...e&&(!0===e||s(e)===s(w))&&{next_call:"Run Fight with attack alone."}}}}}if(x&&mt(w),!S&&!Je(aL,oe[aL]))break
const T=await scripts.fightTurn({by:Re,...x&&{player_done:!0,end_turn_id:x},...Qe.xm&&{extra_move:!0},...Qe.ambush&&1===r[a5]&&{ambush:!0}})
Ae(aL),We(aL,T),rt({xm:null,far:null,dn:i,...T[a5]>1&&{ambush:null}})
const j={turn:T[aL],round:T[a5],...T.preview,did:[T[ah],T.limits,(T.shoved||[])[aC](bW)]}
if(b[aE](j),_(j),T.round_end&&(He[aE]({round:T.round_end.round_ended,last:w,facts:Qe.beats||[]}),rt({beats:null}),Qe[bU]&&rt({storm:1})),it(T.beat),T.revert){const e=await scripts.transform({character:T.revert,revert:!0})
j.did[aE](e[ah])}T.missing&&rt({join:T.missing[ab](e=>!Qe.no?.[ai](e))}),T.extra_move&&rt({xm:1})
const F=ee(Rt,T[aL])
if(T[cB]&&!F?.[ag]&&dt(T[aL])){const e=Qe[a2],t=await Y({declared:Jt(e.a)}),a=T[cB].findIndex(e=>ac===e.k&&!/:weaken$/[bN](e.action_id||"")||b2===e.k)
ot({done:1}),j.did[aE](t[bo]),t.go&&(T[cB]=[...T[cB][aw](0,f(0,a)),{k:ac,...Vt(e.a),...t.a,action_id:"blow:"+y,alt:a<0?[]:[T[cB][a]]},...T[cB][aw](a+1)])}const q=e=>ac===e.k&&s(e[ad]||T[aL])===s(Qe[a2]?.a?.[ad])
Qe[a2]?.struck&&T[cB]?.[bi](q)&&(T[cB]=T[cB][ab](e=>!q(e)),ot({struck:0}),j.did[aE](Qe[a2].a[ad]+" struck already as the fight began: no second attack this turn."))
const O=y+bA+T[a5]+bA+T[aL]
if(T.berserk)rt({bz:O}),j.did.unshift(T.berserk.risen,T[aL]+" is berserk: no choices this turn.")
else if(F?.[ag])continue
const A=await $t(j.did)
if(!A&&Qe[b0]&&await Gt(),A||et){rt({pending:T[cB],key:O})
break}if(T[cB]?.[aa]&&await Bt(T[cB],O,j))break}return{}}async function Bt(t,a,n){const r=(e,n)=>(rt({pending:t[aw](e),key:a}),n||(et=ce),!0)
n||(n={turn:a[bp](bA).pop(),did:[]},b[aE](n),_(n))
for(let a=0;a<t[aa];a++){const i=t[a]
if(!Ve(ac===i.k?Oe(i,i.sb):ap===i.k||b1===i.k?ap:bI,oe[aL]))return r(a)
if(ac===i.k){const e=()=>{i.alt&&(t=[...t[aw](0,a+1),...i.alt,...t[aw](a+1)])},o=await P(),s=e=>{const t=ee(o,e)
return!t||Pe(t)}
if(await Ce(game,o,await M()))break
if([i[aA],...i[a_]||[]][bw](s)){n.did[aE](i[ad]+" has no one standing to attack."),e()
continue}let l=null,{alt:c,...u}=i
try{l=await Ut(u,!1,!!c)}catch(e){n.did[aE]((i[ad]||"It")+" does not attack: "+yt(e))}if(c&&(!l||l[aY]||l[aS]&&!l[a4])){l&&n.did[aE](ht+(l.notes?.[0]||bV)),e()
continue}if(l?.[cb])return r(a)
if(l?.[aY]&&n.did[ai](l[ah])||n.did[aE](l?.[ah]),aB===l||l?.[aH])return r(a+1,!0)}else if(ap===i.k)try{n.did[aE]((await Ge({user:i.user,technique:i[ax],skill:i.skill,target:i.target}))[ah])}catch(e){n.did[aE](i.user+" skips "+(i[ax]||i.skill)+": "+yt(e))}else if(b2===i.k){if(await B(i.who),n.did[aE](it(i.who+cn)),i.f){const e=await ze({flee:ge({...i,again:Qe.ran?.[ai](i.who)})})
e.ran&&rt({ran:(Qe.ran||[])[a0](i.who)}),n.did[aE](it(e.said))}}else if(cr===i.k)await O(i.who,Fe(he))
else if(b1===i.k)try{await Lt(i,n.did)}catch(e){n.did[aE](yt(e))}else if("walk"===i.k){const t=await P(),a=await y(game,t),r=te(t,i.who),o=te(t,i.from),s=a&&r&&o&&!r.out&&!o.out&&e(r)?await F(a,t,r,cq,o,i.far,0):null
s?.to&&!await q(game,r[af],s.to)&&n.did[aE](i.who+" falls back to "+S(s.to)+ba+s.n+" spaces (Split Move).")}else if("fall"===i.k){const e=await I()
await e[bY]({hp:p(e.hp||0,0),conditions:(e[bv]||[])[ab](e=>!/^(berserk|falls after this turn)/i[bN](e))}),await j({people:{[i.who]:{out:b8}}}),n.did[aE]("The surge is spent: "+i.who+" falls again and stays down until healed.")}}return Qe[ci]&&rt({pending:null,key:null}),!1}async function Lt(e,t){const a=await ze({swap:ge(e)})
await O(e.who,Fe({[e.p||bj]:-1})),t[aE](a.said)}async function Wt(e,t){const a=Qe[a2]
if(!dt(e))return!1
if(!Je(Oe(a.a,0)))return _(vt(e)),!0
const n=await Y({declared:{...Jt(a.a),hp:a.hp}})
ot({at:i,done:1,...n.note&&{note:n.note}})
const r=(...e)=>(_(...e),ot({no:1}),!0),o=t=>r(ht+t+bW+e+" chooses anew.")
if(_(n[bo]),!n.go)return n.ask||r()
const s=async()=>te(await P(),n.a[ad])?.[aI],l=await s(),c=k[aa]
let u
try{u=await Ut({defense:bG,...Vt(a.a),...n.a,action_id:"blow:"+t,find_rush:!0},!1,!0)}catch(e){return o(yt(e)[bg](/(?<=used\.) .*| (Run|Ask) .*/,""))}if(cj===Ye)return rt({blow:{...a,fix:1}}),_(u[ah]),!0
const d=await s()
return d===l||u.rushed||k.splice(c,0,e+" walks from "+l+" to "+d+" to strike."),u[aY]?o(u.notes?.[0]||bV):u[aS]?r(u[ah]):(_(u[ah]),!0)}function Vt({defender:e,targets:t,leaps:a,...n}){return n}function Jt(e){return ve([ad,ax,aA,a_,cc][ab](t=>e[t]).map(t=>[t,e[t]]))}async function Ut(t,a,n){let r
if(!t[aA]&&null==t[cA]&&!t[bd]){const e=await P(),[a,...n]=t[a_]||[],r=ee(e,t[ad]||(await M())?.[bk]),i=r?((e,t)=>av===u(t)?[]:e[al][ab](e=>e!==t&&d(e)&&av!==u(e)&&u(e)!==u(t)))(e,r)[ab](e=>!e[aZ]||b_===e[aZ].how).map(le):[]
a||1===i[aa]||R((i[aa]?"Name the defender: "+i[aw](0,8)[aC](ba):"No defender and no foe standing in the scene")+se),t={...t,defender:a||i[0],...t[a_]&&{targets:n}}}if(null!=t[cA]||t[bd]){r=await Ge({user:t[ad],technique:t[ax],rush_to:t[cA],rush_at:t[aA],rush_through:t[bd]??[]})
const[e,...a]=r.names,{rush_to:n,rush_through:i,...o}=t
t={...o,attacker:r[af],technique:r[ax],defender:e,targets:a,reach_ok:!0,rush:!0}}const i=Oe(t,0),o=!U,{k:f,sb:p,rk:h,em:m,...w}=t,k={...w,by:Re},b=async e=>{Ae(i),G=0
const t=await scripts.fightAttack(e)
return We(i,t),await(async(e,t)=>{for(const a of t[a_]||[t])/(hit\)\.|\((Incapacitated|down)\))$/[bN](a.outcome||"")&&gt(a[aA]||e[aA],e[ad])
if(!t.countered)return
const a=/^(.+?)'s Counter \(/.exec(t[ah]||""),n=ee(await P(),e[ad])
n?.out&&gt(n[af],a?a[1]:e[aA])})(k,t),t}
let T=await b(k)
if(T.rush)return Ut({...t,technique:T[ax]||t[ax],rush_through:[]},a,n)
if((h||m)&&T[ac]&&await O(t[ad],e=>(h?qe("▼ Reckless: reckless attack "+h,["reckless"]):e=>e)(m?Fe(he)(e):e)),r&&T[ac]){const e=T.rush_blocked?r.before?.[T.rush_blocked]:r.to
if(e){const t=await q(game,r[af],e)
if(t){const e=new Error(t)
throw e.code=bX,e}_(r[af]+" rushes to "+S(e)+bL),T.rushed=1}else r.to||_(r[af]+" rushes through the declared path. Use the story positions.")
await O(r[af],Fe({Move:0}))}if(T[aY]&&(n?T.gap:T.gap||T.closer)){const n=await P(),r=await y(game,n),i=te(n,T.who),s=te(n,T.at),c=i&&Me(l(n),i[af],bj)
let u=!1,d=r?e(i)&&e(s)?c&&!c[b5]?"Move spent":null:"off the map":null
if(r&&!d){const a=await F(r,n,i,"toward",s,T.gap?T.gap+1:T.closer,1.5)
d=a?a.why||(a.to?function(t,a,n,r,i){const[,o,s,,c]=(l(t)?.[aV]?.[bl](e=>ao===e[bn])?.[bo]||"")[bp](b6),u=e({square:s}),d=e(a),f=u&&d&&(i?v(t):g(t))
if(!f||a.out||o!==a[af])return null
return!((i?x(i,u,d):Math.hypot(u[0]-d[0],u[1]-d[1]))*f<=Math.max(0,n)*(r?2:1)+(+c||0)+.75)||null}(n,{...i,square:S(a.to)},T.moveLimit,!0===t.extra_move,r)?"past their Move":await q(game,i[af],a.to):"no open square"):"no way closer",u=!d}if(u&&await O(i[af],Fe({Move:0})),G=H(n),!T.gap||!u&&r)r&&(T={...T,dropped:u,tell_them:"Not rolled, out of reach. "+(u?"Fight moved "+i[af]+" closer":T.who+" stays put: "+d)+(a?". The Attack is not spent: the player chooses on the card.":"; no attack this turn.")})
else{if(f&&!o&&!Ve(Oe(t,p),oe[aL]))return{wait:!0}
T=await b({...k,reach_ok:!r,action_id:k.action_id+":2"})}}if(it(T.beat),T.report){const e=T.report
tt[aE]({title:e.title,value:[e.roll,e.damage,e.health][ab](Boolean)[aC](cC)})}const j=T.jobs||{}
j.revert&&await scripts.transform({character:j.revert,revert:!0}),j.slow&&await O(j.slow,Fe(he)),j[b0]?.at[aa]&&rt({ground:[...Qe[b0]||[],{...j[b0],u:(await M())[a5]+3}],pos:Qe.pos||Se(await P())})
const N=T[aH]
if(ac===N?.[aJ]){const e=N.target,t=e.person||e[af],a=e[ay]?0:e[bh]?(await be(game,e[bh]))?.hp:c(te(await P(),t))??e.max
N.hit_for>=a&&gt(t,[N.who,N.id])}const I=s(t[ad])
return T[a4]&&Qe.far!==I?(rt({far:I}),Ye=cj):T[a4]?(rt({far:null}),T={...T,moved_too_far:!1,dropped:1,tell_them:(t[ad]||"They")+" is still past their Move: the attack is dropped, nothing was rolled or paid."}):Qe.far&&rt({far:null}),a&&_(T[ah]),N?(Ze=T,Ye=aB,a?aB:T):T}async function Gt(){const t=await P(),a=(await M())[a5],n=Qe[b0][ab](e=>e.u>=a),r=Se(t),i=n[aa]&&await y(game,t),o=[]
for(const a of t[al]){const t=e({square:Qe.pos[a[af]]}),r=e(a)
if(!i||!t||!r||""+t==""+r)continue
const s=(await i.walk(T(t),T(r))).path[aw](1).map(e=>S([e.col+1,e[bI]+1]))
for(const e of n){const t=s[ab](t=>e.at[ai](t))[aa]
if(t)for(const n of e.e)o[aE]({mover:a[af],...a.of&&!a[bh]&&{of:a.of[af]},effect:n,spaces:t,made_by:e.by})}}if(!o[aa]||Je(ie[aO].map(e=>e*o[aa]))){for(const e of o)try{_((await Ge({field:e},aO))[ah])}catch(t){_(e.mover+": "+yt(t))}rt({ground:n[aa]?n:null,pos:n[aa]?r:null})}}async function zt(e,a,n,r){const i=e=>O(a[af],Fe(e)),o={...e.x?.[aa]&&{targets:e.x},...e.l?.[aa]&&{leaps:e.l},...e.s0?.[aa]&&{spare:e.s0}}
if(aQ===e.k){const t=await ze({valor:ge(e)})
return h[1]+=t.saves,t.xm&&rt({xm:1}),it(t.beat),_(t.said),null}if((e.batch||"talk"===e.k)&&ap!==e.k){const t=co===e.k?aT:e.p||(e.reload?we(e.set)[0]:"move"===e.k?bj:e.w?aT:bZ)
Me(l(await P()),a[af],t)?.[b5]||R(t+" already spent. Choose again.")}if(ac===e.k){const t=await Ut({attacker:a[af],technique:e.t,...e.dw&&{deathblow:!0},...e.d&&{defender:e.d},...e.to&&{rush_to:e.to},...e[cm]&&{rush_through:e[cm]},...o,saved:!0,action_id:e.id,...Qe.xm&&{extra_move:!0},...e.rk&&{attack_mod:e.rk,rk:e.rk},...e.em&&{extra_damage:e.em,em:e.em},...e.w&&{pip:e.p||aT}},!0)
return aB===t?aB:t[a4]?cb:t.dropped||t.countered?"interrupted":t[aS]?aS:null}if(ap===e.k){const t=await Ge({user:a[af],technique:e.t,skill:e.s,target:e.o,...o})
return _(t[ah]),t[aH]?(Ze=t,aB):null}if(b2===e.k)return await B(a[af]),_(it(a[af]+cn)),null
if("move"===e.k)return e.p&&bj!==e.p&&rt({xm:1}),await A(a[af],e.p||bj,e.cover?"▲ Cover":null,(e.cover?[]:["cover"])[a0](e.w||[])),_(it(e.cover?a[af]+" takes cover (+2 Defense until they move).":e.w?a[af]+" is no longer "+e.w+bL:a[af]+" moves.")),null
if(b1===e.k)return await Lt({...e,who:a[af]},k),null
if("clear"===e.k)return await A(a[af],e.p||aT,null,[e.w]),null
if(cr===e.k)return e.set[bj]&&rt({xm:1}),await i(e.set),e.reload&&(await xe(await I(),t=>t[a0]("reload:"+r+bA+s(e.reload))),h[1]++),null
if("weak"===e.k)return await ze({timed:ge({clear:a[af]})}),h[1]++,_(a[af]+"'s Weakens end."),null
if(co===e.k){const t=await scripts.transform({character:a[af],technique:e.t})
return e.batch||await i({[e.p||aT]:-1}),_(t[ah]),null}if("talk"===e.k){const a=await ze({talk:ge({...e,offer:t[aB]})})
return _(a.said),Nt&&(Nt[aj]=null),a.all?(await ct(r),et=ce,aB):(rt({tk:{...Qe.tk,[e.to]:e[aL]},tr:e[aL]}),await i({[e.p]:-1}),null)}if("escape"===e.k){const o=await scripts.challengeShift({actor:a[af],check:"athletic",attribute:cp,opponent:e.foe,opponent_attribute:cp,...e.bonus&&{modifier:e.bonus}})
if(_(o[ah]),o.success)return await n[bY]({valor:f(0,(n[aQ]||0)-1)}),st({step:1,escaped:1,id:r}),Ye="escaped",_(a[af]+" gets away with their allies. -1 Valor, no XP. Open the next scene near by; the foes can hunt them."),await Kt(),aB
await i(he),t={...t,end_turn:!0}}return null}async function Ht(){rt({over:{b:Qe.b,t:i,f:(await P())[al][ab](e=>ak===e[aJ]).map(e=>e[af])}})}async function Kt(){const e=()=>(et=ce,{fight_over:!0,next_call:"Run Fight."}),t=async()=>(at=await Y({back:!0}),at?.[a8]||await Ht(),{fight_over:!0,closed:!0})
if(bs==typeof Qe[bc]&&"1"!==Qe[bc]){const t=[0,1,2,0]
if(!Ve(t,oe[b4]))return e()
await scripts.sceneBonds({by:Re,request:ge({zone:Qe[bc],clear:!0})}),Ae(t),rt({signal:null})}for(;;){const a=Qe[b4]||{},n=a.saw?a[cK]?cK:a.step?"rest":"award":"saw"
if(a.broken&&a.saw&&(a.broken<2||a.step)){const e=l(await P()),n=Te(e,aK)?.[bo]
return e&&await j({trackers:{[o]:null}}),await J(cw,null),await J("moves",null),a.step&&await J("win",null),nt({b:n&&n+"-rest"}),_("The fight broke off. Once the crew is safe, run Rest and Recover with pause breather"+(Qe.b?" and pause_id "+Qe.b+bL:bL)),t()}if(a.saw&&Qe.haul){const t=[0,6,48,4]
if(!Ve(t,1200))return e()
let a
Ae(t)
try{const e=await scripts.loot({source:a1,...Qe.haul})
_(e[ah]),null!=e.roll&&(a="2d6 → "+e.roll+cC+e.beri.toLocaleString("en-US")+" Beri")}catch(e){if(!/already paid out|No crew ship and no player's character|No Ship called|crew purse is missing|recorded owner is missing/i[bN](e[bP]))throw e;/already paid out/i[bN](e[bP])||_("Fix the purse. Run Loot: source fight, key "+Qe.haul.key+" and foes "+Qe.haul[cs][aC](ba)+bL)}rt({haul:null,plunder:a})
continue}if(!Ve(n,oe[n]||oe[b4]))return e()
Ae(n),"award"===n&&(a.lost||a.broken)&&Xe&&(await J(bJ,Qe),h[1]++)
const r=await Z({close:a})
if("saw"!==n&&cK!==n||(We(n,r),h[1]+=(r.saves||0)-ie[n][1]),r[bv]?.[aa]){const e="Tell it this way at the close: "+r[bv][aC](". ")+bL
k[ai](e)||_(e)}_(r[ah])
const s=Qe.plunder
if(nt(r[b4]?{...Qe,close:r[b4]}:{}),!r[b4]){a.settled&&await j({people:ve(a.settled.map(e=>[e,{side:av}]))})
const e=r.victory_card,n=await P(),o=(e,t)=>Te(n[aX][bl](t=>t[af]===e),t)?.[bo],l=o("Quest log","Current season"),c=+/^Episode (\d+) of /.exec(o("Episode","This episode")||"")?.[1],u=l&&"Not set"!==l&&c
return u&&await L(game,"Episode review",{arc:l,episode:c,turn:i||0,place:n.place?.[af],source:a1}),{...await t(),victory_card:s&&e?{...e,children:[...e[cL],Ee("Loot",s)]}:e,...u&&{next_call:a7}}}if(r[aW])return e()}}})(t,{...a,game,spent:h})
return b}(t,a),card({attack_card:e,turns:t,hits:a,settlement:n,victory_card:r,player_turn:i,fight_over:o}){const s=e?.[aH],l=[]
for(const e of[(t||[])[aw](-6),a||[]])e[aa]&&l[aE]({type:"Facts",props:{items:e.map(e=>({label:(e[aL]||e.title)[aw](0,60),value:(e[aL]?e.plan||"acts":e[b5]||"-")[aw](0,160)}))}})
const c=(e,t,a,n,r)=>({type:"Button",props:{label:e,variant:"choice",...n},on:{press:{action:t,params:a,...!r&&n[aL]&&{confirm:{title:"Spend 3 Valor?",message:n[aL]}}}}})
if(n&&l[aE](Ee("Settlement offered",n.names[aC](ba)),ye([c("End Fight","endFight",{},{turn:"I accept the settlement. End the fight."},1)])),s){const{valor_spent:t,pick:a,report:n}=e,r=ac===s[aJ],i=s.id
l[aE](Ee((r?"Missed by "+s.missed_by:"Hit by a margin of "+(s.missed_by-1))+(n?.roll?cC+n.roll:""),t))
const o=(r?s.crew:[""]).map(e=>{const n=a===e,r=t?"Used.":null!=a?n?"Chosen.":"Clear first.":""
return c(e?"Teamwork from "+e+": +3, their 3 Valor":"Determination: +5, 3 Valor",cJ,{id:i,ally:e},{description:e?"Hit for "+s.hit_for+bL:"The hit misses you.",selected:n,disabled:!!r,reason:r,...n&&{meta:"#1",className:"ring-1 ring-amber-400"}})})
if(o[aa]){const e=!!t||null==a,n=e?{disabled:e,reason:t?"Used.":"Choose first."}:{}
o[aE](c("Clear",cJ,{id:i},n),c("Play reaction",r?cx:bT,r?{id:i,ally:a||""}:{id:i},e?n:{turn:r?a+" spends 3 Valor on Teamwork: my attack on "+s.target[af]+" hits.":"I spend 3 Valor on Determination: the hit misses me."})),l[aE](ye(o))}}const u=l[ab](Boolean)
return r?{...r,children:[r[cL][0],...u,...r[cL][aw](1)]}:u[aa]?(f=i?i+"'s turn":o?"The fight is over":"Fight",d=Ae({gap:cu,align:"center",bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/13adf297-339b-473a-abc8-6dfcb4b78111",className:"relative self-center w-72 h-24 shrink-0 pt-6 text-center"},[Oe("Fight","#5a3a1a","text-xs tracking-widest uppercase"),Oe(f,"#2b1a0e","max-w-44 truncate text-xl font-serif font-bold italic")]),Ae({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[d][a0](u))):null
var d,f},actions:{endFight:{input:{},startsTurn:true,async run(e,{game,result:t}){const a=Te(l(await n(game)),ao),r=a?.[bo][bp](b6)[3]
r&&r===t[aj]?.id||R("This offer has expired. Use the current Fight card.")
const i=await ke(game),o=cz+r
return i[aU]?.[bf]?.[ai](o)||await xe(i,e=>e[a0](o)),{...t,settlement:null,tell_them:null,gm:"The player accepted the settlement. Run Fight with no input to close it."}}},pick:{input:{id:{type:"string"},ally:{type:"string",optional:true}},run:({id:e,ally:t},a)=>Le(a,e,t,!1)},determination:{input:{id:{type:"string",optional:true}},startsTurn:true,run:({id:e},t)=>Le(t,e,"",!0)},teamwork:{input:{id:{type:"string",optional:true},ally:{type:"string"}},startsTurn:true,run:async({id:e,ally:t},a)=>(t||O(),Le(a,e,t,!0))}}})

