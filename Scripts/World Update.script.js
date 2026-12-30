// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="advancement_history",ai="Run World Update with season true.",aj="Season finale",ak="update_key",al="toLowerCase",am="$name",an="startsWith",ao="operationAvailability",ap="Run Sail with progress true.",aq="specialization",ar="primaryFaction",au="slice",av="fileTypeSlug",aw="Sail voyage",ax="Run World Update with update_key ",ay="faction",az="Run Do First.",aA="World departures",aB="trackers",aC="core_power",aD="island",aE="technique",aF="ultimate_slot",aG="concat",aH="Use the finale's World Update choice for this departure.",aI="update",aJ="Defeat update",aK="Already answered.",aL="serving",aM="offered",aN="status",aO="threat_rank",aP="This world update is already done. Play on.",aQ="rank",aR="travel",aS="Player faction",aT="name",aU="some",aV="max_stamina",aW="Finish the approved World Update first.",aX="marks",aY="replace",aZ="stamina",a$="place",a_="Sea offer",a0="scene_state",a1="records",a2="label",a3="fields",a4="skill",a5="attributes",a6="techniques",a7="character",a8="tell_them",a9="World offer",ba="politics",bb="ship-compartment",bc="dead",bd="civilian",bf=" of ",bg="find",bh="string",bi="push",bj="level",bk="master",bl="Scene cast",bm="entries",bn="flatMap",bo="finale:",bp="npc_type",bq="relationships",br="wu:",bs="resource_beri",bt="season",bu="indexOf",bv="reputation",bw="reduce",bx="deserter",bz="vital_status",bA=":yes",bB="noncombatant",bC="card_marks",bD="Finale offer",bE=". Tell it in 1 sentence.",bF="test",bG="skills",bH="Update the world after ",bI="ship",bJ=", ",bK="recruit",bL="lastIndexOf",bM="people",bN="service",bO="No bounty was raised.",bP="rungs",bQ=".",bR="next_call",bS="defeat",bT="Update the world now?",bU="Run Fight.",bV="pol:",bW=" ",bX="Quest log",bY="number",bZ="after ",b$=" to the crew purse",b_="join",b0="defected",b1=": ",b2="merit",b3="Politics",b4="worldUpdate",b5="split",b6="max_hp",b7="the last island",b8="relations",b9="run_again",ca="upgrade_cost",cb="soldier",cc="defeat:",cd="decline",cf="forEach",cg="eligible",ch="revolutionary",ci=" needs level ",cj="Not this time",ck="started",cl=" to ",cm="isPlayer",cn="none",co="normal",cp="maximum_core_power",cq="flunky",cr="summon",cs="bounty",ct=" (Day ",cu="$slug",cv=":",cw="Season order",cx="fast-healing",cy="played",cz="answer",cA="Button",cB="accept",cC="Promoted to ",cD="no",cE="trim",cF="dawn island",cG="jobs",cH="flaw_files",cI="deeds",cJ="episodes",cK="Commended: ",cL="Demoted to ",cM="no seat of ",cN="kind",cO="Party",cP=")",cQ="side",cR=" (",cS="Recovery",cT="Promoted: ",cU="values",cV=" (rolled ",cW="refused",cX="npc",cY="open",cZ="turn",c$="stance",c_="recovered",c0="resource_ledger",c1=" at turn ",c2="secondary",c3="night",c4="yes",c5="; ",c6="crew",c7="captured",c8="ready",c9=" is now ",da=" struck ",db=" is free",dc="Faction",dd="isSafeInteger",df="max_health",dg="Monster",dh="names",di="facts",dj="manual",dk="hostile",dl="Reserves",dm="#d9c9a3",dn="text-sm",dp="Defeat",dq="Actions",dr="stretch",ds="default",dt="reported",du="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,u=e=>new Set(e),f=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(dc),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bh==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cE](),n=/#[0-9a-f]{6,}$/i[bF](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bF](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bF](t)?t[aY](/#[0-9a-f]+$/i,"")[b5]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[b_](bW):e},S=(e,t)=>{const n=String(e??"")[aY](/\s+/g,bW)[cE]()
return n[ac]>t?n[au](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},T=(game,e)=>I(game,aX,e),W=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aX]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aI]({[e]:r})}(game,aX,e,t),F=e=>a1===e[cN]&&"Vessel"===e[a2],D=e=>e[aB][bg](e=>"On Ship"===e[aT]),j=e=>e?.[a3]?.[bg](F)?.[bm]||[],U=e=>[bI,bb][ab](e[a$]?.file?.[av]),N=async(game,e)=>{const t=e[a$]?.file
return U(e)?bI===t[av]?t:(await game.files("Ship Compartment").get(t))?.ship:null},M=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function R(game,e,t){const n=e&&e.Season,a=((t||[])[bg](e=>bX===e[aT])||{})[a3]||[],r=n&&n[aT]?n[aT]:String((a[bg](e=>"Current season"===e[a2])||{}).text||"")[cE]()
return!r||/^not set$/i[bF](r)?null:game.files("Arc").get(r)}let C={}
async function O(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return C=t?JSON.parse(t[1]):{},C}function P(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[al]().normalize("NFD")[aY](/[\u0300-\u036f'’"]/g,"")[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aY](/^-|-$/g,""))(e)
return C[t]||t})(t),a=bh==typeof n?n[aY](/-/g,bW):t[al]()
return["goa kingdom",cF,"foosha village","grey terminal","mt colubo"][ab](a)?cF:Object.hasOwn(w,a)?w[a]:a}function A(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[a4]||{},technique:t[aE]||{},ultimate:t.ultimate||{}}}const E=e=>null==e?null:bh==typeof e?e:e[ad]||e.slug||null,q=(e,t)=>(e?.innate?.[bG]||[])[af](e=>{return a=t,E((n=e)[a4])===E(a[a4])&&(n[aq]||"")===(a[aq]||"")
var n,a})[bw]((e,t)=>e+(t[aQ]||1),0),L=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[ca]||0):0,B=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function z(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aT]?.[al]()===t[aT][al]()}const H=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bF](e)
async function V(game,e,t){if(!t)return null
const n=t.chart,a=e[a$]?.file,r={unverified:!0}
if([bI,bb][ab](a?.[av])){if(!t[ck]||!t[bI]||!a[ad])return r
const e=bI===a[av]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bI]))?.$referenceId?t:r}return e[aR]?v(e[aR].from)===t[bI]?t:null:"location"!==a?.[av]?null:n&&!n.deck&&e[a$][aT]===n[aT]&&n.ref&&n.ref===a[ad]?t:H(e[a$][aT])?r:null}const G=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aR]&&e[aR].from)return v(e[aR].from)
if(e[a$]&&!U(e))return e[a$][aT]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aX]?.["Lost ships"]||{},a=t?.[cG]?.[aw]?.[bI]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[am]||""})(game,e,n),r=j(D(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aT])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cU]()],i=s[1]?s[af](await async function(game,e){const t=e[aB][bg](e=>cO===e[aT])?.[a3][bg](e=>aS===e[a2])?.[bm]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aT])
return Object.assign(e=>M(e.captain,n)||M(e[ay],t?a:n?.[ar]),{r:t,pf:a,pc:n})}(game,e)):s
return 1==i[ac]?i[0][am]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await T(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[au](s[bL](cl)+4)[cE]())||null
const i=r&&a[a[ac]-1],o=i?i[aY](/^day\s+\d+\s*/i,""):""
return o[ab](cl)&&v(o[au](0,o[bL](cl))[cE]())||null}(game,e),J=e=>Number[dd](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[a2]||e.time)||""))||[0,0])[1])
function K(e){const t=[]
for(const n of e[bM]||[])n[cm]&&!t[ab](n[aT])&&t[bi](n[aT])
for(const n of Y(e)){const e=n.ref&&n.ref[aT]
e&&!t[ab](e)&&t[bi](e)}return t}const Q=e=>e[aB]?.[bg](e=>cO===e[aT]),Y=e=>Q(e)?.[a3][bn](e=>a1===e[cN]&&aS!==e[a2]&&e[bm]||[])||[],X=e=>Q(e)?.[a3][bg](e=>a1===e[cN]&&aS===e[a2])?.[bm]?.[0]
async function Z(game,e,t){const n=X(e),a=n?.ref,r=a?.[ad]||a?.[aT],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aT]!==s[am]){const{name:t,...r}=Q(e)
r[a3]=r[a3].map(e=>e[bm]?.[ab](n)?{...e,entries:e[bm].map(e=>e===n?{...e,ref:{...a,name:s[am]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function ee(e,t,n){if(!t||t[aa]!==X(n)?.ref?.[ad]||t[aN]&&"active"!==t[aN]||!e[aa]||ue(e)||aL===e[bN]?.[aN]||Te(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[ao])&&r.every(e=>s(e[aN]))}async function te(game,e,t,n,a,f){const p="grow:"+c(n)[cE]()[al](),h=e[ah]||[],m=h[bg](e=>e&&e[ag]===p)
if(m)return{skip:e[am]+" already resolved this world update ("+m[a2]+"). Nothing changed."}
const y=e[bj]||1,w=y<t?await game.roll("1d4",{reason:e[am]+" growth",show:cn}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...f||{},advancement_history:[...h,{kind:bj,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cV+w.total+cP:""),transaction_key:p}]}
if(k>y){const t={$type:a7,name:e[am],level:y,npc_type:e[bp],attributes:e[a5],skills:e[bG],techniques:e[a6],flaws:e.flaws,hp:e.hp,stamina:e[aZ],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e[cH],innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),u="monster"===c.$type
delete c.$type
const f=(e,t)=>{if(!t)return null
const n=e||{}
return n[bh==typeof t?t:t[ad]]||n[bh==typeof t?t:t.slug]||null},p=e=>f(a[a4],e),h=e=>f(a[aE],e),m=c[bj]||1,y=c[bp]||co,w=i(1,o(30,t)),g=n||y,k={name:c[aT],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bj]=w,c[bp]=g
const _=e=>{const t=h(e[aE])
return t?(t.technique_level||0)-(t[aC]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aC]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[a4])
if(!e)return null
t+=L(e,i(1,n[aQ]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aE])
return d(t)&&(cn===t.core||t.mode&&aE!==t.mode)},$=e=>{const t=h(e[aE])
if(S(e))return e[aC]
const n=v(t)
return null!=n?n:o(23,t&&bY==typeof t[cp]?t[cp]:23)}
if((()=>{for(const e of c[a6]||[]){const t=v(h(e[aE]))
null!=t&&(e[aC]=t)}})(),u){for(const e of c[a6]||[]){const t=_(e)
if(null==t){k[cW][bi]("no Technique file for a row")
continue}const n=(e[aF]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aC]&&(e[aC]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,T=(c.flaws||[])[bw]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aG](e?.flaws||[],a)
return a[aU](e=>((e,t,n)=>E(t.flaw)===E(n.flaw)&&((t[aq]||"")===(n[aq]||"")||!(t[aq]&&n[aq])&&new Set(e[af](e=>E(e.flaw)===E(t.flaw)&&e[aq]).map(e=>e[aq])).size<2))(r,e,n))?0:L(t,Math.max(1,n[aQ]||1),0)})(c,(n=t.flaw,f(a.flaw,n)||(c[cH]||[])[bg](e=>E(e.flaw)===E(t.flaw))||{}),t)
var n},0),W=c.race_mods||{},F=e=>(W.race?.[e]||0)+(W.subrace?.[e]||0),D=F("skillPointBonus"),j=()=>{return e=w,(bk===(t=g)?25+7*(e-1):[cb,cq,cr][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,T)+D
var e,t},U=()=>(c[bG]||[])[bw]((e,t)=>e+L(p(t[a4])||{},t[aQ],q(c,t)),0),N=(e,t=c[bG])=>(t||[])[bw]((t,n)=>t+((p(n[a4])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bw]((e,t)=>e+t.initial+i(0,n[aQ]-1)*t.per_rank,0),0),M=()=>c[a6]||[],R=["strength","agility","mind","spirit","guts"],C={...c[a5]||{}},O=R[bw]((e,t)=>e+(C[t]||0),0)
if(O>x)k[cW][bi]("attributes over budget ("+O+"/"+x+"): unchanged")
else if(O>0){const e={}
for(const t of R)e[t]=(C[t]||0)/O
for(const t of R)C[t]=i(C[t]||0,o(I,l(e[t]*x)))
let t=x-R[bw]((e,t)=>e+C[t],0)
for(;t>0;){const n=R[af](e=>C[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-C[n]-(e[t]*x-C[t])||R[bu](t)-R[bu](n)),C[n[0]]++,t--}c[a5]=C}for(let e=!0;e;){e=!1
const t=(c[bG]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aQ]-e.k[aQ]||e.i-t.i)
for(const{k:n}of t){const t=p(n[a4])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aQ]+q(c,n)+1>B(t,w)||(t[ca]||0)<=0||j()-U()<t[ca]||(n[aQ]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bk===t?l+2+(e-1):[cb,"swarm",cr][ab](t)?6+2*n+3*a+3*r+4*s:cq===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-M()[bw]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aF]>0?i(0,n-(5*t[aF]+3)):n)},0),A=()=>M()[af](e=>!(e[aF]>0||null==b(e)||S(e))),z=(e,t)=>e[aC]+1<=$(e)&&b(e)+1<=t
for(;;){const e=A()[af](e=>b(e)<w&&z(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||M()[bu](e)-M()[bu](t)),e[0][aC]++}const H=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of H)P()>=1&&z(t,w+3)&&(t[aC]++,e=!0)}for(const e of M()[af](e=>e[aF]>0&&null!=b(e)))for(;z(e,w+3)&&!((b(e)+1>5*e[aF]+3?1:0)>P());)e[aC]++
P()<0&&k[cW][bi]("technique points overspent before build-up ("+P()+cP)
for(const e of M()){const t=b(e)
null!=t&&t>w+3&&k[cW][bi]("a Technique at "+t+" is above level + 3")}const V=c.stat_mods||{},G=t=>N(t)-N(t,e[bG]||[]),J=c[a5]||{},K=cq===g?15:Math.ceil((50+5*J.strength+10*J.guts+10*w+(V[df]||0)+G(df))*(bk===g?2:[cb,cr][ab](g)?.5:1))+F("healthBonus"),Q=(8+2*J.spirit+2*J.mind+4*w+(V[aV]||0)+G(aV))*(bk===g?2:1)+F("staminaBonus")
return bY==typeof e.hp&&(c.hp=K),bY==typeof e[aZ]&&(c[aZ]=Q),k.attributes_left=x-R[bw]((e,t)=>e+((c[a5]||{})[t]||0),0),k.skill_left=j()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-M()[af](e=>e[aF]>0)[ac]),k[b6]=K,k[aV]=Q,{sheet:c,report:k}}(s(r(t)),k,e[bp],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a6],aE),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[cf]((e,t)=>{e&&(r[aE][n[t]]=e)})
const s=a[bn](e=>e&&"boost"===e.core?t(e.skill_grants,a4):[]),i=[...u(t(e[bG],a4)[aG](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[cf]((e,t)=>{e&&(r[a4][i[t]]=e)}),r}(game,t))
_[bj]=k
for(const e of[a5,bG,a6])null!=n[e]&&(_[e]=n[e])
e.hp>=e[b6]&&null!=n.hp&&(_.hp=n.hp),e[aZ]>=e[aV]&&null!=n[aZ]&&(_[aZ]=n[aZ])}return await e[aI](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ne="World update",ae=e=>e[af]((t,n)=>t&&e[bu](t)===n),re=e=>c(e)[aY](/\B(?=(\d{3})+$)/g,","),se=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,ie=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,oe=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],le={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},ce=(e,t)=>t?ie[bF](e[am]+bW+(e.keywords||[])[b_](bW))&&!/neo[ -]marine/i[bF](e[am]):(e=>[e[ar],e[ay]][aG](e.factionTies||[])[aU](e=>se[bF](e?.slug||(bh==typeof e?e[b5]("#")[0]:""))))(e),de=(e,t)=>le[t?e[bp]:e[aO]]||.2,ue=e=>["marine","cipher-pol"][ab](e[cQ])&&bx!==(e[bN]||{})[aN],fe=(e,t)=>i(1e6*(oe[bg](([t])=>(e[bj]||1)>=t)||[0,1])[1]*de(e,t),t?0:e[cs]||0)
async function pe(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,u]of a.got){const f=t.get(u||n)||t.get(n)
if(!f||u&&f[aa]!==u||ue(f))continue
const p=r.get(f[aa])||{c:f,to:f[cs]||0,rows:[]},h=p.to
if([...f[ah]||[],...p.rows][aU](e=>e?.[ag]===o))continue
const m=h<=1e3&&f.effective_flaws?.[aU](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][bg](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bi]({day:a.day,kind:cs,label:S("Bounty "+re(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(f[aa],p),d&&i[bi](f[am]+" defeated "+c),e[bi](f[am]+bW+re(y)+" Beri for beating "+c+cR+(y===h?"no higher":h?"raised from "+re(h):"a first bounty")+(m?", taken for a pet)":cP)))}e[ac]&&s[bi]("WANTED: "+e[b_](c5)+". "+a.why+ct+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[b_](". ")+ct+a.day+cP,i:[a[aD]]}])}for(const{c:e,to:t,rows:n}of r[cU]()){const r=a.get(e[aa])
await e[aI]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ah]||[])[aG](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cU]())await e[aI](t)
return s}const he=e=>e.map(e=>e[0]+" beating "+e[2])[b_](bJ)
async function me(game,e,n,a,r,s,i){const o=r[cI]
s||(s=o[bM][ac]?(await game.files(g).getMany(o[bM])).filter(d).map(e=>({n:e[am],c:e})):[],i=o[ay]&&await m(game).get(o[ay]))
const l=o.need.splice(0,20),c=new Map(s.map(e=>[e.n,e.c])),f=l[af](e=>!c.has(e))
f[ac]&&(await game.files(g).getMany(f)).forEach((e,t)=>c.set(f[t],e))
const p=l[af](e=>!c.get(e)),h=await k(game,dg,p)
for(const e of l){const t=!c.get(e),n=c.get(e)||h[p[bu](e)]
n&&o.foes[bi]([e,{n:e,w:fe(n,t),law:ce(n,t),major:n[cs]>0||bk===n[bp]||!t&&de(n)>.2&&c6!==n[aO]}])}if(o.need[ac])return
const y=o.members.splice(0,10),w=new Map,v=new Map,S=u(),$=u(),x=y[af](e=>e!==n[aa]),I=await k(game,g,x)
for(const t of y[ab](n[aa])?[n,...I]:I)t&&(w.set(t[am],t),y[ab](t[aa])&&ee(t,i,e)&&(_(t[ar])||v.set(t[aa],{c:t,edit:{primaryFaction:{slug:i[cu],referenceId:i[aa],fileTypeSlug:ay}}}),se[bF](i[cu])||$.add(t[am]),_(t[ar])&&_(t[ar])!==i[aa]||!/\bpirates$/i[bF](i[am])&&!/\bpirate crew\b/i[bF](i.description||"")||S.add(t[am])))
if(o.fights[ac]){const i=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:f}=o,p=new Map(o.foes),h=K(a),m=u(o.crewIds||[e[aa]])
for(const e of r[cU]())m.add(e[aa])
const y=e=>(e.learned||[])[aG](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bF](e),v=u([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&cX===e[av]?cX:a7,n=_(e)
!n||v.has(n)||S[t][ac]>=(cX===t?4:6)||(v.add(n),S[t][bi](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aU](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[bq]||[])t&&!h[ab](t[aT])&&c[aU](e=>y(t)[aU](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bM]||[])!e[cm]&&e.file&&[a7,cX][ab](e.file[av])&&!h[ab](e[aT])&&$(e.file)
const x=(await k(game,g,S[a7]))[aG](await k(game,"NPC",S[cX])),I=n.map(e=>e.c)[aG](x)[af](e=>e&&!m.has(e[aa])&&ce(e)&&bc!==e[bz]),T=e=>!e[aO]||["grunt",bd][ab](e[aO]),W=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aT]),F=[],D=[]
for(const e of c){const n=t(f[e.key]||{})[af](([e])=>{return r.has(e)&&!ue(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cQ]&&!t[cs]&&b0!==t[ao]&&se[bF](b(t[ar]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bd!==r.get(e)[cQ]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[dh][aU](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[dh][ab](t[am])?[]:(t[bq]||[])[af](e=>e&&W(e)),a=t=>w(t,e.day)&&/: saw them fight/[bF](t),r=n[bn](y)[af](a)
return r[ac]&&(!e.ambiguous||t[bq][aU](t=>e[dh][ab](t[aT])&&y(t)[aU](e=>a(e)&&r[aU](t=>t[b5](cv)[0]===e[b5](cv)[0]))))&&!n[aU](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>T(e)-T(t))[0],l=o&&T(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?F[bi]({...c,why:"The crew fought Marine or Government forces"}):o?F[bi]({...c,why:o[am]+" saw the fight"}):n[aU](e=>e[3])&&D[bi](c)}return{deeds:F,open:D}}(game,n,s,e,w,S,$,o,a.Watched)
if(o.law)for(const e of[cI,cY])i[e]=i[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[am])}))[af](e=>e.got[ac])
const l=await pe(i[cI].map(e=>({...e,island:r[aD]})),w,a,v)
r[di][bi](...l)
for(const e of i[cY]){const t=r[cY][bg](t=>t[0]===e.id)
t?t[2][bi](...e.got):r[cY][bi]([e.id,e.day,e.got,r[aD]])}}else await pe([],w,a,v)
if(!o.members[ac]){for(const[e,t,n]of r[cY])r[di][bi]("Unreported: "+he(n)+ct+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!o.fights[ac]||r[cY][ac]||r[di][aU](e=>e[an]("WANTED:"))||r[di][bi](bO),delete r[cI]}}async function ye(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const we=(e,t)=>t&&e.ladders[bg](e=>e[cQ]===t)||null,ge=(e,t,n)=>e[bP][t+1]?"Merit "+(n||0)+bf+(e[bP][t+1][5]||0)+" for "+e[bP][t+1][0]:"The top of the ladder",ke=(e,t,n)=>({rank:e[bP][t][0],rung:t,gives:e[bP][t][3],status:aL,merit:n||0,standing:ge(e,t,n)})
async function _e(game,e,t,n){const a=[]
for(let r=e[bP][ac]-1;r>n;r--){const n=e[bP][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a7})))).some(e=>e&&(bc===e[bz]||[b0,bc,c7][ab](e[ao])))&&a[bi](n[0])}return a}async function be(game,e){const t=(await x(game,!1)||{})[aX]||{},n=(t.Season||t[aj]||{}).arc,a=t[cw],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await W(game,cw,{arc:n,failed:e}),e)}const ve=/parched|thirst|dehydrated|no water/i,Se=e=>{const t=Number(String(e??"")[b5]("/")[0][cE]())
return Number.isFinite(t)?t:0},$e=e=>e[aU](e=>/hungry|no food|^starving$/i[bF](e))
function xe(e,t,n,a,r,s){const{min:i,max:o,ceil:l,floor:c}=Math,d=3===t&&s.cook&&!r&&!a,u=Se(e.hp),f=Se(e[b6]),p=Se(e[aZ]),h=Se(e[aV]),m=Se(e.health_increment),y=Se(e.stamina_increment)
let w=u,g=p,k=""
const _=e=>{k=k?k+c5+e:e}
if(r)k="thirst: rest restores nothing"
else if(4===t)w=a?u:f,g=a?i(h,p+l((h-p)/2)):h,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),r=a?0:e*m,c=a?l(e*y/2):e*y
w=i(f,u+r+(s.medic&&!a&&e?m:0)),s.medic&&!a&&e&&(k="treated by "+s.medic+" (Field Medic): +1 Health Increment"),g=i(h,p+c),a&&(k="hungry: no Health, half Stamina"),n>0&&_("already recovered this scene")}if(d&&(g=h,_("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!r&&0===n&&(e.effective_skills||e[bG]||[])[aU](e=>e&&e[a4]&&(cx===e[a4].slug||cx===e[a4][cu]||/^fast healing$/i[bF](String(e[a4][aT]||e[a4][am]||""))))&&w<f){const e=l(1.5*m)
w=i(f,w+e),_("Fast Healing +"+e+" Health")}if(w>u&&(e[cH]||[])[aU](e=>e&&"slow-healing"===e.key)){const e=c((w-u)/2)
_("Slow Healing: half the Health back (+"+e+", not +"+(w-u)+cP),w=u+e}return{hp0:u,st0:p,maxSt:h,newHp:w,newSt:g,note:k,fed:d}}const Ie=(e,t)=>t[bM][bg](t=>t.file?.[ad]===e[aa]),Te=(e,t)=>bc===e[bz]||bc===e[ao]||e[b6]>0&&e.hp<=-e[b6]||bc===Ie(e,t)?.out,We=e=>({tell_them:e,next_call:null,run_again:null}),Fe=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aG]([n])
function De(e,t){const n=t?.fight?.now,a=t?.[cG]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[aB][aU](e=>"Valor combat"===e[aT])?s(bU):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cS]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cS].pending[0])+bQ):e[aB][aU](e=>"Challenge Meter"===e[aT])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aX]?.[bl]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}const je=e=>bY==typeof e?e:J({time:e}),Ue=e=>e[b6]>0&&(e.hp<e[b6]||e[aZ]<e[aV])
function Ne(e,t){if(!(t>0))return[]
for(const n of a(e))je(e[n])||(e[n]=t)
return a(e)[af](n=>je(e[n])<t).sort((t,n)=>je(e[t])-je(e[n]))[au](0,24)}async function Me(game,t,f){const w=await x(game,!0),v={...w[aX]},$=v[aj],I=v[ne],T=/^season:/[bF](t),W=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),F=e=>W("The world update is under way"+e+". Tell the player nothing yet.",{run_again:ax+t+bQ})
if(I&&I.key===t||T&&$&&$[ak]===t&&$.done)return W(aP,{done:!0})
const D=await h(game),j=await p(game)
if(T&&(!$||$[ak]!==t||!(await Be(game))[ab](bo+t+bA)))return W("Use the finale's World Update card: the player answers it first.",$?.[ak]===t&&await Ve(game,$)?{next_call:ai}:void 0)
const U=(await Be(game))[bg](e=>e[an](br+t+cv)),N=Ee(v),M=t[an](cc),C=t[an]("sea:"),O=v[aJ]?.key===t&&v[aJ]
if(!T&&U!==br+t+bA)return W(U?"The player said no to this World Update. Play on.":C?"Only the player starts this, on the sailing card. Continue the scene.":M?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=De(D,w)
if(P)return W(P.text,{next_call:P[bR]||null})
if(C){const e=v[a_]
if(e?.key!==t||I?.[cZ]>e[cZ]||w[cG]?.[ne]&&w[cG][ne].key!==t)return W("This sailing offer has passed. Follow Do First.")
const n=w[cG]?.[aw]
if(null!=n?.stopped||n?.[dj]?.stop||D[bM][aU](e=>"enemy"===e[cQ]&&!e.out))return W("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[c8])return W("Settle the defeat first. Run Do First.",{next_call:az})
if(M&&!O&&w[cG]?.[ne]?.key!==t&&(!(N?.[c8]&&null!=N[aM]&&N.key===t&&t===cc+N.id&&Le(v)[cZ]<=N[aM])||I?.[cZ]>N[aM]))return W("That defeat is no longer current. Run Do First.",{next_call:az})
if(v["Other ships"]&&(await scripts.otherShips({calendar:'{"tick":1}'})).advanced)return F("")
const A=J(D),E=K(D),q=new Map,L={...v.Wounded}
let B=(w[cG]||{})[ne]
B=B&&B.key===t?s(r(B)):null
let H=!B,Q=!!B?.[cI]
if(B)B[cI]&&(await me(game,D,j,v,B),H=!0)
else{const r=await R(game,T?{Season:$}:v,D[aB]),s=C?"sea":M?(O||N)[a$]||"the battlefield":T&&$[aD]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await G(game,D,await V(game,D,w[cG]?.[aw]))||b7,o=j&&j[ah]||[],l=I&&I.n<=o[ac]?I.n:0,f=l?0:r&&r.opened_day||0,p=e=>c(e)[al]()[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=u(),x=new Map,W=[]
o[cf]((e,t)=>{"xp"===e?.[cN]&&/^Defeated /[bF](e[a2]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),x.set(e.day,(x.get(e.day)||0)+1),t>=l&&(e.day||0)>=f&&W[bi]({h:e,i:t}))})
const F=W[au](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:x.get(e.day)>1,names:ae(e[a2][au](9)[b5](bJ)[aG](n(h[e[ag]]||{}).flat()))})),U=ae(F[bn](e=>e[dh])),P=(r&&r[cJ]||[])[af](e=>cy===e[aN]),H=ae(U[aG](P[bn](e=>e.opponents||[]),[r&&r.season_power])),K=ae(H[aG](P[bn](e=>e.cast||[])))[af](e=>!E[ab](e))[au](0,10),ee=await k(game,g,K),te=K.map((e,t)=>({n:e,c:ee[t],hit:U[ab](e)}))[af](e=>e.c)
for(const e of te)q.set(e.n,e.c)
const ne=[],re=await Z(game,D,!0),ie=[],oe=ae((r&&r.factions||[]).map(_))[af](e=>re&&e!==re[aa])[au](0,4)
for(const e of await k(game,dc,oe)){if(!e)continue
const t=e.roster||[],n=te[af](e=>t[aU](t=>_(t.member)===e.c[aa])),r=n[af](e=>e.hit&&!ie[ab](e.n)).map(e=>e.n)
ie[bi](...r)
const i=r[ac]?null:n[bg](e=>(e.c[bq]||[])[aU](e=>E[aU](t=>p(t)===b(e.person)||t===e[aT])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)),o=e[b8]||[],l=o[bg](e=>_(e[ay])===re[aa]),c=l?l[c$]:"",d=r[ac]?[dk,"at_war"][ab](c)?null:dk:i&&["","unaware","neutral","wary"][ab](c)?"friendly":null,u=t.map(e=>{const t=n[bg](t=>_(e.member)===t.c[aa])
return t&&bc===t.c[bz]&&bc!==e[aN]?{...e,status:bc}:e}),f=u[aU]((e,n)=>e!==t[n])?{roster:u}:{}
if(d){const t=r[ac]?"the crew beat "+r[b_](bJ):i.n+" stands with the crew",n={faction:{slug:re[cu],referenceId:re[aa],fileTypeSlug:ay},stance:d,note:S("Day "+A+bJ+s+b1+t+bQ,120),since_turn:y(game),last_shift_turn:y(game)}
f[b8]=Fe(game,o,l,n),f.history=(e.history||[])[aG]([{day:A,kind:"relation",entry:n.note}]),ne[bi](e[am]+c9+d+" toward the crew ("+t+").")}a(f)[ac]&&await e[aI](f)}const le=D[aB][bg](e=>"Split Party"===e[aT]),ce=le?.[a3][bg](e=>a1===e[cN])
let de=ce&&ce[bm]||[]
if(ce){const e=Y(D),t=D[bM][af](t=>e[aU](e=>z(e,t)))
if(de=de[af](e=>!t[aU](t=>z(e,t))),de[ac]!==(ce[bm]||[])[ac]){const{name:e,...t}=le
await game.currentState.update({trackers:{[e]:{...t,fields:le[a3].map(e=>e===ce?{...e,entries:de}:e)}}})}}const ue={},fe=[]
let pe=0
for(const e of de){const t=e.ref?.[aT]
if(!t)continue
const n=c(e[a3]?.[bg](e=>"Whereabouts & Task"===e[a2])?.text||"")[cE]()[b5](/[,—–·|]|\s+-\s+/)[0][cE](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
ue[t]=[a,s],s>=2&&(fe[bi](n||t),s>pe&&(pe=s))}de[ac]&&ne[bi]("Away from the crew: "+de.map(e=>e.ref[aT])[b_](bJ)+bQ+(fe[ac]?" Still at "+ae(fe)[au](0,2)[b_]("/")+cR+pe+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const he=e=>H[ab](e.n)&&e.n===e.c[am]&&!Te(e.c,D)&&e.c.hp>0&&!e.c[bB]&&!["legend",c6,bd][ab](e.c[aO])&&[co,bk][ab](e.c[bp]||co),ye=te[af](he).sort((e,t)=>t.hit-e.hit)[au](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[a0]?.last_recovery_scene?.[b5]("|")[0],a=n&&w[cG]?.[cS]?.applied?.[bg](e=>e.text===n)
L[e[aa]]=i(t,I?.day||0,J({time:a?.note?.[b5]("@").pop()}))}
for(const{n:t,c:n,hit:a}of te)if(a&&t===n[am]&&!n[bB]&&Ue(n)&&!Te(n,D)){const a=F[af](e=>e[dh][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[au](-32).reverse()[bg](e=>"xp"===e[cN]&&"Lessons from defeat"===e[a2]&&e.day>0)
t&&j&&Ue(j)&&!Te(j,D)&&e(j,t.day)}for(const{c:e,hit:t}of ye)t||!Ue(e)||e[aa] in L||(L[e[aa]]=A)
if(B={key:t,island:s,n:o[ac],ri:0,facts:ne,open:[],hidden:[],day:A,...a(ue)[ac]&&{away:ue},heal:Ne(L,A),rivals:ye.map(e=>[e.n,e.hit?1:0,e.c[aa]])},j){const t=function(t,n,a,r,s,i){const o=se[bF](a?.[cu]),l=a&&a[aa]===X(t)?.ref?.[ad],c=Y(t).map(e=>e.ref)[af](d)
if(o&&bx!==n[bN]?.[aN]&&(r=[]),!l&&!r[ac])return
const u=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:u,members:ae([n[aa],...c.map(e=>e[ad]||e[aT])]),crewIds:ae([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:ae(r[bn](e=>e[dh])),people:i.map(e=>e.c[aa])}}(D,j,re,F,h,te)
t&&(Q=t.need[ac]>10||t.members[ac]>8,B[cI]=t,await me(game,D,j,v,B,te,re))}}const ee=o(30,(j&&j[bj]||1)+2),re=j?j[am]+"'s crew":"the crew"
for(;!Q&&B.ri<B.rivals[ac]&&Date.now()-f<1200;){const[e,n,a]=B.rivals[B.ri++],r=q.get(e)||await game.files(g).get(a||e)
if(H=!0,!r||a&&r[aa]!==a||Te(r,D)||r.hp<=0)continue
const s="Day "+A+": beaten by "+re+" at "+B[aD]+". ",i=await te(game,r,ee,t,!1,n?{situation:S(s+c(r.situation||"")[aY](/^Day \d+: beaten by [^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bi](r[am]+" grew to level "+i.to)}!H&&B.heal?.[ac]&&A>=B.day&&(await async function(game,e,t,n,r,s,i){const o=s.day,l=n[bl]?.recovery?.paid,d={}
let u=0
for(;s.heal?.[ac]&&u<5&&(!u||Date.now()-i<1200);){const n=s.heal.shift()
if(u++,!(n in r)||je(r[n])>=o)continue
const i=await game.files(g).get(n)
if(!i||i[aa]!==n||Te(i,e)||!Ue(i)){delete r[n]
continue}if(r[n]=o,l&&(l.ids?.[ab](n)||l.due?.[ab](n))&&J({time:l.time})>=o)continue
const f=(i.conditions||[]).map(c),{hp0:p,st0:h,newHp:m,newSt:y}=xe(i,2,1,$e(f),f[aU](e=>ve[bF](e)),{}),w={}
if(m>p&&(w.hp=m),y>h&&(w[aZ]=y),a(w)[ac]){await i[aI](w),t?.[aa]===n?s.table=i[am]+" recovered "+(i.hp-p)+" Health and "+(i[aZ]-h)+" Stamina.":(s[c_]||=[])[bi](i[am]+(i.hp>0?" recovered":" recovered some strength but is still down"))
const a=Ie(i,e)
p<=0&&i.hp>0&&"down"===a?.out&&![c7,"neutralized"][ab](i[ao])&&(d[a[aT]]={out:null})}Ue(i)||delete r[n]}a(d)[ac]&&await game.currentState.update({people:d})}(game,D,j,v,L,B,f),H=!0)
const ie=B.rivals[ac]-B.ri
ie||H||B.recruited||!n(v[dl]||{})[aU](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dl]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[dd](a[bs])||a[bs]<1e4)continue
const o=[{day:l(r/1440),key:bK,beri:-1e4,entry:("Recruited one replacement at "+s+bQ)[au](0,300)},...a[c0]||[]]
await a[aI]({resource_beri:a[bs]-1e4,resource_ledger:o[au](0,20)[aG](o[au](20)[af](e=>e?.key&&!["shop",bK][ab](e.key))[au](0,40))}),i[e]={...t,ready:t[c8]+1,missing:t.missing[au](1),hiredAt:r}}t[dl]=i,n.recruited=s}(game,t,v,B),H=!0)
let oe=null
if(!ie&&!H)try{oe=await scripts.nextCanonEvent({...!M&&!C&&{island:B[aD]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
oe={tell_them:c(e&&e.message||e)}}const le=oe?await x(game,!0):w,ce={...le[cG]||{}}
if(!oe)return await le[aI]({marks:{...v,Wounded:L},jobs:{...ce,[ne]:B}}),F(ie?cR+ie+" rivals to go)":"")
delete ce[ne]
const de={...le[aX]||{},[ne]:{key:t,turn:y(game),day:A,n:B.n,open:(I&&I[cY]||[])[aG](B[cY]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
O&&delete de[aJ],T&&(de[aj]={...de[aj],done:!0}),await le[aI]({marks:de,jobs:ce})
const ue=!M&&!T&&ce[aw]?.[ck]&&de["Voyage underway"],fe=ap,pe=oe[bR]||oe[b9]
return W((e=>e?.[am]?e[am]+" is the player. Omit every **"+e[am]+"** line. Only NPCs may speak. ":"")(j)+"World update "+(C?"at sea":bZ+(M?"the defeat":B[aD]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[di][b_](bW)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[b_](c5)+bQ:"")+(oe[a8]?bW+oe[a8]:"")+(T?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":ue?(pe?" Finish the calendar step first.":"")+" Keep the clock still. "+fe:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B[c_]?.[ac]?"\nHidden from the player. Keep out of the story. "+B[c_][b_](c5)+bQ:""),{done:!0,after:B[aD],facts:B[di],news:oe.news||[],unreported:(B[cY]||[]).map(e=>({id:e[0],deed:he(e[2]),day:e[1]})),next_call:pe||(ue?fe:null)})}const Re=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Ce=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Oe=(e,t)=>Ce({gap:cn},[Re(e,"#fcd34d","font-serif font-bold"),t?Re(t,dm,dn):null]),Pe=e=>Re(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Ae=(e,t,n,a)=>Ce({gap:cn,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[Re(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),Re(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?Re(n,"#3a2414","truncate text-xs italic"):null,a?Pe(a):null]),Ee=e=>!e?.[dp]?.gone&&e?.[dp],qe=(game,e)=>scripts.sailPlan({by:cg,ship:e,turn:y(game)})
function Le(e){const[t,a]=c(e[a9]||"")[b5]("|")
return[e[a_]||{turn:0},...n(e[aA]||{}),{turn:Number(t),key:bZ+a+c1+t}].sort((e,t)=>t[cZ]-e[cZ])[0]}const Be=async game=>(await p(game))?.[a0]?.[bC]||[]
async function ze(game,e){const t=e?.[aX]||{},n=t[ne],a=Ee(t),r=await Be(game)
return[e?.[cG]?.[ne],t[aJ],a&&{key:a.key,turn:a[aM]},t[a_],Le(t)][bg](e=>e?.key&&e.key!==n?.key&&!(n?.[cZ]>e[cZ])&&r[ab](br+e.key+bA))?.key}async function He(game,e,t){const n=await p(game)
null!==e[cz]&&f(aK),n||f("No player character to keep the answer on.")
const a=n[a0]||{},r=a[bC]||[],s=await x(game,!1),i=s?.[aX]||{},o=Ee(i)
if(e.sail){r[aU](t=>t[an](br+e[ak]+cv))&&f(aK)
const t=s?.[cG]?.[aw]?.[bI],n=t&&await qe(game,t)
e.sail.key===n?.key&&e.sail[dj]===n[dj]||f("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a_]
if(l&&r[ab](br+l+bA)&&f(aW),c&&!e[bS]){const t=i[ne]
t?.key===c.key||t?.[cZ]>c[cZ]||!r[ab](br+c.key+bA)||f(aW)
const n=Le(i);(n[cZ]<=c[cZ]||n.key!==e[ak])&&f("Use the latest World Update card.")}if(o||e[bS]){const t=o?.key,n=r[bg](e=>e[an](br+t+cv)),a=i[ne],s=Le(i);(e[bS]?!t||e[ak]!==t||!o[c8]||null==o[aM]||n||a?.key===t||a?.[cZ]>o[aM]||s[cZ]>o[aM]:!t||s[cZ]<=o[aM]||e[ak]!==s.key||n?.endsWith(bA)&&a?.key!==t)&&f("Use the current unanswered World Update card.")}await n[aI]({scene_state:{...a,card_marks:[...r[af](e=>!e[an](br)),br+e[ak]+cv+t]}})}const Ve=async(game,e)=>!!e?.[ak]&&null!=e[aM]&&e[aM]!==y(game)&&!e.done&&!(await Be(game))[aU](t=>t[an](bo+e[ak]+cv))
async function Ge(game,e,t){const n=await h(game),a=n[aB][bg](e=>bX===e[aT])?.[a3][bg](e=>bD===e[a2])?.text,r=await p(game)
r&&e[bt]&&null===e[cz]&&a&&a===e[ak]||f("Use the current finale's World Update card.")
const s=r[a0]||{},i=s[bC]||[],o=bo+a+cv
i[aU](e=>e[an](o))&&f("The finale's World Update was already answered."),await r[aI]({scene_state:{...s,card_marks:[...i[af](e=>!e[an](bo)),o+t]}})}const Je={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Ke=(e,t,n)=>({type:cA,props:{label:e,...n||{variant:c2}},on:{press:{action:ba,params:{choice:t}}}})
function Qe(e){if(!e)return[]
const t=Je[e.choice]
return[Oe("Your season",null),Ce({gap:"xs"},e[bt].map(([e,t])=>{return n=t,Ce({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[Re(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),Re(n,"#f1e6cf","flex-1 min-w-0 text-sm")])
var n})),Oe("Your standing",e[aQ]+bf+e.of+". "+e.standing+bQ),Oe("Seats above",e.seats[b_](" · ")),t?Oe(t[0]+("out"===e.choice?"":b1+e.offer),t[1]):e.offer?{type:dq,props:{align:dr},children:[Ke("Accept: become "+e.offer,cB,{variant:ds,icon:"star"}),Ke("Decline",cd),Ke("Stay out of it","out")]}:Oe("No promotion this season",e.note)]}async function Ye(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cE]()||(a=await async function(game,e){const t=await G(game,e,await V(game,e,await(game=>I(game,cG,aw))(game)))
return t?bZ+t:"world update day "+(J(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[al]()[aY](/ /g,"-"),r=e=>String(e||"")[al]()[b5](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[av]===a).map(e=>e[aT]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bQ+(i?bW+i[am]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[am]+" out.":l?" Run World Update again with rival: "+l+bQ:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[b_](bJ)+bQ:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bM]||[])[aU](e=>e[cm]&&e[aT]===s[am]))throw new Error(s[am]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bM]||[])n[cm]&&!t[ab](n[aT])&&t[bi](n[aT])
const a=(e[aB]||[])[bg](e=>cO===e[aT])
for(const e of a&&a[a3]||[])if(a1===e[cN]&&aS!==e[a2])for(const n of e[bm]||[]){const e=n.ref&&n.ref[aT]
e&&!t[ab](e)&&t[bi](e)}const r=e=>n[bg](t=>[t[am],t[cu]][aU](t=>String(t||"")[al]()===String(e)[al]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[au](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aG](o,[s])[af](Boolean).map(e=>e[bj]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[am],level:c(s[bj]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(Te(s,r))return i(s[am]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||De(r,await x(game)))return i(s[am]+" cannot grow now. Continue the scene.")
if(s[bB]||["legend",c6,bd][ab](s[aO]))return i(s[am]+" is a "+(s[bB]?"non-combatant":s[aO])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ah]||[])[aU](e=>e&&e[ag]==="grow:"+c(a)[cE]()[al]())&&(s[bj]||1)>=l)return i(s[am]+" is level "+s[bj]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await te(game,s,l,a,n)
if(d.skip)return i(d.skip)
const u=d.to>d.from
return{rival:s[am],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cP:""),left_for_later:u?{skill_points:A(s)[a4].remaining,technique_points:A(s)[aE].remaining}:null,update_key:a,tell_them:u?s[am]+" grew from level "+d.from+cl+d.to+cV+d.roll+"). Their points are spent; any left over stay for later.":s[am]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dt]&&a[dt][ac])return async function(game,e){const t=await x(game,!0),n={...t[aX]},a=n[ne]||{},s=a[cY]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return We(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cR+he(e[2])+", Day "+e[1]+cP)[b_](c5)+bQ:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=ae(i[bn](e=>e[2].map(o)))[au](0,12),d=await game.files(g).getMany(l),u=new Map
l[cf]((e,t)=>{d[t]&&u.set(e,d[t])})
const f=await pe(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),u,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aI]({marks:{...n,[ne]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...We(f[ac]?f[b_](bW)+" Tell it in 1 to 2 sentences.":bO),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bQ}}}(game,a[dt])
if(c(a.commend||"")[cE]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bN]||{}
if(!n||aL!==a[aN])return We("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ah]||[],s=r.map(e=>e&&e[cN])[bL](aQ)+1
if(r[au](s)[aU](e=>e&&b2===e[cN]))return We(n[am]+" was already commended this season. Nothing was changed.")
const i=2*(n[bj]||1),o=(a[b2]||0)+i,l=J(t),c=we(await ye(game),n[cQ])
return await n[aI]({service:c?ke(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aG]([{day:l,kind:b2,label:S(cK+e,80),transaction_key:"commend:"+l+cv+r[ac]}])}),We(cK+n[am]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cE]())
const l=c(a[ak]||"")[cE]()
if(l&&(/^(defeat|sea):/[bF](l)||!a[bv]?.[ac]))return Me(game,l,s)
const u=await h(game),f=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Ee(w?.[aX]),$=!l&&await ze(game,w),F=n(a).every(e=>null==e)
if(F&&(!b||b[c8])){const e=w?.[aX]?.[aj],t=e?.[ak],n=$||t&&!e.done&&(await Be(game))[ab](bo+t+bA)&&t
if(n)return Me(game,n,s)
if(w?.[aX]?.[ne]?.[cZ]===y(game))return f(aP)}if(!l&&(a[bS]||a.defeat_id||b&&(null==b[aM]||b[aM]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:r},s){let i=Ee(t?.[aX])
if(!i?.id||(n||a)&&a!==i.id)return s("Use the current defeat. Run Do First.",az)
if(null!=i[aM])return s("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aU](e=>y(game)-t[cG]?.[e]?.n<=2))return s(bU,bU)
const o=De(e,t)
if(o)return s(o.text,o[bR])
let l=""
if(!i[c8]){if(i.chosen&&!n&&(n=i.chosen,a=i.id,r=i.victor),!n)return s("Decide for the winners from motive and opportunity. Run Do First.",az)
const e=await scripts.restAndRecover({by:bS,defeat:n,defeat_id:a,...r&&{victor:r}})
if(!e[c8]||e.gone)return e
l=e[a8]+bW,i=(t=await x(game,!1))[aX][dp]}const c=await ze(game,t)
if(c){const e=ax+c+bQ
return s(l+e+" When done, run Do First for the defeat card.",e)}const d=cc+i.id
return await W(game,dp,{...i,key:d,offered:y(game)}),{...s(l+"Show the World Update card. Leave the choice to the player."),defeat:i.result,update_key:d}}(game,u,w,a,f)
const U=w?.[aX]?.[a_],M=w?.[aX]?.[ne],C=U&&(await Be(game))[bg](e=>e[an](br+U.key+cv))
if($)return{...f("Finish the approved update first.",ax+$+bQ),update_key:$}
const E=await V(game,u,w?.[cG]?.[aw])
let q=w?.[aX]?.[aj]
if(a[bt]&&!l){let n=""
if(!q?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return f(c(e&&e.message||e))}if(await be(game,a.order_failed),e[b9])return{...f(e[a8]),run_again:e[b9]}
if(n=e[a8]+bW,q=await T(game,aj),!q?.closed)return f(n+"The season is not closed yet.",ai)
const t=await p(game)
if(t&&t[cQ]&&!["pirate",bd][ab](t[cQ]))return{...f(n+"The season is closed."),run_again:ai}}const r=u[aB][bg](e=>bX===e[aT])
if(!r)return f("Keep the Quest log open for the finale's choice.")
const{name:s,...o}=r,l=async(e,t,n)=>(await game.currentState.update({trackers:{"Quest log":{...o,fields:[...o[a3][af](e=>bD!==e[a2]),{kind:"text",label:bD,text:e[ak],hidden:!0}]}}}),{season:e[aT],island:e[aD],update_key:e[ak],answer:null,...n?{rank:n}:{},...e[ba]?{politics:e[ba]}:{},tell_them:t+"The card asks the player whether to update the world after the finale. Say in one line that "+e[aT]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."})
if(null!=q[aM]){if(!await Ve(game,q))return f("The finale's World Update choice was already offered.")
const e=q[ba]?.key,t=e&&((await p(game))?.[ah]||[])[aU](t=>t?.[ag]===bV+e)
return await W(game,aj,{...q,offered:y(game)}),{...await l(t?{...q,politics:null}:q,""),tell_them:"The finale's World Update card is shown again under your reply. Tell the reply as usual, then say in one line that the card is theirs to answer."}}const h=await be(game,a.order_failed),w=v(await G(game,u,E)||b7),b="season:"+q.arc
if(q={...q,offered:y(game),island:w,update_key:b},await W(game,aj,q),E?.[ck]&&E.port||u[aR]?.from){await O(game)
const n=P(w),a=await T(game,aA)||{}
n&&n!==P(v(u[aR]?.to||E?.destination))&&await W(game,aA,e([...t(a)[af](([e])=>e!==n)[au](-11),[n,{key:b,turn:y(game)}]]))}const{line:$,politics:x}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bN]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ah]||[]
if(!r||!r[cQ]||bx===s[aN]||c[aU](e=>e&&e[ag]===o))return l
const u=await ye(game),f=we(u,r[cQ])
if(!f)return l
const h=c.map(e=>e&&e[cN])[bL](aQ)+1,y=await T(game,"Takedowns")||{},w=ae(c[au](h)[af](e=>e&&"xp"===e[cN]&&/^Defeated /[bF](e[a2]||""))[bn](e=>(y[e[ag]]||{})[r[am]]||[]))[au](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[au](0,4),$=await k(game,dg,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bu](e)]?{n:e,c:$[v[bu](e)],troop:!0}:null)[af](d)
let I=[]
if(ch===r[cQ]&&x[ac]){const e=await m(game).get({slug:f[ay][0],referenceId:f[ay][1],fileTypeSlug:ay})
I=(e&&e.roster||[]).map(e=>_(e.member))}const F=x[af](e=>((e,t,n,a,r)=>ch===e?n?/revolutionar/i[bF](t[am]):r[ab](t[aa])||/^revolutionary-army$/[bF](t[ar]&&t[ar].slug||""):a(t,n))(r[cQ],e.c,e.troop,ce,I)),D=x[af](e=>!F[ab](e)),j=D.sort((e,t)=>fe(t.c,t.troop)-fe(e.c,e.troop))[0],U=aL===s[aN]?s.rung||0:-1,N=J(e),M=r[am],R=r[bj]||1,C=((e,t)=>{const n=e&&e[bN]||{}
return!!t&&aL===n[aN]&&((e[bj]||1)>=10||(t[bP][n.rung||0]||[])[1]>=10)})(r,f),O={},P=D[bw]((e,t)=>e+(t.troop?1:t.c[bj]||1),0)
let A,E,q,L=null,B=null,z=""
if(F[ac]&&c[aU](e=>e&&aQ===e[cN]&&/^Demoted/[bF](e[a2]||"")))A={rank:"",rung:0,gives:"",status:bx},E="Deserter: struck "+F[0].n,q="Deserter: "+M+da+F[0].n+" and is cast out of "+f.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",O[ao]=b0
else if(F[ac])A=ke(f,i(0,U-1)),E=cL+A[aQ]+": struck "+F[0].n,q=cL+A[aQ]+b1+M+da+F[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=j?"for taking "+j.n:"",t=()=>{E=cC+A[aQ]+(e?b1+e:""),q=cT+M+c9+A[aQ]+bf+f.of+(e?cR+e+cP:"")+bQ}
if(U<0){const e=function(e,t,n,a){const r=we(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bP][cf]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:ke(r,i)}(u,r[cQ],R,{seats:await _e(game,f,R,U)})
A=e||ke(f,0),t()}else{const a=(s[b2]||0)+P+(n?0:R),r=f[bP][U+1],i=r&&r[5]||0
L=await _e(game,f,R,U)
const o=r&&r[4]&&!L[ab](r[0]),l=r&&(r[1]>R?r[0]+ci+r[1]:o?cM+r[0]+db:a<i?"merit "+a+bf+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[au](1)+bQ:"The top of the ladder.",z||C?z?(A=ke(f,U,a),E="Kept rank: "+A[aQ],q=M+" stays "+A[aQ]+bf+f.of+(r?b1+l:"")+bQ):(A=ke(f,U,a),B=r[0],E="Offered "+B+(e?b1+e:""),q="Offered: "+M+" may rise to "+B+bf+f.of+(e?cR+e+cP:"")+"; the card holds the choice."):(A=ke(f,U+1,a-i),t())}}const H=aL===A[aN]?f[bP][A.rung][2]:0
let V=!1
if(H){const e={day:N,key:o,beri:H,entry:S(f.payWord+bJ+A[aQ]+bf+f.of+b1+M,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(V=!(!n||se[bF](n[cu]||"")||u.ladders[aU](e=>e[ay][1]===n[aa])),V)await n[aI]({resource_beri:(n[bs]||0)+H,resource_ledger:[e,...n[c0]||[]][au](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
O.wealth={...t,amount:(t.amount||0)+H,ledger:[e,...t.ledger||[]][au](0,20)}}q+=bW+f.payWord+bW+re(H)+" Beri"+(V?b$:"")+bE}if(await r[aI]({...O,service:A,advancement_history:c[aG]([{day:N,kind:aQ,label:S(E,80),transaction_key:o}])}),C&&await W(game,b3,B?{key:t,rank:B}:null),!C||aL!==A[aN])return{line:q,politics:null}
const G=c[au](h)[aU](e=>e&&b2===e[cN]),K=((e,t,n)=>e[bP][au](t+1)[af](e=>e[4]).map(e=>e[0]+b1+e[4].map(e=>e[0])[b_](bJ)+(n[ab](e[0])?" (a seat is open)":"")))(f,A.rung,L||await _e(game,f,R,A.rung))
return{line:q,politics:{key:t,of:f.of,rank:A[aQ],standing:A.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",F[ac]?"Struck "+F[0].n+", one of their own":D[ac]?S(D.map(e=>e.n)[b_](bJ),60)+" (merit +"+P+cP:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+R+cP)+(G?"; commended":"")],[f.payWord,H?re(H)+" Beri"+(V?b$:""):"None"]],seats:K[ac]?K:["None: every rung above is earned with merit."]}}}(game,u,b,h,q[aT])
return $&&(n+=$+bW),x&&await W(game,aj,q={...q,politics:x}),l(q,n,$)}const L=u&&u[a$]&&u[a$].file,B=!!E||!(!L||![bI,bb][ab](L[av]))||!u[a$]&&!!u[aR],z=!!E&&!!a[aD]&&(H(v(a[aD]))||[E.chart?.[aT],E[bI],!u[aR]&&u[a$]?.[aT]][ab](v(a[aD]))),K=E?.[ck]&&U?.key==="sea:"+J(u)+cv+E[cZ]
let Q=null
if(!l&&!E&&B&&a[c3]&&(!a[aD]||z)){const e=await N(game,u)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[b8]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[am]||H(n[am])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[am],r=t&&!!((e,t)=>{const n=j(e)
return n[bg](e=>e.ref?.[ad]===t[aa])||n[bg](e=>!e.ref?.[ad]&&[t[am],t[cu]][aU](t=>String(t)[al]()===String(e.ref?.[aT])[al]()))})(D(u),t)
if(a)Q=a
else if(t&&!r){const e=await R(game,w?.[aX]||{},u[aB]),t=v(e?.[cJ]?.[bg](e=>cy!==e[aN])?.[a$]||"")
t&&!H(t)&&(Q=t)}}if(!l&&(K||B&&a[c3]&&!Q&&(!a[aD]||z))){if(!E)return f("A night at sea without an active voyage offers no update. Play the scene.")
if(K&&!C&&M?.key!==U.key){const e=await qe(game,E[bI])
if(e[cg]&&e.now===U.at&&w[aX]["Sailing card"]?.endsWith("|"+e.key))return f("Use the sailing card for today's choice.")}const e=E?.[ck]&&!De(u,w)?ap:az
return f("Keep the clock still. "+e,e)}if(!l&&q)return f(aH,await Ve(game,q)&&ai)
if(!l&&!E&&H(v(a[aD]||u[a$]?.[aT]||u[aR]?.from)))return f("A sea is not a departure port. Run Do First.")
if(!(l||a[aD]||a[c3]||B)){const e="night:"+c(L?.[ad]||L?.slug||u[a$]?.[aT]||"here")[al]()[au](0,90)+"@",t=F&&w?.[cG]?.[cS]?.applied?.[bg](e=>/^night:/[bF](e.note)),n=parseInt(w?.[aX]?.[a9])
if(!t||!t.note[an](e)||!(t.said>y(game)-4)||M?.[cZ]>t.said||n>t.said&&n<y(game))return f("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const X=a[aD]&&!z?S(v(a[aD]),80):null
if(!l&&E&&(E.unverified||!E.port))return f("Verify the ship and departure port first.")
const ee=X||Q||(B?await G(game,u,E):u[a$]&&u[a$][aT]||"this place")
if(!ee)return f("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ie=a[bv]?a[bv][au](0,4):null,oe=!l&&!0===a[c3]&&!X,le=a[bv]&&a[bv][ac]>4?" Only the first 4 reputation entries were written.":""
let de=a[ak]||bZ+ee+c1+y(game),ue=!1
const me=async()=>{const e=await R(game,w?.[aX]||{},u[aB])
return"active"===e?.[aN]&&e[cJ]?.[ac]&&e[cJ].every(e=>cy===e[aN])&&f(aH,ai)}
if(oe){const e=De(u,w),t=e?f(e.text,e[bR]):await me()
if(t)return t
ue=await async function(game,e){return await T(game,a9)===e[au](0,160)||(await W(game,a9,e[au](0,160)),!1)}(game,y(game)+"|"+ee)}else if(!l){const n=w?.[aX]||{}
await O(game)
const a=P(ee),r=u[a$]&&u[a$][aT],s=E?.port||!u[a$]&&u[aR]?.from
if(X&&s&&P(s)!==a)return f("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cG]&&w[cG]["Sail plan"],o=!u[aR]&&!B&&r&&P(r)===a
if(u[aR]&&P(u[aR].from)===a&&P(u[aR].to)===a||o||!u[aR]&&(u[aB][aU](e=>"Sail confirmation"===e[aT])||i&&i.time===u.time&&(i.from===r||P(i.from)===a)))return f("Finish the departure or Set sail choice first.")
const l=await me()
if(l)return l
const c=n[bl]&&n[bl].departureVisit,p=c&&P(c[a$])===a?c[cZ]:null,h=n[aA]||{},m=Object.hasOwn(h,a)?h[a]:null
if(ue=d(m&&(null===p||p<=m[cZ])),ue)de=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[au](-11)
await W(game,aA,e([...n,[a,{key:de,turn:y(game)}]]))}}const ge=u&&u[aB]||[]
let ve=null
if(ie&&ie[ac]){const e=await Z(game,u)
if(e){const t=await m(game).getMany(ie.map(e=>e[ay])),n=[],a=[]
let r=!1
const s={slug:e[cu],referenceId:e[aa],fileTypeSlug:ay},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ie[ac];o++){const l=t[o],c=ie[o]
if(!l){a[bi](c[ay])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[b8]||[],u={faction:s,stance:c[c$],note:(c.why||"What the crew did on "+ee)[au](0,120),since_turn:y(game),last_shift_turn:y(game)},f=d[bg](e=>i(e[ay]))
f&&f[c$]===u[c$]&&f.note===u.note||await l[aI]({relations:Fe(game,d,f,u)}),n[bi](l[am]+bW+c[c$])}ve=(n[ac]?"Toward "+e[am]+b1+n[b_](bJ)+bQ:"")+(a[ac]?" Not found as Factions: "+a[b_](bJ)+bQ:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else ve="No reputation written: Party names no Player faction with a file."}if(l||ue)return{...f(ve||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:de,reputation:ve}
const Se=(oe?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+ee+bQ)+(ve?bW+ve:"")+le,$e=[],xe=[]
if(!oe){const e=ge[bg](e=>"Guests aboard"===e[aT])?.[a3]?.[bg](e=>a1===e[cN]&&"Guests"===e[a2]),t=P(ee),n=Y({trackers:ge})[af](e=>e[a3]?.[aU](e=>"Until"===e[a2]))
for(const a of(e?.[bm]||[])[aG](n)){const e=a?.ref?.[aT]
if(!e)continue
const n=e=>c(a[a3]?.[bg](t=>t[a2]===e)?.text||"")[cE](),r=n("Until"),s=n("Plans")
!r||!t||P(r)!==t||s&&"staying"!==s[al]()||xe[bi]({name:e,until:r}),$e[bi]({name:e,why:s||n("Reason")||"Aboard"})}}const Ie=xe[ac]?bW+xe.map(e=>e[aT])[b_](bJ)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",je=E?.[ck]&&await qe(game,E[bI])
return{night:!0===oe,island:ee,update_key:de,answer:null,staying:$e,reached:xe,leaving:[],asked:null,reputation:ve,...je?.[cg]&&{sail:je},tell_them:Se+Ie+(je?.[cg]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},run:async(e,{game})=>e[bK]?scripts.sceneBonds({by:bK,request:r(e[bK])}):async function(game,e,t,n){const a=await n()
if(a[b9]||a.done&&a[ak]||Object[cU](t||{})[aU](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bQ+s,o=game.currentTurn,l=await x(game,!0),c=l[aX]?.["Bare runs"],d=c?.t===o?c.s:{},u=d[b4]===i,f="Same answer as before. "+(a[bR]||"Play the scene.")
if(d[b4]===i+"!")throw new Error(f)
return await l[aI]({marks:{...l[aX],"Bare runs":{t:o,s:{...d,[e]:i+(u?"!":"")}}}}),u?{...a,tell_them:f}:a}(game,b4,e,async()=>{const t=await async function(game){const e=await T(game,b3)
if(!e)return""
const t=await p(game),n=t&&t[a0]||{},a=n[bC]||[],r=bV+e.key+cv,s=a[bg](e=>e[an](r))
if(!s)return""
await W(game,b3,null)
const i=s[au](r[ac]),o=t[bN]||{},l=t[ah]||[],c=bV+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[an](bV))}},u=we(await ye(game),t[cQ]),f=o.rung||0,m=u&&u[bP][f+1],y=t[am],w=t[bj]||1
if(!u||aL!==o[aN]||l[aU](e=>e&&e[ag]===c))return await t[aI](d),""
let g,k,_=o
if(cB===i){const t=m&&m[5]||0,n=o[b2]||0,a=m&&m[0]===e[aQ]?m[1]>w?m[0]+ci+m[1]:m[4]&&!(await _e(game,u,w,f))[ab](m[0])?cM+m[0]+db:n<t?"merit "+n+bf+t:"":"the rank changed"
a?(g="Lapsed: "+e[aQ],k=y+"'s promotion to "+e[aQ]+" lapsed: "+a+". Nothing changed."):(_=ke(u,f+1,n-t),g=cC+_[aQ]+": accepted",k=cT+y+" accepts "+_[aQ]+bf+u.of+bE)}else cd===i?(g="Declined "+e[aQ],k=y+" declined the promotion to "+e[aQ]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aQ],k=y+" stays out of it this season: no promotion.")
return await t[aI]({...d,service:_,advancement_history:l[aG]([{day:J(await h(game)),kind:ba,label:S(g,80),transaction_key:c}])}),k}(game),n=await Ye(e,game)
return t?{...n,tell_them:t+(n[a8]?bW+n[a8]:"")}:n}),card(e){if(!(e[aD]||e[bS]&&e[ak]))return null
const t=null!==e[cz],n=c4===e[cz]
return a=e[bS]?Ae("After defeat","The world moves on",t?null:bT,n?"Extra":null):Ae(e[bt]?aj:e[c3]?"Overnight":"Between islands",e[bt]||(e[c3]?"A night on ":"Leaving ")+e[aD],e[bt]?"Update the world after the finale?":e[c3]?bT:bH+e[aD]+"?",n?"Extra":null),r=[...Qe(e[ba]),!t&&Re("Bounties, factions and rivals move. It takes one turn.",dm,dn),t&&Oe(n?"World update: next turn":e[bt]?du:cj),!t&&{type:dq,props:{align:dr},children:[{type:cA,props:{label:e[bS]?"Update the world":bH+e[aD],variant:ds,icon:"compass"},on:{press:{action:c4}}},{type:cA,props:{variant:c2,...e.sail?e.sail[dj]?{label:"Back to the helm",turn:ap}:{label:"Skip and sail on",turn:"Continue"}:{label:e[bt]?du:cj}},on:{press:{action:e.sail?"resume":e[bt]?"deferSeason":cD}}}]}][af](d),Ce({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aG](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await He(game,t,cD),{...t,answer:cD,tell_them:t.sail?.[dj]?ap:az})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[cz])throw new Error(aK)
return await(t[bt]?Ge:He)(game,t,c4),{...t,answer:c4,tell_them:t[bt]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[ak]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[ba],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[a0]||{},s=r[bC]||[],i=a[ah]||[],o=bV+n.key+cv,l=i[af](e=>e&&aQ===e[cN]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[bg](e=>e[an](o)),d=i[bg](e=>e&&e[ag]===bV+n.key)
return c||d?{...t,politics:{...n,choice:c?c[au](o[ac]):{D:cd,S:"out"}[d[a2][0]]||cB}}:(await a[aI]({scene_state:{...r,card_marks:s[aG](o+e)}}),{...t,politics:{...n,choice:e}})}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Ge(game,t,cD),{...t,answer:cD,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[cz])throw new Error(aK)
return await He(game,t,cD),{...t,answer:cD,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

