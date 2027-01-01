// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-75f23158cff6","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="filter",ad="includes",af="startsWith",ag="stamina",ah="movement-limit",ai="isPlayer",aj="critical_health_threshold",ak="concat",al="round",am="fileTypeSlug",ao="people",ap="some",aq="reach",ar="Nothing was changed. ",au="aggressive",av="find",aw="skill_files",ax="valor_gained",ay="replace",az="current",aA="neutral",aB="number",aC="fields",aD="spaces",aE="weaken",aF="toLowerCase",aG="technique",aH="health_increment",aI="protective",aJ="whirlwind-attack",aK="attack",aL="max_hp",aM="slice",aN="ultimate-damage",aO="strength",aP=" (Honor Code: 1 lost for not striking back)",aQ="trackers",aR="flunky",aS="npc_type",aT="boost",aU="target",aV="cover",aW="variant_modifiers",aX="damage_type",aY="blocked",aZ="entries",a$="referenceId",a_="whirlwind",a0="blast-radius",a1="reckless-protector",a2="It Defends with its Attack action.",a3="holds its ground.",a4="label",a5="charge",a6="line-attack",a7="berserk",a8="intent",a9="test",ba="ammunition-limit",bb="ranged",bc="agility",bd="ultimate",bf="holds its ground",bg="reduce",bh=", ",bi="shape",bj="toward",bk=" Support: ",bl="push",bm="kind",bo="immobile-limit",bp="distances",bq="line",br="split",bs="move",bu="defense_roll_bonus",bv="limits",bw="flaw_files",bx="ally",bz="blast",bA=" → ",bB="at_zero",bC="Support",bD="recklessProtector",bE="Fight ID",bF="set-up-limit",bG=".",bH="single",bI="damage",bJ="cunning",bK="radius",bL=" ",bM="join",bN="update",bO="overdrives_used",bP="max_stamina",bQ="Falls after this turn",bR="technique_reach",bS="counter",bT="hubris",bU="coward",bV="details",bW="swarm",bX="controller",bY="slow-limit",bZ="specialization",b$="technique_view",b_="worth",b0="file",b1="legacy",b2="reload",b3="Character",b4="master",b5="conditions",b6=" with ",b7="defend",b8="monster",b9="second_attack",ca="base",cb="multiple-targets",cc="away",cd=" (",cf="Fighters",cg="; ",ch="core",ci="valor",cj="flying",ck="findIndex",cl="Last player end",cm="health",co="max_valor",cp="allies",cq="Ultimates used",cr="Monster",cs="person",cu="healing",cv="barrier",cw="exec",cx="scene_state",cy="forEach",cz="Valor holders",cA="square",cB="▼",cC="It is still ",cD="count",cE="immune",cF="rangedReduction",cG="hold",cH="Basic Strike",cI="enhancement_source",cJ="MOVE_BLOCKED",cK="hypot",cL="worthy foes",cM="immobilized",cN="penalty",cO="active_attributes",cP="hot-blooded",cQ="called-shot",cR="action_ids",cS="resistance",cT="text",cU="enemy",cV="temporary_effects",cW="bystanders",cX="underwater",cY="brute",cZ="honor-code",c$="ally-limit",c_="self-limit",c0="stringify",c1=":",c2="flatMap",c3="character",c4="floor",c5="sort",c6="effective_flaws",c7="level",c8="attribute",c9="greedy",da="attackers",db="side",dc="attack_profile",dd="list",df=": ",dg=" beside ",dh=" on ",di="soldier",dj="Effects",dk="fight",dl=" spaces",dm="falls",dp="final",dq="$name",dr="bonus",ds="ready",du="brawler",dv=" Valor)",dw="group_attacks"
const e=e=>{const t=/^([A-Z]+)(\d+)/[cw](e&&e[cA]||"")
return t?[t[1][br]("")[bg]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const n=e=>/^f/i[a9](e)?6.56:/^km/i[a9](e)?.002:2
async function a(game){const e=JSON.parse(JSON[c0](await game.currentState.get())),a=e.map&&e.map.grid&&e.map.grid[cA]
return t=a&&a.value?n(a.unit):0,e}function r(n,a,r){if(t)return n/t
const i=e(a),s=e(r),o=i&&s?Math[cK](i[0]-s[0],i[1]-s[1]):0,l=o>=2?n/o:1.5
return l>=3.3?n/6.56:l<.2?500*n:n/2}const i={character:"Character",monster:"Monster"},s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},l=e=>String(e??"")[aF](),c=e=>(e&&e[aQ]||[])[av](e=>e[ab]===s),m=e=>{const t=e&&e[bV]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cw](n??"")
return aB==typeof n?n:a?+a[1]:null}
function u(e,t){const n=t?.[bV],a=n?.leader,r={}
if(a>0&&aR===e?.[aS]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:di,max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[b0]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[br](bh))if(t){const[e,n]=t[br](bL)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[aw]=t("Fight skills",e[aw]),r[bw]=t("Fight flaws",e[bw]),r.defense=n["Fight Defense"]??e.defense,r[cS]=n["Fight Resistance"]??e[cS],r[bs]=n["Fight Move"]??e[bs],r[bu]=(e[bu]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[aa]?Object.create(e,Object.fromEntries(Object[aZ](r).map(([e,t])=>[e,{value:t}]))):e}const d=e=>String(e||"")[br]("-").map(e=>e[aM](0,1).toUpperCase()+e[aM](1))[bM](bL),h=e=>e?e[ai]?bx:e[db]||aA:aA,f=e=>Boolean(e)&&!e.out
function p(e,t){if(!e||!t||e===t||!e[bp])return null
let n=e[bp][t[ab]]
if(aB!=typeof n){const a=Object.keys(e[bp])[av](e=>l(e)===l(t[ab]))
n=a?e[bp][a]:null}return aB==typeof n?r(n,e,t):null}const g=(e,t)=>{const n=p(e,t)
return null!=n&&n<=1.5},w=(e,t)=>aA===h(t)?[]:e[ao][ac](e=>e!==t&&f(e)&&aA!==h(e)&&h(e)!==h(t)),y=e=>e[ap](e=>cB===e.sign&&"solid"===e.body)
function k(e){return e&&"—"!==String(e).trim()?String(e)[br](" | ").map(e=>e.trim())[ac](Boolean).map(e=>{const t="▲"===e[0]||cB===e[0]?e[0]:"",n=(t?e[aM](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[a9](n),body:l(n[ay](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function b(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const r of e){if(!r.sign||!r.body[ad](c1))continue
if((t||[])[ap](e=>e&&r.body[ad](e)))continue
let e=r.body[ay](/slow to act/g,bL)[ay](/\(slow\)/g,bL)
for(const t of Object.keys(o)){const r=e.indexOf(t)
if(r<0)continue
const i=/^\s*(?:rank\s*)?(\d+)/[cw](e[aM](r+t[aa])),s=i?Math.max(1,Number(i[1])):1,[l,c,m]=o[t]
n[l]+=c+m*(s-1),a[bl](d(t[ay](/ /g,"-"))+bL+s),e=e[aM](0,r)+bL+e[aM](r+t[aa])}}return{sum:n,named:a}}const v=e=>{const t=e&&e[aC][av](e=>cT===e[bm]&&dj===e[a4])
return t?t[cT]:""}
function _(e,t){const n=l(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cw](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cw](l(t))||[0,0])[1])
if(n[af](bq)){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[af]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[af]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ad]("area")}
if(n[af]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}function M(e,t){const n=e=>t[ap](t=>l(e[ab])===l(t[ab])||l(e[ab])[af](l(t[ab])+bL)),a=e=>!e[b0]&&e.of&&(e.of[a$]||e.of[ab]),r=e[ao][ac](n).map(a)[ac](Boolean)
return e=>n(e)||r[ad](a(e))}function x(t){for(const n of t[ao])for(const a of t[ao]){const t=n!==a&&n[bp]?n[bp][a[ab]]:null,i=e(n),s=e(a),o=i&&s?Math[cK](i[0]-s[0],i[1]-s[1]):0
if(aB==typeof t&&o>=2)return r(t,n,a)/o}return null}const S="Moves used"
async function q(game,e){const t=(e=>e?.[av](e=>bE===e[a4])?.[cT]||b1)(e),n=(await be(game))?.[dk]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}async function j(game,e){const t=c(e)?.[aC]||[],n=e=>t[av](t=>t[a4]===e)?.items||[],a=n(S)
return n(cq)[ak](a[aa]>=16?(await q(game,t)).rows:[],a)[c2](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cw](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}const P=e=>!/ moved/[a9](e.note)&&/(?:^| )(rp|ram|rush)(\d+)(<?)(?= |>|$)/[cw](e.note),C=(e,t)=>{const n=t=>((e||[])[av](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[aL]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aH]||0)},I=(e,t)=>{const n=e.forms?.[av](e=>e?.key&&ca!==e.key&&e[ab]&&l(t)[ad](l(e[ab])))
return n&&n.key!==(e.active_form||ca)&&n[ab]}
function O(e,t,n){const a=t=>(e||[])[av](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[aL]||0,o=r("valor-limit")||r("ultimate-valor-limit")
if(o&&o>(t[ci]||0))return"Needs Valor "+o+" (has "+(t[ci]||0)+")."
if(r("vitality-limit")&&i<=(t[aj]??Math[al](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aH]||Math[al](s/5)))return"Only after losing a fifth of their Health."
if(C(e,t)&&i<=C(e,t))return"Costs "+C(e,t)+" Health (has "+i+")."
const c=a("form-limit"),m=l(t.active_form||ca)
if(c&&(c[aU]?l(c[aU])!==m:ca===m))return"Only in "+(c[aU]||"a transformed")+" form."
if(!n)return null
const u=(n.mine||[])[ac](e=>l(e[bs])===l(n[ab])&&a5!==e.at),d=new Set(u[ac](e=>b2!==e.at).map(e=>e[al])).size,h=u[ac](e=>b2===e.at)[aa]+(t[cx]?.card_marks||[])[ac](e=>e==="reload:"+n.fid+c1+l(n[ab]))[aa]
if(r(ba)&&d>=4-r(ba))return"Out of ammunition: "+(4-r(ba))+" uses a fight."
if(r("reload-limit")&&d>h)return"Reload it first: a Support action."
if(r(bF)&&(n[al]||1)<=r(bF))return"Usable from round "+(r(bF)+1)+bG
const f=a("sequence-limit"),p=(n.mine||[])[ac](e=>b2!==e.at&&a5!==e.at).map(e=>l(e[bs]))
return f&&f[aU]&&Math.max(-1,...p.map((e,t)=>e.endsWith(l(f[aU]))?t:-1))<=p.lastIndexOf(l(n[ab]))?"Use "+f[aU]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||n[cj]?r(bo)&&n.moved>.5?"Not after moving this turn (Immobile).":r(ah)&&null!=n.moved&&n.moved+.5<r(ah)?"Move "+r(ah)+" spaces first (Run-up).":null:"Only while Flying."}function E(e,t,n,a){const r=t=>{const n=(e||[])[av](e=>e.key===t)
return n?n.rank||1:0}
if(t&&t[bi]&&a_===t[bi][bm])return{...t[bi],count:99}
if(!t&&r(aJ))return{kind:a_,count:99,radius:r(a6)||r(a0)?0:a&&a[bb]?a[aD]:1,spare:!1}
const i=l(t&&t[aq]),s=r(cb),o=1+s+(s&&bc===n?1:0),c=Number((/(\d+)/[cw](l(t&&t[bK]))||[0,0])[1])||r(a0)
return r(aJ)?{kind:a_,count:99,radius:0}:r(a6)||i[af](bq)?{kind:bq,count:o,radius:c,from:/up to/[a9](i)?cc:"me",line:+(/line (\d+)/[cw](i)||[0,4])[1]}:c?{kind:bz,count:o,radius:c}:{kind:o>1?"multi":bH,count:o,radius:0}}const F=["strength","agility"],T={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},R=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],N=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[a9](e)
function B(e,t){if(t[aX]&&"none"!==t[aX])return l(t[aX])
const n=(e.technique_cards||[])[av](e=>e.key===t.key)
if(n&&n[aX]&&"none"!==n[aX])return l(n[aX])
const a=l(e[dc])
return R[av](e=>N(a,e))||"crush"}const W=new WeakMap,z=(t,n,a)=>(t.terrain[av](t=>a(t)&&(t=>{let n=W.get(t)
if(!n){W.set(t,n=new Set)
for(const a of t.squares||[]){const[t,r=t]=a[br](c1).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let a=t[1];a<=r[1];a++)n.add(e+","+a)}}return n})(t).has(n[0]+","+n[1]))||{})[ab],$=(e,t)=>z(e,t,e=>"impassable"===e[bm]||aY===e.movement),D=(e,t)=>z(e,t,e=>/costs double/i[a9](e.note)),H=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]))
function L(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math[cK](n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[al](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&$(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[ap](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[ap]((e,t,n)=>t&&H(a,r,n[t-1])*H(a,r,e)<=0&&H(n[t-1],e,a)*H(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}const A=(e,t)=>/damage/[a9](t)&&(e&&e[aw]||[])[ap](e=>e&&[e.key,e[bZ]][ap](e=>"advancedarmament"===l(e)[ay](/\W/g,""))),V=(e,t,n)=>A(e,t)||/damage/[a9](t)&&n[ad]("phasing-attack"),U=(e,t,n)=>e?"behind "+e:n||t.has(aV)||t.has("in cover")?aV:"",J=(e,t)=>e&&!t?2:0,G=e=>{const t=e.map&&e.map.grid&&e.map.grid[cA]
return t&&t.value?t.value/n(t.unit):x(e)},K=(e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},Q=(e,t,n=t[b0]?.[ab])=>[t[ab],n][ap](t=>t&&e[ad](String(t)[aF]()))
async function Z(game,e,t,n){if(!t||bx!==e[db]||e.out||e[ai])return!1
const a="npc"===t[am]
return!(!a&&c3!==t[am])&&(void 0===n&&(n=await game.files(a?"NPC":b3).get(t)),a?!n?.[b8]:n?.noncombatant)}const X=(e,t,n,a,r=n?.[bb])=>t.has(cj)&&!e.has(cj)&&(a||!r&&!n?.area),Y=e=>(e=>{let t=""
for(;e>0;e=Math[c4]((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],ee=e=>({col:e[0]-1,row:e[1]-1}),te=(e,t)=>Math[cK](e[0]-t[0],e[1]-t[1]),ne=(t,n,a,r)=>{const i=n[ao][av](t=>t!==a&&t[cA]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":$(t,r)||(i?i[ab]+" stands on "+Y(r):"")}
async function ae(t,n,a,r,i){const s=e(a),o=G(n),l=i/o+1e-6,c=e=>!ne(t,n,a,e)
let m=r[aa]?ne(t,n,a,r[0]):"",u=null
for(const e of r[ac](c)[aM](0,4)){const n=await t.walk(ee(s),ee(e)),a=n.path.map(e=>[e.col+1,e.row+1])
if(!n.reachable){m=Y(e)+" is cut off by walls or solid ground"
continue}let r=0,d=s,h=0,f=s
for(const e of a[aM](1)){if(r>l)break
const n=f,a=e.map((e,t)=>e-n[t]),s=Math.max(...a.map(Math.abs))
for(let e=1;e<=s;e++){const u=n.map((t,n)=>Math[al](t+a[n]*e/s)),p=D(t,u),g=K(t,f,u)*(p?2:1)
if(!r&&g>l&&(m="the next square costs "+Math[al](g*o)+dl+(p?cd+p+" cost double)":"")+", more than "+i),r+=g,r>l)break
f=u,c(u)&&(d=u,h=r)}}if(r<=l)return{to:e,n:Math[al](r*o)}
u=u||String(d)!==String(s)&&{to:d,n:Math[al](h*o),short:1}}return u||{why:m||"no open square in reach"}}function re(t,n,a,r,i,s,o){const l=e(a),c=e(i),m=G(n),u=l&&c&&te(l,c),d=Math[c4](o/m),h=[]
if(!t||!u||!m||cc!==r&&u*m<=o)return null
if(cc===r)h[bl]([0,1].map(e=>l[e]+Math[al]((l[e]-c[e])/u*Math.max(1,Math[c4](s/m)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cK](e,t)*m<=o&&h[bl]([c[0]+e,c[1]+t])
return ae(t,n,a,h[c5]((e,t)=>te(e,l)-te(t,l)),s)}const ie={harmless:"grunt",minor:"grunt",moderate:"soldier",major:"officer",legendary:"boss",cosmic:"legend"},se=["officer","boss","saga-boss","legend"],oe=["crew"].concat(se),le=/(not|never|no|isn't|without|despises?|hates?|too \w+ to be|reputation (as|for)|seems?|pretends? to be|looks?)\W+(\w+\W+){0,2}$/,ce=(e,t)=>{const n=new RegExp(t.source,"g")
let a
for(;a=n[cw](e);)if(!le[a9](e[aM](Math.max(0,a.index-40),a.index)))return!0
return!1}
async function me(game,e){let t=e
for(const n of e[ac](e=>e[ai]&&e[b0])){let e=null
try{e=await game.files("Character").get(n[b0])}catch(t){e=null}e&&pe(e)&&(t=t[ac](e=>e!==n))}return t}const ue=e=>l(e[ab])[ay](/ \d+$/,""),de=(e,t)=>!e[b0]&&!t[b0]&&e.of&&t.of&&e[db]===t[db]&&(e.of[a$]||e.of[ab])===(t.of[a$]||t.of[ab])&&ue(e)===ue(t),he=(e,t,n)=>"euclidean"===e.grid.measurement?te(t,n):K(e,t,n)
const fe=(e,t)=>(e&&e[aw]||[])[ak](e&&e[bw]||[])[c2](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ab]||e.key||"a Skill",crit:!!t.only_critical}))),pe=e=>!!e&&aB==typeof e.hp&&e.hp<=(e=>e&&(e[ci]||0)>=2&&fe(e,dm)[ap](e=>"stand"===e.does)?-(e[aH]||Math.ceil((e[aL]||0)/5)):0)(e),ge=e=>(e=>!!e&&!pe(e)&&(e.hp||0)<=(e[aj]||0))(e)?fe(e,"critical"):[],we=(e,t)=>e[ac](e=>e.does===t)[bg]((e,t)=>e+t.n,0),ye=e=>(e&&(e[c6]||e.flaws)||[])[ac](e=>/honor-code/[a9](e.flaw&&e.flaw.slug||e.slug||"")).map(e=>(e[bZ]||"")[aF]())[bM]("|"),ke="Script Memory",be=async(game,e)=>await game.files(ke).get(ke)||(e?await game.files(ke).create({name:ke,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null)
async function ve(game,e,t,n){const a=await be(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bN]({[e]:r})}const _e="f5x"
async function Me(game,e,t,n){const a=e=>{const t=e[b0]||e.of
return t?game.files(i[t[am]]||cr).get(t):null},r=((c(e)||{fields:[]})[aC][av](e=>cf===e[a4])||{})[aZ]||[],s=e[ao][ac](e=>!e.out),o=s[ac](e=>r[ap](t=>t.ref&&l(t.ref[ab])===l(e[ab])&&/▲ ?Counter:/i[a9](v(t)))),m=s[ac](e=>n[ap](t=>l(t)===l(e[ab])))
let u=0
for(const e of m){const t=await a(e)
!fe(t,dm)[ap](e=>dp===e.does)||(e[bV]||{})[dp]||(((t||{})[cx]||{})[bO]||[])[ad](dp)||u++}u+=Math.min(u,o[ac](e=>h(e)===h(t))[aa])
for(const e of o)if(h(e)!==h(t)&&(m[ad](e)||((await a(e))?.[aw]||[])[ap](e=>e&&/^(defensive-clash|(ranged-)?interrupt(-attack)?)$/[a9](e.key)))){u++
break}return u}async function xe(e,t){const n=await scripts.fightMoves({by:_e,timed:JSON[c0](t)})
return n.spent[cy]((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Fight's own helper. Never run it: run Fight.",input:{by:{type:"string",optional:true},fighter:{type:"string",optional:true},jump:{type:"boolean",optional:true},player_done:{type:"boolean",optional:true},end_turn_id:{type:"string",optional:true},extra_move:{type:"boolean",optional:true},plan_only:{type:"boolean",optional:true},ambush:{type:"boolean",optional:true},strikes:{type:"array",optional:true,items:{type:"string"}}},run:async(t,n)=>async function(t,n){if(t.by!==_e)return async function(game,e="Run Fight."){throw new Error((await be(game))?.[dk]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(n.game)
const r=n.game,o=r.currentState,d=[0,0,0],C=new Map,game={currentState:{get:()=>o.get(),turnOrder:()=>o.turnOrder(),update:(...e)=>(d[0]++,o[bN](...e))},files:e=>{const t=r.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+"|"+(n[a$]||n.slug||n[ab]||n),i=r&&C.get(r)
if(i)return i
d[1]++
const s=await t.get(n,a)
return r&&s&&C.set(r,s),s},getMany:(e,...n)=>(d[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(d[2]++,r.roll(...e)),playerCharacter:async()=>{const e=C.get("pc")||(d[1]++,await r.playerCharacter())
return e&&C.set("pc",e),e},currentLocation:()=>(d[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},R=await(async({fighter:t,ambush:n,player_done:r,end_turn_id:o,jump:d,plan_only:C,extra_move:R,strikes:W},{game,spent:z})=>{if(W){const e=await a(game),t=e[ao][av](e=>l(e[ab])===l(W[0]))
return{strikes:t?await Me(game,e,t,W[aM](1)):W[aa]}}const $=Date.now(),D=await game.currentState.turnOrder()
if(!D||D.tracker!==s)throw new Error("No Valor fight is running. Run Fight to start one.")
const H=D[aZ],ne=e=>H[ck](t=>t[ab][aF]()===String(e)[aF]())
let le=await a(game)
const ke=await async function(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}(game,le),Se=ke&&(await j(game,le))[ap](P)
let qe=[]
if(ke&&Se){const e=await scripts.fightRoster({by:_e,shoves:!0})
qe=e.said,e.spent[cy]((e,t)=>{z[t]+=e}),le=await a(game)}const je=le[ao],Pe=e=>e&&e.of?e.of[a$]||e.of[ab]:null,Ce=[...new Map(je[ac](e=>!e.out&&e.of&&b8===e.of[am]&&ne(e[ab])<0).map(e=>[Pe(e),e.of]))[aZ]()],Ie=Ce[aa]?await game.files("Monster").getMany(Ce.map(e=>e[1])):[],Oe=Ce[ac]((e,t)=>Ie[t]&&aR!==Ie[t][aS]).map(e=>e[0]),Ee=(e,t)=>{if(Oe[ad](Pe(e)))return!0
const n=[l(e[ab]),ue(e)][av](e=>ne(e)>=0)
return n&&n!==l(t[ab])},Fe=e=>{const t=e&&e[cs]
return!!(t?!t[ai]&&(t.out||(m(t)??1)<=0):je[ap](t=>l(t[ab])[af](l(e[ab])+bL)))&&!je[ap](n=>!n.out&&n!==t&&!Ee(n,e)&&(l(n[ab])[af](l(e[ab])+bL)||t&&de(n,t)))},Te=M(le,H),Re=je[ac](e=>!e[ai]&&cU===e[db]&&Te(e))
if(Re[aa]&&Re.every(e=>e.out||(m(e)??1)<=0))throw new Error("No enemy is standing. Run Fight: it closes the fight.")
const Ne=je[ac](e=>(e[ai]||bx===e[db])&&Te(e)),Be=Ne[ac](e=>!e.out&&(m(e)??1)>0)
if(Ne[aa]&&Be.every(e=>e[ai])&&!(await me(game,Be))[aa])throw new Error("No ally is standing: the crew is beaten. Run Fight: it closes the fight.")
const We=[],ze=D[az]?ne(D[az]):-1
let $e=D[az]?ze>=0&&H[aa]?H[(ze+1)%H[aa]][ab]:D.next:(H[0]||{})[ab]
if(!$e)throw new Error("Empty Turn order. Run Fight with {}.")
for(let e=0;e<H[aa]&&Fe(H[ne($e)]);e++)We[bl]($e),$e=H[(ne($e)+1)%H[aa]][ab]
if(We[aa]===H[aa]||D[az]&&l($e)===l(D[az])&&We[aa])throw new Error("Nobody else is standing to act.")
if(t){let e=ne(t)
if(e<0&&(e=H[ck](e=>l(t)[af](l(e[ab])+bL))),e<0)throw new Error(t+" is not in the Turn order ("+H.map(e=>e[ab])[bM](bh)+"). Add them: run Fight with join.")
const n=H[e][ab]
if(!d&&l(n)!==l($e)&&l(n)!==l(D[az]||""))throw new Error(ar+$e+" is next in Turn order, not "+n+". Run Fight.");(!0!==R||d||l(n)!==l(D[az]||""))&&($e=n)}const De=H[ze]?.[cs],He=le[aQ][av](e=>e[ab]===s),Le=He[aC][av](e=>bE===e[a4]),Ae=He[aC][av](e=>cl===e[a4]),Ve=Le&&Le[cT]||b1,Ue=Ve+c1+D[al]+c1+D[az],Je=!0===r||Boolean(o),Ge=De?.[ai]&&!De.out,Ke=l($e)!==l(D[az])||1===H[aa]&&!t&&Je
if(Je&&(!De?.[ai]||!Ke||o&&o!==Ue||!o&&Ae&&Ae[cT][br]("|")[0]===String(game.currentTurn)))throw new Error("That end-turn request is stale or already used. The turn order did not change.")
if(Ge&&Ke&&!Je)throw new Error(cC+D[az]+"'s turn. Use End my turn or wait for their typed end. The current end_turn_id is "+Ue+bG)
const Qe=e=>H[ap](t=>l(e[ab])===l(t[ab])||!Oe[ad](Pe(e))&&(l(e[ab])[af](l(t[ab])+bL)||Pe(e)&&Pe(e)===Pe(t[cs]))),Ze=(e=>((e[aQ]||[])[av](e=>"Party"===e[ab])?.[aC]||[])[ac](e=>"records"===e[bm]&&"Player faction"!==e[a4])[c2](e=>e[aZ]||[]).map(e=>String(e.ref?.[ab]||"")[aF]())[ac](Boolean))(le),Xe=[]
for(const e of je)if(!(e.out||e.hidden||Qe(e))&&((e[ai]||cU===e[db]||(!e[db]||bx===e[db])&&Q(Ze,e)||bx===e[db]&&!await Z(game,e,e[b0]))&&Xe[bl](e[ab]),8===Xe[aa]))break
const Ye=H[ac](e=>e[cs]&&!e[cs][ai]&&!e[cs].out&&!e[cs][db]).map(e=>e[ab])
if(Ye[aa])throw new Error("Nothing was changed. No side is set for: "+Ye[bM](bh)+". Set each one's side with update() (people[<name>].side: ally, enemy, or neutral for a bystander who does not fight), then run Fight again.")
const et=!D[az],tt=De?.[b0]||De?.of
if(!et&&Ke&&tt&&!De.out){let t=null
try{t=u(await game.files(b8===tt[am]?cr:b3).get(tt),De)}catch(e){t=null}const n=t&&function(t,n,a,r,i){const[,s,o,,l]=(c(t)?.[aC]?.[av](e=>cl===e[a4])?.[cT]||"")[br]("|"),m=e({square:o}),u=e(n),d=m&&u&&(i?G(t):x(t))
if(!d||n.out||s!==n[ab])return null
const h=(i?K(i,m,u):Math[cK](m[0]-u[0],m[1]-u[1]))*d,f=Math.max(0,a)*(r?2:1)+(+l||0)
if(h<=f+.75)return null
const p=Math[c4](f/d)
return ar+n[ab]+" moved "+h.toFixed(1)+" spaces this turn ("+o+" to "+n[cA]+"); their Move is "+f+cd+p+" squares). Put them within "+p+" squares of "+o+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(le,De,(t[bs]||0)+we(fe(t,bs),"swift"),!0===R,ke)
if(n)throw new Error(n)}if(!et&&!Ke)return{turn:D[az],round:D[al],end_turn_id:Ge?Ue:null,already_open:!0,todo:[],tell_them:cC+D[az]+"'s turn."}
const nt=!et&&(ne($e)<ze||1===H[aa]&&Ke),at=[]
if(nt)for(const e of await j(game,le)){const t=ne(e.by[ay](/ \+\d+$/,""))
if(e[al]!==D[al]||!/^ob\d/[a9](e.note||"")||t<0||at[ap](e=>e.n===H[t][ab]))continue
const n=H[Math.min(H[aa]-1,t+parseInt(e.note[aM](2),10))]
at[bl]({n:H[t][ab],to:n[ab]}),await game.currentState.update({turnOrder:{remove:[H[t][ab]]}}),await game.currentState.update({turnOrder:{add:[{name:H[t][ab],score:n.score}]}})}at[aa]&&($e=((await game.currentState.turnOrder()).entries.find(e=>!Fe(e))||{name:$e})[ab])
let rt=le[ao][av](e=>l(e[ab])===l($e))||le[ao][av](e=>!e.out&&l(e[ab])[af](l($e)+bL)&&!H[ap](t=>l(t[ab])===l(e[ab])))||null
if(rt&&rt.out&&(rt=le[ao][av](e=>!e.out&&de(e,rt)&&!Ee(e,{name:$e}))||rt),!rt)throw new Error(ar+$e+' is in the Turn order but not in the scene. Bring them back with update() (arrive), or remove them: update() with turnOrder: {remove: ["'+$e+'"]}. Then run Fight again.')
const it=He[aC][av](e=>dd===e[bm]&&cz===e[a4])
let st=Boolean(it&&(it.items||[])[ap](e=>l(e[cT])===l($e)&&/master/[a9](String(e.note||""))))
const ot=rt&&!rt[ai]&&(rt[b0]||rt.of)
if(!st&&ot&&b8===ot[am])try{const e=await game.files("Monster").get(ot)
st=Boolean(e&&b4===e[aS])}catch(e){st=!1}const lt=nt?D[al]+1:D[al],ct=He[aC][av](e=>cD===e[bm]&&"Rounds closed"===e[a4]),mt=nt&&!(ct&&(ct.value||0)>=D[al]),ut=Le?Ve:"fight-"+game.currentTurn
if(!Le&&He[aC][av](e=>e[a4]===S)?.items?.[aa]>=16){const{rows:e}=await q(game,He[aC])
e[aa]&&await ve(game,dk,"moves",{id:ut,rows:e})}const{cleared:dt,myPips:ht,ended:ft}=await xe(z,{open:!0,who:$e,nr:lt,round:D[al],me:{name:rt[ab],square:rt[cA],isPlayer:rt[ai]},isMaster:st,closeNow:mt,wraps:nt,ambush:n,activeFightId:ut,endingPlayer:Je})
le=await a(game),rt=le[ao][av](e=>e[ab]===rt[ab])||rt
const pt=c(le)[aC],gt=await game.currentState.turnOrder(),wt=G(le),yt=pt[av](e=>cf===e[a4])?.[aZ]||[],kt=e=>v(yt[av](t=>l(t.ref?.[ab])===l(e))),bt=(e,t)=>{const n=k(kt(e[ab])),a=e[bV]&&e[bV][b5]?l(e[bV][b5])[br](",").map(e=>e.trim()):[]
return{solid:y(n),has:e=>n[ap](t=>t.body[af](e))||a[ap](t=>t[af](e)),weakened:n[ap](e=>cB===e.sign&&e.timed),move:t?.timed?0:b(n,(t?.[cV]||[]).map(e=>l(e.source))).sum[bs]}}
let vt={}
const _t={}
try{vt=await async function(game,t,n,r,o,d,y,b,v,x,P,C,R){if(!o)return{}
const W=M(t,x)
let z=await me(game,w(t,o)[ac](W)),$=((e,t)=>aA===h(t)?[]:e[ao][ac](e=>e!==t&&f(e)&&h(e)===h(t)))(t,o)[ac](W),D=null
const H=e=>async function(game,e,t,n,a,r,i){const s=e=>n[ad](e),o=new Set,l={},c={},m=/strikes? women/[a9](n)
if(!n)return o
if(m||s(cL)){const e=m&&(await be(game)||{}).marks?.Promoted||{}
for(const t of r){const n=!t[b0]&&e[t[ab]]?.id,a=t[b0]||t.of,r=n?"NPC":{character:b3,npc:"NPC",monster:cr}[a?.[am]],i=n||a?.[a$]||a?.[ab]
r&&i&&((c[r]||={})[i]||=[])[bl](t[ab])}for(const e of Object.keys(c)){const t=Object.keys(c[e])[aM](0,25);(await game.files(e).getMany(t)).forEach((n,a)=>{for(const r of c[e][t[a]])l[r]=n})}}const u=t=>e[ao][av](e=>e[ab]===t),d=e=>h(u(e)),p=h(t),g=e=>e[ay](/ \d+$/,""),w=(await j(game,e))[c5]((e,t)=>e[al]-t[al])[ak]([]).map(e=>({at:e.at,by:e.by,n:e.by[ay](/ \+\d+$/,"")}))
for(const e of r){const n=l[e[ab]],r=aA===h(e),c=w[ap](n=>n.at===t[ab]&&(n.n===e[ab]||n.n!==n.by&&g(n.n)===g(e[ab]))),y=w[av](t=>t.at===e[ab]&&d(t.n)===p&&f(u(t.n)));(s("pacifist")||m&&"Female"===n?.gender||s("the helpless")&&(r||i[ad](e[ab]))||s(cW)&&r||s("strikes first")&&!w[ap](t=>d(t.n)===h(e)&&d(t.at)===p)||s("fair duel")&&!c&&y&&y.n!==t[ab]||s(cL)&&!c&&n&&(n[c7]||1)<=a-5)&&o.add(e[ab])}return o}(game,t,o,ye(L),L[c7]||1,e,e[ac](e=>r(e).has("prone")||r(e).has(cM)).map(e=>e[ab]))
if(!z[aa])return o[ai]||aA!==h(o)?{}:{bystander:o[ab]+" is neutral: a bystander who does not attack. Narrate one thing they do. If they fight for the party, set people["+o[ab]+"].side to ally with update(); they fight from their next turn."}
let L=null
try{const e=o[b0]||o.of
e&&i[e[am]]&&(L=await game.files(i[e[am]]).get(e)),!L&&o.of?.[ab]&&(L=await game.files("Monster").get(o.of[ab]))}catch(e){L=null}if(!L)return{}
L=u(L,o)
const K=Boolean(o[b0])&&c3===L.$fileTypeSlug&&![aR,di,bW,"summon"][ad](L[aS])&&aB==typeof L[ci]
if(b>=2&&!o[b0]&&!o.out&&![aR,bW,"summon"][ad](L[aS])){const e=m(o),t=null!=e&&e>0&&(o[bV]||{}).healed!==b?we(fe(L,al),cm):0,n=t?Math.max(e,Math.min(L[aL]||e,e+t)):e
n!==e&&(await game.currentState.update({people:{[o[ab]]:{details:{hp:n,healed:b}}}}),v[ax]=o[ab]+": Health "+e+bA+n+" (Regeneration)")}if(b>=2&&K){const e=(await a(game))[aQ][av](e=>e[ab]===s),n=e&&e[aC][av](e=>dd===e[bm]&&cz===e[a4]),i=n&&(n.items||[])[av](e=>l(e[cT])===l(L[dq])||l(e[cT])===l(o[ab])),c=i&&new RegExp("\\br"+b+"\\b")[a9](String(i.note||"")),m=(L[b5]||[])[ac](e=>!/ \(fight\)$/i[a9](e)).map(e=>l(e)),u=r(o).has(cX)||m[ap](e=>e[ad](cX)),d=pe(L)||L[ci]<=-10
if(!c&&(u||!d&&!m[ap](e=>e[ad]("starving")))){let e=aB==typeof L[co]?L[co]:10
m[ap](e=>e[ad]("parched"))&&(e=Math.min(e,0))
const n=b4===L[aS]||i&&/master/[a9](String(i.note||"")),a=e=>String(e.by)[ay](/ \+\d+$/,""),r=e=>{const t=e=>(x||[])[ck](t=>e(t[ab])),n=t(t=>l(t)===l(e))
return n<0?t(t=>ue({name:t})===ue({name:e})):n},s=ye(L)?(await j(game,t))[ac](e=>l(e.at)===l(o[ab])&&(e[al]===b||e[al]===b-1&&r(a(e))>r(o[ab]))):[],c=t[ao][ac](e=>s[ap](t=>l(a(t))===l(e[ab])))
s[aa]&&(D=await H(z[ak](c[ac](e=>!z[ad](e)))))
const d=c[ap](e=>D.has(e[ab])),h=L[ci],f=Math.max(-10,Math.min(u?Math.max(e,h):e,h+(u?-1:n?2:1))-(d?1:0))
if(f!==h?(await L[bN]({valor:f}),v[ax]=L[dq]+": Valor "+h+bA+f+(u?" (underwater)":"")+(d?aP:"")):d&&(v[ax]=L[dq]+": Valor stays "+h+aP),u&&h<=-10){const e=L[aH]||Math.ceil((L[aL]||0)/5),t=L.hp||0
await L[bN]({hp:t-e}),v.drowning=L[dq]+": drowning, Health "+t+bA+(t-e)}}if(i&&!c&&!d){const e=fe(L,al),t=L[ag]||0,n=Math.max(t,Math.min(L[bP]||t,t+we(e,ag))),a=L.hp||0,r=Math.max(a,Math.min(L[aL]||a,a+we(e,cm)))
n===t&&r===a||(await L[bN]({...n!==t?{stamina:n}:{},...r!==a?{hp:r}:{}}),v.fired=[...new Set(e.map(e=>e[ab]))].map(e=>o[ab]+"|"+e+"|a new round"),v[ax]=[v[ax],L[dq]+df+[n!==t?"Stamina "+t+bA+n:"",r!==a?"Health "+a+bA+r:""][ac](Boolean)[bM](bh)+cd+[...new Set(e.map(e=>e[ab]))][bM](bh)+")"][ac](Boolean)[bM](cg))}if(i&&!c){const t=((String(i.note||"").match(/master/)?"master ":"")+"r"+b).trim(),{name:a,...r}=e
await game.currentState.update({trackers:{[s]:{...r,fields:e[aC].map(e=>e===n?{...e,items:n.items.map(e=>e===i?{...e,note:t}:e)}:e)}}})}}for(const e of L[cV]||[]){const t=/Time Limit: round (\d+)/[cw](e.expires||""),n=Number((/Upkeep (\d+)/[cw](e.expires||"")||[0,0])[1])
t&&b>=Number(t[1])||n>(L[ag]||0)?(v.revert=L[dq],v[bv]=e.source+(t&&b>=Number(t[1])?"'s Time Limit is up":": no Stamina left for its Upkeep")+"; it reverts."):n&&(await L[bN]({stamina:(L[ag]||0)-n}),v[bv]=e.source+" Upkeep: "+n+" Stamina paid, already written.")}let Q=null,Z=L[b5]||[]
if(o[ai]&&Z[ad]("Rising")){const e=(L[bw]||[])[ak](L[aw]||[])[av](e=>e&&e[bB]&&e[bB][cm]>=1)||{at_zero:{health:1},name:"They"}
Z=[...new Set(Z[ac](e=>"Rising"!==e&&!/^Prone/[a9](e))[ak]([e[bB].condition||"Berserk"],e[bB].falls_after?[bQ]:[]))],await L[bN]({hp:Math.min(L[aL]||1,e[bB][cm]),conditions:Z}),o.out&&await game.currentState.update({people:{[o[ab]]:{out:null}}}),Q=(e[ab]||e.key||"They")+df+o[ab]+" stands again with "+e[bB][cm]+" Health."}const ee=o[ai]&&(r(o).has(a7)||Z[ap](e=>/^(berserk|rampag|out of control)/i[a9](e))||ge(L)[ap](e=>a7===e.does))
if(o[ai]&&!ee)return{player_turn:(Q?Q+bL:"")+(o.out?"They are down: Fight passes their turn.":"End your reply by handing the turn to "+o[ab]+", with no options list. Their new card opens after your reply.")}
const te=r(o,L),ne=Math.max(0,(L[bs]||0)+te[bs]),ae=l(L.threat_rank||ie[l(L.threatRank)]||""),le=se[ad](ae)||b4===L[aS],ke=le||oe[ad](ae)||ee,_e=ee&&Z[ad](bQ)
ee&&_e&&(L[bw]||[])[ak](L[aw]||[])[ap](e=>e&&e[bB]&&e[bB].nearest_anyone)&&(z=await me(game,t[ao][ac](e=>e!==o&&!e.out&&!e.hidden&&W(e))),$=[]),ee&&(d={...d,Support:0})
const Me=await j(game,t),Se=Me[ac](e=>l(e.by)===l(o[ab])),qe=e=>Se.map(e=>e[bs]).lastIndexOf(e),je=(L[b$]||[])[ac](e=>!1!==e.usable&&[bI,aE,aN][ad](e[ch])&&!I(L,e[ab])&&(ke||aN!==e[ch]))[c5]((e,t)=>qe(e[ab])-qe(t[ab]))[aM](0,10)
let Pe=[]
try{Pe=je[aa]?await game.files("Technique").getMany(je.map(e=>e[ab])):[]}catch(e){Pe=[]}const Ce=Boolean(o[b0]),Ie=(((t[aQ]||[])[av](e=>e[ab]===s)||{fields:[]})[aC][av](e=>bE===e[a4])||{})[cT]||b1,Oe=(e,t)=>{const n=t.modifiers||[],a=l(e[c8]||aO),r=(L[bR]||[])[av](t=>t.key===e.key),i=(s=L,o=(r?_(r[aq],r[bK]):null)||function(e,t,n){if(aT===n||"transformation"===n||cu===n||cv===n)return null
const a=t=>{const n=(e||[])[av](e=>e.key===t)
return n?n.rank||1:0},r=bc===t||"spirit"===t?1:aO===t?-1:0,i=a(a6),s=a(a0),o=a("ranged-technique")
return i?{spaces:(aO===t||bc===t?2*i:3*i+("spirit"!==t||bI!==n&&aN!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aJ)>0}:{spaces:1,ranged:!1,area:[aJ,cb,"rush-attack","chain-attack"][ap](e=>a(e)>0)}}(n,a,e[ch]),o&&!o[bb]&&o[aD]<=1&&(e=>(e&&e[aw]||[])[ap](e=>e&&"expanded-reach"===e.key))(s)?{...o,spaces:2}:o)
var s,o
return{ryuo:A(L,e[ch]),passes:V(L,e[ch],n[ak](t[aW]||[]).map(e=>e.key)[ak](e.trait_free_mods||[])),lims:(t[bv]||[])[ak](t.variant_limits||[]),blocked:O(t[bv],L,{name:e[ab],round:b,fid:Ie,mine:Se,moved:null,flying:te.has(cj)}),cool:((t[bv]||[])[av](e=>"cooldown-limit"===e.key)||{}).rank||0,shape:E(n,r,a,i),reachRaw:l(r&&r[aq]),...e,roll:e.roll||0,stamina:e[ag]||0,damage:e[bI]||0,reach:i,ultimate:aN===e[ch],smart:n[ak](t[aW]||[])[ap](e=>"smart-area-of-effect"===e.key),control:aE===e[ch]||n[ak](t[aW]||[])[ap](e=>"knock-down"===e.key||"immobilizing-strike"===e.key||"grappling-attack"===e.key),paid:!Ce||(e[ag]||0)<=(L[ag]||0)}},Ee=je.map((e,t)=>Oe(e,Pe[t]||{}))[ac](e=>e[aq])
let Fe=null
const Te=d[bC]&&Ee[av](e=>/^Reload/[a9](e[aY]||""))
if(Te){const e=c(await a(game))
if(e){const{name:t,...n}=e,a=await async function(game,e,t){const n=e[av](e=>e[a4]===S)||e[av](e=>cq===e[a4]),a=(n?.items||[])[ak](t)
if(a[aa]>16){const{id:t,rows:n}=await q(game,e),r=a.splice(0,a[aa]-16)
await ve(game,dk,"moves",{id:t,rows:n[ak](r)})}const r={kind:dd,label:S,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}(game,e[aC],{text:"R"+b+bL+o[ab]+" → reload: "+Te[ab],state:"done"})
await game.currentState.update({trackers:{[s]:{...n,fields:a}}}),Te[aY]=null,d={...d,Support:0},Fe=o[ab]+" reloads "+Te[ab]+" with its Support action (already written): set its Support pip to 0."}}let Re=Ee[ac](e=>e.paid)
const Ne=t.map?.grid&&!t.map.isParentMap,Be=(n,a)=>{const r=p(n,a)
if(null!=r||!Ne)return r
const i=e(n),s=e(a)
return i&&s?he(P,i,s)*G(t):null},We=z.map(e=>{const t=r(e)
return{p:e,name:e[ab],d:Be(o,e),on:$[ac](t=>g(t,e)),s:t,open:["prone",cM,"launched","shaken"][ac](e=>t.has(e)),cover:U(null,t)}}),ze=We[ap](e=>null!=e.d)
let $e=null,De=We[ac](e=>null!=e.d&&e.d<=1.5)
const He=(e,t,n)=>null==t.d?!Ne:t.d-n<=e[aq][aD]+.5,Le=We.map(e=>({p:e.p,name:e[ab],d:e.d,ally:!1}))[ak]($.map(e=>({p:e,name:e[ab],d:Be(o,e),ally:!0})))[ak](ye(L)[ad](cW)?t[ao][ac](e=>f(e)&&aA===h(e)).map(e=>({p:e,name:e[ab],d:Be(o,e),ally:!0,vow:!0})):[]),Ae=(e,t,n)=>bz!==e[bi][bm]?He(e,t,n):null==t.d?!Ne:t.d-n<=Math.max(1,e[aq][aD]-e[bi][bK])+.5,Ve=(n,a)=>Le[ac](r=>r[ab]===a[ab]||function(t,n,a,r,i,s,o,l,c){if(null==l)return!1
if(bz===t[bm])return l<=t[bK]+.5
const m=bq===t[bm]&&s>0&&function(t,n,a,r,i,s,o){const l=e(t),c=e(n),m=e(a)
if(l&&c&&m&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[m[0]-l[0],m[1]-l[1]],n=Math[cK](e[0],e[1])
if(n)return[(t[0]*e[0]+t[1]*e[1])/n/n*r,Math.abs(t[0]*e[1]-t[1]*e[0])/n*(o||r/n)]}if(!r||null==i||null==s)return null
const u=(i*i+r*r-s*s)/(2*r)
return[u,Math.sqrt(Math.max(0,i*i-u*u))]}(a,r,i,s,o,l,c)
return!(!m||"me"!==t.from&&(m[0]>s+.5||m[0]<s-t[bq]-.5))&&m[0]>0&&m[0]<=n[aD]+.5&&m[1]<=t[bK]+.5+1e-6}(n[bi],n[aq],$e||o,a.p,r.p,a.d,r.d,Be(a.p,r.p),G(t))),Ue=l(L[dc]),Je=new Map,Ge=async e=>{for(const[t,n]of Object[aZ](i)){const a=e[ac](e=>{const n=e.p[b0]||e.p.of
return n&&n[am]===t&&!Je.has(e[ab])})
if(!a[aa])continue
let r=[]
try{r=await game.files(n).getMany(a.map(e=>e.p[b0]||e.p.of))}catch(e){r=[]}a[cy]((e,t)=>{r[t]&&Je.set(e[ab],u(r[t],e.p))})}},Ke=e=>{const t=Je.get(e[ab])||null,n=aB==typeof t?.hp?t.hp:null,a=e.p[b0]&&null!=n?n:m(e.p)??n
return{hp:a,maxHp:t?.[aL]||a||1,crit:null!=a&&t&&a<=(t[aj]||0),def:t?.defense||0,res:t?.[cS]||0,droll:t?.[bu]||0,profile:t&&t.damage_profile||"",level:t&&(t[c7]||t.item_level)||0,wealth:t&&t.wealth&&t.wealth.amount||0,flunky:aR===t?.[aS]}}
let Qe=new Map
const Ze=(e,t)=>{const n=Qe.get(t[ab]),a=l(e[c8]||aO),i=F[ad](a),s=e[aq][bb]&&null!=t.d&&t.d>1.5,c=!0===e.haki||function(e,t,n,a,r){const i=String(e||"")[aF](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cw](i),o=s?s[1]:null,l=!!o&&(t&&!0===t.weapon_required||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[a9](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[a9](i)&&!l&&n&&!a}(Ue,e,i,!!e[aq][bb],B(L,e)),m=function(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[br](/(?<=\.)\s+/),o=s[ap](e=>/^hit normally by/i[a9](e)&&N(e,t))
for(const e of s){const s=e[aF](),l=s[br](c1)[0]
s[af]("immune to")&&(s[af]("immune to all")||N(l,t))&&(o?r[bS]=!0:n&&!s[ad]("even from haki")||(r[cE]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cw](s),m=s[af]("strong against")?dr:s[af]("weak against")?cN:""
c&&c[3]?c[3]===t&&i("+"===c[1]?dr:cN,c[2]):c&&m&&(l[ad]("all attacks")||N(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cw](s)
u&&a&&i(cF,u[1]),s[ad]("halve every damage increment")&&(r.halve=!0)}return r}(n.profile,B(L,e),c||(t.s||r(t.p)).solid,s),u=(e.roll||0)+Math.min(2,t.on[ac](e=>e!==o)[aa])+(t.open[aa]?1:0),d=function(e,t,n){const a=e&&e[cO]||{},r=a[T[n]||"muscle"]||0
return(e&&e.sources||[])[ap](e=>["observation-haki","mantra"][ad](e&&e.slug||e))&&aE!==t?Math.max(r,a.intuition||0):r}(Je.get(t[ab]),e[ch],a)+n.droll+J(t[aV],e.passes),h=function(e,t){let n=0
for(let a=1;a<=10;a++)for(let r=1;r<=10;r++)a+e>=r+t&&n++
return n/100}(u,d)
if(aE===e[ch])return{hit:h,dmg:0,immune:!1,worth:40*h,downs:!1}
let f=m[cE]?0:Math.max(0,(e[bI]||0)-Math.max(0,(i?n.def:n.res)+(e.ryuo?0:m[dr])-m[cN]+m[cF]))
m.halve&&(f=Math[c4](f/2))
const p=f>0&&(n[aR]||null!=n.hp&&f>=n.hp),g=h*(n[aR]?f>0?80:0:null!=n.hp?Math.min(f,n.hp)+(p?40:0):f)
return{hit:h,dmg:f,immune:m[cE],worth:g,downs:p}},Xe=(L[b$]||[])[ac](e=>{return!1!==e.usable&&aT===e[ch]&&(t=e[ab],!(L.forms_view||[])[ap](e=>ca!==e[bm]&&e[ds]&&l(e[ab])===l(t)))&&!I(L,e[ab])&&(!Ce||(e[ag]||0)<=(L[ag]||0))
var t})
if(!Ee[aa]&&!Xe[aa])return ee?{berserk:{falls:_e,risen:Q}}:{}
const Ye=function(e,t){const n=e[aS],a=l(e.behavior),r=t[ac](e=>aE!==e[ch])
return r[aa]&&r.every(e=>e[aq][bb])||/sniper|marksm|archer|gunner|rifle|keeps? (its|their|his|her) distance/[a9](a)?"sniper":aR===n||bW===n?bW:t[ap](e=>e.control)?bX:b4===n||/charge|rage|predator|ambush|rampage|berserk/[a9](a)?cY:du}(L,Re[aa]?Re:Ee),et=ee?{words:[a7],aggressive:!0}:function(e){const t=l([e.personality,e.behavior][ac](Boolean)[bM](bL)),n=(e[c6]||e.flaws||[]).map(e=>({slug:l(e.flaw&&(e.flaw.slug||e.flaw[ab])||e.slug||e[ab]||""),spec:l(e[bZ]||"")})),a=e=>n[av](t=>t.slug[ad](e))||null,r={aggressive:ce(t,/brutal|cruel|sadis|bloodthirst|vicious|ruthless|savage|violent|hot-?head|berserk|feral|bully/)||!!a("violent")||!!a(a7),cunning:ce(t,/cunning|calculat|strateg|tactic|patient|methodical|cautious|schem/),proud:ce(t,/arrogan|proud|vain|boast|flamboyant|showy|smug|egotis|tyran/)||!!a(bT),protective:ce(t,/protect|loyal|honou?rable|devoted|selfless|principled/)||!!a(a1),coward:ce(t,/coward|craven|\btimid|self-preserv|spineless/),hotBlooded:!!a(cP),recklessProtector:!!a(a1),greedy:!!a(c9)||ce(t,/greed|avarice/),hubris:!!a(bT),honor:a(cZ)}
return r.words=[r[au]&&au,r[bJ]&&bJ,r.proud&&"proud",r[aI]&&aI,r[bU]&&"cowardly"][ac](Boolean)[ak]([cP,a1,c9,bT,cZ][ac](e=>a(e))),r}(L)
let tt=d.Move?ne:0
const nt=(((t[aQ]||[])[av](e=>e[ab]===s)||{fields:[]})[aC][av](e=>bE===e[a4])||{})[cT]||b1,[at,rt]=String(Ce&&!o[ai]&&bx===h(o)&&L.crew_order||"")[br]("|"),it=at===nt?/^(attack|protect|hold)(?::(.*))?$/[cw](String(rt||"")):null
let st=it?{kind:it[1],on:it[2]||""}:null
if(st&&cG!==st[bm]){const e=t[ao][av](e=>f(e)&&l(e[ab])===l(st.on)&&W(e))
e&&(aK===st[bm]?z[ad](e):e===o||h(e)===h(o))||(st=null)}st&&cG===st[bm]&&(tt=0)
const ot=Ce||null==m(o)?aB==typeof L.hp?L.hp:null:m(o),lt=null!=ot&&ot<=(L[aj]||0),ct=null!=ot&&(L[aL]||0)>0&&ot<=L[aL]/2,mt=K&&!ee
let ut=L[ci]||0
const dt=[],ht=async(e,t,n,a)=>{ut-=t,await L[bN]({...n,valor:ut})
const r=e+(t>0?cd+t+dv:t<0?" (+"+-t+dv:"")+df+a
return dt[bl](r),r}
if(mt&&ut>=3){const e=null!=ot&&ot<=.1*(L[aL]||0),t=je[bg]((e,t)=>Math.min(e,t[ag]||0),999),a=k(n(o[ab]))[ap](e=>cB===e.sign),r=L[cx]||{},i="ub:"+nt,s=(r[bO]||[])[ac](e=>e===i)[aa]
if(lt&&s<(le?2:1)&&!et[bU]&&(!et[bT]||e)){const e=L[aH]||Math[al]((L[aL]||0)/5),t=Math.min(L[aL]||0,(L.hp||0)+e)
await ht("Unbreakable",3,{hp:t,scene_state:{...r,overdrives_used:(r[bO]||[])[ak]([i])}},"healed "+(t-(L.hp||0))+" Health")}else(L[ag]||0)<t&&(L[bP]||0)>(L[ag]||0)?(await ht("Exceed Limitations",3,{stamina:L[bP]},"Stamina back to "+L[bP]),Re=Ee):a&&(et[au]||et.proud||le)&&(await xe(R,{clear:o[ab]}),await ht("Indomitable",3,{},"its Weakens and conditions end until its next turn"))}const ft=e=>We[ap](t=>Re[ap](n=>He(n,t,e))),pt=fe(L,bs),gt=pt[ap](e=>"free"===e.does),wt=P&&tt?Math.min(we(pt,"swift"),Ce&&!gt?(L[ag]||0)-je[bg]((e,t)=>Math.min(e,t[ag]||0),99):99):0
let yt=0
wt>0&&!ft(tt)&&ft(tt+wt)&&(yt=wt,tt+=yt)
let kt=null
wt>0&&!ct&&!et[bU]&&pt[ap](e=>"swap"===e.does)&&(await Ge($.map(e=>({p:e,name:e[ab]}))),kt=$.map(e=>{const t=Je.get(e[ab]),n=e[b0]?t&&t.hp:m(e)??(t&&t[aL])
return{x:e,f:We[av](t=>g(e,t.p)),ok:t&&n>0&&n<=(t[aj]||0)}})[av](e=>e.ok&&e.f&&!g(e.x,o)&&(p(e.x,o)??99)<=wt+.5))
const bt=()=>mt&&ut>=3&&tt&&!dt[aa],vt=et[au]||et[aI]||le,_t=()=>ht("Burst of Speed",3,{},"extra Move")
let Mt=null
vt&&bt()&&!ft(tt)&&ft(tt+ne)&&(P?Mt=_t:await _t(),tt+=ne)
const xt=We[aM]()[c5]((e,t)=>(null==e.d?99:e.d)-(null==t.d?99:t.d))[aM](0,3),St=ye(L)
Date.now()-y<1e3&&await Ge(xt),D&&!ee||(D=await H(We.map(e=>e.p))),Qe=new Map(We.map(e=>[e[ab],Ke(e)]))
const qt=e=>D.has(e[ab]),jt=(e,t)=>((e.lims||[])[av](e=>e.key===t)||{}).rank||0,Pt=(e,t)=>X(te,t.s||r(t.p),e[aq],jt(e,"landbound-limit")),Ct=e=>Re[ac](t=>He(t,e,tt)&&((e,t)=>(!jt(e,bo)||He(e,t,0))&&tt>=jt(e,ah)&&(!jt(e,"team-limit")||t.on[ap](e=>e!==o))&&!Pt(e,t)&&(!jt(e,bY)||d.Move&&d[bC]&&He(e,t,0)))(t,e)&&!(e=>e.cool>0&&Se[ap](t=>t[bs]===e[ab]&&b>t[al]&&b-t[al]<=e.cool))(t)&&!t[aY]&&(!t[bd]||((e,t)=>{if(!e[bd]||(e=>Se[ap](t=>t[bs]===e[ab]&&a5!==t.at))(e)||!ke)return!1
if(ee)return!0
const n=Ze(e,t)
return et[bU]?lt:et[bJ]||et[bT]?lt||n.downs&&n.hit>=.5:lt||n.downs&&n.hit>=.5||b>=2})(t,e))),It=e=>Ct(e)[bg]((t,n)=>Math.max(t,Ze(n,e)[b_]),0),Ot=$[ac](e=>{const t=Je.get(e[ab]),n=m(e)
return null!=n&&t&&n<=(t[aj]||0)}),Et=new Set(Me[ac](e=>l(e.at)===l(o[ab])&&e[al]>=b-1).map(e=>l(e.by))),Ft=new Set(Me[ac](e=>$[ap](t=>l(t[ab])===l(e.at))&&e[al]>=b-1).map(e=>l(e.by))),Tt=Math.max(0,...We.map(e=>Qe.get(e[ab])[c7])),Rt=new Map,Nt=((/provoked: ([^|·]+)/[cw](l(n(o[ab])))||[])[1]||"").trim(),Bt=e=>{if(qt(e))return Rt.set(e[ab],"Honor Code"),-1e6
if(ee)return-(e.d??99)
if(Nt&&l(e[ab])===Nt)return Rt.set(e[ab],"Provoked"),99
const n=Qe.get(e[ab]),a=Ct(e)[aa]>0,r=It(e),i=[]
let s=(a?3:0)+r/40
if(st&&aK===st[bm]&&l(e[ab])===l(st.on)&&(s+=100,i[bl]("the captain's order")),st&&"protect"===st[bm]){const n=t[ao][av](e=>f(e)&&l(e[ab])===l(st.on))
n&&(g(n,e.p)||Me[ap](t=>l(t.by)===l(e[ab])&&l(t.at)===l(n[ab])&&t[al]>=b-1))&&(s+=6,i[bl]("protecting "+n[ab]+(g(n,e.p)?"":": they attacked "+n[ab])))}if(a&&0===r&&(s-=4,i[bl]("nothing it has hurts them")),Ct(e)[ap](t=>Ze(t,e).downs)&&(s+=3,i[bl]("it can drop them")),n.crit&&(s+=et[au]?2.5:1.5,i[bl]("they are at Critical Health")),Et.has(l(e[ab]))&&(s+=et.hotBlooded?3:1,i[bl]("they hit it")),Ft.has(l(e[ab]))||Ot[ap](t=>g(t,e.p))){const e=et[bD]?3:et[aI]?1.5:0
e&&(s+=e,i[bl]("they threaten its allies"))}return et.proud&&e.p[ai]&&(s+=1.5,i[bl]("pride: the crew's leader")),et[bT]&&n[c7]&&n[c7]===Tt&&(s+=1.5,i[bl]("hubris: the strongest foe")),et[c9]&&n.wealth&&(s+=Math.min(1.5,n.wealth/5e4)),et[bU]&&null!=n.hp&&(s+=2*(1-n.hp/Math.max(1,n.maxHp))),s+=(null==e.d?0:.1*-e.d+(e.d<=1.5&&"sniper"!==Ye?1:0))+(bW===Ye||du===Ye?.5*Math.min(2,e.on[aa]):0)+(e.p[ai]&&cY===Ye?.5:0),Rt.set(e[ab],i[aM](0,2)[bM](bh)),s}
let Wt=We.map(e=>({f:e,s:Bt(e)}))[c5]((e,t)=>t.s-e.s)[0].f
const zt=qt(Wt)?[]:Ct(Wt),$t=zt[ac](e=>aE!==e[ch]),Dt=Re[bg]((e,t)=>Math.min(e,t[ag]||0),999),Ht=st&&aK===st[bm],Lt=e=>{if(a_===e[bi][bm]){const t=(e=>{return t=e[bi][bK],n=e[aq],t&&n&&n[bb]?Math.max(1.5,n[aD]+.5):1.5
var t,n})(e),n=n=>a=>(n?Be(a.p,n)??9:a.d??9)<=t&&!Pt(e,a),a=We[ac](n(null)),r=We[ac](e=>e===Wt||n(Wt.p)(e)),i=!a[ad](Wt)&&(Ht||r[aa]>a[aa]),s=i?r:a,o=n(i?Wt.p:null),l=e[bi].spare||e.smart
return{taboo:s[ap](qt)||!l&&Le[ap](e=>e.vow&&o(e)),foes:s[ac](e=>!qt(e)),allies:l?[]:Le[ac](e=>e[bx]&&o(e)).map(e=>({name:e[ab],ally:!0})),aim:s[ad](Wt)?Wt:s[0]}}const t=bz===e[bi][bm]||bq===e[bi][bm],n=n=>!t||et[au]||!Ve(e,n)[ap](e=>e[bx]),a=t=>Ve(e,t)[bg]((t,n)=>{const a=We[av](e=>e[ab]===n[ab])
return t+(n[bx]?-30:qt(a)?0:Ze(e,a)[b_])},0),r=!t||Ht||$e&&n(Wt)?Wt:We[ac](t=>!qt(t)&&Ae(e,t,$e?0:tt)&&n(t))[bg]((e,t)=>a(t)>a(e)?t:e,Wt),i=We[ac](t=>t!==r&&!qt(t)&&Ae(e,t,0)&&!Ze(e,t)[cE]&&n(t))[c5]((t,n)=>Ze(e,n)[b_]-Ze(e,t)[b_]),s=(o=[r][ak](i)[aM](0,e[bi][cD])[c2](n=>t?Ve(e,n):[{name:n[ab],ally:!1}]))[ac]((e,t)=>o[ck](t=>t[ab]===e[ab])===t)
var o
const l=We[ac](e=>s[ap](t=>!t[bx]&&t[ab]===e[ab]))
return{taboo:l[ap](qt)||s[ap](e=>e.vow),foes:l,allies:s[ac](e=>e[bx]),aim:r}},At=(e,t)=>[t[ab]][ak](e.foes.map(e=>e[ab])[ac](e=>e!==t[ab]),e[cp].map(e=>e[ab])),Vt=e=>e[cp][aa]?" Its own allies are caught too: "+e[cp].map(e=>e[ab])[bM](bh)+bG:"",Ut=(e,t,n,a=At(t,n))=>{return"It "+(aE===e[ch]?"weakens ":"attacks ")+(a[aa]>=2?a[bM](bh)+b6+e[ab]+cd+(r=e[bi],i=e[aq][aD],a_===r[bm]?(r[bK]>1?"hits everyone within "+r[bK]+" spaces of you":"hits everyone beside you")+(r.spare?", foes only":", allies too"):bq===r[bm]?"a line of "+i+" spaces: hits everyone on it, allies too"+(r[cD]>1?cg+r[cD]+" lines":""):bz===r[bm]?"a blast: hits everyone within "+r[bK]+" space(s) of the centre, allies too"+(r[cD]>1?cg+r[cD]+" blasts":""):"multi"===r[bm]?"up to "+r[cD]+" targets":"one target")[ay]("you","it")+")."+Vt(t):n[ab]+b6+e[ab]+(e[bd]?" (its Ultimate, once this fight)":"")+bG)
var r,i},Jt=(e,t)=>" Support: it weakens "+At(t,t.aim)[bM](bh)+b6+e[ab]+bG+Vt(t)
let Gt=null
if($t[aa]){const e=e=>{if(St&&bH!==e[bi][bm]&&Lt(e).taboo)return-1e9
if(ee)return(e[bd]?1e4:0)+(e[ag]||0)
let t=Ze(e,Wt)[b_]
if(bH!==e[bi][bm]){const n=Lt(e)
if(n[cp][aa]&&!et[au])return-1e9
t=n.foes[bg]((t,n)=>t+(qt(n)?0:Ze(e,n)[b_]),0)-30*n[cp][aa]}return aE!==e[ch]||bX!==Ye&&!et[bJ]||Wt.s.weakened||Wt.open[aa]||(t=Math.max(t,.9*It(Wt)+10)),/^valor /i[a9](e[ab])||(t*=1.15),t*=.85**Se[ac](t=>t[bs]===e[ab])[aa],e[aq][bb]&&!De[aa]&&Wt.d>1.5+tt&&(t*=1.1),Ce&&!e[bd]&&(L[ag]||0)-(e[ag]||0)<Dt&&(t*=.85),e.lims[ap](e=>"charge-time-limit"===e.key)&&(t*=ds===((e,t,n)=>{const a=(e||[])[ac](e=>l(e[bs])===l(t)&&b2!==e.at).pop()
return a&&a5===a.at?a[al]<n?ds:"wait":a5})(Se,e[ab],b)?3:.5),t},t=$t.map(t=>[t,e(t)])[bg]((e,t)=>t[1]>e[1]||t[1]===e[1]&&qe(t[0][ab])<qe(e[0][ab])?t:e)
t[1]>-1e9&&(Gt=t[0])}if(!Gt&&$t[aa]){const e=Oe(function(e){const t=e.attacks||{},n=(t[aO]||0)>=(t[bc]||0)?aO:bc
return{key:"basic-strike",name:cH,core:bI,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cO]||{})[bc===n?"dexterity":"muscle"]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(L),{})
He(e,Wt,tt)&&!Pt(e,Wt)&&(Gt=e)}const Kt=et[bU]&&lt&&!(Gt&&Ze(Gt,Wt).downs)
Gt&&(Wt=Lt(Gt).aim)
const Qt=Boolean(Gt&&jt(Gt,bY)),Zt=l(n(o[ab])),Xt=(L[ag]||0)-(Gt&&Gt[ag]||0),Yt=(L[b$]||[])[ac](e=>!1!==e.usable&&(cu===e[ch]||cv===e[ch])&&(!Ce||(e[ag]||0)<=Xt))
let en=null,tn=null
if(d[bC]&&!Qt&&Yt[aa]&&Date.now()-y<1200){let e=[]
try{e=await game.files("Technique").getMany(Yt.map(e=>e[ab]))}catch(t){e=[]}await Ge($.map(e=>({p:e,name:e[ab]})))
const a=e=>{if(e===o)return null!=ot&&L[aL]?ot/L[aL]:1
const t=Je.get(e[ab]),n=e[b0]&&t?t.hp:m(e)
return aB==typeof n&&t&&t[aL]?n/t[aL]:1},r=[o][ak]($)[c5]((e,t)=>a(e)-a(t)),i=e=>(e[aW]||[])[ap](e=>"cleansing"===e.key),s=t=>e[ap](i)&&k(n(t[ab]))[ap](e=>cB===e.sign)
for(const c of[!0,!1])for(const m of r)if(!en){const r=Me[ap](e=>l(e.at)===l(m[ab])&&e[al]>=b-1)
if(c?a(m)>.4&&!s(m):m===o&&Gt||k(n(m[ab]))[ap](e=>e.body[af](cv))||!(a(m)<=.5||r||Tt>=(L[c7]||0)+3))continue
Yt[cy]((n,r)=>{const s=e[r]||{},l=e=>(s[bv]||[])[ap](t=>t.key===e),u=(L[bR]||[])[av](e=>e.key===n.key)||{},d=c?Math.max(1.5,((_(u[aq],"")||{spaces:1})[aD]||1)+.5):5.5
en||cu===n[ch]!==c||c&&a(m)>.4&&!i(s)||O(s[bv],L)||(m===o?l(c$):l(c_)||(Be(o,m)??(Ne?1/0:0))>d)||!c&&bz===s.free_barrier_shape&&t[ao][ap](e=>e!==m&&f(e)&&g(e,m))||(en=n,tn=m)})}}const nn=!d[bC]||Qt||en||Kt||Wt.s.weakened||Wt.open[aa]||bX!==Ye&&!et[bJ]&&Gt&&!Wt.p[ai]?null:zt[ac](e=>aE===e[ch]&&He(e,Wt,Gt?0:tt)&&(!Ce||(e[ag]||0)<=Xt)&&!Lt(e).taboo&&(et[au]||!Lt(e)[cp][aa]))[bg]((e,t)=>!e||Ze(t,Wt)[b_]>Ze(e,Wt)[b_]?t:e,null),an=Gt&&F[ad](l(Gt[c8]||aO)),rn=e=>{const t=l(e.skill_text)
return[/defen|resist|evasi|movable|shake/[a9](t)&&(ct||De[aa]||Et.size||Gt&&!Gt[aq][bb]),/physical att/[a9](t)&&an,/energy att/[a9](t)&&Gt&&!an,/swift|fly|sprint/[a9](t)&&(!Gt||Wt.d>Gt[aq][aD])][ac](Boolean)[aa]}
let sn=!d[bC]||Qt||nn||en?null:Xe[aM](b%Xe[aa])[ak](Xe)[ac](e=>rn(e)&&!Zt[ad](l(e[ab]))&&(!Ce||(e[ag]||0)<=Xt-(ct?0:2*Dt))&&(ct||!Xe[ap](e=>Zt[ad](l(e[ab])))))[c5]((e,t)=>rn(t)-rn(e))[0]||null
if(sn){const e=await game.files("Technique").get(sn[ab]),t=e&&(e[bv]||[])[ap](e=>"grant-flaw-limit"===e.key)?JSON[c0](e.flaw_grants||[]):""
if((ct&&/defender|evasion|vulnerab/[a9](t)||/"slow/[a9](t)&&(!Gt||Wt.d>Gt[aq][aD]))&&(sn=null),sn&&Ce&&aT!==(L[cI]||aT)){const t=(L[bR]||[])[av](e=>e.key===sn.key)?.[bi],a=t=>(e?.modifiers||[])[av](e=>e.key===t)?.rank||0,r=t?.[bK]||a(a0),i=!r||t?.[bq]||a(a6)||(e?.[bv]||[])[ap](e=>c_===e.key||c$===e.key)?[]:$[ac](e=>(p(o,e)??1/0)<=r+.5&&!l(n(e[ab]))[ad](l(sn[ab])))
i[aa]&&await Ge(i.map(e=>({p:e,name:e[ab]}))),i[ap](e=>Je.has(e[ab])&&(!e[b0]||aT===(Je.get(e[ab])[cI]||aT)))||(sn=null)}}const on=e=>(L[aw]||[])[av](t=>t&&t.key===e),ln=on("conquerors-pressure"),cn=null!=Wt.d&&Wt.d<=5.5,mn=e=>et[aI]||et[bD]||Ot[ad](e),un=on("mobile-cover")&&$[av](e=>!g(e,o)&&(p(e,o)??99)<=tt+.5&&mn(e)),dn=et[bU]||!$[ap](e=>g(e,o)&&mn(e))&&!un?null:on(aV),hn=!d[bC]||Qt||nn||en||sn||Kt?null:(ln&&le&&ut>=3&&cn&&!Se[ap](e=>e[bs]===ln[ab])?ln:on(cQ)&&Gt&&Gt[aq][bb]&&Wt.d>=4.5?on(cQ):dn||cn&&(!Wt.s.has("shaken")&&on("intimidate")||(et[aI]||et[bD])&&on("provoke")))||null,fn=nn&&Lt(nn),pn=fn?At(fn,fn.aim):[]
Kt&&bt()&&!Mt&&(P?Mt=_t:await _t(),tt+=ne)
const gn=[]
let wn,yn=[]
const kn={}
let bn
const vn=et[bU]||et[bJ]
let _n=null
if(Kt)wn=tt?"falls back its full Move ("+tt+" spaces) away from "+(De[0]||Wt)[ab]+bG:"cannot get away this turn.",_n={aim:aV,alt:cc,o:(De[0]||Wt).p},bn=a2,kn[b7]=1
else if(qt(Wt))wn=a3,kn[b7]=1,bn="It will not strike "+Wt[ab]+" (Honor Code): it Defends."
else if(ze&&null!=Wt.d)if(Gt){const e=Wt.d-Gt[aq][aD]
if(e<=.5){const e=Gt[aq][bb]&&De[0]
wn=jt(Gt,ah)?"runs up for "+Wt[ab]+bG:a3,!e||!tt||bH!==Gt[bi][bm]||jt(Gt,ah)||jt(Gt,bo)||Qt?vn&&ct&&Gt[aq][bb]&&!jt(Gt,ah)&&!Qt&&!e&&(_n={aim:aV,o:Wt.p,keep:Gt[aq][aD]+.5}):_n={aim:cc,o:e.p,far:Math.min(tt,2),optional:!0}}else wn="moves "+Math.max(Math.ceil(e),jt(Gt,ah))+" space(s) to "+(Gt[aq][aD]<=1?"stand beside "+Wt[ab]:"within "+Gt[aq][aD]+" spaces of "+Wt[ab])+bG,jt(Gt,ah)||(_n={aim:bj,o:Wt.p,stop:Gt[aq][aD]<=1?1.5:Gt[aq][aD]+.5})
_n&&(_n[aq]=Gt[aq][aD]<=1?1.5:Gt[aq][aD]+.5)
const t=Lt(Gt)
yn=At(t,Wt),bn=Ut(Gt,t,Wt)
const n=Wt.on[ac](e=>e!==o)
n[aa]&&gn[bl]("+"+Math.min(2,n[aa])+" flanked: "+n[aM](0,2).map(e=>e[ab])[bM](" and ")+dg+Wt[ab])
for(const e of Wt.open)gn[bl](Wt[ab]+" is "+e)
J(Wt[aV],Gt.passes)&&gn[bl](Wt[ab]+" is in cover (+2 to their Defense roll)"),Ze(Gt,Wt)[cE]&&gn[bl](Wt[ab]+" is immune to it: a hit does no damage")}else{const e=Wt.d-Math.max(1,...Re.map(e=>e[aq][aD])),t=tt&&d.Attack&&e>tt+.5?Math.min(tt,Math.ceil(e-tt)):0,n=Wt.d<=1.5
wn=n?"stays where it is, beside "+Wt[ab]+bG:tt?"moves its full Move ("+tt+" spaces) toward "+Wt[ab]+", who is "+Wt.d.toFixed(1)+" spaces away"+(t?", then "+t+" more with its Attack action.":bG):"cannot move this turn and has nobody in reach.",_n=n?null:{aim:vn&&!t?aV:bj,alt:bj,near:1,o:Wt.p,far:tt+t,stop:1.5},bn=t?"It does not attack this turn.":a2,t||(kn[b7]=1)
const a=!t&&d.Attack&&on("counterattack")&&!et[bU]&&!Zt[ad]("counter:")&&Re[av](e=>!e[bd]&&aE!==e[ch]&&!e[aY])
if(a&&(bn="It readies "+a[ab]+" as a Counter with its Attack action.",kn[bS]=a[ab],kn[b7]=0),(!tt||De[aa])&&!nn&&!sn&&!en&&mt&&!dt[aa]&&(et[bJ]||et[aI])&&!et[au]&&ut<(L[co]||10)){const e=Math.min(2,(L[co]||10)-ut)
await ht("Charging",-e,{},"a Slow action: no attack or move this turn"),wn="stays where it is.",_n=null,bn="It Charges, gathering itself.",kn[a5]=1,kn[b7]=0,kn[bS]=0}}else wn=st&&cG===st[bm]?a3:"closes with "+Wt[ab]+bG,bn=Gt?"It attacks with "+Gt[ab]+bG:"It attacks."
if(un&&hn===dn&&tt&&(_n={aim:bj,o:un,stop:1.5,reach:_n&&_n[aq]},wn="dashes beside "+un[ab]+" (Mobile Cover)."),_n){P&&Gt&&bj===_n.aim&&_n.o===Wt.p&&vt&&!Mt&&bt()&&(Mt=_t,tt+=ne)
const e=yt&&Ce&&!gt?Math.max(0,Math.min(yt,Xt-((en||sn||nn)&&(en||sn||nn)[ag]||0))):yt
_n={far:tt-yt+e,..._n,mv:ne,sw:e,swf:Ce&&!gt?L:null,sp:Gt&&!Kt&&(vn||ct||Gt[aq][bb])&&pt[ap](e=>br===e.does),said:wn,burst:Mt,fleeing:Kt&&!et[aI]&&(le?1:2)}}const Mn=Fe?bk+Fe:hn?bk+hn[ab]+(hn===ln||hn===dn?"":dh+Wt[ab])+bG:en?bk+en[ab]+dh+(tn===o?"itself":tn[ab])+bG:sn?bk+sn[ab]+" on itself.":nn?Jt(nn,fn):""
let xn=null
if((d.Attack||0)>1&&Gt&&!Kt&&!Qt){const e=Xt-((en||sn||nn)&&(en||sn||nn)[ag]||0),t=t=>!Ce||(t[ag]||0)<=e
xn=!Gt[bd]&&t(Gt)?Gt:$t[ac](e=>!e[bd]&&!jt(e,bY)&&t(e))[bg]((e,t)=>!e||Ze(t,Wt)[b_]>Ze(e,Wt)[b_]?t:e,null)}const Sn=xn?[1,2].map(e=>nt+":R"+b+c1+o[ab]+(ee?":wild":"")+":attack-"+e):null,qn=xn?" Master: a second Attack action this turn, "+xn[ab]+dh+Wt[ab]+bG:""
let jn="",Pn=null,Cn=0
const In=(x||[]).map(e=>l(e[ab]||"")),On=e=>[l(e[ab]),ue(e)][av](e=>In[ad](e))||In[av](n=>t[ao][ap](t=>l(t[ab])===n&&de(t,e))),En=o.of&&aR===L[aS]?t[ao][ac](e=>f(e)&&de(e,o)&&On(e)===On(o)):[]
if(!Kt&&En[aa]>1&&(Gt||P)){const n=P?tt:Math.max(0,L[bs]||0),a=(e,t)=>Be(e,t.p)??(Ne?1/0:0),r=new Map
let i=0
const s=[Wt][ak](We[ac](e=>e!==Wt&&!qt(e))[c5]((e,t)=>(e.d??99)-(t.d??99)))[ac](e=>!Gt||!Ze(Gt,e)[cE]),o=Gt?Gt[aq][aD]+.5:0,l=s[ac](e=>En[ap](t=>a(t,e)-n<=o))[aM](0,3)[aa]||1,c=Math.max(2,Math.ceil(En[aa]/l)),m=e=>{const t=r.get(e[ab])
return t?t.now[aa]+t[bs][aa]>=Math.min(8,c):r.size>=3},u=(e,t)=>{for(const l of s){if(!Gt||a(e,l)-(t?n:0)>o||m(l))continue
const s=r.get(l[ab])||{now:[],move:[]}
return(t?s[bs]:s.now)[bl](e[ab]),r.set(l[ab],s),i++,!0}return!1},d=En[ac](e=>!u(e,!1)),h={...t,people:t[ao][aM]()},f={}
for(const t of d){if(!P||!n||C){u(t,!0)
continue}if(Date.now()-y>1300)break
const r=e=>a(t,e)-n>o||m(e)
for(const i of s[aM]()[c5]((e,n)=>r(e)-r(n)||r(e)&&a(t,e)-a(t,n))){const a=await re(P,h,t,bj,i.p,n,o||1.5)
if(!a&&e(i.p))break
if(!a?.to)continue
const r=Y(a.to)
f[t[ab]]={to:r},h[ao][h[ao].indexOf(t)]={...t,square:r},u({...t,square:r,distances:{}},!1),Cn++
break}}if(Cn)try{await game.currentState.update({people:f})}catch(e){if(cJ!==e.code)throw e
Cn=0}const p=En[aa]-i
Pn=[...r[aZ]()].map(([e,t])=>({target:e,attackers:t.now[ak](t[bs]),move_first:t[bs]})),jn=Pn[aa]?bL+Gt[ab]+df+Pn.map(e=>e[aU]+" ← "+e[da][bM](bh))[bM](cg)+bG+(p?bL+p+" out of reach.":""):" The group is out of reach."}const Fn=Cn&&!Pn[aa],Tn=Cn?Cn+" move closer":"",Rn=Pn&&Pn[aa]&&!Pn[ap](e=>e[aU]===Wt[ab])?Pn[0][aU]:Wt[ab]
Rn!==Wt[ab]&&(gn[aa]=0)
const Nn=Kt?"afraid":Gt&&Rt.get(Rn)||"",Bn=[Ye][ak](et.words)[bM](bh),Wn=e=>e&&bH!==e[bi][bm],zn=_n&&(Wn(Gt)||Wn(nn))&&((e,t)=>{$e=e
for(const t of We[ak](Le))t.d=Be(e,t.p)
De=We[ac](e=>null!=e.d&&e.d<=1.5)
const n=e=>e.taboo||e[cp][aa]&&!et[au],a={line:e=>e}
if(Wn(nn)){const e=Lt(nn),t=Jt(nn,fn),r=n(e)
a.weak=r?null:{t:nn[ab],h:At(e,e.aim)},a[bq]=n=>n[ay](t,()=>r?"":Jt(nn,e))}if(Wn(Gt)&&!Kt){let e=Gt,r=Lt(e),i=r.aim
const s=r.taboo
if(n(r)){const n=e=>!Ce||(e[ag]||0)<=Xt+(Gt[ag]||0)-t-((en||sn||nn)&&(en||sn||nn)[ag]||0)
i=Wt,e=$t[ac](e=>!Wn(e)&&He(e,i,0)&&n(e))[c5]((e,t)=>Ze(t,i)[b_]-Ze(e,i)[b_])[0],r={foes:[i],allies:[]}}const o=a[bq],l=At(r,i),c=e?Ut(e,r,i):"It Defends: "+(s?"Honor Code.":"its own side stands in the way.")
Object.assign(a,{set:{target:i[ab],technique:e?e[ab]:null,hits:e&&l[aa]>=2?l:null,...e===Gt?{}:{second_attack:null}},line:e=>o(e)[ay](bn,()=>c)})}return a})
return{look:zn,...Cn&&{beat:{group:o[ab],moved_closer:Cn}},intent:{role:Ye,temperament:et.words,target:Rn,hits:Rn===Wt[ab]&&yn[aa]>=2?yn:null,move:Tn||(Pn?.[aa]?null:wn[ay](/\.$/,"")),technique:Kt||!Gt||Fn?null:Gt[ab],support:en?en[ab]:sn?sn[ab]:nn?nn[ab]:null,...en&&tn!==o?{support_on:tn[ab]}:{},second_attack:xn?xn[ab]:null,action_ids:Sn,valor:dt[aa]?dt:null,group_attacks:Pn,because:Nn||null,order:st?cG===st[bm]?"Hold: stays where it is":(aK===st[bm]?"Attack ":"Protect ")+st.on:null,line:(dt[aa]?"Valor, already paid and written: "+dt[bM](cg)+". ":"")+o[ab]+cd+Bn+") "+(Tn?Tn+bG:Pn?.[aa]?"":wn+bL+bn+qn)+Mn+jn+(Nn?" Why: "+Nn+bG:"")+(gn[aa]?" Attack will add: "+gn[bM](cg)+bG:"")},...ee?{berserk:{falls:_e,risen:Q}}:{},low:[Rn][ak](yn).every(e=>{const t=We[av](t=>t[ab]===e),n=Je.get(e)
return!t||!t.p[ai]||n&&(n[ci]||0)<3}),go:Pn?.[aa]||Cn?null:_n,swap:kt?{o:kt.x[ab],foe:kt.f[ab]}:null,edge:{rk:cY===Ye||ee||lt?we(fe(L,aK),"reckless"):0,em:Gt&&bI===Gt[ch]?we(fe(L,aK),"empower"):0},acts:{...kn,sup:Fe?null:hn?{skill:hn[ab],...hn===ln||hn===dn?{}:{target:Wt[ab]}}:en?{technique:en[ab],...tn===o?{}:{target:tn[ab]}}:sn?{technique:sn[ab]}:null,weak:nn?{t:nn[ab],h:pn}:null,sup2:(d[bC]||0)>1&&!Fe&&hn&&(en||sn)?en?{technique:en[ab],...tn===o?{}:{target:tn[ab]}}:{technique:sn[ab]}:(d[bC]||0)>1&&!Fe&&!hn&&en&&sn?{technique:sn[ab]}:null}}}(game,le,kt,bt,rt,ht,$,gt[al],_t,(pt[av](e=>"order"===e[bm])||{})[aZ],ke,C,z)}catch(e){if(e?.code)throw e
vt={}}if(rt&&!rt[ai]&&!rt.out&&aA!==h(rt)&&!vt[a8]&&!vt.player_turn&&!vt.bystander){if(!rt[b0]&&!rt.of)throw new Error(ar+rt[ab]+" stands in the scene with no sheet, so their turn can't be planned. Run update() with leave: [\""+rt[ab]+'"], then update() with arrive: [{name: "'+rt[ab]+'", of: <their Monster or Character file>, side: "'+h(rt)+'"}], place their token, then run Fight again.')
const e=await me(game,w(le,rt)),t=w(le,rt)[ac](t=>!e[ad](t))
!e[aa]&&t[aa]&&(vt={...vt,intent:{target:null,move:bf,technique:null,line:rt[ab]+" has no foe standing: "+t.map(e=>e[ab])[bM](bh)+" is down at 0 Health or less. Narrate one line."}})
const n=bt(rt),a=e[ac](e=>!X(n,bt(e))).map(e=>({name:e[ab],d:p(rt,e)??99}))[c5]((e,t)=>e.d-t.d)[0]
if(a){const{name:e,d:t}=a,n=t<=1.5
vt[a8]={target:e,move:n?bf:"moves beside "+e,technique:cH,line:(n?"R":"Move "+rt[ab]+dg+e+", then r")+"un Attack: Basic Strike on "+e+bG}}else e[aa]&&(vt={acts:{defend:!0},intent:{move:bf,line:rt[ab]+" Defends."}})}const Mt=!C&&ke&&vt[a8]&&e(rt)&&vt.swap,xt=Mt?null:vt.go
Mt&&(vt[a8]={...vt[a8],target:Mt.foe,hits:null,move:"trades places with "+Mt.o,line:rt[ab]+" trades places with "+Mt.o+" (Transposition)"+(vt[a8][aG]?" and attacks "+Mt.foe+b6+vt[a8][aG]:"")+bG})
let St=null,qt=!1,jt=0
if(xt&&ke&&!C&&vt[a8]&&e(rt)){const t=xt.near&&e(xt.o)
let n=aV===xt.aim?await async function(t,n,a,r,i,s,o){const l=e(a),c=e(r),m=G(n),u=Math[c4](i/m),d=e(s)||l,h=[]
if(!(t&&l&&c&&m))return null
if(L(t,l,c))return{stay:L(t,l,c)}
for(let e=-u;e<=u;e++)for(let n=-u;n<=u;n++){const a=[l[0]+e,l[1]+n]
Math[cK](e,n)<=u&&(!o||te(a,c)*m<=o)&&L(t,a,c)&&h[bl](a)}const f=await ae(t,n,a,h[c5]((e,t)=>te(e,d)-te(t,d)),i)
return f&&!f.short&&f.to?{...f,behind:L(t,f.to,c)}:{why:"no square in reach has cover from "+r[ab]}}(ke,le,rt,xt.o,xt.far,xt.near&&xt.o,xt.keep):null
n&&(n.stay||n.why||t&&te(n.to,t)>=te(e(rt),t))&&(n=null)
const r=e=>re(ke,le,rt,xt.alt||xt.aim,xt.o,e,xt.stop)
n||aV===(xt.alt||xt.aim)||(n=await r(xt.far))
const i=vt[a8],o=e(le[ao][av](e=>e[ab]===i[aU])),m=e=>!i[aG]||o&&xt[aq]&&he(ke,e,o)*wt<=xt[aq]
!xt.optional||n?.to&&m(n.to)||(n=null)
const u=xt.mv+(xt.sw||0)
!(xt.burst&&!xt.fleeing&&n?.to&&n.n>u)||i[aG]&&m(n.to)||(n=await r(u))
const d=n&&(n.to?await async function(game,e,t){const n={},r=n[aQ]&&n[aQ][s]||c(await a(game)),i=r&&r[aC][av](e=>cf===e[a4]),o=i&&i[aZ][av](t=>t.ref&&l(t.ref[ab])===l(e)),m=o&&o[aC][av](e=>dj===e[a4])
if(m&&/▲ ?cover/i[a9](m[cT]||"")){const{name:e,...t}=r
n[aQ]={...n[aQ],[s]:{...t,fields:r[aC].map(e=>e!==i?e:{...e,entries:e[aZ].map(e=>e!==o?e:{...e,fields:e[aC].map(e=>e!==m?e:{...e,text:k(e[cT])[ac](e=>!/^▲ ?cover/i[a9](e.raw)).map(e=>e.raw)[bM](" | ")||"—"})})})}}}try{return await game.currentState.update({...n,people:{[e]:{to:ee(t)}}}),null}catch(e){if(e&&cJ===e.code)return String(e.message||aY)
throw e}}(game,rt[ab],n.to):n.why)
if(d&&!xt.optional)vt[a8]={...i,technique:null,hits:null,move:aY,line:rt[ab]+" is blocked: "+d+". It Defends."}
else if(!d&&n?.to){qt=n.n>u+.5
const e=qt&&xt.burst?[await xt.burst()]:i[ci],t=xt.sw?Math.min(xt.sw,Math.max(0,n.n-xt.mv)):0
t&&xt.swf&&await xt.swf[bN]({stamina:Math.max(0,(xt.swf[ag]||0)-t)}),jt=n.n,St="moves to "+Y(n.to)+bh+n.n+dl+(n.behind?", behind "+n.behind:"")+(t?bh+t+" of them by Swift Step"+(xt.swf?cd+t+" Stamina paid, already written)":""):"")+bG
const r=m(n.to),s=vt.look&&vt.look((await a(game))[ao][av](e=>e[ab]===rt[ab]),xt.swf?t:0)
s&&(Object.assign(i,r?s.set:{},{line:s[bq](i[bq])}),void 0!==s.weak&&(vt.acts={...vt.acts,weak:s.weak})),vt[a8]={...i,valor:e,move:"moved to "+Y(n.to),...r?{}:{technique:null,hits:null},line:(e!==i[ci]?e[0]+". ":"")+(r?i[bq][ay](xt.said,St):rt[ab]+bL+St+(qt?" Its Attack action went into the move.":" It Defends."))}}}const Pt=vt[a8],Ct=vt.acts||{},It=[]
if(Pt&&!C){const e=ut+":R"+gt[al]+c1+rt[ab]+(vt[a7]?":wild":""),t=e=>It[bl]({k:aK,technique:Pt[aG],...e})
Mt&&It[bl]({k:"swap",who:rt[ab],o:Mt.o}),Ct.sup&&It[bl]({k:aT,user:rt[ab],...Ct.sup}),Ct.sup2&&It[bl]({k:aT,user:rt[ab],...Ct.sup2})
const n=vt.edge||{},a=!n.em||St||Ct.sup||Ct.weak||Ct[bS]||Ct[a5]||Pt[b9]||qt?0:n.em
if(Ct.weak&&It[bl]({k:aK,attacker:rt[ab],technique:Ct.weak.t,defender:Ct.weak.h[0],targets:Ct.weak.h[aM](1,6),action_id:e+":weaken"}),Pt[aG]&&(Pt[dw]||[])[aa])Pt[dw][cy]((n,a)=>t({attacker:n[da][0],with:n[da][aM](1,8),defender:n[aU],action_id:e+":g"+a}))
else if(Pt[aG]){t({attacker:rt[ab],defender:Pt[aU],...Pt.hits&&Pt.hits[aa]>1?{targets:Pt.hits[aM](1,6)}:{},...qt?{extra_move:!0}:{},...n.rk?{attack_mod:n.rk,rk:n.rk}:{},...a?{extra_damage:a,em:a}:{},action_id:Pt[cR]?Pt[cR][0]:e+":auto"}),Pt[b9]&&t({attacker:rt[ab],technique:Pt[b9],defender:Pt[aU],action_id:Pt[cR][1]})
const r=xt&&xt.sp&&jt&&!qt&&!a?xt.mv-jt-(xt[aq]>1.5?0:1):0
r>=1&&It[bl]({k:"walk",who:rt[ab],from:Pt[aU],far:r})}for(const e of It)if(aK===e.k){const t=await Me(game,le,rt,[e.defender,...e.targets||[]])
t&&(e.sb=t)}Ct[bS]&&It[bl]({k:aT,user:rt[ab],skill:"Counterattack",technique:Ct[bS]}),Ct[a5]?It[bl]({k:"pips",who:rt[ab]}):a||!Ct[b7]&&aY!==Pt[bs]&&(!St&&!Mt||Pt[aG]||qt||Ct[bS])||It[bl]({k:b7,who:rt[ab],f:cU===rt[db]&&xt?.fleeing})}vt[a7]&&vt[a7][dm]&&It[bl]({k:"fall",who:rt[ab]})
const Ot=e=>wt&&e?String(e)[ay](/(?<![\d.])(\d+) space(\(s\)|s)?(?! \()/g,(e,t)=>e+cd+Math[c4](t/wt)+" squares)"):e
Pt&&(vt={...vt,intent:{...Pt,move:Ot(Pt[bs]),line:Ot(Pt[bq])}})
const{low:Et,bystander:Ft,go:Tt,look:Rt,acts:Nt,...Bt}=vt,Wt=vt[a8]
return{...Wt&&{preview:{plan:[Wt[bs],Wt[aG]&&Wt[aG]+bA+(Wt.hits||[Wt[aU]])[bM](bh),Wt.support&&"Support: "+Wt.support][ac](Boolean)[bM](cg),why:Wt.because}},...St&&{beat:rt[ab]+bL+St[br](",")[0]},...qe[aa]?{shoved:qe}:{},turn:gt[az],round:gt[al],end_turn_id:rt&&rt[ai]?ut+c1+gt[al]+c1+gt[az]:null,turn_start:dt[aa]?dt:null,...Bt,todo:It,extra_move:qt||null,missing:Xe[aa]?Xe:null,round_end:mt?{round_ended:D[al],effects_ended:ft}:null,valor_gained:_t[ax]||null,revert:_t.revert||null,..._t.fired?{fired:_t.fired}:{},..._t[bv]||at[aa]?{limits:[_t[bv]][ak](at.map(e=>"Off Balance: "+e.n+" now acts after "+e.to+bG))[ac](Boolean)[bM](bL)}:{},skipped:We[aa]?We:null,tell_them:(Ft?Ft+bL:"")+(We[aa]?We[bM](bh)+(We[aa]>1?" are":" is")+" out: turn skipped. ":"")+"**"+gt[az]+"'s turn.**"+(_t[ax]?cd+_t[ax]+", already written.)":"")+(nt?" (Round "+gt[al]+" begins."+(ft[aa]?" Ended: "+ft[bM](cg)+bG:"")+")":"")+(dt[aa]?bL+$e+df+dt[bM](cg)+bG:"")}})(t,{...n,game,spent:d})
return!R||"object"!=typeof R||Array.isArray(R)?R:{...R,spent:d}}(t,n)})

