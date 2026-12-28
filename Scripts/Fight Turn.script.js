// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-75f23158cff6","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="filter",ad="includes",af="startsWith",ag="stamina",ah="movement-limit",ai="isPlayer",aj="critical_health_threshold",ak="concat",al="round",am="reach",ao="fileTypeSlug",ap="people",aq="some",ar="Nothing was changed. ",au="aggressive",av="skill_files",aw="find",ax="current",ay="number",az="fields",aA="spaces",aB="weaken",aC="valor_gained",aD="technique",aE="health_increment",aF="whirlwind-attack",aG="attack",aH="max_hp",aI="toLowerCase",aJ="replace",aK="whirlwind",aL="ultimate-damage",aM="strength",aN="slice",aO="trackers",aP="flunky",aQ="neutral",aR="protective",aS="npc_type",aT="boost",aU="target",aV="cover",aW="variant_modifiers",aX="shape",aY="damage_type",aZ="blocked",a$="entries",a_="blast-radius",a0="reckless-protector",a1="It Defends with its Attack action.",a2="label",a3="charge",a4="line-attack",a5="berserk",a6="intent",a7="test",a8="ammunition-limit",a9="ranged",ba="agility",bb="ultimate",bc="holds its ground",bd="reduce",bf=", ",bg="toward",bh=" Support: ",bi="referenceId",bj="push",bk="immobile-limit",bl="distances",bm="kind",bo="split",bp="move",bq="defense_roll_bonus",br="line",bs="radius",bu="limits",bv="flaw_files",bw="ally",bx="blast",bz=" → ",bA="at_zero",bB="Support",bC="recklessProtector",bD="Fight ID",bE="set-up-limit",bF=".",bG="damage",bH="cunning",bI=" ",bJ="join",bK="update",bL="overdrives_used",bM="max_stamina",bN="Falls after this turn",bO="technique_reach",bP="counter",bQ="hubris",bR="coward",bS="details",bT="swarm",bU="controller",bV="slow-limit",bW="technique_view",bX="worth",bY="legacy",bZ="reload",b$="single",b_="master",b0="conditions",b1=" with ",b2="monster",b3="holds its ground.",b4="second_attack",b5="file",b6="base",b7="multiple-targets",b8="away",b9=" (",ca="Fighters",cb="; ",cc="core",cd="valor",cf="flying",cg="Last player end",ch="health",ci="max_valor",cj="allies",ck="defend",cl="Ultimates used",cm="person",co="healing",cp="barrier",cq="exec",cr="scene_state",cs="forEach",cu="Valor holders",cv="square",cw="▼",cx="It is still ",cy="count",cz="immune",cA="rangedReduction",cB="hold",cC="Basic Strike",cD="enhancement_source",cE="MOVE_BLOCKED",cF="hypot",cG="immobilized",cH="penalty",cI="active_attributes",cJ="hot-blooded",cK="called-shot",cL="action_ids",cM="resistance",cN="text",cO="temporary_effects",cP="underwater",cQ="brute",cR="honor-code",cS="ally-limit",cT="self-limit",cU="stringify",cV=":",cW="flatMap",cX="character",cY="Character",cZ="floor",c$="findIndex",c_="attribute",c0="greedy",c1="attackers",c2="attack_profile",c3="specialization",c4="sort",c5="list",c6=": ",c7=" beside ",c8=" on ",c9="soldier",da="side",db="Effects",dc="fight",dd=" spaces",df="falls",dg="Monster",dh="final",di="bonus",dj="ready",dk="brawler",dl=" Valor)",dm="group_attacks"
const e=e=>{const t=/^([A-Z]+)(\d+)/[cq](e&&e[cv]||"")
return t?[t[1][bo]("")[bd]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const n=e=>/^f/i[a7](e)?6.56:/^km/i[a7](e)?.002:2
async function a(game){const e=JSON.parse(JSON[cU](await game.currentState.get())),a=e.map&&e.map.grid&&e.map.grid[cv]
return t=a&&a.value?n(a.unit):0,e}function r(n,a,r){if(t)return n/t
const i=e(a),s=e(r),o=i&&s?Math[cF](i[0]-s[0],i[1]-s[1]):0,l=o>=2?n/o:1.5
return l>=3.3?n/6.56:l<.2?500*n:n/2}const i={character:"Character",monster:"Monster"},s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},l=e=>String(e??"")[aI](),c=e=>(e&&e[aO]||[])[aw](e=>e[ab]===s),m=e=>{const t=e&&e[bS]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cq](n??"")
return ay==typeof n?n:a?+a[1]:null}
function u(e,t){const n=t?.[bS],a=n?.leader,r={}
if(a>0&&aP===e?.[aS]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:c9,max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[b5]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bo](bf))if(t){const[e,n]=t[bo](bI)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[av]=t("Fight skills",e[av]),r[bv]=t("Fight flaws",e[bv]),r.defense=n["Fight Defense"]??e.defense,r[cM]=n["Fight Resistance"]??e[cM],r[bp]=n["Fight Move"]??e[bp],r[bq]=(e[bq]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[aa]?Object.create(e,Object.fromEntries(Object[a$](r).map(([e,t])=>[e,{value:t}]))):e}const d=e=>String(e||"")[bo]("-").map(e=>e[aN](0,1).toUpperCase()+e[aN](1))[bJ](bI),h=e=>e?e[ai]?bw:e[da]||aQ:aQ,f=e=>Boolean(e)&&!e.out
function p(e,t){if(!e||!t||e===t||!e[bl])return null
let n=e[bl][t[ab]]
if(ay!=typeof n){const a=Object.keys(e[bl])[aw](e=>l(e)===l(t[ab]))
n=a?e[bl][a]:null}return ay==typeof n?r(n,e,t):null}const g=(e,t)=>{const n=p(e,t)
return null!=n&&n<=1.5},w=(e,t)=>aQ===h(t)?[]:e[ap][ac](e=>e!==t&&f(e)&&aQ!==h(e)&&h(e)!==h(t)),y=e=>e[aq](e=>cw===e.sign&&"solid"===e.body)
function k(e){return e&&"—"!==String(e).trim()?String(e)[bo](" | ").map(e=>e.trim())[ac](Boolean).map(e=>{const t="▲"===e[0]||cw===e[0]?e[0]:"",n=(t?e[aN](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[a7](n),body:l(n[aJ](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function b(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const r of e){if(!r.sign||!r.body[ad](cV))continue
if((t||[])[aq](e=>e&&r.body[ad](e)))continue
let e=r.body[aJ](/slow to act/g,bI)[aJ](/\(slow\)/g,bI)
for(const t of Object.keys(o)){const r=e.indexOf(t)
if(r<0)continue
const i=/^\s*(?:rank\s*)?(\d+)/[cq](e[aN](r+t[aa])),s=i?Math.max(1,Number(i[1])):1,[l,c,m]=o[t]
n[l]+=c+m*(s-1),a[bj](d(t[aJ](/ /g,"-"))+bI+s),e=e[aN](0,r)+bI+e[aN](r+t[aa])}}return{sum:n,named:a}}const v=e=>{const t=e&&e[az][aw](e=>cN===e[bm]&&db===e[a2])
return t?t[cN]:""}
function _(e,t){const n=l(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cq](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cq](l(t))||[0,0])[1])
if(n[af](br)){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[af]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[af]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ad]("area")}
if(n[af]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}function M(e,t){const n=e=>t[aq](t=>l(e[ab])===l(t[ab])||l(e[ab])[af](l(t[ab])+bI)),a=e=>!e[b5]&&e.of&&(e.of[bi]||e.of[ab]),r=e[ap][ac](n).map(a)[ac](Boolean)
return e=>n(e)||r[ad](a(e))}function x(t){for(const n of t[ap])for(const a of t[ap]){const t=n!==a&&n[bl]?n[bl][a[ab]]:null,i=e(n),s=e(a),o=i&&s?Math[cF](i[0]-s[0],i[1]-s[1]):0
if(ay==typeof t&&o>=2)return r(t,n,a)/o}return null}const S="Moves used"
async function q(game,e){const t=(e=>e?.[aw](e=>bD===e[a2])?.[cN]||bY)(e),n=(await ke(game))?.[dc]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}async function j(game,e){const t=c(e)?.[az]||[],n=e=>t[aw](t=>t[a2]===e)?.items||[],a=n(S)
return n(cl)[ak](a[aa]>=16?(await q(game,t)).rows:[],a)[cW](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cq](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}const P=e=>!/ moved/[a7](e.note)&&/(?:^| )(rp|ram|rush)(\d+)(<?)(?= |>|$)/[cq](e.note),E=(e,t)=>{const n=t=>((e||[])[aw](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[aH]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aE]||0)},F=(e,t)=>{const n=e.forms?.[aw](e=>e?.key&&b6!==e.key&&e[ab]&&l(t)[ad](l(e[ab])))
return n&&n.key!==(e.active_form||b6)&&n[ab]}
function I(e,t,n){const a=t=>(e||[])[aw](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[aH]||0,o=r("valor-limit")||r("ultimate-valor-limit")
if(o&&o>(t[cd]||0))return"Needs Valor "+o+" (has "+(t[cd]||0)+")."
if(r("vitality-limit")&&i<=(t[aj]??Math[al](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aE]||Math[al](s/5)))return"Only after losing a fifth of their Health."
if(E(e,t)&&i<=E(e,t))return"Costs "+E(e,t)+" Health (has "+i+")."
const c=a("form-limit"),m=l(t.active_form||b6)
if(c&&(c[aU]?l(c[aU])!==m:b6===m))return"Only in "+(c[aU]||"a transformed")+" form."
if(!n)return null
const u=(n.mine||[])[ac](e=>l(e[bp])===l(n[ab])&&a3!==e.at),d=new Set(u[ac](e=>bZ!==e.at).map(e=>e[al])).size,h=u[ac](e=>bZ===e.at)[aa]+(t[cr]?.card_marks||[])[ac](e=>e==="reload:"+n.fid+cV+l(n[ab]))[aa]
if(r(a8)&&d>=4-r(a8))return"Out of ammunition: "+(4-r(a8))+" uses a fight."
if(r("reload-limit")&&d>h)return"Reload it first: a Support action."
if(r(bE)&&(n[al]||1)<=r(bE))return"Usable from round "+(r(bE)+1)+bF
const f=a("sequence-limit"),p=(n.mine||[])[ac](e=>bZ!==e.at&&a3!==e.at).map(e=>l(e[bp]))
return f&&f[aU]&&Math.max(-1,...p.map((e,t)=>e.endsWith(l(f[aU]))?t:-1))<=p.lastIndexOf(l(n[ab]))?"Use "+f[aU]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||n[cf]?r(bk)&&n.moved>.5?"Not after moving this turn (Immobile).":r(ah)&&null!=n.moved&&n.moved+.5<r(ah)?"Move "+r(ah)+" spaces first (Run-up).":null:"Only while Flying."}function O(e,t,n,a){const r=t=>{const n=(e||[])[aw](e=>e.key===t)
return n?n.rank||1:0}
if(t&&t[aX]&&aK===t[aX][bm])return{kind:aK,count:99,radius:t[aX][bs]||0,spare:Boolean(t[aX].spare)}
if(!t&&r(aF))return{kind:aK,count:99,radius:r(a4)||r(a_)?0:a&&a[a9]?a[aA]:1,spare:!1}
const i=l(t&&t[am]),s=r(b7),o=1+s+(s&&ba===n?1:0),c=Number((/(\d+)/[cq](l(t&&t[bs]))||[0,0])[1])||r(a_)
return r(aF)?{kind:aK,count:99,radius:0}:r(a4)||i[af](br)?{kind:br,count:o,radius:c,from:/up to/[a7](i)?b8:"me"}:c?{kind:bx,count:o,radius:c}:{kind:o>1?"multi":b$,count:o,radius:0}}const T=["strength","agility"],C={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},R=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],B=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[a7](e)
function N(e,t){if(t[aY]&&"none"!==t[aY])return l(t[aY])
const n=(e.technique_cards||[])[aw](e=>e.key===t.key)
if(n&&n[aY]&&"none"!==n[aY])return l(n[aY])
const a=l(e[c2])
return R[aw](e=>B(a,e))||"crush"}const W=new WeakMap,z=(t,n,a)=>(t.terrain[aw](t=>a(t)&&(t=>{let n=W.get(t)
if(!n){W.set(t,n=new Set)
for(const a of t.squares||[]){const[t,r=t]=a[bo](cV).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let a=t[1];a<=r[1];a++)n.add(e+","+a)}}return n})(t).has(n[0]+","+n[1]))||{})[ab],D=(e,t)=>z(e,t,e=>"impassable"===e[bm]||aZ===e.movement),A=(e,t)=>z(e,t,e=>/costs double/i[a7](e.note)),L=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]))
function $(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math[cF](n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[al](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&D(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[aq](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[aq]((e,t,n)=>t&&L(a,r,n[t-1])*L(a,r,e)<=0&&L(n[t-1],e,a)*L(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}const H=(e,t)=>/damage/[a7](t)&&(e&&e[av]||[])[aq](e=>e&&[e.key,e[c3]][aq](e=>"advancedarmament"===l(e)[aJ](/\W/g,""))),U=(e,t,n)=>H(e,t)||/damage/[a7](t)&&n[ad]("phasing-attack"),V=(e,t,n)=>e?"behind "+e:n||t.has(aV)||t.has("in cover")?aV:"",J=(e,t)=>e&&!t?2:0,G=e=>{const t=e.map&&e.map.grid&&e.map.grid[cv]
return t&&t.value?t.value/n(t.unit):x(e)},K=(e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},Q=(e,t,n=t[b5]?.[ab])=>[t[ab],n][aq](t=>t&&e[ad](String(t)[aI]()))
async function Z(game,e,t,n){if(!t||bw!==e[da]||e.out||e[ai])return!1
const a="npc"===t[ao]
return!(!a&&cX!==t[ao])&&(void 0===n&&(n=await game.files(a?"NPC":cY).get(t)),a?!n?.[b2]:n?.noncombatant)}const X=(e,t,n,a,r=n?.[a9])=>t.has(cf)&&!e.has(cf)&&(a||!r&&!n?.area),Y=e=>(e=>{let t=""
for(;e>0;e=Math[cZ]((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],ee=e=>({col:e[0]-1,row:e[1]-1}),te=(e,t)=>Math[cF](e[0]-t[0],e[1]-t[1]),ne=(t,n,a,r)=>{const i=n[ap][aw](t=>t!==a&&t[cv]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":D(t,r)||(i?i[ab]+" stands on "+Y(r):"")}
async function ae(t,n,a,r,i){const s=e(a),o=G(n),l=i/o+1e-6,c=e=>!ne(t,n,a,e)
let m=r[aa]?ne(t,n,a,r[0]):"",u=null
for(const e of r[ac](c)[aN](0,4)){const n=await t.walk(ee(s),ee(e)),a=n.path.map(e=>[e.col+1,e.row+1])
if(!n.reachable){m=Y(e)+" is cut off by walls or solid ground"
continue}let r=0,d=s,h=0,f=s
for(const e of a[aN](1)){if(r>l)break
const n=f,a=e.map((e,t)=>e-n[t]),s=Math.max(...a.map(Math.abs))
for(let e=1;e<=s;e++){const u=n.map((t,n)=>Math[al](t+a[n]*e/s)),p=A(t,u),g=K(t,f,u)*(p?2:1)
if(!r&&g>l&&(m="the next square costs "+Math[al](g*o)+dd+(p?b9+p+" cost double)":"")+", more than "+i),r+=g,r>l)break
f=u,c(u)&&(d=u,h=r)}}if(r<=l)return{to:e,n:Math[al](r*o)}
u=u||String(d)!==String(s)&&{to:d,n:Math[al](h*o),short:1}}return u||{why:m||"no open square in reach"}}function re(t,n,a,r,i,s,o){const l=e(a),c=e(i),m=G(n),u=l&&c&&te(l,c),d=Math[cZ](o/m),h=[]
if(!t||!u||!m||b8!==r&&u*m<=o)return null
if(b8===r)h[bj]([0,1].map(e=>l[e]+Math[al]((l[e]-c[e])/u*Math.max(1,Math[cZ](s/m)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cF](e,t)*m<=o&&h[bj]([c[0]+e,c[1]+t])
return ae(t,n,a,h[c4]((e,t)=>te(e,l)-te(t,l)),s)}const ie={harmless:"grunt",minor:"grunt",moderate:"soldier",major:"officer",legendary:"boss",cosmic:"legend"},se=["officer","boss","saga-boss","legend"],oe=["crew"].concat(se),le=/(not|never|no|isn't|without|despises?|hates?|too \w+ to be|reputation (as|for)|seems?|pretends? to be|looks?)\W+(\w+\W+){0,2}$/,ce=(e,t)=>{const n=new RegExp(t.source,"g")
let a
for(;a=n[cq](e);)if(!le[a7](e[aN](Math.max(0,a.index-40),a.index)))return!0
return!1}
async function me(game,e){let t=e
for(const n of e[ac](e=>e[ai]&&e[b5])){let e=null
try{e=await game.files("Character").get(n[b5])}catch(t){e=null}e&&pe(e)&&(t=t[ac](e=>e!==n))}return t}const ue=e=>l(e[ab])[aJ](/ \d+$/,""),de=(e,t)=>!e[b5]&&!t[b5]&&e.of&&t.of&&e[da]===t[da]&&(e.of[bi]||e.of[ab])===(t.of[bi]||t.of[ab])&&ue(e)===ue(t),he=(e,t,n)=>"euclidean"===e.grid.measurement?te(t,n):K(e,t,n)
const fe=(e,t)=>(e&&e[av]||[])[ak](e&&e[bv]||[])[cW](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ab]||e.key||"a Skill",crit:!!t.only_critical}))),pe=e=>!!e&&ay==typeof e.hp&&e.hp<=(e=>e&&(e[cd]||0)>=2&&fe(e,df)[aq](e=>"stand"===e.does)?-(e[aE]||Math.ceil((e[aH]||0)/5)):0)(e),ge=e=>(e=>!!e&&!pe(e)&&(e.hp||0)<=(e[aj]||0))(e)?fe(e,"critical"):[],we=(e,t)=>e[ac](e=>e.does===t)[bd]((e,t)=>e+t.n,0),ye="Script Memory",ke=async(game,e)=>await game.files(ye).get(ye)||(e?await game.files(ye).create({name:ye,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null)
async function be(game,e,t,n){const a=await ke(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bK]({[e]:r})}const ve="f5x"
async function _e(game,e,t,n){const a=e=>{const t=e[b5]||e.of
return t?game.files(i[t[ao]]||dg).get(t):null},r=((c(e)||{fields:[]})[az][aw](e=>ca===e[a2])||{})[a$]||[],s=e[ap][ac](e=>!e.out),o=s[ac](e=>r[aq](t=>t.ref&&l(t.ref[ab])===l(e[ab])&&/▲ ?Counter:/i[a7](v(t)))),m=s[ac](e=>n[aq](t=>l(t)===l(e[ab])))
let u=0
for(const e of m){const t=await a(e)
!fe(t,df)[aq](e=>dh===e.does)||(e[bS]||{})[dh]||(((t||{})[cr]||{})[bL]||[])[ad](dh)||u++}u+=Math.min(u,o[ac](e=>h(e)===h(t))[aa])
for(const e of o)if(h(e)!==h(t)&&(m[ad](e)||((await a(e))?.[av]||[])[aq](e=>e&&/^(defensive-clash|(ranged-)?interrupt(-attack)?)$/[a7](e.key)))){u++
break}return u}async function Me(e,t){const n=await scripts.fightMoves({by:ve,timed:JSON[cU](t)})
return n.spent[cs]((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Fight's own helper. Never run it: run Fight.",input:{by:{type:"string",optional:true},fighter:{type:"string",optional:true},jump:{type:"boolean",optional:true},player_done:{type:"boolean",optional:true},end_turn_id:{type:"string",optional:true},extra_move:{type:"boolean",optional:true},plan_only:{type:"boolean",optional:true},ambush:{type:"boolean",optional:true},strikes:{type:"array",optional:true,items:{type:"string"}}},run:async(t,n)=>async function(t,n){if(t.by!==ve)return async function(game,e="Run Fight."){throw new Error((await ke(game))?.[dc]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(n.game)
const r=n.game,o=r.currentState,d=[0,0,0],E=new Map,game={currentState:{get:()=>o.get(),turnOrder:()=>o.turnOrder(),update:(...e)=>(d[0]++,o[bK](...e))},files:e=>{const t=r.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+"|"+(n[bi]||n.slug||n[ab]||n),i=r&&E.get(r)
if(i)return i
d[1]++
const s=await t.get(n,a)
return r&&s&&E.set(r,s),s},getMany:(e,...n)=>(d[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(d[2]++,r.roll(...e)),playerCharacter:async()=>{const e=E.get("pc")||(d[1]++,await r.playerCharacter())
return e&&E.set("pc",e),e},currentLocation:()=>(d[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},R=await(async({fighter:t,ambush:n,player_done:r,end_turn_id:o,jump:d,plan_only:E,extra_move:R,strikes:W},{game,spent:z})=>{if(W){const e=await a(game),t=e[ap][aw](e=>l(e[ab])===l(W[0]))
return{strikes:t?await _e(game,e,t,W[aN](1)):W[aa]}}const D=Date.now(),A=await game.currentState.turnOrder()
if(!A||A.tracker!==s)throw new Error("No Valor fight is running. Run Fight to start one.")
const L=A[a$],ne=e=>L[c$](t=>t[ab][aI]()===String(e)[aI]())
let le=await a(game)
const ye=await async function(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}(game,le),ke=ye&&(await j(game,le))[aq](P)
let xe=[]
if(ye&&ke){const e=await scripts.fightRoster({by:ve,shoves:!0})
xe=e.said,e.spent[cs]((e,t)=>{z[t]+=e}),le=await a(game)}const Se=le[ap],qe=e=>e&&e.of?e.of[bi]||e.of[ab]:null,je=[...new Map(Se[ac](e=>!e.out&&e.of&&b2===e.of[ao]&&ne(e[ab])<0).map(e=>[qe(e),e.of]))[a$]()],Pe=je[aa]?await game.files("Monster").getMany(je.map(e=>e[1])):[],Ee=je[ac]((e,t)=>Pe[t]&&aP!==Pe[t][aS]).map(e=>e[0]),Fe=(e,t)=>{if(Ee[ad](qe(e)))return!0
const n=[l(e[ab]),ue(e)][aw](e=>ne(e)>=0)
return n&&n!==l(t[ab])},Ie=e=>{const t=e&&e[cm]
return!!(t?!t[ai]&&(t.out||(m(t)??1)<=0):Se[aq](t=>l(t[ab])[af](l(e[ab])+bI)))&&!Se[aq](n=>!n.out&&n!==t&&!Fe(n,e)&&(l(n[ab])[af](l(e[ab])+bI)||t&&de(n,t)))},Oe=M(le,L),Te=Se[ac](e=>!e[ai]&&"enemy"===e[da]&&Oe(e))
if(Te[aa]&&Te.every(e=>e.out||(m(e)??1)<=0))throw new Error("No enemy is standing. Run Fight: it closes the fight.")
const Ce=Se[ac](e=>(e[ai]||bw===e[da])&&Oe(e)),Re=Ce[ac](e=>!e.out&&(m(e)??1)>0)
if(Ce[aa]&&Re.every(e=>e[ai])&&!(await me(game,Re))[aa])throw new Error("No ally is standing: the crew is beaten. Run Fight: it closes the fight.")
const Be=[],Ne=A[ax]?ne(A[ax]):-1
let We=A[ax]?Ne>=0&&L[aa]?L[(Ne+1)%L[aa]][ab]:A.next:(L[0]||{})[ab]
if(!We)throw new Error("Empty Turn order. Run Fight with {}.")
for(let e=0;e<L[aa]&&Ie(L[ne(We)]);e++)Be[bj](We),We=L[(ne(We)+1)%L[aa]][ab]
if(Be[aa]===L[aa]||A[ax]&&l(We)===l(A[ax])&&Be[aa])throw new Error("Nobody else is standing to act.")
if(t){let e=ne(t)
if(e<0&&(e=L[c$](e=>l(t)[af](l(e[ab])+bI))),e<0)throw new Error(t+" is not in the Turn order ("+L.map(e=>e[ab])[bJ](bf)+"). Add them: run Fight with join.")
const n=L[e][ab]
if(!d&&l(n)!==l(We)&&l(n)!==l(A[ax]||""))throw new Error(ar+We+" is next in Turn order, not "+n+". Run Fight.");(!0!==R||d||l(n)!==l(A[ax]||""))&&(We=n)}const ze=L[Ne]?.[cm],De=le[aO][aw](e=>e[ab]===s),Ae=De[az][aw](e=>bD===e[a2]),Le=De[az][aw](e=>cg===e[a2]),$e=Ae&&Ae[cN]||bY,He=$e+cV+A[al]+cV+A[ax],Ue=!0===r||Boolean(o),Ve=ze?.[ai]&&!ze.out,Je=l(We)!==l(A[ax])||1===L[aa]&&!t&&Ue
if(Ue&&(!ze?.[ai]||!Je||o&&o!==He||!o&&Le&&Le[cN][bo]("|")[0]===String(game.currentTurn)))throw new Error("That end-turn request is stale or already used. The turn order did not change.")
if(Ve&&Je&&!Ue)throw new Error(cx+A[ax]+"'s turn. Use End my turn or wait for their typed end. The current end_turn_id is "+He+bF)
const Ge=e=>L[aq](t=>l(e[ab])===l(t[ab])||!Ee[ad](qe(e))&&(l(e[ab])[af](l(t[ab])+bI)||qe(e)&&qe(e)===qe(t[cm]))),Ke=(e=>((e[aO]||[])[aw](e=>"Party"===e[ab])?.[az]||[])[ac](e=>"records"===e[bm]&&"Player faction"!==e[a2])[cW](e=>e[a$]||[]).map(e=>String(e.ref?.[ab]||"")[aI]())[ac](Boolean))(le),Qe=[]
for(const e of Se)if(!(e.out||e.hidden||Ge(e))&&((e[ai]||"enemy"===e[da]||(!e[da]||bw===e[da])&&Q(Ke,e)||bw===e[da]&&!await Z(game,e,e[b5]))&&Qe[bj](e[ab]),8===Qe[aa]))break
const Ze=L[ac](e=>e[cm]&&!e[cm][ai]&&!e[cm].out&&!e[cm][da]).map(e=>e[ab])
if(Ze[aa])throw new Error("Nothing was changed. No side is set for: "+Ze[bJ](bf)+". Set each one's side with update() (people[<name>].side: ally, enemy, or neutral for a bystander who does not fight), then run Fight again.")
const Xe=!A[ax],Ye=ze?.[b5]||ze?.of
if(!Xe&&Je&&Ye&&!ze.out){let t=null
try{t=u(await game.files(b2===Ye[ao]?dg:cY).get(Ye),ze)}catch(e){t=null}const n=t&&function(t,n,a,r,i){const[,s,o,,l]=(c(t)?.[az]?.[aw](e=>cg===e[a2])?.[cN]||"")[bo]("|"),m=e({square:o}),u=e(n),d=m&&u&&(i?G(t):x(t))
if(!d||n.out||s!==n[ab])return null
const h=(i?K(i,m,u):Math[cF](m[0]-u[0],m[1]-u[1]))*d,f=Math.max(0,a)*(r?2:1)+(+l||0)
if(h<=f+.75)return null
const p=Math[cZ](f/d)
return ar+n[ab]+" moved "+h.toFixed(1)+" spaces this turn ("+o+" to "+n[cv]+"); their Move is "+f+b9+p+" squares). Put them within "+p+" squares of "+o+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(le,ze,(t[bp]||0)+we(fe(t,bp),"swift"),!0===R,ye)
if(n)throw new Error(n)}if(!Xe&&!Je)return{turn:A[ax],round:A[al],end_turn_id:Ve?He:null,already_open:!0,todo:[],tell_them:cx+A[ax]+"'s turn."}
const et=!Xe&&(ne(We)<Ne||1===L[aa]&&Je),tt=[]
if(et)for(const e of await j(game,le)){const t=ne(e.by[aJ](/ \+\d+$/,""))
if(e[al]!==A[al]||!/^ob\d/[a7](e.note||"")||t<0||tt[aq](e=>e.n===L[t][ab]))continue
const n=L[Math.min(L[aa]-1,t+parseInt(e.note[aN](2),10))]
tt[bj]({n:L[t][ab],to:n[ab]}),await game.currentState.update({turnOrder:{remove:[L[t][ab]]}}),await game.currentState.update({turnOrder:{add:[{name:L[t][ab],score:n.score}]}})}tt[aa]&&(We=((await game.currentState.turnOrder()).entries.find(e=>!Ie(e))||{name:We})[ab])
let nt=le[ap][aw](e=>l(e[ab])===l(We))||le[ap][aw](e=>!e.out&&l(e[ab])[af](l(We)+bI)&&!L[aq](t=>l(t[ab])===l(e[ab])))||null
if(nt&&nt.out&&(nt=le[ap][aw](e=>!e.out&&de(e,nt)&&!Fe(e,{name:We}))||nt),!nt)throw new Error(ar+We+' is in the Turn order but not in the scene. Bring them back with update() (arrive), or remove them: update() with turnOrder: {remove: ["'+We+'"]}. Then run Fight again.')
const at=De[az][aw](e=>c5===e[bm]&&cu===e[a2])
let rt=Boolean(at&&(at.items||[])[aq](e=>l(e[cN])===l(We)&&/master/[a7](String(e.note||""))))
const it=nt&&!nt[ai]&&(nt[b5]||nt.of)
if(!rt&&it&&b2===it[ao])try{const e=await game.files("Monster").get(it)
rt=Boolean(e&&b_===e[aS])}catch(e){rt=!1}const st=et?A[al]+1:A[al],ot=De[az][aw](e=>cy===e[bm]&&"Rounds closed"===e[a2]),lt=et&&!(ot&&(ot.value||0)>=A[al]),ct=Ae?$e:"fight-"+game.currentTurn
if(!Ae&&De[az][aw](e=>e[a2]===S)?.items?.[aa]>=16){const{rows:e}=await q(game,De[az])
e[aa]&&await be(game,dc,"moves",{id:ct,rows:e})}const{cleared:mt,myPips:ut,ended:dt}=await Me(z,{open:!0,who:We,nr:st,round:A[al],me:{name:nt[ab],square:nt[cv],isPlayer:nt[ai]},isMaster:rt,closeNow:lt,wraps:et,ambush:n,activeFightId:ct,endingPlayer:Ue})
le=await a(game),nt=le[ap][aw](e=>e[ab]===nt[ab])||nt
const ht=c(le)[az],ft=await game.currentState.turnOrder(),pt=G(le),gt=ht[aw](e=>ca===e[a2])?.[a$]||[],wt=e=>v(gt[aw](t=>l(t.ref?.[ab])===l(e))),yt=(e,t)=>{const n=k(wt(e[ab])),a=e[bS]&&e[bS][b0]?l(e[bS][b0])[bo](",").map(e=>e.trim()):[]
return{solid:y(n),has:e=>n[aq](t=>t.body[af](e))||a[aq](t=>t[af](e)),weakened:n[aq](e=>cw===e.sign&&e.timed),move:t?.timed?0:b(n,(t?.[cO]||[]).map(e=>l(e.source))).sum[bp]}}
let kt={}
const bt={}
try{kt=await async function(game,t,n,r,o,d,y,b,v,x,P,E,R){if(!o)return{}
const W=M(t,x)
let z=await me(game,w(t,o)[ac](W)),D=((e,t)=>aQ===h(t)?[]:e[ap][ac](e=>e!==t&&f(e)&&h(e)===h(t)))(t,o)[ac](W)
if(!z[aa])return o[ai]||aQ!==h(o)?{}:{bystander:o[ab]+" is neutral: a bystander who does not attack. Narrate one thing they do. If they fight for the party, set people["+o[ab]+"].side to ally with update(); they fight from their next turn."}
let A=null
try{const e=o[b5]||o.of
e&&i[e[ao]]&&(A=await game.files(i[e[ao]]).get(e)),!A&&o.of?.[ab]&&(A=await game.files("Monster").get(o.of[ab]))}catch(e){A=null}if(!A)return{}
A=u(A,o)
const L=Boolean(o[b5])&&cX===A.$fileTypeSlug&&![aP,c9,bT,"summon"][ad](A[aS])&&ay==typeof A[cd]
if(b>=2&&!o[b5]&&!o.out&&![aP,bT,"summon"][ad](A[aS])){const e=m(o),t=null!=e&&e>0&&(o[bS]||{}).healed!==b?we(fe(A,al),ch):0,n=t?Math.max(e,Math.min(A[aH]||e,e+t)):e
n!==e&&(await game.currentState.update({people:{[o[ab]]:{details:{hp:n,healed:b}}}}),v[aC]=o[ab]+": Health "+e+bz+n+" (Regeneration)")}if(b>=2&&L){const e=(await a(game))[aO][aw](e=>e[ab]===s),t=e&&e[az][aw](e=>c5===e[bm]&&cu===e[a2]),n=t&&(t.items||[])[aw](e=>l(e[cN])===l(A.$name)||l(e[cN])===l(o[ab])),i=n&&new RegExp("\\br"+b+"\\b")[a7](String(n.note||"")),c=(A[b0]||[])[ac](e=>!/ \(fight\)$/i[a7](e)).map(e=>l(e)),m=r(o).has(cP)||c[aq](e=>e[ad](cP)),u=pe(A)||A[cd]<=-10
if(!i&&(m||!u&&!c[aq](e=>e[ad]("starving")))){let e=ay==typeof A[ci]?A[ci]:10
c[aq](e=>e[ad]("parched"))&&(e=Math.min(e,0))
const t=b_===A[aS]||n&&/master/[a7](String(n.note||"")),a=A[cd],r=Math.max(-10,Math.min(m?Math.max(e,a):e,a+(m?-1:t?2:1)))
if(r!==a&&(await A[bK]({valor:r}),v[aC]=A.$name+": Valor "+a+bz+r+(m?" (underwater)":"")),m&&a<=-10){const e=A[aE]||Math.ceil((A[aH]||0)/5),t=A.hp||0
await A[bK]({hp:t-e}),v.drowning=A.$name+": drowning, Health "+t+bz+(t-e)}}if(n&&!i&&!u){const e=fe(A,al),t=A[ag]||0,n=Math.max(t,Math.min(A[bM]||t,t+we(e,ag))),a=A.hp||0,r=Math.max(a,Math.min(A[aH]||a,a+we(e,ch)))
n===t&&r===a||(await A[bK]({...n!==t?{stamina:n}:{},...r!==a?{hp:r}:{}}),v.fired=[...new Set(e.map(e=>e[ab]))].map(e=>o[ab]+"|"+e+"|a new round"),v[aC]=[v[aC],A.$name+c6+[n!==t?"Stamina "+t+bz+n:"",r!==a?"Health "+a+bz+r:""][ac](Boolean)[bJ](bf)+b9+[...new Set(e.map(e=>e[ab]))][bJ](bf)+")"][ac](Boolean)[bJ](cb))}if(n&&!i){const a=((String(n.note||"").match(/master/)?"master ":"")+"r"+b).trim(),{name:r,...i}=e
await game.currentState.update({trackers:{[s]:{...i,fields:e[az].map(e=>e===t?{...e,items:t.items.map(e=>e===n?{...e,note:a}:e)}:e)}}})}}for(const e of A[cO]||[]){const t=/Time Limit: round (\d+)/[cq](e.expires||""),n=Number((/Upkeep (\d+)/[cq](e.expires||"")||[0,0])[1])
t&&b>=Number(t[1])||n>(A[ag]||0)?(v.revert=A.$name,v[bu]=e.source+(t&&b>=Number(t[1])?"'s Time Limit is up":": no Stamina left for its Upkeep")+"; it reverts."):n&&(await A[bK]({stamina:(A[ag]||0)-n}),v[bu]=e.source+" Upkeep: "+n+" Stamina paid, already written.")}let $=null,K=A[b0]||[]
if(o[ai]&&K[ad]("Rising")){const e=(A[bv]||[])[ak](A[av]||[])[aw](e=>e&&e[bA]&&e[bA][ch]>=1)||{at_zero:{health:1},name:"They"}
K=[...new Set(K[ac](e=>"Rising"!==e&&!/^Prone/[a7](e))[ak]([e[bA].condition||"Berserk"],e[bA].falls_after?[bN]:[]))],await A[bK]({hp:Math.min(A[aH]||1,e[bA][ch]),conditions:K}),o.out&&await game.currentState.update({people:{[o[ab]]:{out:null}}}),$=(e[ab]||e.key||"They")+c6+o[ab]+" stands again with "+e[bA][ch]+" Health."}const Q=o[ai]&&(r(o).has(a5)||K[aq](e=>/^(berserk|rampag|out of control)/i[a7](e))||ge(A)[aq](e=>a5===e.does))
if(o[ai]&&!Q)return{player_turn:($?$+bI:"")+(o.out?"They are down: Fight passes their turn.":"End your reply by handing the turn to "+o[ab]+", with no options list. Their new card opens after your reply.")}
const Z=r(o,A),ee=Math.max(0,(A[bp]||0)+Z[bp]),te=l(A.threat_rank||ie[l(A.threatRank)]||""),ne=se[ad](te)||b_===A[aS],ae=ne||oe[ad](te)||Q,le=Q&&K[ad](bN)
Q&&le&&(A[bv]||[])[ak](A[av]||[])[aq](e=>e&&e[bA]&&e[bA].nearest_anyone)&&(z=await me(game,t[ap][ac](e=>e!==o&&!e.out&&!e.hidden&&W(e))),D=[]),Q&&(d={...d,Support:0})
const ye=await j(game,t),ke=ye[ac](e=>l(e.by)===l(o[ab])),ve=e=>ke.map(e=>e[bp]).lastIndexOf(e),_e=(A[bW]||[])[ac](e=>!1!==e.usable&&[bG,aB,aL][ad](e[cc])&&!F(A,e[ab])&&(ae||aL!==e[cc]))[c4]((e,t)=>ve(e[ab])-ve(t[ab]))[aN](0,10)
let xe=[]
try{xe=_e[aa]?await game.files("Technique").getMany(_e.map(e=>e[ab])):[]}catch(e){xe=[]}const Se=Boolean(o[b5]),qe=(((t[aO]||[])[aw](e=>e[ab]===s)||{fields:[]})[az][aw](e=>bD===e[a2])||{})[cN]||bY,je=(e,t)=>{const n=t.modifiers||[],a=l(e[c_]||aM),r=(A[bO]||[])[aw](t=>t.key===e.key),i=(s=A,o=(r?_(r[am],r[bs]):null)||function(e,t,n){if(aT===n||"transformation"===n||co===n||cp===n)return null
const a=t=>{const n=(e||[])[aw](e=>e.key===t)
return n?n.rank||1:0},r=ba===t||"spirit"===t?1:aM===t?-1:0,i=a(a4),s=a(a_),o=a("ranged-technique")
return i?{spaces:(aM===t||ba===t?2*i:3*i+("spirit"!==t||bG!==n&&aL!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aF)>0}:{spaces:1,ranged:!1,area:[aF,b7,"rush-attack","chain-attack"][aq](e=>a(e)>0)}}(n,a,e[cc]),o&&!o[a9]&&o[aA]<=1&&(e=>(e&&e[av]||[])[aq](e=>e&&"expanded-reach"===e.key))(s)?{...o,spaces:2}:o)
var s,o
return{ryuo:H(A,e[cc]),passes:U(A,e[cc],n[ak](t[aW]||[]).map(e=>e.key)[ak](e.trait_free_mods||[])),lims:(t[bu]||[])[ak](t.variant_limits||[]),blocked:I(t[bu],A,{name:e[ab],round:b,fid:qe,mine:ke,moved:null,flying:Z.has(cf)}),cool:((t[bu]||[])[aw](e=>"cooldown-limit"===e.key)||{}).rank||0,shape:O(n,r,a,i),reachRaw:l(r&&r[am]),...e,roll:e.roll||0,stamina:e[ag]||0,damage:e[bG]||0,reach:i,ultimate:aL===e[cc],smart:n[ak](t[aW]||[])[aq](e=>"smart-area-of-effect"===e.key),control:aB===e[cc]||n[ak](t[aW]||[])[aq](e=>"knock-down"===e.key||"immobilizing-strike"===e.key||"grappling-attack"===e.key),paid:!Se||(e[ag]||0)<=(A[ag]||0)}},Pe=_e.map((e,t)=>je(e,xe[t]||{}))[ac](e=>e[am])
let Ee=null
const Fe=d[bB]&&Pe[aw](e=>/^Reload/[a7](e[aZ]||""))
if(Fe){const e=c(await a(game))
if(e){const{name:t,...n}=e,a=await async function(game,e,t){const n=e[aw](e=>e[a2]===S)||e[aw](e=>cl===e[a2]),a=(n?.items||[])[ak](t)
if(a[aa]>16){const{id:t,rows:n}=await q(game,e),r=a.splice(0,a[aa]-16)
await be(game,dc,"moves",{id:t,rows:n[ak](r)})}const r={kind:c5,label:S,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}(game,e[az],{text:"R"+b+bI+o[ab]+" → reload: "+Fe[ab],state:"done"})
await game.currentState.update({trackers:{[s]:{...n,fields:a}}}),Fe[aZ]=null,d={...d,Support:0},Ee=o[ab]+" reloads "+Fe[ab]+" with its Support action (already written): set its Support pip to 0."}}let Ie=Pe[ac](e=>e.paid)
const Oe=t.map?.grid&&!t.map.isParentMap,Te=(n,a)=>{const r=p(n,a)
if(null!=r||!Oe)return r
const i=e(n),s=e(a)
return i&&s?he(P,i,s)*G(t):null},Ce=z.map(e=>{const t=r(e)
return{p:e,name:e[ab],d:Te(o,e),on:D[ac](t=>g(t,e)),s:t,open:["prone",cG,"launched","shaken"][ac](e=>t.has(e)),cover:V(null,t)}}),Re=Ce[aq](e=>null!=e.d)
let Be=null,Ne=Ce[ac](e=>null!=e.d&&e.d<=1.5)
const We=(e,t,n)=>null==t.d?!Oe:t.d-n<=e[am][aA]+.5,ze=Ce.map(e=>({p:e.p,name:e[ab],d:e.d,ally:!1}))[ak](D.map(e=>({p:e,name:e[ab],d:Te(o,e),ally:!0}))),De=(e,t,n)=>bx!==e[aX][bm]?We(e,t,n):null==t.d?!Oe:t.d-n<=Math.max(1,e[am][aA]-e[aX][bs])+.5,Ae=(n,a)=>ze[ac](r=>{if(r[ab]===a[ab])return!0
const i=Te(a.p,r.p)
if(null==i)return!1
if(bx===n[aX][bm])return i<=n[aX][bs]+.5
const s=br===n[aX][bm]&&a.d>0&&function(t,n,a,r,i,s,o){const l=e(t),c=e(n),m=e(a)
if(l&&c&&m&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[m[0]-l[0],m[1]-l[1]],n=Math[cF](e[0],e[1])
if(n)return[(t[0]*e[0]+t[1]*e[1])/n/n*r,Math.abs(t[0]*e[1]-t[1]*e[0])/n*(o||r/n)]}if(!r||null==i||null==s)return null
const u=(i*i+r*r-s*s)/(2*r)
return[u,Math.sqrt(Math.max(0,i*i-u*u))]}(Be||o,a.p,r.p,a.d,r.d,i,G(t))
return!!s&&("me"===n[aX].from||!(s[0]>a.d+.5||s[0]<a.d-.5-(/line (\d+)/[cq](n.reachRaw)||[0,4])[1]))&&s[0]>0&&s[0]<=n[am][aA]+.5&&s[1]<=n[aX][bs]+.5+1e-6}),Le=l(A[c2]),$e=new Map,He=async e=>{for(const[t,n]of Object[a$](i)){const a=e[ac](e=>{const n=e.p[b5]||e.p.of
return n&&n[ao]===t&&!$e.has(e[ab])})
if(!a[aa])continue
let r=[]
try{r=await game.files(n).getMany(a.map(e=>e.p[b5]||e.p.of))}catch(e){r=[]}a[cs]((e,t)=>{r[t]&&$e.set(e[ab],u(r[t],e.p))})}},Ue=e=>{const t=$e.get(e[ab])||null,n=ay==typeof t?.hp?t.hp:null,a=e.p[b5]&&null!=n?n:m(e.p)??n
return{hp:a,maxHp:t?.[aH]||a||1,crit:null!=a&&t&&a<=(t[aj]||0),def:t?.defense||0,res:t?.[cM]||0,droll:t?.[bq]||0,profile:t&&t.damage_profile||"",level:t&&(t.level||t.item_level)||0,female:/female|woman|girl/[a7](l(t&&t.gender)),wealth:t&&t.wealth&&t.wealth.amount||0,flunky:aP===t?.[aS]}}
let Ve=new Map
const Je=(e,t)=>{const n=Ve.get(t[ab]),a=l(e[c_]||aM),i=T[ad](a),s=e[am][a9]&&null!=t.d&&t.d>1.5,c=!0===e.haki||function(e,t,n,a,r){const i=String(e||"")[aI](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cq](i),o=s?s[1]:null,l=!!o&&(t&&!0===t.weapon_required||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[a7](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[a7](i)&&!l&&n&&!a}(Le,e,i,!!e[am][a9],N(A,e)),m=function(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[bo](/(?<=\.)\s+/),o=s[aq](e=>/^hit normally by/i[a7](e)&&B(e,t))
for(const e of s){const s=e[aI](),l=s[bo](cV)[0]
s[af]("immune to")&&(s[af]("immune to all")||B(l,t))&&(o?r[bP]=!0:n&&!s[ad]("even from haki")||(r[cz]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cq](s),m=s[af]("strong against")?di:s[af]("weak against")?cH:""
c&&c[3]?c[3]===t&&i("+"===c[1]?di:cH,c[2]):c&&m&&(l[ad]("all attacks")||B(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cq](s)
u&&a&&i(cA,u[1]),s[ad]("halve every damage increment")&&(r.halve=!0)}return r}(n.profile,N(A,e),c||(t.s||r(t.p)).solid,s),u=(e.roll||0)+Math.min(2,t.on[ac](e=>e!==o)[aa])+(t.open[aa]?1:0),d=function(e,t,n){const a=e&&e[cI]||{},r=a[C[n]||"muscle"]||0
return(e&&e.sources||[])[aq](e=>["observation-haki","mantra"][ad](e&&e.slug||e))&&aB!==t?Math.max(r,a.intuition||0):r}($e.get(t[ab]),e[cc],a)+n.droll+J(t[aV],e.passes),h=function(e,t){let n=0
for(let a=1;a<=10;a++)for(let r=1;r<=10;r++)a+e>=r+t&&n++
return n/100}(u,d)
if(aB===e[cc])return{hit:h,dmg:0,immune:!1,worth:40*h,downs:!1}
let f=m[cz]?0:Math.max(0,(e[bG]||0)-Math.max(0,(i?n.def:n.res)+(e.ryuo?0:m[di])-m[cH]+m[cA]))
m.halve&&(f=Math[cZ](f/2))
const p=f>0&&(n[aP]||null!=n.hp&&f>=n.hp),g=h*(n[aP]?f>0?80:0:null!=n.hp?Math.min(f,n.hp)+(p?40:0):f)
return{hit:h,dmg:f,immune:m[cz],worth:g,downs:p}},Ge=(A[bW]||[])[ac](e=>{return!1!==e.usable&&aT===e[cc]&&(t=e[ab],!(A.forms_view||[])[aq](e=>b6!==e[bm]&&e[dj]&&l(e[ab])===l(t)))&&!F(A,e[ab])&&(!Se||(e[ag]||0)<=(A[ag]||0))
var t})
if(!Pe[aa]&&!Ge[aa])return Q?{berserk:{falls:le,risen:$}}:{}
const Ke=function(e,t){const n=e[aS],a=l(e.behavior),r=t[ac](e=>aB!==e[cc])
return r[aa]&&r.every(e=>e[am][a9])||/sniper|marksm|archer|gunner|rifle|keeps? (its|their|his|her) distance/[a7](a)?"sniper":aP===n||bT===n?bT:t[aq](e=>e.control)?bU:b_===n||/charge|rage|predator|ambush|rampage|berserk/[a7](a)?cQ:dk}(A,Ie[aa]?Ie:Pe),Qe=Q?{words:[a5],aggressive:!0}:function(e){const t=l([e.personality,e.behavior][ac](Boolean)[bJ](bI)),n=(e.effective_flaws||e.flaws||[]).map(e=>({slug:l(e.flaw&&(e.flaw.slug||e.flaw[ab])||e.slug||e[ab]||""),spec:l(e[c3]||"")})),a=e=>n[aw](t=>t.slug[ad](e))||null,r={aggressive:ce(t,/brutal|cruel|sadis|bloodthirst|vicious|ruthless|savage|violent|hot-?head|berserk|feral|bully/)||!!a("violent")||!!a(a5),cunning:ce(t,/cunning|calculat|strateg|tactic|patient|methodical|cautious|schem/),proud:ce(t,/arrogan|proud|vain|boast|flamboyant|showy|smug|egotis|tyran/)||!!a(bQ),protective:ce(t,/protect|loyal|honou?rable|devoted|selfless|principled/)||!!a(a0),coward:ce(t,/coward|craven|timid|self-preserv|spineless/),hotBlooded:!!a(cJ),recklessProtector:!!a(a0),greedy:!!a(c0)||ce(t,/greed|avarice/),hubris:!!a(bQ),honor:a(cR)}
return r.words=[r[au]&&au,r[bH]&&bH,r.proud&&"proud",r[aR]&&aR,r[bR]&&"cowardly"][ac](Boolean)[ak]([cJ,a0,c0,bQ,cR][ac](e=>a(e))),r}(A)
let Ze=d.Move?ee:0
const Xe=(((t[aO]||[])[aw](e=>e[ab]===s)||{fields:[]})[az][aw](e=>bD===e[a2])||{})[cN]||bY,[Ye,et]=String(Se&&!o[ai]&&bw===h(o)&&A.crew_order||"")[bo]("|"),tt=Ye===Xe?/^(attack|protect|hold)(?::(.*))?$/[cq](String(et||"")):null
let nt=tt?{kind:tt[1],on:tt[2]||""}:null
if(nt&&cB!==nt[bm]){const e=t[ap][aw](e=>f(e)&&l(e[ab])===l(nt.on)&&W(e))
e&&(aG===nt[bm]?z[ad](e):e===o||h(e)===h(o))||(nt=null)}nt&&cB===nt[bm]&&(Ze=0)
const at=Se||null==m(o)?ay==typeof A.hp?A.hp:null:m(o),rt=null!=at&&at<=(A[aj]||0),it=null!=at&&(A[aH]||0)>0&&at<=A[aH]/2,st=L&&!Q
let ot=A[cd]||0
const lt=[],ct=async(e,t,n,a)=>{ot-=t,await A[bK]({...n,valor:ot})
const r=e+(t>0?b9+t+dl:t<0?" (+"+-t+dl:"")+c6+a
return lt[bj](r),r}
if(st&&ot>=3){const e=null!=at&&at<=.1*(A[aH]||0),t=_e[bd]((e,t)=>Math.min(e,t[ag]||0),999),a=k(n(o[ab]))[aq](e=>cw===e.sign),r=A[cr]||{},i="ub:"+Xe,s=(r[bL]||[])[ac](e=>e===i)[aa]
if(rt&&s<(ne?2:1)&&!Qe[bR]&&(!Qe[bQ]||e)){const e=A[aE]||Math[al]((A[aH]||0)/5),t=Math.min(A[aH]||0,(A.hp||0)+e)
await ct("Unbreakable",3,{hp:t,scene_state:{...r,overdrives_used:(r[bL]||[])[ak]([i])}},"healed "+(t-(A.hp||0))+" Health")}else(A[ag]||0)<t&&(A[bM]||0)>(A[ag]||0)?(await ct("Exceed Limitations",3,{stamina:A[bM]},"Stamina back to "+A[bM]),Ie=Pe):a&&(Qe[au]||Qe.proud||ne)&&(await Me(R,{clear:o[ab]}),await ct("Indomitable",3,{},"its Weakens and conditions end until its next turn"))}const mt=e=>Ce[aq](t=>Ie[aq](n=>We(n,t,e))),ut=fe(A,bp),dt=ut[aq](e=>"free"===e.does),ht=P&&Ze?Math.min(we(ut,"swift"),Se&&!dt?(A[ag]||0)-_e[bd]((e,t)=>Math.min(e,t[ag]||0),99):99):0
let ft=0
ht>0&&!mt(Ze)&&mt(Ze+ht)&&(ft=ht,Ze+=ft)
let pt=null
ht>0&&!it&&!Qe[bR]&&ut[aq](e=>"swap"===e.does)&&(await He(D.map(e=>({p:e,name:e[ab]}))),pt=D.map(e=>{const t=$e.get(e[ab]),n=e[b5]?t&&t.hp:m(e)??(t&&t[aH])
return{x:e,f:Ce[aw](t=>g(e,t.p)),ok:t&&n>0&&n<=(t[aj]||0)}})[aw](e=>e.ok&&e.f&&!g(e.x,o)&&(p(e.x,o)??99)<=ht+.5))
const gt=()=>st&&ot>=3&&Ze&&!lt[aa],wt=Qe[au]||Qe[aR]||ne,yt=()=>ct("Burst of Speed",3,{},"extra Move")
let kt=null
wt&&gt()&&!mt(Ze)&&mt(Ze+ee)&&(P?kt=yt:await yt(),Ze+=ee)
const bt=Ce[aN]()[c4]((e,t)=>(null==e.d?99:e.d)-(null==t.d?99:t.d))[aN](0,3)
Date.now()-y<1e3&&await He(bt),Ve=new Map(Ce.map(e=>[e[ab],Ue(e)]))
const vt=e=>!!Qe.honor&&(!(!e.open[ad]("prone")&&!e.open[ad](cG))||/wom[ae]n|female|lad(y|ies)/[a7](Qe.honor.spec)&&Ve.get(e[ab]).female),_t=(e,t)=>((e.lims||[])[aw](e=>e.key===t)||{}).rank||0,Mt=(e,t)=>X(Z,t.s||r(t.p),e[am],_t(e,"landbound-limit")),xt=e=>Ie[ac](t=>We(t,e,Ze)&&((e,t)=>(!_t(e,bk)||We(e,t,0))&&Ze>=_t(e,ah)&&(!_t(e,"team-limit")||t.on[aq](e=>e!==o))&&!Mt(e,t)&&(!_t(e,bV)||d.Move&&d[bB]&&We(e,t,0)))(t,e)&&!(e=>e.cool>0&&ke[aq](t=>t[bp]===e[ab]&&b>t[al]&&b-t[al]<=e.cool))(t)&&!t[aZ]&&(!t[bb]||((e,t)=>{if(!e[bb]||(e=>ke[aq](t=>t[bp]===e[ab]&&a3!==t.at))(e)||!ae)return!1
if(Q)return!0
const n=Je(e,t)
return Qe[bR]?rt:Qe[bH]||Qe[bQ]?rt||n.downs&&n.hit>=.5:rt||n.downs&&n.hit>=.5||b>=2})(t,e))),St=e=>xt(e)[bd]((t,n)=>Math.max(t,Je(n,e)[bX]),0),qt=D[ac](e=>{const t=$e.get(e[ab]),n=m(e)
return null!=n&&t&&n<=(t[aj]||0)}),jt=new Set(ye[ac](e=>l(e.at)===l(o[ab])&&e[al]>=b-1).map(e=>l(e.by))),Pt=new Set(ye[ac](e=>D[aq](t=>l(t[ab])===l(e.at))&&e[al]>=b-1).map(e=>l(e.by))),Et=Math.max(0,...Ce.map(e=>Ve.get(e[ab]).level)),Ft=new Map,It=((/provoked: ([^|·]+)/[cq](l(n(o[ab])))||[])[1]||"").trim(),Ot=e=>{if(Q)return-(e.d??99)
if(vt(e))return Ft.set(e[ab],"Honor Code"),-100
if(It&&l(e[ab])===It)return Ft.set(e[ab],"Provoked"),99
const n=Ve.get(e[ab]),a=xt(e)[aa]>0,r=St(e),i=[]
let s=(a?3:0)+r/40
if(nt&&aG===nt[bm]&&l(e[ab])===l(nt.on)&&(s+=100,i[bj]("the captain's order")),nt&&"protect"===nt[bm]){const n=t[ap][aw](e=>f(e)&&l(e[ab])===l(nt.on))
n&&(g(n,e.p)||ye[aq](t=>l(t.by)===l(e[ab])&&l(t.at)===l(n[ab])&&t[al]>=b-1))&&(s+=6,i[bj]("protecting "+n[ab]+(g(n,e.p)?"":": they attacked "+n[ab])))}if(a&&0===r&&(s-=4,i[bj]("nothing it has hurts them")),xt(e)[aq](t=>Je(t,e).downs)&&(s+=3,i[bj]("it can drop them")),n.crit&&(s+=Qe[au]?2.5:1.5,i[bj]("they are at Critical Health")),jt.has(l(e[ab]))&&(s+=Qe.hotBlooded?3:1,i[bj]("they hit it")),Pt.has(l(e[ab]))||qt[aq](t=>g(t,e.p))){const e=Qe[bC]?3:Qe[aR]?1.5:0
e&&(s+=e,i[bj]("they threaten its allies"))}return Qe.proud&&e.p[ai]&&(s+=1.5,i[bj]("pride: the crew's leader")),Qe[bQ]&&n.level&&n.level===Et&&(s+=1.5,i[bj]("hubris: the strongest foe")),Qe[c0]&&n.wealth&&(s+=Math.min(1.5,n.wealth/5e4)),Qe[bR]&&null!=n.hp&&(s+=2*(1-n.hp/Math.max(1,n.maxHp))),s+=(null==e.d?0:.1*-e.d+(e.d<=1.5&&"sniper"!==Ke?1:0))+(bT===Ke||dk===Ke?.5*Math.min(2,e.on[aa]):0)+(e.p[ai]&&cQ===Ke?.5:0),Ft.set(e[ab],i[aN](0,2)[bJ](bf)),s}
let Tt=Ce.map(e=>({f:e,s:Ot(e)}))[c4]((e,t)=>t.s-e.s)[0].f
const Ct=xt(Tt),Rt=Ct[ac](e=>aB!==e[cc]),Bt=Ie[bd]((e,t)=>Math.min(e,t[ag]||0),999),Nt=nt&&aG===nt[bm],Wt=e=>{if(aK===e[aX][bm]){const t=(e=>{return t=e[aX][bs],n=e[am],t&&n&&n[a9]?Math.max(1.5,n[aA]+.5):1.5
var t,n})(e),n=n=>a=>(n?Te(a.p,n)??9:a.d??9)<=t&&!Mt(e,a),a=Ce[ac](n(null)),r=Ce[ac](e=>e===Tt||n(Tt.p)(e)),i=!a[ad](Tt)&&(Nt||r[aa]>a[aa]),s=i?r:a,o=e[aX].spare||e.smart
return{foes:s[ac](e=>!vt(e)),allies:o?[]:ze[ac](e=>e[bw]&&(i?n(Tt.p)(e):n(null)(e))).map(e=>({name:e[ab],ally:!0})),aim:s[ad](Tt)?Tt:s[0]}}const t=bx===e[aX][bm]||br===e[aX][bm],n=n=>!t||Qe[au]||!Ae(e,n)[aq](e=>e[bw]),a=t=>Ae(e,t)[bd]((t,n)=>{const a=Ce[aw](e=>e[ab]===n[ab])
return t+(n[bw]?-30:vt(a)?0:Je(e,a)[bX])},0),r=!t||Nt||Be&&n(Tt)?Tt:Ce[ac](t=>!vt(t)&&De(e,t,Be?0:Ze)&&n(t))[bd]((e,t)=>a(t)>a(e)?t:e,Tt),i=Ce[ac](t=>t!==r&&!vt(t)&&De(e,t,0)&&!Je(e,t)[cz]&&n(t))[c4]((t,n)=>Je(e,n)[bX]-Je(e,t)[bX]),s=(o=[r][ak](i)[aN](0,e[aX][cy])[cW](n=>t?Ae(e,n):[{name:n[ab],ally:!1}]))[ac]((e,t)=>o[c$](t=>t[ab]===e[ab])===t)
var o
return{foes:Ce[ac](e=>s[aq](t=>!t[bw]&&t[ab]===e[ab])),allies:s[ac](e=>e[bw]),aim:r}},zt=(e,t)=>[t[ab]][ak](e.foes.map(e=>e[ab])[ac](e=>e!==t[ab]),e[cj].map(e=>e[ab])),Dt=e=>e[cj][aa]?" Its own allies are caught too: "+e[cj].map(e=>e[ab])[bJ](bf)+bF:"",At=(e,t,n,a=zt(t,n))=>{return"It "+(aB===e[cc]?"weakens ":"attacks ")+(a[aa]>=2?a[bJ](bf)+b1+e[ab]+b9+(r=e[aX],i=e[am][aA],aK===r[bm]?(r[bs]>1?"hits everyone within "+r[bs]+" spaces of you":"hits everyone beside you")+(r.spare?", foes only":", allies too"):br===r[bm]?"a line of "+i+" spaces: hits everyone on it, allies too"+(r[cy]>1?cb+r[cy]+" lines":""):bx===r[bm]?"a blast: hits everyone within "+r[bs]+" space(s) of the centre, allies too"+(r[cy]>1?cb+r[cy]+" blasts":""):"multi"===r[bm]?"up to "+r[cy]+" targets":"one target")[aJ]("you","it")+")."+Dt(t):n[ab]+b1+e[ab]+(e[bb]?" (its Ultimate, once this fight)":"")+bF)
var r,i},Lt=(e,t)=>" Support: it weakens "+zt(t,t.aim)[bJ](bf)+b1+e[ab]+bF+Dt(t)
let $t=null
if(Rt[aa]){const e=e=>{if(Q)return(e[bb]?1e4:0)+(e[ag]||0)
let t=Je(e,Tt)[bX]
if(b$!==e[aX][bm]){const n=Wt(e)
if(n[cj][aa]&&!Qe[au])return-1e9
t=n.foes[bd]((t,n)=>t+(vt(n)?0:Je(e,n)[bX]),0)-30*n[cj][aa]}return aB!==e[cc]||bU!==Ke&&!Qe[bH]||Tt.s.weakened||Tt.open[aa]||(t=Math.max(t,.9*St(Tt)+10)),/^valor /i[a7](e[ab])||(t*=1.15),t*=.85**ke[ac](t=>t[bp]===e[ab])[aa],e[am][a9]&&!Ne[aa]&&Tt.d>1.5+Ze&&(t*=1.1),Se&&!e[bb]&&(A[ag]||0)-(e[ag]||0)<Bt&&(t*=.85),e.lims[aq](e=>"charge-time-limit"===e.key)&&(t*=dj===((e,t,n)=>{const a=(e||[])[ac](e=>l(e[bp])===l(t)&&bZ!==e.at).pop()
return a&&a3===a.at?a[al]<n?dj:"wait":a3})(ke,e[ab],b)?3:.5),t},t=Rt.map(t=>[t,e(t)])[bd]((e,t)=>t[1]>e[1]||t[1]===e[1]&&ve(t[0][ab])<ve(e[0][ab])?t:e)
t[1]>-1e9&&($t=t[0])}if(!$t&&Rt[aa]){const e=je(function(e){const t=e.attacks||{},n=(t[aM]||0)>=(t[ba]||0)?aM:ba
return{key:"basic-strike",name:cC,core:bG,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cI]||{})[ba===n?"dexterity":"muscle"]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}(A),{})
We(e,Tt,Ze)&&!Mt(e,Tt)&&($t=e)}const Ht=Qe[bR]&&rt&&!($t&&Je($t,Tt).downs)
$t&&(Tt=Wt($t).aim)
const Ut=Boolean($t&&_t($t,bV)),Vt=l(n(o[ab])),Jt=(A[ag]||0)-($t&&$t[ag]||0),Gt=(A[bW]||[])[ac](e=>!1!==e.usable&&(co===e[cc]||cp===e[cc])&&(!Se||(e[ag]||0)<=Jt))
let Kt=null,Qt=null
if(d[bB]&&!Ut&&Gt[aa]&&Date.now()-y<1200){let e=[]
try{e=await game.files("Technique").getMany(Gt.map(e=>e[ab]))}catch(t){e=[]}await He(D.map(e=>({p:e,name:e[ab]})))
const a=e=>{if(e===o)return null!=at&&A[aH]?at/A[aH]:1
const t=$e.get(e[ab]),n=e[b5]&&t?t.hp:m(e)
return ay==typeof n&&t&&t[aH]?n/t[aH]:1},r=[o][ak](D)[c4]((e,t)=>a(e)-a(t)),i=e=>(e[aW]||[])[aq](e=>"cleansing"===e.key),s=t=>e[aq](i)&&k(n(t[ab]))[aq](e=>cw===e.sign)
for(const c of[!0,!1])for(const m of r)if(!Kt){const r=ye[aq](e=>l(e.at)===l(m[ab])&&e[al]>=b-1)
if(c?a(m)>.4&&!s(m):m===o&&$t||k(n(m[ab]))[aq](e=>e.body[af](cp))||!(a(m)<=.5||r||Et>=(A.level||0)+3))continue
Gt[cs]((n,r)=>{const s=e[r]||{},l=e=>(s[bu]||[])[aq](t=>t.key===e),u=(A[bO]||[])[aw](e=>e.key===n.key)||{},d=c?Math.max(1.5,((_(u[am],"")||{spaces:1})[aA]||1)+.5):5.5
Kt||co===n[cc]!==c||c&&a(m)>.4&&!i(s)||I(s[bu],A)||(m===o?l(cS):l(cT)||(Te(o,m)??(Oe?1/0:0))>d)||!c&&bx===s.free_barrier_shape&&t[ap][aq](e=>e!==m&&f(e)&&g(e,m))||(Kt=n,Qt=m)})}}const Zt=!d[bB]||Ut||Kt||Ht||Tt.s.weakened||Tt.open[aa]||bU!==Ke&&!Qe[bH]&&$t&&!Tt.p[ai]?null:Ct[ac](e=>aB===e[cc]&&We(e,Tt,$t?0:Ze)&&(!Se||(e[ag]||0)<=Jt)&&(Qe[au]||!Wt(e)[cj][aa]))[bd]((e,t)=>!e||Je(t,Tt)[bX]>Je(e,Tt)[bX]?t:e,null),Xt=$t&&T[ad](l($t[c_]||aM)),Yt=e=>{const t=l(e.skill_text)
return[/defen|resist|evasi|movable|shake/[a7](t)&&(it||Ne[aa]||jt.size||$t&&!$t[am][a9]),/physical att/[a7](t)&&Xt,/energy att/[a7](t)&&$t&&!Xt,/swift|fly|sprint/[a7](t)&&(!$t||Tt.d>$t[am][aA])][ac](Boolean)[aa]}
let en=!d[bB]||Ut||Zt||Kt?null:Ge[aN](b%Ge[aa])[ak](Ge)[ac](e=>Yt(e)&&!Vt[ad](l(e[ab]))&&(!Se||(e[ag]||0)<=Jt-(it?0:2*Bt))&&(it||!Ge[aq](e=>Vt[ad](l(e[ab])))))[c4]((e,t)=>Yt(t)-Yt(e))[0]||null
if(en){const e=await game.files("Technique").get(en[ab]),t=e&&(e[bu]||[])[aq](e=>"grant-flaw-limit"===e.key)?JSON[cU](e.flaw_grants||[]):""
if((it&&/defender|evasion|vulnerab/[a7](t)||/"slow/[a7](t)&&(!$t||Tt.d>$t[am][aA]))&&(en=null),en&&Se&&aT!==(A[cD]||aT)){const t=(A[bO]||[])[aw](e=>e.key===en.key)?.[aX],a=t=>(e?.modifiers||[])[aw](e=>e.key===t)?.rank||0,r=t?.[bs]||a(a_),i=!r||t?.[br]||a(a4)||(e?.[bu]||[])[aq](e=>cT===e.key||cS===e.key)?[]:D[ac](e=>(p(o,e)??1/0)<=r+.5&&!l(n(e[ab]))[ad](l(en[ab])))
i[aa]&&await He(i.map(e=>({p:e,name:e[ab]}))),i[aq](e=>$e.has(e[ab])&&(!e[b5]||aT===($e.get(e[ab])[cD]||aT)))||(en=null)}}const tn=e=>(A[av]||[])[aw](t=>t&&t.key===e),nn=tn("conquerors-pressure"),an=null!=Tt.d&&Tt.d<=5.5,rn=e=>Qe[aR]||Qe[bC]||qt[ad](e),sn=tn("mobile-cover")&&D[aw](e=>!g(e,o)&&(p(e,o)??99)<=Ze+.5&&rn(e)),on=Qe[bR]||!D[aq](e=>g(e,o)&&rn(e))&&!sn?null:tn(aV),ln=!d[bB]||Ut||Zt||Kt||en||Ht?null:(nn&&ne&&ot>=3&&an&&!ke[aq](e=>e[bp]===nn[ab])?nn:tn(cK)&&$t&&$t[am][a9]&&Tt.d>=4.5?tn(cK):on||an&&(!Tt.s.has("shaken")&&tn("intimidate")||(Qe[aR]||Qe[bC])&&tn("provoke")))||null,cn=Zt&&Wt(Zt),mn=cn?zt(cn,cn.aim):[]
Ht&&gt()&&!kt&&(P?kt=yt:await yt(),Ze+=ee)
const un=[]
let dn,hn=[]
const fn={}
let pn
const gn=Qe[bR]||Qe[bH]
let wn=null
if(Ht)dn=Ze?"falls back its full Move ("+Ze+" spaces) away from "+(Ne[0]||Tt)[ab]+bF:"cannot get away this turn.",wn={aim:aV,alt:b8,o:(Ne[0]||Tt).p},pn=a1,fn[ck]=1
else if(Re&&null!=Tt.d)if($t){const e=Tt.d-$t[am][aA]
if(e<=.5){const e=$t[am][a9]&&Ne[0]
dn=_t($t,ah)?"runs up for "+Tt[ab]+bF:b3,!e||!Ze||b$!==$t[aX][bm]||_t($t,ah)||_t($t,bk)||Ut?gn&&it&&$t[am][a9]&&!_t($t,ah)&&!Ut&&!e&&(wn={aim:aV,o:Tt.p,keep:$t[am][aA]+.5}):wn={aim:b8,o:e.p,far:Math.min(Ze,2),optional:!0}}else dn="moves "+Math.max(Math.ceil(e),_t($t,ah))+" space(s) to "+($t[am][aA]<=1?"stand beside "+Tt[ab]:"within "+$t[am][aA]+" spaces of "+Tt[ab])+bF,_t($t,ah)||(wn={aim:bg,o:Tt.p,stop:$t[am][aA]<=1?1.5:$t[am][aA]+.5})
wn&&(wn[am]=$t[am][aA]<=1?1.5:$t[am][aA]+.5)
const t=Wt($t)
hn=zt(t,Tt),pn=At($t,t,Tt)
const n=Tt.on[ac](e=>e!==o)
n[aa]&&un[bj]("+"+Math.min(2,n[aa])+" flanked: "+n[aN](0,2).map(e=>e[ab])[bJ](" and ")+c7+Tt[ab])
for(const e of Tt.open)un[bj](Tt[ab]+" is "+e)
J(Tt[aV],$t.passes)&&un[bj](Tt[ab]+" is in cover (+2 to their Defense roll)"),Je($t,Tt)[cz]&&un[bj](Tt[ab]+" is immune to it: a hit does no damage")}else{const e=Tt.d-Math.max(1,...Ie.map(e=>e[am][aA])),t=Ze&&d.Attack&&e>Ze+.5?Math.min(Ze,Math.ceil(e-Ze)):0,n=Tt.d<=1.5
dn=n?"stays where it is, beside "+Tt[ab]+bF:Ze?"moves its full Move ("+Ze+" spaces) toward "+Tt[ab]+", who is "+Tt.d.toFixed(1)+" spaces away"+(t?", then "+t+" more with its Attack action.":bF):"cannot move this turn and has nobody in reach.",wn=n?null:{aim:gn&&!t?aV:bg,alt:bg,near:1,o:Tt.p,far:Ze+t,stop:1.5},pn=t?"It does not attack this turn.":a1,t||(fn[ck]=1)
const a=!t&&d.Attack&&tn("counterattack")&&!Qe[bR]&&!Vt[ad]("counter:")&&Ie[aw](e=>!e[bb]&&aB!==e[cc]&&!e[aZ])
if(a&&(pn="It readies "+a[ab]+" as a Counter with its Attack action.",fn[bP]=a[ab],fn[ck]=0),(!Ze||Ne[aa])&&!Zt&&!en&&!Kt&&st&&!lt[aa]&&(Qe[bH]||Qe[aR])&&!Qe[au]&&ot<(A[ci]||10)){const e=Math.min(2,(A[ci]||10)-ot)
await ct("Charging",-e,{},"a Slow action: no attack or move this turn"),dn="stays where it is.",wn=null,pn="It Charges, gathering itself.",fn[a3]=1,fn[ck]=0,fn[bP]=0}}else dn=nt&&cB===nt[bm]?b3:"closes with "+Tt[ab]+bF,pn=$t?"It attacks with "+$t[ab]+bF:"It attacks."
if(sn&&ln===on&&Ze&&(wn={aim:bg,o:sn,stop:1.5,reach:wn&&wn[am]},dn="dashes beside "+sn[ab]+" (Mobile Cover)."),wn){P&&$t&&bg===wn.aim&&wn.o===Tt.p&&wt&&!kt&&gt()&&(kt=yt,Ze+=ee)
const e=ft&&Se&&!dt?Math.max(0,Math.min(ft,Jt-((Kt||en||Zt)&&(Kt||en||Zt)[ag]||0))):ft
wn={far:Ze-ft+e,...wn,mv:ee,sw:e,swf:Se&&!dt?A:null,sp:$t&&!Ht&&(gn||it||$t[am][a9])&&ut[aq](e=>bo===e.does),said:dn,burst:kt,fleeing:Ht}}const yn=Ee?bh+Ee:ln?bh+ln[ab]+(ln===nn||ln===on?"":c8+Tt[ab])+bF:Kt?bh+Kt[ab]+c8+(Qt===o?"itself":Qt[ab])+bF:en?bh+en[ab]+" on itself.":Zt?Lt(Zt,cn):""
let kn=null
if((d.Attack||0)>1&&$t&&!Ht&&!Ut){const e=Jt-((Kt||en||Zt)&&(Kt||en||Zt)[ag]||0),t=t=>!Se||(t[ag]||0)<=e
kn=!$t[bb]&&t($t)?$t:Rt[ac](e=>!e[bb]&&!_t(e,bV)&&t(e))[bd]((e,t)=>!e||Je(t,Tt)[bX]>Je(e,Tt)[bX]?t:e,null)}const bn=kn?[1,2].map(e=>Xe+":R"+b+cV+o[ab]+(Q?":wild":"")+":attack-"+e):null,vn=kn?" Master: a second Attack action this turn, "+kn[ab]+c8+Tt[ab]+bF:""
let _n="",Mn=null,xn=0
const Sn=(x||[]).map(e=>l(e[ab]||"")),qn=e=>[l(e[ab]),ue(e)][aw](e=>Sn[ad](e))||Sn[aw](n=>t[ap][aq](t=>l(t[ab])===n&&de(t,e))),jn=o.of&&aP===A[aS]?t[ap][ac](e=>f(e)&&de(e,o)&&qn(e)===qn(o)):[]
if(!Ht&&jn[aa]>1&&($t||P)){const n=P?Ze:Math.max(0,A[bp]||0),a=(e,t)=>Te(e,t.p)??(Oe?1/0:0),r=new Map
let i=0
const s=[Tt][ak](Ce[ac](e=>e!==Tt&&!vt(e))[c4]((e,t)=>(e.d??99)-(t.d??99)))[ac](e=>!$t||!Je($t,e)[cz]),o=$t?$t[am][aA]+.5:0,l=s[ac](e=>jn[aq](t=>a(t,e)-n<=o))[aN](0,3)[aa]||1,c=Math.max(2,Math.ceil(jn[aa]/l)),m=e=>{const t=r.get(e[ab])
return t?t.now[aa]+t[bp][aa]>=Math.min(8,c):r.size>=3},u=(e,t)=>{for(const l of s){if(!$t||a(e,l)-(t?n:0)>o||m(l))continue
const s=r.get(l[ab])||{now:[],move:[]}
return(t?s[bp]:s.now)[bj](e[ab]),r.set(l[ab],s),i++,!0}return!1},d=jn[ac](e=>!u(e,!1)),h={...t,people:t[ap][aN]()},f={}
for(const t of d){if(!P||!n||E){u(t,!0)
continue}if(Date.now()-y>1300)break
const r=e=>a(t,e)-n>o||m(e)
for(const i of s[aN]()[c4]((e,n)=>r(e)-r(n)||r(e)&&a(t,e)-a(t,n))){const a=await re(P,h,t,bg,i.p,n,o||1.5)
if(!a&&e(i.p))break
if(!a?.to)continue
const r=Y(a.to)
f[t[ab]]={to:r},h[ap][h[ap].indexOf(t)]={...t,square:r},u({...t,square:r,distances:{}},!1),xn++
break}}if(xn)try{await game.currentState.update({people:f})}catch(e){if(cE!==e.code)throw e
xn=0}const p=jn[aa]-i
Mn=[...r[a$]()].map(([e,t])=>({target:e,attackers:t.now[ak](t[bp]),move_first:t[bp]})),_n=Mn[aa]?bI+$t[ab]+c6+Mn.map(e=>e[aU]+" ← "+e[c1][bJ](bf))[bJ](cb)+bF+(p?bI+p+" out of reach.":""):" The group is out of reach."}const Pn=xn&&!Mn[aa],En=xn?xn+" move closer":"",Fn=Mn&&Mn[aa]&&!Mn[aq](e=>e[aU]===Tt[ab])?Mn[0][aU]:Tt[ab]
Fn!==Tt[ab]&&(un[aa]=0)
const In=Ht?"at Critical Health and afraid":$t&&Ft.get(Fn)||"",On=[Ke][ak](Qe.words)[bJ](bf),Tn=e=>e&&b$!==e[aX][bm],Cn=wn&&(Tn($t)||Tn(Zt))&&((e,t)=>{Be=e
for(const t of Ce[ak](ze))t.d=Te(e,t.p)
Ne=Ce[ac](e=>null!=e.d&&e.d<=1.5)
const n=e=>e[cj][aa]&&!Qe[au],a={line:e=>e}
if(Tn(Zt)){const e=Wt(Zt),t=Lt(Zt,cn),r=n(e)
a.weak=r?null:{t:Zt[ab],h:zt(e,e.aim)},a[br]=n=>n[aJ](t,()=>r?"":Lt(Zt,e))}if(Tn($t)&&!Ht){let e=$t,r=Wt(e),i=r.aim
if(n(r)){const n=e=>!Se||(e[ag]||0)<=Jt+($t[ag]||0)-t-((Kt||en||Zt)&&(Kt||en||Zt)[ag]||0)
i=Tt,e=Rt[ac](e=>!Tn(e)&&We(e,i,0)&&n(e))[c4]((e,t)=>Je(t,i)[bX]-Je(e,i)[bX])[0],r={foes:[i],allies:[]}}const s=a[br],o=zt(r,i),l=e?At(e,r,i):"It Defends: its own side stands in the way."
Object.assign(a,{set:{target:i[ab],technique:e?e[ab]:null,hits:e&&o[aa]>=2?o:null,...e===$t?{}:{second_attack:null}},line:e=>s(e)[aJ](pn,()=>l)})}return a})
return{look:Cn,...xn&&{beat:{group:o[ab],moved_closer:xn}},intent:{role:Ke,temperament:Qe.words,target:Fn,hits:Fn===Tt[ab]&&hn[aa]>=2?hn:null,move:En||(Mn?.[aa]?null:dn[aJ](/\.$/,"")),technique:Ht||!$t||Pn?null:$t[ab],support:Kt?Kt[ab]:en?en[ab]:Zt?Zt[ab]:null,...Kt&&Qt!==o?{support_on:Qt[ab]}:{},second_attack:kn?kn[ab]:null,action_ids:bn,valor:lt[aa]?lt:null,group_attacks:Mn,because:In||null,order:nt?cB===nt[bm]?"Hold: stays where it is":(aG===nt[bm]?"Attack ":"Protect ")+nt.on:null,line:(lt[aa]?"Valor, already paid and written: "+lt[bJ](cb)+". ":"")+o[ab]+b9+On+") "+(En?En+bF:Mn?.[aa]?"":dn+bI+pn+vn)+yn+_n+(In?" Why: "+In+bF:"")+(un[aa]?" Attack will add: "+un[bJ](cb)+bF:"")},...Q?{berserk:{falls:le,risen:$}}:{},low:[Fn][ak](hn).every(e=>{const t=Ce[aw](t=>t[ab]===e),n=$e.get(e)
return!t||!t.p[ai]||n&&(n[cd]||0)<3}),go:Mn?.[aa]||xn?null:wn,swap:pt?{o:pt.x[ab],foe:pt.f[ab]}:null,edge:{rk:cQ===Ke||Q||rt?we(fe(A,aG),"reckless"):0,em:$t&&bG===$t[cc]?we(fe(A,aG),"empower"):0},acts:{...fn,sup:Ee?null:ln?{skill:ln[ab],...ln===nn||ln===on?{}:{target:Tt[ab]}}:Kt?{technique:Kt[ab],...Qt===o?{}:{target:Qt[ab]}}:en?{technique:en[ab]}:null,weak:Zt?{t:Zt[ab],h:mn}:null,sup2:(d[bB]||0)>1&&!Ee&&ln&&(Kt||en)?Kt?{technique:Kt[ab],...Qt===o?{}:{target:Qt[ab]}}:{technique:en[ab]}:(d[bB]||0)>1&&!Ee&&!ln&&Kt&&en?{technique:en[ab]}:null}}}(game,le,wt,yt,nt,ut,D,ft[al],bt,(ht[aw](e=>"order"===e[bm])||{})[a$],ye,E,z)}catch(e){if(e?.code)throw e
kt={}}if(nt&&!nt[ai]&&!nt.out&&aQ!==h(nt)&&!kt[a6]&&!kt.player_turn&&!kt.bystander){if(!nt[b5]&&!nt.of)throw new Error(ar+nt[ab]+" stands in the scene with no sheet, so their turn can't be planned. Run update() with leave: [\""+nt[ab]+'"], then update() with arrive: [{name: "'+nt[ab]+'", of: <their Monster or Character file>, side: "'+h(nt)+'"}], place their token, then run Fight again.')
const e=await me(game,w(le,nt)),t=w(le,nt)[ac](t=>!e[ad](t))
!e[aa]&&t[aa]&&(kt={...kt,intent:{target:null,move:bc,technique:null,line:nt[ab]+" has no foe standing: "+t.map(e=>e[ab])[bJ](bf)+" is down at 0 Health or less. Narrate one line."}})
const n=yt(nt),a=e[ac](e=>!X(n,yt(e))).map(e=>({name:e[ab],d:p(nt,e)??99}))[c4]((e,t)=>e.d-t.d)[0]
if(a){const{name:e,d:t}=a,n=t<=1.5
kt[a6]={target:e,move:n?bc:"moves beside "+e,technique:cC,line:(n?"R":"Move "+nt[ab]+c7+e+", then r")+"un Attack: Basic Strike on "+e+bF}}else e[aa]&&(kt={acts:{defend:!0},intent:{move:bc,line:nt[ab]+" Defends."}})}const vt=!E&&ye&&kt[a6]&&e(nt)&&kt.swap,_t=vt?null:kt.go
vt&&(kt[a6]={...kt[a6],target:vt.foe,hits:null,move:"trades places with "+vt.o,line:nt[ab]+" trades places with "+vt.o+" (Transposition)"+(kt[a6][aD]?" and attacks "+vt.foe+b1+kt[a6][aD]:"")+bF})
let Mt=null,xt=!1,St=0
if(_t&&ye&&!E&&kt[a6]&&e(nt)){const t=_t.near&&e(_t.o)
let n=aV===_t.aim?await async function(t,n,a,r,i,s,o){const l=e(a),c=e(r),m=G(n),u=Math[cZ](i/m),d=e(s)||l,h=[]
if(!(t&&l&&c&&m))return null
if($(t,l,c))return{stay:$(t,l,c)}
for(let e=-u;e<=u;e++)for(let n=-u;n<=u;n++){const a=[l[0]+e,l[1]+n]
Math[cF](e,n)<=u&&(!o||te(a,c)*m<=o)&&$(t,a,c)&&h[bj](a)}const f=await ae(t,n,a,h[c4]((e,t)=>te(e,d)-te(t,d)),i)
return f&&!f.short&&f.to?{...f,behind:$(t,f.to,c)}:{why:"no square in reach has cover from "+r[ab]}}(ye,le,nt,_t.o,_t.far,_t.near&&_t.o,_t.keep):null
n&&(n.stay||n.why||t&&te(n.to,t)>=te(e(nt),t))&&(n=null)
const r=e=>re(ye,le,nt,_t.alt||_t.aim,_t.o,e,_t.stop)
n||aV===(_t.alt||_t.aim)||(n=await r(_t.far))
const i=kt[a6],o=e(le[ap][aw](e=>e[ab]===i[aU])),m=e=>!i[aD]||o&&_t[am]&&he(ye,e,o)*pt<=_t[am]
!_t.optional||n?.to&&m(n.to)||(n=null)
const u=_t.mv+(_t.sw||0)
!(_t.burst&&!_t.fleeing&&n?.to&&n.n>u)||i[aD]&&m(n.to)||(n=await r(u))
const d=n&&(n.to?await async function(game,e,t){const n={},r=n[aO]&&n[aO][s]||c(await a(game)),i=r&&r[az][aw](e=>ca===e[a2]),o=i&&i[a$][aw](t=>t.ref&&l(t.ref[ab])===l(e)),m=o&&o[az][aw](e=>db===e[a2])
if(m&&/▲ ?cover/i[a7](m[cN]||"")){const{name:e,...t}=r
n[aO]={...n[aO],[s]:{...t,fields:r[az].map(e=>e!==i?e:{...e,entries:e[a$].map(e=>e!==o?e:{...e,fields:e[az].map(e=>e!==m?e:{...e,text:k(e[cN])[ac](e=>!/^▲ ?cover/i[a7](e.raw)).map(e=>e.raw)[bJ](" | ")||"—"})})})}}}try{return await game.currentState.update({...n,people:{[e]:{to:ee(t)}}}),null}catch(e){if(e&&cE===e.code)return String(e.message||aZ)
throw e}}(game,nt[ab],n.to):n.why)
if(d&&!_t.optional)kt[a6]={...i,technique:null,hits:null,move:aZ,line:nt[ab]+" is blocked: "+d+". It Defends."}
else if(!d&&n?.to){xt=n.n>u+.5
const e=xt&&_t.burst?[await _t.burst()]:i[cd],t=_t.sw?Math.min(_t.sw,Math.max(0,n.n-_t.mv)):0
t&&_t.swf&&await _t.swf[bK]({stamina:Math.max(0,(_t.swf[ag]||0)-t)}),St=n.n,Mt="moves to "+Y(n.to)+bf+n.n+dd+(n.behind?", behind "+n.behind:"")+(t?bf+t+" of them by Swift Step"+(_t.swf?b9+t+" Stamina paid, already written)":""):"")+bF
const r=m(n.to),s=kt.look&&kt.look((await a(game))[ap][aw](e=>e[ab]===nt[ab]),_t.swf?t:0)
s&&(Object.assign(i,r?s.set:{},{line:s[br](i[br])}),void 0!==s.weak&&(kt.acts={...kt.acts,weak:s.weak})),kt[a6]={...i,valor:e,move:"moved to "+Y(n.to),...r?{}:{technique:null,hits:null},line:(e!==i[cd]?e[0]+". ":"")+(r?i[br][aJ](_t.said,Mt):nt[ab]+bI+Mt+(xt?" Its Attack action went into the move.":" It Defends."))}}}const qt=kt[a6],jt=kt.acts||{},Pt=[]
if(qt&&!E){const e=ct+":R"+ft[al]+cV+nt[ab]+(kt[a5]?":wild":""),t=e=>Pt[bj]({k:aG,technique:qt[aD],...e})
vt&&Pt[bj]({k:"swap",who:nt[ab],o:vt.o}),jt.sup&&Pt[bj]({k:aT,user:nt[ab],...jt.sup}),jt.sup2&&Pt[bj]({k:aT,user:nt[ab],...jt.sup2})
const n=kt.edge||{},a=!n.em||Mt||jt.sup||jt.weak||jt[bP]||jt[a3]||qt[b4]||xt?0:n.em
if(jt.weak&&Pt[bj]({k:aG,attacker:nt[ab],technique:jt.weak.t,defender:jt.weak.h[0],targets:jt.weak.h[aN](1,6),action_id:e+":weaken"}),qt[aD]&&(qt[dm]||[])[aa])qt[dm][cs]((n,a)=>t({attacker:n[c1][0],with:n[c1][aN](1,8),defender:n[aU],action_id:e+":g"+a}))
else if(qt[aD]){t({attacker:nt[ab],defender:qt[aU],...qt.hits&&qt.hits[aa]>1?{targets:qt.hits[aN](1,6)}:{},...xt?{extra_move:!0}:{},...n.rk?{attack_mod:n.rk,rk:n.rk}:{},...a?{extra_damage:a,em:a}:{},action_id:qt[cL]?qt[cL][0]:e+":auto"}),qt[b4]&&t({attacker:nt[ab],technique:qt[b4],defender:qt[aU],action_id:qt[cL][1]})
const r=_t&&_t.sp&&St&&!xt&&!a?_t.mv-St-(_t[am]>1.5?0:1):0
r>=1&&Pt[bj]({k:"walk",who:nt[ab],from:qt[aU],far:r})}for(const e of Pt)if(aG===e.k){const t=await _e(game,le,nt,[e.defender,...e.targets||[]])
t&&(e.sb=t)}jt[bP]&&Pt[bj]({k:aT,user:nt[ab],skill:"Counterattack",technique:jt[bP]}),jt[a3]?Pt[bj]({k:"pips",who:nt[ab]}):a||!jt[ck]&&aZ!==qt[bp]&&(!Mt&&!vt||qt[aD]||xt||jt[bP])||Pt[bj]({k:ck,who:nt[ab]})}kt[a5]&&kt[a5][df]&&Pt[bj]({k:"fall",who:nt[ab]})
const Et=e=>pt&&e?String(e)[aJ](/(?<![\d.])(\d+) space(\(s\)|s)?(?! \()/g,(e,t)=>e+b9+Math[cZ](t/pt)+" squares)"):e
qt&&(kt={...kt,intent:{...qt,move:Et(qt[bp]),line:Et(qt[br])}})
const{low:Ft,bystander:It,go:Ot,look:Tt,acts:Ct,...Rt}=kt,Bt=kt[a6]
return{...Bt&&{preview:{plan:[Bt[bp],Bt[aD]&&Bt[aD]+bz+(Bt.hits||[Bt[aU]])[bJ](bf),Bt.support&&"Support: "+Bt.support][ac](Boolean)[bJ](cb),why:Bt.because}},...Mt&&{beat:nt[ab]+bI+Mt[bo](",")[0]},...xe[aa]?{shoved:xe}:{},turn:ft[ax],round:ft[al],end_turn_id:nt&&nt[ai]?ct+cV+ft[al]+cV+ft[ax]:null,turn_start:mt[aa]?mt:null,...Rt,todo:Pt,extra_move:xt||null,missing:Qe[aa]?Qe:null,round_end:lt?{round_ended:A[al],effects_ended:dt}:null,valor_gained:bt[aC]||null,revert:bt.revert||null,...bt.fired?{fired:bt.fired}:{},...bt[bu]||tt[aa]?{limits:[bt[bu]][ak](tt.map(e=>"Off Balance: "+e.n+" now acts after "+e.to+bF))[ac](Boolean)[bJ](bI)}:{},skipped:Be[aa]?Be:null,tell_them:(It?It+bI:"")+(Be[aa]?Be[bJ](bf)+(Be[aa]>1?" are":" is")+" down: turn skipped. ":"")+"**"+ft[ax]+"'s turn.**"+(bt[aC]?b9+bt[aC]+", already written.)":"")+(et?" (Round "+ft[al]+" begins."+(dt[aa]?" Ended: "+dt[bJ](cb)+bF:"")+")":"")+(mt[aa]?bI+We+c6+mt[bJ](cb)+bF:"")}})(t,{...n,game,spent:d})
return!R||"object"!=typeof R||Array.isArray(R)?R:{...R,spent:d}}(t,n)})

