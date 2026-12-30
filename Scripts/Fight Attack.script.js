// $craft {"referenceId":"01a24267-e7b0-727f-b8a7-ada2c11ade89","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="person",ad="name",af="filter",ag="includes",ah="ownSheet",ai="defender",aj="tell_them",ak="referenceId",al="startsWith",am="skill_files",ao="valor",ap="action_id",aq="concat",ar="rangedReduction",au="intuition",av="total",aw="technique",ax="push",ay="damage",az="charge",aA="weaken",aB="ammunition-limit",aC="whirlwind-attack",aD="standard",aE="join",aF="isPlayer",aG=" ",aH="people",aI="fields",aJ="strength",aK=", ",aL="number",aM="immune",aN="muscle",aO="out_of_reach",aP="slice",aQ="defense",aR="attack",aS="damage_type",aT="health_increment",aU="chance",aV=", already written.",aW="neutral",aX=" → ",aY="some",aZ="replace",a$="grants",a_="test",a0="resistance",a1="down",a2="fileTypeSlug",a3="agility",a4="multiple-targets",a5="attack_roll",a6=" vs ",a7="flunky",a8="specialization",a9=": ",ba="update",bb="ultimate-damage",bc="find",bd="round",bf="square",bg="movement-limit",bh="defense_roll_bonus",bi="distances",bj="label",bk="spaces",bl=" to Defense and Resistance",bm="falls",bo="stamina",bp="flaw_files",bq="max_hp",br="blast-radius",bs="chain-attack",bu=": stopped by the barrier",bv="extra_damage",bw="set-up-limit",bx="report",bz="rush_blocked",bA="penalty",bB="attacker",bC=".",bD="rush-attack",bE="line-attack",bF="high ground",bG="toLowerCase",bH="npc_type",bI="file",bJ="$name",bK="flying",bL="scene_state",bM="aura",bN="'s sweep never hits ",bO="ultimate-valor-limit",bP="split",bQ="critical_health_threshold",bR="character",bS="dexterity",bT="a blow to 0 Health",bU="target",bV="reload",bW="conditions",bX="none",bY=" is ",bZ="resolute",b$="Impaired Evasion",b_="miss",b0="final",b1="grappling-attack",b2="Last player end",b3="bonus",b4=" and ",b5="attribute",b6=")",b7="Critical Health",b8="max_valor",b9="blocked",cb="Ultimates used",cc="ramming-attack",cd="<one of these>",cf="cooldown-limit",cg="barrier",ch="; ",ci="increased-size",cj="Increased Size",ck="Support",cl="fromEntries",cm="core",co="Great Evasion",cp="already_out",cq="outcome",cr="ally",cs="fight",cu="base",cv="done",cw="deathblow",cx=").",cy="quantity",cz="cover",cA="summon",cB="critical hit",cC=". ",cD=" pays ",cE="valor_offer",cF="details",cG="move",cH="active_attributes",cI="ranged",cJ="core_power",cK="final-limit",cL="exec",cM="text",cN=" has ",cO="Sea-Cursed",cP="reposition",cQ="pull-limit",cR="drop-limit",cS="slow-limit",cT="duel:",cU="reduce",cV="stringify",cW="dead",cX="flatMap",cY="variant_modifiers",cZ="inventory",c$="technique_reach",c_="toFixed",c0=" spaces (",c1="technique_cards",c2="weapon_required",c3="defense_roll",c4="ignore_immunity",c5=" charges ",c6="▼ Prone",c7="entries",c8="Fighters",c9="|",db=":",dc="list",dd="does",df="trait_free_mods",dg="targets",dh="receipts",di="technique_view",dj=" (",dk="attack_profile",dl="resolve",dm=" beside ",dp="damage_profile",dq="'s row (",dr="launched",ds="Launched",du="allyfell",dv="ultimate",dw="value",dx="trackers",dy="Effects",dz="current",dA="boolean",dB=" Valor ",dC="notes",dD="3 Valor",dE="Drain: ",dF="ammunition"
const e=e=>{throw new Error(e)},t=Math.max,n=Math.min,a=Math.ceil,r=Math.floor,i=JSON.stringify,s=String,o=Boolean,l={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},c=["strength","agility"],m={fire:"fire",ice:"cold",lightning:"lightning",poison:"poison",wind:"nature",earth:"nature"},u=e=>{const t=/^([A-Z]+)(\d+)/[cL](e&&e[bf]||"")
return t?[t[1][bP]("")[cU]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let d=0
const h=e=>/^f/i[a_](e)?6.56:/^km/i[a_](e)?.002:2
async function f(game){const e=JSON.parse(JSON[cV](await game.currentState.get())),t=e.map&&e.map.grid&&e.map.grid[bf]
return d=t&&t[dw]?h(t.unit):0,e}function p(e,t,n){if(d)return e/d
const a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0,s=i>=2?e/i:1.5
return s>=3.3?e/6.56:s<.2?500*e:e/2}const g={character:"Character",monster:"Monster"},w="Valor combat",y=e=>String(e??"")[bG](),k=e=>(e&&e[dx]||[])[bc](e=>e[ad]===w),_=e=>{const t=e&&e[cF]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cL](n??"")
return aL==typeof n?n:a?+a[1]:null}
function b(e,t){const n=t?.[cF],a=n?.leader,r={}
if(a>0&&a7===e?.[bH]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[bI]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bP](aK))if(t){const[e,n]=t[bP](aG)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[am]=t("Fight skills",e[am]),r[bp]=t("Fight flaws",e[bp]),r[aQ]=n["Fight Defense"]??e[aQ],r[a0]=n["Fight Resistance"]??e[a0],r[cG]=n["Fight Move"]??e[cG],r[bh]=(e[bh]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[ab]?Object.create(e,Object[cl](Object[c7](r).map(([e,t])=>[e,{value:t}]))):e}const v=e=>String(e||"")[bP]("-").map(e=>e[aP](0,1).toUpperCase()+e[aP](1))[aE](aG),S=e=>e?e[aF]?cr:e.side||aW:aW,x=e=>Boolean(e)&&!e.out
function q(e,t){if(!e||!t||e===t||!e[bi])return null
let n=e[bi][t[ad]]
if(aL!=typeof n){const a=Object.keys(e[bi])[bc](e=>y(e)===y(t[ad]))
n=a?e[bi][a]:null}return aL==typeof n?p(n,e,t):null}const j=(e,t)=>{const n=q(e,t)
return null!=n&&n<=1.5},M=(e,t)=>aW===S(t)?[]:e[aH][af](e=>e!==t&&x(e)&&aW!==S(e)&&S(e)!==S(t)),C=(e,t)=>aW===S(t)?[]:e[aH][af](e=>e!==t&&x(e)&&S(e)===S(t)),R=e=>Math[bd](2*e)+" m",T=e=>e[aY](e=>"▼"===e.sign&&"solid"===e.body)
function O(e){return e&&"—"!==String(e).trim()?String(e)[bP](" | ").map(e=>e.trim())[af](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",n=(t?e[aP](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[a_](n),body:y(n[aZ](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function $(e,t){const n=y(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cL](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cL](y(t))||[0,0])[1])
if(n[al]("line")){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[al]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[al]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ag]("area")}
if(n[al]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}const F=(e,t)=>e?.[aI][bc](e=>"records"===e.kind&&c8===e[bj])?.[c7]?.[bc](e=>y(e.ref?.[ad])===y(t))||null
function I(e){for(const t of e[aH])for(const n of e[aH]){const e=t!==n&&t[bi]?t[bi][n[ad]]:null,a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0
if(aL==typeof e&&i>=2)return p(e,t,n)/i}return null}const N="Moves used",P=e=>e?.[bc](e=>"Fight ID"===e[bj])?.[cM]||"legacy"
async function D(game,e){const t=P(e),n=(await pe(game))?.[cs]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}function A(e,t){const n=k(e)?.[aI][bc](e=>b2===e[bj]),[,a,r]=String(n?.[cM]||"")[bP](c9),i=u({square:r}),s=u(t),o=I(e)
return t&&a===t[ad]&&i&&s&&o?Math.hypot(i[0]-s[0],i[1]-s[1])*o:null}const z=(e,t)=>{const n=t=>((e||[])[bc](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bq]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aT]||0)},E=(e,t)=>{const n=e.forms?.[bc](e=>e?.key&&cu!==e.key&&e[ad]&&y(t)[ag](y(e[ad])))
return n&&n.key!==(e.active_form||cu)&&n[ad]},H=e=>Boolean(e&&(e[bI]||e.of)),W=e=>(e&&e[am]||[])[aY](e=>e&&"expanded-reach"===e.key)
async function V(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}const B=new WeakMap,L=(e,t)=>((e,t)=>(e.terrain[bc](e=>(e=>"impassable"===e.kind||b9===e.movement)(e)&&(e=>{let t=B.get(e)
if(!t){B.set(e,t=new Set)
for(const n of e.squares||[]){const[e,a=e]=n[bP](db).map(e=>u({square:e}))
for(let n=e[0];n<=a[0];n++)for(let r=e[1];r<=a[1];r++)t.add(n+","+r)}}return t})(e).has(t[0]+","+t[1]))||{})[ad])(e,t),U=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),G=(e,t)=>/damage/[a_](t)&&(e&&e[am]||[])[aY](e=>e&&[e.key,e[a8]][aY](e=>"advancedarmament"===y(e)[aZ](/\W/g,""))),J=(e,t)=>(e&&e[am]||[])[aY](e=>e&&[e.key,e[a8]][aY](e=>y(e)[aZ](/\W/g,"")===t[aZ](/-/g,""))),K={drenching:"wet",electrifying:"electrified","frost-over":"icy",ignite:"aflame","volatile-coating":"flammable"}
function Q(e){const t=i(e)
let n=2166136261
for(let e=0;e<t[ab];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return(n>>>0).toString(36)}function Z(e,t,n){const a=F(e,t[ad]),r=O((e=>{const t=e&&e[aI][bc](e=>cM===e.kind&&dy===e[bj])
return t?t[cM]:""})(a)),i=[]
if(t[ah]&&n)for(const e of n[bW]||[])a&&/ \(fight\)$/i[a_](e)||i[ax](y(e).trim())
if(t[ac]?.[cF]?.[bW])for(const e of s(t[ac][cF][bW])[bP](","))i[ax](y(e).trim())
const l=t[ah]&&n?(n.temporary_effects||[]).map(e=>y(e.source))[af](o):[],c=r[af](e=>e.sign&&e.body[ag](db)&&!(e.timed&&n?.timed)&&!l[aY](t=>e.body[al](t+db))),m=e=>r[bc](t=>t.body[al](e))||null
return{row:a,pending:c,item:m,solid:T(r),has:e=>!!m(e)||i[aY](t=>t[al](e))}}function X(game,{name:e,...t}){return game.currentState.update({trackers:{[w]:t}})}const Y=(e,t,n)=>({...e,fields:e[aI].map(e=>c8!==e[bj]?e:{...e,entries:(e[c7]||[]).map(e=>e.ref&&y(e.ref[ad])===y(t)?{...e,fields:e[aI].map(n)}:e)})}),ee=(e,n,a)=>Y(e,n,e=>e[bj]===a?{...e,value:t(0,(e[dw]||0)-1)}:e)
function te(e,t,n){return Y(e,t,e=>{if(cM!==e.kind||dy!==e[bj])return e
const t=n(O(e[cM]).map(e=>e.raw))
return{...e,text:t[ab]?t[aE](" | "):"—"}})}function ne(e){return aL!=typeof e?0:e<=-5?-2:e<0?-1:e>=10?1:0}async function ae(game,e,t){const n=e[bc](e=>e[bj]===N)||e[bc](e=>cb===e[bj]),a=(n?.items||[])[aq](t)
if(a[ab]>16){const{id:t,rows:n}=await D(game,e),r=a.splice(0,a[ab]-16)
await we(game,cs,"moves",{id:t,rows:n[aq](r)})}const r={kind:dc,label:N,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}let re=null,ie=null,se=[]
const oe=(e,t,n)=>{for(const a of t||[])se[ag](e+c9+a[ad]+c9+n)||se[ax](e+c9+a[ad]+c9+n)}
async function le(game,e,t,n,a,r){re?re[ax]([e,t,n,a,r]):await ce(game,[[e,t,n,a,r]])}async function ce(game,e){const t=await f(game),n=k(t)
if(!n||!e[ab])return
const a=await game.currentState.turnOrder()
let r=a?.[dz]&&y(a[dz])
const i=e.map(([e,t,n,i])=>(i=[i,r&&r===y(s(e)[aZ](/ \+\d+$/,""))&&az!==t?(r=null,"t"):""][af](o)[aE](aG),{text:"R"+(a&&a[bd]||1)+aG+e+aX+t+a9+n,state:cv,...i?{note:i}:{}})),l=e[bc](e=>e[4]),c={...n,fields:await ae(game,n[aI],i)}
await X(game,l?ee(c,l[0],l[4]):c)}const me=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],ue=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[a_](e)
function de(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[bP](/(?<=\.)\s+/),o=s[aY](e=>/^hit normally by/i[a_](e)&&ue(e,t))
for(const e of s){const s=e[bG](),l=s[bP](db)[0]
s[al]("immune to")&&(s[al]("immune to all")||ue(l,t))&&(o?r.counter=!0:n&&!s[ag]("even from haki")||(r[aM]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cL](s),m=s[al]("strong against")?b3:s[al]("weak against")?bA:""
c&&c[3]?c[3]===t&&i("+"===c[1]?b3:bA,c[2]):c&&m&&(l[ag]("all attacks")||ue(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cL](s)
u&&a&&i(ar,u[1]),s[ag]("halve every damage increment")&&(r.halve=!0)}return r}async function he(game,e,t,n){const a=k(e),r=[][aq](t||[]),i={},s=a&&r[ab]&&await ye(game,"Promoted")||{},o=r[ab]?r[af](e=>!s[e])[ab]:1
if(a){const{name:e,...t}=a
i[dx]={[w]:{...t,fields:a[aI].map(e=>"count"===e.kind&&"Flunkies standing"===e[bj]?{...e,value:Math.max(0,(e[dw]||0)-o)}:e)}}}return r[ab]&&(i[aH]=Object[cl](r.map(e=>[e,{out:n?cW:a1}]))),(i[dx]||i[aH])&&await game.currentState.update(i),a}const fe="Script Memory",pe=async(game,e)=>await game.files(fe).get(fe)||(e?await game.files(fe).create({name:fe,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),ge=async(game,e,t)=>{const n=await pe(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[cV](a))}
async function we(game,e,t,n){const a=await pe(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[ba]({[e]:r})}const ye=(game,e)=>ge(game,"marks",e),ke=" Valor, already written.",_e=". Nothing was rolled.",be=(e,t)=>(e&&e[am]||[])[aq](e&&e[bp]||[])[cX](e=>(e&&e.tr||[])[af](e=>e&&e.when===t).map(t=>({does:t[dd],n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ad]||e.key||"a Skill",crit:!!t.only_critical}))),ve=e=>e&&(e[ao]||0)>=2&&be(e,bm)[aY](e=>"stand"===e[dd])?-(e[aT]||Math.ceil((e[bq]||0)/5)):0,Se=e=>!!e&&aL==typeof e.hp&&e.hp<=ve(e),xe=e=>!!e&&!Se(e)&&(e.hp||0)<=(e[bQ]||0),qe=e=>xe(e)?be(e,"critical"):[],je=(e,t)=>e[af](e=>e[dd]===t)[cU]((e,t)=>e+t.n,0),Me=e=>(e&&(e.effective_flaws||e.flaws)||[])[aY](e=>/honor-code/[a_](e.flaw&&e.flaw.slug||e.slug||"")&&/wom[ae]n|female|lad(y|ies)/i[a_](e[a8]||""))
async function Ce(game,e){const t=(await pe(game)||{}).marks?.Promoted||{},n={},a=new Set
for(const a of e)if(a){const e=!a[bI]&&t[a[ad]]?.id,r=a[bI]||a.of,i=e?"NPC":{character:"Character",npc:"NPC",monster:"Monster"}[r?.[a2]],s=e||r?.[ak]||r?.[ad]
i&&s&&((n[i]||={})[s]||=[])[ax](a[ad])}for(const e of Object.keys(n)){const t=Object.keys(n[e])[aP](0,12);(await game.files(e).getMany(t)).forEach((r,i)=>{if("Female"===r?.gender)for(const r of n[e][t[i]])a.add(r)})}return a}const Re=(e,t,n=[...t?.modifiers||[],...t?.[cY]||[]].map(e=>e.key||e))=>n[ag](bD)||!n[ag](cc)&&(e?.[df]||[])[aY](e=>bD===(e.key||e)),Te="f5x"
async function Oe(game,e="Run Fight."){throw new Error((await pe(game))?.[cs]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}async function $e(e,t){const n=await scripts.fightMoves({by:Te,timed:JSON[cV](t)})
return n.spent.forEach((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Internal to Fight. Never run it.",input:{by:{type:"string",optional:true},attacker:{type:"string",optional:true},attacker_name:{type:"string",optional:true},attack:{type:"object",optional:true},technique:{type:"string",optional:true},defender:{type:"string",optional:true},defender_name:{type:"string",optional:true},defense:{type:"string",enum:["standard","dodge","resolute","muscle","aura","intuition"],default:"standard"},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},reach_ok:{type:"boolean",optional:true},extra_move:{type:"boolean",optional:true},ranged:{type:"boolean",optional:true},haki:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true},with:{type:"array",optional:true,items:{type:"string"}},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}},spare:{type:"array",optional:true,items:{type:"string"}},saved:{type:"boolean",optional:true},rush:{type:"boolean",optional:true},find_rush:{type:"boolean",optional:true},deathblow:{type:"boolean",optional:true},action_id:{type:"string",optional:true},pip:{type:"string",optional:true},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3}},async run(d,p){if(d.by!==Te){const e=d[aR]||d,t=Object[cl]([bB,aw,ai,dg,"leaps",cw][af](t=>e[t]).map(t=>[t,e[t]]))
return Oe(p.game,"Nothing was rolled. Run Fight with this attack"+(t[aw]?a9+i({attack:t}):bC))}return async function(d,p){if(d.by!==Te)return Oe(p.game)
const w=p.game,T=w.currentState,B=[0,0,0],Y=new Map,game={currentState:{get:()=>T.get(),turnOrder:()=>T.turnOrder(),update:(...e)=>(B[0]++,T[ba](...e))},files:e=>{const t=w.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+c9+(n[ak]||n.slug||n[ad]||n),i=r&&Y.get(r)
if(i)return i
B[1]++
const s=await t.get(n,a)
return r&&s&&Y.set(r,s),s},getMany:(e,...n)=>(B[1]+=(e||[])[ab]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(B[2]++,w.roll(...e)),playerCharacter:async()=>{const e=Y.get("pc")||(B[1]++,await w.playerCharacter())
return e&&Y.set("pc",e),e},currentLocation:()=>(B[1]+=2,w.currentLocation()),get currentTurn(){return w.currentTurn}},fe=await(async(d,{game,spent:p})=>{const w=e=>e.forEach((e,t)=>{p[t]=(p[t]||0)+e}),T=e=>({attack:null,damage:0,stamina_spent:0,...e}),B=e=>e[ad]+" is already "+e[ac].out,Y=async e=>{try{return await fe(e)}catch(e){if(e?.code)throw e
return{tell_them:"it could not run ("+e.message+cx}}},fe=async e=>{let t=[4,14,3]
try{const n=await scripts.fightAttack({by:Te,extra_move:!0,...e})
return t=n.spent||t,n}finally{w(t)}}
re=ie=null,se=[]
const pe=(e,t)=>game.currentState.update({people:{[e]:t}}),ye=async()=>{const e=await f(game),t=k(e)
if(t)for(const n of e[aH])!n[bI]||cr!==n.side||n[aF]||n.out||F(t,n[ad])||(n.out="watching")
return e},Oe=(e,t)=>e?.[bc](e=>e?.key===t),Fe=(e,t)=>!!Oe(e?.[bp],t),Ie=e=>e?.[bL]?.overdrives_used||[],Ne=(e,t)=>({...e[bL],overdrives_used:Ie(e)[aq](t)}),Pe={on:!1,die:null,fell:[]},De=await ye()
s(d[ap]||"")[ab]>140&&(d={...d,action_id:"h"+Q([d[ap]])})
const Ae=[]
d.with?.[ab]>7&&(Ae[ax]("Only the first 7 in with counted; left out: "+d.with[aP](7)[aE](aK)+bC),d={...d,with:d.with[aP](0,7)}),d[bB]||(d={...d,attacker:(await game.currentState.turnOrder())?.current}),d[bB]||e("No fight turn is open: run Fight with attack {attacker: <their name>, technique: "+d[aw]+", defender: "+d[ai]+"}.")
const ze=(e,t)=>{const a=(e,t)=>{e=y(e),t=y(t)
const a=Array.from({length:t[ab]+1},(e,t)=>t)
for(let r=1;r<=e[ab];r++){let i=a[0]
a[0]=r
for(let s=1;s<=t[ab];s++){const o=a[s]
a[s]=n(a[s]+1,a[s-1]+1,i+(e[r-1]===t[s-1]?0:1)),i=o}}return a[t[ab]]},r=e[aP]().sort((e,n)=>a(e,t)-a(n,t))[0]
return r&&a(r,t)<=s(t)[ab]/2?r:""},Ee=await ge(game,cs,dh)||[],He=e=>{const t=Ee[bc](t=>t[cM]===e)
return t?{duplicate:!0,stamina_spent:0,tell_them:t.note+" This attack was already applied."}:null},We=d[ap]&&"id:"+d[ap],Ve=We&&He(We)
if(Ve)return Ve
const Be=e=>{const t=y(e),n=e=>y(e[ad])[aZ](/ \d+$/,"")===t
return De[aH][bc](e=>y(e[ad])===t)||De[aH][bc](e=>n(e)&&!e.out)||De[aH][bc](n)},Le=async e=>await game.files("Character").get(e)||await game.files("Monster").get(e),Ue=async e=>e&&g[e[a2]]?game.files(g[e[a2]]).get(e):null,Ge=async(t,n,a)=>{const r=n&&Be(n)||Be(t)||null
let i=null
if(r?.[bI]&&(i=await Ue(r[bI])),!i&&r?.of&&(i=await Ue(r.of)||r.of[ad]&&await Le(r.of[ad])),i||(i=await Le(t)),!i){const n=De[aH][af](e=>!e.out&&(e[bI]||e.of)).map(e=>e[ad])
e("No Character or Monster called "+t+" (the "+a+cx+(n[ab]?" Run Fight again with attack "+a+a9+(ze(n,t)||cd)+". In the scene: "+n[aP](0,8)[aE](aK)+bC:""))}const s=r?!r[bI]:!!n&&y(n)!==y(i[bJ])
return{file:b(i,r),person:r,name:r?r[ad]:n||i[bJ],ownSheet:bR===i.$fileTypeSlug&&!s}},Je=await Ge(d[bB],d.attacker_name,bB),Ke=/:final$/[a_](d[ap]||"")
!Ke&&Je[ac]&&Je[ac].out&&e(Je[ad]+bY+Je[ac].out+" and cannot attack"+_e)
const Qe=Je[bI],Ze=Qe.equipped?.weapon
if(Ze&&(Ze.$id||Ze[ak]||Ze.$slug||Ze.slug)){const t=[Ze.$id,Ze[ak]][af](o),n=[Ze.$slug,Ze.slug][af](o),a=e=>!!e&&(e===Ze||[e.$id,e[ak]][af](o)[aY](e=>t[ag](e))||[e.$slug,e.slug][af](o)[aY](e=>n[ag](e)));(Qe[cZ]||[])[aY](e=>a(e&&e.item)&&(e[cy]||0)>0)||e(Qe[bJ]+"'s equipped weapon is not in their inventory: clear it with Change equipment"+_e)}const Xe=y(d[aw])
Xe||e("Run Fight again with attack technique set to a known attack.")
const Ye=Qe[di]||[],et=e=>/damage|weaken/[a_](e[cm])
let tt=((e,t,n,a=y(t).trim(),r=e=>y(e[ad])[aZ](/\s*\(.*\)$/,""))=>{for(const i of[e[af](n),e])for(const e of[e=>y(e.key)===a||y(e[ad])===a,e=>r(e)===a,e=>r(e)[bP](a9).pop()===a,e=>(aG+y(e[ad])+"| "+r(e)+c9)[ag](aG+a+c9)]){const n=a?i[af](e)[af]((e,t,n)=>n.findIndex(t=>y(t[ad])===y(e[ad]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ad])[aE](b4)+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}})(Ye,d[aw],et)
if(!tt&&/^basic[- ]strike$/[a_](Xe)&&(tt=function(e){const t=e.attacks||{},n=(t[aJ]||0)>=(t[a3]||0)?aJ:a3
return{key:"basic-strike",name:"Basic Strike",core:ay,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cH]||{})[a3===n?bS:aN]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(Qe)),!tt){const t=Ye[af](et).map(e=>e[ad])
e(Qe[bJ]+" has no Technique "+d[aw]+bC+(t[ab]?" Run Fight again with attack technique: "+(ze(t,d[aw])||cd)+". Attacks: "+t[aE](aK)+bC:""))}!1===tt.usable&&e(tt[ad]+" can't be used now (weapon, ammunition or synchronization not ready).")
{const t=E(Qe,tt[ad])
t&&e(Qe[bJ]+" is not in "+t+" form. Run Transform with character "+Qe[bJ]+" and form "+t+", then attack again.")}const nt=bb===tt[cm],at=ay===tt[cm]||nt
at||aA===tt[cm]||e(tt[ad]+" is a "+(tt[cm]||"support")+" Technique, not an attack (a Boost, Healing or Barrier: run Fight with boost).")
let rt=null
try{rt=await game.files("Technique").get(tt[ad])}catch(e){rt=null}const it=rt?.modifiers||[],st=rt?.[cY]||[],ot=Ke?[]:(rt?.limits||[])[aq](rt?.variant_limits||[]),lt=e=>Oe(ot,e)?.rank||0,ct=lt("initiative-limit"),mt=lt(cf),ut=[ct&&"ob"+ct,mt&&"cd"+mt,lt(aB)&&"am"][af](o)[aE](aG)||null,dt=lt("temporary-limit")?2:3,ht=Oe(Qe[c$],tt.key),ft=!!Oe(ot,"mercy-limit"),pt=!0===d[cw]&&at&&!ft,gt=[...it.map(e=>e.key),...tt[df]||[],...st.map(e=>e.key)],wt=e=>gt[ag](e)
if(d.find_rush&&!d.rush&&Re(tt,rt))return{rush:1,technique:tt[ad]}
const yt=G(Qe,tt[cm]),kt=(_t=Qe,bt=tt[cm],vt=gt,G(_t,bt)||/damage/[a_](bt)&&vt[ag]("phasing-attack"))
var _t,bt,vt
const St=(xt=Qe,qt=(ht?$(ht.reach,ht.radius):null)||function(e,t,n){if("boost"===n||"transformation"===n||"healing"===n||cg===n)return null
const a=t=>{const n=(e||[])[bc](e=>e.key===t)
return n?n.rank||1:0},r=a3===t||"spirit"===t?1:aJ===t?-1:0,i=a(bE),s=a(br),o=a("ranged-technique")
return i?{spaces:(aJ===t||a3===t?2*i:3*i+("spirit"!==t||ay!==n&&bb!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aC)>0}:{spaces:1,ranged:!1,area:[aC,a4,bD,bs][aY](e=>a(e)>0)}}(it,y(tt[b5]||aJ),tt[cm]),qt&&!qt[cI]&&qt[bk]<=1&&W(xt)?{...qt,spaces:2}:qt)
var xt,qt
const jt=dA==typeof d[cI]?d[cI]:!(!St||!St[cI]),Mt=k(De)||null,Ct=async(e,t,n)=>{const a=Z(e,t,n),r=a.pending[ab]&&await $e(p,{parse:a.pending}),i=n.timed||{}
return a[a$]={move:0,defense:0,resistance:0,physical:0,energy:0,defense_roll:0,...r.sum},a[a$].physical+=i["Fight physical damage"]||0,a[a$].energy+=i["Fight energy damage"]||0,a[a$][a5]=(a[a$][a5]||0)+(i["Fight attack rolls"]||0),a.named=r.named||[],a},Rt=await Ct(Mt,Je,Qe)
let Tt,Ot
const $t=(Qe[cG]||0)+Rt[a$][cG],Ft=$t+je(be(Qe,cG),"swift"),It=Je[ac]&&function(e,t,n,a,r){const[,i,s,,o]=(k(e)?.[aI]?.[bc](e=>b2===e[bj])?.[cM]||"")[bP](c9),l=u({square:s}),c=u(t),m=l&&c&&(r?(e=>{const t=e.map&&e.map.grid&&e.map.grid[bf]
return t&&t[dw]?t[dw]/h(t.unit):I(e)})(e):I(e))
if(!m||t.out||i!==t[ad])return null
const d=(r?((e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)})(r,l,c):Math.hypot(l[0]-c[0],l[1]-c[1]))*m,f=Math.max(0,n)*(a?2:1)+(+o||0)
if(d<=f+.75)return null
const p=Math.floor(f/m)
return"Nothing was changed. "+t[ad]+" moved "+d[c_](1)+" spaces this turn ("+s+" to "+t[bf]+"); their Move is "+f+dj+p+" squares). Put them within "+p+" squares of "+s+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(De,Je[ac],Ft,!0===d.extra_move,Je[ac][bf]?await(Tt=V(game,De)):null)
if(It)return T({refused:!0,moved_too_far:!0,notes:[It],tell_them:It})
const Nt=Je
let Pt=null
const Dt=d.barrage?.[ab]?d.barrage:null,At=Dt?3:0,zt=()=>!Pt&&Je[ah]&&(Qe[ao]||0)-At>=3&&!(Je[ac]&&(Je[ac][aF]||cr===Je[ac].side))&&("master"===Qe[bH]||["boss","saga-boss","legend"][ag](s(Qe.threat_rank||""))),Et=(e,n,r,i,s)=>{if(null==s||!St||!0===d.reach_ok||r.has("held")||r.has("immobilized, held by "+y(e[ad])))return null
const o=lt("landbound-limit"),l=((e,t,n,a,r=n?.[cI])=>t.has(bK)&&!e.has(bK)&&(a||!r&&!n?.area))(Rt,r,St,o,jt),c=lt("minimum-range-limit")
if(c&&s<=c+.01){const t=n[ad]+bY+s[c_](1)+" spaces from "+e[ad]+": too close for "+tt[ad]+" (Minimum Range "+c+cx
return T({out_of_reach:!0,too_close:!0,outcome:null,notes:[t],near_miss:null,tell_them:t+" Move away first or choose another Technique"+_e})}if(l||s>St[bk]+.5){const r=t(0,$t),m=M(i,e[ac])[af](t=>{const n=q(e[ac],t)
return null!=n&&n<=St[bk]+.5&&!(c&&n<=c+.01)}).map(e=>e[ad]),u=(Qe[c$]||[]).map(e=>({r:$(e.reach,e.radius),t:Oe(Ye,e.key)}))[af](e=>e.r&&e.t&&e.t.key!==tt.key&&!1!==e.t.usable&&[ay,aA,bb][ag](e.t[cm])&&s<=e.r[bk]+.5).map(e=>e.t[ad]),d=l?o?n[ad]+" is Flying and "+tt[ad]+" is Landbound: from the ground it cannot reach a flyer.":n[ad]+" is Flying: from the ground only a ranged, line or blast Technique reaches them.":n[ad]+bY+s[c_](1)+c0+R(s)+") from "+e[ad]+ch+tt[ad]+" reaches "+(St[bk]<=1?"only someone beside them":St[bk]+c0+R(St[bk])+b6)+bC,h=t(1,a(s-St[bk])),f="Not rolled. "+e[ad]+(l?" needs another Technique or another target.":h<=r?" must close "+h+" space(s) ("+R(h)+") toward "+n[ad]+" with their Move first.":" cannot close "+h+" spaces this turn (Move "+r+"). They move closer and attack nobody"+(m[ab]?", or attack someone in reach: "+m[aE](aK):"")+bC)
return T({out_of_reach:!0,who:e[ac][ad],at:n[ac][ad],moveLimit:Ft,gap:!l&&h<=r?h:null,closer:!l&&h>r&&r?r:null,outcome:null,notes:[d],in_reach:m,other_techniques_that_reach:u,near_miss:null,tell_them:d+aG+f})}return null},Ht=async(e,i,h,f)=>{const g=await ye(),w=e=>e[ac]?{...e,person:g[aH][bc](t=>t[ad]===e[ac][ad])||e[ac]}:e,b=w(Nt),x=w(e),R=k(g)||null,$=x[bI],F=$[bH]||"normal",I=a7===F
if(x[ac]&&x[ac].out)return T({already_out:!0,defender:x[ad],notes:[B(x)+bC],tell_them:B(x)+bC})
const N=await Ct(R,x,$),P=q(f||b[ac],x[ac]),D=h?null:Et(b,x,N,g,P)
if(D)return D
let A=null
{const e=Rt.item(cg),t=h||kt||null!=P&&P<=1.5?null:N.item(cg)||(e&&!/selective/[a_](e.body)?e:null)
if(t&&R){const n=t===e?b[ad]:x[ad],a=+(/barrier (\d+)/[cL](t.body)||[0,1])[1],r=tt[cJ]||1,i=await game.roll("1d10+"+r,{reason:tt[ad]+" against the barrier around "+n,kind:aU}),s=await game.roll("1d10+"+a,{reason:"the barrier around "+n+" (Core Power "+a+b6,kind:aU}),o=te(R,n,e=>e[af](e=>e!==t.raw))
if(await X(game,o),R[aI]=o[aI],A="The barrier around "+n+" breaks ("+i[av]+a6+s[av]+"): "+tt[ad]+(i[av]>=s[av]?" goes through.":" stops there and does nothing."),i[av]<s[av])return await le(game,b[ad],x[ad],tt[ad],ut,yn),{beat:{by:b[ad],move:tt[ad],at:x[ad],result:"stopped by breaking barrier around "+n},attack:b[ad]+aG+tt[ad]+bu,damage:0,outcome:null,notes:[A],left_behind:[],stamina_spent:0,near_miss:null,valor_offer:null,valor_spent:null,report:{title:b[ad]+aX+x[ad]+bu,roll:i[av]+a6+s[av]+" (Core Power)",damage:bX,health:null,counted:null,left:null},tell_them:A}}}const z=y(tt[b5]||aJ),E=c[ag](z)
let H=function(e,t){if(t[aS]&&bX!==t[aS])return y(t[aS])
const n=(e[c1]||[])[bc](e=>e.key===t.key)
if(n&&n[aS]&&bX!==n[aS])return y(n[aS])
const a=y(e[dk])
return me[bc](e=>ue(a,e))||"crush"}(Qe,tt)
const G=s(Qe[dk]||""),K=Oe(Qe[c1],tt.key)||{},Q=/^weapon \(.*?\)+:\s*([a-z]+)/i[cL](G),Y=Q?Q[1][bG]():null,ee=!!Y&&(!0===tt[c2]||E&&H===Y),ae=!0===tt.haki||!0===K.haki||J(Qe,"conquerors-coating")||function(e,t,n,a,r){const i=String(e||"")[bG](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cL](i),o=s?s[1]:null,l=!!o&&(t&&!0===t[c2]||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[a_](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[a_](i)&&!l&&n&&!a}(G,tt,E,jt,H),re=dA==typeof d.haki?d.haki:ae,se=ee&&/seastone/i[a_](G),ce=ee&&/critical hit with this weapon needs a margin of (\d+)/i[a_](G)?+/needs a margin of (\d+)/i[cL](G)[1]:10,fe=ee&&/critical hit deals 1 extra damage increment/i[a_](G),ge=$[cH]||{},we=[aN,bS,au,bM][bc](e=>wt({muscle:"muscular",dexterity:"dexterous",intuition:"intuitive",aura:bM}[e]+"-strike"))||l[z]||aN
let ke=we,_e=0,Se=0
const Me={dodge:bS,muscle:aN,aura:bM,resolute:dl,intuition:au}
let Ce=!h&&Me[d[aQ]]?d[aQ]:aD
const Re=[]
aD!==Ce&&Me[Ce]===ke&&(Re[ax](v(Ce)+" against a matching attack is the standard defense"),Ce=aD)
const De=($[ao]||0)>=2,Ae=($.sources||[])[aY](e=>["observation-haki","mantra"][ag](y(e?.slug||e)))
aD===Ce||aA!==tt[cm]||Ae&&au===Ce||(ke=Me[Ce],_e=bZ===Ce&&De?0:-1,_e&&Re[ax]("-1 defense: "+ke+" in place of "+we+" against a Weaken"),Ce="weaken-substitute")
const ze=e=>{Re[ax](e+": standard defense used"),Ce=aD}
bZ!==Ce||De||ze("Resolute Defense needs Valor 2 ("+$[bJ]+cN+($[ao]||0)+b6)
const Ee=[2,4,6,8,10,12][n(5,r(t(0,(Qe.level||1)-1)/5))],He=Ee*(1+new Set((d.with||[]).map(y)[af](e=>e!==y(b[ad]))).size)
bM===Ce&&x[ah]&&($[bo]||0)<He&&ze("Aura Deflect needs "+He+" Stamina ("+$[bJ]+cN+($[bo]||0)+b6),au!==Ce||Ae||ze("Intuition against a Damage attack needs Observation Haki")
const We="Observation Haki: defends with Intuition"
au===Ce?(ke=au,Ce=aD,Re[ax](We)):Ae&&aD===Ce&&aA!==tt[cm]&&(ge[au]||0)>(ge[ke]||0)&&(Re[ax](We+" (higher than "+ke+b6),ke=au),aN===Ce&&E&&ze("Muscle Guard works only against Spirit or Mind attacks"),"dodge"!==Ce&&aN!==Ce&&bZ!==Ce||(ke=Me[Ce]),bM===Ce&&(ke=bM,Se=Ee)
const Ve=[]
let Le=0,Je=0
const Ke=(e,t,n)=>{t&&(e?Le+=t:Je+=t,Ve[ax]((t>0?"+":"")+t+(e?" attack: ":" defense: ")+n))}
if(b[ac]&&x[ac]){const e=C(g,b[ac])[af](e=>e!==x[ac]&&j(e,x[ac]))
if(e[ab]&&Ke(1,n(2,e[ab]),"flanked, "+e[aP](0,3).map(e=>e[ad])[aE](b4)+dm+x[ad]),J(Qe,"team-tactics")&&j(b[ac],x[ac])&&e[aY](e=>!j(e,b[ac]))&&Ke(1,1,"Team Tactics"),jt&&!j(b[ac],x[ac])){const e=[]
for(const t of M(g,b[ac])[af](e=>j(b[ac],e))[aq](W($)&&null!=P&&P<=2.5?[x[ac]]:[]))Fe(await Ue(t[bI]||t.of),"unthreatening")||e[ax](t)
e[ab]&&Ke(1,-1,"pressed, "+e[0][ad]+" is beside "+b[ad])}}!0!==d.high_ground&&!Rt.has(bF)||!jt||N.has(bF)||Ke(1,1,bF),Rt.has("aim")&&jt&&(P??0)>=4.5&&Ke(1,2,"Called Shot"),y(Qe.crew_order)===y(an+"|attack:"+x[ad]+"|co")&&Ke(1,1,"Captain's Orders"),(!0===d.dark||N.has("darkness")||N.has("in darkness"))&&Ke(1,-1,"target in darkness"),Rt.has("shaken")&&Ke(1,-1,"attacker Shaken"),"master"===(Qe[bH]||"normal")&&Ke(1,1,"Master"),Ke(1,Rt[a$][a5]||(Fe(Qe,"impaired-accuracy")?-1:0),Rt[a$][a5]>0?"Great Accuracy":"Impaired Accuracy")
const Ze=!kt&&b[ac]&&x[ac]&&function(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math.hypot(n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[bd](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&L(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[aY](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[aY]((e,t,n)=>t&&U(a,r,n[t-1])*U(a,r,e)<=0&&U(n[t-1],e,a)*U(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}(await(Tt=Tt||V(game,g)),u(b[ac]),u(x[ac])),Xe=(Ye=Ze,et=N,nt=!0===d[cz],Ye?"behind "+Ye:nt||et.has(cz)||et.has("in cover")?cz:"")
var Ye,et,nt;((e,t)=>e&&!t?2:0)(Xe,kt)&&Ke(0,2,Xe)
const st=(e,t)=>e[ah]||!e[ac]?t:((e,t)=>e?Object.create(e,{hp:{value:t??(e[bq]||0)},valor:{value:0}}):e)(t,_(e[ac])),ot=b[ah]||b[ac]?qe(st(b,Qe)):[],ct=x[ah]||x[ac]?qe(st(x,$)):[],mt=je(ot,"attack_score")
oe(b[ad],ot,b7),oe(x[ad],ct,b7)
for(const e of ot)a5===e[dd]&&e.n&&Ke(1,e.n,e[ad])
for(const e of ct)c3===e[dd]&&e.n&&Ke(0,e.n,"defender "+e[ad])
let ht=0
lt(cK)&&Ke(1,5,"Final"),N.has("prone")&&Ke(0,-1,"defender Prone"),N.has("shaken")&&Ke(0,-1,"defender Shaken"),N.has("surprised")&&Ke(0,-2,"defender Surprised")
const gt=(e,t)=>(t.has("underwater")||t.has("seastone"))&&Fe(e,"sea-cursed")
gt(Qe,Rt)&&Ke(1,-2,cO),gt($,N)&&Ke(0,-2,cO),N.has("vessel broken")&&Ke(0,-2,"Vessel broken")
const _t=N.item("defending")
_t&&Ke(0,_t.body[ag]("slow")?2:1,"Defending")
const bt=e=>N.named[aY](t=>t[al](e)),vt=x[ah]||$.timed?($[bh]||0)-(bt(co)&&J($,"great-evasion")?1:0)+(bt(b$)&&Fe($,"impaired-evasion")?1:0):0,xt=t(-1,n(1,N[a$][c3]+vt))
Ke(0,xt,xt>0?co:b$)
const qt=e=>n(3,(e&&e[am]||[])[af](e=>e&&ci===e.key)[cU]((e,t)=>e+(t.rank||1),0))
Ke(1,qt(Qe),cj),Ke(0,-qt($),cj)
const Mt={strength:"feeble",agility:"uncoordinated",mind:"oblivious",spirit:"weak-aura"}[z]
x[ah]&&at&&Mt&&Fe($,Mt)&&Ke(0,-1,v(Mt))
const $t=E!==wt("damage-shift"),Ft=((aA===tt[cm]||wt("debilitating-strike"))&&rt?.flaw_grants||[]).map(e=>v(e.flaw?.slug||e.flaw)+aG+(e.rank||1)),It=at&&Ft[ab]?(await $e(p,{parse:O("▼ x: "+Ft[aE](aK))})).sum:{},Dt=($t?N[a$][aQ]+(It[aQ]||0):N[a$][a0]+(It[a0]||0))+je(ct,$t?"defense_score":"resistance_score"),At=ee&&/more defense than resistance, a hit with this weapon deals \+(\d+) damage/i[cL](G),Wt=At&&($[aQ]||0)>($[a0]||0)?+At[1]:0,Vt=ee&&/^weapon \((.*?)\)+:\s*[a-z]+(?:, seastone)?\.\s*(.*?)(?:\s+haki\b.*)?$/i[cL](G),Bt=Vt&&Vt[2]&&!/^(if the target has more defense|a critical hit with this weapon)/i[a_](Vt[2])?"Weapon ("+Vt[1]+"): "+Vt[2]:null,Lt=(E?Rt[a$].physical:Rt[a$].energy)+mt,Ut=!(!b[ac]||!x[ac]),Gt=(tt.roll||0)+(d.attack_mod||0)+Le+ne(b[ah]?Qe[ao]:null),Jt=(ge[ke]||0)+_e+(d.defense_mod||0)+Je+ne(x[ah]?$[ao]:null),Kt=[b[ad]],Qt=[]
for(const e of d.with||[]){const t=Be(e),n=t&&b[ac]&&t.of&&b[ac].of&&(t.of[ak]||t.of[ad])===(b[ac].of[ak]||b[ac].of[ad])
if(!t||t.out||!n){Qt[ax](e+" (not a standing member of "+b[ad]+"'s group)")
continue}const a=q(t,x[ac])
null!=a&&St&&!0!==d.reach_ok&&a>St[bk]+.5?Qt[ax](e+dj+a[c_](1)+" spaces away: move them first)"):Kt[ag](t[ad])||Kt[ax](t[ad])}const Zt=re||se||!0===d[c4]||N.solid
let Xt=de($[dp]||"",H,Zt,jt)
const Yt=y(K.damage_type_2||bX)
if(me[ag](Yt)&&Yt!==H){const e=de($[dp]||"",Yt,Zt,jt),t=e=>(e[aM]?-999:0)+e[bA]-e[b3]-e[ar]-(e.halve?99:0)
t(e)>t(Xt)&&(Ve[ax]("Dual: "+Yt+", not "+H+" (does more to "+x[ad]+b6),H=Yt,Xt=e)}(!0===d[c4]||gt($,N))&&(Xt[aM]=!1),yt&&(Xt[b3]=0)
const en=wt("piercing-strike"),tn=en?0:t(0,($t?$[aQ]||0:$[a0]||0)+Xt[b3]-Xt[bA]+Dt),rn=Qe.damage_increment||0,sn=e=>Xt.halve?a(e/2):e
let on=0
const ln=Ve[aP]()[aq](Re,A?[A]:[])
en&&ln[ax]("Piercing Strike: ignores Defense and Resistance"),Dt&&!en&&ln[ax]((Dt>0?"+":"")+Dt+aG+($t?"Defense":"Resistance")+" from "+x[ad]+dq+N.named[aE](aK)+b6),Lt&&ln[ax]((Lt>0?"+":"")+Lt+" damage from "+b[ad]+dq+Rt.named[aE](aK)+b6),Wt&&ln[ax]("+"+Wt+" damage: armor-piercing weapon")
const cn=e=>{ln[ag](e)||ln[ax](e)}
let mn=!1,un=!1,dn=-99,hn=null,fn=null
const pn=[]
let gn=0
const wn=(e,t)=>{return game.roll("1d10"+((n=e)>=0?"+"+n:s(n)),t)
var n}
for(const e of Kt){gn+=Se
let n=h?h.d:await wn(Jt,Ut?{by:x[ad],reason:"Defense ("+ke+") against "+tt[ad],kind:aU}:{reason:x[ad]+" defense ("+ke+b6,kind:aU})
const a={kind:aR,delivery:jt?E?"shot":"bolt":"crush"===H?"claw":"strike"}
m[H]&&(a.element=m[H])
const r={value:n[av],label:x[ad]+"'s defense "+n[av]}
let s
h?s=h.a:Pe.on&&1===Kt[ab]&&null!==Pe.die?(s={total:Pe.die+Gt},cn("One attack roll for the whole area: "+Pe.die+" on the die")):(s=await wn(Gt,Ut?{by:e,at:x[ad],reason:tt[ad],against:r,...a}:{reason:e+a9+tt[ad],against:r,kind:aR}),Pe.on&&1===Kt[ab]&&(Pe.die=s[av]-Gt))
let o=s[av]-n[av]
const l="fs:"+an+db+(nn?nn[bd]:0),c=Ie($)
if(!h&&o>=0&&x[ah]&&$[ao]>=1&&J($,"future-sight")&&!c[ag](l)){const e=await wn(Jt,{by:x[ad],reason:"Future Sight",kind:aU})
await $[ba]({valor:$[ao]-1,scene_state:Ne($,l)}),cn("Future Sight (1 Valor): "+x[ad]+" rerolls Defense, "+n[av]+aX+e[av]),n=e,o=s[av]-n[av]}o<0&&o>=-5&&1===Kt[ab]&&zt()&&(o+=5,s={total:s[av]+5},Pt=b[ad])
const u=o>=0;(!hn||u&&!un)&&(hn=s,fn=n),dn=t(dn,o)
let f=0,p=!1
if(u){if(un=!0,Bt&&cn(Bt),Xt[aM])cn("Immune: "+Xt[aM])
else if(at){let e=t(0,i+(d[bv]||0)+Lt+Wt)
o>=ce&&(p=!0,mn=!0,e+=t(0,(Qe.attacks&&Qe.attacks[z]||0)+Lt),10!==ce&&cn("Critical at margin "+ce+" (weapon)")),f=t(0,e-tn-Xt[ar])
const n=e=>{f+=sn(rn),cn(e+": +1 damage increment ("+sn(rn)+b6)}
p&&fe&&n("Critical"),"dodge"===Ce&&n("Dodge failed"),N.has(dr)&&n(ds),(J(Qe,"giant-slayer")||J(Qe,"earth-shaker"))&&J($,ci)&&n("Against a big foe"),d[bv]&&cn("Extra damage "+d[bv]),Xt[b3]&&cn("Armor/strong +"+Xt[b3]+bl),Xt[bA]&&cn("Armor/weak -"+Xt[bA]+bl),Xt[ar]&&cn("Ranged reduced by "+Xt[ar])}}else aN===Ce&&!Xt[aM]&&at&&(f=sn(rn),cn("Muscle Guard blocks but takes 1 damage increment each time ("+f+b6))
if(on+=f,u||ht++,pn[ax](e+aG+s[av]+a6+n[av]+a9+(u?(p?"critical, ":"hit, ")+(I?Xt[aM]||!at?"no damage":a1:f):f?b9+(I?"":aK+f):b_)),u&&!Xt[aM]&&at&&I)break}if(Qt[ab]&&ln[ax]("Not in this attack: "+Qt[aE](ch)),x[ah]&&ht){const e=be($,"defended")[af](e=>ao===e[dd]&&e.n&&(!e.crit||xe($))),a=je(e,ao)*ht
if(a){const r=$[ao]||0,i=t(0,n(null==$[b8]?r+a:$[b8],r+a))
i!==r&&(oe(x[ad],e,"a defence held"),await $[ba]({valor:i}),ln[ax](e[0][ad]+a9+x[ad]+dB+r+aX+i+aV))}}if(x[ah]&&gn&&await $[ba]({stamina:($[bo]||0)-gn}),un&&at&&!h&&Kt[ab]<2&&x[ac]&&R)for(const e of C(g,x[ac])[af](e=>e[ad]!==b[ad]&&Z(R,e).has("guard")).sort((e,t)=>q(e,x[ac])-q(t,x[ac]))){const n=await Ge(e[ad],null,ai),a=n[bI],r=q(e,x[ac]),s=Oe(a[am],cz)
if(!s||n[ah]&&a.hp<=0||!(r<=(J(a,"mobile-cover")?t(1.5,(a[cG]||0)+.5):1.5)))continue
const o=Z(R,e).item("guard"),l=+o.body[aP](6)||1
await X(game,te(R,e[ad],e=>e[af](e=>e!==o.raw)[aq](l>1?["▲ Guard "+(l-1)]:[])))
const c=n[ah]&&l>=(s.rank||1)&&(a[am]||[])[aY](e=>e&&"protector"===e.key&&[y(x[ad]),""][ag](y(e[a8])))
c&&await a[ba]({valor:(a[ao]||0)+1})
const m=await Ht(n,i,{a:hn,d:fn}),u="Cover: "+n[ad]+" takes the hit meant for "+x[ad]+(r>1.5?" (Mobile Cover: move "+n[ad]+dm+x[ad]+b6:"")+(c?", Protector +1 Valor (written)":"")+bC
return m[dC].unshift(u),m[aj]=u+aG+m[aj],m[ai]=n[ad],m}let kn=null,_n="",bn=!1
const vn=I&&un&&!Xt[aM]&&at,Sn=I&&!un&&on>0
if(Sn)on=0,kn=x[ad]+" stands (a flunky is not felled by a missed attack)."
else if(vn)pt&&(_n=x[ad]+" dies."),kn=_n||x[ad]+" down (a flunky goes down in one hit).",ie?x[ac]&&ie[ax](x[ac][ad]):await he(game,g,x[ac]?.[ad],pt),x[ac]&&Pe.fell[ax](x[ac][ad])
else if(on>0){const e=async(e,t)=>{if(!(t<=0&&e>=2&&be($,bm)[aY](e=>"shrug"===e[dd])))return t
const n=await wn($[dl]||0,{by:x[ad],reason:"Shrug Off",kind:aU}),a=await wn(Qe[dl]||0,{by:b[ad],reason:"against Shrug Off",kind:aU})
return n[av]>a[av]?(oe(x[ad],be($,bm)[af](e=>"shrug"===e[dd]),bT),ln[ax]("Shrug Off: "+x[ad]+" stays at 1 Health (Resolve "+n[av]+a6+a[av]+cx),1):(ln[ax]("Shrug Off fails (Resolve "+n[av]+a6+a[av]+cx),t)},a=x[ah],r=x[ac],i=$[bq],s=x[ad]
if(a||r){const o=a||![a7,"swarm",cA][ag](F),l=a?$.hp||0:_(r)??i??0
let c,m=l-on
if(a&&m<=0){const e=Ie($)
c=($[bp]||[])[aq]($[am]||[])[bc](t=>t?.at_zero?.health>=1&&!e[ag]("rose:"+(t.key||t[ad]))),c&&await $[ba]({scene_state:Ne($,"rose:"+(c.key||c[ad])),conditions:($[bW]||[])[af](e=>"Rising"!==e)[aq]("Rising")})}o&&(m=await e(l,m))
const u=a?ve($):0,h=a&&Qe.level-$.level>=5
ft&&l>0&&m<1&&(m=1,ln[ax]("Mercy: "+s+" is left at 1 Health.")),h&&i>0&&m<=-i&&(_n=s+" is left alive.",ln[ax](_n)),a&&i>0&&(m=t(m,(h||c?1:0)-i))
const f=m<=u
if(f&&m<0&&r&&i>0&&!c&&cA!==F&&(pt||m<=-i)){const e=await scripts.fightRoster({by:Te,fate:{name:s,attacker:b[ad],after:m,max:i,safe:h,sheet:a&&$[bJ]}})
e.spent.forEach((e,t)=>p[t]+=e),_n=e[cM],e[cW]&&(bn=!0,m=-i)}a&&await $[ba]({hp:m,...bn&&{operationAvailability:cW}}),!r||a&&(!f||r[aF]&&!bn)||await pe(s,{...!a&&{details:{hp:m}},out:bn?cW:f?a1:null}),f&&r&&Pe.fell[ax](s),f&&l>u&&cA!==F&&(await(async e=>{if(e&&b[ac]&&S(b[ac])!==S(e))for(const a of g[aH][af](t=>t!==e&&t[bI]&&bR===t[bI][a2]&&S(t)===S(e)&&aW!==S(t))[aP](0,4)){let r=null
try{r=await Ue(a[bI])}catch(e){r=null}const i=r?be(r,"ally_falls")[af](e=>ao===e[dd]&&e.n):[],s=Ie(r)
if(!i[ab]||s[ag](du)||aL!=typeof r[ao])continue
const o=r[ao],l=t(-10,n(aL==typeof r[b8]?t(r[b8],o):o+99,o+je(i,ao)))
await r[ba]({valor:l,scene_state:Ne(r,du)}),ln[ax]([...new Set(i.map(e=>e[ad]))][aE](aK)+a9+a[ad]+dB+o+aX+l+aV),oe(a[ad],i,e[ad]+" fell")}})(r),!bn&&o&&!/:(?:final|counter)$/[a_](d[ap]||"")&&b[ac]&&r&&S(b[ac])!==S(r)&&be($,bm)[aY](e=>b0===e[dd])&&!(a?Ie($)[ag](b0):r[cF]?.[b0])&&(Pe.finals||=[])[ax](x)),m<=0&&!f&&oe(s,be($,bm)[af](e=>"stand"===e[dd]),bT),kn=s+" HP "+l+" -> "+m+"/"+(i||"?")+(bn?"":f?a?" (Incapacitated)":" (down)":m<=0?" (Unstoppable: still standing until "+u+" Health)":"")+(c?dj+(c[ad]||c.key)+": they stand again at the start of their next turn. Keep them in the Turn order, not out.)":"")+(_n?aG+_n:"")}else kn=s+" is not in the scene: the "+on+" damage was NOT saved."}const xn=[]
if(un&&!vn){const e=[]
Xt[aM]||(Xt.counter&&at&&N.row&&!N.solid&&e[ax]("Solid"),!wt("knock-down")||N.has("prone")||N.has(bK)||e[ax]("Prone"),!wt("immobilizing-strike")&&!wt(b1)||N.has("immobilized")||e[ax]("Immobilized"+(wt(b1)?", held by "+b[ad]:"")),wt("launching-attack")&&!N.has(dr)&&e[ax](ds),wt("volatile-coating")&&e[ax]("Combustible"))
const t=Ft
if(e[ab]||t[ab]){const n=()=>R&&N.row&&$e(p,{hit:x[ad],gives:e,flaws:t,source:tt[ad],rounds:dt,flaw_grants:t[ab]?rt.flaw_grants:[]})
let a=await n()
if(a?.written||"Solid"!==e[0]||!e[1]&&!t[0]||(e.shift(),a=await n()),a?.written){for(const t of e)xn[ax](x[ad]+bY+t)
t[ab]&&xn[ax](x[ad]+" is weakened for "+dt+" rounds: "+t[aE](aK))}else ln[ax](x[ad]+(N.row?"'s Effects row is full.":" has no Fighters row.")+(e[ab]?" Note "+e[aE](aK)+" by hand.":"")+(t[ab]?" Track "+t[aE](aK)+" manually for "+dt+" rounds. Rolls won't include them automatically.":""))}}for(const e of xn)ln[ax](e)
let qn=null
const Mn=b[ac]&&b[ac][aF],Cn=x[ac]&&x[ac][aF]
if(!h&&1===Kt[ab]&&(Mn||Cn)&&!Xt[aM]){const e=t(0,i+(d[bv]||0)+Lt+Wt-tn-Xt[ar]),n={name:x[ad],file:x[ah]?$.$id:null,person:x[ac]?x[ac][ad]:null,flunky:I,max:$[bq]||0},r=aA!==tt[cm]&&(n[a7]||(Xt.halve?a(e/2):e)>0)
if(Mn&&!un&&dn>=-5&&r){if(qn={id:d[ap]||null,cost:dD,side:aR,missed_by:-dn,hit_for:Xt.halve?a(e/2):e,target:n,who:b[ad],crew:[],...pt&&{deathblow:!0}},dn>=-3){const e=C(g,b[ac])[af](e=>e[bI]&&bR===e[bI][a2]&&!e[aF])[aP](0,3)
let t=[]
try{t=e[ab]?await game.files("Character").getMany(e.map(e=>e[bI])):[]}catch(e){t=[]}qn.crew=t[af](e=>e&&(e[ao]||0)>=3).map(e=>e[bJ])[aP](0,2)}!qn.crew[ab]&&(Qe[ao]||0)<3&&(qn=null)}else!bn&&Cn&&un&&dn<=4&&on>0&&($[ao]||0)>=3&&(qn={id:d[ap]||null,cost:dD,side:aQ,missed_by:dn+1,refund:on,who:x[ad],crew:[],undo:xn.map(e=>e[aZ](x[ad]+bY,""))[af](e=>/^(Solid|Prone|Immobilized|Launched)$/[a_](e))})}const Rn=Oe(it,cP)?.rank,Tn=Rn?"rp"+(1+Rn+(aJ===y(tt[b5])))+(lt(cQ)?"<":">"):wt(cc)?"ram"+Qe[cG]:Ot?.[bf]?"rushed":""
return await le(game,Kt[ab]>1?b[ad]+" +"+(Kt[ab]-1):b[ad],x[ad],tt[ad],[ut,un&&(g.map||{}).grid&&Tn][af](o)[aE](aG)||null,yn),{beat:{by:Kt[ab]>1?Kt:b[ad],move:tt[ad],at:x[ad],type:H,result:vn||Pe.fell[ag](x[ad])?a1:un?Xt[aM]?aM:!on||I?"hit, no damage":mn?cB:"hit":on&&!I?"blocked, still hurt":b_,...xn[ab]&&{effects:xn}},attack:Kt[ab]>1?b[ad]+"'s group ("+Kt[ab]+") "+tt[ad]+a6+x[ad]+aG+ke+a9+pn[aE](ch):b[ad]+aG+tt[ad]+a9+hn[av]+a6+x[ad]+aG+ke+aG+fn[av]+(un?mn?" CRITICAL HIT":" hit":" miss"),...d.rush&&!un&&aN===ke?{rush_blocked:x[ad]}:{},damage_type:H+(E?" (physical":" (energy")+($t?", vs Defense ":", vs Resistance ")+tn+b6+(re?", Haki":"")+(se?", Seastone":""),damage:on,_fl:I&&(vn?a1:1),outcome:kn,modifiers:Ve,left_behind:xn,notes:ln,stamina_spent:b[ah]?jn:0,near_miss:!un&&dn>=-5?"Missed by "+-dn+(Mn?": the player's card offers Determination.":": no Determination spent."):null,valor_offer:qn,valor_spent:null,report:I?null:{title:(Kt[ab]>1?b[ad]+"'s group":b[ad])+aX+x[ad]+a9+(un?mn?cB:"hit":on?b9:b_),roll:Kt[ab]>1?pn[aE](ch):hn[av]+a6+fn[av]+dj+ke+b6,damage:aA===tt[cm]?un?"none (a Weaken)":bX:Xt[aM]&&un?"0: immune":on+aG+H+" (after "+($t?"Defense ":"Resistance ")+tn+b6,health:kn&&!/NOT saved/[a_](kn)?kn:on?on+" damage (not saved)":null,counted:Ve[aq](ln[af](e=>/^(Piercing|[+-]\d)/[a_](e)))[aP](0,6)[aE](" · ")||null,left:xn[ab]?xn[aE](cC):null},tell_them:(Kt[ab]>1?Kt[ab]+" of "+b[ad]+"'s group attack "+x[ad]+a9+pn[aE](ch)+cC+(I?kn||x[ad]+" stands.":"Total "+on+bC)+(xn[ab]?aG+xn[aE](cC)+bC:""):b[ad]+aG+hn[av]+a6+x[ad]+aG+fn[av]+a9+(un?aA===tt[cm]?"hits":Xt[aM]?"hits, but no damage":vn?"down (a flunky goes down in one hit)":"hit for "+on:Sn?"blocked (a flunky is not felled by a missed attack)":on?"blocked, still takes "+on:b_)+bC+(Ve[ab]?dj+Ve[aE](ch)+b6:"")+(xn[ab]?aG+xn[aE](cC)+bC:"")+(A?aG+A:""))+(_n?aG+_n:"")}}
d.with?.[ab]&&d[dg]?.[ab]&&e("Give with (a Flunky group) or targets (an area Technique), not both.")
const Wt=Oe(it[aq](st),bs)?.rank||+wt(bs),Vt=d[dg]||[],Bt=[bE,br,aC][aY](wt),Lt=Bt||wt(a4),Ut=d.leaps||(Wt&&!Lt?Vt:[])
Ut[ab]&&(Ut[ab]>Wt||d.barrage?.[ab]||d.with?.[ab])&&e("Use up to the Technique's Chain rank in leaps, following the first target"+_e)
const Gt=[{given:d[ai],sceneName:d.defender_name}][aq]((Ut===Vt?[]:Vt).map(e=>({given:e}))),Jt=Gt[ab]
for(const e of Ut)Gt[ax]({given:e})
Dt?((Dt[ab]<2||Dt[ab]>3)&&e("A Barrage splits into 2 or 3 strikes."),Dt[ab]!==Gt[ab]&&e("barrage gives "+Dt[ab]+" damage shares but there are "+Gt[ab]+" strikes (the defender, then targets)."),Dt[cU]((e,t)=>e+t,0)>(tt[ay]||0)&&e("The shares add up to more than "+tt[ad]+"'s damage "+(tt[ay]||0)+bC)):Gt[ab]>1&&St&&!Lt&&!Wt&&!Re(tt,rt)&&e(tt[ad]+" is not an area Technique: one attack for each target.")
const Kt=[]
for(const e of Gt){const t=await Ge(e.given,e.sceneName,ai)
!Dt&&Kt[aY](e=>y(e[ad])===y(t[ad]))||Kt[ax](t)}if(Ut[ab]){Kt[ab]!==Gt[ab]&&e("A Chain cannot hit the same target twice. Choose distinct targets"+_e)
for(let t=Jt;t<Kt[ab];t++){const n=(t===Jt?Kt[0]:Kt[t-1])[ac],a=Kt[t][ac];(!n||!a||a.out||(q(n,a)??0)>St[bk]+.5)&&e("Chain cannot leap to "+Kt[t][ad]+". Choose a standing target in reach of the previous one"+_e)}}Kt[aY](e=>y(e[ad])===y(Je[ad]))&&e(Je[ad]+" cannot attack themself"+_e)
const Qt=ht?.shape,Zt=Qt?"whirlwind"==Qt.kind?Qt.radius||0:null:wt(aC)?+!(wt(bE)||wt(br)):null,Xt=[]
if(null!=Zt&&Je[ac]&&!Dt){const e=((e,t)=>e&&t&&t[cI]?Math.max(1.5,t[bk]+.5):1.5)(Zt,St),t=t=>t&&(q(Je[ac],t)??99)<=e,n=wt("smart-area-of-effect"),a=n?(d.spare||[]).map(y):[],r=[],i=[]
if(t(Kt[0][ac]))for(const e of M(De,Je[ac])[aq](a[ab]||!n?C(De,Je[ac]):[]))!Kt[aY](t=>y(t[ad])===y(e[ad]))&&t(e)&&(a[ag](y(e[ad]))?r[ax](e[ad]):H(e)?Kt[ax](await Ge(e[ad],null,ai)):i[ax](e[ad]))
r[ab]&&Xt[ax](r[aE](aK)+" spared (Smart Area)."),i[ab]&&Xt[ax](i[aE](aK)+": no sheet, not rolled.")}if(null!=Zt&&Qt?.spare&&Je[ac]&&!Dt){const t=C(De,Je[ac]).map(e=>y(e[ad])),n=Kt[af](e=>!t[ag](y(e[ad])))
n[ab]<Kt[ab]&&(n[ab]||e(tt[ad]+bN+Je[ad]+"'s own side. Run Fight with attack on a foe"+_e),Xt[ax](Kt[af](e=>!n[ag](e)).map(e=>e[ad])[aE](aK)+" spared: "+tt[ad]+bN+Je[ad]+"'s own side."),Kt.splice(0,Kt[ab],...n))}const Yt=Kt[af](e=>!e[ac]?.out),en=e=>Et(Je,e,Z(Mt,e,e[bI]),De,q(Je[ac],e[ac]))
if(d.saved&&null!=Zt&&Yt[aY](e=>!Gt[aY](t=>t.given===e[ad])&&!en(e))&&e("The target changed. The player picks again on the card."),!Yt[ab])return T({refused:!0,defender:Kt.map(e=>e[ad])[aE](aK),notes:Kt.map(e=>B(e)+bC),tell_them:Kt.map(B)[aE](cC)+". Nothing was rolled or paid. Run Fight again with attack on a standing foe."})
const tn=Me(Qe)?[...await Ce(game,Yt.map(e=>e[ac]))][aE](aK):""
if(tn)return T({refused:!0,defender:Kt.map(e=>e[ad])[aE](aK),notes:["Honor Code."],tell_them:Je[ad]+" will not strike "+tn+" (Honor Code). Nothing was rolled or paid. Choose another target or another action."})
if(!Dt&&Lt&&!Bt){const t=Oe(it,a4),n=Qt?.count??1+(t?.rank||1)+(a3===y(tt[b5])?1:0)
Kt[ab]-Ut[ab]>n&&e(tt[ad]+" reaches at most "+n+" targets (Multiple Targets). Name "+n+" or fewer.")}const nn=Mt?await game.currentState.turnOrder():null,an=P(Mt?.[aI]),rn=[an,nn?nn[bd]:game.currentTurn,nn&&nn[dz],y(Je[ad])],sn=Kt.map(e=>y(e[ad])),on=We||"turn:"+Q([...rn,y(tt.key||tt[ad]),Dt||Ut[ab]?sn:sn.sort(),Dt,(d.with||[]).map(y).sort()]),ln=He(on)
if(ln)return ln
const cn=(await async function(game,e){const t=k(e)?.[aI]||[],n=e=>t[bc](t=>t[bj]===e)?.items||[],a=n(N)
return n(cb)[aq](a[ab]>=16?(await D(game,t)).rows:[],a)[cX](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cL](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}(game,De))[af](e=>y(e.by[aZ](/ \+\d+$/,""))===y(Je[ad])),mn=nn?nn[bd]:1,un=e=>cn[af](t=>az!==t.at&&y(t[cG])===y(e))
nt&&Mt&&un(tt[ad])[aY](e=>/(?:^| )ultimate(?: |$)/[a_](e.note||""))&&e(Je[ad]+" already used the Ultimate "+tt[ad]+" this fight (once per scene). Choose another Technique.")
const dn=/:counter$/[a_](d[ap]||""),hn=function(e,t,n){const a=t=>(e||[])[bc](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[bq]||0,o=r("valor-limit")||r(bO)
if(o&&o>(t[ao]||0))return"Needs Valor "+o+" (has "+(t[ao]||0)+cx
if(r("vitality-limit")&&i<=(t[bQ]??Math[bd](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aT]||Math[bd](s/5)))return"Only after losing a fifth of their Health."
if(z(e,t)&&i<=z(e,t))return"Costs "+z(e,t)+" Health (has "+i+cx
const l=a("form-limit"),c=y(t.active_form||cu)
if(l&&(l[bU]?y(l[bU])!==c:cu===c))return"Only in "+(l[bU]||"a transformed")+" form."
if(!n)return null
const m=(n.mine||[])[af](e=>y(e[cG])===y(n[ad])&&az!==e.at),u=new Set(m[af](e=>bV!==e.at).map(e=>e[bd])).size,d=m[af](e=>bV===e.at)[ab]+(t[bL]?.card_marks||[])[af](e=>e==="reload:"+n.fid+db+y(n[ad]))[ab]
if(r(aB)&&u>=4-r(aB))return"Out of ammunition: "+(4-r(aB))+" uses a fight."
if(r("reload-limit")&&u>d)return"Reload it first: a Support action."
if(r(bw)&&(n[bd]||1)<=r(bw))return"Usable from round "+(r(bw)+1)+bC
const h=a("sequence-limit"),f=(n.mine||[])[af](e=>bV!==e.at&&az!==e.at).map(e=>y(e[cG]))
return h&&h[bU]&&Math.max(-1,...f.map((e,t)=>e.endsWith(y(h[bU]))?t:-1))<=f.lastIndexOf(y(n[ad]))?"Use "+h[bU]+" first (Combo).":!r("airborne-limit")&&!r(cR)||n[bK]?r("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":r(bg)&&null!=n.moved&&n.moved+.5<r(bg)?"Move "+r(bg)+" spaces first (Run-up).":null:"Only while Flying."}(ot,Qe,{name:tt[ad],round:mn,fid:an,mine:cn,moved:Je[ac]?A(De,Je[ac]):null,flying:Rt.has(bK),counter:dn})
hn&&e(Je[ad]+" cannot use "+tt[ad]+" now: "+hn+" Choose another Technique"+_e)
const fn=lt("charge-time-limit")&&!dn&&((e,t,n)=>{const a=(e||[])[af](e=>y(e[cG])===y(t)&&bV!==e.at).pop()
return a&&az===a.at?a[bd]<n?"ready":"wait":az})(cn,tt[ad],mn)
"wait"===fn&&e(tt[ad]+" is charging: it fires on "+Je[ad]+"'s next turn"+_e)
const pn=y(nn?.[dz])===y(Je[ad])&&!dn&&!d.with?.[ab]&&a7!==Qe[bH]&&F(Mt,Je[ad]),gn={}
for(const e of pn?.[aI]||[])"count"===e.kind&&(gn[e[bj]]=e[dw])
const wn=d.pip||(aA===tt[cm]&&(e=>gn[e])(ck)?ck:"Attack"),yn=wn in gn&&wn
var kn,_n
if(yn&&!gn[wn]&&e(Je[ad]+" already attacked this turn"+_e),yn&&lt(cS)&&(kn=gn,_n=pn[aI],!["Attack","Move",ck].every(e=>kn[e]&&kn[e]>=((_n||[])[bc](t=>t[bj]===e)?.max||1)))&&e(tt[ad]+" is Slow: it takes "+Je[ad]+"'s whole turn"+_e),az===fn)return await le(game,Je[ad],az,tt[ad],null,yn),T({beat:Je[ad]+c5+tt[ad],charged:!0,tell_them:Je[ad]+c5+tt[ad]+" with the Attack action: it fires on their next turn. Nothing rolled or paid yet."})
const bn=lt("team-limit")&&Je[ac]?Kt[af](e=>e[ac]&&!C(De,Je[ac])[aY](t=>j(t,e[ac]))).map(e=>e[ad]):[]
bn[ab]&&e(tt[ad]+" is Team-Up: an ally of "+Je[ad]+" must stand beside "+bn[aE](aK)+_e)
const vn=Oe(rt?.limits,cf)
if(vn&&Mt&&nn){const n=t(-1,...un(tt[ad]).map(e=>e[bd]))
n>=0&&nn[bd]>n&&nn[bd]-n<=(vn.rank||1)&&e("Nothing was rolled. "+tt[ad]+" is on Cooldown: used in round "+n+", ready again in round "+(n+(vn.rank||1)+1)+". Choose another Technique.")}const Sn=async()=>(Ot=await scripts.fightRoster({by:Te,land:{who:Je[ad],at:Kt[0][ad],k:Qe[cG]||0}}),w(Ot.spent||[0,2,0]),Ot[bX]),xn="No Rush from "+Je[ac]?.[bf]+" lands beyond "+Kt[0][ad]+bC
if(Re(tt,rt)&&!d.rush&&!Ke&&De.map?.grid&&Je[ac]?.[bf]&&(dn||!cn[aY](e=>e[bd]===mn&&/rushed t\b/[a_](e.note)))&&await Sn()){const e=xn+" Nothing was used."
return{out_of_reach:!0,notes:[e],tell_them:e}}const qn=Dt&&"barrage:"+Q(rn)
qn&&Ee[aY](e=>e[cM]===qn)&&e(Je[ad]+" already used Barrage on this turn.")
const jn=Ke?0:tt[bo]||0
Ke&&nt&&e("A Final Attack is never an Ultimate"+_e),Je[ah]&&jn>(Qe[bo]||0)&&e(Qe[bJ]+cN+(Qe[bo]||0)+" Stamina; "+tt[ad]+" costs "+jn+bC),Dt&&(!Je[ah]||(Qe[ao]||0)<3)&&e("Barrage requires an attacker with at least 3 Valor.")
const Mn=[...new Map((Ut[ab]?Kt[aP](0,Jt)[af](e=>!e[ac]?.out):Yt).map(e=>[y(e[ad]),e])).values()],Cn=Mn.map(en)
if(Cn[ab]&&Cn.every(o))return 1===Cn[ab]?{...Cn[0],refused:!0,defender:Mn[0][ad]}:T({refused:!0,out_of_reach:!0,outcome:null,defender:Mn.map(e=>e[ad])[aE](aK),notes:Cn[cX](e=>e[dC]),tell_them:Cn.map(e=>e[aj])[aE](aG)})
let Rn=0,Tn="",On=[]
const $n=[]
if(Mt){const e=(e,t)=>{const n=e[ac]&&Z(Mt,e,e[bI]).item(t)
return n?n.body[aP](t[ab]).trim():""},t=e=>x(Be(e)),n=e=>Kt[aY](t=>y(t[ad])===e),a=(e,t)=>{Mt[aI]=te(Mt,e,e=>e[af](e=>!t[a_](e)))[aI]},r=e(Je,cT),i=Kt[bc](n=>{const a=e(n,cT)
return a&&a!==y(Je[ad])&&t(a)}),s=r&&!n(r)&&t(r)?[Je,await Ge(r,null,ai)]:i?[i,await Ge(e(i,cT),null,ai)]:null,o=at?e(Je,"provoked:"):""
if(!dn&&Je[ac]&&Kt[0][ac]&&(On=[Kt[0][ac]][aq](C(De,Kt[0][ac]))[af](e=>!e.out&&S(e)!==S(Je[ac])).map(t=>[t,e({person:t,name:t[ad]},"counter:")])[af](e=>e[1])),s){for(const e of s)a(e[ad],/^▲ Duel:/),e!==Je&&e[ah]&&await e[bI][ba]({valor:(e[bI][ao]||0)-2})
Rn=4,$n[ax]("Duel broken: "+s.map(e=>e[ad])[aE](b4)+" lose 2 Valor, "+Je[ad]+" 4 for breaking it, already written.")}o&&(a(Je[ad],/^▼ Provoked:/),!n(o)&&t(o)&&(Rn++,$n[ax]("Provoked: "+Je[ad]+" left "+o+" out and loses 1 Valor."))),(s||o)&&await X(game,Mt)}Je[ah]||(Rn=0)
const Fn=On[ab]&&A(De,Je[ac])>.5&&!J(Qe,"teleportation"),In=async e=>(yn&&await X(game,ee(k(await f(game)),Je[ad],yn)),T({countered:!0,tell_them:Tn+aG+e+" The cancelled attack cost no Stamina."}))
for(const[e,t]of On){const n=e===Kt[0][ac],a=n?Kt[0][bI]:(await Ge(e[ad],null,ai))[bI],r=J(a,"defensive-clash")
if(Me(a)&&(await Ce(game,[Je[ac]])).size)continue
if(!(n||r||Fn&&(J(a,"ranged-interrupt")||J(a,"interrupt-attack")&&j(e,Je[ac]))))continue
let i
if(i=await Y({attacker:e[ad],technique:t,defender:Je[ad],action_id:(d[ap]||on)+":counter"}),!i[aO]){if(await X(game,te(k(await f(game)),e[ad],e=>e[af](e=>!/^▲ Counter:/[a_](e)))),Tn=(n?"Counterattack first: ":e[ad]+"'s Counter ("+(r?"Defensive Clash":"Interrupt")+"): ")+i[aj],/hit$/i[a_](i[aR]||"")&&(r||J(a,"clash")))return In("Clash: the Counter hit, so "+Je[ad]+"'s attack is cancelled.")
break}}if(Tn&&((await f(game))[aH][bc](e=>e[ad]===Je[ad])?.out||Je[ac][aF]&&!Ke&&Se(await game.playerCharacter())))return In(Je[ad]+" is down: their attack never comes.")
if(Tn&&Ot?.[bf]&&await Sn())return In(xn)
const Nn=[]
let Pn=null
Pe.on=Kt[ab]>1&&!Dt,Pe.die=null,re=Kt[ab]>1?[]:null,ie=re&&[]
for(let e=0;e<Kt[ab];e++){const t=Pt,n=Ut[ab]&&e>=Jt,a=e===Jt?0:e-1
if(n&&!/ hit$/i[a_](Nn[a][aR]||"")&&!/\bhit\b/[a_](Nn[a][bx]?.title||"")){Nn[0][aj]+=" The Chain stops after "+Kt[a][ad]+bC
break}const r=await Ht(Kt[e],Dt?Dt[e]:tt[ay]||0,null,n?Kt[a][ac]:null)
if(!t&&Pt&&(Pn=r),r[ai]=r[ai]||Kt[e][ad],Nn[ax](r),r[bz]){r[aj]+=aG+r[bz]+" stops the Rush with Muscle."
break}}if(re){const e=re
re=null,await ce(game,e)}if(ie){const e=ie
ie=null,e[ab]&&await he(game,await f(game),e,pt)}const Dn=Nn[af](e=>!e[aO]&&!e[cp])
if(Dn[ab])for(const e of Nn)e[aO]&&(e[aj]=e[dC][0]+" Not hit.")
const An=Je[ah]&&Dn[ab]?jn:0,zn=!(!Dt||!Dn[ab]),En=[],Hn=e=>En[ax](e),Wn={},Vn=lt(bO),Bn=lt("valor-consumption-limit"),Ln=lt("push-limit"),Un=lt(cQ),Gn=(zn?3:0)+(Pt?3:0)+Bn+Vn+Rn
if(En[ax](...$n,...Xt),Ot?.[bf]&&Dn[aY](e=>/hit$/i[a_](e[aR]||"")))try{await pe(Je[ad],{to:Ot[bf]}),Hn(Je[ad]+" rushes "+Ot.n+" square(s) to "+Ot[bf]+bC)}catch(e){if("MOVE_BLOCKED"!==e?.code)throw e
Hn(Je[ad]+"'s Rush is not walked: "+e.message)}Vn&&Hn("Ultimate Valor: "+Je[ad]+cD+Vn+ke),lt("revert-limit")&&(Wn.revert=Qe[bJ]),lt("dark-surrender-limit")&&Fe(Qe,"malevolent-entity")&&oe(Je[ad],[{name:"Malevolent Entity"}],"Dark Surrender")
const Jn=gt[af](e=>K[e]).map(e=>K[e])
Jn[ab]&&Dn[ab]&&(Wn.ground={e:Jn,by:Qe[bJ],at:Dn.map(e=>(De[aH][bc](t=>t[ad]===e[ai])||{})[bf])[af](o)},Hn("The spaces it hit are "+Jn[aE](b4)+" for 3 rounds.")),Bn&&Hn("Burns Valor: "+Je[ad]+cD+Bn+ke)
const Kn=lt("falling-limit"),Qn=lt(cR),Zn=Rt.has("aim")&&jt&&Dn[ab]
Kn&&Hn("Falling: "+Je[ad]+" ends up Prone.")
const Xn=Dn[ab]?z(ot,Qe):0
Xn&&Hn("Pays Health: "+Je[ad]+cD+Xn+" Health, already written."),Qn&&Hn("Dive: "+Je[ad]+" lands."),wt(cP)&&(Ln||Un)&&Hn((Ln?"Push Only: it pushes":"Pull Only: it pulls")+" the target "+(Ln?"away":"closer")+", never the other way."),ct&&Hn("Off Balance: "+Je[ad]+" acts "+ct+" place(s) later next round."),lt(cS)&&(Hn("Slow: this was "+Je[ad]+"'s whole turn."),Wn.slow=Je[ad])
const Yn={}
An&&(Yn[bo]=(Qe[bo]||0)-An),Gn&&(Yn[ao]=(Qe[ao]||0)-Gn),Xn&&Je[ah]?Yn.hp=(Qe.hp||0)-Xn:Xn&&Je[ac]&&await pe(Je[ac][ad],{details:{hp:(_(Je[ac])??Qe[bq]??0)-Xn}})
const ea=Dn[af](e=>e[ay]>0||/hit/[a_](e[bx]?.title||"")),ta=ea[af](e=>!e._fl)
if(ea[ab]&&wt("drain"))if(a7!==Qe[bH]&&Qe[bq]){const e=t(0,...ta.map(e=>e[ay]||0)),a=Je[ah]?Yn.hp??Qe.hp??0:_(Je[ac])??Qe[bq],r=t(a,n(Qe[bq],a+e))
Je[ah]?Yn.hp=r:Je[ac]&&await pe(Je[ac][ad],{details:{hp:r}}),Hn(dE+Je[ad]+" regains "+(r-a)+" Health"+(Je[ah]||Je[ac]?aV:bC))}else Hn(dE+Je[ad]+" has no Health to regain.")
if(wt("sapping-strike"))for(const e of ta)Hn("Sapping: "+e[ai]+" takes "+r((e[ay]||0)/3)+" more at the start of their next 3 turns (no Defense or Resistance).")
if(ea[ab]&&wt("persistent-effect")&&Hn("Persistent: "+tt[ad]+" stays on the spaces it hit: at the start of "+Je[ad]+"'s next 2 turns it hits everyone there again."),tt.ammunition_required&&Dn[ab]){const e=(Qe.techniques||[])[bc](e=>e&&e[aw]&&rt&&(e[aw][ak]===rt.$id||e[aw].slug===rt.$slug)),t=e&&e[dF],n=e=>t&&e&&(e[ak]&&t[ak]?e[ak]===t[ak]:(e.slug||e)===(t.slug||t)),a=(Qe[cZ]||[])[aP](),r=Je[ah]?a.findIndex(e=>e&&n(e.item)&&(e[cy]??1)>0):-1,i=t&&(t.slug||t)||dF
r>=0?(a[r]={...a[r],quantity:(a[r][cy]??1)-1},Yn[cZ]=a,Hn("Expendable Ammunition: 1 "+i+" spent ("+a[r][cy]+" left), already written.")):Hn("Expendable Ammunition: lower "+Je[ad]+"'s "+i+" by 1 with Change equipment.")}if(lt(cK)&&Dn[ab]&&Je[ah]){const e=(Qe[ao]||0)-Gn
Yn.hp=Qe.hp>0?0:(Qe.hp||0)-(Qe[aT]||0),Yn[ao]=e>0?0:e-5,Hn("Final: "+Je[ad]+" falls to "+Yn.hp+" Health and "+Yn[ao]+ke),Je[ac]&&!Je[ac][aF]&&await pe(Je[ac][ad],{out:a1})}Object.keys(Yn)[ab]&&await Qe[ba](Yn)
const na=(Zn||Kn||Qn)&&k(await f(game))
if(na&&await X(game,te(na,Je[ad],e=>e[af](e=>!(Zn&&"▲ Aim"===e||Qn&&/^[▲▼]?\s*flying/i[a_](e)))[aq](Kn&&!e[ag](c6)?[c6]:[]))),Dn[ab]){const e=(Je[ad]+" used "+tt[ad]+" on "+Dn.map(e=>e[ai])[aE](aK)+bC)[aP](0,150),t=Nn.map(e=>e[cE])[bc](e=>e&&aR===e.side),n={text:on,note:e+(t?" ~D"+(t[cw]?"x":"")+t.missed_by+db+t.hit_for+db+t[bU][ad]:""),state:cv}
await we(game,cs,dh,(zn?[n,{text:qn,state:cv},...Ee]:[n,...Ee])[aP](0,32))
const a=nt&&(!wt("unerring-attack")||ea[ab])&&k(await f(game))
if(a){const e={text:"R"+(nn&&nn[bd]||1)+aG+Je[ad]+aX+Dn[0][ai]+a9+tt[ad],state:cv,note:dv},t=(a[aI][bc](e=>dc===e.kind&&e[bj]===N)||{}).items||[]
let n=t[ab]-1
for(;n>=0;n--){const e=/^R(\d+) (.+?) → (.+?): (.+)$/[cL](s(t[n][cM]||""))
if(e&&+e[1]===(nn&&nn[bd]||1)&&y(e[2][aZ](/ \+\d+$/,""))===y(Je[ad])&&az!==e[3]&&y(e[4])===y(tt[ad]))break}const r=n<0?await ae(game,a[aI],e):a[aI].map(e=>dc===e.kind&&e[bj]===N?{...e,items:t.map((e,t)=>t===n?{...e,note:[e.note,dv][af](o)[aE](aG)}:e)}:e)
await X(game,{...a,fields:r})}}const aa=Nn[bc](e=>e[cE]),ra=aa?.[cE]||null,ia=Je[ac]?.[aF]&&!/:(counter|final)$|:wild/[a_](d[ap])?Nn[af]((e,t)=>t<(Bt||d.rush?1:Gt[ab])&&e[ai]===Kt[t][ad]&&cr===S(Kt[t][ac])):[]
let sa
if(ia[0]){const e=await scripts.sceneBonds({by:Te,request:i({ff:on,r:ia.map(e=>[e[ai],e[aR],e===aa&&ra.id])})}),t=ia[0]
w(e.spent),sa=e.turned,e.said&&(t[aj]+=e.said,t[cq]=(t[cq]||"")+e.card,t[bx]&&(t[bx].health=t[cq]))}const oa=Pt?Pt+" spends Determination (3 Valor, +5): the near miss hits. Say it in table talk.":""
Pn&&oa&&(Pn.determination=oa,Pn[aj]=oa+aG+Pn[aj])
const la=nn&&function(e,t){const n=e=>t[aY](t=>y(e[ad])===y(t[ad])||y(e[ad])[al](y(t[ad])+aG)),a=e=>!e[bI]&&e.of&&(e.of[ak]||e.of[ad]),r=e[aH][af](n).map(a)[af](Boolean)
return e=>n(e)||r[ag](a(e))}(De,nn[c7]),ca=nn?De[aH][af](e=>!e[aF]&&"enemy"===e.side&&la(e)):[],ma=ca[af](e=>!(e.out||Pe.fell[ag](e[ad])||(_(e)??1)<=0)),ua=!sa&&Pe.fell[ab]&&ca[ab]&&!ma[ab]?"The last enemy is down.":null
ua&&(Nn.at(-1)[aj]=(Nn.at(-1)[aj]||"")+aG+ua)
const da=Nn.map(e=>{const t=e._fl
return delete e._fl,t}),ha=(e,t)=>da[t]?a1==da[t]?a1:0:e[ay]
for(const e of Pe.finals||[]){const t=e[bI],n=(t[di]||[])[af](e=>e&&ay===e[cm]&&!1!==e.usable&&!E(t,e[ad])).sort((e,t)=>t.level-e.level||t[cJ]-e[cJ])
if(Me(t)&&(await Ce(game,[Je[ac]])).size)continue
const a=y((((t[bL]||{}).card_marks||[])[bc](e=>e[al]("fa:"))||"")[aP](3)),r=n[af](e=>y(e[ad])===a)[aq](n[aP](0,2))
e[ah]?await t[ba]({scene_state:Ne(t,b0)}):await pe(e[ac][ad],{details:{final:1}})
let i=null
oe(e[ad],be(t,bm)[af](e=>b0===e[dd]),"falling")
const s=se[aP]()
for(const t of r){let n
if(n=await Y({attacker:e[ad],technique:t[ad],defender:Je[ad],reach_ok:!0,action_id:(d[ap]||on)+db+e[ad]+":final"}),se=s[aq]((n.fired||[])[af](e=>!s[ag](e))),!n[aO]){i="Final Attack: falling, "+e[ad]+" strikes back with "+t[ad]+cC+n[aj]
break}}En[ax](i||"Final Attack: "+e[ad]+" has no Technique that reaches "+Je[ad]+bC)}const fa=Object.keys(Wn)[ab],pa=Ae[aE](aG)
for(const e of Nn)e.stamina_spent=An,ua&&(e.fight_over=ua),pa&&(e[aj]+=aG+pa),fa&&(e.jobs=Wn)
if(Tn&&Nn[0]&&(Nn[0][aj]=Tn+aG+Nn[0][aj]),ra&&(aa.beat.if_paid=aQ===ra.side?b_:ra[bU][a7]?a1:"hit"),1===Nn[ab])return Nn[0][ay]=ha(Nn[0],0),zn&&(Nn[0][aj]+=" Barrage: 3 Valor spent."),En[ab]&&(Nn[0][dC]=(Nn[0][dC]||[])[aq](En),Nn[0][aj]+=aG+En[aE](aG)),Nn[0]
const ga=e=>Nn.map(e),wa=ga(e=>e[cq])[af](o)[aE](aG)||null,ya=Nn[bc](e=>e.near_miss)
return{beat:Dn.map(e=>e.beat)[af](o),attack:ga(e=>e[aR]||e[ai]+(e[cp]?": already out":": out of reach"))[aE](" | "),targets:ga((e,t)=>({defender:e[ai],damage:ha(e,t),outcome:e[cq],out_of_reach:!!e[aO]})),damage:Nn[cU]((e,t,n)=>e+(+ha(t,n)||0),0),outcome:wa,notes:[...new Set(Nn[cX](e=>e[dC]||[])[aq](En))],stamina_spent:An,barrage_valor_spent:zn?3:0,fight_over:ua,near_miss:ya?ya[ai]+a9+ya.near_miss:null,valor_offer:ra,valor_spent:null,jobs:Nn[0].jobs,...Nn.at(-1)[bz]?{rush_blocked:Nn.at(-1)[bz]}:{},report:{title:Je[ad]+aX+ga(e=>e[ai])[aE](aK)+a9+ea[ab]+" of "+Nn[ab]+" hit",roll:ga(e=>e[ai]+aG+(e[aO]?"out of reach":e[cp]?"already out":e[bx]?e[bx].roll:e[aR]))[aE](ch),damage:ga((e,t)=>e[ai]+aG+(e[bx]?e[bx][ay]:ha(e,t)))[aE](ch),health:wa,left:ga(e=>e[bx]&&e[bx].left)[af](o)[aE](cC)||null},tell_them:(Dt?"Barrage (3 Valor): ":"")+ga(e=>e[aj])[aE](aG)+(An?aG+tt[ad]+" cost "+An+" Stamina once.":"")+(En[ab]?aG+En[aE](aG):"")}})(d,{...p,game,spent:B})
return!fe||"object"!=typeof fe||Array.isArray(fe)?fe:{...fe,spent:B}}(d,p).then(e=>e&&"object"==typeof e&&se[ab]?{...e,fired:se}:e)}})

