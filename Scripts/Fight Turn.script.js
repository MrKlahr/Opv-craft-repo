// $craft {"referenceId":"01a24267-e7b4-77d2-a2e2-75f23158cff6","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="length",ab="name",ac="filter",ad="includes",af="startsWith",ag="stamina",ah="movement-limit",ai="isPlayer",aj="critical_health_threshold",ak="fileTypeSlug",al="round",am="concat",ao="some",ap="people",aq="reach",ar="Nothing was changed. ",au="aggressive",av="skill_files",aw="valor_gained",ax="find",ay="current",az="number",aA="fields",aB="spaces",aC="weaken",aD="technique",aE="replace",aF="health_increment",aG="whirlwind-attack",aH="attack",aI="max_hp",aJ="toLowerCase",aK="slice",aL="whirlwind",aM="ultimate-damage",aN="strength",aO=" (Honor Code: 1 lost for not striking back)",aP="trackers",aQ="flunky",aR="neutral",aS="protective",aT="npc_type",aU="shape",aV="boost",aW="target",aX="cover",aY="variant_modifiers",aZ="damage_type",a$="blocked",a_="entries",a0="referenceId",a1="blast-radius",a2="reckless-protector",a3="It Defends with its Attack action.",a4="holds its ground.",a5="label",a6="charge",a7="line-attack",a8="berserk",a9="intent",ba="test",bb="ammunition-limit",bc="ranged",bd="agility",bf="ultimate",bg="holds its ground",bh="reduce",bi=", ",bj="toward",bk=" Support: ",bl="push",bm="kind",bo="immobile-limit",bp="distances",bq="split",br="move",bs="defense_roll_bonus",bu="line",bv="radius",bw="limits",bx="flaw_files",bz="ally",bA="blast",bB=" → ",bC="at_zero",bD="Support",bE="recklessProtector",bF="Fight ID",bG="set-up-limit",bH=".",bI="single",bJ="damage",bK="cunning",bL=" ",bM="join",bN="update",bO="overdrives_used",bP="max_stamina",bQ="Falls after this turn",bR="technique_reach",bS="counter",bT="hubris",bU="coward",bV="details",bW="swarm",bX="controller",bY="slow-limit",bZ="specialization",b$="technique_view",b_="worth",b0="file",b1="legacy",b2="reload",b3="Character",b4="master",b5="conditions",b6=" with ",b7="defend",b8="monster",b9="second_attack",ca="base",cb="multiple-targets",cc="away",cd=" (",cf="Fighters",cg="; ",ch="core",ci="valor",cj="flying",ck="findIndex",cl="Last player end",cm="health",co="max_valor",cp="allies",cq="Ultimates used",cr="Monster",cs="person",cu="healing",cv="barrier",cw="exec",cx="scene_state",cy="forEach",cz="Valor holders",cA="square",cB="▼",cC="It is still ",cD="count",cE="immune",cF="rangedReduction",cG="hold",cH="Basic Strike",cI="enhancement_source",cJ="MOVE_BLOCKED",cK="hypot",cL="immobilized",cM="penalty",cN="active_attributes",cO="hot-blooded",cP="called-shot",cQ="action_ids",cR="resistance",cS="text",cT="temporary_effects",cU="underwater",cV="brute",cW="honor-code",cX="Honor Code",cY="ally-limit",cZ="self-limit",c$="stringify",c_=":",c0="flatMap",c1="character",c2="floor",c3="effective_flaws",c4="attribute",c5="greedy",c6="attackers",c7="attack_profile",c8="sort",c9="list",da=": ",db=" beside ",dc=" on ",dd="soldier",df="side",dg="Effects",dh="fight",di=" spaces",dj="falls",dk="final",dl="$name",dm="bonus",dp="ready",dq="brawler",dr=" Valor)",ds="group_attacks"
const e=e=>{const t=/^([A-Z]+)(\d+)/[cw](e&&e[cA]||"")
return t?[t[1][bq]("")[bh]((e,t)=>26*e+t.charCodeAt(0)-64,0),Number(t[2])]:null}
let t=0
const n=e=>/^f/i[ba](e)?6.56:/^km/i[ba](e)?.002:2
async function a(game){const e=JSON.parse(JSON[c$](await game.currentState.get())),a=e.map&&e.map.grid&&e.map.grid[cA]
return t=a&&a.value?n(a.unit):0,e}function r(n,a,r){if(t)return n/t
const i=e(a),s=e(r),o=i&&s?Math[cK](i[0]-s[0],i[1]-s[1]):0,l=o>=2?n/o:1.5
return l>=3.3?n/6.56:l<.2?500*n:n/2}const i={character:"Character",monster:"Monster"},s="Valor combat",o={"weak physical attacker":["physical",-6,-3],"weak energy attacker":["energy",-6,-3],"energy vulnerability":["resistance",-4,-2],"physical attacker":["physical",6,3],"energy attacker":["energy",6,3],"impaired accuracy":["attack_roll",-1,0],"impaired evasion":["defense_roll",-1,0],"great evasion":["defense_roll",1,0],"reckless attack":["defense_roll",-1,-1],"iron defense":["defense",4,2],"weak defender":["defense",-4,-2],resistant:["resistance",4,2],sprinter:["move",1,1],slow:["move",-1,-1]},l=e=>String(e??"")[aJ](),c=e=>(e&&e[aP]||[])[ax](e=>e[ab]===s),m=e=>{const t=e&&e[bV]||{},n=t.hp??t.HP,a=/^\s*(-?\d+)/[cw](n??"")
return az==typeof n?n:a?+a[1]:null}
function u(e,t){const n=t?.[bV],a=n?.leader,r={}
if(a>0&&aQ===e?.[aT]){const e=Math.ceil(a/5)
Object.assign(r,{npc_type:dd,max_hp:a,health_increment:e,critical_health_threshold:2*e})}if(!t?.[b0]&&e&&(n?.["Fight Boost"]||n?.["Fight Weaken"])){r.timed=n
const t=(e,t)=>{const a=new Map((t||[]).map(e=>[e.key,e]))
for(const t of(n[e]||"")[bq](bi))if(t){const[e,n]=t[bq](bL)
a.set(e,{...a.get(e),key:e,rank:+n})}return[...a.values()]}
r[av]=t("Fight skills",e[av]),r[bx]=t("Fight flaws",e[bx]),r.defense=n["Fight Defense"]??e.defense,r[cR]=n["Fight Resistance"]??e[cR],r[br]=n["Fight Move"]??e[br],r[bs]=(e[bs]||0)+(n["Fight Defense rolls"]||0)}return Object.keys(r)[aa]?Object.create(e,Object.fromEntries(Object[a_](r).map(([e,t])=>[e,{value:t}]))):e}const d=e=>String(e||"")[bq]("-").map(e=>e[aK](0,1).toUpperCase()+e[aK](1))[bM](bL),h=e=>e?e[ai]?bz:e[df]||aR:aR,f=e=>Boolean(e)&&!e.out
function p(e,t){if(!e||!t||e===t||!e[bp])return null
let n=e[bp][t[ab]]
if(az!=typeof n){const a=Object.keys(e[bp])[ax](e=>l(e)===l(t[ab]))
n=a?e[bp][a]:null}return az==typeof n?r(n,e,t):null}const g=(e,t)=>{const n=p(e,t)
return null!=n&&n<=1.5},w=(e,t)=>aR===h(t)?[]:e[ap][ac](e=>e!==t&&f(e)&&aR!==h(e)&&h(e)!==h(t)),y=e=>e[ao](e=>cB===e.sign&&"solid"===e.body)
function k(e){return e&&"—"!==String(e).trim()?String(e)[bq](" | ").map(e=>e.trim())[ac](Boolean).map(e=>{const t="▲"===e[0]||cB===e[0]?e[0]:"",n=(t?e[aK](1):e).trim()
return{raw:e,sign:t,timed:/·\s*\d+\s*rds?\s*$/[ba](n),body:l(n[aE](/\s*·\s*\d+\s*rds?\s*$/,""))}}):[]}function b(e,t){const n={defense:0,resistance:0,physical:0,energy:0,defense_roll:0,attack_roll:0,move:0},a=[]
for(const r of e){if(!r.sign||!r.body[ad](c_))continue
if((t||[])[ao](e=>e&&r.body[ad](e)))continue
let e=r.body[aE](/slow to act/g,bL)[aE](/\(slow\)/g,bL)
for(const t of Object.keys(o)){const r=e.indexOf(t)
if(r<0)continue
const i=/^\s*(?:rank\s*)?(\d+)/[cw](e[aK](r+t[aa])),s=i?Math.max(1,Number(i[1])):1,[l,c,m]=o[t]
n[l]+=c+m*(s-1),a[bl](d(t[aE](/ /g,"-"))+bL+s),e=e[aK](0,r)+bL+e[aK](r+t[aa])}}return{sum:n,named:a}}const v=e=>{const t=e&&e[aA][ax](e=>cS===e[bm]&&dg===e[a5])
return t?t[cS]:""}
function _(e,t){const n=l(e)
if(!n||"self"===n)return null
const a=e=>{const t=e[cw](n)
return t?Number(t[1]):0},r=Number((/(\d+)/[cw](l(t))||[0,0])[1])
if(n[af](bu)){const e=a(/up to (\d+)/)
return{spaces:a(/line (\d+)/)+e,ranged:e>0,area:!0}}if(n[af]("centred"))return{spaces:a(/up to (\d+)/)+r,ranged:!0,area:!0}
if(n[af]("adjacent"))return{spaces:1+r,ranged:!1,area:r>0||n[ad]("area")}
if(n[af]("within")){const e=a(/within (\d+)/)
return{spaces:e||1,ranged:e>1,area:!0}}const i=a(/^(\d+)\s*spaces?/)
return i?{spaces:i,ranged:i>1,area:!1}:{spaces:1,ranged:!1,area:!1}}function M(e,t){const n=e=>t[ao](t=>l(e[ab])===l(t[ab])||l(e[ab])[af](l(t[ab])+bL)),a=e=>!e[b0]&&e.of&&(e.of[a0]||e.of[ab]),r=e[ap][ac](n).map(a)[ac](Boolean)
return e=>n(e)||r[ad](a(e))}function x(t){for(const n of t[ap])for(const a of t[ap]){const t=n!==a&&n[bp]?n[bp][a[ab]]:null,i=e(n),s=e(a),o=i&&s?Math[cK](i[0]-s[0],i[1]-s[1]):0
if(az==typeof t&&o>=2)return r(t,n,a)/o}return null}const S="Moves used"
async function q(game,e){const t=(e=>e?.[ax](e=>bF===e[a5])?.[cS]||b1)(e),n=(await ve(game))?.[dh]?.moves
return{id:t,rows:n?.id===t?n.rows:[]}}async function j(game,e){const t=c(e)?.[aA]||[],n=e=>t[ax](t=>t[a5]===e)?.items||[],a=n(S)
return n(cq)[am](a[aa]>=16?(await q(game,t)).rows:[],a)[c0](({text:e,note:t})=>{const n=/^R(\d+) (.+?) → (.+?): (.+)$/[cw](e)
return n?[{round:+n[1],by:n[2],at:n[3],move:n[4],note:t}]:[]})}const P=e=>!/ moved/[ba](e.note)&&/(?:^| )(rp|ram|rush)(\d+)(<?)(?= |>|$)/[cw](e.note),C=(e,t)=>{const n=t=>((e||[])[ax](e=>e.key===t)||{}).rank||0,a=n("health-limit")
return(a?Math.max(1,Math.ceil((t&&t[aI]||0)*a/10)):0)+(n("ultimate-health-limit")&&t&&t[aF]||0)},I=(e,t)=>{const n=e.forms?.[ax](e=>e?.key&&ca!==e.key&&e[ab]&&l(t)[ad](l(e[ab])))
return n&&n.key!==(e.active_form||ca)&&n[ab]}
function O(e,t,n){const a=t=>(e||[])[ax](e=>e.key===t),r=e=>(a(e)||{}).rank||0,i=t.hp||0,s=t[aI]||0,o=r("valor-limit")||r("ultimate-valor-limit")
if(o&&o>(t[ci]||0))return"Needs Valor "+o+" (has "+(t[ci]||0)+")."
if(r("vitality-limit")&&i<=(t[aj]??Math[al](.4*s)))return"Cannot be used at Critical Health."
if(r("injury-limit")&&i>s-(t[aF]||Math[al](s/5)))return"Only after losing a fifth of their Health."
if(C(e,t)&&i<=C(e,t))return"Costs "+C(e,t)+" Health (has "+i+")."
const c=a("form-limit"),m=l(t.active_form||ca)
if(c&&(c[aW]?l(c[aW])!==m:ca===m))return"Only in "+(c[aW]||"a transformed")+" form."
if(!n)return null
const u=(n.mine||[])[ac](e=>l(e[br])===l(n[ab])&&a6!==e.at),d=new Set(u[ac](e=>b2!==e.at).map(e=>e[al])).size,h=u[ac](e=>b2===e.at)[aa]+(t[cx]?.card_marks||[])[ac](e=>e==="reload:"+n.fid+c_+l(n[ab]))[aa]
if(r(bb)&&d>=4-r(bb))return"Out of ammunition: "+(4-r(bb))+" uses a fight."
if(r("reload-limit")&&d>h)return"Reload it first: a Support action."
if(r(bG)&&(n[al]||1)<=r(bG))return"Usable from round "+(r(bG)+1)+bH
const f=a("sequence-limit"),p=(n.mine||[])[ac](e=>b2!==e.at&&a6!==e.at).map(e=>l(e[br]))
return f&&f[aW]&&Math.max(-1,...p.map((e,t)=>e.endsWith(l(f[aW]))?t:-1))<=p.lastIndexOf(l(n[ab]))?"Use "+f[aW]+" first (Combo).":!r("airborne-limit")&&!r("drop-limit")||n[cj]?r(bo)&&n.moved>.5?"Not after moving this turn (Immobile).":r(ah)&&null!=n.moved&&n.moved+.5<r(ah)?"Move "+r(ah)+" spaces first (Run-up).":null:"Only while Flying."}function E(e,t,n,a){const r=t=>{const n=(e||[])[ax](e=>e.key===t)
return n?n.rank||1:0}
if(t&&t[aU]&&aL===t[aU][bm])return{kind:aL,count:99,radius:t[aU][bv]||0,spare:Boolean(t[aU].spare)}
if(!t&&r(aG))return{kind:aL,count:99,radius:r(a7)||r(a1)?0:a&&a[bc]?a[aB]:1,spare:!1}
const i=l(t&&t[aq]),s=r(cb),o=1+s+(s&&bd===n?1:0),c=Number((/(\d+)/[cw](l(t&&t[bv]))||[0,0])[1])||r(a1)
return r(aG)?{kind:aL,count:99,radius:0}:r(a7)||i[af](bu)?{kind:bu,count:o,radius:c,from:/up to/[ba](i)?cc:"me"}:c?{kind:bA,count:o,radius:c}:{kind:o>1?"multi":bI,count:o,radius:0}}const F=["strength","agility"],T={strength:"muscle",agility:"dexterity",mind:"intuition",spirit:"aura"},R=["slash","crush","pierce","fire","water","wind","earth","lightning","ice","poison"],N=(e,t)=>new RegExp("(^|[^a-z])"+t+"([^a-z]|$)","i")[ba](e)
function B(e,t){if(t[aZ]&&"none"!==t[aZ])return l(t[aZ])
const n=(e.technique_cards||[])[ax](e=>e.key===t.key)
if(n&&n[aZ]&&"none"!==n[aZ])return l(n[aZ])
const a=l(e[c7])
return R[ax](e=>N(a,e))||"crush"}const W=new WeakMap,z=(t,n,a)=>(t.terrain[ax](t=>a(t)&&(t=>{let n=W.get(t)
if(!n){W.set(t,n=new Set)
for(const a of t.squares||[]){const[t,r=t]=a[bq](c_).map(t=>e({square:t}))
for(let e=t[0];e<=r[0];e++)for(let a=t[1];a<=r[1];a++)n.add(e+","+a)}}return n})(t).has(n[0]+","+n[1]))||{})[ab],D=(e,t)=>z(e,t,e=>"impassable"===e[bm]||a$===e.movement),H=(e,t)=>z(e,t,e=>/costs double/i[ba](e.note)),$=(e,t,n)=>Math.sign((t[0]-e[0])*(n[1]-e[1])-(t[1]-e[1])*(n[0]-e[0]))
function A(e,t,n){for(let a=1,r=e&&t&&n?Math.ceil(3*Math[cK](n[0]-t[0],n[1]-t[1])):0;a<r;a++){const i=[0,1].map(e=>Math[al](t[e]+(n[e]-t[e])*a/r)),s=String(i)!==String(t)&&String(i)!==String(n)&&D(e,i)
if(s)return s}return e&&t&&n&&((e,t,n)=>{const a=[t[0]-.5,t[1]-.5],r=[n[0]-.5,n[1]-.5]
return e.walls[ao](e=>(e.points||[e.from,e.to]).map(e=>[e.col,e.row])[ao]((e,t,n)=>t&&$(a,r,n[t-1])*$(a,r,e)<=0&&$(n[t-1],e,a)*$(n[t-1],e,r)<=0))})(e,t,n)?"a wall":null}const L=(e,t)=>/damage/[ba](t)&&(e&&e[av]||[])[ao](e=>e&&[e.key,e[bZ]][ao](e=>"advancedarmament"===l(e)[aE](/\W/g,""))),V=(e,t,n)=>L(e,t)||/damage/[ba](t)&&n[ad]("phasing-attack"),U=(e,t,n)=>e?"behind "+e:n||t.has(aX)||t.has("in cover")?aX:"",J=(e,t)=>e&&!t?2:0,G=e=>{const t=e.map&&e.map.grid&&e.map.grid[cA]
return t&&t.value?t.value/n(t.unit):x(e)},K=(e,t,n)=>{const a=Math.abs(t[0]-n[0]),r=Math.abs(t[1]-n[1])
return Math.max(a,r)+Math.min(a,r)*({chebyshev:0,manhattan:1,alternating_diagonal:.5}[(e.grid||{}).measurement]??Math.SQRT2-1)},Q=(e,t,n=t[b0]?.[ab])=>[t[ab],n][ao](t=>t&&e[ad](String(t)[aJ]()))
async function Z(game,e,t,n){if(!t||bz!==e[df]||e.out||e[ai])return!1
const a="npc"===t[ak]
return!(!a&&c1!==t[ak])&&(void 0===n&&(n=await game.files(a?"NPC":b3).get(t)),a?!n?.[b8]:n?.noncombatant)}const X=(e,t,n,a,r=n?.[bc])=>t.has(cj)&&!e.has(cj)&&(a||!r&&!n?.area),Y=e=>(e=>{let t=""
for(;e>0;e=Math[c2]((e-1)/26))t=String.fromCharCode(65+(e-1)%26)+t
return t})(e[0])+e[1],ee=e=>({col:e[0]-1,row:e[1]-1}),te=(e,t)=>Math[cK](e[0]-t[0],e[1]-t[1]),ne=(t,n,a,r)=>{const i=n[ap][ax](t=>t!==a&&t[cA]&&String(e(t))===String(r))
return r[0]<1||r[1]<1||r[0]>(t.grid.columns||999)||r[1]>(t.grid.rows||999)?"the map's edge":D(t,r)||(i?i[ab]+" stands on "+Y(r):"")}
async function ae(t,n,a,r,i){const s=e(a),o=G(n),l=i/o+1e-6,c=e=>!ne(t,n,a,e)
let m=r[aa]?ne(t,n,a,r[0]):"",u=null
for(const e of r[ac](c)[aK](0,4)){const n=await t.walk(ee(s),ee(e)),a=n.path.map(e=>[e.col+1,e.row+1])
if(!n.reachable){m=Y(e)+" is cut off by walls or solid ground"
continue}let r=0,d=s,h=0,f=s
for(const e of a[aK](1)){if(r>l)break
const n=f,a=e.map((e,t)=>e-n[t]),s=Math.max(...a.map(Math.abs))
for(let e=1;e<=s;e++){const u=n.map((t,n)=>Math[al](t+a[n]*e/s)),p=H(t,u),g=K(t,f,u)*(p?2:1)
if(!r&&g>l&&(m="the next square costs "+Math[al](g*o)+di+(p?cd+p+" cost double)":"")+", more than "+i),r+=g,r>l)break
f=u,c(u)&&(d=u,h=r)}}if(r<=l)return{to:e,n:Math[al](r*o)}
u=u||String(d)!==String(s)&&{to:d,n:Math[al](h*o),short:1}}return u||{why:m||"no open square in reach"}}function re(t,n,a,r,i,s,o){const l=e(a),c=e(i),m=G(n),u=l&&c&&te(l,c),d=Math[c2](o/m),h=[]
if(!t||!u||!m||cc!==r&&u*m<=o)return null
if(cc===r)h[bl]([0,1].map(e=>l[e]+Math[al]((l[e]-c[e])/u*Math.max(1,Math[c2](s/m)))))
else for(let e=-d;e<=d;e++)for(let t=-d;t<=d;t++)Math[cK](e,t)*m<=o&&h[bl]([c[0]+e,c[1]+t])
return ae(t,n,a,h[c8]((e,t)=>te(e,l)-te(t,l)),s)}const ie={harmless:"grunt",minor:"grunt",moderate:"soldier",major:"officer",legendary:"boss",cosmic:"legend"},se=["officer","boss","saga-boss","legend"],oe=["crew"].concat(se),le=/(not|never|no|isn't|without|despises?|hates?|too \w+ to be|reputation (as|for)|seems?|pretends? to be|looks?)\W+(\w+\W+){0,2}$/,ce=(e,t)=>{const n=new RegExp(t.source,"g")
let a
for(;a=n[cw](e);)if(!le[ba](e[aK](Math.max(0,a.index-40),a.index)))return!0
return!1}
async function me(game,e){let t=e
for(const n of e[ac](e=>e[ai]&&e[b0])){let e=null
try{e=await game.files("Character").get(n[b0])}catch(t){e=null}e&&pe(e)&&(t=t[ac](e=>e!==n))}return t}const ue=e=>l(e[ab])[aE](/ \d+$/,""),de=(e,t)=>!e[b0]&&!t[b0]&&e.of&&t.of&&e[df]===t[df]&&(e.of[a0]||e.of[ab])===(t.of[a0]||t.of[ab])&&ue(e)===ue(t),he=(e,t,n)=>"euclidean"===e.grid.measurement?te(t,n):K(e,t,n)
const fe=(e,t)=>(e&&e[av]||[])[am](e&&e[bx]||[])[c0](e=>(e&&e.tr||[])[ac](e=>e&&e.when===t).map(t=>({does:t.does,n:(t.amount||0)+(t.per_rank||0)*Math.max(0,(e.rank||1)-1),name:e[ab]||e.key||"a Skill",crit:!!t.only_critical}))),pe=e=>!!e&&az==typeof e.hp&&e.hp<=(e=>e&&(e[ci]||0)>=2&&fe(e,dj)[ao](e=>"stand"===e.does)?-(e[aF]||Math.ceil((e[aI]||0)/5)):0)(e),ge=e=>(e=>!!e&&!pe(e)&&(e.hp||0)<=(e[aj]||0))(e)?fe(e,"critical"):[],we=(e,t)=>e[ac](e=>e.does===t)[bh]((e,t)=>e+t.n,0),ye=e=>(e&&(e[c3]||e.flaws)||[])[ao](e=>/honor-code/[ba](e.flaw&&e.flaw.slug||e.slug||"")&&/wom[ae]n|female|lad(y|ies)/i[ba](e[bZ]||""))
async function ke(game,e){const t=(await ve(game)||{}).marks?.Promoted||{},n={},a=new Set
for(const a of e)if(a){const e=!a[b0]&&t[a[ab]]?.id,r=a[b0]||a.of,i=e?"NPC":{character:b3,npc:"NPC",monster:cr}[r?.[ak]],s=e||r?.[a0]||r?.[ab]
i&&s&&((n[i]||={})[s]||=[])[bl](a[ab])}for(const e of Object.keys(n)){const t=Object.keys(n[e])[aK](0,12);(await game.files(e).getMany(t)).forEach((r,i)=>{if("Female"===r?.gender)for(const r of n[e][t[i]])a.add(r)})}return a}const be="Script Memory",ve=async(game,e)=>await game.files(be).get(be)||(e?await game.files(be).create({name:be,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null)
async function _e(game,e,t,n){const a=await ve(game,!0),r={...a&&a[e]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[bN]({[e]:r})}const Me="f5x"
async function xe(game,e,t,n){const a=e=>{const t=e[b0]||e.of
return t?game.files(i[t[ak]]||cr).get(t):null},r=((c(e)||{fields:[]})[aA][ax](e=>cf===e[a5])||{})[a_]||[],s=e[ap][ac](e=>!e.out),o=s[ac](e=>r[ao](t=>t.ref&&l(t.ref[ab])===l(e[ab])&&/▲ ?Counter:/i[ba](v(t)))),m=s[ac](e=>n[ao](t=>l(t)===l(e[ab])))
let u=0
for(const e of m){const t=await a(e)
!fe(t,dj)[ao](e=>dk===e.does)||(e[bV]||{})[dk]||(((t||{})[cx]||{})[bO]||[])[ad](dk)||u++}u+=Math.min(u,o[ac](e=>h(e)===h(t))[aa])
for(const e of o)if(h(e)!==h(t)&&(m[ad](e)||((await a(e))?.[av]||[])[ao](e=>e&&/^(defensive-clash|(ranged-)?interrupt(-attack)?)$/[ba](e.key)))){u++
break}return u}async function Se(e,t){const n=await scripts.fightMoves({by:Me,timed:JSON[c$](t)})
return n.spent[cy]((t,n)=>{e[n]+=t}),n.saves&&(e[3]=(e[3]||0)+n.saves),n}export default defineScript({description:"Fight's own helper. Never run it: run Fight.",input:{by:{type:"string",optional:true},fighter:{type:"string",optional:true},jump:{type:"boolean",optional:true},player_done:{type:"boolean",optional:true},end_turn_id:{type:"string",optional:true},extra_move:{type:"boolean",optional:true},plan_only:{type:"boolean",optional:true},ambush:{type:"boolean",optional:true},strikes:{type:"array",optional:true,items:{type:"string"}}},run:async(t,n)=>async function(t,n){if(t.by!==Me)return async function(game,e="Run Fight."){throw new Error((await ve(game))?.[dh]?.now?.handoff===game.currentTurn?"Wait for the player.":e)}(n.game)
const r=n.game,o=r.currentState,d=[0,0,0],C=new Map,game={currentState:{get:()=>o.get(),turnOrder:()=>o.turnOrder(),update:(...e)=>(d[0]++,o[bN](...e))},files:e=>{const t=r.files(e)
return{get:async(n,a)=>{const r=!a&&n&&e+"|"+(n[a0]||n.slug||n[ab]||n),i=r&&C.get(r)
if(i)return i
d[1]++
const s=await t.get(n,a)
return r&&s&&C.set(r,s),s},getMany:(e,...n)=>(d[1]+=(e||[])[aa]||1,t.getMany(e,...n)),create:(...e)=>t.create(...e)}},roll:(...e)=>(d[2]++,r.roll(...e)),playerCharacter:async()=>{const e=C.get("pc")||(d[1]++,await r.playerCharacter())
return e&&C.set("pc",e),e},currentLocation:()=>(d[1]+=2,r.currentLocation()),get currentTurn(){return r.currentTurn}},R=await(async({fighter:t,ambush:n,player_done:r,end_turn_id:o,jump:d,plan_only:C,extra_move:R,strikes:W},{game,spent:z})=>{if(W){const e=await a(game),t=e[ap][ax](e=>l(e[ab])===l(W[0]))
return{strikes:t?await xe(game,e,t,W[aK](1)):W[aa]}}const D=Date.now(),H=await game.currentState.turnOrder()
if(!H||H.tracker!==s)throw new Error("No Valor fight is running. Run Fight to start one.")
const $=H[a_],ne=e=>$[ck](t=>t[ab][aJ]()===String(e)[aJ]())
let le=await a(game)
const be=await async function(game,e){const t=e.map
if(!t?.grid||t.isParentMap)return null
try{const e=await((await game.currentLocation())?.map({include:["shapes"]}))
if(e?.grid)return e}catch(e){if(e?.code)throw e}const n=new Error("Grid unavailable. Retry.")
throw n.code="GRID",n}(game,le),ve=be&&(await j(game,le))[ao](P)
let qe=[]
if(be&&ve){const e=await scripts.fightRoster({by:Me,shoves:!0})
qe=e.said,e.spent[cy]((e,t)=>{z[t]+=e}),le=await a(game)}const je=le[ap],Pe=e=>e&&e.of?e.of[a0]||e.of[ab]:null,Ce=[...new Map(je[ac](e=>!e.out&&e.of&&b8===e.of[ak]&&ne(e[ab])<0).map(e=>[Pe(e),e.of]))[a_]()],Ie=Ce[aa]?await game.files("Monster").getMany(Ce.map(e=>e[1])):[],Oe=Ce[ac]((e,t)=>Ie[t]&&aQ!==Ie[t][aT]).map(e=>e[0]),Ee=(e,t)=>{if(Oe[ad](Pe(e)))return!0
const n=[l(e[ab]),ue(e)][ax](e=>ne(e)>=0)
return n&&n!==l(t[ab])},Fe=e=>{const t=e&&e[cs]
return!!(t?!t[ai]&&(t.out||(m(t)??1)<=0):je[ao](t=>l(t[ab])[af](l(e[ab])+bL)))&&!je[ao](n=>!n.out&&n!==t&&!Ee(n,e)&&(l(n[ab])[af](l(e[ab])+bL)||t&&de(n,t)))},Te=M(le,$),Re=je[ac](e=>!e[ai]&&"enemy"===e[df]&&Te(e))
if(Re[aa]&&Re.every(e=>e.out||(m(e)??1)<=0))throw new Error("No enemy is standing. Run Fight: it closes the fight.")
const Ne=je[ac](e=>(e[ai]||bz===e[df])&&Te(e)),Be=Ne[ac](e=>!e.out&&(m(e)??1)>0)
if(Ne[aa]&&Be.every(e=>e[ai])&&!(await me(game,Be))[aa])throw new Error("No ally is standing: the crew is beaten. Run Fight: it closes the fight.")
const We=[],ze=H[ay]?ne(H[ay]):-1
let De=H[ay]?ze>=0&&$[aa]?$[(ze+1)%$[aa]][ab]:H.next:($[0]||{})[ab]
if(!De)throw new Error("Empty Turn order. Run Fight with {}.")
for(let e=0;e<$[aa]&&Fe($[ne(De)]);e++)We[bl](De),De=$[(ne(De)+1)%$[aa]][ab]
if(We[aa]===$[aa]||H[ay]&&l(De)===l(H[ay])&&We[aa])throw new Error("Nobody else is standing to act.")
if(t){let e=ne(t)
if(e<0&&(e=$[ck](e=>l(t)[af](l(e[ab])+bL))),e<0)throw new Error(t+" is not in the Turn order ("+$.map(e=>e[ab])[bM](bi)+"). Add them: run Fight with join.")
const n=$[e][ab]
if(!d&&l(n)!==l(De)&&l(n)!==l(H[ay]||""))throw new Error(ar+De+" is next in Turn order, not "+n+". Run Fight.");(!0!==R||d||l(n)!==l(H[ay]||""))&&(De=n)}const He=$[ze]?.[cs],$e=le[aP][ax](e=>e[ab]===s),Ae=$e[aA][ax](e=>bF===e[a5]),Le=$e[aA][ax](e=>cl===e[a5]),Ve=Ae&&Ae[cS]||b1,Ue=Ve+c_+H[al]+c_+H[ay],Je=!0===r||Boolean(o),Ge=He?.[ai]&&!He.out,Ke=l(De)!==l(H[ay])||1===$[aa]&&!t&&Je
if(Je&&(!He?.[ai]||!Ke||o&&o!==Ue||!o&&Le&&Le[cS][bq]("|")[0]===String(game.currentTurn)))throw new Error("That end-turn request is stale or already used. The turn order did not change.")
if(Ge&&Ke&&!Je)throw new Error(cC+H[ay]+"'s turn. Use End my turn or wait for their typed end. The current end_turn_id is "+Ue+bH)
const Qe=e=>$[ao](t=>l(e[ab])===l(t[ab])||!Oe[ad](Pe(e))&&(l(e[ab])[af](l(t[ab])+bL)||Pe(e)&&Pe(e)===Pe(t[cs]))),Ze=(e=>((e[aP]||[])[ax](e=>"Party"===e[ab])?.[aA]||[])[ac](e=>"records"===e[bm]&&"Player faction"!==e[a5])[c0](e=>e[a_]||[]).map(e=>String(e.ref?.[ab]||"")[aJ]())[ac](Boolean))(le),Xe=[]
for(const e of je)if(!(e.out||e.hidden||Qe(e))&&((e[ai]||"enemy"===e[df]||(!e[df]||bz===e[df])&&Q(Ze,e)||bz===e[df]&&!await Z(game,e,e[b0]))&&Xe[bl](e[ab]),8===Xe[aa]))break
const Ye=$[ac](e=>e[cs]&&!e[cs][ai]&&!e[cs].out&&!e[cs][df]).map(e=>e[ab])
if(Ye[aa])throw new Error("Nothing was changed. No side is set for: "+Ye[bM](bi)+". Set each one's side with update() (people[<name>].side: ally, enemy, or neutral for a bystander who does not fight), then run Fight again.")
const et=!H[ay],tt=He?.[b0]||He?.of
if(!et&&Ke&&tt&&!He.out){let t=null
try{t=u(await game.files(b8===tt[ak]?cr:b3).get(tt),He)}catch(e){t=null}const n=t&&function(t,n,a,r,i){const[,s,o,,l]=(c(t)?.[aA]?.[ax](e=>cl===e[a5])?.[cS]||"")[bq]("|"),m=e({square:o}),u=e(n),d=m&&u&&(i?G(t):x(t))
if(!d||n.out||s!==n[ab])return null
const h=(i?K(i,m,u):Math[cK](m[0]-u[0],m[1]-u[1]))*d,f=Math.max(0,a)*(r?2:1)+(+l||0)
if(h<=f+.75)return null
const p=Math[c2](f/d)
return ar+n[ab]+" moved "+h.toFixed(1)+" spaces this turn ("+o+" to "+n[cA]+"); their Move is "+f+cd+p+" squares). Put them within "+p+" squares of "+o+" with update(), then run Fight again. A second move is made on the player's card (Move there)."}(le,He,(t[br]||0)+we(fe(t,br),"swift"),!0===R,be)
if(n)throw new Error(n)}if(!et&&!Ke)return{turn:H[ay],round:H[al],end_turn_id:Ge?Ue:null,already_open:!0,todo:[],tell_them:cC+H[ay]+"'s turn."}
const nt=!et&&(ne(De)<ze||1===$[aa]&&Ke),at=[]
if(nt)for(const e of await j(game,le)){const t=ne(e.by[aE](/ \+\d+$/,""))
if(e[al]!==H[al]||!/^ob\d/[ba](e.note||"")||t<0||at[ao](e=>e.n===$[t][ab]))continue
const n=$[Math.min($[aa]-1,t+parseInt(e.note[aK](2),10))]
at[bl]({n:$[t][ab],to:n[ab]}),await game.currentState.update({turnOrder:{remove:[$[t][ab]]}}),await game.currentState.update({turnOrder:{add:[{name:$[t][ab],score:n.score}]}})}at[aa]&&(De=((await game.currentState.turnOrder()).entries.find(e=>!Fe(e))||{name:De})[ab])
let rt=le[ap][ax](e=>l(e[ab])===l(De))||le[ap][ax](e=>!e.out&&l(e[ab])[af](l(De)+bL)&&!$[ao](t=>l(t[ab])===l(e[ab])))||null
if(rt&&rt.out&&(rt=le[ap][ax](e=>!e.out&&de(e,rt)&&!Ee(e,{name:De}))||rt),!rt)throw new Error(ar+De+' is in the Turn order but not in the scene. Bring them back with update() (arrive), or remove them: update() with turnOrder: {remove: ["'+De+'"]}. Then run Fight again.')
const it=$e[aA][ax](e=>c9===e[bm]&&cz===e[a5])
let st=Boolean(it&&(it.items||[])[ao](e=>l(e[cS])===l(De)&&/master/[ba](String(e.note||""))))
const ot=rt&&!rt[ai]&&(rt[b0]||rt.of)
if(!st&&ot&&b8===ot[ak])try{const e=await game.files("Monster").get(ot)
st=Boolean(e&&b4===e[aT])}catch(e){st=!1}const lt=nt?H[al]+1:H[al],ct=$e[aA][ax](e=>cD===e[bm]&&"Rounds closed"===e[a5]),mt=nt&&!(ct&&(ct.value||0)>=H[al]),ut=Ae?Ve:"fight-"+game.currentTurn
if(!Ae&&$e[aA][ax](e=>e[a5]===S)?.items?.[aa]>=16){const{rows:e}=await q(game,$e[aA])
e[aa]&&await _e(game,dh,"moves",{id:ut,rows:e})}const{cleared:dt,myPips:ht,ended:ft}=await Se(z,{open:!0,who:De,nr:lt,round:H[al],me:{name:rt[ab],square:rt[cA],isPlayer:rt[ai]},isMaster:st,closeNow:mt,wraps:nt,ambush:n,activeFightId:ut,endingPlayer:Je})
le=await a(game),rt=le[ap][ax](e=>e[ab]===rt[ab])||rt
const pt=c(le)[aA],gt=await game.currentState.turnOrder(),wt=G(le),yt=pt[ax](e=>cf===e[a5])?.[a_]||[],kt=e=>v(yt[ax](t=>l(t.ref?.[ab])===l(e))),bt=(e,t)=>{const n=k(kt(e[ab])),a=e[bV]&&e[bV][b5]?l(e[bV][b5])[bq](",").map(e=>e.trim()):[]
return{solid:y(n),has:e=>n[ao](t=>t.body[af](e))||a[ao](t=>t[af](e)),weakened:n[ao](e=>cB===e.sign&&e.timed),move:t?.timed?0:b(n,(t?.[cT]||[]).map(e=>l(e.source))).sum[br]}}
let vt={}
const _t={}
try{vt=await async function(game,t,n,r,o,d,y,b,v,x,P,C,R){if(!o)return{}
const W=M(t,x)
let z=await me(game,w(t,o)[ac](W)),D=((e,t)=>aR===h(t)?[]:e[ap][ac](e=>e!==t&&f(e)&&h(e)===h(t)))(t,o)[ac](W),H=null
if(!z[aa])return o[ai]||aR!==h(o)?{}:{bystander:o[ab]+" is neutral: a bystander who does not attack. Narrate one thing they do. If they fight for the party, set people["+o[ab]+"].side to ally with update(); they fight from their next turn."}
let $=null
try{const e=o[b0]||o.of
e&&i[e[ak]]&&($=await game.files(i[e[ak]]).get(e)),!$&&o.of?.[ab]&&($=await game.files("Monster").get(o.of[ab]))}catch(e){$=null}if(!$)return{}
$=u($,o)
const A=Boolean(o[b0])&&c1===$.$fileTypeSlug&&![aQ,dd,bW,"summon"][ad]($[aT])&&az==typeof $[ci]
if(b>=2&&!o[b0]&&!o.out&&![aQ,bW,"summon"][ad]($[aT])){const e=m(o),t=null!=e&&e>0&&(o[bV]||{}).healed!==b?we(fe($,al),cm):0,n=t?Math.max(e,Math.min($[aI]||e,e+t)):e
n!==e&&(await game.currentState.update({people:{[o[ab]]:{details:{hp:n,healed:b}}}}),v[aw]=o[ab]+": Health "+e+bB+n+" (Regeneration)")}if(b>=2&&A){const e=(await a(game))[aP][ax](e=>e[ab]===s),n=e&&e[aA][ax](e=>c9===e[bm]&&cz===e[a5]),i=n&&(n.items||[])[ax](e=>l(e[cS])===l($[dl])||l(e[cS])===l(o[ab])),c=i&&new RegExp("\\br"+b+"\\b")[ba](String(i.note||"")),m=($[b5]||[])[ac](e=>!/ \(fight\)$/i[ba](e)).map(e=>l(e)),u=r(o).has(cU)||m[ao](e=>e[ad](cU)),d=pe($)||$[ci]<=-10
if(!c&&(u||!d&&!m[ao](e=>e[ad]("starving")))){let e=az==typeof $[co]?$[co]:10
m[ao](e=>e[ad]("parched"))&&(e=Math.min(e,0))
const n=b4===$[aT]||i&&/master/[ba](String(i.note||"")),a=e=>String(e.by)[aE](/ \+\d+$/,""),r=e=>{const t=e=>(x||[])[ck](t=>e(t[ab])),n=t(t=>l(t)===l(e))
return n<0?t(t=>ue({name:t})===ue({name:e})):n},s=ye($)?(await j(game,t))[ac](e=>l(e.at)===l(o[ab])&&(e[al]===b||e[al]===b-1&&r(a(e))>r(o[ab]))):[],c=t[ap][ac](e=>s[ao](t=>l(a(t))===l(e[ab])))
s[aa]&&(H=await ke(game,z[am](c[ac](e=>!z[ad](e)))))
const d=c[ao](e=>H.has(e[ab])),h=$[ci],f=Math.max(-10,Math.min(u?Math.max(e,h):e,h+(u?-1:n?2:1))-(d?1:0))
if(f!==h?(await $[bN]({valor:f}),v[aw]=$[dl]+": Valor "+h+bB+f+(u?" (underwater)":"")+(d?aO:"")):d&&(v[aw]=$[dl]+": Valor stays "+h+aO),u&&h<=-10){const e=$[aF]||Math.ceil(($[aI]||0)/5),t=$.hp||0
await $[bN]({hp:t-e}),v.drowning=$[dl]+": drowning, Health "+t+bB+(t-e)}}if(i&&!c&&!d){const e=fe($,al),t=$[ag]||0,n=Math.max(t,Math.min($[bP]||t,t+we(e,ag))),a=$.hp||0,r=Math.max(a,Math.min($[aI]||a,a+we(e,cm)))
n===t&&r===a||(await $[bN]({...n!==t?{stamina:n}:{},...r!==a?{hp:r}:{}}),v.fired=[...new Set(e.map(e=>e[ab]))].map(e=>o[ab]+"|"+e+"|a new round"),v[aw]=[v[aw],$[dl]+da+[n!==t?"Stamina "+t+bB+n:"",r!==a?"Health "+a+bB+r:""][ac](Boolean)[bM](bi)+cd+[...new Set(e.map(e=>e[ab]))][bM](bi)+")"][ac](Boolean)[bM](cg))}if(i&&!c){const t=((String(i.note||"").match(/master/)?"master ":"")+"r"+b).trim(),{name:a,...r}=e
await game.currentState.update({trackers:{[s]:{...r,fields:e[aA].map(e=>e===n?{...e,items:n.items.map(e=>e===i?{...e,note:t}:e)}:e)}}})}}for(const e of $[cT]||[]){const t=/Time Limit: round (\d+)/[cw](e.expires||""),n=Number((/Upkeep (\d+)/[cw](e.expires||"")||[0,0])[1])
t&&b>=Number(t[1])||n>($[ag]||0)?(v.revert=$[dl],v[bw]=e.source+(t&&b>=Number(t[1])?"'s Time Limit is up":": no Stamina left for its Upkeep")+"; it reverts."):n&&(await $[bN]({stamina:($[ag]||0)-n}),v[bw]=e.source+" Upkeep: "+n+" Stamina paid, already written.")}let K=null,Q=$[b5]||[]
if(o[ai]&&Q[ad]("Rising")){const e=($[bx]||[])[am]($[av]||[])[ax](e=>e&&e[bC]&&e[bC][cm]>=1)||{at_zero:{health:1},name:"They"}
Q=[...new Set(Q[ac](e=>"Rising"!==e&&!/^Prone/[ba](e))[am]([e[bC].condition||"Berserk"],e[bC].falls_after?[bQ]:[]))],await $[bN]({hp:Math.min($[aI]||1,e[bC][cm]),conditions:Q}),o.out&&await game.currentState.update({people:{[o[ab]]:{out:null}}}),K=(e[ab]||e.key||"They")+da+o[ab]+" stands again with "+e[bC][cm]+" Health."}const Z=o[ai]&&(r(o).has(a8)||Q[ao](e=>/^(berserk|rampag|out of control)/i[ba](e))||ge($)[ao](e=>a8===e.does))
if(o[ai]&&!Z)return{player_turn:(K?K+bL:"")+(o.out?"They are down: Fight passes their turn.":"End your reply by handing the turn to "+o[ab]+", with no options list. Their new card opens after your reply.")}
const ee=r(o,$),te=Math.max(0,($[br]||0)+ee[br]),ne=l($.threat_rank||ie[l($.threatRank)]||""),ae=se[ad](ne)||b4===$[aT],le=ae||oe[ad](ne)||Z,be=Z&&Q[ad](bQ)
Z&&be&&($[bx]||[])[am]($[av]||[])[ao](e=>e&&e[bC]&&e[bC].nearest_anyone)&&(z=await me(game,t[ap][ac](e=>e!==o&&!e.out&&!e.hidden&&W(e))),D=[]),Z&&(d={...d,Support:0})
const ve=await j(game,t),Me=ve[ac](e=>l(e.by)===l(o[ab])),xe=e=>Me.map(e=>e[br]).lastIndexOf(e),qe=($[b$]||[])[ac](e=>!1!==e.usable&&[bJ,aC,aM][ad](e[ch])&&!I($,e[ab])&&(le||aM!==e[ch]))[c8]((e,t)=>xe(e[ab])-xe(t[ab]))[aK](0,10)
let je=[]
try{je=qe[aa]?await game.files("Technique").getMany(qe.map(e=>e[ab])):[]}catch(e){je=[]}const Pe=Boolean(o[b0]),Ce=(((t[aP]||[])[ax](e=>e[ab]===s)||{fields:[]})[aA][ax](e=>bF===e[a5])||{})[cS]||b1,Ie=(e,t)=>{const n=t.modifiers||[],a=l(e[c4]||aN),r=($[bR]||[])[ax](t=>t.key===e.key),i=(s=$,o=(r?_(r[aq],r[bv]):null)||function(e,t,n){if(aV===n||"transformation"===n||cu===n||cv===n)return null
const a=t=>{const n=(e||[])[ax](e=>e.key===t)
return n?n.rank||1:0},r=bd===t||"spirit"===t?1:aN===t?-1:0,i=a(a7),s=a(a1),o=a("ranged-technique")
return i?{spaces:(aN===t||bd===t?2*i:3*i+("spirit"!==t||bJ!==n&&aM!==n?0:1))+(3+r)*o,ranged:o>0,area:!0}:s?{spaces:(o?(3+r)*o:1)+s,ranged:o>0,area:!0}:o?{spaces:(3+r)*o,ranged:!0,area:a(aG)>0}:{spaces:1,ranged:!1,area:[aG,cb,"rush-attack","chain-attack"][ao](e=>a(e)>0)}}(n,a,e[ch]),o&&!o[bc]&&o[aB]<=1&&(e=>(e&&e[av]||[])[ao](e=>e&&"expanded-reach"===e.key))(s)?{...o,spaces:2}:o)
var s,o
return{ryuo:L($,e[ch]),passes:V($,e[ch],n[am](t[aY]||[]).map(e=>e.key)[am](e.trait_free_mods||[])),lims:(t[bw]||[])[am](t.variant_limits||[]),blocked:O(t[bw],$,{name:e[ab],round:b,fid:Ce,mine:Me,moved:null,flying:ee.has(cj)}),cool:((t[bw]||[])[ax](e=>"cooldown-limit"===e.key)||{}).rank||0,shape:E(n,r,a,i),reachRaw:l(r&&r[aq]),...e,roll:e.roll||0,stamina:e[ag]||0,damage:e[bJ]||0,reach:i,ultimate:aM===e[ch],smart:n[am](t[aY]||[])[ao](e=>"smart-area-of-effect"===e.key),control:aC===e[ch]||n[am](t[aY]||[])[ao](e=>"knock-down"===e.key||"immobilizing-strike"===e.key||"grappling-attack"===e.key),paid:!Pe||(e[ag]||0)<=($[ag]||0)}},Oe=qe.map((e,t)=>Ie(e,je[t]||{}))[ac](e=>e[aq])
let Ee=null
const Fe=d[bD]&&Oe[ax](e=>/^Reload/[ba](e[a$]||""))
if(Fe){const e=c(await a(game))
if(e){const{name:t,...n}=e,a=await async function(game,e,t){const n=e[ax](e=>e[a5]===S)||e[ax](e=>cq===e[a5]),a=(n?.items||[])[am](t)
if(a[aa]>16){const{id:t,rows:n}=await q(game,e),r=a.splice(0,a[aa]-16)
await _e(game,dh,"moves",{id:t,rows:n[am](r)})}const r={kind:c9,label:S,hidden:!0,items:a}
return n?e.map(e=>e===n?r:e):[...e,r]}(game,e[aA],{text:"R"+b+bL+o[ab]+" → reload: "+Fe[ab],state:"done"})
await game.currentState.update({trackers:{[s]:{...n,fields:a}}}),Fe[a$]=null,d={...d,Support:0},Ee=o[ab]+" reloads "+Fe[ab]+" with its Support action (already written): set its Support pip to 0."}}let Te=Oe[ac](e=>e.paid)
const Re=t.map?.grid&&!t.map.isParentMap,Ne=(n,a)=>{const r=p(n,a)
if(null!=r||!Re)return r
const i=e(n),s=e(a)
return i&&s?he(P,i,s)*G(t):null},Be=z.map(e=>{const t=r(e)
return{p:e,name:e[ab],d:Ne(o,e),on:D[ac](t=>g(t,e)),s:t,open:["prone",cL,"launched","shaken"][ac](e=>t.has(e)),cover:U(null,t)}}),We=Be[ao](e=>null!=e.d)
let ze=null,De=Be[ac](e=>null!=e.d&&e.d<=1.5)
const He=(e,t,n)=>null==t.d?!Re:t.d-n<=e[aq][aB]+.5,$e=Be.map(e=>({p:e.p,name:e[ab],d:e.d,ally:!1}))[am](D.map(e=>({p:e,name:e[ab],d:Ne(o,e),ally:!0}))),Ae=(e,t,n)=>bA!==e[aU][bm]?He(e,t,n):null==t.d?!Re:t.d-n<=Math.max(1,e[aq][aB]-e[aU][bv])+.5,Le=(n,a)=>$e[ac](r=>{if(r[ab]===a[ab])return!0
const i=Ne(a.p,r.p)
if(null==i)return!1
if(bA===n[aU][bm])return i<=n[aU][bv]+.5
const s=bu===n[aU][bm]&&a.d>0&&function(t,n,a,r,i,s,o){const l=e(t),c=e(n),m=e(a)
if(l&&c&&m&&r){const e=[c[0]-l[0],c[1]-l[1]],t=[m[0]-l[0],m[1]-l[1]],n=Math[cK](e[0],e[1])
if(n)return[(t[0]*e[0]+t[1]*e[1])/n/n*r,Math.abs(t[0]*e[1]-t[1]*e[0])/n*(o||r/n)]}if(!r||null==i||null==s)return null
const u=(i*i+r*r-s*s)/(2*r)
return[u,Math.sqrt(Math.max(0,i*i-u*u))]}(ze||o,a.p,r.p,a.d,r.d,i,G(t))
return!!s&&("me"===n[aU].from||!(s[0]>a.d+.5||s[0]<a.d-.5-(/line (\d+)/[cw](n.reachRaw)||[0,4])[1]))&&s[0]>0&&s[0]<=n[aq][aB]+.5&&s[1]<=n[aU][bv]+.5+1e-6}),Ve=l($[c7]),Ue=new Map,Je=async e=>{for(const[t,n]of Object[a_](i)){const a=e[ac](e=>{const n=e.p[b0]||e.p.of
return n&&n[ak]===t&&!Ue.has(e[ab])})
if(!a[aa])continue
let r=[]
try{r=await game.files(n).getMany(a.map(e=>e.p[b0]||e.p.of))}catch(e){r=[]}a[cy]((e,t)=>{r[t]&&Ue.set(e[ab],u(r[t],e.p))})}},Ge=e=>{const t=Ue.get(e[ab])||null,n=az==typeof t?.hp?t.hp:null,a=e.p[b0]&&null!=n?n:m(e.p)??n
return{hp:a,maxHp:t?.[aI]||a||1,crit:null!=a&&t&&a<=(t[aj]||0),def:t?.defense||0,res:t?.[cR]||0,droll:t?.[bs]||0,profile:t&&t.damage_profile||"",level:t&&(t.level||t.item_level)||0,wealth:t&&t.wealth&&t.wealth.amount||0,flunky:aQ===t?.[aT]}}
let Ke=new Map
const Qe=(e,t)=>{const n=Ke.get(t[ab]),a=l(e[c4]||aN),i=F[ad](a),s=e[aq][bc]&&null!=t.d&&t.d>1.5,c=!0===e.haki||function(e,t,n,a,r){const i=String(e||"")[aJ](),s=/^weapon \(.*?\)+:\s*([a-z]+)/[cw](i),o=s?s[1]:null,l=!!o&&(t&&!0===t.weapon_required||n&&r===o)
return/haki:\s*melee and weapon hits count as armament haki/[ba](i)?l||n&&!a:!!/haki \(tier 1\):\s*bare-handed hits count as armament haki/[ba](i)&&!l&&n&&!a}(Ve,e,i,!!e[aq][bc],B($,e)),m=function(e,t,n,a){const r={immune:!1,counter:!1,bonus:0,penalty:0,rangedReduction:0,halve:!1},i=(e,t)=>{r[e]=Math.max(r[e],Number(t))},s=String(e||"")[bq](/(?<=\.)\s+/),o=s[ao](e=>/^hit normally by/i[ba](e)&&N(e,t))
for(const e of s){const s=e[aJ](),l=s[bq](c_)[0]
s[af]("immune to")&&(s[af]("immune to all")||N(l,t))&&(o?r[bS]=!0:n&&!s[ad]("even from haki")||(r[cE]=e.trim()))
const c=/([+-])\s*(\d+)\s+defense and resistance(?: against\s+([a-z]+))?/[cw](s),m=s[af]("strong against")?dm:s[af]("weak against")?cM:""
c&&c[3]?c[3]===t&&i("+"===c[1]?dm:cM,c[2]):c&&m&&(l[ad]("all attacks")||N(l,t))&&i(m,c[2])
const u=/ranged attack is reduced by\s+(\d+)/[cw](s)
u&&a&&i(cF,u[1]),s[ad]("halve every damage increment")&&(r.halve=!0)}return r}(n.profile,B($,e),c||(t.s||r(t.p)).solid,s),u=(e.roll||0)+Math.min(2,t.on[ac](e=>e!==o)[aa])+(t.open[aa]?1:0),d=function(e,t,n){const a=e&&e[cN]||{},r=a[T[n]||"muscle"]||0
return(e&&e.sources||[])[ao](e=>["observation-haki","mantra"][ad](e&&e.slug||e))&&aC!==t?Math.max(r,a.intuition||0):r}(Ue.get(t[ab]),e[ch],a)+n.droll+J(t[aX],e.passes),h=function(e,t){let n=0
for(let a=1;a<=10;a++)for(let r=1;r<=10;r++)a+e>=r+t&&n++
return n/100}(u,d)
if(aC===e[ch])return{hit:h,dmg:0,immune:!1,worth:40*h,downs:!1}
let f=m[cE]?0:Math.max(0,(e[bJ]||0)-Math.max(0,(i?n.def:n.res)+(e.ryuo?0:m[dm])-m[cM]+m[cF]))
m.halve&&(f=Math[c2](f/2))
const p=f>0&&(n[aQ]||null!=n.hp&&f>=n.hp),g=h*(n[aQ]?f>0?80:0:null!=n.hp?Math.min(f,n.hp)+(p?40:0):f)
return{hit:h,dmg:f,immune:m[cE],worth:g,downs:p}},Ze=($[b$]||[])[ac](e=>{return!1!==e.usable&&aV===e[ch]&&(t=e[ab],!($.forms_view||[])[ao](e=>ca!==e[bm]&&e[dp]&&l(e[ab])===l(t)))&&!I($,e[ab])&&(!Pe||(e[ag]||0)<=($[ag]||0))
var t})
if(!Oe[aa]&&!Ze[aa])return Z?{berserk:{falls:be,risen:K}}:{}
const Xe=function(e,t){const n=e[aT],a=l(e.behavior),r=t[ac](e=>aC!==e[ch])
return r[aa]&&r.every(e=>e[aq][bc])||/sniper|marksm|archer|gunner|rifle|keeps? (its|their|his|her) distance/[ba](a)?"sniper":aQ===n||bW===n?bW:t[ao](e=>e.control)?bX:b4===n||/charge|rage|predator|ambush|rampage|berserk/[ba](a)?cV:dq}($,Te[aa]?Te:Oe),Ye=Z?{words:[a8],aggressive:!0}:function(e){const t=l([e.personality,e.behavior][ac](Boolean)[bM](bL)),n=(e[c3]||e.flaws||[]).map(e=>({slug:l(e.flaw&&(e.flaw.slug||e.flaw[ab])||e.slug||e[ab]||""),spec:l(e[bZ]||"")})),a=e=>n[ax](t=>t.slug[ad](e))||null,r={aggressive:ce(t,/brutal|cruel|sadis|bloodthirst|vicious|ruthless|savage|violent|hot-?head|berserk|feral|bully/)||!!a("violent")||!!a(a8),cunning:ce(t,/cunning|calculat|strateg|tactic|patient|methodical|cautious|schem/),proud:ce(t,/arrogan|proud|vain|boast|flamboyant|showy|smug|egotis|tyran/)||!!a(bT),protective:ce(t,/protect|loyal|honou?rable|devoted|selfless|principled/)||!!a(a2),coward:ce(t,/coward|craven|timid|self-preserv|spineless/),hotBlooded:!!a(cO),recklessProtector:!!a(a2),greedy:!!a(c5)||ce(t,/greed|avarice/),hubris:!!a(bT),honor:a(cW)}
return r.words=[r[au]&&au,r[bK]&&bK,r.proud&&"proud",r[aS]&&aS,r[bU]&&"cowardly"][ac](Boolean)[am]([cO,a2,c5,bT,cW][ac](e=>a(e))),r}($)
let et=d.Move?te:0
const tt=(((t[aP]||[])[ax](e=>e[ab]===s)||{fields:[]})[aA][ax](e=>bF===e[a5])||{})[cS]||b1,[nt,at]=String(Pe&&!o[ai]&&bz===h(o)&&$.crew_order||"")[bq]("|"),rt=nt===tt?/^(attack|protect|hold)(?::(.*))?$/[cw](String(at||"")):null
let it=rt?{kind:rt[1],on:rt[2]||""}:null
if(it&&cG!==it[bm]){const e=t[ap][ax](e=>f(e)&&l(e[ab])===l(it.on)&&W(e))
e&&(aH===it[bm]?z[ad](e):e===o||h(e)===h(o))||(it=null)}it&&cG===it[bm]&&(et=0)
const st=Pe||null==m(o)?az==typeof $.hp?$.hp:null:m(o),ot=null!=st&&st<=($[aj]||0),lt=null!=st&&($[aI]||0)>0&&st<=$[aI]/2,ct=A&&!Z
let mt=$[ci]||0
const ut=[],dt=async(e,t,n,a)=>{mt-=t,await $[bN]({...n,valor:mt})
const r=e+(t>0?cd+t+dr:t<0?" (+"+-t+dr:"")+da+a
return ut[bl](r),r}
if(ct&&mt>=3){const e=null!=st&&st<=.1*($[aI]||0),t=qe[bh]((e,t)=>Math.min(e,t[ag]||0),999),a=k(n(o[ab]))[ao](e=>cB===e.sign),r=$[cx]||{},i="ub:"+tt,s=(r[bO]||[])[ac](e=>e===i)[aa]
if(ot&&s<(ae?2:1)&&!Ye[bU]&&(!Ye[bT]||e)){const e=$[aF]||Math[al](($[aI]||0)/5),t=Math.min($[aI]||0,($.hp||0)+e)
await dt("Unbreakable",3,{hp:t,scene_state:{...r,overdrives_used:(r[bO]||[])[am]([i])}},"healed "+(t-($.hp||0))+" Health")}else($[ag]||0)<t&&($[bP]||0)>($[ag]||0)?(await dt("Exceed Limitations",3,{stamina:$[bP]},"Stamina back to "+$[bP]),Te=Oe):a&&(Ye[au]||Ye.proud||ae)&&(await Se(R,{clear:o[ab]}),await dt("Indomitable",3,{},"its Weakens and conditions end until its next turn"))}const ht=e=>Be[ao](t=>Te[ao](n=>He(n,t,e))),ft=fe($,br),pt=ft[ao](e=>"free"===e.does),gt=P&&et?Math.min(we(ft,"swift"),Pe&&!pt?($[ag]||0)-qe[bh]((e,t)=>Math.min(e,t[ag]||0),99):99):0
let wt=0
gt>0&&!ht(et)&&ht(et+gt)&&(wt=gt,et+=wt)
let yt=null
gt>0&&!lt&&!Ye[bU]&&ft[ao](e=>"swap"===e.does)&&(await Je(D.map(e=>({p:e,name:e[ab]}))),yt=D.map(e=>{const t=Ue.get(e[ab]),n=e[b0]?t&&t.hp:m(e)??(t&&t[aI])
return{x:e,f:Be[ax](t=>g(e,t.p)),ok:t&&n>0&&n<=(t[aj]||0)}})[ax](e=>e.ok&&e.f&&!g(e.x,o)&&(p(e.x,o)??99)<=gt+.5))
const kt=()=>ct&&mt>=3&&et&&!ut[aa],bt=Ye[au]||Ye[aS]||ae,vt=()=>dt("Burst of Speed",3,{},"extra Move")
let _t=null
bt&&kt()&&!ht(et)&&ht(et+te)&&(P?_t=vt:await vt(),et+=te)
const Mt=Be[aK]()[c8]((e,t)=>(null==e.d?99:e.d)-(null==t.d?99:t.d))[aK](0,3),xt=ye($)
Date.now()-y<1e3&&await Je(Mt),xt?H&&!Z||(H=await ke(game,Be.map(e=>e.p))):H=new Set,Ke=new Map(Be.map(e=>[e[ab],Ge(e)]))
const St=e=>H.has(e[ab]),qt=e=>!!Ye.honor&&(!(!e.open[ad]("prone")&&!e.open[ad](cL))||St(e)),jt=(e,t)=>((e.lims||[])[ax](e=>e.key===t)||{}).rank||0,Pt=(e,t)=>X(ee,t.s||r(t.p),e[aq],jt(e,"landbound-limit")),Ct=e=>Te[ac](t=>He(t,e,et)&&((e,t)=>(!jt(e,bo)||He(e,t,0))&&et>=jt(e,ah)&&(!jt(e,"team-limit")||t.on[ao](e=>e!==o))&&!Pt(e,t)&&(!jt(e,bY)||d.Move&&d[bD]&&He(e,t,0)))(t,e)&&!(e=>e.cool>0&&Me[ao](t=>t[br]===e[ab]&&b>t[al]&&b-t[al]<=e.cool))(t)&&!t[a$]&&(!t[bf]||((e,t)=>{if(!e[bf]||(e=>Me[ao](t=>t[br]===e[ab]&&a6!==t.at))(e)||!le)return!1
if(Z)return!0
const n=Qe(e,t)
return Ye[bU]?ot:Ye[bK]||Ye[bT]?ot||n.downs&&n.hit>=.5:ot||n.downs&&n.hit>=.5||b>=2})(t,e))),It=e=>Ct(e)[bh]((t,n)=>Math.max(t,Qe(n,e)[b_]),0),Ot=D[ac](e=>{const t=Ue.get(e[ab]),n=m(e)
return null!=n&&t&&n<=(t[aj]||0)}),Et=new Set(ve[ac](e=>l(e.at)===l(o[ab])&&e[al]>=b-1).map(e=>l(e.by))),Ft=new Set(ve[ac](e=>D[ao](t=>l(t[ab])===l(e.at))&&e[al]>=b-1).map(e=>l(e.by))),Tt=Math.max(0,...Be.map(e=>Ke.get(e[ab]).level)),Rt=new Map,Nt=((/provoked: ([^|·]+)/[cw](l(n(o[ab])))||[])[1]||"").trim(),Bt=e=>{if(St(e))return Rt.set(e[ab],cX),-1e6
if(Z)return-(e.d??99)
if(qt(e))return Rt.set(e[ab],cX),-100
if(Nt&&l(e[ab])===Nt)return Rt.set(e[ab],"Provoked"),99
const n=Ke.get(e[ab]),a=Ct(e)[aa]>0,r=It(e),i=[]
let s=(a?3:0)+r/40
if(it&&aH===it[bm]&&l(e[ab])===l(it.on)&&(s+=100,i[bl]("the captain's order")),it&&"protect"===it[bm]){const n=t[ap][ax](e=>f(e)&&l(e[ab])===l(it.on))
n&&(g(n,e.p)||ve[ao](t=>l(t.by)===l(e[ab])&&l(t.at)===l(n[ab])&&t[al]>=b-1))&&(s+=6,i[bl]("protecting "+n[ab]+(g(n,e.p)?"":": they attacked "+n[ab])))}if(a&&0===r&&(s-=4,i[bl]("nothing it has hurts them")),Ct(e)[ao](t=>Qe(t,e).downs)&&(s+=3,i[bl]("it can drop them")),n.crit&&(s+=Ye[au]?2.5:1.5,i[bl]("they are at Critical Health")),Et.has(l(e[ab]))&&(s+=Ye.hotBlooded?3:1,i[bl]("they hit it")),Ft.has(l(e[ab]))||Ot[ao](t=>g(t,e.p))){const e=Ye[bE]?3:Ye[aS]?1.5:0
e&&(s+=e,i[bl]("they threaten its allies"))}return Ye.proud&&e.p[ai]&&(s+=1.5,i[bl]("pride: the crew's leader")),Ye[bT]&&n.level&&n.level===Tt&&(s+=1.5,i[bl]("hubris: the strongest foe")),Ye[c5]&&n.wealth&&(s+=Math.min(1.5,n.wealth/5e4)),Ye[bU]&&null!=n.hp&&(s+=2*(1-n.hp/Math.max(1,n.maxHp))),s+=(null==e.d?0:.1*-e.d+(e.d<=1.5&&"sniper"!==Xe?1:0))+(bW===Xe||dq===Xe?.5*Math.min(2,e.on[aa]):0)+(e.p[ai]&&cV===Xe?.5:0),Rt.set(e[ab],i[aK](0,2)[bM](bi)),s}
let Wt=Be.map(e=>({f:e,s:Bt(e)}))[c8]((e,t)=>t.s-e.s)[0].f
const zt=St(Wt)?[]:Ct(Wt),Dt=zt[ac](e=>aC!==e[ch]),Ht=Te[bh]((e,t)=>Math.min(e,t[ag]||0),999),$t=it&&aH===it[bm],At=e=>{if(aL===e[aU][bm]){const t=(e=>{return t=e[aU][bv],n=e[aq],t&&n&&n[bc]?Math.max(1.5,n[aB]+.5):1.5
var t,n})(e),n=n=>a=>(n?Ne(a.p,n)??9:a.d??9)<=t&&!Pt(e,a),a=Be[ac](n(null)),r=Be[ac](e=>e===Wt||n(Wt.p)(e)),i=!a[ad](Wt)&&($t||r[aa]>a[aa]),s=i?r:a,o=e[aU].spare||e.smart
return{taboo:s[ao](St),foes:s[ac](e=>!qt(e)),allies:o?[]:$e[ac](e=>e[bz]&&(i?n(Wt.p)(e):n(null)(e))).map(e=>({name:e[ab],ally:!0})),aim:s[ad](Wt)?Wt:s[0]}}const t=bA===e[aU][bm]||bu===e[aU][bm],n=n=>!t||Ye[au]||!Le(e,n)[ao](e=>e[bz]),a=t=>Le(e,t)[bh]((t,n)=>{const a=Be[ax](e=>e[ab]===n[ab])
return t+(n[bz]?-30:qt(a)?0:Qe(e,a)[b_])},0),r=!t||$t||ze&&n(Wt)?Wt:Be[ac](t=>!qt(t)&&Ae(e,t,ze?0:et)&&n(t))[bh]((e,t)=>a(t)>a(e)?t:e,Wt),i=Be[ac](t=>t!==r&&!qt(t)&&Ae(e,t,0)&&!Qe(e,t)[cE]&&n(t))[c8]((t,n)=>Qe(e,n)[b_]-Qe(e,t)[b_]),s=(o=[r][am](i)[aK](0,e[aU][cD])[c0](n=>t?Le(e,n):[{name:n[ab],ally:!1}]))[ac]((e,t)=>o[ck](t=>t[ab]===e[ab])===t)
var o
const l=Be[ac](e=>s[ao](t=>!t[bz]&&t[ab]===e[ab]))
return{taboo:l[ao](St),foes:l,allies:s[ac](e=>e[bz]),aim:r}},Lt=(e,t)=>[t[ab]][am](e.foes.map(e=>e[ab])[ac](e=>e!==t[ab]),e[cp].map(e=>e[ab])),Vt=e=>e[cp][aa]?" Its own allies are caught too: "+e[cp].map(e=>e[ab])[bM](bi)+bH:"",Ut=(e,t,n,a=Lt(t,n))=>{return"It "+(aC===e[ch]?"weakens ":"attacks ")+(a[aa]>=2?a[bM](bi)+b6+e[ab]+cd+(r=e[aU],i=e[aq][aB],aL===r[bm]?(r[bv]>1?"hits everyone within "+r[bv]+" spaces of you":"hits everyone beside you")+(r.spare?", foes only":", allies too"):bu===r[bm]?"a line of "+i+" spaces: hits everyone on it, allies too"+(r[cD]>1?cg+r[cD]+" lines":""):bA===r[bm]?"a blast: hits everyone within "+r[bv]+" space(s) of the centre, allies too"+(r[cD]>1?cg+r[cD]+" blasts":""):"multi"===r[bm]?"up to "+r[cD]+" targets":"one target")[aE]("you","it")+")."+Vt(t):n[ab]+b6+e[ab]+(e[bf]?" (its Ultimate, once this fight)":"")+bH)
var r,i},Jt=(e,t)=>" Support: it weakens "+Lt(t,t.aim)[bM](bi)+b6+e[ab]+bH+Vt(t)
let Gt=null
if(Dt[aa]){const e=e=>{if(xt&&bI!==e[aU][bm]&&At(e).taboo)return-1e9
if(Z)return(e[bf]?1e4:0)+(e[ag]||0)
let t=Qe(e,Wt)[b_]
if(bI!==e[aU][bm]){const n=At(e)
if(n[cp][aa]&&!Ye[au])return-1e9
t=n.foes[bh]((t,n)=>t+(qt(n)?0:Qe(e,n)[b_]),0)-30*n[cp][aa]}return aC!==e[ch]||bX!==Xe&&!Ye[bK]||Wt.s.weakened||Wt.open[aa]||(t=Math.max(t,.9*It(Wt)+10)),/^valor /i[ba](e[ab])||(t*=1.15),t*=.85**Me[ac](t=>t[br]===e[ab])[aa],e[aq][bc]&&!De[aa]&&Wt.d>1.5+et&&(t*=1.1),Pe&&!e[bf]&&($[ag]||0)-(e[ag]||0)<Ht&&(t*=.85),e.lims[ao](e=>"charge-time-limit"===e.key)&&(t*=dp===((e,t,n)=>{const a=(e||[])[ac](e=>l(e[br])===l(t)&&b2!==e.at).pop()
return a&&a6===a.at?a[al]<n?dp:"wait":a6})(Me,e[ab],b)?3:.5),t},t=Dt.map(t=>[t,e(t)])[bh]((e,t)=>t[1]>e[1]||t[1]===e[1]&&xe(t[0][ab])<xe(e[0][ab])?t:e)
t[1]>-1e9&&(Gt=t[0])}if(!Gt&&Dt[aa]){const e=Ie(function(e){const t=e.attacks||{},n=(t[aN]||0)>=(t[bd]||0)?aN:bd
return{key:"basic-strike",name:cH,core:bJ,core_power:1,attribute:n,level:1,stamina:0,attack:t[n]||0,roll:(e[cN]||{})[bd===n?"dexterity":"muscle"]||0,damage:20+(t[n]||0),healing:0,ultimate_slot:0,grant_source:"basic",item_ultimate:!1,traits_text:"",traits_detail:"",trait_free_mods:[],weapon_required:!1,ammunition_required:!1,usable:!0,skill_text:"",skill_grants:[],defense_bonus:0}}($),{})
He(e,Wt,et)&&!Pt(e,Wt)&&(Gt=e)}const Kt=Ye[bU]&&ot&&!(Gt&&Qe(Gt,Wt).downs)
Gt&&(Wt=At(Gt).aim)
const Qt=Boolean(Gt&&jt(Gt,bY)),Zt=l(n(o[ab])),Xt=($[ag]||0)-(Gt&&Gt[ag]||0),Yt=($[b$]||[])[ac](e=>!1!==e.usable&&(cu===e[ch]||cv===e[ch])&&(!Pe||(e[ag]||0)<=Xt))
let en=null,tn=null
if(d[bD]&&!Qt&&Yt[aa]&&Date.now()-y<1200){let e=[]
try{e=await game.files("Technique").getMany(Yt.map(e=>e[ab]))}catch(t){e=[]}await Je(D.map(e=>({p:e,name:e[ab]})))
const a=e=>{if(e===o)return null!=st&&$[aI]?st/$[aI]:1
const t=Ue.get(e[ab]),n=e[b0]&&t?t.hp:m(e)
return az==typeof n&&t&&t[aI]?n/t[aI]:1},r=[o][am](D)[c8]((e,t)=>a(e)-a(t)),i=e=>(e[aY]||[])[ao](e=>"cleansing"===e.key),s=t=>e[ao](i)&&k(n(t[ab]))[ao](e=>cB===e.sign)
for(const c of[!0,!1])for(const m of r)if(!en){const r=ve[ao](e=>l(e.at)===l(m[ab])&&e[al]>=b-1)
if(c?a(m)>.4&&!s(m):m===o&&Gt||k(n(m[ab]))[ao](e=>e.body[af](cv))||!(a(m)<=.5||r||Tt>=($.level||0)+3))continue
Yt[cy]((n,r)=>{const s=e[r]||{},l=e=>(s[bw]||[])[ao](t=>t.key===e),u=($[bR]||[])[ax](e=>e.key===n.key)||{},d=c?Math.max(1.5,((_(u[aq],"")||{spaces:1})[aB]||1)+.5):5.5
en||cu===n[ch]!==c||c&&a(m)>.4&&!i(s)||O(s[bw],$)||(m===o?l(cY):l(cZ)||(Ne(o,m)??(Re?1/0:0))>d)||!c&&bA===s.free_barrier_shape&&t[ap][ao](e=>e!==m&&f(e)&&g(e,m))||(en=n,tn=m)})}}const nn=!d[bD]||Qt||en||Kt||Wt.s.weakened||Wt.open[aa]||bX!==Xe&&!Ye[bK]&&Gt&&!Wt.p[ai]?null:zt[ac](e=>aC===e[ch]&&He(e,Wt,Gt?0:et)&&(!Pe||(e[ag]||0)<=Xt)&&!At(e).taboo&&(Ye[au]||!At(e)[cp][aa]))[bh]((e,t)=>!e||Qe(t,Wt)[b_]>Qe(e,Wt)[b_]?t:e,null),an=Gt&&F[ad](l(Gt[c4]||aN)),rn=e=>{const t=l(e.skill_text)
return[/defen|resist|evasi|movable|shake/[ba](t)&&(lt||De[aa]||Et.size||Gt&&!Gt[aq][bc]),/physical att/[ba](t)&&an,/energy att/[ba](t)&&Gt&&!an,/swift|fly|sprint/[ba](t)&&(!Gt||Wt.d>Gt[aq][aB])][ac](Boolean)[aa]}
let sn=!d[bD]||Qt||nn||en?null:Ze[aK](b%Ze[aa])[am](Ze)[ac](e=>rn(e)&&!Zt[ad](l(e[ab]))&&(!Pe||(e[ag]||0)<=Xt-(lt?0:2*Ht))&&(lt||!Ze[ao](e=>Zt[ad](l(e[ab])))))[c8]((e,t)=>rn(t)-rn(e))[0]||null
if(sn){const e=await game.files("Technique").get(sn[ab]),t=e&&(e[bw]||[])[ao](e=>"grant-flaw-limit"===e.key)?JSON[c$](e.flaw_grants||[]):""
if((lt&&/defender|evasion|vulnerab/[ba](t)||/"slow/[ba](t)&&(!Gt||Wt.d>Gt[aq][aB]))&&(sn=null),sn&&Pe&&aV!==($[cI]||aV)){const t=($[bR]||[])[ax](e=>e.key===sn.key)?.[aU],a=t=>(e?.modifiers||[])[ax](e=>e.key===t)?.rank||0,r=t?.[bv]||a(a1),i=!r||t?.[bu]||a(a7)||(e?.[bw]||[])[ao](e=>cZ===e.key||cY===e.key)?[]:D[ac](e=>(p(o,e)??1/0)<=r+.5&&!l(n(e[ab]))[ad](l(sn[ab])))
i[aa]&&await Je(i.map(e=>({p:e,name:e[ab]}))),i[ao](e=>Ue.has(e[ab])&&(!e[b0]||aV===(Ue.get(e[ab])[cI]||aV)))||(sn=null)}}const on=e=>($[av]||[])[ax](t=>t&&t.key===e),ln=on("conquerors-pressure"),cn=null!=Wt.d&&Wt.d<=5.5,mn=e=>Ye[aS]||Ye[bE]||Ot[ad](e),un=on("mobile-cover")&&D[ax](e=>!g(e,o)&&(p(e,o)??99)<=et+.5&&mn(e)),dn=Ye[bU]||!D[ao](e=>g(e,o)&&mn(e))&&!un?null:on(aX),hn=!d[bD]||Qt||nn||en||sn||Kt?null:(ln&&ae&&mt>=3&&cn&&!Me[ao](e=>e[br]===ln[ab])?ln:on(cP)&&Gt&&Gt[aq][bc]&&Wt.d>=4.5?on(cP):dn||cn&&(!Wt.s.has("shaken")&&on("intimidate")||(Ye[aS]||Ye[bE])&&on("provoke")))||null,fn=nn&&At(nn),pn=fn?Lt(fn,fn.aim):[]
Kt&&kt()&&!_t&&(P?_t=vt:await vt(),et+=te)
const gn=[]
let wn,yn=[]
const kn={}
let bn
const vn=Ye[bU]||Ye[bK]
let _n=null
if(Kt)wn=et?"falls back its full Move ("+et+" spaces) away from "+(De[0]||Wt)[ab]+bH:"cannot get away this turn.",_n={aim:aX,alt:cc,o:(De[0]||Wt).p},bn=a3,kn[b7]=1
else if(St(Wt))wn=a4,kn[b7]=1,bn="It will not strike "+Wt[ab]+" (Honor Code): it Defends."
else if(We&&null!=Wt.d)if(Gt){const e=Wt.d-Gt[aq][aB]
if(e<=.5){const e=Gt[aq][bc]&&De[0]
wn=jt(Gt,ah)?"runs up for "+Wt[ab]+bH:a4,!e||!et||bI!==Gt[aU][bm]||jt(Gt,ah)||jt(Gt,bo)||Qt?vn&&lt&&Gt[aq][bc]&&!jt(Gt,ah)&&!Qt&&!e&&(_n={aim:aX,o:Wt.p,keep:Gt[aq][aB]+.5}):_n={aim:cc,o:e.p,far:Math.min(et,2),optional:!0}}else wn="moves "+Math.max(Math.ceil(e),jt(Gt,ah))+" space(s) to "+(Gt[aq][aB]<=1?"stand beside "+Wt[ab]:"within "+Gt[aq][aB]+" spaces of "+Wt[ab])+bH,jt(Gt,ah)||(_n={aim:bj,o:Wt.p,stop:Gt[aq][aB]<=1?1.5:Gt[aq][aB]+.5})
_n&&(_n[aq]=Gt[aq][aB]<=1?1.5:Gt[aq][aB]+.5)
const t=At(Gt)
yn=Lt(t,Wt),bn=Ut(Gt,t,Wt)
const n=Wt.on[ac](e=>e!==o)
n[aa]&&gn[bl]("+"+Math.min(2,n[aa])+" flanked: "+n[aK](0,2).map(e=>e[ab])[bM](" and ")+db+Wt[ab])
for(const e of Wt.open)gn[bl](Wt[ab]+" is "+e)
J(Wt[aX],Gt.passes)&&gn[bl](Wt[ab]+" is in cover (+2 to their Defense roll)"),Qe(Gt,Wt)[cE]&&gn[bl](Wt[ab]+" is immune to it: a hit does no damage")}else{const e=Wt.d-Math.max(1,...Te.map(e=>e[aq][aB])),t=et&&d.Attack&&e>et+.5?Math.min(et,Math.ceil(e-et)):0,n=Wt.d<=1.5
wn=n?"stays where it is, beside "+Wt[ab]+bH:et?"moves its full Move ("+et+" spaces) toward "+Wt[ab]+", who is "+Wt.d.toFixed(1)+" spaces away"+(t?", then "+t+" more with its Attack action.":bH):"cannot move this turn and has nobody in reach.",_n=n?null:{aim:vn&&!t?aX:bj,alt:bj,near:1,o:Wt.p,far:et+t,stop:1.5},bn=t?"It does not attack this turn.":a3,t||(kn[b7]=1)
const a=!t&&d.Attack&&on("counterattack")&&!Ye[bU]&&!Zt[ad]("counter:")&&Te[ax](e=>!e[bf]&&aC!==e[ch]&&!e[a$])
if(a&&(bn="It readies "+a[ab]+" as a Counter with its Attack action.",kn[bS]=a[ab],kn[b7]=0),(!et||De[aa])&&!nn&&!sn&&!en&&ct&&!ut[aa]&&(Ye[bK]||Ye[aS])&&!Ye[au]&&mt<($[co]||10)){const e=Math.min(2,($[co]||10)-mt)
await dt("Charging",-e,{},"a Slow action: no attack or move this turn"),wn="stays where it is.",_n=null,bn="It Charges, gathering itself.",kn[a6]=1,kn[b7]=0,kn[bS]=0}}else wn=it&&cG===it[bm]?a4:"closes with "+Wt[ab]+bH,bn=Gt?"It attacks with "+Gt[ab]+bH:"It attacks."
if(un&&hn===dn&&et&&(_n={aim:bj,o:un,stop:1.5,reach:_n&&_n[aq]},wn="dashes beside "+un[ab]+" (Mobile Cover)."),_n){P&&Gt&&bj===_n.aim&&_n.o===Wt.p&&bt&&!_t&&kt()&&(_t=vt,et+=te)
const e=wt&&Pe&&!pt?Math.max(0,Math.min(wt,Xt-((en||sn||nn)&&(en||sn||nn)[ag]||0))):wt
_n={far:et-wt+e,..._n,mv:te,sw:e,swf:Pe&&!pt?$:null,sp:Gt&&!Kt&&(vn||lt||Gt[aq][bc])&&ft[ao](e=>bq===e.does),said:wn,burst:_t,fleeing:Kt}}const Mn=Ee?bk+Ee:hn?bk+hn[ab]+(hn===ln||hn===dn?"":dc+Wt[ab])+bH:en?bk+en[ab]+dc+(tn===o?"itself":tn[ab])+bH:sn?bk+sn[ab]+" on itself.":nn?Jt(nn,fn):""
let xn=null
if((d.Attack||0)>1&&Gt&&!Kt&&!Qt){const e=Xt-((en||sn||nn)&&(en||sn||nn)[ag]||0),t=t=>!Pe||(t[ag]||0)<=e
xn=!Gt[bf]&&t(Gt)?Gt:Dt[ac](e=>!e[bf]&&!jt(e,bY)&&t(e))[bh]((e,t)=>!e||Qe(t,Wt)[b_]>Qe(e,Wt)[b_]?t:e,null)}const Sn=xn?[1,2].map(e=>tt+":R"+b+c_+o[ab]+(Z?":wild":"")+":attack-"+e):null,qn=xn?" Master: a second Attack action this turn, "+xn[ab]+dc+Wt[ab]+bH:""
let jn="",Pn=null,Cn=0
const In=(x||[]).map(e=>l(e[ab]||"")),On=e=>[l(e[ab]),ue(e)][ax](e=>In[ad](e))||In[ax](n=>t[ap][ao](t=>l(t[ab])===n&&de(t,e))),En=o.of&&aQ===$[aT]?t[ap][ac](e=>f(e)&&de(e,o)&&On(e)===On(o)):[]
if(!Kt&&En[aa]>1&&(Gt||P)){const n=P?et:Math.max(0,$[br]||0),a=(e,t)=>Ne(e,t.p)??(Re?1/0:0),r=new Map
let i=0
const s=[Wt][am](Be[ac](e=>e!==Wt&&!qt(e))[c8]((e,t)=>(e.d??99)-(t.d??99)))[ac](e=>!Gt||!Qe(Gt,e)[cE]),o=Gt?Gt[aq][aB]+.5:0,l=s[ac](e=>En[ao](t=>a(t,e)-n<=o))[aK](0,3)[aa]||1,c=Math.max(2,Math.ceil(En[aa]/l)),m=e=>{const t=r.get(e[ab])
return t?t.now[aa]+t[br][aa]>=Math.min(8,c):r.size>=3},u=(e,t)=>{for(const l of s){if(!Gt||a(e,l)-(t?n:0)>o||m(l))continue
const s=r.get(l[ab])||{now:[],move:[]}
return(t?s[br]:s.now)[bl](e[ab]),r.set(l[ab],s),i++,!0}return!1},d=En[ac](e=>!u(e,!1)),h={...t,people:t[ap][aK]()},f={}
for(const t of d){if(!P||!n||C){u(t,!0)
continue}if(Date.now()-y>1300)break
const r=e=>a(t,e)-n>o||m(e)
for(const i of s[aK]()[c8]((e,n)=>r(e)-r(n)||r(e)&&a(t,e)-a(t,n))){const a=await re(P,h,t,bj,i.p,n,o||1.5)
if(!a&&e(i.p))break
if(!a?.to)continue
const r=Y(a.to)
f[t[ab]]={to:r},h[ap][h[ap].indexOf(t)]={...t,square:r},u({...t,square:r,distances:{}},!1),Cn++
break}}if(Cn)try{await game.currentState.update({people:f})}catch(e){if(cJ!==e.code)throw e
Cn=0}const p=En[aa]-i
Pn=[...r[a_]()].map(([e,t])=>({target:e,attackers:t.now[am](t[br]),move_first:t[br]})),jn=Pn[aa]?bL+Gt[ab]+da+Pn.map(e=>e[aW]+" ← "+e[c6][bM](bi))[bM](cg)+bH+(p?bL+p+" out of reach.":""):" The group is out of reach."}const Fn=Cn&&!Pn[aa],Tn=Cn?Cn+" move closer":"",Rn=Pn&&Pn[aa]&&!Pn[ao](e=>e[aW]===Wt[ab])?Pn[0][aW]:Wt[ab]
Rn!==Wt[ab]&&(gn[aa]=0)
const Nn=Kt?"at Critical Health and afraid":Gt&&Rt.get(Rn)||"",Bn=[Xe][am](Ye.words)[bM](bi),Wn=e=>e&&bI!==e[aU][bm],zn=_n&&(Wn(Gt)||Wn(nn))&&((e,t)=>{ze=e
for(const t of Be[am]($e))t.d=Ne(e,t.p)
De=Be[ac](e=>null!=e.d&&e.d<=1.5)
const n=e=>e.taboo||e[cp][aa]&&!Ye[au],a={line:e=>e}
if(Wn(nn)){const e=At(nn),t=Jt(nn,fn),r=n(e)
a.weak=r?null:{t:nn[ab],h:Lt(e,e.aim)},a[bu]=n=>n[aE](t,()=>r?"":Jt(nn,e))}if(Wn(Gt)&&!Kt){let e=Gt,r=At(e),i=r.aim
const s=r.taboo
if(n(r)){const n=e=>!Pe||(e[ag]||0)<=Xt+(Gt[ag]||0)-t-((en||sn||nn)&&(en||sn||nn)[ag]||0)
i=Wt,e=Dt[ac](e=>!Wn(e)&&He(e,i,0)&&n(e))[c8]((e,t)=>Qe(t,i)[b_]-Qe(e,i)[b_])[0],r={foes:[i],allies:[]}}const o=a[bu],l=Lt(r,i),c=e?Ut(e,r,i):"It Defends: "+(s?"Honor Code.":"its own side stands in the way.")
Object.assign(a,{set:{target:i[ab],technique:e?e[ab]:null,hits:e&&l[aa]>=2?l:null,...e===Gt?{}:{second_attack:null}},line:e=>o(e)[aE](bn,()=>c)})}return a})
return{look:zn,...Cn&&{beat:{group:o[ab],moved_closer:Cn}},intent:{role:Xe,temperament:Ye.words,target:Rn,hits:Rn===Wt[ab]&&yn[aa]>=2?yn:null,move:Tn||(Pn?.[aa]?null:wn[aE](/\.$/,"")),technique:Kt||!Gt||Fn?null:Gt[ab],support:en?en[ab]:sn?sn[ab]:nn?nn[ab]:null,...en&&tn!==o?{support_on:tn[ab]}:{},second_attack:xn?xn[ab]:null,action_ids:Sn,valor:ut[aa]?ut:null,group_attacks:Pn,because:Nn||null,order:it?cG===it[bm]?"Hold: stays where it is":(aH===it[bm]?"Attack ":"Protect ")+it.on:null,line:(ut[aa]?"Valor, already paid and written: "+ut[bM](cg)+". ":"")+o[ab]+cd+Bn+") "+(Tn?Tn+bH:Pn?.[aa]?"":wn+bL+bn+qn)+Mn+jn+(Nn?" Why: "+Nn+bH:"")+(gn[aa]?" Attack will add: "+gn[bM](cg)+bH:"")},...Z?{berserk:{falls:be,risen:K}}:{},low:[Rn][am](yn).every(e=>{const t=Be[ax](t=>t[ab]===e),n=Ue.get(e)
return!t||!t.p[ai]||n&&(n[ci]||0)<3}),go:Pn?.[aa]||Cn?null:_n,swap:yt?{o:yt.x[ab],foe:yt.f[ab]}:null,edge:{rk:cV===Xe||Z||ot?we(fe($,aH),"reckless"):0,em:Gt&&bJ===Gt[ch]?we(fe($,aH),"empower"):0},acts:{...kn,sup:Ee?null:hn?{skill:hn[ab],...hn===ln||hn===dn?{}:{target:Wt[ab]}}:en?{technique:en[ab],...tn===o?{}:{target:tn[ab]}}:sn?{technique:sn[ab]}:null,weak:nn?{t:nn[ab],h:pn}:null,sup2:(d[bD]||0)>1&&!Ee&&hn&&(en||sn)?en?{technique:en[ab],...tn===o?{}:{target:tn[ab]}}:{technique:sn[ab]}:(d[bD]||0)>1&&!Ee&&!hn&&en&&sn?{technique:sn[ab]}:null}}}(game,le,kt,bt,rt,ht,D,gt[al],_t,(pt[ax](e=>"order"===e[bm])||{})[a_],be,C,z)}catch(e){if(e?.code)throw e
vt={}}if(rt&&!rt[ai]&&!rt.out&&aR!==h(rt)&&!vt[a9]&&!vt.player_turn&&!vt.bystander){if(!rt[b0]&&!rt.of)throw new Error(ar+rt[ab]+" stands in the scene with no sheet, so their turn can't be planned. Run update() with leave: [\""+rt[ab]+'"], then update() with arrive: [{name: "'+rt[ab]+'", of: <their Monster or Character file>, side: "'+h(rt)+'"}], place their token, then run Fight again.')
const e=await me(game,w(le,rt)),t=w(le,rt)[ac](t=>!e[ad](t))
!e[aa]&&t[aa]&&(vt={...vt,intent:{target:null,move:bg,technique:null,line:rt[ab]+" has no foe standing: "+t.map(e=>e[ab])[bM](bi)+" is down at 0 Health or less. Narrate one line."}})
const n=bt(rt),a=e[ac](e=>!X(n,bt(e))).map(e=>({name:e[ab],d:p(rt,e)??99}))[c8]((e,t)=>e.d-t.d)[0]
if(a){const{name:e,d:t}=a,n=t<=1.5
vt[a9]={target:e,move:n?bg:"moves beside "+e,technique:cH,line:(n?"R":"Move "+rt[ab]+db+e+", then r")+"un Attack: Basic Strike on "+e+bH}}else e[aa]&&(vt={acts:{defend:!0},intent:{move:bg,line:rt[ab]+" Defends."}})}const Mt=!C&&be&&vt[a9]&&e(rt)&&vt.swap,xt=Mt?null:vt.go
Mt&&(vt[a9]={...vt[a9],target:Mt.foe,hits:null,move:"trades places with "+Mt.o,line:rt[ab]+" trades places with "+Mt.o+" (Transposition)"+(vt[a9][aD]?" and attacks "+Mt.foe+b6+vt[a9][aD]:"")+bH})
let St=null,qt=!1,jt=0
if(xt&&be&&!C&&vt[a9]&&e(rt)){const t=xt.near&&e(xt.o)
let n=aX===xt.aim?await async function(t,n,a,r,i,s,o){const l=e(a),c=e(r),m=G(n),u=Math[c2](i/m),d=e(s)||l,h=[]
if(!(t&&l&&c&&m))return null
if(A(t,l,c))return{stay:A(t,l,c)}
for(let e=-u;e<=u;e++)for(let n=-u;n<=u;n++){const a=[l[0]+e,l[1]+n]
Math[cK](e,n)<=u&&(!o||te(a,c)*m<=o)&&A(t,a,c)&&h[bl](a)}const f=await ae(t,n,a,h[c8]((e,t)=>te(e,d)-te(t,d)),i)
return f&&!f.short&&f.to?{...f,behind:A(t,f.to,c)}:{why:"no square in reach has cover from "+r[ab]}}(be,le,rt,xt.o,xt.far,xt.near&&xt.o,xt.keep):null
n&&(n.stay||n.why||t&&te(n.to,t)>=te(e(rt),t))&&(n=null)
const r=e=>re(be,le,rt,xt.alt||xt.aim,xt.o,e,xt.stop)
n||aX===(xt.alt||xt.aim)||(n=await r(xt.far))
const i=vt[a9],o=e(le[ap][ax](e=>e[ab]===i[aW])),m=e=>!i[aD]||o&&xt[aq]&&he(be,e,o)*wt<=xt[aq]
!xt.optional||n?.to&&m(n.to)||(n=null)
const u=xt.mv+(xt.sw||0)
!(xt.burst&&!xt.fleeing&&n?.to&&n.n>u)||i[aD]&&m(n.to)||(n=await r(u))
const d=n&&(n.to?await async function(game,e,t){const n={},r=n[aP]&&n[aP][s]||c(await a(game)),i=r&&r[aA][ax](e=>cf===e[a5]),o=i&&i[a_][ax](t=>t.ref&&l(t.ref[ab])===l(e)),m=o&&o[aA][ax](e=>dg===e[a5])
if(m&&/▲ ?cover/i[ba](m[cS]||"")){const{name:e,...t}=r
n[aP]={...n[aP],[s]:{...t,fields:r[aA].map(e=>e!==i?e:{...e,entries:e[a_].map(e=>e!==o?e:{...e,fields:e[aA].map(e=>e!==m?e:{...e,text:k(e[cS])[ac](e=>!/^▲ ?cover/i[ba](e.raw)).map(e=>e.raw)[bM](" | ")||"—"})})})}}}try{return await game.currentState.update({...n,people:{[e]:{to:ee(t)}}}),null}catch(e){if(e&&cJ===e.code)return String(e.message||a$)
throw e}}(game,rt[ab],n.to):n.why)
if(d&&!xt.optional)vt[a9]={...i,technique:null,hits:null,move:a$,line:rt[ab]+" is blocked: "+d+". It Defends."}
else if(!d&&n?.to){qt=n.n>u+.5
const e=qt&&xt.burst?[await xt.burst()]:i[ci],t=xt.sw?Math.min(xt.sw,Math.max(0,n.n-xt.mv)):0
t&&xt.swf&&await xt.swf[bN]({stamina:Math.max(0,(xt.swf[ag]||0)-t)}),jt=n.n,St="moves to "+Y(n.to)+bi+n.n+di+(n.behind?", behind "+n.behind:"")+(t?bi+t+" of them by Swift Step"+(xt.swf?cd+t+" Stamina paid, already written)":""):"")+bH
const r=m(n.to),s=vt.look&&vt.look((await a(game))[ap][ax](e=>e[ab]===rt[ab]),xt.swf?t:0)
s&&(Object.assign(i,r?s.set:{},{line:s[bu](i[bu])}),void 0!==s.weak&&(vt.acts={...vt.acts,weak:s.weak})),vt[a9]={...i,valor:e,move:"moved to "+Y(n.to),...r?{}:{technique:null,hits:null},line:(e!==i[ci]?e[0]+". ":"")+(r?i[bu][aE](xt.said,St):rt[ab]+bL+St+(qt?" Its Attack action went into the move.":" It Defends."))}}}const Pt=vt[a9],Ct=vt.acts||{},It=[]
if(Pt&&!C){const e=ut+":R"+gt[al]+c_+rt[ab]+(vt[a8]?":wild":""),t=e=>It[bl]({k:aH,technique:Pt[aD],...e})
Mt&&It[bl]({k:"swap",who:rt[ab],o:Mt.o}),Ct.sup&&It[bl]({k:aV,user:rt[ab],...Ct.sup}),Ct.sup2&&It[bl]({k:aV,user:rt[ab],...Ct.sup2})
const n=vt.edge||{},a=!n.em||St||Ct.sup||Ct.weak||Ct[bS]||Ct[a6]||Pt[b9]||qt?0:n.em
if(Ct.weak&&It[bl]({k:aH,attacker:rt[ab],technique:Ct.weak.t,defender:Ct.weak.h[0],targets:Ct.weak.h[aK](1,6),action_id:e+":weaken"}),Pt[aD]&&(Pt[ds]||[])[aa])Pt[ds][cy]((n,a)=>t({attacker:n[c6][0],with:n[c6][aK](1,8),defender:n[aW],action_id:e+":g"+a}))
else if(Pt[aD]){t({attacker:rt[ab],defender:Pt[aW],...Pt.hits&&Pt.hits[aa]>1?{targets:Pt.hits[aK](1,6)}:{},...qt?{extra_move:!0}:{},...n.rk?{attack_mod:n.rk,rk:n.rk}:{},...a?{extra_damage:a,em:a}:{},action_id:Pt[cQ]?Pt[cQ][0]:e+":auto"}),Pt[b9]&&t({attacker:rt[ab],technique:Pt[b9],defender:Pt[aW],action_id:Pt[cQ][1]})
const r=xt&&xt.sp&&jt&&!qt&&!a?xt.mv-jt-(xt[aq]>1.5?0:1):0
r>=1&&It[bl]({k:"walk",who:rt[ab],from:Pt[aW],far:r})}for(const e of It)if(aH===e.k){const t=await xe(game,le,rt,[e.defender,...e.targets||[]])
t&&(e.sb=t)}Ct[bS]&&It[bl]({k:aV,user:rt[ab],skill:"Counterattack",technique:Ct[bS]}),Ct[a6]?It[bl]({k:"pips",who:rt[ab]}):a||!Ct[b7]&&a$!==Pt[br]&&(!St&&!Mt||Pt[aD]||qt||Ct[bS])||It[bl]({k:b7,who:rt[ab]})}vt[a8]&&vt[a8][dj]&&It[bl]({k:"fall",who:rt[ab]})
const Ot=e=>wt&&e?String(e)[aE](/(?<![\d.])(\d+) space(\(s\)|s)?(?! \()/g,(e,t)=>e+cd+Math[c2](t/wt)+" squares)"):e
Pt&&(vt={...vt,intent:{...Pt,move:Ot(Pt[br]),line:Ot(Pt[bu])}})
const{low:Et,bystander:Ft,go:Tt,look:Rt,acts:Nt,...Bt}=vt,Wt=vt[a9]
return{...Wt&&{preview:{plan:[Wt[br],Wt[aD]&&Wt[aD]+bB+(Wt.hits||[Wt[aW]])[bM](bi),Wt.support&&"Support: "+Wt.support][ac](Boolean)[bM](cg),why:Wt.because}},...St&&{beat:rt[ab]+bL+St[bq](",")[0]},...qe[aa]?{shoved:qe}:{},turn:gt[ay],round:gt[al],end_turn_id:rt&&rt[ai]?ut+c_+gt[al]+c_+gt[ay]:null,turn_start:dt[aa]?dt:null,...Bt,todo:It,extra_move:qt||null,missing:Xe[aa]?Xe:null,round_end:mt?{round_ended:H[al],effects_ended:ft}:null,valor_gained:_t[aw]||null,revert:_t.revert||null,..._t.fired?{fired:_t.fired}:{},..._t[bw]||at[aa]?{limits:[_t[bw]][am](at.map(e=>"Off Balance: "+e.n+" now acts after "+e.to+bH))[ac](Boolean)[bM](bL)}:{},skipped:We[aa]?We:null,tell_them:(Ft?Ft+bL:"")+(We[aa]?We[bM](bi)+(We[aa]>1?" are":" is")+" down: turn skipped. ":"")+"**"+gt[ay]+"'s turn.**"+(_t[aw]?cd+_t[aw]+", already written.)":"")+(nt?" (Round "+gt[al]+" begins."+(ft[aa]?" Ended: "+ft[bM](cg)+bH:"")+")":"")+(dt[aa]?bL+De+da+dt[bM](cg)+bH:"")}})(t,{...n,game,spent:d})
return!R||"object"!=typeof R||Array.isArray(R)?R:{...R,spent:d}}(t,n)})

