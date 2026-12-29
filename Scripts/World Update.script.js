// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="advancement_history",ai="toLowerCase",aj="Season finale",ak="$name",al="startsWith",am="operationAvailability",an="update_key",ao="Run Sail with progress true.",ap="specialization",aq="primaryFaction",ar="slice",au="Run World Update with season true.",av="fileTypeSlug",aw="Sail voyage",ax="Run World Update with update_key ",ay="faction",az="Run Do First.",aA="World departures",aB="trackers",aC="core_power",aD="technique",aE="ultimate_slot",aF="concat",aG="island",aH="Use the finale's World Update choice for this departure.",aI="update",aJ="Defeat update",aK="Already answered.",aL="serving",aM="status",aN="threat_rank",aO="This world update is already done. Play on.",aP="rank",aQ="travel",aR="Player faction",aS="name",aT="offered",aU="max_stamina",aV="Finish the approved World Update first.",aW="marks",aX="some",aY="replace",aZ="stamina",a$="place",a_="Sea offer",a0="scene_state",a1="records",a2="label",a3="fields",a4="skill",a5="attributes",a6="techniques",a7="character",a8="tell_them",a9="World offer",ba="ship-compartment",bb="dead",bc="civilian",bd=" of ",bf="find",bg="string",bh="push",bi="level",bj="master",bk="Scene cast",bl="entries",bm="flatMap",bn="npc_type",bo="relationships",bp="wu:",bq="resource_beri",br="season",bs="indexOf",bt="reputation",bu="reduce",bv="deserter",bw="vital_status",bx=":yes",bz="noncombatant",bA="card_marks",bB="Finale offer",bC=". Tell it in 1 sentence.",bD="test",bE="skills",bF="Update the world after ",bG="ship",bH=", ",bI="recruit",bJ="lastIndexOf",bK="people",bL="service",bM="No bounty was raised.",bN="rungs",bO=".",bP="finale:",bQ="next_call",bR="defeat",bS="Update the world now?",bT="Run Fight.",bU=" ",bV="Quest log",bW="number",bX="after ",bY="politics",bZ=" to the crew purse",b$="join",b_="defected",b0=": ",b1="merit",b2="Politics",b3="worldUpdate",b4="pol:",b5="split",b6="max_hp",b7="the last island",b8="relations",b9="run_again",ca="upgrade_cost",cb="soldier",cc="defeat:",cd="decline",cf="forEach",cg="eligible",ch="revolutionary",ci=" needs level ",cj="Not this time",ck="started",cl=" to ",cm="isPlayer",cn="none",co="normal",cp="maximum_core_power",cq="flunky",cr="summon",cs="bounty",ct=" (Day ",cu="$slug",cv="Season order",cw="fast-healing",cx="played",cy="answer",cz="Button",cA="accept",cB="Promoted to ",cC="no",cD="trim",cE="dawn island",cF="jobs",cG="flaw_files",cH="deeds",cI=":",cJ="episodes",cK="Commended: ",cL="Demoted to ",cM="no seat of ",cN="kind",cO="Party",cP=")",cQ="side",cR=" (",cS="Recovery",cT="Promoted: ",cU="values",cV=" (rolled ",cW="refused",cX="npc",cY="open",cZ="turn",c$="stance",c_="recovered",c0="resource_ledger",c1=" at turn ",c2="secondary",c3="night",c4="yes",c5="; ",c6="crew",c7="captured",c8="ready",c9=" is now ",da=" struck ",db=" is free",dc="Faction",dd="isSafeInteger",df="max_health",dg="Monster",dh="names",di="facts",dj="manual",dk="hostile",dl="Reserves",dm="#d9c9a3",dn="text-sm",dp="Defeat",dq="Actions",dr="stretch",ds="default",dt="reported",du="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,u=e=>new Set(e),f=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(dc),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bg==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cD](),n=/#[0-9a-f]{6,}$/i[bD](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bD](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bD](t)?t[aY](/#[0-9a-f]+$/i,"")[b5]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[ar](1))[b$](bU):e},S=(e,t)=>{const n=String(e??"")[aY](/\s+/g,bU)[cD]()
return n[ac]>t?n[ar](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},T=(game,e)=>I(game,aW,e),F=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aW]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aI]({[e]:r})}(game,aW,e,t),W=e=>a1===e[cN]&&"Vessel"===e[a2],D=e=>e[aB][bf](e=>"On Ship"===e[aS]),j=e=>e?.[a3]?.[bf](W)?.[bl]||[],U=e=>[bG,ba][ab](e[a$]?.file?.[av]),N=async(game,e)=>{const t=e[a$]?.file
return U(e)?bG===t[av]?t:(await game.files("Ship Compartment").get(t))?.ship:null},M=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function R(game,e,t){const n=e&&e.Season,a=((t||[])[bf](e=>bV===e[aS])||{})[a3]||[],r=n&&n[aS]?n[aS]:String((a[bf](e=>"Current season"===e[a2])||{}).text||"")[cD]()
return!r||/^not set$/i[bD](r)?null:game.files("Arc").get(r)}let C={}
async function O(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return C=t?JSON.parse(t[1]):{},C}function P(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[ai]().normalize("NFD")[aY](/[\u0300-\u036f'’"]/g,"")[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aY](/^-|-$/g,""))(e)
return C[t]||t})(t),a=bg==typeof n?n[aY](/-/g,bU):t[ai]()
return["goa kingdom",cE,"foosha village","grey terminal","mt colubo"][ab](a)?cE:Object.hasOwn(w,a)?w[a]:a}function A(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[a4]||{},technique:t[aD]||{},ultimate:t.ultimate||{}}}const E=e=>null==e?null:bg==typeof e?e:e[ad]||e.slug||null,q=(e,t)=>(e?.innate?.[bE]||[])[af](e=>{return a=t,E((n=e)[a4])===E(a[a4])&&(n[ap]||"")===(a[ap]||"")
var n,a})[bu]((e,t)=>e+(t[aP]||1),0),L=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[ca]||0):0,B=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function z(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aS]?.[ai]()===t[aS][ai]()}const H=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bD](e)
async function V(game,e,t){if(!t)return null
const n=t.chart,a=e[a$]?.file,r={unverified:!0}
if([bG,ba][ab](a?.[av])){if(!t[ck]||!t[bG]||!a[ad])return r
const e=bG===a[av]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bG]))?.$referenceId?t:r}return e[aQ]?v(e[aQ].from)===t[bG]?t:null:"location"!==a?.[av]?null:n&&!n.deck&&e[a$][aS]===n[aS]&&n.ref&&n.ref===a[ad]?t:H(e[a$][aS])?r:null}const G=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aQ]&&e[aQ].from)return v(e[aQ].from)
if(e[a$]&&!U(e))return e[a$][aS]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aW]?.["Lost ships"]||{},a=t?.[cF]?.[aw]?.[bG]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[ak]||""})(game,e,n),r=j(D(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aS])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cU]()],i=s[1]?s[af](await async function(game,e){const t=e[aB][bf](e=>cO===e[aS])?.[a3][bf](e=>aR===e[a2])?.[bl]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aS])
return Object.assign(e=>M(e.captain,n)||M(e[ay],t?a:n?.[aq]),{r:t,pf:a,pc:n})}(game,e)):s
return 1==i[ac]?i[0][ak]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await T(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[ar](s[bJ](cl)+4)[cD]())||null
const i=r&&a[a[ac]-1],o=i?i[aY](/^day\s+\d+\s*/i,""):""
return o[ab](cl)&&v(o[ar](0,o[bJ](cl))[cD]())||null}(game,e),J=e=>Number[dd](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[a2]||e.time)||""))||[0,0])[1])
function K(e){const t=[]
for(const n of e[bK]||[])n[cm]&&!t[ab](n[aS])&&t[bh](n[aS])
for(const n of Y(e)){const e=n.ref&&n.ref[aS]
e&&!t[ab](e)&&t[bh](e)}return t}const Q=e=>e[aB]?.[bf](e=>cO===e[aS]),Y=e=>Q(e)?.[a3][bm](e=>a1===e[cN]&&aR!==e[a2]&&e[bl]||[])||[],X=e=>Q(e)?.[a3][bf](e=>a1===e[cN]&&aR===e[a2])?.[bl]?.[0]
async function Z(game,e,t){const n=X(e),a=n?.ref,r=a?.[ad]||a?.[aS],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aS]!==s[ak]){const{name:t,...r}=Q(e)
r[a3]=r[a3].map(e=>e[bl]?.[ab](n)?{...e,entries:e[bl].map(e=>e===n?{...e,ref:{...a,name:s[ak]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function ee(e,t,n){if(!t||t[aa]!==X(n)?.ref?.[ad]||t[aM]&&"active"!==t[aM]||!e[aa]||ue(e)||aL===e[bL]?.[aM]||Te(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[am])&&r.every(e=>s(e[aM]))}async function te(game,e,t,n,a,f){const p="grow:"+c(n)[cD]()[ai](),h=e[ah]||[],m=h[bf](e=>e&&e[ag]===p)
if(m)return{skip:e[ak]+" already resolved this world update ("+m[a2]+"). Nothing changed."}
const y=e[bi]||1,w=y<t?await game.roll("1d4",{reason:e[ak]+" growth",show:cn}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...f||{},advancement_history:[...h,{kind:bi,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cV+w.total+cP:""),transaction_key:p}]}
if(k>y){const t={$type:a7,name:e[ak],level:y,npc_type:e[bn],attributes:e[a5],skills:e[bE],techniques:e[a6],flaws:e.flaws,hp:e.hp,stamina:e[aZ],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e[cG],innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),u="monster"===c.$type
delete c.$type
const f=(e,t)=>{if(!t)return null
const n=e||{}
return n[bg==typeof t?t:t[ad]]||n[bg==typeof t?t:t.slug]||null},p=e=>f(a[a4],e),h=e=>f(a[aD],e),m=c[bi]||1,y=c[bn]||co,w=i(1,o(30,t)),g=n||y,k={name:c[aS],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bi]=w,c[bn]=g
const _=e=>{const t=h(e[aD])
return t?(t.technique_level||0)-(t[aC]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aC]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[a4])
if(!e)return null
t+=L(e,i(1,n[aP]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aD])
return d(t)&&(cn===t.core||t.mode&&aD!==t.mode)},$=e=>{const t=h(e[aD])
if(S(e))return e[aC]
const n=v(t)
return null!=n?n:o(23,t&&bW==typeof t[cp]?t[cp]:23)}
if((()=>{for(const e of c[a6]||[]){const t=v(h(e[aD]))
null!=t&&(e[aC]=t)}})(),u){for(const e of c[a6]||[]){const t=_(e)
if(null==t){k[cW][bh]("no Technique file for a row")
continue}const n=(e[aE]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aC]&&(e[aC]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,T=(c.flaws||[])[bu]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aF](e?.flaws||[],a)
return a[aX](e=>((e,t,n)=>E(t.flaw)===E(n.flaw)&&((t[ap]||"")===(n[ap]||"")||!(t[ap]&&n[ap])&&new Set(e[af](e=>E(e.flaw)===E(t.flaw)&&e[ap]).map(e=>e[ap])).size<2))(r,e,n))?0:L(t,Math.max(1,n[aP]||1),0)})(c,(n=t.flaw,f(a.flaw,n)||(c[cG]||[])[bf](e=>E(e.flaw)===E(t.flaw))||{}),t)
var n},0),F=c.race_mods||{},W=e=>(F.race?.[e]||0)+(F.subrace?.[e]||0),D=W("skillPointBonus"),j=()=>{return e=w,(bj===(t=g)?25+7*(e-1):[cb,cq,cr][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,T)+D
var e,t},U=()=>(c[bE]||[])[bu]((e,t)=>e+L(p(t[a4])||{},t[aP],q(c,t)),0),N=(e,t=c[bE])=>(t||[])[bu]((t,n)=>t+((p(n[a4])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bu]((e,t)=>e+t.initial+i(0,n[aP]-1)*t.per_rank,0),0),M=()=>c[a6]||[],R=["strength","agility","mind","spirit","guts"],C={...c[a5]||{}},O=R[bu]((e,t)=>e+(C[t]||0),0)
if(O>x)k[cW][bh]("attributes over budget ("+O+"/"+x+"): unchanged")
else if(O>0){const e={}
for(const t of R)e[t]=(C[t]||0)/O
for(const t of R)C[t]=i(C[t]||0,o(I,l(e[t]*x)))
let t=x-R[bu]((e,t)=>e+C[t],0)
for(;t>0;){const n=R[af](e=>C[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-C[n]-(e[t]*x-C[t])||R[bs](t)-R[bs](n)),C[n[0]]++,t--}c[a5]=C}for(let e=!0;e;){e=!1
const t=(c[bE]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aP]-e.k[aP]||e.i-t.i)
for(const{k:n}of t){const t=p(n[a4])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aP]+q(c,n)+1>B(t,w)||(t[ca]||0)<=0||j()-U()<t[ca]||(n[aP]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bj===t?l+2+(e-1):[cb,"swarm",cr][ab](t)?6+2*n+3*a+3*r+4*s:cq===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-M()[bu]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aE]>0?i(0,n-(5*t[aE]+3)):n)},0),A=()=>M()[af](e=>!(e[aE]>0||null==b(e)||S(e))),z=(e,t)=>e[aC]+1<=$(e)&&b(e)+1<=t
for(;;){const e=A()[af](e=>b(e)<w&&z(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||M()[bs](e)-M()[bs](t)),e[0][aC]++}const H=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[ar](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of H)P()>=1&&z(t,w+3)&&(t[aC]++,e=!0)}for(const e of M()[af](e=>e[aE]>0&&null!=b(e)))for(;z(e,w+3)&&!((b(e)+1>5*e[aE]+3?1:0)>P());)e[aC]++
P()<0&&k[cW][bh]("technique points overspent before build-up ("+P()+cP)
for(const e of M()){const t=b(e)
null!=t&&t>w+3&&k[cW][bh]("a Technique at "+t+" is above level + 3")}const V=c.stat_mods||{},G=t=>N(t)-N(t,e[bE]||[]),J=c[a5]||{},K=cq===g?15:Math.ceil((50+5*J.strength+10*J.guts+10*w+(V[df]||0)+G(df))*(bj===g?2:[cb,cr][ab](g)?.5:1))+W("healthBonus"),Q=(8+2*J.spirit+2*J.mind+4*w+(V[aU]||0)+G(aU))*(bj===g?2:1)+W("staminaBonus")
return bW==typeof e.hp&&(c.hp=K),bW==typeof e[aZ]&&(c[aZ]=Q),k.attributes_left=x-R[bu]((e,t)=>e+((c[a5]||{})[t]||0),0),k.skill_left=j()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-M()[af](e=>e[aE]>0)[ac]),k[b6]=K,k[aU]=Q,{sheet:c,report:k}}(s(r(t)),k,e[bn],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a6],aD),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[cf]((e,t)=>{e&&(r[aD][n[t]]=e)})
const s=a[bm](e=>e&&"boost"===e.core?t(e.skill_grants,a4):[]),i=[...u(t(e[bE],a4)[aF](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[cf]((e,t)=>{e&&(r[a4][i[t]]=e)}),r}(game,t))
_[bi]=k
for(const e of[a5,bE,a6])null!=n[e]&&(_[e]=n[e])
e.hp>=e[b6]&&null!=n.hp&&(_.hp=n.hp),e[aZ]>=e[aU]&&null!=n[aZ]&&(_[aZ]=n[aZ])}return await e[aI](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ne="World update",ae=e=>e[af]((t,n)=>t&&e[bs](t)===n),re=e=>c(e)[aY](/\B(?=(\d{3})+$)/g,","),se=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,ie=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,oe=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],le={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},ce=(e,t)=>t?ie[bD](e[ak]+bU+(e.keywords||[])[b$](bU))&&!/neo[ -]marine/i[bD](e[ak]):(e=>[e[aq],e[ay]][aF](e.factionTies||[])[aX](e=>se[bD](e?.slug||(bg==typeof e?e[b5]("#")[0]:""))))(e),de=(e,t)=>le[t?e[bn]:e[aN]]||.2,ue=e=>["marine","cipher-pol"][ab](e[cQ])&&bv!==(e[bL]||{})[aM],fe=(e,t)=>i(1e6*(oe[bf](([t])=>(e[bi]||1)>=t)||[0,1])[1]*de(e,t),t?0:e[cs]||0)
async function pe(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,u]of a.got){const f=t.get(u||n)||t.get(n)
if(!f||u&&f[aa]!==u||ue(f))continue
const p=r.get(f[aa])||{c:f,to:f[cs]||0,rows:[]},h=p.to
if([...f[ah]||[],...p.rows][aX](e=>e?.[ag]===o))continue
const m=h<=1e3&&f.effective_flaws?.[aX](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][bf](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bh]({day:a.day,kind:cs,label:S("Bounty "+re(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(f[aa],p),d&&i[bh](f[ak]+" defeated "+c),e[bh](f[ak]+bU+re(y)+" Beri for beating "+c+cR+(y===h?"no higher":h?"raised from "+re(h):"a first bounty")+(m?", taken for a pet)":cP)))}e[ac]&&s[bh]("WANTED: "+e[b$](c5)+". "+a.why+ct+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[b$](". ")+ct+a.day+cP,i:[a[aG]]}])}for(const{c:e,to:t,rows:n}of r[cU]()){const r=a.get(e[aa])
await e[aI]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ah]||[])[aF](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cU]())await e[aI](t)
return s}const he=e=>e.map(e=>e[0]+" beating "+e[2])[b$](bH)
async function me(game,e,n,a,r,s,i){const o=r[cH]
s||(s=o[bK][ac]?(await game.files(g).getMany(o[bK])).filter(d).map(e=>({n:e[ak],c:e})):[],i=o[ay]&&await m(game).get(o[ay]))
const l=o.need.splice(0,20),c=new Map(s.map(e=>[e.n,e.c])),f=l[af](e=>!c.has(e))
f[ac]&&(await game.files(g).getMany(f)).forEach((e,t)=>c.set(f[t],e))
const p=l[af](e=>!c.get(e)),h=await k(game,dg,p)
for(const e of l){const t=!c.get(e),n=c.get(e)||h[p[bs](e)]
n&&o.foes[bh]([e,{n:e,w:fe(n,t),law:ce(n,t),major:n[cs]>0||bj===n[bn]||!t&&de(n)>.2&&c6!==n[aN]}])}if(o.need[ac])return
const y=o.members.splice(0,10),w=new Map,v=new Map,S=u(),$=u(),x=y[af](e=>e!==n[aa]),I=await k(game,g,x)
for(const t of y[ab](n[aa])?[n,...I]:I)t&&(w.set(t[ak],t),y[ab](t[aa])&&ee(t,i,e)&&(_(t[aq])||v.set(t[aa],{c:t,edit:{primaryFaction:{slug:i[cu],referenceId:i[aa],fileTypeSlug:ay}}}),se[bD](i[cu])||$.add(t[ak]),_(t[aq])&&_(t[aq])!==i[aa]||!/\bpirates$/i[bD](i[ak])&&!/\bpirate crew\b/i[bD](i.description||"")||S.add(t[ak])))
if(o.fights[ac]){const i=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:f}=o,p=new Map(o.foes),h=K(a),m=u(o.crewIds||[e[aa]])
for(const e of r[cU]())m.add(e[aa])
const y=e=>(e.learned||[])[aF](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bD](e),v=u([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&cX===e[av]?cX:a7,n=_(e)
!n||v.has(n)||S[t][ac]>=(cX===t?4:6)||(v.add(n),S[t][bh](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aX](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[bo]||[])t&&!h[ab](t[aS])&&c[aX](e=>y(t)[aX](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bK]||[])!e[cm]&&e.file&&[a7,cX][ab](e.file[av])&&!h[ab](e[aS])&&$(e.file)
const x=(await k(game,g,S[a7]))[aF](await k(game,"NPC",S[cX])),I=n.map(e=>e.c)[aF](x)[af](e=>e&&!m.has(e[aa])&&ce(e)&&bb!==e[bw]),T=e=>!e[aN]||["grunt",bc][ab](e[aN]),F=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aS]),W=[],D=[]
for(const e of c){const n=t(f[e.key]||{})[af](([e])=>{return r.has(e)&&!ue(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cQ]&&!t[cs]&&b_!==t[am]&&se[bD](b(t[aq]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bc!==r.get(e)[cQ]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[dh][aX](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[dh][ab](t[ak])?[]:(t[bo]||[])[af](e=>e&&F(e)),a=t=>w(t,e.day)&&/: saw them fight/[bD](t),r=n[bm](y)[af](a)
return r[ac]&&(!e.ambiguous||t[bo][aX](t=>e[dh][ab](t[aS])&&y(t)[aX](e=>a(e)&&r[aX](t=>t[b5](cI)[0]===e[b5](cI)[0]))))&&!n[aX](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>T(e)-T(t))[0],l=o&&T(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?W[bh]({...c,why:"The crew fought Marine or Government forces"}):o?W[bh]({...c,why:o[ak]+" saw the fight"}):n[aX](e=>e[3])&&D[bh](c)}return{deeds:W,open:D}}(game,n,s,e,w,S,$,o,a.Watched)
if(o.law)for(const e of[cH,cY])i[e]=i[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[ak])}))[af](e=>e.got[ac])
const l=await pe(i[cH].map(e=>({...e,island:r[aG]})),w,a,v)
r[di][bh](...l)
for(const e of i[cY]){const t=r[cY][bf](t=>t[0]===e.id)
t?t[2][bh](...e.got):r[cY][bh]([e.id,e.day,e.got,r[aG]])}}else await pe([],w,a,v)
if(!o.members[ac]){for(const[e,t,n]of r[cY])r[di][bh]("Unreported: "+he(n)+ct+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!o.fights[ac]||r[cY][ac]||r[di][aX](e=>e[al]("WANTED:"))||r[di][bh](bM),delete r[cH]}}async function ye(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const we=(e,t)=>t&&e.ladders[bf](e=>e[cQ]===t)||null,ge=(e,t,n)=>e[bN][t+1]?"Merit "+(n||0)+bd+(e[bN][t+1][5]||0)+" for "+e[bN][t+1][0]:"The top of the ladder",ke=(e,t,n)=>({rank:e[bN][t][0],rung:t,gives:e[bN][t][3],status:aL,merit:n||0,standing:ge(e,t,n)})
async function _e(game,e,t,n){const a=[]
for(let r=e[bN][ac]-1;r>n;r--){const n=e[bN][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a7})))).some(e=>e&&(bb===e[bw]||[b_,bb,c7][ab](e[am])))&&a[bh](n[0])}return a}async function be(game,e){const t=(await x(game,!1)||{})[aW]||{},n=(t.Season||t[aj]||{}).arc,a=t[cv],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await F(game,cv,{arc:n,failed:e}),e)}const ve=/parched|thirst|dehydrated|no water/i,Se=e=>{const t=Number(String(e??"")[b5]("/")[0][cD]())
return Number.isFinite(t)?t:0},$e=e=>e[aX](e=>/hungry|no food|^starving$/i[bD](e))
function xe(e,t,n,a,r,s){const{min:i,max:o,ceil:l,floor:c}=Math,d=3===t&&s.cook&&!r&&!a,u=Se(e.hp),f=Se(e[b6]),p=Se(e[aZ]),h=Se(e[aU]),m=Se(e.health_increment),y=Se(e.stamina_increment)
let w=u,g=p,k=""
const _=e=>{k=k?k+c5+e:e}
if(r)k="thirst: rest restores nothing"
else if(4===t)w=a?u:f,g=a?i(h,p+l((h-p)/2)):h,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),r=a?0:e*m,c=a?l(e*y/2):e*y
w=i(f,u+r+(s.medic&&!a&&e?m:0)),s.medic&&!a&&e&&(k="treated by "+s.medic+" (Field Medic): +1 Health Increment"),g=i(h,p+c),a&&(k="hungry: no Health, half Stamina"),n>0&&_("already recovered this scene")}if(d&&(g=h,_("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!r&&0===n&&(e.effective_skills||e[bE]||[])[aX](e=>e&&e[a4]&&(cw===e[a4].slug||cw===e[a4][cu]||/^fast healing$/i[bD](String(e[a4][aS]||e[a4][ak]||""))))&&w<f){const e=l(1.5*m)
w=i(f,w+e),_("Fast Healing +"+e+" Health")}if(w>u&&(e[cG]||[])[aX](e=>e&&"slow-healing"===e.key)){const e=c((w-u)/2)
_("Slow Healing: half the Health back (+"+e+", not +"+(w-u)+cP),w=u+e}return{hp0:u,st0:p,maxSt:h,newHp:w,newSt:g,note:k,fed:d}}const Ie=(e,t)=>t[bK][bf](t=>t.file?.[ad]===e[aa]),Te=(e,t)=>bb===e[bw]||bb===e[am]||e[b6]>0&&e.hp<=-e[b6]||bb===Ie(e,t)?.out,Fe=e=>({tell_them:e,next_call:null,run_again:null}),We=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aF]([n])
function De(e,t){const n=t?.fight?.now,a=t?.[cF]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[aB][aX](e=>"Valor combat"===e[aS])?s(bT):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cS]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cS].pending[0])+bO):e[aB][aX](e=>"Challenge Meter"===e[aS])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aW]?.[bk]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}const je=e=>bW==typeof e?e:J({time:e}),Ue=e=>e[b6]>0&&(e.hp<e[b6]||e[aZ]<e[aU])
function Ne(e,t){if(!(t>0))return[]
for(const n of a(e))je(e[n])||(e[n]=t)
return a(e)[af](n=>je(e[n])<t).sort((t,n)=>je(e[t])-je(e[n]))[ar](0,24)}async function Me(game,t,f){const w=await x(game,!0),v={...w[aW]},$=v[aj],I=v[ne],T=/^season:/[bD](t),F=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),W=e=>F("The world update is under way"+e+". Tell the player nothing yet.",{run_again:ax+t+bO})
if(I&&I.key===t||T&&$&&$[an]===t&&$.done)return F(aO,{done:!0})
const D=await h(game),j=await p(game)
if(T&&(!$||$[an]!==t||!(await Be(game))[ab](bP+t+bx)))return F("Use the finale's World Update card: the player answers it first.")
const U=(await Be(game))[bf](e=>e[al](bp+t+cI)),N=Ee(v),M=t[al](cc),C=t[al]("sea:"),O=v[aJ]?.key===t&&v[aJ]
if(!T&&U!==bp+t+bx)return F(U?"The player said no to this World Update. Play on.":C?"Only the player starts this, on the sailing card. Continue the scene.":M?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=De(D,w)
if(P)return F(P.text,{next_call:P[bQ]||null})
if(C){const e=v[a_]
if(e?.key!==t||I?.[cZ]>e[cZ]||w[cF]?.[ne]&&w[cF][ne].key!==t)return F("This sailing offer has passed. Follow Do First.")
const n=w[cF]?.[aw]
if(null!=n?.stopped||n?.[dj]?.stop||D[bK][aX](e=>"enemy"===e[cQ]&&!e.out))return F("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[c8])return F("Settle the defeat first. Run Do First.",{next_call:az})
if(M&&!O&&w[cF]?.[ne]?.key!==t&&(!(N?.[c8]&&null!=N[aT]&&N.key===t&&t===cc+N.id&&Le(v)[cZ]<=N[aT])||I?.[cZ]>N[aT]))return F("That defeat is no longer current. Run Do First.",{next_call:az})
if(v["Other ships"]&&(await scripts.otherShips({})).advanced)return W("")
const A=J(D),E=K(D),q=new Map,L={...v.Wounded}
let B=(w[cF]||{})[ne]
B=B&&B.key===t?s(r(B)):null
let H=!B,Q=!!B?.[cH]
if(B)B[cH]&&(await me(game,D,j,v,B),H=!0)
else{const r=await R(game,T?{Season:$}:v,D[aB]),s=C?"sea":M?(O||N)[a$]||"the battlefield":T&&$[aG]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await G(game,D,await V(game,D,w[cF]?.[aw]))||b7,o=j&&j[ah]||[],l=I&&I.n<=o[ac]?I.n:0,f=l?0:r&&r.opened_day||0,p=e=>c(e)[ai]()[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=u(),x=new Map,F=[]
o[cf]((e,t)=>{"xp"===e?.[cN]&&/^Defeated /[bD](e[a2]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),x.set(e.day,(x.get(e.day)||0)+1),t>=l&&(e.day||0)>=f&&F[bh]({h:e,i:t}))})
const W=F[ar](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:x.get(e.day)>1,names:ae(e[a2][ar](9)[b5](bH)[aF](n(h[e[ag]]||{}).flat()))})),U=ae(W[bm](e=>e[dh])),P=(r&&r[cJ]||[])[af](e=>cx===e[aM]),H=ae(U[aF](P[bm](e=>e.opponents||[]),[r&&r.season_power])),K=ae(H[aF](P[bm](e=>e.cast||[])))[af](e=>!E[ab](e))[ar](0,10),ee=await k(game,g,K),te=K.map((e,t)=>({n:e,c:ee[t],hit:U[ab](e)}))[af](e=>e.c)
for(const e of te)q.set(e.n,e.c)
const ne=[],re=await Z(game,D,!0),ie=[],oe=ae((r&&r.factions||[]).map(_))[af](e=>re&&e!==re[aa])[ar](0,4)
for(const e of await k(game,dc,oe)){if(!e)continue
const t=e.roster||[],n=te[af](e=>t[aX](t=>_(t.member)===e.c[aa])),r=n[af](e=>e.hit&&!ie[ab](e.n)).map(e=>e.n)
ie[bh](...r)
const i=r[ac]?null:n[bf](e=>(e.c[bo]||[])[aX](e=>E[aX](t=>p(t)===b(e.person)||t===e[aS])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)),o=e[b8]||[],l=o[bf](e=>_(e[ay])===re[aa]),c=l?l[c$]:"",d=r[ac]?[dk,"at_war"][ab](c)?null:dk:i&&["","unaware","neutral","wary"][ab](c)?"friendly":null,u=t.map(e=>{const t=n[bf](t=>_(e.member)===t.c[aa])
return t&&bb===t.c[bw]&&bb!==e[aM]?{...e,status:bb}:e}),f=u[aX]((e,n)=>e!==t[n])?{roster:u}:{}
if(d){const t=r[ac]?"the crew beat "+r[b$](bH):i.n+" stands with the crew",n={faction:{slug:re[cu],referenceId:re[aa],fileTypeSlug:ay},stance:d,note:S("Day "+A+bH+s+b0+t+bO,120),since_turn:y(game),last_shift_turn:y(game)}
f[b8]=We(game,o,l,n),f.history=(e.history||[])[aF]([{day:A,kind:"relation",entry:n.note}]),ne[bh](e[ak]+c9+d+" toward the crew ("+t+").")}a(f)[ac]&&await e[aI](f)}const le=D[aB][bf](e=>"Split Party"===e[aS]),ce=le?.[a3][bf](e=>a1===e[cN])
let de=ce&&ce[bl]||[]
if(ce){const e=Y(D),t=D[bK][af](t=>e[aX](e=>z(e,t)))
if(de=de[af](e=>!t[aX](t=>z(e,t))),de[ac]!==(ce[bl]||[])[ac]){const{name:e,...t}=le
await game.currentState.update({trackers:{[e]:{...t,fields:le[a3].map(e=>e===ce?{...e,entries:de}:e)}}})}}const ue={},fe=[]
let pe=0
for(const e of de){const t=e.ref?.[aS]
if(!t)continue
const n=c(e[a3]?.[bf](e=>"Whereabouts & Task"===e[a2])?.text||"")[cD]()[b5](/[,—–·|]|\s+-\s+/)[0][cD](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
ue[t]=[a,s],s>=2&&(fe[bh](n||t),s>pe&&(pe=s))}de[ac]&&ne[bh]("Away from the crew: "+de.map(e=>e.ref[aS])[b$](bH)+bO+(fe[ac]?" Still at "+ae(fe)[ar](0,2)[b$]("/")+cR+pe+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const he=e=>H[ab](e.n)&&e.n===e.c[ak]&&!Te(e.c,D)&&e.c.hp>0&&!e.c[bz]&&!["legend",c6,bc][ab](e.c[aN])&&[co,bj][ab](e.c[bn]||co),ye=te[af](he).sort((e,t)=>t.hit-e.hit)[ar](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[a0]?.last_recovery_scene?.[b5]("|")[0],a=n&&w[cF]?.[cS]?.applied?.[bf](e=>e.text===n)
L[e[aa]]=i(t,I?.day||0,J({time:a?.note?.[b5]("@").pop()}))}
for(const{n:t,c:n,hit:a}of te)if(a&&t===n[ak]&&!n[bz]&&Ue(n)&&!Te(n,D)){const a=W[af](e=>e[dh][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[ar](-32).reverse()[bf](e=>"xp"===e[cN]&&"Lessons from defeat"===e[a2]&&e.day>0)
t&&j&&Ue(j)&&!Te(j,D)&&e(j,t.day)}for(const{c:e,hit:t}of ye)t||!Ue(e)||e[aa] in L||(L[e[aa]]=A)
if(B={key:t,island:s,n:o[ac],ri:0,facts:ne,open:[],hidden:[],day:A,...a(ue)[ac]&&{away:ue},heal:Ne(L,A),rivals:ye.map(e=>[e.n,e.hit?1:0,e.c[aa]])},j){const t=function(t,n,a,r,s,i){const o=se[bD](a?.[cu]),l=a&&a[aa]===X(t)?.ref?.[ad],c=Y(t).map(e=>e.ref)[af](d)
if(o&&bv!==n[bL]?.[aM]&&(r=[]),!l&&!r[ac])return
const u=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:u,members:ae([n[aa],...c.map(e=>e[ad]||e[aS])]),crewIds:ae([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:ae(r[bm](e=>e[dh])),people:i.map(e=>e.c[aa])}}(D,j,re,W,h,te)
t&&(Q=t.need[ac]>10||t.members[ac]>8,B[cH]=t,await me(game,D,j,v,B,te,re))}}const ee=o(30,(j&&j[bi]||1)+2),re=j?j[ak]+"'s crew":"the crew"
for(;!Q&&B.ri<B.rivals[ac]&&Date.now()-f<1200;){const[e,n,a]=B.rivals[B.ri++],r=q.get(e)||await game.files(g).get(a||e)
if(H=!0,!r||a&&r[aa]!==a||Te(r,D)||r.hp<=0)continue
const s="Day "+A+": beaten by "+re+" at "+B[aG]+". ",i=await te(game,r,ee,t,!1,n?{situation:S(s+c(r.situation||"")[aY](/^Day \d+: beaten by [^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bh](r[ak]+" grew to level "+i.to)}!H&&B.heal?.[ac]&&A>=B.day&&(await async function(game,e,t,n,r,s,i){const o=s.day,l=n[bk]?.recovery?.paid,d={}
let u=0
for(;s.heal?.[ac]&&u<5&&(!u||Date.now()-i<1200);){const n=s.heal.shift()
if(u++,!(n in r)||je(r[n])>=o)continue
const i=await game.files(g).get(n)
if(!i||i[aa]!==n||Te(i,e)||!Ue(i)){delete r[n]
continue}if(r[n]=o,l&&(l.ids?.[ab](n)||l.due?.[ab](n))&&J({time:l.time})>=o)continue
const f=(i.conditions||[]).map(c),{hp0:p,st0:h,newHp:m,newSt:y}=xe(i,2,1,$e(f),f[aX](e=>ve[bD](e)),{}),w={}
if(m>p&&(w.hp=m),y>h&&(w[aZ]=y),a(w)[ac]){await i[aI](w),t?.[aa]===n?s.table=i[ak]+" recovered "+(i.hp-p)+" Health and "+(i[aZ]-h)+" Stamina.":(s[c_]||=[])[bh](i[ak]+(i.hp>0?" recovered":" recovered some strength but is still down"))
const a=Ie(i,e)
p<=0&&i.hp>0&&"down"===a?.out&&![c7,"neutralized"][ab](i[am])&&(d[a[aS]]={out:null})}Ue(i)||delete r[n]}a(d)[ac]&&await game.currentState.update({people:d})}(game,D,j,v,L,B,f),H=!0)
const ie=B.rivals[ac]-B.ri
ie||H||B.recruited||!n(v[dl]||{})[aX](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dl]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[dd](a[bq])||a[bq]<1e4)continue
const o=[{day:l(r/1440),key:bI,beri:-1e4,entry:("Recruited one replacement at "+s+bO)[ar](0,300)},...a[c0]||[]]
await a[aI]({resource_beri:a[bq]-1e4,resource_ledger:o[ar](0,20)[aF](o[ar](20)[af](e=>e?.key&&!["shop",bI][ab](e.key))[ar](0,40))}),i[e]={...t,ready:t[c8]+1,missing:t.missing[ar](1),hiredAt:r}}t[dl]=i,n.recruited=s}(game,t,v,B),H=!0)
let oe=null
if(!ie&&!H)try{oe=await scripts.nextCanonEvent({...!M&&!C&&{island:B[aG]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
oe={tell_them:c(e&&e.message||e)}}const le=oe?await x(game,!0):w,ce={...le[cF]||{}}
if(!oe)return await le[aI]({marks:{...v,Wounded:L},jobs:{...ce,[ne]:B}}),W(ie?cR+ie+" rivals to go)":"")
delete ce[ne]
const de={...le[aW]||{},[ne]:{key:t,turn:y(game),day:A,n:B.n,open:(I&&I[cY]||[])[aF](B[cY]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
O&&delete de[aJ],T&&(de[aj]={...de[aj],done:!0}),await le[aI]({marks:de,jobs:ce})
const ue=!M&&!T&&ce[aw]?.[ck]&&de["Voyage underway"],fe=ao,pe=oe[bQ]||oe[b9]
return F((e=>e?.[ak]?e[ak]+" is the player. Omit every **"+e[ak]+"** line. Only NPCs may speak. ":"")(j)+"World update "+(C?"at sea":bX+(M?"the defeat":B[aG]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[di][b$](bU)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[b$](c5)+bO:"")+(oe[a8]?bU+oe[a8]:"")+(T?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":ue?(pe?" Finish the calendar step first.":"")+" Keep the clock still. "+fe:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B[c_]?.[ac]?"\nHidden from the player. Keep out of the story. "+B[c_][b$](c5)+bO:""),{done:!0,after:B[aG],facts:B[di],news:oe.news||[],unreported:(B[cY]||[]).map(e=>({id:e[0],deed:he(e[2]),day:e[1]})),next_call:pe||(ue?fe:null)})}const Re=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Ce=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Oe=(e,t)=>Ce({gap:cn},[Re(e,"#fcd34d","font-serif font-bold"),t?Re(t,dm,dn):null]),Pe=e=>Re(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Ae=(e,t,n,a)=>Ce({gap:cn,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[Re(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),Re(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?Re(n,"#3a2414","truncate text-xs italic"):null,a?Pe(a):null]),Ee=e=>!e?.[dp]?.gone&&e?.[dp],qe=(game,e)=>scripts.sailPlan({by:cg,ship:e,turn:y(game)})
function Le(e){const[t,a]=c(e[a9]||"")[b5]("|")
return[e[a_]||{turn:0},...n(e[aA]||{}),{turn:Number(t),key:bX+a+c1+t}].sort((e,t)=>t[cZ]-e[cZ])[0]}const Be=async game=>(await p(game))?.[a0]?.[bA]||[]
async function ze(game,e){const t=e?.[aW]||{},n=t[ne],a=Ee(t),r=await Be(game)
return[e?.[cF]?.[ne],t[aJ],a&&{key:a.key,turn:a[aT]},t[a_],Le(t)][bf](e=>e?.key&&e.key!==n?.key&&!(n?.[cZ]>e[cZ])&&r[ab](bp+e.key+bx))?.key}async function He(game,e,t){const n=await p(game)
null!==e[cy]&&f(aK),n||f("No player character to keep the answer on.")
const a=n[a0]||{},r=a[bA]||[],s=await x(game,!1),i=s?.[aW]||{},o=Ee(i)
if(e.sail){r[aX](t=>t[al](bp+e[an]+cI))&&f(aK)
const t=s?.[cF]?.[aw]?.[bG],n=t&&await qe(game,t)
e.sail.key===n?.key&&e.sail[dj]===n[dj]||f("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a_]
if(l&&r[ab](bp+l+bx)&&f(aV),c&&!e[bR]){const t=i[ne]
t?.key===c.key||t?.[cZ]>c[cZ]||!r[ab](bp+c.key+bx)||f(aV)
const n=Le(i);(n[cZ]<=c[cZ]||n.key!==e[an])&&f("Use the latest World Update card.")}if(o||e[bR]){const t=o?.key,n=r[bf](e=>e[al](bp+t+cI)),a=i[ne],s=Le(i);(e[bR]?!t||e[an]!==t||!o[c8]||null==o[aT]||n||a?.key===t||a?.[cZ]>o[aT]||s[cZ]>o[aT]:!t||s[cZ]<=o[aT]||e[an]!==s.key||n?.endsWith(bx)&&a?.key!==t)&&f("Use the current unanswered World Update card.")}await n[aI]({scene_state:{...a,card_marks:[...r[af](e=>!e[al](bp)),bp+e[an]+cI+t]}})}async function Ve(game,e,t){const n=await h(game),a=n[aB][bf](e=>bV===e[aS])?.[a3][bf](e=>bB===e[a2])?.text,r=await p(game)
r&&e[br]&&null===e[cy]&&a&&a===e[an]||f("Use the current finale's World Update card.")
const s=r[a0]||{},i=s[bA]||[],o=bP+a+cI
i[aX](e=>e[al](o))&&f("The finale's World Update was already answered."),await r[aI]({scene_state:{...s,card_marks:[...i[af](e=>!e[al](bP)),o+t]}})}const Ge={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Je=(e,t,n)=>({type:cz,props:{label:e,...n||{variant:c2}},on:{press:{action:bY,params:{choice:t}}}})
function Ke(e){if(!e)return[]
const t=Ge[e.choice]
return[Oe("Your season",null),Ce({gap:"xs"},e[br].map(([e,t])=>{return n=t,Ce({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[Re(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),Re(n,"#f1e6cf","flex-1 min-w-0 text-sm")])
var n})),Oe("Your standing",e[aP]+bd+e.of+". "+e.standing+bO),Oe("Seats above",e.seats[b$](" · ")),t?Oe(t[0]+("out"===e.choice?"":b0+e.offer),t[1]):e.offer?{type:dq,props:{align:dr},children:[Je("Accept: become "+e.offer,cA,{variant:ds,icon:"star"}),Je("Decline",cd),Je("Stay out of it","out")]}:Oe("No promotion this season",e.note)]}async function Qe(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cD]()||(a=await async function(game,e){const t=await G(game,e,await V(game,e,await(game=>I(game,cF,aw))(game)))
return t?bX+t:"world update day "+(J(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[ai]()[aY](/ /g,"-"),r=e=>String(e||"")[ai]()[b5](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[av]===a).map(e=>e[aS]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bO+(i?bU+i[ak]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[ak]+" out.":l?" Run World Update again with rival: "+l+bO:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[b$](bH)+bO:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bK]||[])[aX](e=>e[cm]&&e[aS]===s[ak]))throw new Error(s[ak]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bK]||[])n[cm]&&!t[ab](n[aS])&&t[bh](n[aS])
const a=(e[aB]||[])[bf](e=>cO===e[aS])
for(const e of a&&a[a3]||[])if(a1===e[cN]&&aR!==e[a2])for(const n of e[bl]||[]){const e=n.ref&&n.ref[aS]
e&&!t[ab](e)&&t[bh](e)}const r=e=>n[bf](t=>[t[ak],t[cu]][aX](t=>String(t||"")[ai]()===String(e)[ai]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[ar](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aF](o,[s])[af](Boolean).map(e=>e[bi]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[ak],level:c(s[bi]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(Te(s,r))return i(s[ak]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||De(r,await x(game)))return i(s[ak]+" cannot grow now. Continue the scene.")
if(s[bz]||["legend",c6,bc][ab](s[aN]))return i(s[ak]+" is a "+(s[bz]?"non-combatant":s[aN])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ah]||[])[aX](e=>e&&e[ag]==="grow:"+c(a)[cD]()[ai]())&&(s[bi]||1)>=l)return i(s[ak]+" is level "+s[bi]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await te(game,s,l,a,n)
if(d.skip)return i(d.skip)
const u=d.to>d.from
return{rival:s[ak],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cP:""),left_for_later:u?{skill_points:A(s)[a4].remaining,technique_points:A(s)[aD].remaining}:null,update_key:a,tell_them:u?s[ak]+" grew from level "+d.from+cl+d.to+cV+d.roll+"). Their points are spent; any left over stay for later.":s[ak]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dt]&&a[dt][ac])return async function(game,e){const t=await x(game,!0),n={...t[aW]},a=n[ne]||{},s=a[cY]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return Fe(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cR+he(e[2])+", Day "+e[1]+cP)[b$](c5)+bO:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=ae(i[bm](e=>e[2].map(o)))[ar](0,12),d=await game.files(g).getMany(l),u=new Map
l[cf]((e,t)=>{d[t]&&u.set(e,d[t])})
const f=await pe(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),u,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aI]({marks:{...n,[ne]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...Fe(f[ac]?f[b$](bU)+" Tell it in 1 to 2 sentences.":bM),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bO}}}(game,a[dt])
if(c(a.commend||"")[cD]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bL]||{}
if(!n||aL!==a[aM])return Fe("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ah]||[],s=r.map(e=>e&&e[cN])[bJ](aP)+1
if(r[ar](s)[aX](e=>e&&b1===e[cN]))return Fe(n[ak]+" was already commended this season. Nothing was changed.")
const i=2*(n[bi]||1),o=(a[b1]||0)+i,l=J(t),c=we(await ye(game),n[cQ])
return await n[aI]({service:c?ke(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aF]([{day:l,kind:b1,label:S(cK+e,80),transaction_key:"commend:"+l+cI+r[ac]}])}),Fe(cK+n[ak]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cD]())
const l=c(a[an]||"")[cD]()
if(l&&(/^(defeat|sea):/[bD](l)||!a[bt]?.[ac]))return Me(game,l,s)
const u=await h(game),f=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Ee(w?.[aW]),$=!l&&await ze(game,w),W=n(a).every(e=>null==e)
if(W&&(!b||b[c8])){const e=w?.[aW]?.[aj],t=e?.[an],n=$||t&&!e.done&&(await Be(game))[ab](bP+t+bx)&&t
if(n)return Me(game,n,s)
if(w?.[aW]?.[ne]?.[cZ]===y(game))return f(aO)}if(!l&&(a[bR]||a.defeat_id||b&&(null==b[aT]||b[aT]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:r},s){let i=Ee(t?.[aW])
if(!i?.id||(n||a)&&a!==i.id)return s("Use the current defeat. Run Do First.",az)
if(null!=i[aT])return s("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aX](e=>y(game)-t[cF]?.[e]?.n<=2))return s(bT,bT)
const o=De(e,t)
if(o)return s(o.text,o[bQ])
let l=""
if(!i[c8]){if(i.chosen&&!n&&(n=i.chosen,a=i.id,r=i.victor),!n)return s("Decide for the winners from motive and opportunity. Run Do First.",az)
const e=await scripts.restAndRecover({by:bR,defeat:n,defeat_id:a,...r&&{victor:r}})
if(!e[c8]||e.gone)return e
l=e[a8]+bU,i=(t=await x(game,!1))[aW][dp]}const c=await ze(game,t)
if(c){const e=ax+c+bO
return s(l+e+" When done, run Do First for the defeat card.",e)}const d=cc+i.id
return await F(game,dp,{...i,key:d,offered:y(game)}),{...s(l+"Show the World Update card. Leave the choice to the player."),defeat:i.result,update_key:d}}(game,u,w,a,f)
const U=w?.[aW]?.[a_],M=w?.[aW]?.[ne],C=U&&(await Be(game))[bf](e=>e[al](bp+U.key+cI))
if($)return{...f("Finish the approved update first.",ax+$+bO),update_key:$}
const E=await V(game,u,w?.[cF]?.[aw])
let q=w?.[aW]?.[aj]
if(a[br]&&!l){let n=""
if(!q?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return f(c(e&&e.message||e))}if(await be(game,a.order_failed),e[b9])return{...f(e[a8]),run_again:e[b9]}
if(n=e[a8]+bU,q=await T(game,aj),!q?.closed)return f(n+"The season is not closed yet.",au)
const t=await p(game)
if(t&&t[cQ]&&!["pirate",bc][ab](t[cQ]))return{...f(n+"The season is closed."),run_again:au}}if(null!=q[aT])return f("The finale's World Update choice was already offered.")
const r=await be(game,a.order_failed),s=v(await G(game,u,E)||b7),o="season:"+q.arc,l=u[aB][bf](e=>bV===e[aS])
if(!l)return f("Keep the Quest log open for the finale's choice.")
if(await F(game,aj,{...q,offered:y(game),island:s,update_key:o}),E?.[ck]&&E.port||u[aQ]?.from){await O(game)
const n=P(s),a=await T(game,aA)||{}
n&&n!==P(v(u[aQ]?.to||E?.destination))&&await F(game,aA,e([...t(a)[af](([e])=>e!==n)[ar](-11),[n,{key:o,turn:y(game)}]]))}const{line:h,politics:w}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bL]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ah]||[]
if(!r||!r[cQ]||bv===s[aM]||c[aX](e=>e&&e[ag]===o))return l
const u=await ye(game),f=we(u,r[cQ])
if(!f)return l
const h=c.map(e=>e&&e[cN])[bJ](aP)+1,y=await T(game,"Takedowns")||{},w=ae(c[ar](h)[af](e=>e&&"xp"===e[cN]&&/^Defeated /[bD](e[a2]||""))[bm](e=>(y[e[ag]]||{})[r[ak]]||[]))[ar](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[ar](0,4),$=await k(game,dg,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bs](e)]?{n:e,c:$[v[bs](e)],troop:!0}:null)[af](d)
let I=[]
if(ch===r[cQ]&&x[ac]){const e=await m(game).get({slug:f[ay][0],referenceId:f[ay][1],fileTypeSlug:ay})
I=(e&&e.roster||[]).map(e=>_(e.member))}const W=x[af](e=>((e,t,n,a,r)=>ch===e?n?/revolutionar/i[bD](t[ak]):r[ab](t[aa])||/^revolutionary-army$/[bD](t[aq]&&t[aq].slug||""):a(t,n))(r[cQ],e.c,e.troop,ce,I)),D=x[af](e=>!W[ab](e)),j=D.sort((e,t)=>fe(t.c,t.troop)-fe(e.c,e.troop))[0],U=aL===s[aM]?s.rung||0:-1,N=J(e),M=r[ak],R=r[bi]||1,C=((e,t)=>{const n=e&&e[bL]||{}
return!!t&&aL===n[aM]&&((e[bi]||1)>=10||(t[bN][n.rung||0]||[])[1]>=10)})(r,f),O={},P=D[bu]((e,t)=>e+(t.troop?1:t.c[bi]||1),0)
let A,E,q,L=null,B=null,z=""
if(W[ac]&&c[aX](e=>e&&aP===e[cN]&&/^Demoted/[bD](e[a2]||"")))A={rank:"",rung:0,gives:"",status:bv},E="Deserter: struck "+W[0].n,q="Deserter: "+M+da+W[0].n+" and is cast out of "+f.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",O[am]=b_
else if(W[ac])A=ke(f,i(0,U-1)),E=cL+A[aP]+": struck "+W[0].n,q=cL+A[aP]+b0+M+da+W[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=j?"for taking "+j.n:"",t=()=>{E=cB+A[aP]+(e?b0+e:""),q=cT+M+c9+A[aP]+bd+f.of+(e?cR+e+cP:"")+bO}
if(U<0){const e=function(e,t,n,a){const r=we(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bN][cf]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:ke(r,i)}(u,r[cQ],R,{seats:await _e(game,f,R,U)})
A=e||ke(f,0),t()}else{const a=(s[b1]||0)+P+(n?0:R),r=f[bN][U+1],i=r&&r[5]||0
L=await _e(game,f,R,U)
const o=r&&r[4]&&!L[ab](r[0]),l=r&&(r[1]>R?r[0]+ci+r[1]:o?cM+r[0]+db:a<i?"merit "+a+bd+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[ar](1)+bO:"The top of the ladder.",z||C?z?(A=ke(f,U,a),E="Kept rank: "+A[aP],q=M+" stays "+A[aP]+bd+f.of+(r?b0+l:"")+bO):(A=ke(f,U,a),B=r[0],E="Offered "+B+(e?b0+e:""),q="Offered: "+M+" may rise to "+B+bd+f.of+(e?cR+e+cP:"")+"; the card holds the choice."):(A=ke(f,U+1,a-i),t())}}const H=aL===A[aM]?f[bN][A.rung][2]:0
let V=!1
if(H){const e={day:N,key:o,beri:H,entry:S(f.payWord+bH+A[aP]+bd+f.of+b0+M,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(V=!(!n||se[bD](n[cu]||"")||u.ladders[aX](e=>e[ay][1]===n[aa])),V)await n[aI]({resource_beri:(n[bq]||0)+H,resource_ledger:[e,...n[c0]||[]][ar](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
O.wealth={...t,amount:(t.amount||0)+H,ledger:[e,...t.ledger||[]][ar](0,20)}}q+=bU+f.payWord+bU+re(H)+" Beri"+(V?bZ:"")+bC}if(await r[aI]({...O,service:A,advancement_history:c[aF]([{day:N,kind:aP,label:S(E,80),transaction_key:o}])}),C&&await F(game,b2,B?{key:t,rank:B}:null),!C||aL!==A[aM])return{line:q,politics:null}
const G=c[ar](h)[aX](e=>e&&b1===e[cN]),K=((e,t,n)=>e[bN][ar](t+1)[af](e=>e[4]).map(e=>e[0]+b0+e[4].map(e=>e[0])[b$](bH)+(n[ab](e[0])?" (a seat is open)":"")))(f,A.rung,L||await _e(game,f,R,A.rung))
return{line:q,politics:{key:t,of:f.of,rank:A[aP],standing:A.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",W[ac]?"Struck "+W[0].n+", one of their own":D[ac]?S(D.map(e=>e.n)[b$](bH),60)+" (merit +"+P+cP:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+R+cP)+(G?"; commended":"")],[f.payWord,H?re(H)+" Beri"+(V?bZ:""):"None"]],seats:K[ac]?K:["None: every rung above is earned with merit."]}}}(game,u,o,r,q[aS])
h&&(n+=h+bU)
const{name:b,...$}=l
return await game.currentState.update({trackers:{"Quest log":{...$,fields:[...$[a3][af](e=>bB!==e[a2]),{kind:"text",label:bB,text:o,hidden:!0}]}}}),{season:q[aS],island:s,update_key:o,answer:null,...h?{rank:h}:{},...w?{politics:w}:{},tell_them:n+"The card asks the player whether to update the world after the finale. Say in one line that "+q[aS]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."}}const L=u&&u[a$]&&u[a$].file,B=!!E||!(!L||![bG,ba][ab](L[av]))||!u[a$]&&!!u[aQ],z=!!E&&!!a[aG]&&(H(v(a[aG]))||[E.chart?.[aS],E[bG],!u[aQ]&&u[a$]?.[aS]][ab](v(a[aG]))),K=E?.[ck]&&U?.key==="sea:"+J(u)+cI+E[cZ]
let Q=null
if(!l&&!E&&B&&a[c3]&&(!a[aG]||z)){const e=await N(game,u)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[b8]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[ak]||H(n[ak])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[ak],r=t&&!!((e,t)=>{const n=j(e)
return n[bf](e=>e.ref?.[ad]===t[aa])||n[bf](e=>!e.ref?.[ad]&&[t[ak],t[cu]][aX](t=>String(t)[ai]()===String(e.ref?.[aS])[ai]()))})(D(u),t)
if(a)Q=a
else if(t&&!r){const e=await R(game,w?.[aW]||{},u[aB]),t=v(e?.[cJ]?.[bf](e=>cx!==e[aM])?.[a$]||"")
t&&!H(t)&&(Q=t)}}if(!l&&(K||B&&a[c3]&&!Q&&(!a[aG]||z))){if(!E)return f("A night at sea without an active voyage offers no update. Play the scene.")
if(K&&!C&&M?.key!==U.key){const e=await qe(game,E[bG])
if(e[cg]&&e.now===U.at&&w[aW]["Sailing card"]?.endsWith("|"+e.key))return f("Use the sailing card for today's choice.")}const e=E?.[ck]&&!De(u,w)?ao:az
return f("Keep the clock still. "+e,e)}if(!l&&q)return f(aH)
if(!l&&!E&&H(v(a[aG]||u[a$]?.[aS]||u[aQ]?.from)))return f("A sea is not a departure port. Run Do First.")
if(!(l||a[aG]||a[c3]||B)){const e="night:"+c(L?.[ad]||L?.slug||u[a$]?.[aS]||"here")[ai]()[ar](0,90)+"@",t=W&&w?.[cF]?.[cS]?.applied?.[bf](e=>/^night:/[bD](e.note)),n=parseInt(w?.[aW]?.[a9])
if(!t||!t.note[al](e)||!(t.said>y(game)-4)||M?.[cZ]>t.said||n>t.said&&n<y(game))return f("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const X=a[aG]&&!z?S(v(a[aG]),80):null
if(!l&&E&&(E.unverified||!E.port))return f("Verify the ship and departure port first.")
const ee=X||Q||(B?await G(game,u,E):u[a$]&&u[a$][aS]||"this place")
if(!ee)return f("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ie=a[bt]?a[bt][ar](0,4):null,oe=!l&&!0===a[c3]&&!X,le=a[bt]&&a[bt][ac]>4?" Only the first 4 reputation entries were written.":""
let de=a[an]||bX+ee+c1+y(game),ue=!1
const me=async()=>{const e=await R(game,w?.[aW]||{},u[aB])
return"active"===e?.[aM]&&e[cJ]?.[ac]&&e[cJ].every(e=>cx===e[aM])&&f(aH,au)}
if(oe){const e=De(u,w),t=e?f(e.text,e[bQ]):await me()
if(t)return t
ue=await async function(game,e){return await T(game,a9)===e[ar](0,160)||(await F(game,a9,e[ar](0,160)),!1)}(game,y(game)+"|"+ee)}else if(!l){const n=w?.[aW]||{}
await O(game)
const a=P(ee),r=u[a$]&&u[a$][aS],s=E?.port||!u[a$]&&u[aQ]?.from
if(X&&s&&P(s)!==a)return f("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cF]&&w[cF]["Sail plan"],o=!u[aQ]&&!B&&r&&P(r)===a
if(u[aQ]&&P(u[aQ].from)===a&&P(u[aQ].to)===a||o||!u[aQ]&&(u[aB][aX](e=>"Sail confirmation"===e[aS])||i&&i.time===u.time&&(i.from===r||P(i.from)===a)))return f("Finish the departure or Set sail choice first.")
const l=await me()
if(l)return l
const c=n[bk]&&n[bk].departureVisit,p=c&&P(c[a$])===a?c[cZ]:null,h=n[aA]||{},m=Object.hasOwn(h,a)?h[a]:null
if(ue=d(m&&(null===p||p<=m[cZ])),ue)de=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[ar](-11)
await F(game,aA,e([...n,[a,{key:de,turn:y(game)}]]))}}const ge=u&&u[aB]||[]
let ve=null
if(ie&&ie[ac]){const e=await Z(game,u)
if(e){const t=await m(game).getMany(ie.map(e=>e[ay])),n=[],a=[]
let r=!1
const s={slug:e[cu],referenceId:e[aa],fileTypeSlug:ay},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ie[ac];o++){const l=t[o],c=ie[o]
if(!l){a[bh](c[ay])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[b8]||[],u={faction:s,stance:c[c$],note:(c.why||"What the crew did on "+ee)[ar](0,120),since_turn:y(game),last_shift_turn:y(game)},f=d[bf](e=>i(e[ay]))
f&&f[c$]===u[c$]&&f.note===u.note||await l[aI]({relations:We(game,d,f,u)}),n[bh](l[ak]+bU+c[c$])}ve=(n[ac]?"Toward "+e[ak]+b0+n[b$](bH)+bO:"")+(a[ac]?" Not found as Factions: "+a[b$](bH)+bO:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else ve="No reputation written: Party names no Player faction with a file."}if(l||ue)return{...f(ve||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:de,reputation:ve}
const Se=(oe?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+ee+bO)+(ve?bU+ve:"")+le,$e=[],xe=[]
if(!oe){const e=ge[bf](e=>"Guests aboard"===e[aS])?.[a3]?.[bf](e=>a1===e[cN]&&"Guests"===e[a2]),t=P(ee),n=Y({trackers:ge})[af](e=>e[a3]?.[aX](e=>"Until"===e[a2]))
for(const a of(e?.[bl]||[])[aF](n)){const e=a?.ref?.[aS]
if(!e)continue
const n=e=>c(a[a3]?.[bf](t=>t[a2]===e)?.text||"")[cD](),r=n("Until"),s=n("Plans")
!r||!t||P(r)!==t||s&&"staying"!==s[ai]()||xe[bh]({name:e,until:r}),$e[bh]({name:e,why:s||n("Reason")||"Aboard"})}}const Ie=xe[ac]?bU+xe.map(e=>e[aS])[b$](bH)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",je=E?.[ck]&&await qe(game,E[bG])
return{night:!0===oe,island:ee,update_key:de,answer:null,staying:$e,reached:xe,leaving:[],asked:null,reputation:ve,...je?.[cg]&&{sail:je},tell_them:Se+Ie+(je?.[cg]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},run:async(e,{game})=>e[bI]?scripts.sceneBonds({by:bI,request:r(e[bI])}):async function(game,e,t,n){const a=await n()
if(a[b9]||a.done&&a[an]||Object[cU](t||{})[aX](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bO+s,o=game.currentTurn,l=await x(game,!0),c=l[aW]?.["Bare runs"],d=c?.t===o?c.s:{},u=d[b3]===i,f="Same answer as before. "+(a[bQ]||"Play the scene.")
if(d[b3]===i+"!")throw new Error(f)
return await l[aI]({marks:{...l[aW],"Bare runs":{t:o,s:{...d,[e]:i+(u?"!":"")}}}}),u?{...a,tell_them:f}:a}(game,b3,e,async()=>{const t=await async function(game){const e=await T(game,b2)
if(!e)return""
const t=await p(game),n=t&&t[a0]||{},a=n[bA]||[],r=b4+e.key+cI,s=a[bf](e=>e[al](r))
if(!s)return""
await F(game,b2,null)
const i=s[ar](r[ac]),o=t[bL]||{},l=t[ah]||[],c=b4+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[al](b4))}},u=we(await ye(game),t[cQ]),f=o.rung||0,m=u&&u[bN][f+1],y=t[ak],w=t[bi]||1
if(!u||aL!==o[aM]||l[aX](e=>e&&e[ag]===c))return await t[aI](d),""
let g,k,_=o
if(cA===i){const t=m&&m[5]||0,n=o[b1]||0,a=m&&m[0]===e[aP]?m[1]>w?m[0]+ci+m[1]:m[4]&&!(await _e(game,u,w,f))[ab](m[0])?cM+m[0]+db:n<t?"merit "+n+bd+t:"":"the rank changed"
a?(g="Lapsed: "+e[aP],k=y+"'s promotion to "+e[aP]+" lapsed: "+a+". Nothing changed."):(_=ke(u,f+1,n-t),g=cB+_[aP]+": accepted",k=cT+y+" accepts "+_[aP]+bd+u.of+bC)}else cd===i?(g="Declined "+e[aP],k=y+" declined the promotion to "+e[aP]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aP],k=y+" stays out of it this season: no promotion.")
return await t[aI]({...d,service:_,advancement_history:l[aF]([{day:J(await h(game)),kind:bY,label:S(g,80),transaction_key:c}])}),k}(game),n=await Qe(e,game)
return t?{...n,tell_them:t+(n[a8]?bU+n[a8]:"")}:n}),card(e){if(!(e[aG]||e[bR]&&e[an]))return null
const t=null!==e[cy],n=c4===e[cy]
return a=e[bR]?Ae("After defeat","The world moves on",t?null:bS,n?"Extra":null):Ae(e[br]?aj:e[c3]?"Overnight":"Between islands",e[br]||(e[c3]?"A night on ":"Leaving ")+e[aG],e[br]?"Update the world after the finale?":e[c3]?bS:bF+e[aG]+"?",n?"Extra":null),r=[...Ke(e[bY]),!t&&Re("Bounties, factions and rivals move. It takes one turn.",dm,dn),t&&Oe(n?"World update: next turn":e[br]?du:cj),!t&&{type:dq,props:{align:dr},children:[{type:cz,props:{label:e[bR]?"Update the world":bF+e[aG],variant:ds,icon:"compass"},on:{press:{action:c4}}},{type:cz,props:{variant:c2,...e.sail?e.sail[dj]?{label:"Back to the helm",turn:ao}:{label:"Skip and sail on",turn:"Continue"}:{label:e[br]?du:cj}},on:{press:{action:e.sail?"resume":e[br]?"deferSeason":cC}}}]}][af](d),Ce({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aF](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await He(game,t,cC),{...t,answer:cC,tell_them:t.sail?.[dj]?ao:az})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[cy])throw new Error(aK)
return await(t[br]?Ve:He)(game,t,c4),{...t,answer:c4,tell_them:t[br]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[an]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[bY],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[a0]||{},s=r[bA]||[],i=a[ah]||[],o=b4+n.key+cI,l=i[af](e=>e&&aP===e[cN]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[bf](e=>e[al](o)),d=i[bf](e=>e&&e[ag]===b4+n.key)
return c||d?{...t,politics:{...n,choice:c?c[ar](o[ac]):{D:cd,S:"out"}[d[a2][0]]||cA}}:(await a[aI]({scene_state:{...r,card_marks:s[aF](o+e)}}),{...t,politics:{...n,choice:e}})}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Ve(game,t,cC),{...t,answer:cC,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[cy])throw new Error(aK)
return await He(game,t,cC),{...t,answer:cC,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

