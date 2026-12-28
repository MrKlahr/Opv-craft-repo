// $craft {"referenceId":"01a24267-e7b0-727f-b8a7-ada2c11ade89","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="person",ad="name",af="filter",ag="includes",ah="ownSheet",ai="defender",aj="tell_them",ak="startsWith",al="referenceId",am="skill_files",ao="valor",ap="action_id",aq="concat",ar="rangedReduction",au="intuition",av="total",aw="technique",ax="push",ay="damage",az="charge",aA="weaken",aB="ammunition-limit",aC="whirlwind-attack",aD="standard",aE="isPlayer",aF=" ",aG="join",aH="people",aI="fields",aJ="strength",aK="number",aL="immune",aM="muscle",aN="out_of_reach",aO=", ",aP="defense",aQ="slice",aR="attack",aS="damage_type",aT="health_increment",aU="chance",aV=", already written.",aW="neutral",aX=" → ",aY="replace",aZ="grants",a$="resistance",a_="some",a0="down",a1="agility",a2="multiple-targets",a3="attack_roll",a4=" vs ",a5="test",a6="flunky",a7=": ",a8="update",a9="ultimate-damage",ba="find",bb="round",bc="square",bd="movement-limit",bf="defense_roll_bonus",bg="distances",bh="label",bi="spaces",bj=" to Defense and Resistance",bk="falls",bl="stamina",bm="flaw_files",bo="max_hp",bp="fileTypeSlug",bq="blast-radius",br="chain-attack",bs=": stopped by the barrier",bu="extra_damage",bv="set-up-limit",bw="report",bx="rush_blocked",bz="penalty",bA="attacker",bB=".",bC="rush-attack",bD="line-attack",bE="high ground",bF="toLowerCase",bG="npc_type",bH="$name",bI="flying",bJ="scene_state",bK="aura",bL="'s sweep never hits ",bM="ultimate-valor-limit",bN="split",bO="file",bP="specialization",bQ="critical_health_threshold",bR="character",bS="dexterity",bT="a blow to 0 Health",bU="target",bV="reload",bW="conditions",bX="none",bY=" is ",bZ="resolute",b$="Impaired Evasion",b_="miss",b0="final",b1="grappling-attack",b2="Last player end",b3="bonus",b4=" and ",b5="attribute",b6=")",b7="Critical Health",b8="max_valor",b9="blocked",cb="Ultimates used",cc="ramming-attack",cd="<one of these>",cf="cooldown-limit",cg="barrier",ch="; ",ci="increased-size",cj="Increased Size",ck="Support",cl="fromEntries",cm="core",co="Great Evasion",cp="already_out",cq="outcome",cr="ally",cs="fight",cu="base",cv="done",cw="deathblow",cx=").",cy="quantity",cz="cover",cA="summon",cB="critical hit",cC=". ",cD=" pays ",cE="valor_offer",cF="details",cG="move",cH="active_attributes",cI="ranged",cJ="core_power",cK="final-limit",cL="exec",cM="text",cN=" has ",cO="Sea-Cursed",cP="reposition",cQ="pull-limit",cR="drop-limit",cS="slow-limit",cT="duel:",cU="reduce",cV="stringify",cW="dead",cX="flatMap",cY="variant_modifiers",cZ="inventory",c$="technique_reach",c_="toFixed",c0=" spaces (",c1="technique_cards",c2="weapon_required",c3="defense_roll",c4="ignore_immunity",c5=" charges ",c6="▼ Prone",c7="entries",c8="Fighters",c9="|",db=":",dc="list",dd="does",df="trait_free_mods",dg="targets",dh="receipts",di="technique_view",dj=" (",dk="attack_profile",dl="resolve",dm=" beside ",dp="damage_profile",dq="'s row (",dr="launched",ds="Launched",du="allyfell",dv="ultimate",dw="value",dx="trackers",dy="Effects",dz="current",dA="boolean",dB=" Valor ",dC="notes",dD="3 Valor",dE="Drain: ",dF="ammunition"
const e=e=>{throw new Error(e)},t=Math.max,n=Math.min,a=Math.ceil,r=Math.floor,i=JSON.stringify,s=String,o=Boolean,l={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},c=["strength","agility"],m={fire:"fire",ice:"cold",lightning:"lightning",poison:"poison",wind:"nature",earth:"nature"},u=e=>{const t=/^([A-Z]+)(\d+)/[cL](e&&e[bc]||"")
return t?[t[1][bN]("")[cU]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let d=0
const h=e=>/^f/i[a5](e)?6.56:/^km/i[a5](e)?.002:2
async function f(game){const e=JSON.parse(JSON[cV](await game.currentState.get())),t=e.map&&e.map.grid&&e.map.grid[bc]
return d=t&&t[dw]?h(t.unit):0,e}function p(e,t,n){if(d)return e/d
const a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0,s=i>=2?e/i:1.5
return s>=3.3?e/6.56:s<.2?500*e:e/2}const g={character:"Character",monster:"Monster"},w="Valor combat",y=e=>String(e??"")[bF](),k=e=>(e&&e[dx]||[])[ba](e=>e[ad]===w),_=e=>{const t=e&&e[cF]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cL](n??"")
return aK==typeof n?n:a?+a[1]:null}
function b(e,t){const n=t?.[cF],a=n?.leader,r={}
if(a>0&&a6===e?.[bG]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:"soldier",max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[bO]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bN](aO))if(t){const[e,n]=t[bN](aF)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[am]=t("Fight skills",e[am]),r[bm]=t("Fight flaws",e[bm]),r[aP]=n["Fight Defense"]??e[aP],r[a$]=n["Fight Resistance"]??e[a$],r[cG]=n["Fight Move"]??e[cG],r[bf]=(e[bf]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[ab]?Object.create(e,Object[cl](Object[c7](r).map(([e,t])=>[e,{value:t}]))):e}const v=e=>String(e||"")[bN]("-").map(e=>e[aQ](0,1).toUpperCase()+e[aQ](1))[aG](aF),S=e=>e?e[aE]?cr:e.side||aW:aW,x=e=>Boolean(e)&&!e.out
function q(e,t){if(!e||!t||e===t||!e[bg])return null
let n=e[bg][t[ad]]
if(aK!=typeof n){const a=Object.keys(e[bg])[ba](e=>y(e)===y(t[ad]))
n=a?e[bg][a]:null}return aK==typeof n?p(n,e,t):null}const M=(e,t)=>{const n=q(e,t)
return null!=n&&n<=1.5},j=(e,t)=>aW===S(t)?[]:e[aH][af](e=>e!==t&&x(e)&&aW!==S(e)&&S(e)!==S(t)),C=(e,t)=>aW===S(t)?[]:e[aH][af](e=>e!==t&&x(e)&&S(e)===S(t)),R=e=>Math[bb](2*e)+" m",T=e=>e[a_](e=>"▼"===e.sign&&"solid"===e.body)
function $(e){return e&&"—"!==String(e).trim()?String(e)[bN](" | ").map(e=>e.trim())[af](Boolean).map(e=>{const t="▲"===e[0]||"▼"===e[0]?e[0]:"",n=(t?e[aQ](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[a5](n),body:y(n[aY](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function F(e,t){const n=y(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cL](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cL](y(t))||[0,0])[1])
if(n[ak]("line")){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[ak]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[ak]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ag]("area")}
if(n[ak]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}const O=(e,t)=>e?.[aI][ba](e=>"records"===e.kind&&c8===e[bh])?.[c7]?.[ba](e=>y(e.ref?.[ad])===y(t))||null
function I(e){for(const t of e[aH])for(const n of e[aH]){const e=t!==n&&t[bg]?t[bg][n[ad]]:null,a=u(t),r=u(n),i=a&&r?Math.hypot(a[0]-r[0],a[1]-r[1]):0
if(aK==typeof e&&i>=2)return p(e,t,n)/i}return null}const N="Moves used",P=e=>e?.[ba](e=>"Fight ID"===e[bh])?.[cM]||"legacy"
async function D(game,e){const t=P(e),n=(await pe(game))?.[cs]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}function A(e,t){const n=k(e)?.[aI][ba](e=>b2===e[bh]),[,a,r]=String(n?.[cM]||"")[bN](c9),i=u({square:r}),s=u(t),o=I(e)
return t&&a===t[ad]&&i&&s&&o?Math.hypot(i[0]-s[0],i[1]-s[1])*o:null}const E=(e,t)=>{const n=t=>((e||[])[ba](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[bo]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aT]||0)},W=(e,t)=>{const n=e.forms?.[ba](e=>e?.key&&cu!==e.key&&e[ad]&&y(t)[ag](y(e[ad])))
return n&&n.key!==(e.active_form||cu)&&n[ad]},z=e=>Boolean(e&&(e[bO]||e.of)),H=e=>(e&&e[am]||[])[a_](e=>e&&"expanded-reach"===e.key)
async function V(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}const B=new WeakMap,L=(e,t)=>((e,t)=>(e.terrain[ba](e=>(e=>"impassable"===e.kind||b9===e.movement)(e)&&(e=>{let t=B.get(e)
if(!t){B.set(e,t=new Set)
for(const n of e.squares||[]){const[e,a=e]=n[bN](db).map(e=>u({square:e}))
for(let n=e[0];n<=a[0];n++)for(let r=e[1];r<=a[1];r++)t.add(n+","+r)}}return t})(e).has(t[0]+","+t[1]))||{})[ad])(e,t),U=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0])),G=(e,t)=>/damage/[a5](t)&&(e&&e[am]||[])[a_](e=>e&&[e.key,e[bP]][a_](e=>"advancedarmament"===y(e)[aY](/\W/g,""))),J=(e,t)=>(e&&e[am]||[])[a_](e=>e&&[e.key,e[bP]][a_](e=>y(e)[aY](/\W/g,"")===t[aY](/-/g,""))),K={drenching:"wet",electrifying:"electrified","frost-over":"icy",ignite:"aflame","volatile-coating":"flammable"}
function Q(e){const t=i(e)
let n=2166136261
for(let e=0;e<t[ab];e++)n=Math.imul(n^t.charCodeAt(e),16777619)
return(n>>>0).toString(36)}function Z(e,t,n){const a=O(e,t[ad]),r=$((e=>{const t=e&&e[aI][ba](e=>cM===e.kind&&dy===e[bh])
return t?t[cM]:""})(a)),i=[]
if(t[ah]&&n)for(const e of n[bW]||[])a&&/ \(fight\)$/i[a5](e)||i[ax](y(e).trim())
if(t[ac]?.[cF]?.[bW])for(const e of s(t[ac][cF][bW])[bN](","))i[ax](y(e).trim())
const l=t[ah]&&n?(n.temporary_effects||[]).map(e=>y(e.source))[af](o):[],c=r[af](e=>e.sign&&e.body[ag](db)&&!(e.timed&&n?.timed)&&!l[a_](t=>e.body[ak](t+db))),m=e=>r[ba](t=>t.body[ak](e))||null
return{row:a,pending:c,item:m,solid:T(r),has:e=>!!m(e)||i[a_](t=>t[ak](e))}}function X(game,{name:e,...t}){return game.currentState.update({trackers:{[w]:t}})}const Y=(e,t,n)=>({...e,fields:e[aI].map(e=>c8!==e[bh]?e:{...e,entries:(e[c7]||[]).map(e=>e.ref&&y(e.ref[ad])===y(t)?{...e,fields:e[aI].map(n)}:e)})}),ee=(e,n,a)=>Y(e,n,e=>e[bh]===a?{...e,value:t(0,(e[dw]||0)-1)}:e)
function te(e,t,n){return Y(e,t,e=>{if(cM!==e.kind||dy!==e[bh])return e
const t=n($(e[cM]).map(e=>e.raw))
return{...e,text:t[ab]?t[aG](" | "):"—"}})}function ne(e){return aK!=typeof e?0:e<=-5?-2:e<0?-1:e>=10?1:0}async function ae(game,e,t){const n=e[ba](e=>e[bh]===N)||e[ba](e=>cb===e[bh]),a=(n?.items||[])[aq](t)
if(a[ab]>16){const{id:t,rows:n}=await D(game,e),r=a.splice(0,a[ab]-16)
await we(game,cs,"moves",{id:t,rows:n[aq](r)})}const r={kind:dc,label:N,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}let re=null,ie=null,se=[]
const oe=(e,t,n)=>{for(const a of t||[])se[ag](e+c9+a[ad]+c9+n)||se[ax](e+c9+a[ad]+c9+n)}
async function le(game,e,t,n,a,r){re?re[ax]([e,t,n,a,r]):await ce(game,[[e,t,n,a,r]])}async function ce(game,e){const t=await f(game),n=k(t)
if(!n||!e[ab])return
const a=await game.currentState.turnOrder()
let r=a?.[dz]&&y(a[dz])
const i=e.map(([e,t,n,i])=>(i=[i,r&&r===y(s(e)[aY](/ \+\d+$/,""))&&az!==t?(r=null,"t"):""][af](o)[aG](aF),{text:"R"+(a&&a[bb]||1)+aF+e+aX+t+a7+n,state:cv,...i?{note:i}:{}})),l=e[ba](e=>e[4]),c={...n,fields:await ae(game,n[aI],i)}
await X(game,l?ee(c,l[0],l[4]):c)}const me=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],ue=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[a5](e)
function de(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[bN](/(?<=\.)\s+/),o=s[a_](e=>/^hit normally by/i[a5](e)&&ue(e,t))
for(const e of s){const s=e[bF](),l=s[bN](db)[0]
s[ak]("immune to")&&(s[ak]("immune to all")||ue(l,t))&&(o?r.counter=!0:n&&!s[ag]("even from haki")||(r[aL]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cL](s),m=s[ak]("strong against")?b3:s[ak]("weak against")?bz:""
c&&c[3]?c[3]===t&&i("+"===c[1]?b3:bz,c[2]):c&&m&&(l[ag]("all attacks")||ue(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cL](s)
u&&a&&i(ar,u[1]),s[ag]("halve every damage increment")&&(r.halve=!0)}return r}async function he(game,e,t,n){const a=k(e),r=[][aq](t||[]),i={},s=a&&r[ab]&&await ye(game,"Promoted")||{},o=r[ab]?r[af](e=>!s[e])[ab]:1
if(a){const{name:e,...t}=a
i[dx]={[w]:{...t,fields:a[aI].map(e=>"count"===e.kind&&"Flunkies standing"===e[bh]?{...e,value:Math.max(0,(e[dw]||0)-o)}:e)}}}return r[ab]&&(i[aH]=Object[cl](r.map(e=>[e,{out:n?cW:a0}]))),(i[dx]||i[aH])&&await game.currentState.update(i),a}const fe="Script Memory",pe=async(game,e)=>await game.files(fe).get(fe)||(e?await game.files(fe).create({name:fe,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),ge=async(game,e,t)=>{const n=await pe(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[cV](a))}
async function we(game,e,t,n){const a=await pe(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[a8]({[e]:r})}const ye=(game,e)=>ge(game,"marks",e),ke=" Valor, already written.",_e=". Nothing was rolled.",be=(e,t)=>(e&&e[am]||[])[aq](e&&e[bm]||[])[cX](e=>(e&&e.tr||[])[af](e=>e&&e.when===t).map(t=>({does:t[dd],n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ad]||e.key||"a Skill",crit:!!t.only_critical}))),ve=e=>e&&(e[ao]||0)>=2&&be(e,bk)[a_](e=>"stand"===e[dd])?-(e[aT]||Math.ceil((e[bo]||0)/5)):0,Se=e=>!!e&&aK==typeof e.hp&&e.hp<=ve(e),xe=e=>!!e&&!Se(e)&&(e.hp||0)<=(e[bQ]||0),qe=e=>xe(e)?be(e,"critical"):[],Me=(e,t)=>e[af](e=>e[dd]===t)[cU]((e,t)=>e+t.n,0),je=(e,t,n=[...t?.modifiers||[],...t?.[cY]||[]].map(e=>e.key||e))=>n[ag](bC)||!n[ag](cc)&&(e?.[df]||[])[a_](e=>bC===(e.key||e)),Ce="f5x"
async function Re(game,e="Run Fight."){throw new Error((await pe(game))?.[cs]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}async function Te(e,t){const n=await scripts.fightMoves({by:Ce,timed:JSON[cV](t)})
return n.spent.forEach((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Internal to Fight. Never run it.",input:{by:{type:"string",optional:true},attacker:{type:"string",optional:true},attacker_name:{type:"string",optional:true},attack:{type:"object",optional:true},technique:{type:"string",optional:true},defender:{type:"string",optional:true},defender_name:{type:"string",optional:true},defense:{type:"string",enum:["standard","dodge","resolute","muscle","aura","intuition"],default:"standard"},attack_mod:{type:"integer",optional:true},defense_mod:{type:"integer",optional:true},cover:{type:"boolean",optional:true},high_ground:{type:"boolean",optional:true},dark:{type:"boolean",optional:true},reach_ok:{type:"boolean",optional:true},extra_move:{type:"boolean",optional:true},ranged:{type:"boolean",optional:true},haki:{type:"boolean",optional:true},extra_damage:{type:"integer",optional:true},ignore_immunity:{type:"boolean",optional:true},with:{type:"array",optional:true,items:{type:"string"}},targets:{type:"array",optional:true,items:{type:"string"}},leaps:{type:"array",optional:true,items:{type:"string"}},spare:{type:"array",optional:true,items:{type:"string"}},saved:{type:"boolean",optional:true},rush:{type:"boolean",optional:true},find_rush:{type:"boolean",optional:true},deathblow:{type:"boolean",optional:true},action_id:{type:"string",optional:true},pip:{type:"string",optional:true},barrage:{type:"array",optional:true,items:{type:"integer",minimum:0},maxItems:3}},async run(d,p){if(d.by!==Ce){const e=d[aR]||d,t=Object[cl]([bA,aw,ai,dg,"leaps",cw][af](t=>e[t]).map(t=>[t,e[t]]))
return Re(p.game,"Nothing was rolled. Run Fight with this attack"+(t[aw]?a7+i({attack:t}):bB))}return async function(d,p){if(d.by!==Ce)return Re(p.game)
const w=p.game,T=w.currentState,B=[0,0,0],Y=new Map,game={currentState:{get:()=>T.get(),turnOrder:()=>T.turnOrder(),update:(...e)=>(B[0]++,T[a8](...e))},files:e=>{const t=w.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+c9+(n[al]||n.slug||n[ad]||n),i=r&&Y.get(r)
if(i)return i
B[1]++
const s=await t.get(n,a)
return r&&s&&Y.set(r,s),s},getMany:(e,...n)=>(B[1]+=(e||[])[ab]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(B[2]++,w.roll(...e)),playerCharacter:async()=>{const e=Y.get("pc")||(B[1]++,await w.playerCharacter())
return e&&Y.set("pc",e),e},currentLocation:()=>(B[1]+=2,w.currentLocation()),get currentTurn(){return w.currentTurn}},fe=await(async(d,{game,spent:p})=>{const w=e=>e.forEach((e,t)=>{p[t]=(p[t]||0)+e}),T=e=>({attack:null,damage:0,stamina_spent:0,...e}),B=e=>e[ad]+" is already "+e[ac].out,Y=async e=>{try{return await fe(e)}catch(e){if(e?.code)throw e
return{tell_them:"it could not run ("+e.message+cx}}},fe=async e=>{let t=[4,14,3]
try{const n=await scripts.fightAttack({by:Ce,extra_move:!0,...e})
return t=n.spent||t,n}finally{w(t)}}
re=ie=null,se=[]
const pe=(e,t)=>game.currentState.update({people:{[e]:t}}),ye=async()=>{const e=await f(game),t=k(e)
if(t)for(const n of e[aH])!n[bO]||cr!==n.side||n[aE]||n.out||O(t,n[ad])||(n.out="watching")
return e},Re=(e,t)=>e?.[ba](e=>e?.key===t),$e=(e,t)=>!!Re(e?.[bm],t),Fe=e=>e?.[bJ]?.overdrives_used||[],Oe=(e,t)=>({...e[bJ],overdrives_used:Fe(e)[aq](t)}),Ie={on:!1,die:null,fell:[]},Ne=await ye()
s(d[ap]||"")[ab]>140&&(d={...d,action_id:"h"+Q([d[ap]])})
const Pe=[]
d.with?.[ab]>7&&(Pe[ax]("Only the first 7 in with counted; left out: "+d.with[aQ](7)[aG](aO)+bB),d={...d,with:d.with[aQ](0,7)}),d[bA]||(d={...d,attacker:(await game.currentState.turnOrder())?.current}),d[bA]||e("No fight turn is open: run Fight with attack {attacker: <their name>, technique: "+d[aw]+", defender: "+d[ai]+"}.")
const De=(e,t)=>{const a=(e,t)=>{e=y(e),t=y(t)
const a=Array.from({length:t[ab]+1},(e,t)=>t)
for(let r=1;r<=e[ab];r++){let i=a[0]
a[0]=r
for(let s=1;s<=t[ab];s++){const o=a[s]
a[s]=n(a[s]+1,a[s-1]+1,i+(e[r-1]===t[s-1]?0:1)),i=o}}return a[t[ab]]},r=e[aQ]().sort((e,n)=>a(e,t)-a(n,t))[0]
return r&&a(r,t)<=s(t)[ab]/2?r:""},Ae=await ge(game,cs,dh)||[],Ee=e=>{const t=Ae[ba](t=>t[cM]===e)
return t?{duplicate:!0,stamina_spent:0,tell_them:t.note+" This attack was already applied."}:null},We=d[ap]&&"id:"+d[ap],ze=We&&Ee(We)
if(ze)return ze
const He=e=>{const t=y(e),n=e=>y(e[ad])[aY](/ \d+$/,"")===t
return Ne[aH][ba](e=>y(e[ad])===t)||Ne[aH][ba](e=>n(e)&&!e.out)||Ne[aH][ba](n)},Ve=async e=>await game.files("Character").get(e)||await game.files("Monster").get(e),Be=async e=>e&&g[e[bp]]?game.files(g[e[bp]]).get(e):null,Le=async(t,n,a)=>{const r=n&&He(n)||He(t)||null
let i=null
if(r?.[bO]&&(i=await Be(r[bO])),!i&&r?.of&&(i=await Be(r.of)||r.of[ad]&&await Ve(r.of[ad])),i||(i=await Ve(t)),!i){const n=Ne[aH][af](e=>!e.out&&(e[bO]||e.of)).map(e=>e[ad])
e("No Character or Monster called "+t+" (the "+a+cx+(n[ab]?" Run Fight again with attack "+a+a7+(De(n,t)||cd)+". In the scene: "+n[aQ](0,8)[aG](aO)+bB:""))}const s=r?!r[bO]:!!n&&y(n)!==y(i[bH])
return{file:b(i,r),person:r,name:r?r[ad]:n||i[bH],ownSheet:bR===i.$fileTypeSlug&&!s}},Ue=await Le(d[bA],d.attacker_name,bA),Ge=/:final$/[a5](d[ap]||"")
!Ge&&Ue[ac]&&Ue[ac].out&&e(Ue[ad]+bY+Ue[ac].out+" and cannot attack"+_e)
const Je=Ue[bO],Ke=Je.equipped?.weapon
if(Ke&&(Ke.$id||Ke[al]||Ke.$slug||Ke.slug)){const t=[Ke.$id,Ke[al]][af](o),n=[Ke.$slug,Ke.slug][af](o),a=e=>!!e&&(e===Ke||[e.$id,e[al]][af](o)[a_](e=>t[ag](e))||[e.$slug,e.slug][af](o)[a_](e=>n[ag](e)));(Je[cZ]||[])[a_](e=>a(e&&e.item)&&(e[cy]||0)>0)||e(Je[bH]+"'s equipped weapon is not in their inventory: clear it with Change equipment"+_e)}const Qe=y(d[aw])
Qe||e("Run Fight again with attack technique set to a known attack.")
const Ze=Je[di]||[],Xe=e=>/damage|weaken/[a5](e[cm])
let Ye=((e,t,n,a=y(t).trim(),r=e=>y(e[ad])[aY](/\s*\(.*\)$/,""))=>{for(const i of[e[af](n),e])for(const e of[e=>y(e.key)===a||y(e[ad])===a,e=>r(e)===a,e=>r(e)[bN](a7).pop()===a,e=>(aF+y(e[ad])+"| "+r(e)+c9)[ag](aF+a+c9)]){const n=a?i[af](e)[af]((e,t,n)=>n.findIndex(t=>y(t[ad])===y(e[ad]))===t):[]
if(n[1])throw new Error('"'+t+'" fits '+n.map(e=>e[ad])[aG](b4)+". Nothing was used. Send one of these names.")
if(n[0])return n[0]}})(Ze,d[aw],Xe)
if(!Ye&&/^basic[- ]strike$/[a5](Qe)&&(Ye=function(e){const t=e.attacks||{},n=(t[aJ]||0)>=(t[a1]||0)?aJ:a1
return{key:"basic-strike",name:"Basic Strike",core:ay,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cH]||{})[a1===n?bS:aM]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(Je)),!Ye){const t=Ze[af](Xe).map(e=>e[ad])
e(Je[bH]+" has no Technique "+d[aw]+bB+(t[ab]?" Run Fight again with attack technique: "+(De(t,d[aw])||cd)+". Attacks: "+t[aG](aO)+bB:""))}!1===Ye.usable&&e(Ye[ad]+" can't be used now (weapon, ammunition or synchronization not ready).")
{const t=W(Je,Ye[ad])
t&&e(Je[bH]+" is not in "+t+" form. Run Transform with character "+Je[bH]+" and form "+t+", then attack again.")}const et=a9===Ye[cm],tt=ay===Ye[cm]||et
tt||aA===Ye[cm]||e(Ye[ad]+" is a "+(Ye[cm]||"support")+" Technique, not an attack (a Boost, Healing or Barrier: run Fight with boost).")
let nt=null
try{nt=await game.files("Technique").get(Ye[ad])}catch(e){nt=null}const at=nt?.modifiers||[],rt=nt?.[cY]||[],it=Ge?[]:(nt?.limits||[])[aq](nt?.variant_limits||[]),st=e=>Re(it,e)?.rank||0,ot=st("initiative-limit"),lt=st(cf),ct=[ot&&"ob"+ot,lt&&"cd"+lt,st(aB)&&"am"][af](o)[aG](aF)||null,mt=st("temporary-limit")?2:3,ut=Re(Je[c$],Ye.key),dt=!!Re(it,"mercy-limit"),ht=!0===d[cw]&&tt&&!dt,ft=[...at.map(e=>e.key),...Ye[df]||[],...rt.map(e=>e.key)],pt=e=>ft[ag](e)
if(d.find_rush&&!d.rush&&je(Ye,nt))return{rush:1,technique:Ye[ad]}
const gt=G(Je,Ye[cm]),wt=(yt=Je,kt=Ye[cm],_t=ft,G(yt,kt)||/damage/[a5](kt)&&_t[ag]("phasing-attack"))
var yt,kt,_t
const bt=(vt=Je,St=(ut?F(ut.reach,ut.radius):null)||function(e,t,n){if("boost"===n||"transformation"===n||"healing"===n||cg===n)return null
const a=t=>{const n=(e||[])[ba](e=>e.key===t)
return n?n.rank||1:0},r=a1===t||"spirit"===t?1:aJ===t?-1:0,i=a(bD),s=a(bq),o=a("ranged-technique")
return i?{spaces:(aJ===t||a1===t?2*i:3*i+("spirit"!==t||ay!==n&&a9!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aC)>0}:{spaces:1,ranged:!1,area:[aC,a2,bC,br][a_](e=>a(e)>0)}}(at,y(Ye[b5]||aJ),Ye[cm]),St&&!St[cI]&&St[bi]<=1&&H(vt)?{...St,spaces:2}:St)
var vt,St
const xt=dA==typeof d[cI]?d[cI]:!(!bt||!bt[cI]),qt=k(Ne)||null,Mt=async(e,t,n)=>{const a=Z(e,t,n),r=a.pending[ab]&&await Te(p,{parse:a.pending}),i=n.timed||{}
return a[aZ]={move:0,defense:0,resistance:0,physical:0,energy:0,defense_roll:0,...r.sum},a[aZ].physical+=i["Fight physical damage"]||0,a[aZ].energy+=i["Fight energy damage"]||0,a[aZ][a3]=(a[aZ][a3]||0)+(i["Fight attack rolls"]||0),a.named=r.named||[],a},jt=await Mt(qt,Ue,Je)
let Ct,Rt
const Tt=(Je[cG]||0)+jt[aZ][cG],$t=Tt+Me(be(Je,cG),"swift"),Ft=Ue[ac]&&function(e,t,n,a,r){const[,i,s,,o]=(k(e)?.[aI]?.[ba](e=>b2===e[bh])?.[cM]||"")[bN](c9),l=u({square:s}),c=u(t),m=l&&c&&(r?(e=>{const t=e.map&&e.map.grid&&e.map.grid[bc]
return t&&t[dw]?t[dw]/h(t.unit):I(e)})(e):I(e))
if(!m||t.out||i!==t[ad])return null
const d=(r?((e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)})(r,l,c):Math.hypot(l[0]-c[0],l[1]-c[1]))*m,f=Math.max(0,n)*(a?2:1)+(+o||0)
if(d<=f+.75)return null
const p=Math.floor(f/m)
return"Nothing was changed. "+t[ad]+" moved "+d[c_](1)+" spaces this turn ("+s+" to "+t[bc]+"); their Move is "+f+dj+p+" squares). Put them within "+p+" squares of "+s+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(Ne,Ue[ac],$t,!0===d.extra_move,Ue[ac][bc]?await(Ct=V(game,Ne)):null)
if(Ft)return T({refused:!0,moved_too_far:!0,notes:[Ft],tell_them:Ft})
const Ot=Ue
let It=null
const Nt=d.barrage?.[ab]?d.barrage:null,Pt=Nt?3:0,Dt=()=>!It&&Ue[ah]&&(Je[ao]||0)-Pt>=3&&!(Ue[ac]&&(Ue[ac][aE]||cr===Ue[ac].side))&&("master"===Je[bG]||["boss","saga-boss","legend"][ag](s(Je.threat_rank||""))),At=(e,n,r,i,s)=>{if(null==s||!bt||!0===d.reach_ok||r.has("held")||r.has("immobilized, held by "+y(e[ad])))return null
const o=st("landbound-limit"),l=((e,t,n,a,r=n?.[cI])=>t.has(bI)&&!e.has(bI)&&(a||!r&&!n?.area))(jt,r,bt,o,xt),c=st("minimum-range-limit")
if(c&&s<=c+.01){const t=n[ad]+bY+s[c_](1)+" spaces from "+e[ad]+": too close for "+Ye[ad]+" (Minimum Range "+c+cx
return T({out_of_reach:!0,too_close:!0,outcome:null,notes:[t],near_miss:null,tell_them:t+" Move away first or choose another Technique"+_e})}if(l||s>bt[bi]+.5){const r=t(0,Tt),m=j(i,e[ac])[af](t=>{const n=q(e[ac],t)
return null!=n&&n<=bt[bi]+.5&&!(c&&n<=c+.01)}).map(e=>e[ad]),u=(Je[c$]||[]).map(e=>({r:F(e.reach,e.radius),t:Re(Ze,e.key)}))[af](e=>e.r&&e.t&&e.t.key!==Ye.key&&!1!==e.t.usable&&[ay,aA,a9][ag](e.t[cm])&&s<=e.r[bi]+.5).map(e=>e.t[ad]),d=l?o?n[ad]+" is Flying and "+Ye[ad]+" is Landbound: from the ground it cannot reach a flyer.":n[ad]+" is Flying: from the ground only a ranged, line or blast Technique reaches them.":n[ad]+bY+s[c_](1)+c0+R(s)+") from "+e[ad]+ch+Ye[ad]+" reaches "+(bt[bi]<=1?"only someone beside them":bt[bi]+c0+R(bt[bi])+b6)+bB,h=t(1,a(s-bt[bi])),f="Not rolled. "+e[ad]+(l?" needs another Technique or another target.":h<=r?" must close "+h+" space(s) ("+R(h)+") toward "+n[ad]+" with their Move first.":" cannot close "+h+" spaces this turn (Move "+r+"). They move closer and attack nobody"+(m[ab]?", or attack someone in reach: "+m[aG](aO):"")+bB)
return T({out_of_reach:!0,who:e[ac][ad],at:n[ac][ad],moveLimit:$t,gap:!l&&h<=r?h:null,closer:!l&&h>r&&r?r:null,outcome:null,notes:[d],in_reach:m,other_techniques_that_reach:u,near_miss:null,tell_them:d+aF+f})}return null},Et=async(e,i,h,f)=>{const g=await ye(),w=e=>e[ac]?{...e,person:g[aH][ba](t=>t[ad]===e[ac][ad])||e[ac]}:e,b=w(Ot),x=w(e),R=k(g)||null,F=x[bO],O=F[bG]||"normal",I=a6===O
if(x[ac]&&x[ac].out)return T({already_out:!0,defender:x[ad],notes:[B(x)+bB],tell_them:B(x)+bB})
const N=await Mt(R,x,F),P=q(f||b[ac],x[ac]),D=h?null:At(b,x,N,g,P)
if(D)return D
let A=null
{const e=jt.item(cg),t=h||wt||null!=P&&P<=1.5?null:N.item(cg)||(e&&!/selective/[a5](e.body)?e:null)
if(t&&R){const n=t===e?b[ad]:x[ad],a=+(/barrier (\d+)/[cL](t.body)||[0,1])[1],r=Ye[cJ]||1,i=await game.roll("1d10+"+r,{reason:Ye[ad]+" against the barrier around "+n,kind:aU}),s=await game.roll("1d10+"+a,{reason:"the barrier around "+n+" (Core Power "+a+b6,kind:aU}),o=te(R,n,e=>e[af](e=>e!==t.raw))
if(await X(game,o),R[aI]=o[aI],A="The barrier around "+n+" breaks ("+i[av]+a4+s[av]+"): "+Ye[ad]+(i[av]>=s[av]?" goes through.":" stops there and does nothing."),i[av]<s[av])return await le(game,b[ad],x[ad],Ye[ad],ct,pn),{beat:{by:b[ad],move:Ye[ad],at:x[ad],result:"stopped by breaking barrier around "+n},attack:b[ad]+aF+Ye[ad]+bs,damage:0,outcome:null,notes:[A],left_behind:[],stamina_spent:0,near_miss:null,valor_offer:null,valor_spent:null,report:{title:b[ad]+aX+x[ad]+bs,roll:i[av]+a4+s[av]+" (Core Power)",damage:bX,health:null,counted:null,left:null},tell_them:A}}}const E=y(Ye[b5]||aJ),W=c[ag](E)
let z=function(e,t){if(t[aS]&&bX!==t[aS])return y(t[aS])
const n=(e[c1]||[])[ba](e=>e.key===t.key)
if(n&&n[aS]&&bX!==n[aS])return y(n[aS])
const a=y(e[dk])
return me[ba](e=>ue(a,e))||"crush"}(Je,Ye)
const G=s(Je[dk]||""),K=Re(Je[c1],Ye.key)||{},Q=/^weapon \(.*?\)+:\s*([a-z]+)/i[cL](G),Y=Q?Q[1][bF]():null,ee=!!Y&&(!0===Ye[c2]||W&&z===Y),ae=!0===Ye.haki||!0===K.haki||J(Je,"conquerors-coating")||function(e,t,n,a,r){const i=String(e||"")[bF](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cL](i),o=s?s[1]:null,l=!!o&&(t&&!0===t[c2]||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[a5](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[a5](i)&&!l&&n&&!a}(G,Ye,W,xt,z),re=dA==typeof d.haki?d.haki:ae,se=ee&&/seastone/i[a5](G),ce=ee&&/critical hit with this weapon needs a margin of (\d+)/i[a5](G)?+/needs a margin of (\d+)/i[cL](G)[1]:10,fe=ee&&/critical hit deals 1 extra damage increment/i[a5](G),ge=F[cH]||{},we=[aM,bS,au,bK][ba](e=>pt({muscle:"muscular",dexterity:"dexterous",intuition:"intuitive",aura:bK}[e]+"-strike"))||l[E]||aM
let ke=we,_e=0,Se=0
const je={dodge:bS,muscle:aM,aura:bK,resolute:dl,intuition:au}
let Ne=!h&&je[d[aP]]?d[aP]:aD
const Pe=[]
aD!==Ne&&je[Ne]===ke&&(Pe[ax](v(Ne)+" against a matching attack is the standard defense"),Ne=aD)
const De=(F[ao]||0)>=2,Ae=(F.sources||[])[a_](e=>["observation-haki","mantra"][ag](y(e?.slug||e)))
aD===Ne||aA!==Ye[cm]||Ae&&au===Ne||(ke=je[Ne],_e=bZ===Ne&&De?0:-1,_e&&Pe[ax]("-1 defense: "+ke+" in place of "+we+" against a Weaken"),Ne="weaken-substitute")
const Ee=e=>{Pe[ax](e+": standard defense used"),Ne=aD}
bZ!==Ne||De||Ee("Resolute Defense needs Valor 2 ("+F[bH]+cN+(F[ao]||0)+b6)
const We=[2,4,6,8,10,12][n(5,r(t(0,(Je.level||1)-1)/5))],ze=We*(1+new Set((d.with||[]).map(y)[af](e=>e!==y(b[ad]))).size)
bK===Ne&&x[ah]&&(F[bl]||0)<ze&&Ee("Aura Deflect needs "+ze+" Stamina ("+F[bH]+cN+(F[bl]||0)+b6),au!==Ne||Ae||Ee("Intuition against a Damage attack needs Observation Haki")
const Ve="Observation Haki: defends with Intuition"
au===Ne?(ke=au,Ne=aD,Pe[ax](Ve)):Ae&&aD===Ne&&aA!==Ye[cm]&&(ge[au]||0)>(ge[ke]||0)&&(Pe[ax](Ve+" (higher than "+ke+b6),ke=au),aM===Ne&&W&&Ee("Muscle Guard works only against Spirit or Mind attacks"),"dodge"!==Ne&&aM!==Ne&&bZ!==Ne||(ke=je[Ne]),bK===Ne&&(ke=bK,Se=We)
const Ue=[]
let Ge=0,Ke=0
const Qe=(e,t,n)=>{t&&(e?Ge+=t:Ke+=t,Ue[ax]((t>0?"+":"")+t+(e?" attack: ":" defense: ")+n))}
if(b[ac]&&x[ac]){const e=C(g,b[ac])[af](e=>e!==x[ac]&&M(e,x[ac]))
if(e[ab]&&Qe(1,n(2,e[ab]),"flanked, "+e[aQ](0,3).map(e=>e[ad])[aG](b4)+dm+x[ad]),J(Je,"team-tactics")&&M(b[ac],x[ac])&&e[a_](e=>!M(e,b[ac]))&&Qe(1,1,"Team Tactics"),xt&&!M(b[ac],x[ac])){const e=[]
for(const t of j(g,b[ac])[af](e=>M(b[ac],e))[aq](H(F)&&null!=P&&P<=2.5?[x[ac]]:[]))$e(await Be(t[bO]||t.of),"unthreatening")||e[ax](t)
e[ab]&&Qe(1,-1,"pressed, "+e[0][ad]+" is beside "+b[ad])}}!0!==d.high_ground&&!jt.has(bE)||!xt||N.has(bE)||Qe(1,1,bE),jt.has("aim")&&xt&&(P??0)>=4.5&&Qe(1,2,"Called Shot"),y(Je.crew_order)===y(en+"|attack:"+x[ad]+"|co")&&Qe(1,1,"Captain's Orders"),(!0===d.dark||N.has("darkness")||N.has("in darkness"))&&Qe(1,-1,"target in darkness"),jt.has("shaken")&&Qe(1,-1,"attacker Shaken"),"master"===(Je[bG]||"normal")&&Qe(1,1,"Master"),Qe(1,jt[aZ][a3]||($e(Je,"impaired-accuracy")?-1:0),jt[aZ][a3]>0?"Great Accuracy":"Impaired Accuracy")
const Ze=!wt&&b[ac]&&x[ac]&&function(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math.hypot(n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[bb](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&L(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[a_](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[a_]((e,t,n)=>t&&U(a,r,n[t-1])*U(a,r,e)<=0&&U(n[t-1],e,a)*U(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}(await(Ct=Ct||V(game,g)),u(b[ac]),u(x[ac])),Xe=(et=Ze,rt=N,it=!0===d[cz],et?"behind "+et:it||rt.has(cz)||rt.has("in cover")?cz:"")
var et,rt,it;((e,t)=>e&&!t?2:0)(Xe,wt)&&Qe(0,2,Xe)
const ot=(e,t)=>e[ah]||!e[ac]?t:((e,t)=>e?Object.create(e,{hp:{value:t??(e[bo]||0)},valor:{value:0}}):e)(t,_(e[ac])),lt=b[ah]||b[ac]?qe(ot(b,Je)):[],ut=x[ah]||x[ac]?qe(ot(x,F)):[],ft=Me(lt,"attack_score")
oe(b[ad],lt,b7),oe(x[ad],ut,b7)
for(const e of lt)a3===e[dd]&&e.n&&Qe(1,e.n,e[ad])
for(const e of ut)c3===e[dd]&&e.n&&Qe(0,e.n,"defender "+e[ad])
let yt=0
st(cK)&&Qe(1,5,"Final"),N.has("prone")&&Qe(0,-1,"defender Prone"),N.has("shaken")&&Qe(0,-1,"defender Shaken"),N.has("surprised")&&Qe(0,-2,"defender Surprised")
const kt=(e,t)=>(t.has("underwater")||t.has("seastone"))&&$e(e,"sea-cursed")
kt(Je,jt)&&Qe(1,-2,cO),kt(F,N)&&Qe(0,-2,cO),N.has("vessel broken")&&Qe(0,-2,"Vessel broken")
const _t=N.item("defending")
_t&&Qe(0,_t.body[ag]("slow")?2:1,"Defending")
const vt=e=>N.named[a_](t=>t[ak](e)),St=x[ah]||F.timed?(F[bf]||0)-(vt(co)&&J(F,"great-evasion")?1:0)+(vt(b$)&&$e(F,"impaired-evasion")?1:0):0,qt=t(-1,n(1,N[aZ][c3]+St))
Qe(0,qt,qt>0?co:b$)
const Tt=e=>n(3,(e&&e[am]||[])[af](e=>e&&ci===e.key)[cU]((e,t)=>e+(t.rank||1),0))
Qe(1,Tt(Je),cj),Qe(0,-Tt(F),cj)
const $t={strength:"feeble",agility:"uncoordinated",mind:"oblivious",spirit:"weak-aura"}[E]
x[ah]&&tt&&$t&&$e(F,$t)&&Qe(0,-1,v($t))
const Ft=W!==pt("damage-shift"),Nt=((aA===Ye[cm]||pt("debilitating-strike"))&&nt?.flaw_grants||[]).map(e=>v(e.flaw?.slug||e.flaw)+aF+(e.rank||1)),Pt=tt&&Nt[ab]?(await Te(p,{parse:$("▼ x: "+Nt[aG](aO))})).sum:{},Wt=(Ft?N[aZ][aP]+(Pt[aP]||0):N[aZ][a$]+(Pt[a$]||0))+Me(ut,Ft?"defense_score":"resistance_score"),zt=ee&&/more defense than resistance, a hit with this weapon deals \+(\d+) damage/i[cL](G),Ht=zt&&(F[aP]||0)>(F[a$]||0)?+zt[1]:0,Vt=ee&&/^weapon \((.*?)\)+:\s*[a-z]+(?:, seastone)?\.\s*(.*?)(?:\s+haki\b.*)?$/i[cL](G),Bt=Vt&&Vt[2]&&!/^(if the target has more defense|a critical hit with this weapon)/i[a5](Vt[2])?"Weapon ("+Vt[1]+"): "+Vt[2]:null,Lt=(W?jt[aZ].physical:jt[aZ].energy)+ft,Ut=!(!b[ac]||!x[ac]),Gt=(Ye.roll||0)+(d.attack_mod||0)+Ge+ne(b[ah]?Je[ao]:null),Jt=(ge[ke]||0)+_e+(d.defense_mod||0)+Ke+ne(x[ah]?F[ao]:null),Kt=[b[ad]],Qt=[]
for(const e of d.with||[]){const t=He(e),n=t&&b[ac]&&t.of&&b[ac].of&&(t.of[al]||t.of[ad])===(b[ac].of[al]||b[ac].of[ad])
if(!t||t.out||!n){Qt[ax](e+" (not a standing member of "+b[ad]+"'s group)")
continue}const a=q(t,x[ac])
null!=a&&bt&&!0!==d.reach_ok&&a>bt[bi]+.5?Qt[ax](e+dj+a[c_](1)+" spaces away: move them first)"):Kt[ag](t[ad])||Kt[ax](t[ad])}const Zt=re||se||!0===d[c4]||N.solid
let Xt=de(F[dp]||"",z,Zt,xt)
const tn=y(K.damage_type_2||bX)
if(me[ag](tn)&&tn!==z){const e=de(F[dp]||"",tn,Zt,xt),t=e=>(e[aL]?-999:0)+e[bz]-e[b3]-e[ar]-(e.halve?99:0)
t(e)>t(Xt)&&(Ue[ax]("Dual: "+tn+", not "+z+" (does more to "+x[ad]+b6),z=tn,Xt=e)}(!0===d[c4]||kt(F,N))&&(Xt[aL]=!1),gt&&(Xt[b3]=0)
const nn=pt("piercing-strike"),an=nn?0:t(0,(Ft?F[aP]||0:F[a$]||0)+Xt[b3]-Xt[bz]+Wt),rn=Je.damage_increment||0,sn=e=>Xt.halve?a(e/2):e
let on=0
const ln=Ue[aQ]()[aq](Pe,A?[A]:[])
nn&&ln[ax]("Piercing Strike: ignores Defense and Resistance"),Wt&&!nn&&ln[ax]((Wt>0?"+":"")+Wt+aF+(Ft?"Defense":"Resistance")+" from "+x[ad]+dq+N.named[aG](aO)+b6),Lt&&ln[ax]((Lt>0?"+":"")+Lt+" damage from "+b[ad]+dq+jt.named[aG](aO)+b6),Ht&&ln[ax]("+"+Ht+" damage: armor-piercing weapon")
const cn=e=>{ln[ag](e)||ln[ax](e)}
let mn=!1,un=!1,dn=-99,hn=null,fn=null
const gn=[]
let wn=0
const yn=(e,t)=>{return game.roll("1d10"+((n=e)>=0?"+"+n:s(n)),t)
var n}
for(const e of Kt){wn+=Se
let n=h?h.d:await yn(Jt,Ut?{by:x[ad],reason:"Defense ("+ke+") against "+Ye[ad],kind:aU}:{reason:x[ad]+" defense ("+ke+b6,kind:aU})
const a={kind:aR,delivery:xt?W?"shot":"bolt":"crush"===z?"claw":"strike"}
m[z]&&(a.element=m[z])
const r={value:n[av],label:x[ad]+"'s defense "+n[av]}
let s
h?s=h.a:Ie.on&&1===Kt[ab]&&null!==Ie.die?(s={total:Ie.die+Gt},cn("One attack roll for the whole area: "+Ie.die+" on the die")):(s=await yn(Gt,Ut?{by:e,at:x[ad],reason:Ye[ad],against:r,...a}:{reason:e+a7+Ye[ad],against:r,kind:aR}),Ie.on&&1===Kt[ab]&&(Ie.die=s[av]-Gt))
let o=s[av]-n[av]
const l="fs:"+en+db+(Yt?Yt[bb]:0),c=Fe(F)
if(!h&&o>=0&&x[ah]&&F[ao]>=1&&J(F,"future-sight")&&!c[ag](l)){const e=await yn(Jt,{by:x[ad],reason:"Future Sight",kind:aU})
await F[a8]({valor:F[ao]-1,scene_state:Oe(F,l)}),cn("Future Sight (1 Valor): "+x[ad]+" rerolls Defense, "+n[av]+aX+e[av]),n=e,o=s[av]-n[av]}o<0&&o>=-5&&1===Kt[ab]&&Dt()&&(o+=5,s={total:s[av]+5},It=b[ad])
const u=o>=0;(!hn||u&&!un)&&(hn=s,fn=n),dn=t(dn,o)
let f=0,p=!1
if(u){if(un=!0,Bt&&cn(Bt),Xt[aL])cn("Immune: "+Xt[aL])
else if(tt){let e=t(0,i+(d[bu]||0)+Lt+Ht)
o>=ce&&(p=!0,mn=!0,e+=t(0,(Je.attacks&&Je.attacks[E]||0)+Lt),10!==ce&&cn("Critical at margin "+ce+" (weapon)")),f=t(0,e-an-Xt[ar])
const n=e=>{f+=sn(rn),cn(e+": +1 damage increment ("+sn(rn)+b6)}
p&&fe&&n("Critical"),"dodge"===Ne&&n("Dodge failed"),N.has(dr)&&n(ds),(J(Je,"giant-slayer")||J(Je,"earth-shaker"))&&J(F,ci)&&n("Against a big foe"),d[bu]&&cn("Extra damage "+d[bu]),Xt[b3]&&cn("Armor/strong +"+Xt[b3]+bj),Xt[bz]&&cn("Armor/weak -"+Xt[bz]+bj),Xt[ar]&&cn("Ranged reduced by "+Xt[ar])}}else aM===Ne&&!Xt[aL]&&tt&&(f=sn(rn),cn("Muscle Guard blocks but takes 1 damage increment each time ("+f+b6))
if(on+=f,u||yt++,gn[ax](e+aF+s[av]+a4+n[av]+a7+(u?(p?"critical, ":"hit, ")+(I?Xt[aL]||!tt?"no damage":a0:f):f?b9+(I?"":aO+f):b_)),u&&!Xt[aL]&&tt&&I)break}if(Qt[ab]&&ln[ax]("Not in this attack: "+Qt[aG](ch)),x[ah]&&yt){const e=be(F,"defended")[af](e=>ao===e[dd]&&e.n&&(!e.crit||xe(F))),a=Me(e,ao)*yt
if(a){const r=F[ao]||0,i=t(0,n(null==F[b8]?r+a:F[b8],r+a))
i!==r&&(oe(x[ad],e,"a defence held"),await F[a8]({valor:i}),ln[ax](e[0][ad]+a7+x[ad]+dB+r+aX+i+aV))}}if(x[ah]&&wn&&await F[a8]({stamina:(F[bl]||0)-wn}),un&&tt&&!h&&Kt[ab]<2&&x[ac]&&R)for(const e of C(g,x[ac])[af](e=>e[ad]!==b[ad]&&Z(R,e).has("guard")).sort((e,t)=>q(e,x[ac])-q(t,x[ac]))){const n=await Le(e[ad],null,ai),a=n[bO],r=q(e,x[ac]),s=Re(a[am],cz)
if(!s||n[ah]&&a.hp<=0||!(r<=(J(a,"mobile-cover")?t(1.5,(a[cG]||0)+.5):1.5)))continue
const o=Z(R,e).item("guard"),l=+o.body[aQ](6)||1
await X(game,te(R,e[ad],e=>e[af](e=>e!==o.raw)[aq](l>1?["▲ Guard "+(l-1)]:[])))
const c=n[ah]&&l>=(s.rank||1)&&(a[am]||[])[a_](e=>e&&"protector"===e.key&&[y(x[ad]),""][ag](y(e[bP])))
c&&await a[a8]({valor:(a[ao]||0)+1})
const m=await Et(n,i,{a:hn,d:fn}),u="Cover: "+n[ad]+" takes the hit meant for "+x[ad]+(r>1.5?" (Mobile Cover: move "+n[ad]+dm+x[ad]+b6:"")+(c?", Protector +1 Valor (written)":"")+bB
return m[dC].unshift(u),m[aj]=u+aF+m[aj],m[ai]=n[ad],m}let kn=null,_n="",bn=!1
const vn=I&&un&&!Xt[aL]&&tt,xn=I&&!un&&on>0
if(xn)on=0,kn=x[ad]+" stands (a flunky is not felled by a missed attack)."
else if(vn)ht&&(_n=x[ad]+" dies."),kn=_n||x[ad]+" down (a flunky goes down in one hit).",ie?x[ac]&&ie[ax](x[ac][ad]):await he(game,g,x[ac]?.[ad],ht),x[ac]&&Ie.fell[ax](x[ac][ad])
else if(on>0){const e=async(e,t)=>{if(!(t<=0&&e>=2&&be(F,bk)[a_](e=>"shrug"===e[dd])))return t
const n=await yn(F[dl]||0,{by:x[ad],reason:"Shrug Off",kind:aU}),a=await yn(Je[dl]||0,{by:b[ad],reason:"against Shrug Off",kind:aU})
return n[av]>a[av]?(oe(x[ad],be(F,bk)[af](e=>"shrug"===e[dd]),bT),ln[ax]("Shrug Off: "+x[ad]+" stays at 1 Health (Resolve "+n[av]+a4+a[av]+cx),1):(ln[ax]("Shrug Off fails (Resolve "+n[av]+a4+a[av]+cx),t)},a=x[ah],r=x[ac],i=F[bo],s=x[ad]
if(a||r){const o=a||![a6,"swarm",cA][ag](O),l=a?F.hp||0:_(r)??i??0
let c,m=l-on
if(a&&m<=0){const e=Fe(F)
c=(F[bm]||[])[aq](F[am]||[])[ba](t=>t?.at_zero?.health>=1&&!e[ag]("rose:"+(t.key||t[ad]))),c&&await F[a8]({scene_state:Oe(F,"rose:"+(c.key||c[ad])),conditions:(F[bW]||[])[af](e=>"Rising"!==e)[aq]("Rising")})}o&&(m=await e(l,m))
const u=a?ve(F):0,h=a&&Je.level-F.level>=5
dt&&l>0&&m<1&&(m=1,ln[ax]("Mercy: "+s+" is left at 1 Health.")),h&&i>0&&m<=-i&&(_n=s+" is left alive.",ln[ax](_n)),a&&i>0&&(m=t(m,(h||c?1:0)-i))
const f=m<=u
if(f&&m<0&&r&&i>0&&!c&&cA!==O&&(ht||m<=-i)){const e=await scripts.fightRoster({by:Ce,fate:{name:s,attacker:b[ad],after:m,max:i,safe:h,sheet:a&&F[bH]}})
e.spent.forEach((e,t)=>p[t]+=e),_n=e[cM],e[cW]&&(bn=!0,m=-i)}a&&await F[a8]({hp:m,...bn&&{operationAvailability:cW}}),!r||a&&(!f||r[aE]&&!bn)||await pe(s,{...!a&&{details:{hp:m}},out:bn?cW:f?a0:null}),f&&r&&Ie.fell[ax](s),f&&l>u&&cA!==O&&(await(async e=>{if(e&&b[ac]&&S(b[ac])!==S(e))for(const a of g[aH][af](t=>t!==e&&t[bO]&&bR===t[bO][bp]&&S(t)===S(e)&&aW!==S(t))[aQ](0,4)){let r=null
try{r=await Be(a[bO])}catch(e){r=null}const i=r?be(r,"ally_falls")[af](e=>ao===e[dd]&&e.n):[],s=Fe(r)
if(!i[ab]||s[ag](du)||aK!=typeof r[ao])continue
const o=r[ao],l=t(-10,n(aK==typeof r[b8]?t(r[b8],o):o+99,o+Me(i,ao)))
await r[a8]({valor:l,scene_state:Oe(r,du)}),ln[ax]([...new Set(i.map(e=>e[ad]))][aG](aO)+a7+a[ad]+dB+o+aX+l+aV),oe(a[ad],i,e[ad]+" fell")}})(r),!bn&&o&&!/:(?:final|counter)$/[a5](d[ap]||"")&&b[ac]&&r&&S(b[ac])!==S(r)&&be(F,bk)[a_](e=>b0===e[dd])&&!(a?Fe(F)[ag](b0):r[cF]?.[b0])&&(Ie.finals||=[])[ax](x)),m<=0&&!f&&oe(s,be(F,bk)[af](e=>"stand"===e[dd]),bT),kn=s+" HP "+l+" -> "+m+"/"+(i||"?")+(bn?"":f?a?" (Incapacitated)":" (down)":m<=0?" (Unstoppable: still standing until "+u+" Health)":"")+(c?dj+(c[ad]||c.key)+": they stand again at the start of their next turn. Keep them in the Turn order, not out.)":"")+(_n?aF+_n:"")}else kn=s+" is not in the scene: the "+on+" damage was NOT saved."}const qn=[]
if(un&&!vn){const e=[]
Xt[aL]||(Xt.counter&&tt&&N.row&&!N.solid&&e[ax]("Solid"),!pt("knock-down")||N.has("prone")||N.has(bI)||e[ax]("Prone"),!pt("immobilizing-strike")&&!pt(b1)||N.has("immobilized")||e[ax]("Immobilized"+(pt(b1)?", held by "+b[ad]:"")),pt("launching-attack")&&!N.has(dr)&&e[ax](ds),pt("volatile-coating")&&e[ax]("Combustible"))
const t=Nt
if(e[ab]||t[ab]){const n=()=>R&&N.row&&Te(p,{hit:x[ad],gives:e,flaws:t,source:Ye[ad],rounds:mt,flaw_grants:t[ab]?nt.flaw_grants:[]})
let a=await n()
if(a?.written||"Solid"!==e[0]||!e[1]&&!t[0]||(e.shift(),a=await n()),a?.written){for(const t of e)qn[ax](x[ad]+bY+t)
t[ab]&&qn[ax](x[ad]+" is weakened for "+mt+" rounds: "+t[aG](aO))}else ln[ax](x[ad]+(N.row?"'s Effects row is full.":" has no Fighters row.")+(e[ab]?" Note "+e[aG](aO)+" by hand.":"")+(t[ab]?" Track "+t[aG](aO)+" manually for "+mt+" rounds. Rolls won't include them automatically.":""))}}for(const e of qn)ln[ax](e)
let Mn=null
const jn=b[ac]&&b[ac][aE],Cn=x[ac]&&x[ac][aE]
if(!h&&1===Kt[ab]&&(jn||Cn)&&!Xt[aL]){const e=t(0,i+(d[bu]||0)+Lt+Ht-an-Xt[ar]),n={name:x[ad],file:x[ah]?F.$id:null,person:x[ac]?x[ac][ad]:null,flunky:I,max:F[bo]||0},r=aA!==Ye[cm]&&(n[a6]||(Xt.halve?a(e/2):e)>0)
if(jn&&!un&&dn>=-5&&r){if(Mn={id:d[ap]||null,cost:dD,side:aR,missed_by:-dn,hit_for:Xt.halve?a(e/2):e,target:n,who:b[ad],crew:[],...ht&&{deathblow:!0}},dn>=-3){const e=C(g,b[ac])[af](e=>e[bO]&&bR===e[bO][bp]&&!e[aE])[aQ](0,3)
let t=[]
try{t=e[ab]?await game.files("Character").getMany(e.map(e=>e[bO])):[]}catch(e){t=[]}Mn.crew=t[af](e=>e&&(e[ao]||0)>=3).map(e=>e[bH])[aQ](0,2)}!Mn.crew[ab]&&(Je[ao]||0)<3&&(Mn=null)}else!bn&&Cn&&un&&dn<=4&&on>0&&(F[ao]||0)>=3&&(Mn={id:d[ap]||null,cost:dD,side:aP,missed_by:dn+1,refund:on,who:x[ad],crew:[],undo:qn.map(e=>e[aY](x[ad]+bY,""))[af](e=>/^(Solid|Prone|Immobilized|Launched)$/[a5](e))})}const Rn=Re(at,cP)?.rank,Tn=Rn?"rp"+(1+Rn+(aJ===y(Ye[b5])))+(st(cQ)?"<":">"):pt(cc)?"ram"+Je[cG]:Rt?.[bc]?"rushed":""
return await le(game,Kt[ab]>1?b[ad]+" +"+(Kt[ab]-1):b[ad],x[ad],Ye[ad],[ct,un&&(g.map||{}).grid&&Tn][af](o)[aG](aF)||null,pn),{beat:{by:Kt[ab]>1?Kt:b[ad],move:Ye[ad],at:x[ad],type:z,result:vn||Ie.fell[ag](x[ad])?a0:un?Xt[aL]?aL:!on||I?"hit, no damage":mn?cB:"hit":on&&!I?"blocked, still hurt":b_,...qn[ab]&&{effects:qn}},attack:Kt[ab]>1?b[ad]+"'s group ("+Kt[ab]+") "+Ye[ad]+a4+x[ad]+aF+ke+a7+gn[aG](ch):b[ad]+aF+Ye[ad]+a7+hn[av]+a4+x[ad]+aF+ke+aF+fn[av]+(un?mn?" CRITICAL HIT":" hit":" miss"),...d.rush&&!un&&aM===ke?{rush_blocked:x[ad]}:{},damage_type:z+(W?" (physical":" (energy")+(Ft?", vs Defense ":", vs Resistance ")+an+b6+(re?", Haki":"")+(se?", Seastone":""),damage:on,_fl:I&&(vn?a0:1),outcome:kn,modifiers:Ue,left_behind:qn,notes:ln,stamina_spent:b[ah]?Sn:0,near_miss:!un&&dn>=-5?"Missed by "+-dn+(jn?": the player's card offers Determination.":": no Determination spent."):null,valor_offer:Mn,valor_spent:null,report:I?null:{title:(Kt[ab]>1?b[ad]+"'s group":b[ad])+aX+x[ad]+a7+(un?mn?cB:"hit":on?b9:b_),roll:Kt[ab]>1?gn[aG](ch):hn[av]+a4+fn[av]+dj+ke+b6,damage:aA===Ye[cm]?un?"none (a Weaken)":bX:Xt[aL]&&un?"0: immune":on+aF+z+" (after "+(Ft?"Defense ":"Resistance ")+an+b6,health:kn&&!/NOT saved/[a5](kn)?kn:on?on+" damage (not saved)":null,counted:Ue[aq](ln[af](e=>/^(Piercing|[+-]\d)/[a5](e)))[aQ](0,6)[aG](" · ")||null,left:qn[ab]?qn[aG](cC):null},tell_them:(Kt[ab]>1?Kt[ab]+" of "+b[ad]+"'s group attack "+x[ad]+a7+gn[aG](ch)+cC+(I?kn||x[ad]+" stands.":"Total "+on+bB)+(qn[ab]?aF+qn[aG](cC)+bB:""):b[ad]+aF+hn[av]+a4+x[ad]+aF+fn[av]+a7+(un?aA===Ye[cm]?"hits":Xt[aL]?"hits, but no damage":vn?"down (a flunky goes down in one hit)":"hit for "+on:xn?"blocked (a flunky is not felled by a missed attack)":on?"blocked, still takes "+on:b_)+bB+(Ue[ab]?dj+Ue[aG](ch)+b6:"")+(qn[ab]?aF+qn[aG](cC)+bB:"")+(A?aF+A:""))+(_n?aF+_n:"")}}
d.with?.[ab]&&d[dg]?.[ab]&&e("Give with (a Flunky group) or targets (an area Technique), not both.")
const Wt=Re(at[aq](rt),br)?.rank||+pt(br),zt=d[dg]||[],Ht=[bD,bq,aC][a_](pt),Vt=Ht||pt(a2),Bt=d.leaps||(Wt&&!Vt?zt:[])
Bt[ab]&&(Bt[ab]>Wt||d.barrage?.[ab]||d.with?.[ab])&&e("Use up to the Technique's Chain rank in leaps, following the first target"+_e)
const Lt=[{given:d[ai],sceneName:d.defender_name}][aq]((Bt===zt?[]:zt).map(e=>({given:e}))),Ut=Lt[ab]
for(const e of Bt)Lt[ax]({given:e})
Nt?((Nt[ab]<2||Nt[ab]>3)&&e("A Barrage splits into 2 or 3 strikes."),Nt[ab]!==Lt[ab]&&e("barrage gives "+Nt[ab]+" damage shares but there are "+Lt[ab]+" strikes (the defender, then targets)."),Nt[cU]((e,t)=>e+t,0)>(Ye[ay]||0)&&e("The shares add up to more than "+Ye[ad]+"'s damage "+(Ye[ay]||0)+bB)):Lt[ab]>1&&bt&&!Vt&&!Wt&&!je(Ye,nt)&&e(Ye[ad]+" is not an area Technique: one attack for each target.")
const Gt=[]
for(const e of Lt){const t=await Le(e.given,e.sceneName,ai)
!Nt&&Gt[a_](e=>y(e[ad])===y(t[ad]))||Gt[ax](t)}if(Bt[ab]){Gt[ab]!==Lt[ab]&&e("A Chain cannot hit the same target twice. Choose distinct targets"+_e)
for(let t=Ut;t<Gt[ab];t++){const n=(t===Ut?Gt[0]:Gt[t-1])[ac],a=Gt[t][ac];(!n||!a||a.out||(q(n,a)??0)>bt[bi]+.5)&&e("Chain cannot leap to "+Gt[t][ad]+". Choose a standing target in reach of the previous one"+_e)}}Gt[a_](e=>y(e[ad])===y(Ue[ad]))&&e(Ue[ad]+" cannot attack themself"+_e)
const Jt=ut?.shape,Kt=Jt?"whirlwind"==Jt.kind?Jt.radius||0:null:pt(aC)?+!(pt(bD)||pt(bq)):null,Qt=[]
if(null!=Kt&&Ue[ac]&&!Nt){const e=((e,t)=>e&&t&&t[cI]?Math.max(1.5,t[bi]+.5):1.5)(Kt,bt),t=t=>t&&(q(Ue[ac],t)??99)<=e,n=pt("smart-area-of-effect"),a=n?(d.spare||[]).map(y):[],r=[],i=[]
if(t(Gt[0][ac]))for(const e of j(Ne,Ue[ac])[aq](a[ab]||!n?C(Ne,Ue[ac]):[]))!Gt[a_](t=>y(t[ad])===y(e[ad]))&&t(e)&&(a[ag](y(e[ad]))?r[ax](e[ad]):z(e)?Gt[ax](await Le(e[ad],null,ai)):i[ax](e[ad]))
r[ab]&&Qt[ax](r[aG](aO)+" spared (Smart Area)."),i[ab]&&Qt[ax](i[aG](aO)+": no sheet, not rolled.")}if(null!=Kt&&Jt?.spare&&Ue[ac]&&!Nt){const t=C(Ne,Ue[ac]).map(e=>y(e[ad])),n=Gt[af](e=>!t[ag](y(e[ad])))
n[ab]<Gt[ab]&&(n[ab]||e(Ye[ad]+bL+Ue[ad]+"'s own side. Run Fight with attack on a foe"+_e),Qt[ax](Gt[af](e=>!n[ag](e)).map(e=>e[ad])[aG](aO)+" spared: "+Ye[ad]+bL+Ue[ad]+"'s own side."),Gt.splice(0,Gt[ab],...n))}const Zt=Gt[af](e=>!e[ac]?.out),Xt=e=>At(Ue,e,Z(qt,e,e[bO]),Ne,q(Ue[ac],e[ac]))
if(d.saved&&null!=Kt&&Zt[a_](e=>!Lt[a_](t=>t.given===e[ad])&&!Xt(e))&&e("The target changed. The player picks again on the card."),!Zt[ab])return T({refused:!0,defender:Gt.map(e=>e[ad])[aG](aO),notes:Gt.map(e=>B(e)+bB),tell_them:Gt.map(B)[aG](cC)+". Nothing was rolled or paid. Run Fight again with attack on a standing foe."})
if(!Nt&&Vt&&!Ht){const t=Re(at,a2),n=Jt?.count??1+(t?.rank||1)+(a1===y(Ye[b5])?1:0)
Gt[ab]-Bt[ab]>n&&e(Ye[ad]+" reaches at most "+n+" targets (Multiple Targets). Name "+n+" or fewer.")}const Yt=qt?await game.currentState.turnOrder():null,en=P(qt?.[aI]),tn=[en,Yt?Yt[bb]:game.currentTurn,Yt&&Yt[dz],y(Ue[ad])],nn=Gt.map(e=>y(e[ad])),an=We||"turn:"+Q([...tn,y(Ye.key||Ye[ad]),Nt||Bt[ab]?nn:nn.sort(),Nt,(d.with||[]).map(y).sort()]),rn=Ee(an)
if(rn)return rn
const sn=(await async function(game,e){const t=k(e)?.[aI]||[],n=e=>t[ba](t=>t[bh]===e)?.items||[],a=n(N)
return n(cb)[aq](a[ab]>=16?(await D(game,t)).rows:[],a)[cX](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cL](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}(game,Ne))[af](e=>y(e.by[aY](/ \+\d+$/,""))===y(Ue[ad])),on=Yt?Yt[bb]:1,ln=e=>sn[af](t=>az!==t.at&&y(t[cG])===y(e))
et&&qt&&ln(Ye[ad])[a_](e=>/(?:^| )ultimate(?: |$)/[a5](e.note||""))&&e(Ue[ad]+" already used the Ultimate "+Ye[ad]+" this fight (once per scene). Choose another Technique.")
const cn=/:counter$/[a5](d[ap]||""),mn=function(e,t,n){const a=t=>(e||[])[ba](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[bo]||0,o=r("valor-limit")||r(bM)
if(o&&o>(t[ao]||0))return"Needs Valor "+o+" (has "+(t[ao]||0)+cx
if(r("vitality-limit")&&i<=(t[bQ]??Math[bb](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aT]||Math[bb](s/5)))return"Only after losing a fifth of their Health."
if(E(e,t)&&i<=E(e,t))return"Costs "+E(e,t)+" Health (has "+i+cx
const l=a("form-limit"),c=y(t.active_form||cu)
if(l&&(l[bU]?y(l[bU])!==c:cu===c))return"Only in "+(l[bU]||"a transformed")+" form."
if(!n)return null
const m=(n.mine||[])[af](e=>y(e[cG])===y(n[ad])&&az!==e.at),u=new Set(m[af](e=>bV!==e.at).map(e=>e[bb])).size,d=m[af](e=>bV===e.at)[ab]+(t[bJ]?.card_marks||[])[af](e=>e==="reload:"+n.fid+db+y(n[ad]))[ab]
if(r(aB)&&u>=4-r(aB))return"Out of ammunition: "+(4-r(aB))+" uses a fight."
if(r("reload-limit")&&u>d)return"Reload it first: a Support action."
if(r(bv)&&(n[bb]||1)<=r(bv))return"Usable from round "+(r(bv)+1)+bB
const h=a("sequence-limit"),f=(n.mine||[])[af](e=>bV!==e.at&&az!==e.at).map(e=>y(e[cG]))
return h&&h[bU]&&Math.max(-1,...f.map((e,t)=>e.endsWith(y(h[bU]))?t:-1))<=f.lastIndexOf(y(n[ad]))?"Use "+h[bU]+" first (Combo).":!r("airborne-limit")&&!r(cR)||n[bI]?r("immobile-limit")&&n.moved>.5?"Not after moving this turn (Immobile).":r(bd)&&null!=n.moved&&n.moved+.5<r(bd)?"Move "+r(bd)+" spaces first (Run-up).":null:"Only while Flying."}(it,Je,{name:Ye[ad],round:on,fid:en,mine:sn,moved:Ue[ac]?A(Ne,Ue[ac]):null,flying:jt.has(bI),counter:cn})
mn&&e(Ue[ad]+" cannot use "+Ye[ad]+" now: "+mn+" Choose another Technique"+_e)
const un=st("charge-time-limit")&&!cn&&((e,t,n)=>{const a=(e||[])[af](e=>y(e[cG])===y(t)&&bV!==e.at).pop()
return a&&az===a.at?a[bb]<n?"ready":"wait":az})(sn,Ye[ad],on)
"wait"===un&&e(Ye[ad]+" is charging: it fires on "+Ue[ad]+"'s next turn"+_e)
const dn=y(Yt?.[dz])===y(Ue[ad])&&!cn&&!d.with?.[ab]&&a6!==Je[bG]&&O(qt,Ue[ad]),hn={}
for(const e of dn?.[aI]||[])"count"===e.kind&&(hn[e[bh]]=e[dw])
const fn=d.pip||(aA===Ye[cm]&&(e=>hn[e])(ck)?ck:"Attack"),pn=fn in hn&&fn
var gn,wn
if(pn&&!hn[fn]&&e(Ue[ad]+" already attacked this turn"+_e),pn&&st(cS)&&(gn=hn,wn=dn[aI],!["Attack","Move",ck].every(e=>gn[e]&&gn[e]>=((wn||[])[ba](t=>t[bh]===e)?.max||1)))&&e(Ye[ad]+" is Slow: it takes "+Ue[ad]+"'s whole turn"+_e),az===un)return await le(game,Ue[ad],az,Ye[ad],null,pn),T({beat:Ue[ad]+c5+Ye[ad],charged:!0,tell_them:Ue[ad]+c5+Ye[ad]+" with the Attack action: it fires on their next turn. Nothing rolled or paid yet."})
const yn=st("team-limit")&&Ue[ac]?Gt[af](e=>e[ac]&&!C(Ne,Ue[ac])[a_](t=>M(t,e[ac]))).map(e=>e[ad]):[]
yn[ab]&&e(Ye[ad]+" is Team-Up: an ally of "+Ue[ad]+" must stand beside "+yn[aG](aO)+_e)
const kn=Re(nt?.limits,cf)
if(kn&&qt&&Yt){const n=t(-1,...ln(Ye[ad]).map(e=>e[bb]))
n>=0&&Yt[bb]>n&&Yt[bb]-n<=(kn.rank||1)&&e("Nothing was rolled. "+Ye[ad]+" is on Cooldown: used in round "+n+", ready again in round "+(n+(kn.rank||1)+1)+". Choose another Technique.")}const _n=async()=>(Rt=await scripts.fightRoster({by:Ce,land:{who:Ue[ad],at:Gt[0][ad],k:Je[cG]||0}}),w(Rt.spent||[0,2,0]),Rt[bX]),bn="No Rush from "+Ue[ac]?.[bc]+" lands beyond "+Gt[0][ad]+bB
if(je(Ye,nt)&&!d.rush&&!Ge&&Ne.map?.grid&&Ue[ac]?.[bc]&&(cn||!sn[a_](e=>e[bb]===on&&/rushed t\b/[a5](e.note)))&&await _n()){const e=bn+" Nothing was used."
return{out_of_reach:!0,notes:[e],tell_them:e}}const vn=Nt&&"barrage:"+Q(tn)
vn&&Ae[a_](e=>e[cM]===vn)&&e(Ue[ad]+" already used Barrage on this turn.")
const Sn=Ge?0:Ye[bl]||0
Ge&&et&&e("A Final Attack is never an Ultimate"+_e),Ue[ah]&&Sn>(Je[bl]||0)&&e(Je[bH]+cN+(Je[bl]||0)+" Stamina; "+Ye[ad]+" costs "+Sn+bB),Nt&&(!Ue[ah]||(Je[ao]||0)<3)&&e("Barrage requires an attacker with at least 3 Valor.")
const xn=[...new Map((Bt[ab]?Gt[aQ](0,Ut)[af](e=>!e[ac]?.out):Zt).map(e=>[y(e[ad]),e])).values()],qn=xn.map(Xt)
if(qn[ab]&&qn.every(o))return 1===qn[ab]?{...qn[0],refused:!0,defender:xn[0][ad]}:T({refused:!0,out_of_reach:!0,outcome:null,defender:xn.map(e=>e[ad])[aG](aO),notes:qn[cX](e=>e[dC]),tell_them:qn.map(e=>e[aj])[aG](aF)})
let Mn=0,jn="",Cn=[]
const Rn=[]
if(qt){const e=(e,t)=>{const n=e[ac]&&Z(qt,e,e[bO]).item(t)
return n?n.body[aQ](t[ab]).trim():""},t=e=>x(He(e)),n=e=>Gt[a_](t=>y(t[ad])===e),a=(e,t)=>{qt[aI]=te(qt,e,e=>e[af](e=>!t[a5](e)))[aI]},r=e(Ue,cT),i=Gt[ba](n=>{const a=e(n,cT)
return a&&a!==y(Ue[ad])&&t(a)}),s=r&&!n(r)&&t(r)?[Ue,await Le(r,null,ai)]:i?[i,await Le(e(i,cT),null,ai)]:null,o=tt?e(Ue,"provoked:"):""
if(!cn&&Ue[ac]&&Gt[0][ac]&&(Cn=[Gt[0][ac]][aq](C(Ne,Gt[0][ac]))[af](e=>!e.out&&S(e)!==S(Ue[ac])).map(t=>[t,e({person:t,name:t[ad]},"counter:")])[af](e=>e[1])),s){for(const e of s)a(e[ad],/^▲ Duel:/),e!==Ue&&e[ah]&&await e[bO][a8]({valor:(e[bO][ao]||0)-2})
Mn=4,Rn[ax]("Duel broken: "+s.map(e=>e[ad])[aG](b4)+" lose 2 Valor, "+Ue[ad]+" 4 for breaking it, already written.")}o&&(a(Ue[ad],/^▼ Provoked:/),!n(o)&&t(o)&&(Mn++,Rn[ax]("Provoked: "+Ue[ad]+" left "+o+" out and loses 1 Valor."))),(s||o)&&await X(game,qt)}Ue[ah]||(Mn=0)
const Tn=Cn[ab]&&A(Ne,Ue[ac])>.5&&!J(Je,"teleportation"),$n=async e=>(pn&&await X(game,ee(k(await f(game)),Ue[ad],pn)),T({countered:!0,tell_them:jn+aF+e+" The cancelled attack cost no Stamina."}))
for(const[e,t]of Cn){const n=e===Gt[0][ac],a=n?Gt[0][bO]:(await Le(e[ad],null,ai))[bO],r=J(a,"defensive-clash")
if(!(n||r||Tn&&(J(a,"ranged-interrupt")||J(a,"interrupt-attack")&&M(e,Ue[ac]))))continue
let i
if(i=await Y({attacker:e[ad],technique:t,defender:Ue[ad],action_id:(d[ap]||an)+":counter"}),!i[aN]){if(await X(game,te(k(await f(game)),e[ad],e=>e[af](e=>!/^▲ Counter:/[a5](e)))),jn=(n?"Counterattack first: ":e[ad]+"'s Counter ("+(r?"Defensive Clash":"Interrupt")+"): ")+i[aj],/hit$/i[a5](i[aR]||"")&&(r||J(a,"clash")))return $n("Clash: the Counter hit, so "+Ue[ad]+"'s attack is cancelled.")
break}}if(jn&&((await f(game))[aH][ba](e=>e[ad]===Ue[ad])?.out||Ue[ac][aE]&&!Ge&&Se(await game.playerCharacter())))return $n(Ue[ad]+" is down: their attack never comes.")
if(jn&&Rt?.[bc]&&await _n())return $n(bn)
const Fn=[]
let On=null
Ie.on=Gt[ab]>1&&!Nt,Ie.die=null,re=Gt[ab]>1?[]:null,ie=re&&[]
for(let e=0;e<Gt[ab];e++){const t=It,n=Bt[ab]&&e>=Ut,a=e===Ut?0:e-1
if(n&&!/ hit$/i[a5](Fn[a][aR]||"")&&!/\bhit\b/[a5](Fn[a][bw]?.title||"")){Fn[0][aj]+=" The Chain stops after "+Gt[a][ad]+bB
break}const r=await Et(Gt[e],Nt?Nt[e]:Ye[ay]||0,null,n?Gt[a][ac]:null)
if(!t&&It&&(On=r),r[ai]=r[ai]||Gt[e][ad],Fn[ax](r),r[bx]){r[aj]+=aF+r[bx]+" stops the Rush with Muscle."
break}}if(re){const e=re
re=null,await ce(game,e)}if(ie){const e=ie
ie=null,e[ab]&&await he(game,await f(game),e,ht)}const In=Fn[af](e=>!e[aN]&&!e[cp])
if(In[ab])for(const e of Fn)e[aN]&&(e[aj]=e[dC][0]+" Not hit.")
const Nn=Ue[ah]&&In[ab]?Sn:0,Pn=!(!Nt||!In[ab]),Dn=[],An=e=>Dn[ax](e),En={},Wn=st(bM),zn=st("valor-consumption-limit"),Hn=st("push-limit"),Vn=st(cQ),Bn=(Pn?3:0)+(It?3:0)+zn+Wn+Mn
if(Dn[ax](...Rn,...Qt),Rt?.[bc]&&In[a_](e=>/hit$/i[a5](e[aR]||"")))try{await pe(Ue[ad],{to:Rt[bc]}),An(Ue[ad]+" rushes "+Rt.n+" square(s) to "+Rt[bc]+bB)}catch(e){if("MOVE_BLOCKED"!==e?.code)throw e
An(Ue[ad]+"'s Rush is not walked: "+e.message)}Wn&&An("Ultimate Valor: "+Ue[ad]+cD+Wn+ke),st("revert-limit")&&(En.revert=Je[bH]),st("dark-surrender-limit")&&$e(Je,"malevolent-entity")&&oe(Ue[ad],[{name:"Malevolent Entity"}],"Dark Surrender")
const Ln=ft[af](e=>K[e]).map(e=>K[e])
Ln[ab]&&In[ab]&&(En.ground={e:Ln,by:Je[bH],at:In.map(e=>(Ne[aH][ba](t=>t[ad]===e[ai])||{})[bc])[af](o)},An("The spaces it hit are "+Ln[aG](b4)+" for 3 rounds.")),zn&&An("Burns Valor: "+Ue[ad]+cD+zn+ke)
const Un=st("falling-limit"),Gn=st(cR),Jn=jt.has("aim")&&xt&&In[ab]
Un&&An("Falling: "+Ue[ad]+" ends up Prone.")
const Kn=In[ab]?E(it,Je):0
Kn&&An("Pays Health: "+Ue[ad]+cD+Kn+" Health, already written."),Gn&&An("Dive: "+Ue[ad]+" lands."),pt(cP)&&(Hn||Vn)&&An((Hn?"Push Only: it pushes":"Pull Only: it pulls")+" the target "+(Hn?"away":"closer")+", never the other way."),ot&&An("Off Balance: "+Ue[ad]+" acts "+ot+" place(s) later next round."),st(cS)&&(An("Slow: this was "+Ue[ad]+"'s whole turn."),En.slow=Ue[ad])
const Qn={}
Nn&&(Qn[bl]=(Je[bl]||0)-Nn),Bn&&(Qn[ao]=(Je[ao]||0)-Bn),Kn&&Ue[ah]?Qn.hp=(Je.hp||0)-Kn:Kn&&Ue[ac]&&await pe(Ue[ac][ad],{details:{hp:(_(Ue[ac])??Je[bo]??0)-Kn}})
const Zn=In[af](e=>e[ay]>0||/hit/[a5](e[bw]?.title||"")),Xn=Zn[af](e=>!e._fl)
if(Zn[ab]&&pt("drain"))if(a6!==Je[bG]&&Je[bo]){const e=t(0,...Xn.map(e=>e[ay]||0)),a=Ue[ah]?Qn.hp??Je.hp??0:_(Ue[ac])??Je[bo],r=t(a,n(Je[bo],a+e))
Ue[ah]?Qn.hp=r:Ue[ac]&&await pe(Ue[ac][ad],{details:{hp:r}}),An(dE+Ue[ad]+" regains "+(r-a)+" Health"+(Ue[ah]||Ue[ac]?aV:bB))}else An(dE+Ue[ad]+" has no Health to regain.")
if(pt("sapping-strike"))for(const e of Xn)An("Sapping: "+e[ai]+" takes "+r((e[ay]||0)/3)+" more at the start of their next 3 turns (no Defense or Resistance).")
if(Zn[ab]&&pt("persistent-effect")&&An("Persistent: "+Ye[ad]+" stays on the spaces it hit: at the start of "+Ue[ad]+"'s next 2 turns it hits everyone there again."),Ye.ammunition_required&&In[ab]){const e=(Je.techniques||[])[ba](e=>e&&e[aw]&&nt&&(e[aw][al]===nt.$id||e[aw].slug===nt.$slug)),t=e&&e[dF],n=e=>t&&e&&(e[al]&&t[al]?e[al]===t[al]:(e.slug||e)===(t.slug||t)),a=(Je[cZ]||[])[aQ](),r=Ue[ah]?a.findIndex(e=>e&&n(e.item)&&(e[cy]??1)>0):-1,i=t&&(t.slug||t)||dF
r>=0?(a[r]={...a[r],quantity:(a[r][cy]??1)-1},Qn[cZ]=a,An("Expendable Ammunition: 1 "+i+" spent ("+a[r][cy]+" left), already written.")):An("Expendable Ammunition: lower "+Ue[ad]+"'s "+i+" by 1 with Change equipment.")}if(st(cK)&&In[ab]&&Ue[ah]){const e=(Je[ao]||0)-Bn
Qn.hp=Je.hp>0?0:(Je.hp||0)-(Je[aT]||0),Qn[ao]=e>0?0:e-5,An("Final: "+Ue[ad]+" falls to "+Qn.hp+" Health and "+Qn[ao]+ke),Ue[ac]&&!Ue[ac][aE]&&await pe(Ue[ac][ad],{out:a0})}Object.keys(Qn)[ab]&&await Je[a8](Qn)
const Yn=(Jn||Un||Gn)&&k(await f(game))
if(Yn&&await X(game,te(Yn,Ue[ad],e=>e[af](e=>!(Jn&&"▲ Aim"===e||Gn&&/^[▲▼]?\s*flying/i[a5](e)))[aq](Un&&!e[ag](c6)?[c6]:[]))),In[ab]){const e=(Ue[ad]+" used "+Ye[ad]+" on "+In.map(e=>e[ai])[aG](aO)+bB)[aQ](0,150),t=Fn.map(e=>e[cE])[ba](e=>e&&aR===e.side),n={text:an,note:e+(t?" ~D"+(t[cw]?"x":"")+t.missed_by+db+t.hit_for+db+t[bU][ad]:""),state:cv}
await we(game,cs,dh,(Pn?[n,{text:vn,state:cv},...Ae]:[n,...Ae])[aQ](0,32))
const a=et&&(!pt("unerring-attack")||Zn[ab])&&k(await f(game))
if(a){const e={text:"R"+(Yt&&Yt[bb]||1)+aF+Ue[ad]+aX+In[0][ai]+a7+Ye[ad],state:cv,note:dv},t=(a[aI][ba](e=>dc===e.kind&&e[bh]===N)||{}).items||[]
let n=t[ab]-1
for(;n>=0;n--){const e=/^R(\d+) (.+?) → (.+?): (.+)$/[cL](s(t[n][cM]||""))
if(e&&+e[1]===(Yt&&Yt[bb]||1)&&y(e[2][aY](/ \+\d+$/,""))===y(Ue[ad])&&az!==e[3]&&y(e[4])===y(Ye[ad]))break}const r=n<0?await ae(game,a[aI],e):a[aI].map(e=>dc===e.kind&&e[bh]===N?{...e,items:t.map((e,t)=>t===n?{...e,note:[e.note,dv][af](o)[aG](aF)}:e)}:e)
await X(game,{...a,fields:r})}}const ea=Fn[ba](e=>e[cE]),ta=ea?.[cE]||null,na=Ue[ac]?.[aE]&&!/:(counter|final)$|:wild/[a5](d[ap])?Fn[af]((e,t)=>t<(Ht||d.rush?1:Lt[ab])&&e[ai]===Gt[t][ad]&&cr===S(Gt[t][ac])):[]
let aa
if(na[0]){const e=await scripts.sceneBonds({by:Ce,request:i({ff:an,r:na.map(e=>[e[ai],e[aR],e===ea&&ta.id])})}),t=na[0]
w(e.spent),aa=e.turned,e.said&&(t[aj]+=e.said,t[cq]=(t[cq]||"")+e.card,t[bw]&&(t[bw].health=t[cq]))}const ra=It?It+" spends Determination (3 Valor, +5): the near miss hits. Say it in table talk.":""
On&&ra&&(On.determination=ra,On[aj]=ra+aF+On[aj])
const ia=Yt&&function(e,t){const n=e=>t[a_](t=>y(e[ad])===y(t[ad])||y(e[ad])[ak](y(t[ad])+aF)),a=e=>!e[bO]&&e.of&&(e.of[al]||e.of[ad]),r=e[aH][af](n).map(a)[af](Boolean)
return e=>n(e)||r[ag](a(e))}(Ne,Yt[c7]),sa=Yt?Ne[aH][af](e=>!e[aE]&&"enemy"===e.side&&ia(e)):[],oa=sa[af](e=>!(e.out||Ie.fell[ag](e[ad])||(_(e)??1)<=0)),la=!aa&&Ie.fell[ab]&&sa[ab]&&!oa[ab]?"The last enemy is down.":null
la&&(Fn.at(-1)[aj]=(Fn.at(-1)[aj]||"")+aF+la)
const ca=Fn.map(e=>{const t=e._fl
return delete e._fl,t}),ma=(e,t)=>ca[t]?a0==ca[t]?a0:0:e[ay]
for(const e of Ie.finals||[]){const t=e[bO],n=(t[di]||[])[af](e=>e&&ay===e[cm]&&!1!==e.usable&&!W(t,e[ad])).sort((e,t)=>t.level-e.level||t[cJ]-e[cJ]),a=y((((t[bJ]||{}).card_marks||[])[ba](e=>e[ak]("fa:"))||"")[aQ](3)),r=n[af](e=>y(e[ad])===a)[aq](n[aQ](0,2))
e[ah]?await t[a8]({scene_state:Oe(t,b0)}):await pe(e[ac][ad],{details:{final:1}})
let i=null
oe(e[ad],be(t,bk)[af](e=>b0===e[dd]),"falling")
const s=se[aQ]()
for(const t of r){let n
if(n=await Y({attacker:e[ad],technique:t[ad],defender:Ue[ad],reach_ok:!0,action_id:(d[ap]||an)+db+e[ad]+":final"}),se=s[aq]((n.fired||[])[af](e=>!s[ag](e))),!n[aN]){i="Final Attack: falling, "+e[ad]+" strikes back with "+t[ad]+cC+n[aj]
break}}Dn[ax](i||"Final Attack: "+e[ad]+" has no Technique that reaches "+Ue[ad]+bB)}const ua=Object.keys(En)[ab],da=Pe[aG](aF)
for(const e of Fn)e.stamina_spent=Nn,la&&(e.fight_over=la),da&&(e[aj]+=aF+da),ua&&(e.jobs=En)
if(jn&&Fn[0]&&(Fn[0][aj]=jn+aF+Fn[0][aj]),ta&&(ea.beat.if_paid=aP===ta.side?b_:ta[bU][a6]?a0:"hit"),1===Fn[ab])return Fn[0][ay]=ma(Fn[0],0),Pn&&(Fn[0][aj]+=" Barrage: 3 Valor spent."),Dn[ab]&&(Fn[0][dC]=(Fn[0][dC]||[])[aq](Dn),Fn[0][aj]+=aF+Dn[aG](aF)),Fn[0]
const ha=e=>Fn.map(e),fa=ha(e=>e[cq])[af](o)[aG](aF)||null,pa=Fn[ba](e=>e.near_miss)
return{beat:In.map(e=>e.beat)[af](o),attack:ha(e=>e[aR]||e[ai]+(e[cp]?": already out":": out of reach"))[aG](" | "),targets:ha((e,t)=>({defender:e[ai],damage:ma(e,t),outcome:e[cq],out_of_reach:!!e[aN]})),damage:Fn[cU]((e,t,n)=>e+(+ma(t,n)||0),0),outcome:fa,notes:[...new Set(Fn[cX](e=>e[dC]||[])[aq](Dn))],stamina_spent:Nn,barrage_valor_spent:Pn?3:0,fight_over:la,near_miss:pa?pa[ai]+a7+pa.near_miss:null,valor_offer:ta,valor_spent:null,jobs:Fn[0].jobs,...Fn.at(-1)[bx]?{rush_blocked:Fn.at(-1)[bx]}:{},report:{title:Ue[ad]+aX+ha(e=>e[ai])[aG](aO)+a7+Zn[ab]+" of "+Fn[ab]+" hit",roll:ha(e=>e[ai]+aF+(e[aN]?"out of reach":e[cp]?"already out":e[bw]?e[bw].roll:e[aR]))[aG](ch),damage:ha((e,t)=>e[ai]+aF+(e[bw]?e[bw][ay]:ma(e,t)))[aG](ch),health:fa,left:ha(e=>e[bw]&&e[bw].left)[af](o)[aG](cC)||null},tell_them:(Nt?"Barrage (3 Valor): ":"")+ha(e=>e[aj])[aG](aF)+(Nn?aF+Ye[ad]+" cost "+Nn+" Stamina once.":"")+(Dn[ab]?aF+Dn[aG](aF):"")}})(d,{...p,game,spent:B})
return!fe||"object"!=typeof fe||Array.isArray(fe)?fe:{...fe,spent:B}}(d,p).then(e=>e&&"object"==typeof e&&se[ab]?{...e,fired:se}:e)}})

