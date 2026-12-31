// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="update_key",ai="advancement_history",aj="Run World Update with season true.",ak="Season finale",al="startsWith",am="toLowerCase",an="$name",ao="operationAvailability",ap="Run Sail with progress true.",aq="specialization",ar="slice",au="primaryFaction",av="trackers",aw="fileTypeSlug",ax="Sail voyage",ay="Run World Update with update_key ",az="faction",aA="Run Do First.",aB="World departures",aC="island",aD="core_power",aE="concat",aF="update",aG="technique",aH="ultimate_slot",aI="Use the finale's World Update choice for this departure.",aJ="Defeat update",aK="Already answered.",aL="serving",aM="offered",aN="name",aO="status",aP="threat_rank",aQ="scene_state",aR="some",aS="This world update is already done. Play on.",aT="records",aU="rank",aV="travel",aW="Player faction",aX="max_stamina",aY="Finish the approved World Update first.",aZ="marks",a$="replace",a_="label",a0="fields",a1="stamina",a2="place",a3="Sea offer",a4="skill",a5="attributes",a6="techniques",a7="find",a8="character",a9="tell_them",ba="World offer",bb="politics",bc="entries",bd="ship-compartment",bf="dead",bg="civilian",bh=" of ",bi="card_marks",bj="string",bk="push",bl="level",bm="master",bn="Scene cast",bo="flatMap",bp="finale:",bq="npc_type",br="relationships",bs="wu:",bt="resource_beri",bu="season",bv="indexOf",bw="reputation",bx="reduce",bz="people",bA="deserter",bB=", ",bC="vital_status",bD=":yes",bE="noncombatant",bF="defeat",bG="Finale offer",bH=". Tell it in 1 sentence.",bI="test",bJ="skills",bK="Update the world after ",bL="ship",bM="Split Party",bN="recruit",bO="lastIndexOf",bP="service",bQ="No bounty was raised.",bR="rungs",bS=".",bT="next_call",bU="Update the world now?",bV="Run Fight.",bW="pol:",bX=" ",bY="Quest log",bZ="number",b$="Whereabouts & Task",b_="after ",b0="answer",b1="Button",b2="secondary",b3=" to the crew purse",b4="join",b5="defected",b6=": ",b7="merit",b8="Politics",b9="worldUpdate",ca="split",cb="max_hp",cc=":",cd="the last island",cf="relations",cg="run_again",ch="upgrade_cost",ci="soldier",cj="defeat:",ck="decline",cl="forEach",cm="eligible",cn="revolutionary",co=" needs level ",cp="Not this time",cq="started",cr=" to ",cs="isPlayer",ct="none",cu="normal",cv="maximum_core_power",cw="flunky",cx="summon",cy="bounty",cz=" (Day ",cA="$slug",cB="Season order",cC="fast-healing",cD="played",cE="off:",cF="accept",cG="Promoted to ",cH="no",cI="trim",cJ="kind",cK="dawn island",cL="jobs",cM="flaw_files",cN="deeds",cO="episodes",cP="Commended: ",cQ="Demoted to ",cR="no seat of ",cS="Party",cT=")",cU="side",cV=" (",cW="Recovery",cX="Promoted: ",cY="values",cZ=" (rolled ",c$="refused",c_="npc",c0="open",c1="turn",c2="stance",c3="recovered",c4="resource_ledger",c5=" at turn ",c6="night",c7="yes",c8="; ",c9="crew",da="captured",db="ready",dc=" is now ",dd=" struck ",df=" is free",dg="Faction",dh="isSafeInteger",di="max_health",dj="Monster",dk="names",dl="facts",dm="manual",dn="hostile",dp="Reserves",dq="#d9c9a3",dr="text-sm",ds="Defeat",dt="Actions",du="stretch",dv="default",dw="reported",dx="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,f=e=>new Set(e),u=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(dg),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bj==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cI](),n=/#[0-9a-f]{6,}$/i[bI](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bI](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bI](t)?t[a$](/#[0-9a-f]+$/i,"")[ca]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[ar](1))[b4](bX):e},S=(e,t)=>{const n=String(e??"")[a$](/\s+/g,bX)[cI]()
return n[ac]>t?n[ar](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},T=(game,e)=>I(game,aZ,e),W=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aZ]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aF]({[e]:r})}(game,aZ,e,t),F=e=>aT===e[cJ]&&"Vessel"===e[a_],D=e=>e[av][a7](e=>"On Ship"===e[aN]),j=e=>e?.[a0]?.[a7](F)?.[bc]||[],U=e=>[bL,bd][ab](e[a2]?.file?.[aw]),N=async(game,e)=>{const t=e[a2]?.file
return U(e)?bL===t[aw]?t:(await game.files("Ship Compartment").get(t))?.ship:null},R=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function M(game,e,t){const n=e&&e.Season,a=((t||[])[a7](e=>bY===e[aN])||{})[a0]||[],r=n&&n[aN]?n[aN]:String((a[a7](e=>"Current season"===e[a_])||{}).text||"")[cI]()
return!r||/^not set$/i[bI](r)?null:game.files("Arc").get(r)}let C={}
async function O(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return C=t?JSON.parse(t[1]):{},C}function P(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[am]().normalize("NFD")[a$](/[\u0300-\u036f'’"]/g,"")[a$](/[^\p{L}\p{M}\p{N}]+/gu,"-")[a$](/^-|-$/g,""))(e)
return C[t]||t})(t),a=bj==typeof n?n[a$](/-/g,bX):t[am]()
return["goa kingdom",cK,"foosha village","grey terminal","mt colubo"][ab](a)?cK:Object.hasOwn(w,a)?w[a]:a}function A(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[a4]||{},technique:t[aG]||{},ultimate:t.ultimate||{}}}const E=e=>null==e?null:bj==typeof e?e:e[ad]||e.slug||null,L=(e,t)=>(e?.innate?.[bJ]||[])[af](e=>{return a=t,E((n=e)[a4])===E(a[a4])&&(n[aq]||"")===(a[aq]||"")
var n,a})[bx]((e,t)=>e+(t[aU]||1),0),q=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[ch]||0):0,B=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function z(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aN]?.[am]()===t[aN][am]()}const H=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bI](e)
async function K(game,e,t){if(!t)return null
const n=t.chart,a=e[a2]?.file,r={unverified:!0}
if([bL,bd][ab](a?.[aw])){if(!t[cq]||!t[bL]||!a[ad])return r
const e=bL===a[aw]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bL]))?.$referenceId?t:r}return e[aV]?v(e[aV].from)===t[bL]?t:null:"location"!==a?.[aw]?null:n&&!n.deck&&e[a2][aN]===n[aN]&&n.ref&&n.ref===a[ad]?t:H(e[a2][aN])?r:null}const V=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aV]&&e[aV].from)return v(e[aV].from)
if(e[a2]&&!U(e))return e[a2][aN]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aZ]?.["Lost ships"]||{},a=t?.[cL]?.[ax]?.[bL]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[an]||""})(game,e,n),r=j(D(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aN])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cY]()],i=s[1]?s[af](await async function(game,e){const t=e[av][a7](e=>cS===e[aN])?.[a0][a7](e=>aW===e[a_])?.[bc]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aN])
return Object.assign(e=>R(e.captain,n)||R(e[az],t?a:n?.[au]),{r:t,pf:a,pc:n})}(game,e)):s
return 1==i[ac]?i[0][an]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await T(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[ar](s[bO](cr)+4)[cI]())||null
const i=r&&a[a[ac]-1],o=i?i[a$](/^day\s+\d+\s*/i,""):""
return o[ab](cr)&&v(o[ar](0,o[bO](cr))[cI]())||null}(game,e),G=e=>Number[dh](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[a_]||e.time)||""))||[0,0])[1])
function J(e){const t=[]
for(const n of e[bz]||[])n[cs]&&!t[ab](n[aN])&&t[bk](n[aN])
for(const n of Y(e)){const e=n.ref&&n.ref[aN]
e&&!t[ab](e)&&t[bk](e)}return t}const Q=e=>e[av]?.[a7](e=>cS===e[aN]),Y=e=>Q(e)?.[a0][bo](e=>aT===e[cJ]&&aW!==e[a_]&&e[bc]||[])||[],X=e=>Q(e)?.[a0][a7](e=>aT===e[cJ]&&aW===e[a_])?.[bc]?.[0]
async function Z(game,e,t){const n=X(e),a=n?.ref,r=a?.[ad]||a?.[aN],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aN]!==s[an]){const{name:t,...r}=Q(e)
r[a0]=r[a0].map(e=>e[bc]?.[ab](n)?{...e,entries:e[bc].map(e=>e===n?{...e,ref:{...a,name:s[an]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function ee(e,t,n){if(!t||t[aa]!==X(n)?.ref?.[ad]||t[aO]&&"active"!==t[aO]||!e[aa]||fe(e)||aL===e[bP]?.[aO]||Te(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[ao])&&r.every(e=>s(e[aO]))}async function te(game,e,t,n,a,u){const p="grow:"+c(n)[cI]()[am](),h=e[ai]||[],m=h[a7](e=>e&&e[ag]===p)
if(m)return{skip:e[an]+" already resolved this world update ("+m[a_]+"). Nothing changed."}
const y=e[bl]||1,w=y<t?await game.roll("1d4",{reason:e[an]+" growth",show:ct}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...u||{},advancement_history:[...h,{kind:bl,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cZ+w.total+cT:""),transaction_key:p}]}
if(k>y){const t={$type:a8,name:e[an],level:y,npc_type:e[bq],attributes:e[a5],skills:e[bJ],techniques:e[a6],flaws:e.flaws,hp:e.hp,stamina:e[a1],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e[cM],innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),f="monster"===c.$type
delete c.$type
const u=(e,t)=>{if(!t)return null
const n=e||{}
return n[bj==typeof t?t:t[ad]]||n[bj==typeof t?t:t.slug]||null},p=e=>u(a[a4],e),h=e=>u(a[aG],e),m=c[bl]||1,y=c[bq]||cu,w=i(1,o(30,t)),g=n||y,k={name:c[aN],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bl]=w,c[bq]=g
const _=e=>{const t=h(e[aG])
return t?(t.technique_level||0)-(t[aD]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aD]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[a4])
if(!e)return null
t+=q(e,i(1,n[aU]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aG])
return d(t)&&(ct===t.core||t.mode&&aG!==t.mode)},$=e=>{const t=h(e[aG])
if(S(e))return e[aD]
const n=v(t)
return null!=n?n:o(23,t&&bZ==typeof t[cv]?t[cv]:23)}
if((()=>{for(const e of c[a6]||[]){const t=v(h(e[aG]))
null!=t&&(e[aD]=t)}})(),f){for(const e of c[a6]||[]){const t=_(e)
if(null==t){k[c$][bk]("no Technique file for a row")
continue}const n=(e[aH]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aD]&&(e[aD]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,T=(c.flaws||[])[bx]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aE](e?.flaws||[],a)
return a[aR](e=>((e,t,n)=>E(t.flaw)===E(n.flaw)&&((t[aq]||"")===(n[aq]||"")||!(t[aq]&&n[aq])&&new Set(e[af](e=>E(e.flaw)===E(t.flaw)&&e[aq]).map(e=>e[aq])).size<2))(r,e,n))?0:q(t,Math.max(1,n[aU]||1),0)})(c,(n=t.flaw,u(a.flaw,n)||(c[cM]||[])[a7](e=>E(e.flaw)===E(t.flaw))||{}),t)
var n},0),W=c.race_mods||{},F=e=>(W.race?.[e]||0)+(W.subrace?.[e]||0),D=F("skillPointBonus"),j=()=>{return e=w,(bm===(t=g)?25+7*(e-1):[ci,cw,cx][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,T)+D
var e,t},U=()=>(c[bJ]||[])[bx]((e,t)=>e+q(p(t[a4])||{},t[aU],L(c,t)),0),N=(e,t=c[bJ])=>(t||[])[bx]((t,n)=>t+((p(n[a4])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bx]((e,t)=>e+t.initial+i(0,n[aU]-1)*t.per_rank,0),0),R=()=>c[a6]||[],M=["strength","agility","mind","spirit","guts"],C={...c[a5]||{}},O=M[bx]((e,t)=>e+(C[t]||0),0)
if(O>x)k[c$][bk]("attributes over budget ("+O+"/"+x+"): unchanged")
else if(O>0){const e={}
for(const t of M)e[t]=(C[t]||0)/O
for(const t of M)C[t]=i(C[t]||0,o(I,l(e[t]*x)))
let t=x-M[bx]((e,t)=>e+C[t],0)
for(;t>0;){const n=M[af](e=>C[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-C[n]-(e[t]*x-C[t])||M[bv](t)-M[bv](n)),C[n[0]]++,t--}c[a5]=C}for(let e=!0;e;){e=!1
const t=(c[bJ]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aU]-e.k[aU]||e.i-t.i)
for(const{k:n}of t){const t=p(n[a4])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aU]+L(c,n)+1>B(t,w)||(t[ch]||0)<=0||j()-U()<t[ch]||(n[aU]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bm===t?l+2+(e-1):[ci,"swarm",cx][ab](t)?6+2*n+3*a+3*r+4*s:cw===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-R()[bx]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aH]>0?i(0,n-(5*t[aH]+3)):n)},0),A=()=>R()[af](e=>!(e[aH]>0||null==b(e)||S(e))),z=(e,t)=>e[aD]+1<=$(e)&&b(e)+1<=t
for(;;){const e=A()[af](e=>b(e)<w&&z(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||R()[bv](e)-R()[bv](t)),e[0][aD]++}const H=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[ar](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of H)P()>=1&&z(t,w+3)&&(t[aD]++,e=!0)}for(const e of R()[af](e=>e[aH]>0&&null!=b(e)))for(;z(e,w+3)&&!((b(e)+1>5*e[aH]+3?1:0)>P());)e[aD]++
P()<0&&k[c$][bk]("technique points overspent before build-up ("+P()+cT)
for(const e of R()){const t=b(e)
null!=t&&t>w+3&&k[c$][bk]("a Technique at "+t+" is above level + 3")}const K=c.stat_mods||{},V=t=>N(t)-N(t,e[bJ]||[]),G=c[a5]||{},J=cw===g?15:Math.ceil((50+5*G.strength+10*G.guts+10*w+(K[di]||0)+V(di))*(bm===g?2:[ci,cx][ab](g)?.5:1))+F("healthBonus"),Q=(8+2*G.spirit+2*G.mind+4*w+(K[aX]||0)+V(aX))*(bm===g?2:1)+F("staminaBonus")
return bZ==typeof e.hp&&(c.hp=J),bZ==typeof e[a1]&&(c[a1]=Q),k.attributes_left=x-M[bx]((e,t)=>e+((c[a5]||{})[t]||0),0),k.skill_left=j()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-R()[af](e=>e[aH]>0)[ac]),k[cb]=J,k[aX]=Q,{sheet:c,report:k}}(s(r(t)),k,e[bq],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a6],aG),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[cl]((e,t)=>{e&&(r[aG][n[t]]=e)})
const s=a[bo](e=>e&&"boost"===e.core?t(e.skill_grants,a4):[]),i=[...f(t(e[bJ],a4)[aE](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[cl]((e,t)=>{e&&(r[a4][i[t]]=e)}),r}(game,t))
_[bl]=k
for(const e of[a5,bJ,a6])null!=n[e]&&(_[e]=n[e])
e.hp>=e[cb]&&null!=n.hp&&(_.hp=n.hp),e[a1]>=e[aX]&&null!=n[a1]&&(_[a1]=n[a1])}return await e[aF](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ne="World update",ae=e=>e[af]((t,n)=>t&&e[bv](t)===n),re=e=>c(e)[a$](/\B(?=(\d{3})+$)/g,","),se=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,ie=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,oe=(e,t)=>t?ie[bI](e[an]+bX+(e.keywords||[])[b4](bX))&&!/neo[ -]marine/i[bI](e[an]):(e=>[e[au],e[az]][aE](e.factionTies||[])[aR](e=>se[bI](e?.slug||(bj==typeof e?e[ca]("#")[0]:""))))(e),le=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],ce={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},de=(e,t)=>ce[t?e[bq]:e[aP]]||.2,fe=e=>["marine","cipher-pol"][ab](e[cU])&&bA!==(e[bP]||{})[aO],ue=(e,t)=>i(1e6*(le[a7](([t])=>(e[bl]||1)>=t)||[0,1])[1]*de(e,t),t?0:e[cy]||0)
async function pe(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,f]of a.got){const u=t.get(f||n)||t.get(n)
if(!u||f&&u[aa]!==f||fe(u))continue
const p=r.get(u[aa])||{c:u,to:u[cy]||0,rows:[]},h=p.to
if([...u[ai]||[],...p.rows][aR](e=>e?.[ag]===o))continue
const m=h<=1e3&&u.effective_flaws?.[aR](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][a7](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bk]({day:a.day,kind:cy,label:S("Bounty "+re(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(u[aa],p),d&&i[bk](u[an]+" defeated "+c),e[bk](u[an]+bX+re(y)+" Beri for beating "+c+cV+(y===h?"no higher":h?"raised from "+re(h):"a first bounty")+(m?", taken for a pet)":cT)))}e[ac]&&s[bk]("WANTED: "+e[b4](c8)+". "+a.why+cz+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[b4](". ")+cz+a.day+cT,i:[a[aC]]}])}for(const{c:e,to:t,rows:n}of r[cY]()){const r=a.get(e[aa])
await e[aF]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ai]||[])[aE](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cY]())await e[aF](t)
return s}const he=e=>e.map(e=>e[0]+" beating "+e[2])[b4](bB)
async function me(game,e,n,a,r,s,i){const o=r[cN]
s||(s=o[bz][ac]?(await game.files(g).getMany(o[bz])).filter(d).map(e=>({n:e[an],c:e})):[],i=o[az]&&await m(game).get(o[az]))
const l=o.need.splice(0,20),c=new Map(s.map(e=>[e.n,e.c])),u=l[af](e=>!c.has(e))
u[ac]&&(await game.files(g).getMany(u)).forEach((e,t)=>c.set(u[t],e))
const p=l[af](e=>!c.get(e)),h=await k(game,dj,p)
for(const e of l){const t=!c.get(e),n=c.get(e)||h[p[bv](e)]
n&&o.foes[bk]([e,{n:e,w:ue(n,t),law:oe(n,t),major:n[cy]>0||bm===n[bq]||!t&&de(n)>.2&&c9!==n[aP]}])}if(o.need[ac])return
const y=o.members.splice(0,10),w=new Map,v=new Map,S=f(),$=f(),x=y[af](e=>e!==n[aa]),I=await k(game,g,x)
for(const t of y[ab](n[aa])?[n,...I]:I)t&&(w.set(t[an],t),y[ab](t[aa])&&ee(t,i,e)&&(_(t[au])||v.set(t[aa],{c:t,edit:{primaryFaction:{slug:i[cA],referenceId:i[aa],fileTypeSlug:az}}}),se[bI](i[cA])||$.add(t[an]),_(t[au])&&_(t[au])!==i[aa]||!/\bpirates$/i[bI](i[an])&&!/\bpirate crew\b/i[bI](i.description||"")||S.add(t[an])))
if(o.fights[ac]){const i=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:u}=o,p=new Map(o.foes),h=J(a),m=f(o.crewIds||[e[aa]])
for(const e of r[cY]())m.add(e[aa])
const y=e=>(e.learned||[])[aE](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bI](e),v=f([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&c_===e[aw]?c_:a8,n=_(e)
!n||v.has(n)||S[t][ac]>=(c_===t?4:6)||(v.add(n),S[t][bk](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aR](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[br]||[])t&&!h[ab](t[aN])&&c[aR](e=>y(t)[aR](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bz]||[])!e[cs]&&e.file&&[a8,c_][ab](e.file[aw])&&!h[ab](e[aN])&&$(e.file)
const x=(await k(game,g,S[a8]))[aE](await k(game,"NPC",S[c_])),I=n.map(e=>e.c)[aE](x)[af](e=>e&&!m.has(e[aa])&&oe(e)&&bf!==e[bC]),T=e=>!e[aP]||["grunt",bg][ab](e[aP]),W=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aN]),F=[],D=[]
for(const e of c){const n=t(u[e.key]||{})[af](([e])=>{return r.has(e)&&!fe(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cU]&&!t[cy]&&b5!==t[ao]&&se[bI](b(t[au]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bg!==r.get(e)[cU]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[dk][aR](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[dk][ab](t[an])?[]:(t[br]||[])[af](e=>e&&W(e)),a=t=>w(t,e.day)&&/: saw them fight/[bI](t),r=n[bo](y)[af](a)
return r[ac]&&(!e.ambiguous||t[br][aR](t=>e[dk][ab](t[aN])&&y(t)[aR](e=>a(e)&&r[aR](t=>t[ca](cc)[0]===e[ca](cc)[0]))))&&!n[aR](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>T(e)-T(t))[0],l=o&&T(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?F[bk]({...c,why:"The crew fought Marine or Government forces"}):o?F[bk]({...c,why:o[an]+" saw the fight"}):n[aR](e=>e[3])&&D[bk](c)}return{deeds:F,open:D}}(game,n,s,e,w,S,$,o,a.Watched)
if(o.law)for(const e of[cN,c0])i[e]=i[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[an])}))[af](e=>e.got[ac])
const l=await pe(i[cN].map(e=>({...e,island:r[aC]})),w,a,v)
r[dl][bk](...l)
for(const e of i[c0]){const t=r[c0][a7](t=>t[0]===e.id)
t?t[2][bk](...e.got):r[c0][bk]([e.id,e.day,e.got,r[aC]])}}else await pe([],w,a,v)
if(!o.members[ac]){for(const[e,t,n]of r[c0])r[dl][bk]("Unreported: "+he(n)+cz+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!o.fights[ac]||r[c0][ac]||r[dl][aR](e=>e[al]("WANTED:"))||r[dl][bk](bQ),delete r[cN]}}async function ye(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const we=(e,t)=>t&&e.ladders[a7](e=>e[cU]===t)||null,ge=(e,t,n)=>e[bR][t+1]?"Merit "+(n||0)+bh+(e[bR][t+1][5]||0)+" for "+e[bR][t+1][0]:"The top of the ladder",ke=(e,t,n)=>({rank:e[bR][t][0],rung:t,gives:e[bR][t][3],status:aL,merit:n||0,standing:ge(e,t,n)})
async function _e(game,e,t,n){const a=[]
for(let r=e[bR][ac]-1;r>n;r--){const n=e[bR][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a8})))).some(e=>e&&(bf===e[bC]||[b5,bf,da][ab](e[ao])))&&a[bk](n[0])}return a}async function be(game,e){const t=(await x(game,!1)||{})[aZ]||{},n=(t.Season||t[ak]||{}).arc,a=t[cB],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await W(game,cB,{arc:n,failed:e}),e)}const ve=/parched|thirst|dehydrated|no water/i,Se=e=>{const t=Number(String(e??"")[ca]("/")[0][cI]())
return Number.isFinite(t)?t:0},$e=e=>e[aR](e=>/hungry|no food|^starving$/i[bI](e))
function xe(e,t,n,a,r,s){const{min:i,max:o,ceil:l,floor:c}=Math,d=3===t&&s.cook&&!r&&!a,f=Se(e.hp),u=Se(e[cb]),p=Se(e[a1]),h=Se(e[aX]),m=Se(e.health_increment),y=Se(e.stamina_increment)
let w=f,g=p,k=""
const _=e=>{k=k?k+c8+e:e}
if(r)k="thirst: rest restores nothing"
else if(4===t)w=a?f:u,g=a?i(h,p+l((h-p)/2)):h,a&&(k="hungry: no Health restored, half Stamina")
else{const e=o(0,t-n),r=a?0:e*m,c=a?l(e*y/2):e*y
w=i(u,f+r+(s.medic&&!a&&e?m:0)),s.medic&&!a&&e&&(k="treated by "+s.medic+" (Field Medic): +1 Health Increment"),g=i(h,p+c),a&&(k="hungry: no Health, half Stamina"),n>0&&_("already recovered this scene")}if(d&&(g=h,_("well fed by "+s.cook+" (Hearty Cooking): +1 Valor at the next fight's start")),!a&&!r&&0===n&&(e.effective_skills||e[bJ]||[])[aR](e=>e&&e[a4]&&(cC===e[a4].slug||cC===e[a4][cA]||/^fast healing$/i[bI](String(e[a4][aN]||e[a4][an]||""))))&&w<u){const e=l(1.5*m)
w=i(u,w+e),_("Fast Healing +"+e+" Health")}if(w>f&&(e[cM]||[])[aR](e=>e&&"slow-healing"===e.key)){const e=c((w-f)/2)
_("Slow Healing: half the Health back (+"+e+", not +"+(w-f)+cT),w=f+e}return{hp0:f,st0:p,maxSt:h,newHp:w,newSt:g,note:k,fed:d}}const Ie=(e,t)=>t[bz][a7](t=>t.file?.[ad]===e[aa]),Te=(e,t)=>bf===e[bC]||bf===e[ao]||e[cb]>0&&e.hp<=-e[cb]||bf===Ie(e,t)?.out,We=e=>({tell_them:e,next_call:null,run_again:null}),Fe=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aE]([n])
function De(e,t){const n=t?.fight?.now,a=t?.[cL]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[av][aR](e=>"Valor combat"===e[aN])?s(bV):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cW]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cW].pending[0])+bS):e[av][aR](e=>"Challenge Meter"===e[aN])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aZ]?.[bn]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}const je=e=>bZ==typeof e?e:G({time:e}),Ue=e=>e[cb]>0&&(e.hp<e[cb]||e[a1]<e[aX])
function Ne(e,t){if(!(t>0))return[]
for(const n of a(e))je(e[n])||(e[n]=t)
return a(e)[af](n=>je(e[n])<t).sort((t,n)=>je(e[t])-je(e[n]))[ar](0,24)}async function Re(game,t,u){const w=await x(game,!0),v={...w[aZ]},$=v[ak],I=v[ne],T=/^season:/[bI](t),W=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),F=e=>W("The world update is under way"+e+". Tell the player nothing yet.",{run_again:ay+t+bS})
if(I&&I.key===t||T&&$&&$[ah]===t&&$.done)return W(aS,{done:!0})
const D=await h(game),j=await p(game)
if(T&&(!$||$[ah]!==t||!(await ze(game))[ab](bp+t+bD)))return W("Use the finale's World Update card: the player answers it first.",$?.[ah]===t&&await Ve(game,$)?{next_call:aj}:void 0)
const U=(await ze(game))[a7](e=>e[al](bs+t+cc)),N=Le(v),R=t[al](cj),C=t[al]("sea:"),O=v[aJ]?.key===t&&v[aJ]
if(!T&&U!==bs+t+bD)return W(U?"The player said no to this World Update. Play on.":C?"Only the player starts this, on the sailing card. Continue the scene.":R?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=De(D,w)
if(P)return W(P.text,{next_call:P[bT]||null})
if(C){const e=v[a3]
if(e?.key!==t||I?.[c1]>e[c1]||w[cL]?.[ne]&&w[cL][ne].key!==t)return W("This sailing offer has passed. Follow Do First.")
const n=w[cL]?.[ax]
if(null!=n?.stopped||n?.[dm]?.stop||D[bz][aR](e=>"enemy"===e[cU]&&!e.out))return W("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[db])return W("Settle the defeat first. Run Do First.",{next_call:aA})
if(R&&!O&&w[cL]?.[ne]?.key!==t&&(!(N?.[db]&&null!=N[aM]&&N.key===t&&t===cj+N.id&&Be(v)[c1]<=N[aM])||I?.[c1]>N[aM]))return W("That defeat is no longer current. Run Do First.",{next_call:aA})
if(v["Other ships"]&&(await scripts.otherShips({calendar:'{"tick":1}'})).advanced)return F("")
const A=G(D),E=J(D),L=new Map,q={...v.Wounded}
let B=(w[cL]||{})[ne]
B=B&&B.key===t?s(r(B)):null
let H=!B,Q=!!B?.[cN]
if(B)B[cN]&&(await me(game,D,j,v,B),H=!0)
else{const r=await M(game,T?{Season:$}:v,D[av]),s=C?"sea":R?(O||N)[a2]||"the battlefield":T&&$[aC]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await V(game,D,await K(game,D,w[cL]?.[ax]))||cd,o=j&&j[ai]||[],l=I&&I.n<=o[ac]?I.n:0,u=l?0:r&&r.opened_day||0,p=e=>c(e)[am]()[a$](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=f(),x=new Map,W=[]
o[cl]((e,t)=>{"xp"===e?.[cJ]&&/^Defeated /[bI](e[a_]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),x.set(e.day,(x.get(e.day)||0)+1),t>=l&&(e.day||0)>=u&&W[bk]({h:e,i:t}))})
const F=W[ar](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:x.get(e.day)>1,names:ae(e[a_][ar](9)[ca](bB)[aE](n(h[e[ag]]||{}).flat()))})),U=ae(F[bo](e=>e[dk])),P=(r&&r[cO]||[])[af](e=>cD===e[aO]),H=ae(U[aE](P[bo](e=>e.opponents||[]),[r&&r.season_power])),J=ae(H[aE](P[bo](e=>e.cast||[])))[af](e=>!E[ab](e))[ar](0,10),ee=await k(game,g,J),te=J.map((e,t)=>({n:e,c:ee[t],hit:U[ab](e)}))[af](e=>e.c)
for(const e of te)L.set(e.n,e.c)
const ne=[],re=await Z(game,D,!0),ie=[],oe=ae((r&&r.factions||[]).map(_))[af](e=>re&&e!==re[aa])[ar](0,4)
for(const e of await k(game,dg,oe)){if(!e)continue
const t=e.roster||[],n=te[af](e=>t[aR](t=>_(t.member)===e.c[aa])),r=n[af](e=>e.hit&&!ie[ab](e.n)).map(e=>e.n)
ie[bk](...r)
const i=r[ac]?null:n[a7](e=>(e.c[br]||[])[aR](e=>E[aR](t=>p(t)===b(e.person)||t===e[aN])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)),o=e[cf]||[],l=o[a7](e=>_(e[az])===re[aa]),c=l?l[c2]:"",d=r[ac]?[dn,"at_war"][ab](c)?null:dn:i&&["","unaware","neutral","wary"][ab](c)?"friendly":null,f=t.map(e=>{const t=n[a7](t=>_(e.member)===t.c[aa])
return t&&bf===t.c[bC]&&bf!==e[aO]?{...e,status:bf}:e}),u=f[aR]((e,n)=>e!==t[n])?{roster:f}:{}
if(d){const t=r[ac]?"the crew beat "+r[b4](bB):i.n+" stands with the crew",n={faction:{slug:re[cA],referenceId:re[aa],fileTypeSlug:az},stance:d,note:S("Day "+A+bB+s+b6+t+bS,120),since_turn:y(game),last_shift_turn:y(game)}
u[cf]=Fe(game,o,l,n),u.history=(e.history||[])[aE]([{day:A,kind:"relation",entry:n.note}]),ne[bk](e[an]+dc+d+" toward the crew ("+t+").")}a(u)[ac]&&await e[aF](u)}const le=D[av][a7](e=>bM===e[aN]),ce=le?.[a0][a7](e=>aT===e[cJ])
let de=ce&&ce[bc]||[]
if(ce){const e=Y(D),n=D[bz][af](t=>e[aR](e=>z(e,t))),a=(await ze(game))[af](e=>e[al](cE+t+cc)).map(e=>e[ar](5+t[ac]))
if(de=de[af](e=>!n[aR](t=>z(e,t))&&!a[ab](e.ref?.[aN])),de[ac]!==(ce[bc]||[])[ac]){const{name:e,...t}=le
await game.currentState.update({trackers:{[e]:{...t,fields:le[a0].map(e=>e===ce?{...e,entries:de}:e)}}})}}const fe={},ue=[]
let pe=0
for(const e of de){const t=e.ref?.[aN]
if(!t)continue
const n=c(e[a0]?.[a7](e=>b$===e[a_])?.text||"")[cI]()[ca](/[,—–·|]|\s+-\s+/)[0][cI](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
fe[t]=[a,s],s>=2&&(ue[bk](n||t),s>pe&&(pe=s))}de[ac]&&ne[bk]("Away from the crew: "+de.map(e=>e.ref[aN])[b4](bB)+bS+(ue[ac]?" Still at "+ae(ue)[ar](0,2)[b4]("/")+cV+pe+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const he=e=>H[ab](e.n)&&e.n===e.c[an]&&!Te(e.c,D)&&e.c.hp>0&&!e.c[bE]&&!["legend",c9,bg][ab](e.c[aP])&&[cu,bm][ab](e.c[bq]||cu),ye=te[af](he).sort((e,t)=>t.hit-e.hit)[ar](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[aQ]?.last_recovery_scene?.[ca]("|")[0],a=n&&w[cL]?.[cW]?.applied?.[a7](e=>e.text===n)
q[e[aa]]=i(t,I?.day||0,G({time:a?.note?.[ca]("@").pop()}))}
for(const{n:t,c:n,hit:a}of te)if(a&&t===n[an]&&!n[bE]&&Ue(n)&&!Te(n,D)){const a=F[af](e=>e[dk][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[ar](-32).reverse()[a7](e=>"xp"===e[cJ]&&"Lessons from defeat"===e[a_]&&e.day>0)
t&&j&&Ue(j)&&!Te(j,D)&&e(j,t.day)}for(const{c:e,hit:t}of ye)t||!Ue(e)||e[aa] in q||(q[e[aa]]=A)
if(B={key:t,island:s,n:o[ac],ri:0,facts:ne,open:[],hidden:[],day:A,...a(fe)[ac]&&{away:fe},heal:Ne(q,A),rivals:ye.map(e=>[e.n,e.hit?1:0,e.c[aa]])},j){const t=function(t,n,a,r,s,i){const o=se[bI](a?.[cA]),l=a&&a[aa]===X(t)?.ref?.[ad],c=Y(t).map(e=>e.ref)[af](d)
if(o&&bA!==n[bP]?.[aO]&&(r=[]),!l&&!r[ac])return
const f=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:f,members:ae([n[aa],...c.map(e=>e[ad]||e[aN])]),crewIds:ae([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:ae(r[bo](e=>e[dk])),people:i.map(e=>e.c[aa])}}(D,j,re,F,h,te)
t&&(Q=t.need[ac]>10||t.members[ac]>8,B[cN]=t,await me(game,D,j,v,B,te,re))}}const ee=o(30,(j&&j[bl]||1)+2),re=j?j[an]+"'s crew":"the crew"
for(;!Q&&B.ri<B.rivals[ac]&&Date.now()-u<1200;){const[e,n,a]=B.rivals[B.ri++],r=L.get(e)||await game.files(g).get(a||e)
if(H=!0,!r||a&&r[aa]!==a||Te(r,D)||r.hp<=0)continue
const s="Day "+A+": beaten by "+re+" at "+B[aC]+". ",i=await te(game,r,ee,t,!1,n?{situation:S(s+c(r.situation||"")[a$](/^Day \d+: beaten by [^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bk](r[an]+" grew to level "+i.to)}!H&&B.heal?.[ac]&&A>=B.day&&(await async function(game,e,t,n,r,s,i){const o=s.day,l=n[bn]?.recovery?.paid,d={}
let f=0
for(;s.heal?.[ac]&&f<5&&(!f||Date.now()-i<1200);){const n=s.heal.shift()
if(f++,!(n in r)||je(r[n])>=o)continue
const i=await game.files(g).get(n)
if(!i||i[aa]!==n||Te(i,e)||!Ue(i)){delete r[n]
continue}if(r[n]=o,l&&(l.ids?.[ab](n)||l.due?.[ab](n))&&G({time:l.time})>=o)continue
const u=(i.conditions||[]).map(c),{hp0:p,st0:h,newHp:m,newSt:y}=xe(i,2,1,$e(u),u[aR](e=>ve[bI](e)),{}),w={}
if(m>p&&(w.hp=m),y>h&&(w[a1]=y),a(w)[ac]){await i[aF](w),t?.[aa]===n?s.table=i[an]+" recovered "+(i.hp-p)+" Health and "+(i[a1]-h)+" Stamina.":(s[c3]||=[])[bk](i[an]+(i.hp>0?" recovered":" recovered some strength but is still down"))
const a=Ie(i,e)
p<=0&&i.hp>0&&"down"===a?.out&&![da,"neutralized"][ab](i[ao])&&(d[a[aN]]={out:null})}Ue(i)||delete r[n]}a(d)[ac]&&await game.currentState.update({people:d})}(game,D,j,v,q,B,u),H=!0)
const ie=B.rivals[ac]-B.ri
ie||H||B.recruited||!n(v[dp]||{})[aR](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dp]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[dh](a[bt])||a[bt]<1e4)continue
const o=[{day:l(r/1440),key:bN,beri:-1e4,entry:("Recruited one replacement at "+s+bS)[ar](0,300)},...a[c4]||[]]
await a[aF]({resource_beri:a[bt]-1e4,resource_ledger:o[ar](0,20)[aE](o[ar](20)[af](e=>e?.key&&!["shop",bN][ab](e.key))[ar](0,40))}),i[e]={...t,ready:t[db]+1,missing:t.missing[ar](1),hiredAt:r}}t[dp]=i,n.recruited=s}(game,t,v,B),H=!0)
let oe=null
if(!ie&&!H)try{oe=await scripts.nextCanonEvent({...!R&&!C&&{island:B[aC]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
oe={tell_them:c(e&&e.message||e)}}const le=oe?await x(game,!0):w,ce={...le[cL]||{}}
if(!oe)return await le[aF]({marks:{...v,Wounded:q},jobs:{...ce,[ne]:B}}),F(ie?cV+ie+" rivals to go)":"")
delete ce[ne]
const de={...le[aZ]||{},[ne]:{key:t,turn:y(game),day:A,n:B.n,open:(I&&I[c0]||[])[aE](B[c0]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
O&&delete de[aJ],T&&(de[ak]={...de[ak],done:!0}),await le[aF]({marks:de,jobs:ce})
const fe=!R&&!T&&ce[ax]?.[cq]&&de["Voyage underway"],ue=ap,pe=oe[bT]||oe[cg]
return W((e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"")(j)+"World update "+(C?"at sea":b_+(R?"the defeat":B[aC]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[dl][b4](bX)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[b4](c8)+bS:"")+(oe[a9]?bX+oe[a9]:"")+(T?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":fe?(pe?" Finish the calendar step first.":"")+" Keep the clock still. "+ue:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B[c3]?.[ac]?"\nHidden from the player. Keep out of the story. "+B[c3][b4](c8)+bS:""),{done:!0,after:B[aC],facts:B[dl],news:oe.news||[],unreported:(B[c0]||[]).map(e=>({id:e[0],deed:he(e[2]),day:e[1]})),next_call:pe||(fe?ue:null)})}const Me=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Ce=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Oe=(e,t)=>Ce({gap:ct},[Me(e,"#fcd34d","font-serif font-bold"),t?Me(t,dq,dr):null]),Pe=e=>Me(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Ae=(e,t)=>Ce({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[Me(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),Me(t,"#f1e6cf","flex-1 min-w-0 text-sm")]),Ee=(e,t,n,a)=>Ce({gap:ct,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[Me(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),Me(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?Me(n,"#3a2414","truncate text-xs italic"):null,a?Pe(a):null]),Le=e=>!e?.[ds]?.gone&&e?.[ds],qe=(game,e)=>scripts.sailPlan({by:cm,ship:e,turn:y(game)})
function Be(e){const[t,a]=c(e[ba]||"")[ca]("|")
return[e[a3]||{turn:0},...n(e[aB]||{}),{turn:Number(t),key:b_+a+c5+t}].sort((e,t)=>t[c1]-e[c1])[0]}const ze=async game=>(await p(game))?.[aQ]?.[bi]||[]
async function He(game,e){const t=e?.[aZ]||{},n=t[ne],a=Le(t),r=await ze(game)
return[e?.[cL]?.[ne],t[aJ],a&&{key:a.key,turn:a[aM]},t[a3],Be(t)][a7](e=>e?.key&&e.key!==n?.key&&!(n?.[c1]>e[c1])&&r[ab](bs+e.key+bD))?.key}async function Ke(game,e,t){const n=await p(game)
null!==e[b0]&&u(aK),n||u("No player character to keep the answer on.")
const a=n[aQ]||{},r=a[bi]||[],s=await x(game,!1),i=s?.[aZ]||{},o=Le(i)
if(e.sail){r[aR](t=>t[al](bs+e[ah]+cc))&&u(aK)
const t=s?.[cL]?.[ax]?.[bL],n=t&&await qe(game,t)
e.sail.key===n?.key&&e.sail[dm]===n[dm]||u("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a3]
if(l&&r[ab](bs+l+bD)&&u(aY),c&&!e[bF]){const t=i[ne]
t?.key===c.key||t?.[c1]>c[c1]||!r[ab](bs+c.key+bD)||u(aY)
const n=Be(i);(n[c1]<=c[c1]||n.key!==e[ah])&&u("Use the latest World Update card.")}if(o||e[bF]){const t=o?.key,n=r[a7](e=>e[al](bs+t+cc)),a=i[ne],s=Be(i);(e[bF]?!t||e[ah]!==t||!o[db]||null==o[aM]||n||a?.key===t||a?.[c1]>o[aM]||s[c1]>o[aM]:!t||s[c1]<=o[aM]||e[ah]!==s.key||n?.endsWith(bD)&&a?.key!==t)&&u("Use the current unanswered World Update card.")}await n[aF]({scene_state:{...a,card_marks:[...r[af](e=>!e[al](bs)),bs+e[ah]+cc+t]}})}const Ve=async(game,e)=>!!e?.[ah]&&null!=e[aM]&&e[aM]!==y(game)&&!e.done&&!(await ze(game))[aR](t=>t[al](bp+e[ah]+cc))
async function Ge(game,e,t){const n=await h(game),a=n[av][a7](e=>bY===e[aN])?.[a0][a7](e=>bG===e[a_])?.text,r=await p(game)
r&&e[bu]&&null===e[b0]&&a&&a===e[ah]||u("Use the current finale's World Update card.")
const s=r[aQ]||{},i=s[bi]||[],o=bp+a+cc
i[aR](e=>e[al](o))&&u("The finale's World Update was already answered."),await r[aF]({scene_state:{...s,card_marks:[...i[af](e=>!e[al](bp)),o+t]}})}const Je={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Qe=(e,t,n)=>({type:b1,props:{label:e,...n||{variant:b2}},on:{press:{action:bb,params:{choice:t}}}})
function Ye(e){if(!e)return[]
const t=Je[e.choice]
return[Oe("Your season",null),Ce({gap:"xs"},e[bu].map(([e,t])=>Ae(e,t))),Oe("Your standing",e[aU]+bh+e.of+". "+e.standing+bS),Oe("Seats above",e.seats[b4](" · ")),t?Oe(t[0]+("out"===e.choice?"":b6+e.offer),t[1]):e.offer?{type:dt,props:{align:du},children:[Qe("Accept: become "+e.offer,cF,{variant:dv,icon:"star"}),Qe("Decline",ck),Qe("Stay out of it","out")]}:Oe("No promotion this season",e.note)]}const Xe=(e,t)=>e?.[ac]?t?e[aR](e=>e.off)?[Oe("Off the Split Party list",e[af](e=>e.off).map(e=>e[aN])[b4](bB))]:[]:[Oe(bM,null),...e.map(e=>Ce({gap:"xs"},[Ae(e[aN],e.off?"Leaves the list":e.at),{type:b1,props:{label:(e.off?"Keep ":"Remove ")+e[aN],variant:b2},on:{press:{action:"away",params:{name:e[aN]}}}}]))]:[]
async function Ze(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cI]()||(a=await async function(game,e){const t=await V(game,e,await K(game,e,await(game=>I(game,cL,ax))(game)))
return t?b_+t:"world update day "+(G(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[am]()[a$](/ /g,"-"),r=e=>String(e||"")[am]()[ca](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[aw]===a).map(e=>e[aN]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bS+(i?bX+i[an]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[an]+" out.":l?" Run World Update again with rival: "+l+bS:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[b4](bB)+bS:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bz]||[])[aR](e=>e[cs]&&e[aN]===s[an]))throw new Error(s[an]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bz]||[])n[cs]&&!t[ab](n[aN])&&t[bk](n[aN])
const a=(e[av]||[])[a7](e=>cS===e[aN])
for(const e of a&&a[a0]||[])if(aT===e[cJ]&&aW!==e[a_])for(const n of e[bc]||[]){const e=n.ref&&n.ref[aN]
e&&!t[ab](e)&&t[bk](e)}const r=e=>n[a7](t=>[t[an],t[cA]][aR](t=>String(t||"")[am]()===String(e)[am]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[ar](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aE](o,[s])[af](Boolean).map(e=>e[bl]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[an],level:c(s[bl]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(Te(s,r))return i(s[an]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||De(r,await x(game)))return i(s[an]+" cannot grow now. Continue the scene.")
if(s[bE]||["legend",c9,bg][ab](s[aP]))return i(s[an]+" is a "+(s[bE]?"non-combatant":s[aP])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ai]||[])[aR](e=>e&&e[ag]==="grow:"+c(a)[cI]()[am]())&&(s[bl]||1)>=l)return i(s[an]+" is level "+s[bl]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await te(game,s,l,a,n)
if(d.skip)return i(d.skip)
const f=d.to>d.from
return{rival:s[an],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cT:""),left_for_later:f?{skill_points:A(s)[a4].remaining,technique_points:A(s)[aG].remaining}:null,update_key:a,tell_them:f?s[an]+" grew from level "+d.from+cr+d.to+cZ+d.roll+"). Their points are spent; any left over stay for later.":s[an]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dw]&&a[dw][ac])return async function(game,e){const t=await x(game,!0),n={...t[aZ]},a=n[ne]||{},s=a[c0]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return We(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cV+he(e[2])+", Day "+e[1]+cT)[b4](c8)+bS:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=ae(i[bo](e=>e[2].map(o)))[ar](0,12),d=await game.files(g).getMany(l),f=new Map
l[cl]((e,t)=>{d[t]&&f.set(e,d[t])})
const u=await pe(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),f,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aF]({marks:{...n,[ne]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...We(u[ac]?u[b4](bX)+" Tell it in 1 to 2 sentences.":bQ),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bS}}}(game,a[dw])
if(c(a.commend||"")[cI]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bP]||{}
if(!n||aL!==a[aO])return We("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ai]||[],s=r.map(e=>e&&e[cJ])[bO](aU)+1
if(r[ar](s)[aR](e=>e&&b7===e[cJ]))return We(n[an]+" was already commended this season. Nothing was changed.")
const i=2*(n[bl]||1),o=(a[b7]||0)+i,l=G(t),c=we(await ye(game),n[cU])
return await n[aF]({service:c?ke(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aE]([{day:l,kind:b7,label:S(cP+e,80),transaction_key:"commend:"+l+cc+r[ac]}])}),We(cP+n[an]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cI]())
const l=c(a[ah]||"")[cI]()
if(l&&(/^(defeat|sea):/[bI](l)||!a[bw]?.[ac]))return Re(game,l,s)
const f=await h(game),u=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Le(w?.[aZ]),$=!l&&await He(game,w),F=n(a).every(e=>null==e)
if(F&&(!b||b[db])){const e=w?.[aZ]?.[ak],t=e?.[ah],n=$||t&&!e.done&&(await ze(game))[ab](bp+t+bD)&&t
if(n)return Re(game,n,s)
if(w?.[aZ]?.[ne]?.[c1]===y(game))return u(aS)}if(!l&&(a[bF]||a.defeat_id||b&&(null==b[aM]||b[aM]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:r},s){let i=Le(t?.[aZ])
if(!i?.id||(n||a)&&a!==i.id)return s("Use the current defeat. Run Do First.",aA)
if(null!=i[aM])return s("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aR](e=>y(game)-t[cL]?.[e]?.n<=2))return s(bV,bV)
const o=De(e,t)
if(o)return s(o.text,o[bT])
let l=""
if(!i[db]){if(i.chosen&&!n&&(n=i.chosen,a=i.id,r=i.victor),!n)return s("Decide for the winners from motive and opportunity. Run Do First.",aA)
const e=await scripts.restAndRecover({by:bF,defeat:n,defeat_id:a,...r&&{victor:r}})
if(!e[db]||e.gone)return e
l=e[a9]+bX,i=(t=await x(game,!1))[aZ][ds]}const c=await He(game,t)
if(c){const e=ay+c+bS
return s(l+e+" When done, run Do First for the defeat card.",e)}const d=cj+i.id
return await W(game,ds,{...i,key:d,offered:y(game)}),{...s(l+"Show the World Update card. Leave the choice to the player."),defeat:i.result,update_key:d}}(game,f,w,a,u)
const U=w?.[aZ]?.[a3],R=w?.[aZ]?.[ne],C=U&&(await ze(game))[a7](e=>e[al](bs+U.key+cc))
if($)return{...u("Finish the approved update first.",ay+$+bS),update_key:$}
const E=await K(game,f,w?.[cL]?.[ax])
let L=w?.[aZ]?.[ak]
if(a[bu]&&!l){let n=""
if(!L?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return u(c(e&&e.message||e))}if(await be(game,a.order_failed),e[cg])return{...u(e[a9]),run_again:e[cg]}
if(n=e[a9]+bX,L=await T(game,ak),!L?.closed)return u(n+"The season is not closed yet.",aj)
const t=await p(game)
if(t&&t[cU]&&!["pirate",bg][ab](t[cU]))return{...u(n+"The season is closed."),run_again:aj}}const r=f[av][a7](e=>bY===e[aN])
if(!r)return u("Keep the Quest log open for the finale's choice.")
const{name:s,...o}=r,l=async(e,t,n)=>(await game.currentState.update({trackers:{"Quest log":{...o,fields:[...o[a0][af](e=>bG!==e[a_]),{kind:"text",label:bG,text:e[ah],hidden:!0}]}}}),{season:e[aN],island:e[aC],update_key:e[ah],answer:null,...n?{rank:n,next_call:"Run Award XP."}:{},...e[bb]?{politics:e[bb]}:{},tell_them:t+"The card asks the player whether to update the world after the finale. Say in one line that "+e[aN]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."})
if(null!=L[aM]){if(!await Ve(game,L))return u("The finale's World Update choice was already offered.")
const e=L[bb]?.key,t=e&&((await p(game))?.[ai]||[])[aR](t=>t?.[ag]===bW+e)
return await W(game,ak,{...L,offered:y(game)}),{...await l(t?{...L,politics:null}:L,""),tell_them:"The finale's World Update card is shown again under your reply. Tell the reply as usual, then say in one line that the card is theirs to answer."}}const h=await be(game,a.order_failed),w=v(await V(game,f,E)||cd),b="season:"+L.arc
if(L={...L,offered:y(game),island:w,update_key:b},await W(game,ak,L),E?.[cq]&&E.port||f[aV]?.from){await O(game)
const n=P(w),a=await T(game,aB)||{}
n&&n!==P(v(f[aV]?.to||E?.destination))&&await W(game,aB,e([...t(a)[af](([e])=>e!==n)[ar](-11),[n,{key:b,turn:y(game)}]]))}const{line:$,politics:x}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bP]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ai]||[]
if(!r||!r[cU]||bA===s[aO]||c[aR](e=>e&&e[ag]===o))return l
const f=await ye(game),u=we(f,r[cU])
if(!u)return l
const h=c.map(e=>e&&e[cJ])[bO](aU)+1,y=await T(game,"Takedowns")||{},w=ae(c[ar](h)[af](e=>e&&"xp"===e[cJ]&&/^Defeated /[bI](e[a_]||""))[bo](e=>(y[e[ag]]||{})[r[an]]||[]))[ar](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[ar](0,4),$=await k(game,dj,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bv](e)]?{n:e,c:$[v[bv](e)],troop:!0}:null)[af](d)
let I=[]
if(cn===r[cU]&&x[ac]){const e=await m(game).get({slug:u[az][0],referenceId:u[az][1],fileTypeSlug:az})
I=(e&&e.roster||[]).map(e=>_(e.member))}const F=x[af](e=>((e,t,n,a,r)=>cn===e?n?/revolutionar/i[bI](t[an]):r[ab](t[aa])||/^revolutionary-army$/[bI](t[au]&&t[au].slug||""):a(t,n))(r[cU],e.c,e.troop,oe,I)),D=x[af](e=>!F[ab](e)),j=D.sort((e,t)=>ue(t.c,t.troop)-ue(e.c,e.troop))[0],U=aL===s[aO]?s.rung||0:-1,N=G(e),R=r[an],M=r[bl]||1,C=((e,t)=>{const n=e&&e[bP]||{}
return!!t&&aL===n[aO]&&((e[bl]||1)>=10||(t[bR][n.rung||0]||[])[1]>=10)})(r,u),O={},P=D[bx]((e,t)=>e+(t.troop?1:t.c[bl]||1),0)
let A,E,L,q=null,B=null,z=""
if(F[ac]&&c[aR](e=>e&&aU===e[cJ]&&/^Demoted/[bI](e[a_]||"")))A={rank:"",rung:0,gives:"",status:bA},E="Deserter: struck "+F[0].n,L="Deserter: "+R+dd+F[0].n+" and is cast out of "+u.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",O[ao]=b5
else if(F[ac])A=ke(u,i(0,U-1)),E=cQ+A[aU]+": struck "+F[0].n,L=cQ+A[aU]+b6+R+dd+F[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=j?"for taking "+j.n:"",t=()=>{E=cG+A[aU]+(e?b6+e:""),L=cX+R+dc+A[aU]+bh+u.of+(e?cV+e+cT:"")+bS}
if(U<0){const e=function(e,t,n,a){const r=we(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bR][cl]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:ke(r,i)}(f,r[cU],M,{seats:await _e(game,u,M,U)})
A=e||ke(u,0),t()}else{const a=(s[b7]||0)+P+(n?0:M),r=u[bR][U+1],i=r&&r[5]||0
q=await _e(game,u,M,U)
const o=r&&r[4]&&!q[ab](r[0]),l=r&&(r[1]>M?r[0]+co+r[1]:o?cR+r[0]+df:a<i?"merit "+a+bh+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[ar](1)+bS:"The top of the ladder.",z||C?z?(A=ke(u,U,a),E="Kept rank: "+A[aU],L=R+" stays "+A[aU]+bh+u.of+(r?b6+l:"")+bS):(A=ke(u,U,a),B=r[0],E="Offered "+B+(e?b6+e:""),L="Offered: "+R+" may rise to "+B+bh+u.of+(e?cV+e+cT:"")+"; the card holds the choice."):(A=ke(u,U+1,a-i),t())}}const H=aL===A[aO]?u[bR][A.rung][2]:0
let K=!1
if(H){const e={day:N,key:o,beri:H,entry:S(u.payWord+bB+A[aU]+bh+u.of+b6+R,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(K=!(!n||se[bI](n[cA]||"")||f.ladders[aR](e=>e[az][1]===n[aa])),K)await n[aF]({resource_beri:(n[bt]||0)+H,resource_ledger:[e,...n[c4]||[]][ar](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
O.wealth={...t,amount:(t.amount||0)+H,ledger:[e,...t.ledger||[]][ar](0,20)}}L+=bX+u.payWord+bX+re(H)+" Beri"+(K?b3:"")+bH}if(await r[aF]({...O,service:A,advancement_history:c[aE]([{day:N,kind:aU,label:S(E,80),transaction_key:o}])}),C&&await W(game,b8,B?{key:t,rank:B}:null),!C||aL!==A[aO])return{line:L,politics:null}
const V=c[ar](h)[aR](e=>e&&b7===e[cJ]),J=((e,t,n)=>e[bR][ar](t+1)[af](e=>e[4]).map(e=>e[0]+b6+e[4].map(e=>e[0])[b4](bB)+(n[ab](e[0])?" (a seat is open)":"")))(u,A.rung,q||await _e(game,u,M,A.rung))
return{line:L,politics:{key:t,of:u.of,rank:A[aU],standing:A.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",F[ac]?"Struck "+F[0].n+", one of their own":D[ac]?S(D.map(e=>e.n)[b4](bB),60)+" (merit +"+P+cT:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+M+cT)+(V?"; commended":"")],[u.payWord,H?re(H)+" Beri"+(K?b3:""):"None"]],seats:J[ac]?J:["None: every rung above is earned with merit."]}}}(game,f,b,h,L[aN])
return $&&(n+=$+bX,await W(game,"Crew ranks",{key:"arc:"+L.arc,failed:h})),x&&await W(game,ak,L={...L,politics:x}),l(L,n,$)}const q=f&&f[a2]&&f[a2].file,B=!!E||!(!q||![bL,bd][ab](q[aw]))||!f[a2]&&!!f[aV],z=!!E&&!!a[aC]&&(H(v(a[aC]))||[E.chart?.[aN],E[bL],!f[aV]&&f[a2]?.[aN]][ab](v(a[aC]))),J=E?.[cq]&&U?.key==="sea:"+G(f)+cc+E[c1]
let Q=null
if(!l&&!E&&B&&a[c6]&&(!a[aC]||z)){const e=await N(game,f)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[cf]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[an]||H(n[an])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[an],r=t&&!!((e,t)=>{const n=j(e)
return n[a7](e=>e.ref?.[ad]===t[aa])||n[a7](e=>!e.ref?.[ad]&&[t[an],t[cA]][aR](t=>String(t)[am]()===String(e.ref?.[aN])[am]()))})(D(f),t)
if(a)Q=a
else if(t&&!r){const e=await M(game,w?.[aZ]||{},f[av]),t=v(e?.[cO]?.[a7](e=>cD!==e[aO])?.[a2]||"")
t&&!H(t)&&(Q=t)}}if(!l&&(J||B&&a[c6]&&!Q&&(!a[aC]||z))){if(!E)return u("A night at sea without an active voyage offers no update. Play the scene.")
if(J&&!C&&R?.key!==U.key){const e=await qe(game,E[bL])
if(e[cm]&&e.now===U.at&&w[aZ]["Sailing card"]?.endsWith("|"+e.key))return u("Use the sailing card for today's choice.")}const e=E?.[cq]&&!De(f,w)?ap:aA
return u("Keep the clock still. "+e,e)}if(!l&&L)return u(aI,await Ve(game,L)&&aj)
if(!l&&!E&&H(v(a[aC]||f[a2]?.[aN]||f[aV]?.from)))return u("A sea is not a departure port. Run Do First.")
if(!(l||a[aC]||a[c6]||B)){const e="night:"+c(q?.[ad]||q?.slug||f[a2]?.[aN]||"here")[am]()[ar](0,90)+"@",t=F&&w?.[cL]?.[cW]?.applied?.[a7](e=>/^night:/[bI](e.note)),n=parseInt(w?.[aZ]?.[ba])
if(!t||!t.note[al](e)||!(t.said>y(game)-4)||R?.[c1]>t.said||n>t.said&&n<y(game))return u("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const X=a[aC]&&!z?S(v(a[aC]),80):null
if(!l&&E&&(E.unverified||!E.port))return u("Verify the ship and departure port first.")
const ee=X||Q||(B?await V(game,f,E):f[a2]&&f[a2][aN]||"this place")
if(!ee)return u("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ie=a[bw]?a[bw][ar](0,4):null,le=!l&&!0===a[c6]&&!X,ce=a[bw]&&a[bw][ac]>4?" Only the first 4 reputation entries were written.":""
let de=a[ah]||b_+ee+c5+y(game),fe=!1
const me=async()=>{const e=await M(game,w?.[aZ]||{},f[av])
return"active"===e?.[aO]&&e[cO]?.[ac]&&e[cO].every(e=>cD===e[aO])&&u(aI,aj)}
if(le){const e=De(f,w),t=e?u(e.text,e[bT]):await me()
if(t)return t
fe=await async function(game,e){return await T(game,ba)===e[ar](0,160)||(await W(game,ba,e[ar](0,160)),!1)}(game,y(game)+"|"+ee)}else if(!l){const n=w?.[aZ]||{}
await O(game)
const a=P(ee),r=f[a2]&&f[a2][aN],s=E?.port||!f[a2]&&f[aV]?.from
if(X&&s&&P(s)!==a)return u("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cL]&&w[cL]["Sail plan"],o=!f[aV]&&!B&&r&&P(r)===a
if(f[aV]&&P(f[aV].from)===a&&P(f[aV].to)===a||o||!f[aV]&&(f[av][aR](e=>"Sail confirmation"===e[aN])||i&&i.time===f.time&&(i.from===r||P(i.from)===a)))return u("Finish the departure or Set sail choice first.")
const l=await me()
if(l)return l
const c=n[bn]&&n[bn].departureVisit,p=c&&P(c[a2])===a?c[c1]:null,h=n[aB]||{},m=Object.hasOwn(h,a)?h[a]:null
if(fe=d(m&&(null===p||p<=m[c1])),fe)de=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[ar](-11)
await W(game,aB,e([...n,[a,{key:de,turn:y(game)}]]))}}const ge=f&&f[av]||[]
let ve=null
if(ie&&ie[ac]){const e=await Z(game,f)
if(e){const t=await m(game).getMany(ie.map(e=>e[az])),n=[],a=[]
let r=!1
const s={slug:e[cA],referenceId:e[aa],fileTypeSlug:az},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ie[ac];o++){const l=t[o],c=ie[o]
if(!l){a[bk](c[az])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[cf]||[],f={faction:s,stance:c[c2],note:(c.why||"What the crew did on "+ee)[ar](0,120),since_turn:y(game),last_shift_turn:y(game)},u=d[a7](e=>i(e[az]))
u&&u[c2]===f[c2]&&u.note===f.note||await l[aF]({relations:Fe(game,d,u,f)}),n[bk](l[an]+bX+c[c2])}ve=(n[ac]?"Toward "+e[an]+b6+n[b4](bB)+bS:"")+(a[ac]?" Not found as Factions: "+a[b4](bB)+bS:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else ve="No reputation written: Party names no Player faction with a file."}if(l||fe)return{...u(ve||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:de,reputation:ve}
const Se=(le?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+ee+bS)+(ve?bX+ve:"")+ce,$e=[],xe=[]
if(!le){const e=ge[a7](e=>"Guests aboard"===e[aN])?.[a0]?.[a7](e=>aT===e[cJ]&&"Guests"===e[a_]),t=P(ee),n=Y({trackers:ge})[af](e=>e[a0]?.[aR](e=>"Until"===e[a_]))
for(const a of(e?.[bc]||[])[aE](n)){const e=a?.ref?.[aN]
if(!e)continue
const n=e=>c(a[a0]?.[a7](t=>t[a_]===e)?.text||"")[cI](),r=n("Until"),s=n("Plans")
!r||!t||P(r)!==t||s&&"staying"!==s[am]()||xe[bk]({name:e,until:r}),$e[bk]({name:e,why:s||n("Reason")||"Aboard"})}}const Ie=xe[ac]?bX+xe.map(e=>e[aN])[b4](bB)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",je=E?.[cq]&&await qe(game,E[bL])
return{night:!0===le,island:ee,update_key:de,answer:null,staying:$e,reached:xe,leaving:[],asked:null,reputation:ve,...je?.[cm]&&{sail:je},tell_them:Se+Ie+(je?.[cm]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},run:async(e,{game})=>e[bN]?scripts.sceneBonds({by:bN,request:r(e[bN])}):async function(game,e,t,n){const a=await n()
if(a[cg]||a.done&&a[ah]||Object[cY](t||{})[aR](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bS+s,o=game.currentTurn,l=await x(game,!0),c=l[aZ]?.["Bare runs"],d=c?.t===o?c.s:{},f=d[b9]===i,u="Same answer as before. "+(a[bT]||"Play the scene.")
if(d[b9]===i+"!")throw new Error(u)
return await l[aF]({marks:{...l[aZ],"Bare runs":{t:o,s:{...d,[e]:i+(f?"!":"")}}}}),f?{...a,tell_them:u}:a}(game,b9,e,async()=>{const t=await async function(game){const e=await T(game,b8)
if(!e)return""
const t=await p(game),n=t&&t[aQ]||{},a=n[bi]||[],r=bW+e.key+cc,s=a[a7](e=>e[al](r))
if(!s)return""
await W(game,b8,null)
const i=s[ar](r[ac]),o=t[bP]||{},l=t[ai]||[],c=bW+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[al](bW))}},f=we(await ye(game),t[cU]),u=o.rung||0,m=f&&f[bR][u+1],y=t[an],w=t[bl]||1
if(!f||aL!==o[aO]||l[aR](e=>e&&e[ag]===c))return await t[aF](d),""
let g,k,_=o
if(cF===i){const t=m&&m[5]||0,n=o[b7]||0,a=m&&m[0]===e[aU]?m[1]>w?m[0]+co+m[1]:m[4]&&!(await _e(game,f,w,u))[ab](m[0])?cR+m[0]+df:n<t?"merit "+n+bh+t:"":"the rank changed"
a?(g="Lapsed: "+e[aU],k=y+"'s promotion to "+e[aU]+" lapsed: "+a+". Nothing changed."):(_=ke(f,u+1,n-t),g=cG+_[aU]+": accepted",k=cX+y+" accepts "+_[aU]+bh+f.of+bH)}else ck===i?(g="Declined "+e[aU],k=y+" declined the promotion to "+e[aU]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aU],k=y+" stays out of it this season: no promotion.")
return await t[aF]({...d,service:_,advancement_history:l[aE]([{day:G(await h(game)),kind:bb,label:S(g,80),transaction_key:c}])}),k}(game),n=await Ze(e,game)
if(n[ah]&&null===n[b0]&&(n[aC]||n[bF])){const e=await h(game),t=e[bz][af](t=>Y(e)[aR](e=>z(e,t))),a=(e[av][a7](e=>bM===e[aN])?.[a0][a7](e=>aT===e[cJ])?.[bc]||[])[af](e=>e.ref?.[aN]&&!t[aR](t=>z(e,t))),r=a[ac]?await ze(game):[]
a[ac]&&(n.away=a.map(({ref:{name:e},fields:t})=>({name:e,at:S(c(t?.[a7](e=>b$===e[a_])?.text||""),90),off:r[ab](cE+n[ah]+cc+e)})))}return t?{...n,tell_them:t+(n[a9]?bX+n[a9]:"")}:n}),card(e){if(!(e[aC]||e[bF]&&e[ah]))return null
const t=null!==e[b0],n=c7===e[b0]
return a=e[bF]?Ee("After defeat","The world moves on",t?null:bU,n?"Extra":null):Ee(e[bu]?ak:e[c6]?"Overnight":"Between islands",e[bu]||(e[c6]?"A night on ":"Leaving ")+e[aC],e[bu]?"Update the world after the finale?":e[c6]?bU:bK+e[aC]+"?",n?"Extra":null),r=[...Ye(e[bb]),...t&&!n?[]:Xe(e.away,t),!t&&Me("Bounties, factions and rivals move. It takes one turn.",dq,dr),t&&Oe(n?"World update: next turn":e[bu]?dx:cp),!t&&{type:dt,props:{align:du},children:[{type:b1,props:{label:e[bF]?"Update the world":bK+e[aC],variant:dv,icon:"compass"},on:{press:{action:c7}}},{type:b1,props:{variant:b2,...e.sail?e.sail[dm]?{label:"Back to the helm",turn:ap}:{label:"Skip and sail on",turn:"Continue"}:{label:e[bu]?dx:cp}},on:{press:{action:e.sail?"resume":e[bu]?"deferSeason":cH}}}]}][af](d),Ce({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aE](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Ke(game,t,cH),{...t,answer:cH,tell_them:t.sail?.[dm]?ap:aA})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[b0])throw new Error(aK)
return await(t[bu]?Ge:Ke)(game,t,c7),{...t,answer:c7,tell_them:t[bu]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[ah]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[bb],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[aQ]||{},s=r[bi]||[],i=a[ai]||[],o=bW+n.key+cc,l=i[af](e=>e&&aU===e[cJ]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[a7](e=>e[al](o)),d=i[a7](e=>e&&e[ag]===bW+n.key)
return c||d?{...t,politics:{...n,choice:c?c[ar](o[ac]):{D:ck,S:"out"}[d[a_][0]]||cF}}:(await a[aF]({scene_state:{...r,card_marks:s[aE](o+e)}}),{...t,politics:{...n,choice:e}})}},away:{input:{name:{type:"string"}},async run({name:e},{game,result:t}){const n=await p(game),a=t.away?.[a7](t=>t[aN]===e)
if(null!==t[b0]||!a||!n)throw new Error("This card is answered.")
const r=n[aQ]||{},s=cE+t[ah]+cc,i=s+e,o=(r[bi]||[])[af](e=>e!==i&&(!e[al](cE)||e[al](s)))
return await n[aF]({scene_state:{...r,card_marks:a.off?o:o[aE](i)}}),{...t,away:t.away.map(e=>e===a?{...e,off:!a.off}:e)}}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Ge(game,t,cH),{...t,answer:cH,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[b0])throw new Error(aK)
return await Ke(game,t,cH),{...t,answer:cH,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

