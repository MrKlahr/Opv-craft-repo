// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="update_key",ai="advancement_history",aj="Run World Update with season true.",ak="Season finale",al="startsWith",am="toLowerCase",an="$name",ao="Run Sail with progress true.",ap="specialization",aq="slice",ar="primaryFaction",au="operationAvailability",av="trackers",aw="fileTypeSlug",ax="Sail voyage",ay="Run World Update with update_key ",az="faction",aA="World departures",aB="island",aC="core_power",aD="concat",aE="update",aF="technique",aG="ultimate_slot",aH="Use the finale's World Update choice for this departure.",aI="offered",aJ="Defeat update",aK="Run Do First.",aL="tell_them",aM="Already answered.",aN="serving",aO="name",aP="status",aQ="threat_rank",aR="scene_state",aS="marks",aT="This world update is already done. Play on.",aU="records",aV="rank",aW="travel",aX="Player faction",aY="replace",aZ="some",a$="Finish the approved World Update first.",a_="label",a0="fields",a1="place",a2="Sea offer",a3="attributes",a4="techniques",a5="find",a6="character",a7="World offer",a8="politics",a9="entries",ba="ship-compartment",bb="max_stamina",bc="dead",bd="civilian",bf=" of ",bg="card_marks",bh="string",bi="level",bj="master",bk="push",bl="flatMap",bm="finale:",bn="npc_type",bo="relationships",bp="wu:",bq="resource_beri",br="season",bs="skill",bt="stamina",bu="indexOf",bv="reputation",bw="reduce",bx="people",bz="deserter",bA=", ",bB="vital_status",bC=":yes",bD="noncombatant",bE="defeat",bF="Finale offer",bG=". Tell it in 1 sentence.",bH="Update the world after ",bI="test",bJ="ship",bK="Split Party",bL="recruit",bM="lastIndexOf",bN="service",bO="No bounty was raised.",bP="rungs",bQ=".",bR="next_call",bS="Update the world now?",bT="skills",bU="Run Fight.",bV="Scene cast",bW="pol:",bX="join",bY=" ",bZ="Quest log",b$="number",b_="Whereabouts & Task",b0="after ",b1="answer",b2="Button",b3="secondary",b4=" to the crew purse",b5="defected",b6=": ",b7="merit",b8="Politics",b9=":",ca="the last island",cb="relations",cc="run_again",cd="upgrade_cost",cf="soldier",cg="defeat:",ch="decline",ci="split",cj="forEach",ck="eligible",cl="revolutionary",cm=" needs level ",cn="Not this time",co="started",cp=" to ",cq="isPlayer",cr="none",cs="normal",ct="maximum_core_power",cu="flunky",cv="summon",cw="max_hp",cx="bounty",cy=" (Day ",cz="Season order",cA="played",cB="off:",cC="accept",cD="Promoted to ",cE="no",cF="kind",cG="dawn island",cH="jobs",cI="deeds",cJ="ready",cK="episodes",cL="Commended: ",cM="Demoted to ",cN="no seat of ",cO="trim",cP="Party",cQ="side",cR=" (",cS="$slug",cT="Recovery",cU="Defeat",cV="Promoted: ",cW="values",cX=" (rolled ",cY=")",cZ="refused",c$="npc",c_="open",c0="turn",c1="stance",c2="resource_ledger",c3=" at turn ",c4="night",c5="yes",c6="crew",c7=" is now ",c8=" struck ",c9=" is free",da="Faction",db="isSafeInteger",dc="max_health",dd="Monster",df="names",dg="facts",dh="manual",di="hostile",dj="Reserves",dk="#d9c9a3",dl="text-sm",dm="Actions",dn="stretch",dp="default",dq="reported",dr="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,f=e=>new Set(e),u=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(da),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bh==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cO](),n=/#[0-9a-f]{6,}$/i[bI](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bI](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bI](t)?t[aY](/#[0-9a-f]+$/i,"")[ci]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[aq](1))[bX](bY):e},S=(e,t)=>{const n=String(e??"")[aY](/\s+/g,bY)[cO]()
return n[ac]>t?n[aq](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},W=(game,e)=>I(game,aS,e),T=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aS]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aE]({[e]:r})}(game,aS,e,t),j=e=>aU===e[cF]&&"Vessel"===e[a_],D=e=>e[av][a5](e=>"On Ship"===e[aO]),F=e=>e?.[a0]?.[a5](j)?.[a9]||[],U=e=>[bJ,ba][ab](e[a1]?.file?.[aw]),N=async(game,e)=>{const t=e[a1]?.file
return U(e)?bJ===t[aw]?t:(await game.files("Ship Compartment").get(t))?.ship:null},R=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function M(game,e,t){const n=e&&e.Season,a=((t||[])[a5](e=>bZ===e[aO])||{})[a0]||[],r=n&&n[aO]?n[aO]:String((a[a5](e=>"Current season"===e[a_])||{}).text||"")[cO]()
return!r||/^not set$/i[bI](r)?null:game.files("Arc").get(r)}let O={}
async function C(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return O=t?JSON.parse(t[1]):{},O}function P(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[am]().normalize("NFD")[aY](/[\u0300-\u036f'’"]/g,"")[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aY](/^-|-$/g,""))(e)
return O[t]||t})(t),a=bh==typeof n?n[aY](/-/g,bY):t[am]()
return["goa kingdom",cG,"foosha village","grey terminal","mt colubo"][ab](a)?cG:Object.hasOwn(w,a)?w[a]:a}function E(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[bs]||{},technique:t[aF]||{},ultimate:t.ultimate||{}}}const A=e=>null==e?null:bh==typeof e?e:e[ad]||e.slug||null,L=(e,t)=>(e?.innate?.[bT]||[])[af](e=>{return a=t,A((n=e)[bs])===A(a[bs])&&(n[ap]||"")===(a[ap]||"")
var n,a})[bw]((e,t)=>e+(t[aV]||1),0),q=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cd]||0):0,B=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function z(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aO]?.[am]()===t[aO][am]()}const K=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bI](e)
async function G(game,e,t){if(!t)return null
const n=t.chart,a=e[a1]?.file,r={unverified:!0}
if([bJ,ba][ab](a?.[aw])){if(!t[co]||!t[bJ]||!a[ad])return r
const e=bJ===a[aw]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bJ]))?.$referenceId?t:r}return e[aW]?v(e[aW].from)===t[bJ]?t:null:"location"!==a?.[aw]?null:n&&!n.deck&&e[a1][aO]===n[aO]&&n.ref&&n.ref===a[ad]?t:K(e[a1][aO])?r:null}const J=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aW]&&e[aW].from)return v(e[aW].from)
if(e[a1]&&!U(e))return e[a1][aO]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aS]?.["Lost ships"]||{},a=t?.[cH]?.[ax]?.[bJ]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[an]||""})(game,e,n),r=F(D(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aO])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cW]()],i=s[1]?s[af](await async function(game,e){const t=e[av][a5](e=>cP===e[aO])?.[a0][a5](e=>aX===e[a_])?.[a9]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aO])
return Object.assign(e=>R(e.captain,n)||R(e[az],t?a:n?.[ar]),{r:t,pf:a,pc:n})}(game,e)):s
return 1==i[ac]?i[0][an]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await W(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[aq](s[bM](cp)+4)[cO]())||null
const i=r&&a[a[ac]-1],o=i?i[aY](/^day\s+\d+\s*/i,""):""
return o[ab](cp)&&v(o[aq](0,o[bM](cp))[cO]())||null}(game,e),V=e=>Number[db](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[a_]||e.time)||""))||[0,0])[1])
function Q(e){const t=[]
for(const n of e[bx]||[])n[cq]&&!t[ab](n[aO])&&t[bk](n[aO])
for(const n of H(e)){const e=n.ref&&n.ref[aO]
e&&!t[ab](e)&&t[bk](e)}return t}const Y=e=>e[av]?.[a5](e=>cP===e[aO]),H=e=>Y(e)?.[a0][bl](e=>aU===e[cF]&&aX!==e[a_]&&e[a9]||[])||[],X=e=>Y(e)?.[a0][a5](e=>aU===e[cF]&&aX===e[a_])?.[a9]?.[0]
async function Z(game,e,t){const n=X(e),a=n?.ref,r=a?.[ad]||a?.[aO],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aO]!==s[an]){const{name:t,...r}=Y(e)
r[a0]=r[a0].map(e=>e[a9]?.[ab](n)?{...e,entries:e[a9].map(e=>e===n?{...e,ref:{...a,name:s[an]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function ee(e,t,n){if(!t||t[aa]!==X(n)?.ref?.[ad]||t[aP]&&"active"!==t[aP]||!e[aa]||fe(e)||aN===e[bN]?.[aP]||ve(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[au])&&r.every(e=>s(e[aP]))}async function te(game,e,t,n,a,u){const p="grow:"+c(n)[cO]()[am](),h=e[ai]||[],m=h[a5](e=>e&&e[ag]===p)
if(m)return{skip:e[an]+" already resolved this world update ("+m[a_]+"). Nothing changed."}
const y=e[bi]||1,w=y<t?await game.roll("1d4",{reason:e[an]+" growth",show:cr}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...u||{},advancement_history:[...h,{kind:bi,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cX+w.total+cY:""),transaction_key:p}]}
if(k>y){const t={$type:a6,name:e[an],level:y,npc_type:e[bn],attributes:e[a3],skills:e[bT],techniques:e[a4],flaws:e.flaws,hp:e.hp,stamina:e[bt],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e.flaw_files,innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),f="monster"===c.$type
delete c.$type
const u=(e,t)=>{if(!t)return null
const n=e||{}
return n[bh==typeof t?t:t[ad]]||n[bh==typeof t?t:t.slug]||null},p=e=>u(a[bs],e),h=e=>u(a[aF],e),m=c[bi]||1,y=c[bn]||cs,w=i(1,o(30,t)),g=n||y,k={name:c[aO],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bi]=w,c[bn]=g
const _=e=>{const t=h(e[aF])
return t?(t.technique_level||0)-(t[aC]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aC]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[bs])
if(!e)return null
t+=q(e,i(1,n[aV]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aF])
return d(t)&&(cr===t.core||t.mode&&aF!==t.mode)},$=e=>{const t=h(e[aF])
if(S(e))return e[aC]
const n=v(t)
return null!=n?n:o(23,t&&b$==typeof t[ct]?t[ct]:23)}
if((()=>{for(const e of c[a4]||[]){const t=v(h(e[aF]))
null!=t&&(e[aC]=t)}})(),f){for(const e of c[a4]||[]){const t=_(e)
if(null==t){k[cZ][bk]("no Technique file for a row")
continue}const n=(e[aG]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aC]&&(e[aC]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,W=(c.flaws||[])[bw]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aD](e?.flaws||[],a)
return a[aZ](e=>((e,t,n)=>A(t.flaw)===A(n.flaw)&&((t[ap]||"")===(n[ap]||"")||!(t[ap]&&n[ap])&&new Set(e[af](e=>A(e.flaw)===A(t.flaw)&&e[ap]).map(e=>e[ap])).size<2))(r,e,n))?0:q(t,Math.max(1,n[aV]||1),0)})(c,(n=t.flaw,u(a.flaw,n)||(c.flaw_files||[])[a5](e=>A(e.flaw)===A(t.flaw))||{}),t)
var n},0),T=c.race_mods||{},j=e=>(T.race?.[e]||0)+(T.subrace?.[e]||0),D=j("skillPointBonus"),F=()=>{return e=w,(bj===(t=g)?25+7*(e-1):[cf,cu,cv][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,W)+D
var e,t},U=()=>(c[bT]||[])[bw]((e,t)=>e+q(p(t[bs])||{},t[aV],L(c,t)),0),N=(e,t=c[bT])=>(t||[])[bw]((t,n)=>t+((p(n[bs])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bw]((e,t)=>e+t.initial+i(0,n[aV]-1)*t.per_rank,0),0),R=()=>c[a4]||[],M=["strength","agility","mind","spirit","guts"],O={...c[a3]||{}},C=M[bw]((e,t)=>e+(O[t]||0),0)
if(C>x)k[cZ][bk]("attributes over budget ("+C+"/"+x+"): unchanged")
else if(C>0){const e={}
for(const t of M)e[t]=(O[t]||0)/C
for(const t of M)O[t]=i(O[t]||0,o(I,l(e[t]*x)))
let t=x-M[bw]((e,t)=>e+O[t],0)
for(;t>0;){const n=M[af](e=>O[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-O[n]-(e[t]*x-O[t])||M[bu](t)-M[bu](n)),O[n[0]]++,t--}c[a3]=O}for(let e=!0;e;){e=!1
const t=(c[bT]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aV]-e.k[aV]||e.i-t.i)
for(const{k:n}of t){const t=p(n[bs])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aV]+L(c,n)+1>B(t,w)||(t[cd]||0)<=0||F()-U()<t[cd]||(n[aV]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bj===t?l+2+(e-1):[cf,"swarm",cv][ab](t)?6+2*n+3*a+3*r+4*s:cu===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-R()[bw]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aG]>0?i(0,n-(5*t[aG]+3)):n)},0),E=()=>R()[af](e=>!(e[aG]>0||null==b(e)||S(e))),z=(e,t)=>e[aC]+1<=$(e)&&b(e)+1<=t
for(;;){const e=E()[af](e=>b(e)<w&&z(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||R()[bu](e)-R()[bu](t)),e[0][aC]++}const K=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[aq](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of K)P()>=1&&z(t,w+3)&&(t[aC]++,e=!0)}for(const e of R()[af](e=>e[aG]>0&&null!=b(e)))for(;z(e,w+3)&&!((b(e)+1>5*e[aG]+3?1:0)>P());)e[aC]++
P()<0&&k[cZ][bk]("technique points overspent before build-up ("+P()+cY)
for(const e of R()){const t=b(e)
null!=t&&t>w+3&&k[cZ][bk]("a Technique at "+t+" is above level + 3")}const G=c.stat_mods||{},J=t=>N(t)-N(t,e[bT]||[]),V=c[a3]||{},Q=cu===g?15:Math.ceil((50+5*V.strength+10*V.guts+10*w+(G[dc]||0)+J(dc))*(bj===g?2:[cf,cv][ab](g)?.5:1))+j("healthBonus"),Y=(8+2*V.spirit+2*V.mind+4*w+(G[bb]||0)+J(bb))*(bj===g?2:1)+j("staminaBonus")
return b$==typeof e.hp&&(c.hp=Q),b$==typeof e[bt]&&(c[bt]=Y),k.attributes_left=x-M[bw]((e,t)=>e+((c[a3]||{})[t]||0),0),k.skill_left=F()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-R()[af](e=>e[aG]>0)[ac]),k[cw]=Q,k[bb]=Y,{sheet:c,report:k}}(s(r(t)),k,e[bn],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a4],aF),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[cj]((e,t)=>{e&&(r[aF][n[t]]=e)})
const s=a[bl](e=>e&&"boost"===e.core?t(e.skill_grants,bs):[]),i=[...f(t(e[bT],bs)[aD](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[cj]((e,t)=>{e&&(r[bs][i[t]]=e)}),r}(game,t))
_[bi]=k
for(const e of[a3,bT,a4])null!=n[e]&&(_[e]=n[e])
e.hp>=e[cw]&&null!=n.hp&&(_.hp=n.hp),e[bt]>=e[bb]&&null!=n[bt]&&(_[bt]=n[bt])}return await e[aE](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ne="World update",ae=e=>e[af]((t,n)=>t&&e[bu](t)===n),re=e=>c(e)[aY](/\B(?=(\d{3})+$)/g,","),se=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,ie=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,oe=(e,t)=>t?ie[bI](e[an]+bY+(e.keywords||[])[bX](bY))&&!/neo[ -]marine/i[bI](e[an]):(e=>[e[ar],e[az]][aD](e.factionTies||[])[aZ](e=>se[bI](e?.slug||(bh==typeof e?e[ci]("#")[0]:""))))(e),le=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],ce={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},de=(e,t)=>ce[t?e[bn]:e[aQ]]||.2,fe=e=>["marine","cipher-pol"][ab](e[cQ])&&bz!==(e[bN]||{})[aP],ue=(e,t)=>i(1e6*(le[a5](([t])=>(e[bi]||1)>=t)||[0,1])[1]*de(e,t),t?0:e[cx]||0)
async function pe(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,f]of a.got){const u=t.get(f||n)||t.get(n)
if(!u||f&&u[aa]!==f||fe(u))continue
const p=r.get(u[aa])||{c:u,to:u[cx]||0,rows:[]},h=p.to
if([...u[ai]||[],...p.rows][aZ](e=>e?.[ag]===o))continue
const m=h<=1e3&&u.effective_flaws?.[aZ](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][a5](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bk]({day:a.day,kind:cx,label:S("Bounty "+re(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(u[aa],p),d&&i[bk](u[an]+" defeated "+c),e[bk](u[an]+bY+re(y)+" Beri for beating "+c+cR+(y===h?"no higher":h?"raised from "+re(h):"a first bounty")+(m?", taken for a pet)":cY)))}e[ac]&&s[bk]("WANTED: "+e[bX]("; ")+". "+a.why+cy+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[bX](". ")+cy+a.day+cY,i:[a[aB]]}])}for(const{c:e,to:t,rows:n}of r[cW]()){const r=a.get(e[aa])
await e[aE]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ai]||[])[aD](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cW]())await e[aE](t)
return s}const he=e=>e.map(e=>e[0]+" beating "+e[2])[bX](bA)
async function me(game,e,n,a,r,s,i){const o=r[cI]
s||(s=o[bx][ac]?(await game.files(g).getMany(o[bx])).filter(d).map(e=>({n:e[an],c:e})):[],i=o[az]&&await m(game).get(o[az]))
const l=o.need.splice(0,20),c=new Map(s.map(e=>[e.n,e.c])),u=l[af](e=>!c.has(e))
u[ac]&&(await game.files(g).getMany(u)).forEach((e,t)=>c.set(u[t],e))
const p=l[af](e=>!c.get(e)),h=await k(game,dd,p)
for(const e of l){const t=!c.get(e),n=c.get(e)||h[p[bu](e)]
n&&o.foes[bk]([e,{n:e,w:ue(n,t),law:oe(n,t),major:n[cx]>0||bj===n[bn]||!t&&de(n)>.2&&c6!==n[aQ]}])}if(o.need[ac])return
const y=o.members.splice(0,10),w=new Map,v=new Map,S=f(),$=f(),x=y[af](e=>e!==n[aa]),I=await k(game,g,x)
for(const t of y[ab](n[aa])?[n,...I]:I){if(!t)continue
if(w.set(t[an],t),!y[ab](t[aa])||!ee(t,i,e))continue
_(t[ar])||v.set(t[aa],{c:t,edit:{primaryFaction:{slug:i[cS],referenceId:i[aa],fileTypeSlug:az}}})
const a=/\bpirates$/i[bI](i[an])||/\bpirate crew\b/i[bI](i.description||"")
se[bI](i[cS])||!a&&fe(n)||$.add(t[an]),_(t[ar])&&_(t[ar])!==i[aa]||!a||S.add(t[an])}if(o.fights[ac]){const i=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:u}=o,p=new Map(o.foes),h=Q(a),m=f(o.crewIds||[e[aa]])
for(const e of r[cW]())m.add(e[aa])
const y=e=>(e.learned||[])[aD](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bI](e),v=f([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&c$===e[aw]?c$:a6,n=_(e)
!n||v.has(n)||S[t][ac]>=(c$===t?4:6)||(v.add(n),S[t][bk](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aZ](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[bo]||[])t&&!h[ab](t[aO])&&c[aZ](e=>y(t)[aZ](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bx]||[])!e[cq]&&e.file&&[a6,c$][ab](e.file[aw])&&!h[ab](e[aO])&&$(e.file)
const x=(await k(game,g,S[a6]))[aD](await k(game,"NPC",S[c$])),I=n.map(e=>e.c)[aD](x)[af](e=>e&&!m.has(e[aa])&&oe(e)&&bc!==e[bB]),W=e=>!e[aQ]||["grunt",bd][ab](e[aQ]),T=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aO]),j=[],D=[]
for(const e of c){const n=t(u[e.key]||{})[af](([e])=>{return r.has(e)&&!fe(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cQ]&&!t[cx]&&b5!==t[au]&&se[bI](b(t[ar]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bd!==r.get(e)[cQ]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[df][aZ](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[df][ab](t[an])?[]:(t[bo]||[])[af](e=>e&&T(e)),a=t=>w(t,e.day)&&/: saw them fight/[bI](t),r=n[bl](y)[af](a)
return r[ac]&&(!e.ambiguous||t[bo][aZ](t=>e[df][ab](t[aO])&&y(t)[aZ](e=>a(e)&&r[aZ](t=>t[ci](b9)[0]===e[ci](b9)[0]))))&&!n[aZ](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>W(e)-W(t))[0],l=o&&W(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?j[bk]({...c,why:"The crew fought Marine or Government forces"}):o?j[bk]({...c,why:o[an]+" saw the fight"}):n[aZ](e=>e[3])&&D[bk](c)}return{deeds:j,open:D}}(game,n,s,e,w,S,$,o,a.Watched)
if(o.law)for(const e of[cI,c_])i[e]=i[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[an])}))[af](e=>e.got[ac])
const l=await pe(i[cI].map(e=>({...e,island:r[aB]})),w,a,v)
r[dg][bk](...l)
for(const e of i[c_]){const t=r[c_][a5](t=>t[0]===e.id)
t?t[2][bk](...e.got):r[c_][bk]([e.id,e.day,e.got,r[aB]])}}else await pe([],w,a,v)
if(!o.members[ac]){for(const[e,t,n]of r[c_])r[dg][bk]("Unreported: "+he(n)+cy+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!o.fights[ac]||r[c_][ac]||r[dg][aZ](e=>e[al]("WANTED:"))||r[dg][bk](bO),delete r[cI]}}async function ye(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const we=(e,t)=>t&&e.ladders[a5](e=>e[cQ]===t)||null,ge=(e,t,n)=>e[bP][t+1]?"Merit "+(n||0)+bf+(e[bP][t+1][5]||0)+" for "+e[bP][t+1][0]:"The top of the ladder",ke=(e,t,n)=>({rank:e[bP][t][0],rung:t,gives:e[bP][t][3],status:aN,merit:n||0,standing:ge(e,t,n)})
async function _e(game,e,t,n){const a=[]
for(let r=e[bP][ac]-1;r>n;r--){const n=e[bP][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a6})))).some(e=>e&&(bc===e[bB]||[b5,bc,"captured"][ab](e[au])))&&a[bk](n[0])}return a}async function be(game,e){const t=(await x(game,!1)||{})[aS]||{},n=(t.Season||t[ak]||{}).arc,a=t[cz],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await T(game,cz,{arc:n,failed:e}),e)}const ve=(e,t)=>bc===e[bB]||bc===e[au]||e[cw]>0&&e.hp<=-e[cw]||bc===((e,t)=>t[bx][a5](t=>t.file?.[ad]===e[aa]))(e,t)?.out,Se=e=>b$==typeof e?e:e?.day||Number(/\bday\s+(\d+)/i.exec(e?.[a_]||e)?.[1])||0,$e=e=>e[cw]>0&&(e.hp<e[cw]||e[bt]<e[bb])
function xe(e,t){if(!(t>0))return[]
for(const n of Object.keys(e))Se(e[n])||(e[n]=t)
return Object.keys(e)[af](n=>Se(e[n])<t).sort((t,n)=>Se(e[t])-Se(e[n]))[aq](0,24)}const Ie=e=>({tell_them:e,next_call:null,run_again:null}),We=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aD]([n])
function Te(e,t){const n=t?.fight?.now,a=t?.[cH]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[av][aZ](e=>"Valor combat"===e[aO])?s(bU):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cT]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cT].pending[0])+bQ):e[av][aZ](e=>"Challenge Meter"===e[aO])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aS]?.[bV]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}async function je(game,t,u){const w=await x(game,!0),v={...w[aS]},$=v[ak],I=v[ne],W=/^season:/[bI](t),T=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),j=e=>T("The world update is under way"+e+". Tell the player nothing yet.",{run_again:ay+t+bQ})
if(I&&I.key===t||W&&$&&$[ah]===t&&$.done)return T(aT,{done:!0})
const D=await h(game),F=await p(game)
if(W&&(!$||$[ah]!==t||!(await Ee(game))[ab](bm+t+bC)))return T("Use the finale's World Update card: the player answers it first.",$?.[ah]===t&&await qe(game,$)?{next_call:aj}:void 0)
const U=(await Ee(game))[a5](e=>e[al](bp+t+b9)),N=Oe(v),R=t[al](cg),O=t[al]("sea:"),C=v[aJ]?.key===t&&v[aJ]
if(!W&&U!==bp+t+bC)return T(U?"The player said no to this World Update. Play on.":O?"Only the player starts this, on the sailing card. Continue the scene.":R?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=Te(D,w)
if(P)return T(P.text,{next_call:P[bR]||null})
if(O){const e=v[a2]
if(e?.key!==t||I?.[c0]>e[c0]||w[cH]?.[ne]&&w[cH][ne].key!==t)return T("This sailing offer has passed. Follow Do First.")
const n=w[cH]?.[ax]
if(null!=n?.stopped||n?.[dh]?.stop||D[bx][aZ](e=>"enemy"===e[cQ]&&!e.out))return T("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[cJ])return T("Settle the defeat first. Run Do First.",{next_call:aK})
if(R&&!C&&w[cH]?.[ne]?.key!==t&&(!(N?.[cJ]&&null!=N[aI]&&N.key===t&&t===cg+N.id&&Pe(v)[c0]<=N[aI])||I?.[c0]>N[aI]))return T("That defeat is no longer current. Run Do First.",{next_call:aK})
if(v["Other ships"]&&(await scripts.otherShips({calendar:'{"tick":1}'})).advanced)return j("")
const E=V(D),A=Q(D),L=new Map
let q={...v.Wounded},B=(w[cH]||{})[ne]
B=B&&B.key===t?s(r(B)):null
let K=!B,Y=!!B?.[cI]
if(B)B[cI]&&(await me(game,D,F,v,B),K=!0)
else{const r=await M(game,W?{Season:$}:v,D[av]),s=O?"sea":R?(C||N)[a1]||"the battlefield":W&&$[aB]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await J(game,D,await G(game,D,w[cH]?.[ax]))||ca,o=F&&F[ai]||[],l=I&&I.n<=o[ac]?I.n:0,u=l?0:r&&r.opened_day||0,p=e=>c(e)[am]()[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=f(),x=new Map,T=[]
o[cj]((e,t)=>{"xp"===e?.[cF]&&/^Defeated /[bI](e[a_]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),x.set(e.day,(x.get(e.day)||0)+1),t>=l&&(e.day||0)>=u&&T[bk]({h:e,i:t}))})
const j=T[aq](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:x.get(e.day)>1,names:ae(e[a_][aq](9)[ci](bA)[aD](n(h[e[ag]]||{}).flat()))})),U=ae(j[bl](e=>e[df])),P=(r&&r[cK]||[])[af](e=>cA===e[aP]),K=ae(U[aD](P[bl](e=>e.opponents||[]),[r&&r.season_power])),Q=ae(K[aD](P[bl](e=>e.cast||[])))[af](e=>!A[ab](e))[aq](0,10),ee=await k(game,g,Q),te=Q.map((e,t)=>({n:e,c:ee[t],hit:U[ab](e)}))[af](e=>e.c)
for(const e of te)L.set(e.n,e.c)
const ne=[],re=await Z(game,D,!0),ie=[],oe=ae((r&&r.factions||[]).map(_))[af](e=>re&&e!==re[aa])[aq](0,4)
for(const e of await k(game,da,oe)){if(!e)continue
const t=e.roster||[],n=te[af](e=>t[aZ](t=>_(t.member)===e.c[aa])),r=n[af](e=>e.hit&&!ie[ab](e.n)).map(e=>e.n)
ie[bk](...r)
const i=r[ac]?null:n[a5](e=>(e.c[bo]||[])[aZ](e=>A[aZ](t=>p(t)===b(e.person)||t===e[aO])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)),o=e[cb]||[],l=o[a5](e=>_(e[az])===re[aa]),c=l?l[c1]:"",d=r[ac]?[di,"at_war"][ab](c)?null:di:i&&["","unaware","neutral","wary"][ab](c)?"friendly":null,f=t.map(e=>{const t=n[a5](t=>_(e.member)===t.c[aa])
return t&&bc===t.c[bB]&&bc!==e[aP]?{...e,status:bc}:e}),u=f[aZ]((e,n)=>e!==t[n])?{roster:f}:{}
if(d){const t=r[ac]?"the crew beat "+r[bX](bA):i.n+" stands with the crew",n={faction:{slug:re[cS],referenceId:re[aa],fileTypeSlug:az},stance:d,note:S("Day "+E+bA+s+b6+t+bQ,120),since_turn:y(game),last_shift_turn:y(game)}
u[cb]=We(game,o,l,n),u.history=(e.history||[])[aD]([{day:E,kind:"relation",entry:n.note}]),ne[bk](e[an]+c7+d+" toward the crew ("+t+").")}a(u)[ac]&&await e[aE](u)}const le=D[av][a5](e=>bK===e[aO]),ce=le?.[a0][a5](e=>aU===e[cF])
let de=ce&&ce[a9]||[]
if(ce){const e=H(D),n=D[bx][af](t=>e[aZ](e=>z(e,t))),a=(await Ee(game))[af](e=>e[al](cB+t+b9)).map(e=>e[aq](5+t[ac]))
if(de=de[af](e=>!n[aZ](t=>z(e,t))&&!a[ab](e.ref?.[aO])),de[ac]!==(ce[a9]||[])[ac]){const{name:e,...t}=le
await game.currentState.update({trackers:{[e]:{...t,fields:le[a0].map(e=>e===ce?{...e,entries:de}:e)}}})}}const fe={},ue=[]
let pe=0
for(const e of de){const t=e.ref?.[aO]
if(!t)continue
const n=c(e[a0]?.[a5](e=>b_===e[a_])?.text||"")[cO]()[ci](/[,—–·|]|\s+-\s+/)[0][cO](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
fe[t]=[a,s],s>=2&&(ue[bk](n||t),s>pe&&(pe=s))}de[ac]&&ne[bk]("Away from the crew: "+de.map(e=>e.ref[aO])[bX](bA)+bQ+(ue[ac]?" Still at "+ae(ue)[aq](0,2)[bX]("/")+cR+pe+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const he=e=>K[ab](e.n)&&e.n===e.c[an]&&!ve(e.c,D)&&e.c.hp>0&&!e.c[bD]&&!["legend",c6,bd][ab](e.c[aQ])&&[cs,bj][ab](e.c[bn]||cs),ye=te[af](he).sort((e,t)=>t.hit-e.hit)[aq](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[aR]?.last_recovery_scene?.[ci]("|")[0],a=n&&w[cH]?.[cT]?.applied?.[a5](e=>e.text===n)
q[e[aa]]=i(t,I?.day||0,V({time:a?.note?.[ci]("@").pop()}))}
for(const{n:t,c:n,hit:a}of te)if(a&&t===n[an]&&!n[bD]&&$e(n)&&!ve(n,D)){const a=j[af](e=>e[df][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[aq](-32).reverse()[a5](e=>"xp"===e[cF]&&"Lessons from defeat"===e[a_]&&e.day>0)
t&&F&&$e(F)&&!ve(F,D)&&e(F,t.day)}for(const{c:e,hit:t}of ye)t||!$e(e)||e[aa] in q||(q[e[aa]]=E)
if(B={key:t,island:s,n:o[ac],ri:0,facts:ne,open:[],hidden:[],day:E,...a(fe)[ac]&&{away:fe},heal:xe(q,E),rivals:ye.map(e=>[e.n,e.hit?1:0,e.c[aa]])},F){const t=function(t,n,a,r,s,i){const o=se[bI](a?.[cS]),l=a&&a[aa]===X(t)?.ref?.[ad],c=H(t).map(e=>e.ref)[af](d)
if(o&&bz!==n[bN]?.[aP]&&(r=[]),!l&&!r[ac])return
const f=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:f,members:ae([n[aa],...c.map(e=>e[ad]||e[aO])]),crewIds:ae([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:ae(r[bl](e=>e[df])),people:i.map(e=>e.c[aa])}}(D,F,re,j,h,te)
t&&(Y=t.need[ac]>10||t.members[ac]>8,B[cI]=t,await me(game,D,F,v,B,te,re))}}const ee=o(30,(F&&F[bi]||1)+2),re=F?F[an]+"'s crew":"the crew"
for(;!Y&&B.ri<B.rivals[ac]&&Date.now()-u<1200;){const[e,n,a]=B.rivals[B.ri++],r=L.get(e)||await game.files(g).get(a||e)
if(K=!0,!r||a&&r[aa]!==a||ve(r,D)||r.hp<=0)continue
const s="Day "+E+": beaten by "+re+" at "+B[aB]+". ",i=await te(game,r,ee,t,!1,n?{situation:S(s+c(r.situation||"")[aY](/^Day \d+: beaten by [^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bk](r[an]+" grew to level "+i.to)}if(!K&&B.heal?.[ac]&&E>=B.day){const e=await scripts.otherShips({calendar:r({job:B,ms:1200-Date.now()+u})})
B=e.job,q=e.wounded,K=!0}const ie=B.rivals[ac]-B.ri
ie||K||B.recruited||!n(v[dj]||{})[aZ](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dj]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[db](a[bq])||a[bq]<1e4)continue
const o=[{day:l(r/1440),key:bL,beri:-1e4,entry:("Recruited one replacement at "+s+bQ)[aq](0,300)},...a[c2]||[]]
await a[aE]({resource_beri:a[bq]-1e4,resource_ledger:o[aq](0,20)[aD](o[aq](20)[af](e=>e?.key&&!["shop",bL][ab](e.key))[aq](0,40))}),i[e]={...t,ready:t[cJ]+1,missing:t.missing[aq](1),hiredAt:r}}t[dj]=i,n.recruited=s}(game,t,v,B),K=!0)
let oe=null
if(!ie&&!K)try{oe=await scripts.nextCanonEvent({...!R&&!O&&{island:B[aB]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
oe={tell_them:c(e&&e.message||e)}}const le=oe?await x(game,!0):w,ce={...le[cH]||{}}
if(!oe)return await le[aE]({marks:{...v,Wounded:q},jobs:{...ce,[ne]:B}}),j(ie?cR+ie+" rivals to go)":"")
delete ce[ne]
const de={...le[aS]||{},[ne]:{key:t,turn:y(game),day:E,n:B.n,open:(I&&I[c_]||[])[aD](B[c_]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
C&&delete de[aJ],W&&(de[ak]={...de[ak],done:!0}),await le[aE]({marks:de,jobs:ce})
const fe=!R&&!W&&ce[ax]?.[co]&&de["Voyage underway"],ue=ao,pe=oe[bR]||oe[cc]
return T((e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"")(F)+"World update "+(O?"at sea":b0+(R?"the defeat":B[aB]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[dg][bX](bY)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[bX]("; ")+bQ:"")+(oe[aL]?bY+oe[aL]:"")+(W?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":fe?(pe?" Finish the calendar step first.":"")+" Keep the clock still. "+ue:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B.recovered?.[ac]?"\nHidden from the player. Keep out of the story. "+B.recovered[bX]("; ")+bQ:""),{done:!0,after:B[aB],facts:B[dg],news:oe.news||[],unreported:(B[c_]||[]).map(e=>({id:e[0],deed:he(e[2]),day:e[1]})),next_call:pe||(fe?ue:null)})}const De=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Fe=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ue=(e,t)=>Fe({gap:cr},[De(e,"#fcd34d","font-serif font-bold"),t?De(t,dk,dl):null]),Ne=e=>De(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Re=(e,t)=>Fe({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[De(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),De(t,"#f1e6cf","flex-1 min-w-0 text-sm")]),Me=(e,t,n,a)=>Fe({gap:cr,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[De(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),De(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?De(n,"#3a2414","truncate text-xs italic"):null,a?Ne(a):null]),Oe=e=>!e?.[cU]?.gone&&e?.[cU],Ce=(game,e)=>scripts.sailPlan({by:ck,ship:e,turn:y(game)})
function Pe(e){const[t,a]=c(e[a7]||"")[ci]("|")
return[e[a2]||{turn:0},...n(e[aA]||{}),{turn:Number(t),key:b0+a+c3+t}].sort((e,t)=>t[c0]-e[c0])[0]}const Ee=async game=>(await p(game))?.[aR]?.[bg]||[]
async function Ae(game,e){const t=e?.[aS]||{},n=t[ne],a=Oe(t),r=await Ee(game)
return[e?.[cH]?.[ne],t[aJ],a&&{key:a.key,turn:a[aI]},t[a2],Pe(t)][a5](e=>e?.key&&e.key!==n?.key&&!(n?.[c0]>e[c0])&&r[ab](bp+e.key+bC))?.key}async function Le(game,e,t){const n=await p(game)
null!==e[b1]&&u(aM),n||u("No player character to keep the answer on.")
const a=n[aR]||{},r=a[bg]||[],s=await x(game,!1),i=s?.[aS]||{},o=Oe(i)
if(e.sail){r[aZ](t=>t[al](bp+e[ah]+b9))&&u(aM)
const t=s?.[cH]?.[ax]?.[bJ],n=t&&await Ce(game,t)
e.sail.key===n?.key&&e.sail[dh]===n[dh]||u("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a2]
if(l&&r[ab](bp+l+bC)&&u(a$),c&&!e[bE]){const t=i[ne]
t?.key===c.key||t?.[c0]>c[c0]||!r[ab](bp+c.key+bC)||u(a$)
const n=Pe(i);(n[c0]<=c[c0]||n.key!==e[ah])&&u("Use the latest World Update card.")}if(o||e[bE]){const t=o?.key,n=r[a5](e=>e[al](bp+t+b9)),a=i[ne],s=Pe(i);(e[bE]?!t||e[ah]!==t||!o[cJ]||null==o[aI]||n||a?.key===t||a?.[c0]>o[aI]||s[c0]>o[aI]:!t||s[c0]<=o[aI]||e[ah]!==s.key||n?.endsWith(bC)&&a?.key!==t)&&u("Use the current unanswered World Update card.")}await n[aE]({scene_state:{...a,card_marks:[...r[af](e=>!e[al](bp)),bp+e[ah]+b9+t]}})}const qe=async(game,e)=>!!e?.[ah]&&null!=e[aI]&&e[aI]!==y(game)&&!e.done&&!(await Ee(game))[aZ](t=>t[al](bm+e[ah]+b9))
async function Be(game,e,t){const n=await h(game),a=n[av][a5](e=>bZ===e[aO])?.[a0][a5](e=>bF===e[a_])?.text,r=await p(game)
r&&e[br]&&null===e[b1]&&a&&a===e[ah]||u("Use the current finale's World Update card.")
const s=r[aR]||{},i=s[bg]||[],o=bm+a+b9
i[aZ](e=>e[al](o))&&u("The finale's World Update was already answered."),await r[aE]({scene_state:{...s,card_marks:[...i[af](e=>!e[al](bm)),o+t]}})}const ze={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Ke=(e,t,n)=>({type:b2,props:{label:e,...n||{variant:b3}},on:{press:{action:a8,params:{choice:t}}}})
function Ge(e){if(!e)return[]
const t=ze[e.choice]
return[Ue("Your season",null),Fe({gap:"xs"},e[br].map(([e,t])=>Re(e,t))),Ue("Your standing",e[aV]+bf+e.of+". "+e.standing+bQ),Ue("Seats above",e.seats[bX](" · ")),t?Ue(t[0]+("out"===e.choice?"":b6+e.offer),t[1]):e.offer?{type:dm,props:{align:dn},children:[Ke("Accept: become "+e.offer,cC,{variant:dp,icon:"star"}),Ke("Decline",ch),Ke("Stay out of it","out")]}:Ue("No promotion this season",e.note)]}const Je=(e,t)=>e?.[ac]?t?e[aZ](e=>e.off)?[Ue("Off the Split Party list",e[af](e=>e.off).map(e=>e[aO])[bX](bA))]:[]:[Ue(bK,null),...e.map(e=>Fe({gap:"xs"},[Re(e[aO],e.off?"Leaves the list":e.at),{type:b2,props:{label:(e.off?"Keep ":"Remove ")+e[aO],variant:b3},on:{press:{action:"away",params:{name:e[aO]}}}}]))]:[]
async function Ve(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cO]()||(a=await async function(game,e){const t=await J(game,e,await G(game,e,await(game=>I(game,cH,ax))(game)))
return t?b0+t:"world update day "+(V(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[am]()[aY](/ /g,"-"),r=e=>String(e||"")[am]()[ci](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[aw]===a).map(e=>e[aO]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bQ+(i?bY+i[an]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[an]+" out.":l?" Run World Update again with rival: "+l+bQ:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[bX](bA)+bQ:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bx]||[])[aZ](e=>e[cq]&&e[aO]===s[an]))throw new Error(s[an]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bx]||[])n[cq]&&!t[ab](n[aO])&&t[bk](n[aO])
const a=(e[av]||[])[a5](e=>cP===e[aO])
for(const e of a&&a[a0]||[])if(aU===e[cF]&&aX!==e[a_])for(const n of e[a9]||[]){const e=n.ref&&n.ref[aO]
e&&!t[ab](e)&&t[bk](e)}const r=e=>n[a5](t=>[t[an],t[cS]][aZ](t=>String(t||"")[am]()===String(e)[am]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[aq](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aD](o,[s])[af](Boolean).map(e=>e[bi]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[an],level:c(s[bi]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(ve(s,r))return i(s[an]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||Te(r,await x(game)))return i(s[an]+" cannot grow now. Continue the scene.")
if(s[bD]||["legend",c6,bd][ab](s[aQ]))return i(s[an]+" is a "+(s[bD]?"non-combatant":s[aQ])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ai]||[])[aZ](e=>e&&e[ag]==="grow:"+c(a)[cO]()[am]())&&(s[bi]||1)>=l)return i(s[an]+" is level "+s[bi]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await te(game,s,l,a,n)
if(d.skip)return i(d.skip)
const f=d.to>d.from
return{rival:s[an],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cY:""),left_for_later:f?{skill_points:E(s)[bs].remaining,technique_points:E(s)[aF].remaining}:null,update_key:a,tell_them:f?s[an]+" grew from level "+d.from+cp+d.to+cX+d.roll+"). Their points are spent; any left over stay for later.":s[an]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dq]&&a[dq][ac])return async function(game,e){const t=await x(game,!0),n={...t[aS]},a=n[ne]||{},s=a[c_]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return Ie(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cR+he(e[2])+", Day "+e[1]+cY)[bX]("; ")+bQ:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=ae(i[bl](e=>e[2].map(o)))[aq](0,12),d=await game.files(g).getMany(l),f=new Map
l[cj]((e,t)=>{d[t]&&f.set(e,d[t])})
const u=await pe(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),f,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aE]({marks:{...n,[ne]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...Ie(u[ac]?u[bX](bY)+" Tell it in 1 to 2 sentences.":bO),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bQ}}}(game,a[dq])
if(c(a.commend||"")[cO]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bN]||{}
if(!n||aN!==a[aP])return Ie("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ai]||[],s=r.map(e=>e&&e[cF])[bM](aV)+1
if(r[aq](s)[aZ](e=>e&&b7===e[cF]))return Ie(n[an]+" was already commended this season. Nothing was changed.")
const i=2*(n[bi]||1),o=(a[b7]||0)+i,l=V(t),c=we(await ye(game),n[cQ])
return await n[aE]({service:c?ke(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aD]([{day:l,kind:b7,label:S(cL+e,80),transaction_key:"commend:"+l+b9+r[ac]}])}),Ie(cL+n[an]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cO]())
const l=c(a[ah]||"")[cO]()
if(l&&(/^(defeat|sea):/[bI](l)||!a[bv]?.[ac]))return je(game,l,s)
const f=await h(game),u=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Oe(w?.[aS]),$=!l&&await Ae(game,w),j=n(a).every(e=>null==e)
if(j&&(!b||b[cJ])){const e=w?.[aS]?.[ak],t=e?.[ah],n=$||t&&!e.done&&(await Ee(game))[ab](bm+t+bC)&&t
if(n)return je(game,n,s)
if((!b?.[cJ]||null!=b[aI])&&w?.[aS]?.[ne]?.[c0]===y(game))return u(aT)}if(!l&&(a[bE]||a.defeat_id||b&&(null==b[aI]||b[aI]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:s},i,o){let l=Oe(t?.[aS])
if(!l?.id||(n||a)&&a!==l.id)return i("Use the current defeat. Run Do First.",aK)
if(null!=l[aI])return i("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aZ](e=>y(game)-t[cH]?.[e]?.n<=2))return i(bU,bU)
const c=Te(e,t)
if(c)return i(c.text,c[bR])
let d=""
if(!l[cJ]){if(l.chosen&&!n&&(n=l.chosen,a=l.id,s=l.victor),n||null==l.asked||l.asked===y(game)||(({id:a,winners:[{name:s}={}]=[]}=l),n="leave"),!n){await t[aE]({marks:{...t[aS],Defeat:{...t[aS][cU],asked:y(game)}}})
const e="Run World Update with defeat_id "+r(l.id)+", victor "+((l.winners||[]).map(e=>r(e[aO]))[bX](" or ")||"their full name")+" and defeat capture, leave or kill."
return i("Decide for the winners from motive and opportunity. "+e,e)}const e=await scripts.restAndRecover({by:bE,defeat:n,defeat_id:a,spent_ms:Date.now()-o,...s&&{victor:s}})
if(!e[cJ]||e.gone)return e
if(Date.now()-o>1200)return{...i(e[aL]),run_again:"Run World Update."}
d=e[aL]+bY,l=(t=await x(game,!1))[aS][cU]}const f=await Ae(game,t)
if(f){const e=ay+f+bQ
return i(d+e+" When done, run Do First for the defeat card.",e)}const u=cg+l.id
return await T(game,cU,{...l,key:u,offered:y(game)}),{...i(d+"Show the World Update card. Leave the choice to the player."),defeat:l.result,update_key:u}}(game,f,w,a,u,s)
const U=w?.[aS]?.[a2],R=w?.[aS]?.[ne],O=U&&(await Ee(game))[a5](e=>e[al](bp+U.key+b9))
if($)return{...u("Finish the approved update first.",ay+$+bQ),update_key:$}
const A=await G(game,f,w?.[cH]?.[ax])
let L=w?.[aS]?.[ak]
if(a[br]&&!l){let n=""
if(!L?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return u(c(e&&e.message||e))}if(await be(game,a.order_failed),e[cc])return{...u(e[aL]),run_again:e[cc]}
if(n=e[aL]+bY,L=await W(game,ak),!L?.closed)return u(n+"The season is not closed yet.",aj)
const t=await p(game)
if(t&&t[cQ]&&!["pirate",bd][ab](t[cQ]))return{...u(n+"The season is closed."),run_again:aj}}const r=f[av][a5](e=>bZ===e[aO])
if(!r)return u("Keep the Quest log open for the finale's choice.")
const{name:s,...o}=r,l=async(e,t,n)=>(await game.currentState.update({trackers:{"Quest log":{...o,fields:[...o[a0][af](e=>bF!==e[a_]),{kind:"text",label:bF,text:e[ah],hidden:!0}]}}}),{season:e[aO],island:e[aB],update_key:e[ah],answer:null,...n?{rank:n,next_call:"Run Award XP."}:{},...e[a8]?{politics:e[a8]}:{},tell_them:t+"The card asks the player whether to update the world after the finale. Say in one line that "+e[aO]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."})
if(null!=L[aI]){if(!await qe(game,L))return u("The finale's World Update choice was already offered.")
const e=L[a8]?.key,t=e&&((await p(game))?.[ai]||[])[aZ](t=>t?.[ag]===bW+e)
return await T(game,ak,{...L,offered:y(game)}),{...await l(t?{...L,politics:null}:L,""),tell_them:"The finale's World Update card is shown again under your reply. Tell the reply as usual, then say in one line that the card is theirs to answer."}}const h=await be(game,a.order_failed),w=v(await J(game,f,A)||ca),b="season:"+L.arc
if(L={...L,offered:y(game),island:w,update_key:b},await T(game,ak,L),A?.[co]&&A.port||f[aW]?.from){await C(game)
const n=P(w),a=await W(game,aA)||{}
n&&n!==P(v(f[aW]?.to||A?.destination))&&await T(game,aA,e([...t(a)[af](([e])=>e!==n)[aq](-11),[n,{key:b,turn:y(game)}]]))}const{line:$,politics:x}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bN]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ai]||[]
if(!r||!r[cQ]||bz===s[aP]||c[aZ](e=>e&&e[ag]===o))return l
const f=await ye(game),u=we(f,r[cQ])
if(!u)return l
const h=c.map(e=>e&&e[cF])[bM](aV)+1,y=await W(game,"Takedowns")||{},w=ae(c[aq](h)[af](e=>e&&"xp"===e[cF]&&/^Defeated /[bI](e[a_]||""))[bl](e=>(y[e[ag]]||{})[r[an]]||[]))[aq](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[aq](0,4),$=await k(game,dd,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bu](e)]?{n:e,c:$[v[bu](e)],troop:!0}:null)[af](d)
let I=[]
if(cl===r[cQ]&&x[ac]){const e=await m(game).get({slug:u[az][0],referenceId:u[az][1],fileTypeSlug:az})
I=(e&&e.roster||[]).map(e=>_(e.member))}const j=x[af](e=>((e,t,n,a,r)=>cl===e?n?/revolutionar/i[bI](t[an]):r[ab](t[aa])||/^revolutionary-army$/[bI](t[ar]&&t[ar].slug||""):a(t,n))(r[cQ],e.c,e.troop,oe,I)),D=x[af](e=>!j[ab](e)),F=D.sort((e,t)=>ue(t.c,t.troop)-ue(e.c,e.troop))[0],U=aN===s[aP]?s.rung||0:-1,N=V(e),R=r[an],M=r[bi]||1,O=((e,t)=>{const n=e&&e[bN]||{}
return!!t&&aN===n[aP]&&((e[bi]||1)>=10||(t[bP][n.rung||0]||[])[1]>=10)})(r,u),C={},P=D[bw]((e,t)=>e+(t.troop?1:t.c[bi]||1),0)
let E,A,L,q=null,B=null,z=""
if(j[ac]&&c[aZ](e=>e&&aV===e[cF]&&/^Demoted/[bI](e[a_]||"")))E={rank:"",rung:0,gives:"",status:bz},A="Deserter: struck "+j[0].n,L="Deserter: "+R+c8+j[0].n+" and is cast out of "+u.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",C[au]=b5
else if(j[ac])E=ke(u,i(0,U-1)),A=cM+E[aV]+": struck "+j[0].n,L=cM+E[aV]+b6+R+c8+j[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=F?"for taking "+F.n:"",t=()=>{A=cD+E[aV]+(e?b6+e:""),L=cV+R+c7+E[aV]+bf+u.of+(e?cR+e+cY:"")+bQ}
if(U<0){const e=function(e,t,n,a){const r=we(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bP][cj]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:ke(r,i)}(f,r[cQ],M,{seats:await _e(game,u,M,U)})
E=e||ke(u,0),t()}else{const a=(s[b7]||0)+P+(n?0:M),r=u[bP][U+1],i=r&&r[5]||0
q=await _e(game,u,M,U)
const o=r&&r[4]&&!q[ab](r[0]),l=r&&(r[1]>M?r[0]+cm+r[1]:o?cN+r[0]+c9:a<i?"merit "+a+bf+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[aq](1)+bQ:"The top of the ladder.",z||O?z?(E=ke(u,U,a),A="Kept rank: "+E[aV],L=R+" stays "+E[aV]+bf+u.of+(r?b6+l:"")+bQ):(E=ke(u,U,a),B=r[0],A="Offered "+B+(e?b6+e:""),L="Offered: "+R+" may rise to "+B+bf+u.of+(e?cR+e+cY:"")+"; the card holds the choice."):(E=ke(u,U+1,a-i),t())}}const K=aN===E[aP]?u[bP][E.rung][2]:0
let G=!1
if(K){const e={day:N,key:o,beri:K,entry:S(u.payWord+bA+E[aV]+bf+u.of+b6+R,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(G=!(!n||se[bI](n[cS]||"")||f.ladders[aZ](e=>e[az][1]===n[aa])),G)await n[aE]({resource_beri:(n[bq]||0)+K,resource_ledger:[e,...n[c2]||[]][aq](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
C.wealth={...t,amount:(t.amount||0)+K,ledger:[e,...t.ledger||[]][aq](0,20)}}L+=bY+u.payWord+bY+re(K)+" Beri"+(G?b4:"")+bG}if(await r[aE]({...C,service:E,advancement_history:c[aD]([{day:N,kind:aV,label:S(A,80),transaction_key:o}])}),O&&await T(game,b8,B?{key:t,rank:B}:null),!O||aN!==E[aP])return{line:L,politics:null}
const J=c[aq](h)[aZ](e=>e&&b7===e[cF]),Q=((e,t,n)=>e[bP][aq](t+1)[af](e=>e[4]).map(e=>e[0]+b6+e[4].map(e=>e[0])[bX](bA)+(n[ab](e[0])?" (a seat is open)":"")))(u,E.rung,q||await _e(game,u,M,E.rung))
return{line:L,politics:{key:t,of:u.of,rank:E[aV],standing:E.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",j[ac]?"Struck "+j[0].n+", one of their own":D[ac]?S(D.map(e=>e.n)[bX](bA),60)+" (merit +"+P+cY:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+M+cY)+(J?"; commended":"")],[u.payWord,K?re(K)+" Beri"+(G?b4:""):"None"]],seats:Q[ac]?Q:["None: every rung above is earned with merit."]}}}(game,f,b,h,L[aO])
return $&&(n+=$+bY,await T(game,"Crew ranks",{key:"arc:"+L.arc,failed:h})),x&&await T(game,ak,L={...L,politics:x}),l(L,n,$)}const q=f&&f[a1]&&f[a1].file,B=!!A||!(!q||![bJ,ba][ab](q[aw]))||!f[a1]&&!!f[aW],z=!!A&&!!a[aB]&&(K(v(a[aB]))||[A.chart?.[aO],A[bJ],!f[aW]&&f[a1]?.[aO]][ab](v(a[aB]))),Q=A?.[co]&&U?.key==="sea:"+V(f)+b9+A[c0]
let Y=null
if(!l&&!A&&B&&a[c4]&&(!a[aB]||z)){const e=await N(game,f)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[cb]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[an]||K(n[an])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[an],r=t&&!!((e,t)=>{const n=F(e)
return n[a5](e=>e.ref?.[ad]===t[aa])||n[a5](e=>!e.ref?.[ad]&&[t[an],t[cS]][aZ](t=>String(t)[am]()===String(e.ref?.[aO])[am]()))})(D(f),t)
if(a)Y=a
else if(t&&!r){const e=await M(game,w?.[aS]||{},f[av]),t=v(e?.[cK]?.[a5](e=>cA!==e[aP])?.[a1]||"")
t&&!K(t)&&(Y=t)}}if(!l&&(Q||B&&a[c4]&&!Y&&(!a[aB]||z))){if(!A)return u("A night at sea without an active voyage offers no update. Play the scene.")
if(Q&&!O&&R?.key!==U.key){const e=await Ce(game,A[bJ])
if(e[ck]&&e.now===U.at&&w[aS]["Sailing card"]?.endsWith("|"+e.key))return u("Use the sailing card for today's choice.")}const e=A?.[co]&&!Te(f,w)?ao:aK
return u("Keep the clock still. "+e,e)}if(!l&&L)return u(aH,await qe(game,L)&&aj)
if(!l&&!A&&K(v(a[aB]||f[a1]?.[aO]||f[aW]?.from)))return u("A sea is not a departure port. Run Do First.")
if(!(l||a[aB]||a[c4]||B)){const e="night:"+c(q?.[ad]||q?.slug||f[a1]?.[aO]||"here")[am]()[aq](0,90)+"@",t=j&&w?.[cH]?.[cT]?.applied?.[a5](e=>/^night:/[bI](e.note)),n=parseInt(w?.[aS]?.[a7])
if(!t||!t.note[al](e)||!(t.said>y(game)-4)||R?.[c0]>t.said||n>t.said&&n<y(game))return u("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const X=a[aB]&&!z?S(v(a[aB]),80):null
if(!l&&A&&(A.unverified||!A.port))return u("Verify the ship and departure port first.")
const ee=X||Y||(B?await J(game,f,A):f[a1]&&f[a1][aO]||"this place")
if(!ee)return u("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ie=a[bv]?a[bv][aq](0,4):null,le=!l&&!0===a[c4]&&!X,ce=a[bv]&&a[bv][ac]>4?" Only the first 4 reputation entries were written.":""
let de=a[ah]||b0+ee+c3+y(game),fe=!1
const me=async()=>{const e=await M(game,w?.[aS]||{},f[av])
return"active"===e?.[aP]&&e[cK]?.[ac]&&e[cK].every(e=>cA===e[aP])&&u(aH,aj)}
if(le){const e=Te(f,w),t=e?u(e.text,e[bR]):await me()
if(t)return t
fe=await async function(game,e){return await W(game,a7)===e[aq](0,160)||(await T(game,a7,e[aq](0,160)),!1)}(game,y(game)+"|"+ee)}else if(!l){const n=w?.[aS]||{}
await C(game)
const a=P(ee),r=f[a1]&&f[a1][aO],s=A?.port||!f[a1]&&f[aW]?.from
if(X&&s&&P(s)!==a)return u("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cH]&&w[cH]["Sail plan"],o=!f[aW]&&!B&&r&&P(r)===a
if(f[aW]&&P(f[aW].from)===a&&P(f[aW].to)===a||o||!f[aW]&&(f[av][aZ](e=>"Sail confirmation"===e[aO])||i&&i.time===f.time&&(i.from===r||P(i.from)===a)))return u("Finish the departure or Set sail choice first.")
const l=await me()
if(l)return l
const c=n[bV]&&n[bV].departureVisit,p=c&&P(c[a1])===a?c[c0]:null,h=n[aA]||{},m=Object.hasOwn(h,a)?h[a]:null
if(fe=d(m&&(null===p||p<=m[c0])),fe)de=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[aq](-11)
await T(game,aA,e([...n,[a,{key:de,turn:y(game)}]]))}}const ge=f&&f[av]||[]
let Se=null
if(ie&&ie[ac]){const e=await Z(game,f)
if(e){const t=await m(game).getMany(ie.map(e=>e[az])),n=[],a=[]
let r=!1
const s={slug:e[cS],referenceId:e[aa],fileTypeSlug:az},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ie[ac];o++){const l=t[o],c=ie[o]
if(!l){a[bk](c[az])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[cb]||[],f={faction:s,stance:c[c1],note:(c.why||"What the crew did on "+ee)[aq](0,120),since_turn:y(game),last_shift_turn:y(game)},u=d[a5](e=>i(e[az]))
u&&u[c1]===f[c1]&&u.note===f.note||await l[aE]({relations:We(game,d,u,f)}),n[bk](l[an]+bY+c[c1])}Se=(n[ac]?"Toward "+e[an]+b6+n[bX](bA)+bQ:"")+(a[ac]?" Not found as Factions: "+a[bX](bA)+bQ:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else Se="No reputation written: Party names no Player faction with a file."}if(l||fe)return{...u(Se||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:de,reputation:Se}
const $e=(le?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+ee+bQ)+(Se?bY+Se:"")+ce,xe=[],De=[]
if(!le){const e=ge[a5](e=>"Guests aboard"===e[aO])?.[a0]?.[a5](e=>aU===e[cF]&&"Guests"===e[a_]),t=P(ee),n=H({trackers:ge})[af](e=>e[a0]?.[aZ](e=>"Until"===e[a_]))
for(const a of(e?.[a9]||[])[aD](n)){const e=a?.ref?.[aO]
if(!e)continue
const n=e=>c(a[a0]?.[a5](t=>t[a_]===e)?.text||"")[cO](),r=n("Until"),s=n("Plans")
!r||!t||P(r)!==t||s&&"staying"!==s[am]()||De[bk]({name:e,until:r}),xe[bk]({name:e,why:s||n("Reason")||"Aboard"})}}const Fe=De[ac]?bY+De.map(e=>e[aO])[bX](bA)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",Ue=A?.[co]&&await Ce(game,A[bJ])
return{night:!0===le,island:ee,update_key:de,answer:null,staying:xe,reached:De,leaving:[],asked:null,reputation:Se,...Ue?.[ck]&&{sail:Ue},tell_them:$e+Fe+(Ue?.[ck]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},async run(e,{game}){if(e[bL])return scripts.sceneBonds({by:bL,request:r(e[bL])})
const t=await async function(game,e,t,n){const a=await n()
if(a[cc]||a.done&&a[ah]||Object[cW](t||0)[aZ](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bQ+s,o=game.currentTurn,l=await x(game,!0),c=l[aS]?.["Bare runs"],d=c?.t===o?c.s:{},f=d[e]===i,u=a[bR],p=!u||RegExp("run"+e,"i")[bI](u[aY](/\W/g,"")),h=p?"Nothing more. Write the story.":"Same answer. "+u
if(d[e]===i+"!")throw new Error(h)
return await l[aE]({marks:{...l[aS],"Bare runs":{t:o,s:{...d,[e]:i+(f?"!":"")}}}}),f?{...a,tell_them:h,next_call:p?null:u}:a}(game,"worldUpdate",e,async()=>{const t=await async function(game){const e=await W(game,b8)
if(!e)return""
const t=await p(game),n=t&&t[aR]||{},a=n[bg]||[],r=bW+e.key+b9,s=a[a5](e=>e[al](r))
if(!s)return""
await T(game,b8,null)
const i=s[aq](r[ac]),o=t[bN]||{},l=t[ai]||[],c=bW+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[al](bW))}},f=we(await ye(game),t[cQ]),u=o.rung||0,m=f&&f[bP][u+1],y=t[an],w=t[bi]||1
if(!f||aN!==o[aP]||l[aZ](e=>e&&e[ag]===c))return await t[aE](d),""
let g,k,_=o
if(cC===i){const t=m&&m[5]||0,n=o[b7]||0,a=m&&m[0]===e[aV]?m[1]>w?m[0]+cm+m[1]:m[4]&&!(await _e(game,f,w,u))[ab](m[0])?cN+m[0]+c9:n<t?"merit "+n+bf+t:"":"the rank changed"
a?(g="Lapsed: "+e[aV],k=y+"'s promotion to "+e[aV]+" lapsed: "+a+". Nothing changed."):(_=ke(f,u+1,n-t),g=cD+_[aV]+": accepted",k=cV+y+" accepts "+_[aV]+bf+f.of+bG)}else ch===i?(g="Declined "+e[aV],k=y+" declined the promotion to "+e[aV]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aV],k=y+" stays out of it this season: no promotion.")
return await t[aE]({...d,service:_,advancement_history:l[aD]([{day:V(await h(game)),kind:a8,label:S(g,80),transaction_key:c}])}),k}(game),n=await Ve(e,game)
if(n[ah]&&null===n[b1]&&(n[aB]||n[bE])){const e=await h(game),t=e[bx][af](t=>H(e)[aZ](e=>z(e,t))),a=(e[av][a5](e=>bK===e[aO])?.[a0][a5](e=>aU===e[cF])?.[a9]||[])[af](e=>e.ref?.[aO]&&!t[aZ](t=>z(e,t))),r=a[ac]?await Ee(game):[]
a[ac]&&(n.away=a.map(({ref:{name:e},fields:t})=>({name:e,at:S(c(t?.[a5](e=>b_===e[a_])?.text||""),90),off:r[ab](cB+n[ah]+b9+e)})))}return t?{...n,tell_them:t+(n[aL]?bY+n[aL]:"")}:n})
if(/^Nothing more/[bI](t[aL]||"")){const e=Oe((await x(game,!1))?.[aS])
!e?.id||e[cJ]||e.chosen||(t[aL]="Write the story up to the fall. The victors decide in the next reply.")}return t},card(e){if(!(e[aB]||e[bE]&&e[ah]))return null
const t=null!==e[b1],n=c5===e[b1]
return a=e[bE]?Me("After defeat","The world moves on",t?null:bS,n?"Extra":null):Me(e[br]?ak:e[c4]?"Overnight":"Between islands",e[br]||(e[c4]?"A night on ":"Leaving ")+e[aB],e[br]?"Update the world after the finale?":e[c4]?bS:bH+e[aB]+"?",n?"Extra":null),r=[...Ge(e[a8]),...t&&!n?[]:Je(e.away,t),!t&&De("Bounties, factions and rivals move. It takes one turn.",dk,dl),t&&Ue(n?"World update: next turn":e[br]?dr:cn),!t&&{type:dm,props:{align:dn},children:[{type:b2,props:{label:e[bE]?"Update the world":bH+e[aB],variant:dp,icon:"compass"},on:{press:{action:c5}}},{type:b2,props:{variant:b3,...e.sail?e.sail[dh]?{label:"Back to the helm",turn:ao}:{label:"Skip and sail on",turn:"Continue"}:{label:e[br]?dr:cn}},on:{press:{action:e.sail?"resume":e[br]?"deferSeason":cE}}}]}][af](d),Fe({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aD](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Le(game,t,cE),{...t,answer:cE,tell_them:t.sail?.[dh]?ao:aK})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[b1])throw new Error(aM)
return await(t[br]?Be:Le)(game,t,c5),{...t,answer:c5,tell_them:t[br]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[ah]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[a8],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[aR]||{},s=r[bg]||[],i=a[ai]||[],o=bW+n.key+b9,l=i[af](e=>e&&aV===e[cF]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[a5](e=>e[al](o)),d=i[a5](e=>e&&e[ag]===bW+n.key)
return c||d?{...t,politics:{...n,choice:c?c[aq](o[ac]):{D:ch,S:"out"}[d[a_][0]]||cC}}:(await a[aE]({scene_state:{...r,card_marks:s[aD](o+e)}}),{...t,politics:{...n,choice:e}})}},away:{input:{name:{type:"string"}},async run({name:e},{game,result:t}){const n=await p(game),a=t.away?.[a5](t=>t[aO]===e)
if(null!==t[b1]||!a||!n)throw new Error("This card is answered.")
const r=n[aR]||{},s=cB+t[ah]+b9,i=s+e,o=(r[bg]||[])[af](e=>e!==i&&(!e[al](cB)||e[al](s)))
return await n[aE]({scene_state:{...r,card_marks:a.off?o:o[aD](i)}}),{...t,away:t.away.map(e=>e===a?{...e,off:!a.off}:e)}}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Be(game,t,cE),{...t,answer:cE,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[b1])throw new Error(aM)
return await Le(game,t,cE),{...t,answer:cE,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

