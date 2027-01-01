// $craft {"referenceId":"01a24267-e7b0-727f-b8a7-ada2c11ade89","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ac="length",ad="person",af="name",ag="filter",ah="includes",ai="ownSheet",aj="defender",ak="tell_them",al="startsWith",am="referenceId",ao="skill_files",ap="action_id",aq="valor",ar="concat",au="rangedReduction",av="intuition",aw="total",ay="technique",az="push",aA="damage",aB="join",aC="people",aD="charge",aE="weaken",aF="ammunition-limit",aG="whirlwind-attack",aH="standard",aI=" ",aJ="isPlayer",aK="fields",aL="strength",aM=", ",aN="number",aO="neutral",aP="immune",aQ="muscle",aR="out_of_reach",aS="slice",aT="defense",aU="attack",aV="damage_type",aW="health_increment",aX="chance",aY=", already written.",aZ=" → ",a$="replace",a_="grants",a0="test",a1="resistance",a2="some",a3="down",a4="agility",a5="multiple-targets",a6="attack_roll",a7=" vs ",a8="flunky",a9="specialization",bb=": ",bc="update",bd="ultimate-damage",bf="toLowerCase",bg="find",bh="round",bi="square",bj="scene_state",bk="movement-limit",bl="defense_roll_bonus",bm="distances",bo="label",bp="spaces",bq=" to Defense and Resistance",br="falls",bs="stamina",bu="flaw_files",bv="max_hp",bw=".",bz="fileTypeSlug",bA="blast-radius",bB="chain-attack",bC=": stopped by the barrier",bD="extra_damage",bE="set-up-limit",bF="report",bG="rush_blocked",bH="penalty",bI="attacker",bJ="rush-attack",bK="line-attack",bL="high ground",bM="npc_type",bN="$name",bO="flying",bP="file",bQ="aura",bR="smart-area-of-effect",bS="'s sweep never hits ",bT="ultimate-valor-limit",bU="split",bV="critical_health_threshold",bW="character",bX="dexterity",bY="a blow to 0 Health",bZ="target",b$="reload",b_="conditions",b0="none",b1=" is ",b2="resolute",b3="Impaired Evasion",b4="miss",b5="final",b6="grappling-attack",b7="Last player end",b8="bonus",b9=" and ",cb="attribute",cc=")",cd="Critical Health",cf="max_valor",cg="blocked",ch="Ultimates used",ci="ramming-attack",cj="<one of these>",ck="cooldown-limit",cl="barrier",cm="; ",co="increased-size",cp="Increased Size",cq="Support",cr="Final Attack: ",cs="fromEntries",cu="core",cv="Great Evasion",cw="already_out",cx="outcome",cy="ally",cz="fight",cA="base",cB="done",cC="deathblow",cD=").",cE="quantity",cF="cover",cG="summon",cH="critical hit",cI=". ",cJ=" pays ",cK="valor_offer",cL="details",cM="move",cN="ranged",cO="active_attributes",cP="core_power",cQ="final-limit",cR="immobilized",cS="Honor Code.",cT="exec",cU="text",cV=" has ",cW="prone",cX="Sea-Cursed",cY="reposition",cZ="pull-limit",c$="drop-limit",c_="slow-limit",c0="duel:",c1="reduce",c2="stringify",c3="|",c4="dead",c5="flatMap",c6="variant_modifiers",c7="inventory",c8="technique_reach",c9="toFixed",db="barrage",dc=" spaces (",dd="technique_cards",df="weapon_required",dg="defense_roll",dh="ignore_immunity",di="notes",dj=" charges ",dk="▼ Prone",dl="entries",dm="Fighters",dp=":",dq="list",dr="does",ds="trait_free_mods",du="receipts",dv="technique_view",dw=" (",dx="attack_profile",dy="resolve",dz=" beside ",dA="damage_profile",dB="'s row (",dC="launched",dD="Launched",dE="allyfell",dF="ultimate",dG="value",dH="trackers",dI="Effects",dJ="current",dK="spent",dL="boolean",dM="level",dN=" Valor ",dO="3 Valor",dP="Drain: ",dQ="ammunition"
const e=e=>{throw new Error(e)},t=Math.max,n=Math.min,a=Math.ceil,r=Math.floor,i=JSON.stringify,s=String,o=Boolean,l={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},c=["strength","agility"],m={fire:"fire",ice:"cold",lightning:"lightning",poison:"poison",wind:"nature",earth:"nature"},u=e=>{const t=/^([A-Z]+)(\d+)/[cT](e&&e[bi]||"")
return t?[t[1][bU]("")[c1]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let d=0
const h=e=>/^f/i[a0](e)?6.56:/^km/i[a0](e)?.002:2
async function f(game){const e=JSON.parse(JSON[c2](await game.currentState.get())),t=e.map&&e.map.grid&&e.map.grid[bi]
return d=t&&t[dG]?h(t.unit):0,e}function p(e,t,n){if(d)return e/d
const a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0,s=i>=2?e/i:1.5
return s>=3.3?e/6.56:s<.2?500*e:e/2}const g={character:"Character",monster:"Monster"},w="Valor combat",y=e=>String(e??"")[bf](),k=e=>(e&&e[dH]||[])[bg](e=>e[af]===w),_=e=>{const t=e&&e[cL]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cT](n??"")
return aN==typeof n?n:a?+a[1]:null}
function b(e,t){const n=t?.[cL],a=n?.leader,r={}
if(a>0&&a8===e?.[bM]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[bP]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bU](aM))if(t){const[e,n]=t[bU](aI)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[ao]=t("Fight skills",e[ao]),r[bu]=t("Fight flaws",e[bu]),r[aT]=n["Fight Defense"]??e[aT],r[a1]=n["Fight Resistance"]??e[a1],r[cM]=n["Fight Move"]??e[cM],r[bl]=(e[bl]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[ac]?Object.create(e,Object[cs](Object[dl](r).map(([e,t])=>[e,{value:t}]))):e}const v=e=>String(e||"")[bU]("-").map(e=>e[aS](0,1).toUpperCase()+e[aS](1))[aB](aI),S=e=>e?e[aJ]?cy:e.side||aO:aO,x=e=>Boolean(e)&&!e.out
function q(e,t){if(!e||!t||e===t||!e[bm])return null
let n=e[bm][t[af]]
if(aN!=typeof n){const a=Object.keys(e[bm])[bg](e=>y(e)===y(t[af]))
n=a?e[bm][a]:null}return aN==typeof n?p(n,e,t):null}const j=(e,t)=>{const n=q(e,t)
return null!=n&&n<=1.5},M=(e,t)=>aO===S(t)?[]:e[aC][ag](e=>e!==t&&x(e)&&aO!==S(e)&&S(e)!==S(t)),C=(e,t)=>aO===S(t)?[]:e[aC][ag](e=>e!==t&&x(e)&&S(e)===S(t)),R=e=>Math[bh](2*e)+" m",$=e=>e[a2](e=>"▼"===e.sign&&"solid"===e.body)
function T(e){return e&&"—"!==String(e).trim()?String(e)[bU](" | ").map(e=>e.trim())[ag](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",n=(t?e[aS](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[a0](n),body:y(n[a$](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function F(e,t){const n=y(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cT](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cT](y(t))||[0,0])[1])
if(n[al]("line")){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[al]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[al]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ah]("area")}
if(n[al]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}const O=(e,t)=>e?.[aK][bg](e=>"records"===e.kind&&dm===e[bo])?.[dl]?.[bg](e=>y(e.ref?.[af])===y(t))||null
function I(e){for(const t of e[aC])for(const n of e[aC]){const e=t!==n&&t[bm]?t[bm][n[af]]:null,a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0
if(aN==typeof e&&i>=2)return p(e,t,n)/i}return null}const N="Moves used",P=e=>e?.[bg](e=>"Fight ID"===e[bo])?.[cU]||"legacy"
async function A(game,e){const t=P(e),n=(await ge(game))?.[cz]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}function D(e,t){const n=k(e)?.[aK][bg](e=>b7===e[bo]),[,a,r]=String(n?.[cU]||"")[bU](c3),i=u({square:r}),s=u(t),o=I(e)
return t&&a===t[af]&&i&&s&&o?Math.hypot(i[0]-s[0],i[1]-s[1])*o:null}const H=(e,t)=>{const n=t=>((e||[])[bg](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bv]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aW]||0)},z=(e,t)=>{const n=e.forms?.[bg](e=>e?.key&&cA!==e.key&&e[af]&&y(t)[ah](y(e[af])))
return n&&n.key!==(e.active_form||cA)&&n[af]},E=(e,t)=>e&&t&&t[cN]?Math.max(1.5,t[bp]+.5):1.5,W=e=>Boolean(e&&(e[bP]||e.of)),V=e=>(e&&e[ao]||[])[a2](e=>e&&"expanded-reach"===e.key)
async function B(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}const L=new WeakMap,U=(e,t)=>((e,t)=>(e.terrain[bg](e=>(e=>"impassable"===e.kind||cg===e.movement)(e)&&(e=>{let t=L.get(e)
if(!t){L.set(e,t=new Set)
for(const n of e.squares||[]){const[e,a=e]=n[bU](dp).map(e=>u({square:e}))
for(let n=e[0];n<=a[0];n++)for(let r=e[1];r<=a[1];r++)t.add(n+","+r)}}return t})(e).has(t[0]+","+t[1]))||{})[af])(e,t),G=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),J=(e,t)=>/damage/[a0](t)&&(e&&e[ao]||[])[a2](e=>e&&[e.key,e[a9]][a2](e=>"advancedarmament"===y(e)[a$](/\W/g,""))),K=(e,t)=>(e&&e[ao]||[])[a2](e=>e&&[e.key,e[a9]][a2](e=>y(e)[a$](/\W/g,"")===t[a$](/-/g,""))),Q={drenching:"wet",electrifying:"electrified","frost-over":"icy",ignite:"aflame","volatile-coating":"flammable"}
function Z(e){const t=i(e)
let n=2166136261
for(let e=0;e<t[ac];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return(n>>>0).toString(36)}function X(e,t,n){const a=O(e,t[af]),r=T((e=>{const t=e&&e[aK][bg](e=>cU===e.kind&&dI===e[bo])
return t?t[cU]:""})(a)),i=[]
if(t[ai]&&n)for(const e of n[b_]||[])a&&/ \(fight\)$/i[a0](e)||i[az](y(e).trim())
if(t[ad]?.[cL]?.[b_])for(const e of s(t[ad][cL][b_])[bU](","))i[az](y(e).trim())
const l=t[ai]&&n?(n.temporary_effects||[]).map(e=>y(e.source))[ag](o):[],c=r[ag](e=>e.sign&&e.body[ah](dp)&&!(e.timed&&n?.timed)&&!l[a2](t=>e.body[al](t+dp))),m=e=>r[bg](t=>t.body[al](e))||null
return{row:a,pending:c,item:m,solid:$(r),has:e=>!!m(e)||i[a2](t=>t[al](e))}}function Y(game,{name:e,...t}){return game.currentState.update({trackers:{[w]:t}})}const ee=(e,t,n)=>({...e,fields:e[aK].map(e=>dm!==e[bo]?e:{...e,entries:(e[dl]||[]).map(e=>e.ref&&y(e.ref[af])===y(t)?{...e,fields:e[aK].map(n)}:e)})}),te=(e,n,a)=>ee(e,n,e=>e[bo]===a?{...e,value:t(0,(e[dG]||0)-1)}:e)
function ne(e,t,n){return ee(e,t,e=>{if(cU!==e.kind||dI!==e[bo])return e
const t=n(T(e[cU]).map(e=>e.raw))
return{...e,text:t[ac]?t[aB](" | "):"—"}})}function ae(e){return aN!=typeof e?0:e<=-5?-2:e<0?-1:e>=10?1:0}async function re(game,e,t){const n=e[bg](e=>e[bo]===N)||e[bg](e=>ch===e[bo]),a=(n?.items||[])[ar](t)
if(a[ac]>16){const{id:t,rows:n}=await A(game,e),r=a.splice(0,a[ac]-16)
await ye(game,cz,"moves",{id:t,rows:n[ar](r)})}const r={kind:dq,label:N,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}let ie=null,se=null,oe=[]
const le=(e,t,n)=>{for(const a of t||[])oe[ah](e+c3+a[af]+c3+n)||oe[az](e+c3+a[af]+c3+n)}
async function ce(game,e,t,n,a,r){ie?ie[az]([e,t,n,a,r]):await me(game,[[e,t,n,a,r]])}async function me(game,e){const t=await f(game),n=k(t)
if(!n||!e[ac])return
const a=await game.currentState.turnOrder()
let r=a?.[dJ]&&y(a[dJ])
const i=e.map(([e,t,n,i])=>(i=[i,r&&r===y(s(e)[a$](/ \+\d+$/,""))&&aD!==t?(r=null,"t"):""][ag](o)[aB](aI),{text:"R"+(a&&a[bh]||1)+aI+e+aZ+t+bb+n,state:cB,...i?{note:i}:{}})),l=e[bg](e=>e[4]),c={...n,fields:await re(game,n[aK],i)}
await Y(game,l?te(c,l[0],l[4]):c)}const ue=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],de=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[a0](e)
function he(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[bU](/(?<=\.)\s+/),o=s[a2](e=>/^hit normally by/i[a0](e)&&de(e,t))
for(const e of s){const s=e[bf](),l=s[bU](dp)[0]
s[al]("immune to")&&(s[al]("immune to all")||de(l,t))&&(o?r.counter=!0:n&&!s[ah]("even from haki")||(r[aP]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cT](s),m=s[al]("strong against")?b8:s[al]("weak against")?bH:""
c&&c[3]?c[3]===t&&i("+"===c[1]?b8:bH,c[2]):c&&m&&(l[ah]("all attacks")||de(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cT](s)
u&&a&&i(au,u[1]),s[ah]("halve every damage increment")&&(r.halve=!0)}return r}async function fe(game,e,t,n){const a=k(e),r=[][ar](t||[]),i={},s=a&&r[ac]&&await ke(game,"Promoted")||{},o=r[ac]?r[ag](e=>!s[e])[ac]:1
if(a){const{name:e,...t}=a
i[dH]={[w]:{...t,fields:a[aK].map(e=>"count"===e.kind&&"Flunkies standing"===e[bo]?{...e,value:Math.max(0,(e[dG]||0)-o)}:e)}}}return r[ac]&&(i[aC]=Object[cs](r.map(e=>[e,{out:n?c4:a3}]))),(i[dH]||i[aC])&&await game.currentState.update(i),a}const pe="Script Memory",ge=async(game,e)=>await game.files(pe).get(pe)||(e?await game.files(pe).create({name:pe,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),we=async(game,e,t)=>{const n=await ge(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[c2](a))}
async function ye(game,e,t,n){const a=await ge(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bc]({[e]:r})}const ke=(game,e)=>we(game,"marks",e),_e=" Valor, already written.",be=". Nothing was rolled.",ve=(e,t)=>(e&&e[ao]||[])[ar](e&&e[bu]||[])[c5](e=>(e&&e.tr||[])[ag](e=>e&&e.when===t).map(t=>({does:t[dr],n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[af]||e.key||"a Skill",crit:!!t.only_critical}))),Se=e=>e&&(e[aq]||0)>=2&&ve(e,br)[a2](e=>"stand"===e[dr])?-(e[aW]||Math.ceil((e[bv]||0)/5)):0,xe=e=>!!e&&aN==typeof e.hp&&e.hp<=Se(e),qe=e=>!!e&&!xe(e)&&(e.hp||0)<=(e[bV]||0),je=e=>qe(e)?ve(e,"critical"):[],Me=(e,t)=>e[ag](e=>e[dr]===t)[c1]((e,t)=>e+t.n,0),Ce=e=>(e&&(e.effective_flaws||e.flaws)||[])[ag](e=>/honor-code/[a0](e.flaw&&e.flaw.slug||e.slug||"")).map(e=>(e[a9]||"")[bf]())[aB](c3),Re=(e,t,n=[...t?.modifiers||[],...t?.[c6]||[]].map(e=>e.key||e))=>n[ah](bJ)||!n[ah](ci)&&(e?.[ds]||[])[a2](e=>bJ===(e.key||e)),$e="f5x"
async function Te(game,e="Run Fight."){throw new Error((await ge(game))?.[cz]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}async function Fe(e,t){const n=await scripts.fightMoves({by:$e,timed:JSON[c2](t)})
return n[dK].forEach((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Internal to Fight. Never run it.",input:{by:{type:"string",optional:true},attacker:{type:"string",optional:true},attacker_name:{type:"string",optional:true},attack:{type:"object",optional:true},technique:{type:"string",optional:true},defender:{type:"string",optional:true},defender_name:{type:"string",optional:true},defense:{type:"string",enum:["standard","dodge","resolute","muscle","aura","intuition"],default:"standard"},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},reach_ok:{type:"boolean",optional:true},extra_move:{type:"boolean",optional:true},ranged:{type:"boolean",optional:true},haki:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true},with:{type:"array",optional:true,items:{type:"string"}},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}},spare:{type:"array",optional:true,items:{type:"string"}},saved:{type:"boolean",optional:true},rush:{type:"boolean",optional:true},find_rush:{type:"boolean",optional:true},deathblow:{type:"boolean",optional:true},action_id:{type:"string",optional:true},pip:{type:"string",optional:true},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3}},async run(d,p){if(d.by!==$e){const e=d[aU]||d,t=Object[cs]([bI,ay,aj,"targets","leaps",cC][ag](t=>e[t]).map(t=>[t,e[t]]))
return Te(p.game,"Nothing was rolled. Run Fight with this attack"+(t[ay]?bb+i({attack:t}):bw))}return async function(d,p){if(d.by!==$e)return Te(p.game)
const w=p.game,$=w.currentState,L=[0,0,0],ee=new Map,game={currentState:{get:()=>$.get(),turnOrder:()=>$.turnOrder(),update:(...e)=>(L[0]++,$[bc](...e))},files:e=>{const t=w.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+c3+(n[am]||n.slug||n[af]||n),i=r&&ee.get(r)
if(i)return i
L[1]++
const s=await t.get(n,a)
return r&&s&&ee.set(r,s),s},getMany:(e,...n)=>(L[1]+=(e||[])[ac]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(L[2]++,w.roll(...e)),playerCharacter:async()=>{const e=ee.get("pc")||(L[1]++,await w.playerCharacter())
return e&&ee.set("pc",e),e},currentLocation:()=>(L[1]+=2,w.currentLocation()),get currentTurn(){return w.currentTurn}},pe=await(async(d,{game,spent:p})=>{const w=e=>e.forEach((e,t)=>{p[t]=(p[t]||0)+e}),$=e=>({attack:null,damage:0,stamina_spent:0,...e}),L=e=>e[af]+" is already "+e[ad].out,ee=async e=>{try{return await pe(e)}catch(e){if(e?.code)throw e
return{tell_them:"it could not run ("+e.message+cD}}},pe=async e=>{let t=[4,14,3]
try{const n=await scripts.fightAttack({by:$e,extra_move:!0,...e})
return t=n[dK]||t,n}finally{w(t)}}
ie=se=null,oe=[]
const ge=(e,t)=>game.currentState.update({people:{[e]:t}}),ke=async()=>{const e=await f(game),t=k(e)
if(t)for(const n of e[aC])!n[bP]||cy!==n.side||n[aJ]||n.out||O(t,n[af])||(n.out="watching")
return e},Te=(e,t)=>e?.[bg](e=>e?.key===t),Oe=(e,t)=>!!Te(e?.[bu],t),Ie=e=>e?.[bj]?.overdrives_used||[],Ne=(e,t)=>({...e[bj],overdrives_used:Ie(e)[ar](t)}),Pe={on:!1,die:null,fell:[]},Ae=await ke()
s(d[ap]||"")[ac]>140&&(d={...d,action_id:"h"+Z([d[ap]])})
const De=[]
d.with?.[ac]>7&&(De[az]("Only the first 7 in with counted; left out: "+d.with[aS](7)[aB](aM)+bw),d={...d,with:d.with[aS](0,7)}),d[bI]||(d={...d,attacker:(await game.currentState.turnOrder())?.current}),d[bI]||e("No fight turn is open: run Fight with attack {attacker: <their name>, technique: "+d[ay]+", defender: "+d[aj]+"}.")
const He=(e,t)=>{const a=(e,t)=>{e=y(e),t=y(t)
const a=Array.from({length:t[ac]+1},(e,t)=>t)
for(let r=1;r<=e[ac];r++){let i=a[0]
a[0]=r
for(let s=1;s<=t[ac];s++){const o=a[s]
a[s]=n(a[s]+1,a[s-1]+1,i+(e[r-1]===t[s-1]?0:1)),i=o}}return a[t[ac]]},r=e[aS]().sort((e,n)=>a(e,t)-a(n,t))[0]
return r&&a(r,t)<=s(t)[ac]/2?r:""},ze=await we(game,cz,du)||[],Ee=e=>{const t=ze[bg](t=>t[cU]===e)
return t?{duplicate:!0,stamina_spent:0,tell_them:t.note+" This attack was already applied."}:null},We=d[ap]&&"id:"+d[ap],Ve=We&&Ee(We)
if(Ve)return Ve
const Be=e=>{const t=y(e),n=e=>y(e[af])[a$](/ \d+$/,"")===t
return Ae[aC][bg](e=>y(e[af])===t)||Ae[aC][bg](e=>n(e)&&!e.out)||Ae[aC][bg](n)},Le=async e=>await game.files("Character").get(e)||await game.files("Monster").get(e),Ue=async e=>e&&g[e[bz]]?game.files(g[e[bz]]).get(e):null,Ge=async(t,n,a)=>{const r=n&&Be(n)||Be(t)||null
let i=null
if(r?.[bP]&&(i=await Ue(r[bP])),!i&&r?.of&&(i=await Ue(r.of)||r.of[af]&&await Le(r.of[af])),i||(i=await Le(t)),!i){const n=Ae[aC][ag](e=>!e.out&&(e[bP]||e.of)).map(e=>e[af])
e("No Character or Monster called "+t+" (the "+a+cD+(n[ac]?" Run Fight again with attack "+a+bb+(He(n,t)||cj)+". In the scene: "+n[aS](0,8)[aB](aM)+bw:""))}const s=r?!r[bP]:!!n&&y(n)!==y(i[bN])
return{file:b(i,r),person:r,name:r?r[af]:n||i[bN],ownSheet:bW===i.$fileTypeSlug&&!s}},Je=await Ge(d[bI],d.attacker_name,bI),Ke=/:final$/[a0](d[ap]||"")
!Ke&&Je[ad]&&Je[ad].out&&e(Je[af]+b1+Je[ad].out+" and cannot attack"+be)
const Qe=Je[bP],Ze=Qe.equipped?.weapon
if(Ze&&(Ze.$id||Ze[am]||Ze.$slug||Ze.slug)){const t=[Ze.$id,Ze[am]][ag](o),n=[Ze.$slug,Ze.slug][ag](o),a=e=>!!e&&(e===Ze||[e.$id,e[am]][ag](o)[a2](e=>t[ah](e))||[e.$slug,e.slug][ag](o)[a2](e=>n[ah](e)));(Qe[c7]||[])[a2](e=>a(e&&e.item)&&(e[cE]||0)>0)||e(Qe[bN]+"'s equipped weapon is not in their inventory: clear it with Change equipment"+be)}const Xe=y(d[ay])
Xe||e("Run Fight again with attack technique set to a known attack.")
const Ye=Qe[dv]||[],et=e=>/damage|weaken/[a0](e[cu])
let tt=((e,t,n,a=y(t).trim(),r=e=>y(e[af])[a$](/\s*\(.*\)$/,""))=>{for(const i of[e[ag](n),e])for(const e of[e=>y(e.key)===a||y(e[af])===a,e=>r(e)===a,e=>r(e)[bU](bb).pop()===a,e=>(aI+y(e[af])+"| "+r(e)+c3)[ah](aI+a+c3)]){const n=a?i[ag](e)[ag]((e,t,n)=>n.findIndex(t=>y(t[af])===y(e[af]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[af])[aB](b9)+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}})(Ye,d[ay],et)
if(!tt&&/^basic[- ]strike$/[a0](Xe)&&(tt=function(e){const t=e.attacks||{},n=(t[aL]||0)>=(t[a4]||0)?aL:a4
return{key:"basic-strike",name:"Basic Strike",core:aA,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cO]||{})[a4===n?bX:aQ]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(Qe)),!tt){const t=Ye[ag](et).map(e=>e[af])
e(Qe[bN]+" has no Technique "+d[ay]+bw+(t[ac]?" Run Fight again with attack technique: "+(He(t,d[ay])||cj)+". Attacks: "+t[aB](aM)+bw:""))}!1===tt.usable&&e(tt[af]+" can't be used now (weapon, ammunition or synchronization not ready).")
{const t=z(Qe,tt[af])
t&&e(Qe[bN]+" is not in "+t+" form. Run Transform with character "+Qe[bN]+" and form "+t+", then attack again.")}const nt=bd===tt[cu],at=aA===tt[cu]||nt
at||aE===tt[cu]||e(tt[af]+" is a "+(tt[cu]||"support")+" Technique, not an attack (a Boost, Healing or Barrier: run Fight with boost).")
let rt=null
try{rt=await game.files("Technique").get(tt[af])}catch(e){rt=null}const it=rt?.modifiers||[],st=rt?.[c6]||[],ot=Ke?[]:(rt?.limits||[])[ar](rt?.variant_limits||[]),lt=e=>Te(ot,e)?.rank||0,ct=lt("initiative-limit"),mt=lt(ck),ut=[ct&&"ob"+ct,mt&&"cd"+mt,lt(aF)&&"am"][ag](o)[aB](aI)||null,dt=lt("temporary-limit")?2:3,ht=Te(Qe[c8],tt.key),ft=!!Te(ot,"mercy-limit"),pt=!0===d[cC]&&at&&!ft,gt=[...it.map(e=>e.key),...tt[ds]||[],...st.map(e=>e.key)],wt=e=>gt[ah](e)
if(d.find_rush&&!d.rush&&Re(tt,rt))return{rush:1,technique:tt[af]}
const yt=J(Qe,tt[cu]),kt=(_t=Qe,bt=tt[cu],vt=gt,J(_t,bt)||/damage/[a0](bt)&&vt[ah]("phasing-attack"))
var _t,bt,vt
const St=(xt=Qe,qt=(ht?F(ht.reach,ht.radius):null)||function(e,t,n){if("boost"===n||"transformation"===n||"healing"===n||cl===n)return null
const a=t=>{const n=(e||[])[bg](e=>e.key===t)
return n?n.rank||1:0},r=a4===t||"spirit"===t?1:aL===t?-1:0,i=a(bK),s=a(bA),o=a("ranged-technique")
return i?{spaces:(aL===t||a4===t?2*i:3*i+("spirit"!==t||aA!==n&&bd!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aG)>0}:{spaces:1,ranged:!1,area:[aG,a5,bJ,bB][a2](e=>a(e)>0)}}(it,y(tt[cb]||aL),tt[cu]),qt&&!qt[cN]&&qt[bp]<=1&&V(xt)?{...qt,spaces:2}:qt)
var xt,qt
const jt=dL==typeof d[cN]?d[cN]:!(!St||!St[cN]),Mt=k(Ae)||null,Ct=async(e,t,n)=>{const a=X(e,t,n),r=a.pending[ac]&&await Fe(p,{parse:a.pending}),i=n.timed||{}
return a[a_]={move:0,defense:0,resistance:0,physical:0,energy:0,defense_roll:0,...r.sum},a[a_].physical+=i["Fight physical damage"]||0,a[a_].energy+=i["Fight energy damage"]||0,a[a_][a6]=(a[a_][a6]||0)+(i["Fight attack rolls"]||0),a.named=r.named||[],a},Rt=await Ct(Mt,Je,Qe)
let $t,Tt
const Ft=(Qe[cM]||0)+Rt[a_][cM],Ot=Ft+Me(ve(Qe,cM),"swift"),It=Je[ad]&&function(e,t,n,a,r){const[,i,s,,o]=(k(e)?.[aK]?.[bg](e=>b7===e[bo])?.[cU]||"")[bU](c3),l=u({square:s}),c=u(t),m=l&&c&&(r?(e=>{const t=e.map&&e.map.grid&&e.map.grid[bi]
return t&&t[dG]?t[dG]/h(t.unit):I(e)})(e):I(e))
if(!m||t.out||i!==t[af])return null
const d=(r?((e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)})(r,l,c):Math.hypot(l[0]-c[0],l[1]-c[1]))*m,f=Math.max(0,n)*(a?2:1)+(+o||0)
if(d<=f+.75)return null
const p=Math.floor(f/m)
return"Nothing was changed. "+t[af]+" moved "+d[c9](1)+" spaces this turn ("+s+" to "+t[bi]+"); their Move is "+f+dw+p+" squares). Put them within "+p+" squares of "+s+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(Ae,Je[ad],Ot,!0===d.extra_move,Je[ad][bi]?await($t=B(game,Ae)):null)
if(It)return $({refused:!0,moved_too_far:!0,notes:[It],tell_them:It})
const Nt=Je
let Pt=null
const At=d[db]?.[ac]?d[db]:null,Dt=At?3:0,Ht=()=>!Pt&&Je[ai]&&(Qe[aq]||0)-Dt>=3&&!(Je[ad]&&(Je[ad][aJ]||cy===Je[ad].side))&&("master"===Qe[bM]||["boss","saga-boss","legend"][ah](s(Qe.threat_rank||""))),zt=(e,n,r,i,s)=>{if(null==s||!St||!0===d.reach_ok||r.has("held")||r.has("immobilized, held by "+y(e[af])))return null
const o=lt("landbound-limit"),l=((e,t,n,a,r=n?.[cN])=>t.has(bO)&&!e.has(bO)&&(a||!r&&!n?.area))(Rt,r,St,o,jt),c=lt("minimum-range-limit")
if(c&&s<=c+.01){const t=n[af]+b1+s[c9](1)+" spaces from "+e[af]+": too close for "+tt[af]+" (Minimum Range "+c+cD
return $({out_of_reach:!0,too_close:!0,outcome:null,notes:[t],near_miss:null,tell_them:t+" Move away first or choose another Technique"+be})}if(l||s>St[bp]+.5){const r=t(0,Ft),m=M(i,e[ad])[ag](t=>{const n=q(e[ad],t)
return null!=n&&n<=St[bp]+.5&&!(c&&n<=c+.01)}).map(e=>e[af]),u=(Qe[c8]||[]).map(e=>({r:F(e.reach,e.radius),t:Te(Ye,e.key)}))[ag](e=>e.r&&e.t&&e.t.key!==tt.key&&!1!==e.t.usable&&[aA,aE,bd][ah](e.t[cu])&&s<=e.r[bp]+.5).map(e=>e.t[af]),d=l?o?n[af]+" is Flying and "+tt[af]+" is Landbound: from the ground it cannot reach a flyer.":n[af]+" is Flying: from the ground only a ranged, line or blast Technique reaches them.":n[af]+b1+s[c9](1)+dc+R(s)+") from "+e[af]+cm+tt[af]+" reaches "+(St[bp]<=1?"only someone beside them":St[bp]+dc+R(St[bp])+cc)+bw,h=t(1,a(s-St[bp])),f="Not rolled. "+e[af]+(l?" needs another Technique or another target.":h<=r?" must close "+h+" space(s) ("+R(h)+") toward "+n[af]+" with their Move first.":" cannot close "+h+" spaces this turn (Move "+r+"). They move closer and attack nobody"+(m[ac]?", or attack someone in reach: "+m[aB](aM):"")+bw)
return $({out_of_reach:!0,who:e[ad][af],at:n[ad][af],moveLimit:Ot,gap:!l&&h<=r?h:null,closer:!l&&h>r&&r?r:null,outcome:null,notes:[d],in_reach:m,other_techniques_that_reach:u,near_miss:null,tell_them:d+aI+f})}return null},Et=async(e,i,h,f)=>{const g=await ke(),w=e=>e[ad]?{...e,person:g[aC][bg](t=>t[af]===e[ad][af])||e[ad]}:e,b=w(Nt),x=w(e),R=k(g)||null,F=x[bP],O=F[bM]||"normal",I=a8===O
if(x[ad]&&x[ad].out)return $({already_out:!0,defender:x[af],notes:[L(x)+bw],tell_them:L(x)+bw})
const N=await Ct(R,x,F),P=q(f||b[ad],x[ad]),A=h?null:zt(b,x,N,g,P)
if(A)return A
let D=null
{const e=Rt.item(cl),t=h||kt||null!=P&&P<=1.5?null:N.item(cl)||(e&&!/selective/[a0](e.body)?e:null)
if(t&&R){const n=t===e?b[af]:x[af],a=+(/barrier (\d+)/[cT](t.body)||[0,1])[1],r=tt[cP]||1,i=await game.roll("1d10+"+r,{reason:tt[af]+" against the barrier around "+n,kind:aX}),s=await game.roll("1d10+"+a,{reason:"the barrier around "+n+" (Core Power "+a+cc,kind:aX}),o=ne(R,n,e=>e[ag](e=>e!==t.raw))
if(await Y(game,o),R[aK]=o[aK],D="The barrier around "+n+" breaks ("+i[aw]+a7+s[aw]+"): "+tt[af]+(i[aw]>=s[aw]?" goes through.":" stops there and does nothing."),i[aw]<s[aw])return await ce(game,b[af],x[af],tt[af],ut,bn),{beat:{by:b[af],move:tt[af],at:x[af],result:"stopped by breaking barrier around "+n},attack:b[af]+aI+tt[af]+bC,damage:0,outcome:null,notes:[D],left_behind:[],stamina_spent:0,near_miss:null,valor_offer:null,valor_spent:null,report:{title:b[af]+aZ+x[af]+bC,roll:i[aw]+a7+s[aw]+" (Core Power)",damage:b0,health:null,counted:null,left:null},tell_them:D}}}const H=y(tt[cb]||aL),z=c[ah](H)
let E=function(e,t){if(t[aV]&&b0!==t[aV])return y(t[aV])
const n=(e[dd]||[])[bg](e=>e.key===t.key)
if(n&&n[aV]&&b0!==n[aV])return y(n[aV])
const a=y(e[dx])
return ue[bg](e=>de(a,e))||"crush"}(Qe,tt)
const W=s(Qe[dx]||""),J=Te(Qe[dd],tt.key)||{},Q=/^weapon \(.*?\)+:\s*([a-z]+)/i[cT](W),Z=Q?Q[1][bf]():null,ee=!!Z&&(!0===tt[df]||z&&E===Z),te=!0===tt.haki||!0===J.haki||K(Qe,"conquerors-coating")||function(e,t,n,a,r){const i=String(e||"")[bf](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cT](i),o=s?s[1]:null,l=!!o&&(t&&!0===t[df]||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[a0](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[a0](i)&&!l&&n&&!a}(W,tt,z,jt,E),re=dL==typeof d.haki?d.haki:te,ie=ee&&/seastone/i[a0](W),oe=ee&&/critical hit with this weapon needs a margin of (\d+)/i[a0](W)?+/needs a margin of (\d+)/i[cT](W)[1]:10,me=ee&&/critical hit deals 1 extra damage increment/i[a0](W),pe=F[cO]||{},we=[aQ,bX,av,bQ][bg](e=>wt({muscle:"muscular",dexterity:"dexterous",intuition:"intuitive",aura:bQ}[e]+"-strike"))||l[H]||aQ
let ye=we,_e=0,be=0
const xe={dodge:bX,muscle:aQ,aura:bQ,resolute:dy,intuition:av}
let Ce=!h&&xe[d[aT]]?d[aT]:aH
const Re=[]
aH!==Ce&&xe[Ce]===ye&&(Re[az](v(Ce)+" against a matching attack is the standard defense"),Ce=aH)
const Ae=(F[aq]||0)>=2,De=(F.sources||[])[a2](e=>["observation-haki","mantra"][ah](y(e?.slug||e)))
aH===Ce||aE!==tt[cu]||De&&av===Ce||(ye=xe[Ce],_e=b2===Ce&&Ae?0:-1,_e&&Re[az]("-1 defense: "+ye+" in place of "+we+" against a Weaken"),Ce="weaken-substitute")
const He=e=>{Re[az](e+": standard defense used"),Ce=aH}
b2!==Ce||Ae||He("Resolute Defense needs Valor 2 ("+F[bN]+cV+(F[aq]||0)+cc)
const ze=[2,4,6,8,10,12][n(5,r(t(0,(Qe[dM]||1)-1)/5))],Ee=ze*(1+new Set((d.with||[]).map(y)[ag](e=>e!==y(b[af]))).size)
bQ===Ce&&x[ai]&&(F[bs]||0)<Ee&&He("Aura Deflect needs "+Ee+" Stamina ("+F[bN]+cV+(F[bs]||0)+cc),av!==Ce||De||He("Intuition against a Damage attack needs Observation Haki")
const We="Observation Haki: defends with Intuition"
av===Ce?(ye=av,Ce=aH,Re[az](We)):De&&aH===Ce&&aE!==tt[cu]&&(pe[av]||0)>(pe[ye]||0)&&(Re[az](We+" (higher than "+ye+cc),ye=av),aQ===Ce&&z&&He("Muscle Guard works only against Spirit or Mind attacks"),"dodge"!==Ce&&aQ!==Ce&&b2!==Ce||(ye=xe[Ce]),bQ===Ce&&(ye=bQ,be=ze)
const Ve=[]
let Le=0,Je=0
const Ke=(e,t,n)=>{t&&(e?Le+=t:Je+=t,Ve[az]((t>0?"+":"")+t+(e?" attack: ":" defense: ")+n))}
if(b[ad]&&x[ad]){const e=C(g,b[ad])[ag](e=>e!==x[ad]&&j(e,x[ad]))
if(e[ac]&&Ke(1,n(2,e[ac]),"flanked, "+e[aS](0,3).map(e=>e[af])[aB](b9)+dz+x[af]),K(Qe,"team-tactics")&&j(b[ad],x[ad])&&e[a2](e=>!j(e,b[ad]))&&Ke(1,1,"Team Tactics"),jt&&!j(b[ad],x[ad])){const e=[]
for(const t of M(g,b[ad])[ag](e=>j(b[ad],e))[ar](V(F)&&null!=P&&P<=2.5?[x[ad]]:[]))Oe(await Ue(t[bP]||t.of),"unthreatening")||e[az](t)
e[ac]&&Ke(1,-1,"pressed, "+e[0][af]+" is beside "+b[af])}}!0!==d.high_ground&&!Rt.has(bL)||!jt||N.has(bL)||Ke(1,1,bL),Rt.has("aim")&&jt&&(P??0)>=4.5&&Ke(1,2,"Called Shot"),y(Qe.crew_order)===y(on+"|attack:"+x[af]+"|co")&&Ke(1,1,"Captain's Orders"),(!0===d.dark||N.has("darkness")||N.has("in darkness"))&&Ke(1,-1,"target in darkness"),Rt.has("shaken")&&Ke(1,-1,"attacker Shaken"),"master"===(Qe[bM]||"normal")&&Ke(1,1,"Master"),Ke(1,Rt[a_][a6]||(Oe(Qe,"impaired-accuracy")?-1:0),Rt[a_][a6]>0?"Great Accuracy":"Impaired Accuracy")
const Ze=!kt&&b[ad]&&x[ad]&&function(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math.hypot(n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[bh](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&U(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[a2](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[a2]((e,t,n)=>t&&G(a,r,n[t-1])*G(a,r,e)<=0&&G(n[t-1],e,a)*G(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}(await($t=$t||B(game,g)),u(b[ad]),u(x[ad])),Xe=(Ye=Ze,et=N,nt=!0===d[cF],Ye?"behind "+Ye:nt||et.has(cF)||et.has("in cover")?cF:"")
var Ye,et,nt;((e,t)=>e&&!t?2:0)(Xe,kt)&&Ke(0,2,Xe)
const st=(e,t)=>e[ai]||!e[ad]?t:((e,t)=>e?Object.create(e,{hp:{value:t??(e[bv]||0)},valor:{value:0}}):e)(t,_(e[ad])),ot=b[ai]||b[ad]?je(st(b,Qe)):[],ct=x[ai]||x[ad]?je(st(x,F)):[],mt=Me(ot,"attack_score")
le(b[af],ot,cd),le(x[af],ct,cd)
for(const e of ot)a6===e[dr]&&e.n&&Ke(1,e.n,e[af])
for(const e of ct)dg===e[dr]&&e.n&&Ke(0,e.n,"defender "+e[af])
let ht=0
lt(cQ)&&Ke(1,5,"Final"),N.has(cW)&&Ke(0,-1,"defender Prone"),N.has("shaken")&&Ke(0,-1,"defender Shaken"),N.has("surprised")&&Ke(0,-2,"defender Surprised")
const gt=(e,t)=>(t.has("underwater")||t.has("seastone"))&&Oe(e,"sea-cursed")
gt(Qe,Rt)&&Ke(1,-2,cX),gt(F,N)&&Ke(0,-2,cX),N.has("vessel broken")&&Ke(0,-2,"Vessel broken")
const _t=N.item("defending")
_t&&Ke(0,_t.body[ah]("slow")?2:1,"Defending")
const bt=e=>N.named[a2](t=>t[al](e)),vt=x[ai]||F.timed?(F[bl]||0)-(bt(cv)&&K(F,"great-evasion")?1:0)+(bt(b3)&&Oe(F,"impaired-evasion")?1:0):0,xt=t(-1,n(1,N[a_][dg]+vt))
Ke(0,xt,xt>0?cv:b3)
const qt=e=>n(3,(e&&e[ao]||[])[ag](e=>e&&co===e.key)[c1]((e,t)=>e+(t.rank||1),0))
Ke(1,qt(Qe),cp),Ke(0,-qt(F),cp)
const Mt={strength:"feeble",agility:"uncoordinated",mind:"oblivious",spirit:"weak-aura"}[H]
x[ai]&&at&&Mt&&Oe(F,Mt)&&Ke(0,-1,v(Mt))
const Ft=z!==wt("damage-shift"),Ot=((aE===tt[cu]||wt("debilitating-strike"))&&rt?.flaw_grants||[]).map(e=>v(e.flaw?.slug||e.flaw)+aI+(e.rank||1)),It=at&&Ot[ac]?(await Fe(p,{parse:T("▼ x: "+Ot[aB](aM))})).sum:{},At=(Ft?N[a_][aT]+(It[aT]||0):N[a_][a1]+(It[a1]||0))+Me(ct,Ft?"defense_score":"resistance_score"),Dt=ee&&/more defense than resistance, a hit with this weapon deals \+(\d+) damage/i[cT](W),Wt=Dt&&(F[aT]||0)>(F[a1]||0)?+Dt[1]:0,Vt=ee&&/^weapon \((.*?)\)+:\s*[a-z]+(?:, seastone)?\.\s*(.*?)(?:\s+haki\b.*)?$/i[cT](W),Bt=Vt&&Vt[2]&&!/^(if the target has more defense|a critical hit with this weapon)/i[a0](Vt[2])?"Weapon ("+Vt[1]+"): "+Vt[2]:null,Lt=(z?Rt[a_].physical:Rt[a_].energy)+mt,Ut=!(!b[ad]||!x[ad]),Gt=(tt.roll||0)+(d.attack_mod||0)+Le+ae(b[ai]?Qe[aq]:null),Jt=(pe[ye]||0)+_e+(d.defense_mod||0)+Je+ae(x[ai]?F[aq]:null),Kt=[b[af]],Qt=[]
for(const e of d.with||[]){const t=Be(e),n=t&&b[ad]&&t.of&&b[ad].of&&(t.of[am]||t.of[af])===(b[ad].of[am]||b[ad].of[af])
if(!t||t.out||!n){Qt[az](e+" (not a standing member of "+b[af]+"'s group)")
continue}const a=q(t,x[ad])
null!=a&&St&&!0!==d.reach_ok&&a>St[bp]+.5?Qt[az](e+dw+a[c9](1)+" spaces away: move them first)"):Kt[ah](t[af])||Kt[az](t[af])}const Zt=re||ie||!0===d[dh]||N.solid
let Xt=he(F[dA]||"",E,Zt,jt)
const Yt=y(J.damage_type_2||b0)
if(ue[ah](Yt)&&Yt!==E){const e=he(F[dA]||"",Yt,Zt,jt),t=e=>(e[aP]?-999:0)+e[bH]-e[b8]-e[au]-(e.halve?99:0)
t(e)>t(Xt)&&(Ve[az]("Dual: "+Yt+", not "+E+" (does more to "+x[af]+cc),E=Yt,Xt=e)}(!0===d[dh]||gt(F,N))&&(Xt[aP]=!1),yt&&(Xt[b8]=0)
const en=wt("piercing-strike"),tn=en?0:t(0,(Ft?F[aT]||0:F[a1]||0)+Xt[b8]-Xt[bH]+At),nn=Qe.damage_increment||0,an=e=>Xt.halve?a(e/2):e
let rn=0
const ln=Ve[aS]()[ar](Re,D?[D]:[])
en&&ln[az]("Piercing Strike: ignores Defense and Resistance"),At&&!en&&ln[az]((At>0?"+":"")+At+aI+(Ft?"Defense":"Resistance")+" from "+x[af]+dB+N.named[aB](aM)+cc),Lt&&ln[az]((Lt>0?"+":"")+Lt+" damage from "+b[af]+dB+Rt.named[aB](aM)+cc),Wt&&ln[az]("+"+Wt+" damage: armor-piercing weapon")
const cn=e=>{ln[ah](e)||ln[az](e)}
let mn=!1,un=!1,dn=-99,hn=null,fn=null
const pn=[]
let gn=0
const wn=(e,t)=>{return game.roll("1d10"+((n=e)>=0?"+"+n:s(n)),t)
var n}
for(const e of Kt){gn+=be
let n=h?h.d:await wn(Jt,Ut?{by:x[af],reason:"Defense ("+ye+") against "+tt[af],kind:aX}:{reason:x[af]+" defense ("+ye+cc,kind:aX})
const a={kind:aU,delivery:jt?z?"shot":"bolt":"crush"===E?"claw":"strike"}
m[E]&&(a.element=m[E])
const r={value:n[aw],label:x[af]+"'s defense "+n[aw]}
let s
h?s=h.a:Pe.on&&1===Kt[ac]&&null!==Pe.die?(s={total:Pe.die+Gt},cn("One attack roll for the whole area: "+Pe.die+" on the die")):(s=await wn(Gt,Ut?{by:e,at:x[af],reason:tt[af],against:r,...a}:{reason:e+bb+tt[af],against:r,kind:aU}),Pe.on&&1===Kt[ac]&&(Pe.die=s[aw]-Gt))
let o=s[aw]-n[aw]
const l="fs:"+on+dp+(sn?sn[bh]:0),c=Ie(F)
if(!h&&o>=0&&x[ai]&&F[aq]>=1&&K(F,"future-sight")&&!c[ah](l)){const e=await wn(Jt,{by:x[af],reason:"Future Sight",kind:aX})
await F[bc]({valor:F[aq]-1,scene_state:Ne(F,l)}),cn("Future Sight (1 Valor): "+x[af]+" rerolls Defense, "+n[aw]+aZ+e[aw]),n=e,o=s[aw]-n[aw]}o<0&&o>=-5&&1===Kt[ac]&&Ht()&&(o+=5,s={total:s[aw]+5},Pt=b[af])
const u=o>=0;(!hn||u&&!un)&&(hn=s,fn=n),dn=t(dn,o)
let f=0,p=!1
if(u){if(un=!0,Bt&&cn(Bt),Xt[aP])cn("Immune: "+Xt[aP])
else if(at){let e=t(0,i+(d[bD]||0)+Lt+Wt)
o>=oe&&(p=!0,mn=!0,e+=t(0,(Qe.attacks&&Qe.attacks[H]||0)+Lt),10!==oe&&cn("Critical at margin "+oe+" (weapon)")),f=t(0,e-tn-Xt[au])
const n=e=>{f+=an(nn),cn(e+": +1 damage increment ("+an(nn)+cc)}
p&&me&&n("Critical"),"dodge"===Ce&&n("Dodge failed"),N.has(dC)&&n(dD),(K(Qe,"giant-slayer")||K(Qe,"earth-shaker"))&&K(F,co)&&n("Against a big foe"),d[bD]&&cn("Extra damage "+d[bD]),Xt[b8]&&cn("Armor/strong +"+Xt[b8]+bq),Xt[bH]&&cn("Armor/weak -"+Xt[bH]+bq),Xt[au]&&cn("Ranged reduced by "+Xt[au])}}else aQ===Ce&&!Xt[aP]&&at&&(f=an(nn),cn("Muscle Guard blocks but takes 1 damage increment each time ("+f+cc))
if(rn+=f,u||ht++,pn[az](e+aI+s[aw]+a7+n[aw]+bb+(u?(p?"critical, ":"hit, ")+(I?Xt[aP]||!at?"no damage":a3:f):f?cg+(I?"":aM+f):b4)),u&&!Xt[aP]&&at&&I)break}if(Qt[ac]&&ln[az]("Not in this attack: "+Qt[aB](cm)),x[ai]&&ht){const e=ve(F,"defended")[ag](e=>aq===e[dr]&&e.n&&(!e.crit||qe(F))),a=Me(e,aq)*ht
if(a){const r=F[aq]||0,i=t(0,n(null==F[cf]?r+a:F[cf],r+a))
i!==r&&(le(x[af],e,"a defence held"),await F[bc]({valor:i}),ln[az](e[0][af]+bb+x[af]+dN+r+aZ+i+aY))}}if(x[ai]&&gn&&await F[bc]({stamina:(F[bs]||0)-gn}),un&&at&&!h&&Kt[ac]<2&&x[ad]&&R)for(const e of C(g,x[ad])[ag](e=>e[af]!==b[af]&&X(R,e).has("guard")).sort((e,t)=>q(e,x[ad])-q(t,x[ad]))){const n=await Ge(e[af],null,aj),a=n[bP],r=q(e,x[ad]),s=Te(a[ao],cF)
if(!s||n[ai]&&a.hp<=0||!(r<=(K(a,"mobile-cover")?t(1.5,(a[cM]||0)+.5):1.5)))continue
const o=X(R,e).item("guard"),l=+o.body[aS](6)||1
await Y(game,ne(R,e[af],e=>e[ag](e=>e!==o.raw)[ar](l>1?["▲ Guard "+(l-1)]:[])))
const c=n[ai]&&l>=(s.rank||1)&&(a[ao]||[])[a2](e=>e&&"protector"===e.key&&[y(x[af]),""][ah](y(e[a9])))
c&&await a[bc]({valor:(a[aq]||0)+1})
const m=await Et(n,i,{a:hn,d:fn}),u="Cover: "+n[af]+" takes the hit meant for "+x[af]+(r>1.5?" (Mobile Cover: move "+n[af]+dz+x[af]+cc:"")+(c?", Protector +1 Valor (written)":"")+bw
return m[di].unshift(u),m[ak]=u+aI+m[ak],m[aj]=n[af],m}let yn=null,kn="",_n=!1
const vn=I&&un&&!Xt[aP]&&at,Sn=I&&!un&&rn>0
if(Sn)rn=0,yn=x[af]+" stands (a flunky is not felled by a missed attack)."
else if(vn)pt&&(kn=x[af]+" dies."),yn=kn||x[af]+" down (a flunky goes down in one hit).",se?x[ad]&&se[az](x[ad][af]):await fe(game,g,x[ad]?.[af],pt),x[ad]&&Pe.fell[az](x[ad][af])
else if(rn>0){const e=async(e,t)=>{if(!(t<=0&&e>=2&&ve(F,br)[a2](e=>"shrug"===e[dr])))return t
const n=await wn(F[dy]||0,{by:x[af],reason:"Shrug Off",kind:aX}),a=await wn(Qe[dy]||0,{by:b[af],reason:"against Shrug Off",kind:aX})
return n[aw]>a[aw]?(le(x[af],ve(F,br)[ag](e=>"shrug"===e[dr]),bY),ln[az]("Shrug Off: "+x[af]+" stays at 1 Health (Resolve "+n[aw]+a7+a[aw]+cD),1):(ln[az]("Shrug Off fails (Resolve "+n[aw]+a7+a[aw]+cD),t)},a=x[ai],r=x[ad],i=F[bv],s=x[af]
if(a||r){const o=a||![a8,"swarm",cG][ah](O),l=a?F.hp||0:_(r)??i??0
let c,m=l-rn
if(a&&m<=0){const e=Ie(F)
c=(F[bu]||[])[ar](F[ao]||[])[bg](t=>t?.at_zero?.health>=1&&!e[ah]("rose:"+(t.key||t[af]))),c&&await F[bc]({scene_state:Ne(F,"rose:"+(c.key||c[af])),conditions:(F[b_]||[])[ag](e=>"Rising"!==e)[ar]("Rising")})}o&&(m=await e(l,m))
const u=a?Se(F):0,h=a&&Qe[dM]-F[dM]>=5
ft&&l>0&&m<1&&(m=1,ln[az]("Mercy: "+s+" is left at 1 Health.")),h&&i>0&&m<=-i&&(kn=s+" is left alive.",ln[az](kn)),a&&i>0&&(m=t(m,(h||c?1:0)-i))
const f=m<=u
if(f&&m<0&&r&&i>0&&!c&&cG!==O&&(pt||m<=-i)){const e=await scripts.fightRoster({by:$e,fate:{name:s,attacker:b[af],after:m,max:i,safe:h,sheet:a&&F[bN]}})
e[dK].forEach((e,t)=>p[t]+=e),kn=e[cU],e[c4]&&(_n=!0,m=-i)}a&&await F[bc]({hp:m,..._n&&{operationAvailability:c4}}),!r||a&&(!f||r[aJ]&&!_n)||await ge(s,{...!a&&{details:{hp:m}},out:_n?c4:f?a3:null}),f&&r&&Pe.fell[az](s),f&&l>u&&cG!==O&&(await(async e=>{if(e&&b[ad]&&S(b[ad])!==S(e))for(const a of g[aC][ag](t=>t!==e&&t[bP]&&bW===t[bP][bz]&&S(t)===S(e)&&aO!==S(t))[aS](0,4)){let r=null
try{r=await Ue(a[bP])}catch(e){r=null}const i=r?ve(r,"ally_falls")[ag](e=>aq===e[dr]&&e.n):[],s=Ie(r)
if(!i[ac]||s[ah](dE)||aN!=typeof r[aq])continue
const o=r[aq],l=t(-10,n(aN==typeof r[cf]?t(r[cf],o):o+99,o+Me(i,aq)))
await r[bc]({valor:l,scene_state:Ne(r,dE)}),ln[az]([...new Set(i.map(e=>e[af]))][aB](aM)+bb+a[af]+dN+o+aZ+l+aY),le(a[af],i,e[af]+" fell")}})(r),!_n&&o&&!/:(?:final|counter)$/[a0](d[ap]||"")&&b[ad]&&r&&S(b[ad])!==S(r)&&ve(F,br)[a2](e=>b5===e[dr])&&!(a?Ie(F)[ah](b5):r[cL]?.[b5])&&(Pe.finals||=[])[az](x)),m<=0&&!f&&le(s,ve(F,br)[ag](e=>"stand"===e[dr]),bY),yn=s+" HP "+l+" -> "+m+"/"+(i||"?")+(_n?"":f?a?" (Incapacitated)":" (down)":m<=0?" (Unstoppable: still standing until "+u+" Health)":"")+(c?dw+(c[af]||c.key)+": they stand again at the start of their next turn. Keep them in the Turn order, not out.)":"")+(kn?aI+kn:""),f&&!_n&&(kn+=(kn&&aI)+s+" is down, already written"+(c?", and stands again on their next turn.":bw))}else yn=s+" is not in the scene: the "+rn+" damage was NOT saved."}const xn=[]
if(un&&!vn){const e=[]
Xt[aP]||(Xt.counter&&at&&N.row&&!N.solid&&e[az]("Solid"),!wt("knock-down")||N.has(cW)||N.has(bO)||e[az]("Prone"),!wt("immobilizing-strike")&&!wt(b6)||N.has(cR)||e[az]("Immobilized"+(wt(b6)?", held by "+b[af]:"")),wt("launching-attack")&&!N.has(dC)&&e[az](dD),wt("volatile-coating")&&e[az]("Combustible"))
const t=Ot
if(e[ac]||t[ac]){const n=()=>R&&N.row&&Fe(p,{hit:x[af],gives:e,flaws:t,source:tt[af],rounds:dt,flaw_grants:t[ac]?rt.flaw_grants:[]})
let a=await n()
if(a?.written||"Solid"!==e[0]||!e[1]&&!t[0]||(e.shift(),a=await n()),a?.written){for(const t of e)xn[az](x[af]+b1+t)
t[ac]&&xn[az](x[af]+" is weakened for "+dt+" rounds: "+t[aB](aM))}else ln[az](x[af]+(N.row?"'s Effects row is full.":" has no Fighters row.")+(e[ac]?" Note "+e[aB](aM)+" by hand.":"")+(t[ac]?" Track "+t[aB](aM)+" manually for "+dt+" rounds. Rolls won't include them automatically.":""))}}for(const e of xn)ln[az](e)
let qn=null
const jn=b[ad]&&b[ad][aJ],Mn=x[ad]&&x[ad][aJ]
if(!h&&1===Kt[ac]&&(jn||Mn)&&!Xt[aP]){const e=t(0,i+(d[bD]||0)+Lt+Wt-tn-Xt[au]),n={name:x[af],file:x[ai]?F.$id:null,person:x[ad]?x[ad][af]:null,flunky:I,max:F[bv]||0},r=aE!==tt[cu]&&(n[a8]||(Xt.halve?a(e/2):e)>0)
if(jn&&!un&&dn>=-5&&r){if(qn={id:d[ap]||null,cost:dO,side:aU,missed_by:-dn,hit_for:Xt.halve?a(e/2):e,target:n,who:b[af],crew:[],...pt&&{deathblow:!0}},dn>=-3){const e=C(g,b[ad])[ag](e=>e[bP]&&bW===e[bP][bz]&&!e[aJ])[aS](0,3)
let t=[]
try{t=e[ac]?await game.files("Character").getMany(e.map(e=>e[bP])):[]}catch(e){t=[]}qn.crew=t[ag](e=>e&&(e[aq]||0)>=3).map(e=>e[bN])[aS](0,2)}!qn.crew[ac]&&(Qe[aq]||0)<3&&(qn=null)}else!_n&&Mn&&un&&dn<=4&&rn>0&&(F[aq]||0)>=3&&(qn={id:d[ap]||null,cost:dO,side:aT,missed_by:dn+1,refund:rn,who:x[af],crew:[],undo:xn.map(e=>e[a$](x[af]+b1,""))[ag](e=>/^(Solid|Prone|Immobilized|Launched)$/[a0](e))})}const Cn=Te(it,cY)?.rank,$n=Cn?"rp"+(1+Cn+(aL===y(tt[cb])))+(lt(cZ)?"<":">"):wt(ci)?"ram"+Qe[cM]:Tt?.[bi]?"rushed":""
return await ce(game,Kt[ac]>1?b[af]+" +"+(Kt[ac]-1):b[af],x[af],tt[af],[ut,un&&(g.map||{}).grid&&$n][ag](o)[aB](aI)||null,bn),{beat:{by:Kt[ac]>1?Kt:b[af],move:tt[af],at:x[af],type:E,result:vn||Pe.fell[ah](x[af])?a3:un?Xt[aP]?aP:!rn||I?"hit, no damage":mn?cH:"hit":rn&&!I?"blocked, still hurt":b4,...xn[ac]&&{effects:xn}},attack:Kt[ac]>1?b[af]+"'s group ("+Kt[ac]+") "+tt[af]+a7+x[af]+aI+ye+bb+pn[aB](cm):b[af]+aI+tt[af]+bb+hn[aw]+a7+x[af]+aI+ye+aI+fn[aw]+(un?mn?" CRITICAL HIT":" hit":" miss"),...d.rush&&!un&&aQ===ye?{rush_blocked:x[af]}:{},damage_type:E+(z?" (physical":" (energy")+(Ft?", vs Defense ":", vs Resistance ")+tn+cc+(re?", Haki":"")+(ie?", Seastone":""),damage:rn,_fl:I&&(vn?a3:1),outcome:yn,modifiers:Ve,left_behind:xn,notes:ln,stamina_spent:b[ai]?Rn:0,near_miss:!un&&dn>=-5?"Missed by "+-dn+(jn?": the player's card offers Determination.":": no Determination spent."):null,valor_offer:qn,valor_spent:null,report:I?null:{title:(Kt[ac]>1?b[af]+"'s group":b[af])+aZ+x[af]+bb+(un?mn?cH:"hit":rn?cg:b4),roll:Kt[ac]>1?pn[aB](cm):hn[aw]+a7+fn[aw]+dw+ye+cc,damage:aE===tt[cu]?un?"none (a Weaken)":b0:Xt[aP]&&un?"0: immune":rn+aI+E+" (after "+(Ft?"Defense ":"Resistance ")+tn+cc,health:yn&&!/NOT saved/[a0](yn)?yn:rn?rn+" damage (not saved)":null,counted:Ve[ar](ln[ag](e=>/^(Piercing|[+-]\d)/[a0](e)))[aS](0,6)[aB](" · ")||null,left:xn[ac]?xn[aB](cI):null},tell_them:(Kt[ac]>1?Kt[ac]+" of "+b[af]+"'s group attack "+x[af]+bb+pn[aB](cm)+cI+(I?yn||x[af]+" stands.":"Total "+rn+bw)+(xn[ac]?aI+xn[aB](cI)+bw:""):b[af]+aI+hn[aw]+a7+x[af]+aI+fn[aw]+bb+(un?aE===tt[cu]?"hits":Xt[aP]?"hits, but no damage":vn?"down (a flunky goes down in one hit)":"hit for "+rn:Sn?"blocked (a flunky is not felled by a missed attack)":rn?"blocked, still takes "+rn:b4)+bw+(Ve[ac]?dw+Ve[aB](cm)+cc:"")+(xn[ac]?aI+xn[aB](cI)+bw:"")+(D?aI+D:""))+(kn?aI+kn:"")}},Wt=(d.targets||[])[ag](e=>d[db]||y(e)!==y(d[aj]))
d.with?.[ac]&&Wt[ac]&&e("Give with (a Flunky group) or targets (an area Technique), not both.")
const Vt=Te(it[ar](st),bB)?.rank||+wt(bB),Bt=[bK,bA,aG][a2](wt),Lt=Bt||wt(a5),Ut=d.leaps||(Vt&&!Lt?Wt:[])
Ut[ac]&&(Ut[ac]>Vt||d[db]?.[ac]||d.with?.[ac])&&e("Use up to the Technique's Chain rank in leaps, following the first target"+be)
const Gt=[{given:d[aj],sceneName:d.defender_name}][ar]((Ut===Wt?[]:Wt).map(e=>({given:e}))),Jt=Gt[ac]
for(const e of Ut)Gt[az]({given:e})
At?((At[ac]<2||At[ac]>3)&&e("A Barrage splits into 2 or 3 strikes."),At[ac]!==Gt[ac]&&e("barrage gives "+At[ac]+" damage shares but there are "+Gt[ac]+" strikes (the defender, then targets)."),At[c1]((e,t)=>e+t,0)>(tt[aA]||0)&&e("The shares add up to more than "+tt[af]+"'s damage "+(tt[aA]||0)+bw)):Gt[ac]>1&&St&&!Lt&&!Vt&&!Re(tt,rt)&&e(tt[af]+" is not an area Technique: one attack for each target.")
const Kt=[]
for(const e of Gt){const t=await Ge(e.given,e.sceneName,aj)
!At&&Kt[a2](e=>y(e[af])===y(t[af]))||Kt[az](t)}if(Ut[ac]){Kt[ac]!==Gt[ac]&&e("A Chain cannot hit the same target twice. Choose distinct targets"+be)
for(let t=Jt;t<Kt[ac];t++){const n=(t===Jt?Kt[0]:Kt[t-1])[ad],a=Kt[t][ad];(!n||!a||a.out||(q(n,a)??0)>St[bp]+.5)&&e("Chain cannot leap to "+Kt[t][af]+". Choose a standing target in reach of the previous one"+be)}}Kt[a2](e=>y(e[af])===y(Je[af]))&&e(Je[af]+" cannot attack themself"+be)
const Qt=ht?.shape,Zt=Qt?"whirlwind"==Qt.kind?Qt.radius||0:null:wt(aG)?+!(wt(bK)||wt(bA)):null,Xt=[]
if(null!=Zt&&Je[ad]&&!At){const e=E(Zt,St),t=t=>t&&(q(Je[ad],t)??99)<=e,n=wt(bR),a=n?(d.spare||[]).map(y):[],r=[],i=[]
if(t(Kt[0][ad]))for(const e of M(Ae,Je[ad])[ar](a[ac]||!n?C(Ae,Je[ad]):[]))!Kt[a2](t=>y(t[af])===y(e[af]))&&t(e)&&(a[ah](y(e[af]))?r[az](e[af]):W(e)?Kt[az](await Ge(e[af],null,aj)):i[az](e[af]))
r[ac]&&Xt[az](r[aB](aM)+" spared (Smart Area)."),i[ac]&&Xt[az](i[aB](aM)+": no sheet, not rolled.")}if(null!=Zt&&Qt?.spare&&Je[ad]&&!At){const t=C(Ae,Je[ad]).map(e=>y(e[af])),n=Kt[ag](e=>!t[ah](y(e[af])))
n[ac]<Kt[ac]&&(n[ac]||e(tt[af]+bS+Je[af]+"'s own side. Run Fight with attack on a foe"+be),Xt[az](Kt[ag](e=>!n[ah](e)).map(e=>e[af])[aB](aM)+" spared: "+tt[af]+bS+Je[af]+"'s own side."),Kt.splice(0,Kt[ac],...n))}const Yt=Kt[ag](e=>!e[ad]?.out),en=e=>zt(Je,e,X(Mt,e,e[bP]),Ae,q(Je[ad],e[ad]))
if(d.saved&&null!=Zt&&Yt[a2](e=>!Gt[a2](t=>t.given===e[af])&&!en(e))&&e("The target changed. The player picks again on the card."),!Yt[ac])return $({refused:!0,defender:Kt.map(e=>e[af])[aB](aM),notes:Kt.map(e=>L(e)+bw),tell_them:Kt.map(L)[aB](cI)+". Nothing was rolled or paid. Run Fight again with attack on a standing foe."})
const tn=async(e,t,n,a,r)=>{if(!Ce(t))return[]
const i=n[ag](e=>{const t=X(Mt,e,e[bP])
return t.has(cW)||t.has(cR)}).map(e=>e[af]),s=await scripts.fightBoost({by:$e,vow:{who:e,words:Ce(t),level:t[dM]||1,at:n.map(e=>e[af]),low:i,blow:a,area:r}})
return w(s[dK]||[1,8,0]),s.bars},nn=Yt[0],an=Qt?.spare||wt(bR)||!Ce(Qe)[ah]("bystanders"),rn=Je[ad]?(await tn(Je[af],Qe,Yt[ag](e=>e[ad]),/:(counter|final)$/[a0](d[ap]||"")?[nn[af],Je[af]]:void 0,an||!Qt&&null==Zt?void 0:{shape:Qt,reach:St,circle:null!=Zt?E(Zt,St):void 0,ab:q(Je[ad],nn[ad])??void 0,near:Ae[aC][ag](e=>x(e)&&aO===S(e)).map(e=>({name:e[af],ax:q(Je[ad],e)??void 0,bx:q(nn[ad],e)??void 0}))}))[aB](aM):""
if(rn)return $({refused:!0,defender:Kt.map(e=>e[af])[aB](aM),notes:[cS],tell_them:Je[af]+" will not strike "+rn+" (Honor Code). Nothing was rolled or paid. Pick again."})
if(!At&&Lt&&!Bt){const t=Te(it,a5),n=Qt?.count??1+(t?.rank||1)+(a4===y(tt[cb])?1:0)
Kt[ac]-Ut[ac]>n&&e(tt[af]+" reaches at most "+n+" targets (Multiple Targets). Name "+n+" or fewer.")}const sn=Mt?await game.currentState.turnOrder():null,on=P(Mt?.[aK]),ln=[on,sn?sn[bh]:game.currentTurn,sn&&sn[dJ],y(Je[af])],cn=Kt.map(e=>y(e[af])),mn=We||"turn:"+Z([...ln,y(tt.key||tt[af]),At||Ut[ac]?cn:cn.sort(),At,(d.with||[]).map(y).sort()]),un=Ee(mn)
if(un)return un
const dn=(await async function(game,e){const t=k(e)?.[aK]||[],n=e=>t[bg](t=>t[bo]===e)?.items||[],a=n(N)
return n(ch)[ar](a[ac]>=16?(await A(game,t)).rows:[],a)[c5](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cT](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}(game,Ae))[ag](e=>y(e.by[a$](/ \+\d+$/,""))===y(Je[af])),hn=sn?sn[bh]:1,fn=e=>dn[ag](t=>aD!==t.at&&y(t[cM])===y(e))
nt&&Mt&&fn(tt[af])[a2](e=>/(?:^| )ultimate(?: |$)/[a0](e.note||""))&&e(Je[af]+" already used the Ultimate "+tt[af]+" this fight (once per scene). Choose another Technique.")
const pn=/:counter$/[a0](d[ap]||""),gn=function(e,t,n){const a=t=>(e||[])[bg](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[bv]||0,o=r("valor-limit")||r(bT)
if(o&&o>(t[aq]||0))return"Needs Valor "+o+" (has "+(t[aq]||0)+cD
if(r("vitality-limit")&&i<=(t[bV]??Math[bh](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aW]||Math[bh](s/5)))return"Only after losing a fifth of their Health."
if(H(e,t)&&i<=H(e,t))return"Costs "+H(e,t)+" Health (has "+i+cD
const l=a("form-limit"),c=y(t.active_form||cA)
if(l&&(l[bZ]?y(l[bZ])!==c:cA===c))return"Only in "+(l[bZ]||"a transformed")+" form."
if(!n)return null
const m=(n.mine||[])[ag](e=>y(e[cM])===y(n[af])&&aD!==e.at),u=new Set(m[ag](e=>b$!==e.at).map(e=>e[bh])).size,d=m[ag](e=>b$===e.at)[ac]+(t[bj]?.card_marks||[])[ag](e=>e==="reload:"+n.fid+dp+y(n[af]))[ac]
if(r(aF)&&u>=4-r(aF))return"Out of ammunition: "+(4-r(aF))+" uses a fight."
if(r("reload-limit")&&u>d)return"Reload it first: a Support action."
if(r(bE)&&(n[bh]||1)<=r(bE))return"Usable from round "+(r(bE)+1)+bw
const h=a("sequence-limit"),f=(n.mine||[])[ag](e=>b$!==e.at&&aD!==e.at).map(e=>y(e[cM]))
return h&&h[bZ]&&Math.max(-1,...f.map((e,t)=>e.endsWith(y(h[bZ]))?t:-1))<=f.lastIndexOf(y(n[af]))?"Use "+h[bZ]+" first (Combo).":!r("airborne-limit")&&!r(c$)||n[bO]?r("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":r(bk)&&null!=n.moved&&n.moved+.5<r(bk)?"Move "+r(bk)+" spaces first (Run-up).":null:"Only while Flying."}(ot,Qe,{name:tt[af],round:hn,fid:on,mine:dn,moved:Je[ad]?D(Ae,Je[ad]):null,flying:Rt.has(bO),counter:pn})
gn&&e(Je[af]+" cannot use "+tt[af]+" now: "+gn+" Choose another Technique"+be)
const wn=lt("charge-time-limit")&&!pn&&((e,t,n)=>{const a=(e||[])[ag](e=>y(e[cM])===y(t)&&b$!==e.at).pop()
return a&&aD===a.at?a[bh]<n?"ready":"wait":aD})(dn,tt[af],hn)
"wait"===wn&&e(tt[af]+" is charging: it fires on "+Je[af]+"'s next turn"+be)
const yn=y(sn?.[dJ])===y(Je[af])&&!pn&&!d.with?.[ac]&&a8!==Qe[bM]&&O(Mt,Je[af]),kn={}
for(const e of yn?.[aK]||[])"count"===e.kind&&(kn[e[bo]]=e[dG])
const _n=d.pip||(aE===tt[cu]&&(e=>kn[e])(cq)?cq:"Attack"),bn=_n in kn&&_n
var vn,Sn
if(bn&&!kn[_n]&&e(Je[af]+" already attacked this turn"+be),bn&&lt(c_)&&(vn=kn,Sn=yn[aK],!["Attack","Move",cq].every(e=>vn[e]&&vn[e]>=((Sn||[])[bg](t=>t[bo]===e)?.max||1)))&&e(tt[af]+" is Slow: it takes "+Je[af]+"'s whole turn"+be),aD===wn)return await ce(game,Je[af],aD,tt[af],null,bn),$({beat:Je[af]+dj+tt[af],charged:!0,tell_them:Je[af]+dj+tt[af]+" with the Attack action: it fires on their next turn. Nothing rolled or paid yet."})
const xn=lt("team-limit")&&Je[ad]?Kt[ag](e=>e[ad]&&!C(Ae,Je[ad])[a2](t=>j(t,e[ad]))).map(e=>e[af]):[]
xn[ac]&&e(tt[af]+" is Team-Up: an ally of "+Je[af]+" must stand beside "+xn[aB](aM)+be)
const qn=Te(rt?.limits,ck)
if(qn&&Mt&&sn){const n=t(-1,...fn(tt[af]).map(e=>e[bh]))
n>=0&&sn[bh]>n&&sn[bh]-n<=(qn.rank||1)&&e("Nothing was rolled. "+tt[af]+" is on Cooldown: used in round "+n+", ready again in round "+(n+(qn.rank||1)+1)+". Choose another Technique.")}const jn=async()=>(Tt=await scripts.fightRoster({by:$e,land:{who:Je[af],at:Kt[0][af],k:Qe[cM]||0}}),w(Tt[dK]||[0,2,0]),Tt[b0]),Mn="No Rush from "+Je[ad]?.[bi]+" lands beyond "+Kt[0][af]+bw
if(Re(tt,rt)&&!d.rush&&!Ke&&Ae.map?.grid&&Je[ad]?.[bi]&&(pn||!dn[a2](e=>e[bh]===hn&&/rushed t\b/[a0](e.note)))&&await jn()){const e=Mn+" Nothing was used."
return{out_of_reach:!0,notes:[e],tell_them:e}}const Cn=At&&"barrage:"+Z(ln)
Cn&&ze[a2](e=>e[cU]===Cn)&&e(Je[af]+" already used Barrage on this turn.")
const Rn=Ke?0:tt[bs]||0
Ke&&nt&&e("A Final Attack is never an Ultimate"+be),Je[ai]&&Rn>(Qe[bs]||0)&&e(Qe[bN]+cV+(Qe[bs]||0)+" Stamina; "+tt[af]+" costs "+Rn+bw),At&&(!Je[ai]||(Qe[aq]||0)<3)&&e("Barrage requires an attacker with at least 3 Valor.")
const $n=[...new Map((Ut[ac]?Kt[aS](0,Jt)[ag](e=>!e[ad]?.out):Yt).map(e=>[y(e[af]),e])).values()],Tn=$n.map(en)
if(Tn[ac]&&Tn.every(o))return 1===Tn[ac]?{...Tn[0],refused:!0,defender:$n[0][af]}:$({refused:!0,out_of_reach:!0,outcome:null,defender:$n.map(e=>e[af])[aB](aM),notes:Tn[c5](e=>e[di]),tell_them:Tn.map(e=>e[ak])[aB](aI)})
let Fn=0,On="",In=[]
const Nn=[]
if(Mt){const e=(e,t)=>{const n=e[ad]&&X(Mt,e,e[bP]).item(t)
return n?n.body[aS](t[ac]).trim():""},t=e=>x(Be(e)),n=e=>Kt[a2](t=>y(t[af])===e),a=(e,t)=>{Mt[aK]=ne(Mt,e,e=>e[ag](e=>!t[a0](e)))[aK]},r=e(Je,c0),i=Kt[bg](n=>{const a=e(n,c0)
return a&&a!==y(Je[af])&&t(a)}),s=r&&!n(r)&&t(r)?[Je,await Ge(r,null,aj)]:i?[i,await Ge(e(i,c0),null,aj)]:null,o=at?e(Je,"provoked:"):""
if(!pn&&Je[ad]&&Kt[0][ad]&&(In=[Kt[0][ad]][ar](C(Ae,Kt[0][ad]))[ag](e=>!e.out&&S(e)!==S(Je[ad])).map(t=>[t,e({person:t,name:t[af]},"counter:")])[ag](e=>e[1])),s){for(const e of s)a(e[af],/^▲ Duel:/),e!==Je&&e[ai]&&await e[bP][bc]({valor:(e[bP][aq]||0)-2})
Fn=4,Nn[az]("Duel broken: "+s.map(e=>e[af])[aB](b9)+" lose 2 Valor, "+Je[af]+" 4 for breaking it, already written.")}o&&(a(Je[af],/^▼ Provoked:/),!n(o)&&t(o)&&(Fn++,Nn[az]("Provoked: "+Je[af]+" left "+o+" out and loses 1 Valor."))),(s||o)&&await Y(game,Mt)}Je[ai]||(Fn=0)
const Pn=In[ac]&&D(Ae,Je[ad])>.5&&!K(Qe,"teleportation"),An=async e=>(bn&&await Y(game,te(k(await f(game)),Je[af],bn)),$({countered:!0,tell_them:On+aI+e+" The cancelled attack cost no Stamina."}))
for(const[e,t]of In){const n=e===Kt[0][ad],a=n?Kt[0][bP]:(await Ge(e[af],null,aj))[bP],r=K(a,"defensive-clash")
if((await tn(e[af],a,[Je],[Je[af],Kt[0][af]]))[ac])continue
if(!(n||r||Pn&&(K(a,"ranged-interrupt")||K(a,"interrupt-attack")&&j(e,Je[ad]))))continue
let i
if(i=await ee({attacker:e[af],technique:t,defender:Je[af],action_id:(d[ap]||mn)+":counter"}),!i[aR]&&!i.refused){if(await Y(game,ne(k(await f(game)),e[af],e=>e[ag](e=>!/^▲ Counter:/[a0](e)))),On=(n?"Counterattack first: ":e[af]+"'s Counter ("+(r?"Defensive Clash":"Interrupt")+"): ")+i[ak],/hit$/i[a0](i[aU]||"")&&(r||K(a,"clash")))return An("Clash: the Counter hit, so "+Je[af]+"'s attack is cancelled.")
break}}if(On&&((await f(game))[aC][bg](e=>e[af]===Je[af])?.out||Je[ad][aJ]&&!Ke&&xe(await game.playerCharacter())))return An(Je[af]+" is down: their attack never comes.")
if(On&&Tt?.[bi]&&await jn())return An(Mn)
const Dn=[]
let Hn=null
Pe.on=Kt[ac]>1&&!At,Pe.die=null,ie=Kt[ac]>1?[]:null,se=ie&&[]
for(let e=0;e<Kt[ac];e++){const t=Pt,n=Ut[ac]&&e>=Jt,a=e===Jt?0:e-1
if(n&&!/ hit$/i[a0](Dn[a][aU]||"")&&!/\bhit\b/[a0](Dn[a][bF]?.title||"")){Dn[0][ak]+=" The Chain stops after "+Kt[a][af]+bw
break}const r=await Et(Kt[e],At?At[e]:tt[aA]||0,null,n?Kt[a][ad]:null)
if(!t&&Pt&&(Hn=r),r[aj]=r[aj]||Kt[e][af],Dn[az](r),r[bG]){r[ak]+=aI+r[bG]+" stops the Rush with Muscle."
break}}if(ie){const e=ie
ie=null,await me(game,e)}if(se){const e=se
se=null,e[ac]&&await fe(game,await f(game),e,pt)}const zn=Dn[ag](e=>!e[aR]&&!e[cw])
if(zn[ac])for(const e of Dn)e[aR]&&(e[ak]=e[di][0]+" Not hit.")
const En=Je[ai]&&zn[ac]?Rn:0,Wn=!(!At||!zn[ac]),Vn=[],Bn=e=>Vn[az](e),Ln={},Un=lt(bT),Gn=lt("valor-consumption-limit"),Jn=lt("push-limit"),Kn=lt(cZ),Qn=(Wn?3:0)+(Pt?3:0)+Gn+Un+Fn
if(Vn[az](...Nn,...Xt),Tt?.[bi]&&zn[a2](e=>/hit$/i[a0](e[aU]||"")))try{await ge(Je[af],{to:Tt[bi]}),Bn(Je[af]+" rushes "+Tt.n+" square(s) to "+Tt[bi]+bw)}catch(e){if("MOVE_BLOCKED"!==e?.code)throw e
Bn(Je[af]+"'s Rush is not walked: "+e.message)}Un&&Bn("Ultimate Valor: "+Je[af]+cJ+Un+_e),lt("revert-limit")&&(Ln.revert=Qe[bN]),lt("dark-surrender-limit")&&Oe(Qe,"malevolent-entity")&&le(Je[af],[{name:"Malevolent Entity"}],"Dark Surrender")
const Zn=gt[ag](e=>Q[e]).map(e=>Q[e])
Zn[ac]&&zn[ac]&&(Ln.ground={e:Zn,by:Qe[bN],at:zn.map(e=>(Ae[aC][bg](t=>t[af]===e[aj])||{})[bi])[ag](o)},Bn("The spaces it hit are "+Zn[aB](b9)+" for 3 rounds.")),Gn&&Bn("Burns Valor: "+Je[af]+cJ+Gn+_e)
const Xn=lt("falling-limit"),Yn=lt(c$),ea=Rt.has("aim")&&jt&&zn[ac]
Xn&&Bn("Falling: "+Je[af]+" ends up Prone.")
const ta=zn[ac]?H(ot,Qe):0
ta&&Bn("Pays Health: "+Je[af]+cJ+ta+" Health, already written."),Yn&&Bn("Dive: "+Je[af]+" lands."),wt(cY)&&(Jn||Kn)&&Bn((Jn?"Push Only: it pushes":"Pull Only: it pulls")+" the target "+(Jn?"away":"closer")+", never the other way."),ct&&Bn("Off Balance: "+Je[af]+" acts "+ct+" place(s) later next round."),lt(c_)&&(Bn("Slow: this was "+Je[af]+"'s whole turn."),Ln.slow=Je[af])
const na={}
En&&(na[bs]=(Qe[bs]||0)-En),Qn&&(na[aq]=(Qe[aq]||0)-Qn),ta&&Je[ai]?na.hp=(Qe.hp||0)-ta:ta&&Je[ad]&&await ge(Je[ad][af],{details:{hp:(_(Je[ad])??Qe[bv]??0)-ta}})
const aa=zn[ag](e=>e[aA]>0||/hit/[a0](e[bF]?.title||"")),ra=aa[ag](e=>!e._fl)
if(aa[ac]&&wt("drain"))if(a8!==Qe[bM]&&Qe[bv]){const e=t(0,...ra.map(e=>e[aA]||0)),a=Je[ai]?na.hp??Qe.hp??0:_(Je[ad])??Qe[bv],r=t(a,n(Qe[bv],a+e))
Je[ai]?na.hp=r:Je[ad]&&await ge(Je[ad][af],{details:{hp:r}}),Bn(dP+Je[af]+" regains "+(r-a)+" Health"+(Je[ai]||Je[ad]?aY:bw))}else Bn(dP+Je[af]+" has no Health to regain.")
if(wt("sapping-strike"))for(const e of ra)Bn("Sapping: "+e[aj]+" takes "+r((e[aA]||0)/3)+" more at the start of their next 3 turns (no Defense or Resistance).")
if(aa[ac]&&wt("persistent-effect")&&Bn("Persistent: "+tt[af]+" stays on the spaces it hit: at the start of "+Je[af]+"'s next 2 turns it hits everyone there again."),tt.ammunition_required&&zn[ac]){const e=(Qe.techniques||[])[bg](e=>e&&e[ay]&&rt&&(e[ay][am]===rt.$id||e[ay].slug===rt.$slug)),t=e&&e[dQ],n=e=>t&&e&&(e[am]&&t[am]?e[am]===t[am]:(e.slug||e)===(t.slug||t)),a=(Qe[c7]||[])[aS](),r=Je[ai]?a.findIndex(e=>e&&n(e.item)&&(e[cE]??1)>0):-1,i=t&&(t.slug||t)||dQ
r>=0?(a[r]={...a[r],quantity:(a[r][cE]??1)-1},na[c7]=a,Bn("Expendable Ammunition: 1 "+i+" spent ("+a[r][cE]+" left), already written.")):Bn("Expendable Ammunition: lower "+Je[af]+"'s "+i+" by 1 with Change equipment.")}if(lt(cQ)&&zn[ac]&&Je[ai]){const e=(Qe[aq]||0)-Qn
na.hp=Qe.hp>0?0:(Qe.hp||0)-(Qe[aW]||0),na[aq]=e>0?0:e-5,Bn("Final: "+Je[af]+" falls to "+na.hp+" Health and "+na[aq]+_e),Je[ad]&&!Je[ad][aJ]&&await ge(Je[ad][af],{out:a3})}Object.keys(na)[ac]&&await Qe[bc](na)
const ia=(ea||Xn||Yn)&&k(await f(game))
if(ia&&await Y(game,ne(ia,Je[af],e=>e[ag](e=>!(ea&&"▲ Aim"===e||Yn&&/^[▲▼]?\s*flying/i[a0](e)))[ar](Xn&&!e[ah](dk)?[dk]:[]))),zn[ac]){const e=(Je[af]+" used "+tt[af]+" on "+zn.map(e=>e[aj])[aB](aM)+bw)[aS](0,150),t=Dn.map(e=>e[cK])[bg](e=>e&&aU===e.side),n={text:mn,note:e+(t?" ~D"+(t[cC]?"x":"")+t.missed_by+dp+t.hit_for+dp+t[bZ][af]:""),state:cB}
await ye(game,cz,du,(Wn?[n,{text:Cn,state:cB},...ze]:[n,...ze])[aS](0,32))
const a=nt&&(!wt("unerring-attack")||aa[ac])&&k(await f(game))
if(a){const e={text:"R"+(sn&&sn[bh]||1)+aI+Je[af]+aZ+zn[0][aj]+bb+tt[af],state:cB,note:dF},t=(a[aK][bg](e=>dq===e.kind&&e[bo]===N)||{}).items||[]
let n=t[ac]-1
for(;n>=0;n--){const e=/^R(\d+) (.+?) → (.+?): (.+)$/[cT](s(t[n][cU]||""))
if(e&&+e[1]===(sn&&sn[bh]||1)&&y(e[2][a$](/ \+\d+$/,""))===y(Je[af])&&aD!==e[3]&&y(e[4])===y(tt[af]))break}const r=n<0?await re(game,a[aK],e):a[aK].map(e=>dq===e.kind&&e[bo]===N?{...e,items:t.map((e,t)=>t===n?{...e,note:[e.note,dF][ag](o)[aB](aI)}:e)}:e)
await Y(game,{...a,fields:r})}}const sa=Dn[bg](e=>e[cK]),oa=sa?.[cK]||null,la=Je[ad]?.[aJ]&&!/:(counter|final)$|:wild/[a0](d[ap])?Dn[ag]((e,t)=>t<(Bt||d.rush?1:Gt[ac])&&e[aj]===Kt[t][af]&&cy===S(Kt[t][ad])):[]
let ca
if(la[0]){const e=await scripts.sceneBonds({by:$e,request:i({ff:mn,r:la.map(e=>[e[aj],e[aU],e===sa&&oa.id])})}),t=la[0]
w(e[dK]),ca=e.turned,e.said&&(t[ak]+=e.said,t[cx]=(t[cx]||"")+e.card,t[bF]&&(t[bF].health=t[cx]))}const ma=Pt?Pt+" spends Determination (3 Valor, +5): the near miss hits. Say it in table talk.":""
Hn&&ma&&(Hn.determination=ma,Hn[ak]=ma+aI+Hn[ak])
const ua=sn&&function(e,t){const n=e=>t[a2](t=>y(e[af])===y(t[af])||y(e[af])[al](y(t[af])+aI)),a=e=>!e[bP]&&e.of&&(e.of[am]||e.of[af]),r=e[aC][ag](n).map(a)[ag](Boolean)
return e=>n(e)||r[ah](a(e))}(Ae,sn[dl]),da=sn?Ae[aC][ag](e=>!e[aJ]&&"enemy"===e.side&&ua(e)):[],ha=da[ag](e=>!(e.out||Pe.fell[ah](e[af])||(_(e)??1)<=0)),fa=!ca&&Pe.fell[ac]&&da[ac]&&!ha[ac]?"The last enemy is down.":null
fa&&(Dn.at(-1)[ak]=(Dn.at(-1)[ak]||"")+aI+fa)
const pa=Dn.map(e=>{const t=e._fl
return delete e._fl,t}),ga=(e,t)=>pa[t]?a3==pa[t]?a3:0:e[aA]
for(const e of Pe.finals||[]){const t=e[bP],n=(t[dv]||[])[ag](e=>e&&aA===e[cu]&&!1!==e.usable&&!z(t,e[af])).sort((e,t)=>t[dM]-e[dM]||t[cP]-e[cP])
if((await tn(e[ad][af],t,[Je],[Je[af],e[ad][af]]))[ac])continue
const a=y((((t[bj]||{}).card_marks||[])[bg](e=>e[al]("fa:"))||"")[aS](3)),r=n[ag](e=>y(e[af])===a)[ar](n[aS](0,2)),i=t[bj],s=oe[aS](),o=async n=>e[ai]?t[bc]({scene_state:n?Ne(t,b5):i}):ge(e[ad][af],{details:{final:n}})
await o(1)
let l=null,c=!1
le(e[af],ve(t,br)[ag](e=>b5===e[dr]),"falling")
const m=oe[aS]()
for(const t of r){let n
if(n=await ee({attacker:e[af],technique:t[af],defender:Je[af],reach_ok:!0,action_id:(d[ap]||mn)+dp+e[af]+":final"}),oe=m[ar]((n.fired||[])[ag](e=>!m[ah](e))),n.refused&&cS===n[di]?.[0]&&(c=!0),!n[aR]&&!n.refused){l="Final Attack: falling, "+e[af]+" strikes back with "+t[af]+cI+n[ak]
break}}c&&!l&&(await o(0),oe=s,l=cr+e[af]+" holds back (Honor Code)."),Vn[az](l||cr+e[af]+" has no Technique that reaches "+Je[af]+bw)}const wa=Object.keys(Ln)[ac],ya=De[aB](aI)
for(const e of Dn)e.stamina_spent=En,fa&&(e.fight_over=fa),ya&&(e[ak]+=aI+ya),wa&&(e.jobs=Ln)
if(On&&Dn[0]&&(Dn[0][ak]=On+aI+Dn[0][ak]),oa&&(sa.beat.if_paid=aT===oa.side?b4:oa[bZ][a8]?a3:"hit"),1===Dn[ac])return Dn[0][aA]=ga(Dn[0],0),Wn&&(Dn[0][ak]+=" Barrage: 3 Valor spent."),Vn[ac]&&(Dn[0][di]=(Dn[0][di]||[])[ar](Vn),Dn[0][ak]+=aI+Vn[aB](aI)),Dn[0]
const ka=e=>Dn.map(e),_a=ka(e=>e[cx])[ag](o)[aB](aI)||null,ba=Dn[bg](e=>e.near_miss)
return{beat:zn.map(e=>e.beat)[ag](o),attack:ka(e=>e[aU]||e[aj]+(e[cw]?": already out":": out of reach"))[aB](" | "),targets:ka((e,t)=>({defender:e[aj],damage:ga(e,t),outcome:e[cx],out_of_reach:!!e[aR]})),damage:Dn[c1]((e,t,n)=>e+(+ga(t,n)||0),0),outcome:_a,notes:[...new Set(Dn[c5](e=>e[di]||[])[ar](Vn))],stamina_spent:En,barrage_valor_spent:Wn?3:0,fight_over:fa,near_miss:ba?ba[aj]+bb+ba.near_miss:null,valor_offer:oa,valor_spent:null,jobs:Dn[0].jobs,...Dn.at(-1)[bG]?{rush_blocked:Dn.at(-1)[bG]}:{},report:{title:Je[af]+aZ+ka(e=>e[aj])[aB](aM)+bb+aa[ac]+" of "+Dn[ac]+" hit",roll:ka(e=>e[aj]+aI+(e[aR]?"out of reach":e[cw]?"already out":e[bF]?e[bF].roll:e[aU]))[aB](cm),damage:ka((e,t)=>e[aj]+aI+(e[bF]?e[bF][aA]:ga(e,t)))[aB](cm),health:_a,left:ka(e=>e[bF]&&e[bF].left)[ag](o)[aB](cI)||null},tell_them:(At?"Barrage (3 Valor): ":"")+ka(e=>e[ak])[aB](aI)+(En?aI+tt[af]+" cost "+En+" Stamina once.":"")+(Vn[ac]?aI+Vn[aB](aI):"")}})(d,{...p,game,spent:L})
return!pe||"object"!=typeof pe||Array.isArray(pe)?pe:{...pe,spent:L}}(d,p).then(e=>e&&"object"==typeof e&&oe[ac]?{...e,fired:oe}:e)}})

