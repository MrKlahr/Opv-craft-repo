// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="update_key",ai="advancement_history",aj="Run World Update with season true.",ak="Season finale",al="startsWith",am="toLowerCase",an="$name",ao="Run Sail with progress true.",ap="primaryFaction",aq="faction",ar="specialization",au="slice",av="operationAvailability",aw="trackers",ax="fileTypeSlug",ay="Sail voyage",az="Run World Update with update_key ",aA="World departures",aB="core_power",aC="concat",aD="island",aE="update",aF="technique",aG="ultimate_slot",aH="Use the finale's World Update choice for this departure.",aI="offered",aJ="Defeat update",aK="Run Do First.",aL="tell_them",aM="Already answered.",aN="serving",aO="name",aP="status",aQ="threat_rank",aR="scene_state",aS="marks",aT="This world update is already done. Play on.",aU="records",aV="Player faction",aW="rank",aX="travel",aY="replace",aZ="some",a$="Finish the approved World Update first.",a_="label",a0="fields",a1="place",a2="Sea offer",a3="attributes",a4="techniques",a5="character",a6="dead",a7="World offer",a8="politics",a9="find",ba="entries",bb="ship-compartment",bc="max_stamina",bd="civilian",bf=" of ",bg="card_marks",bh="string",bi="level",bj="master",bk="push",bl="flatMap",bm="finale:",bn="npc_type",bo="relationships",bp="wu:",bq="resource_beri",br="season",bs="skill",bt="stamina",bu="indexOf",bv="reputation",bw="reduce",bx="people",bz="deserter",bA=", ",bB="vital_status",bC=":yes",bD="noncombatant",bE="defeat",bF="Finale offer",bG=". Tell it in 1 sentence.",bH="Update the world after ",bI="test",bJ="ship",bK="Split Party",bL="recruit",bM="lastIndexOf",bN="service",bO="deeds",bP="No bounty was raised.",bQ="rungs",bR=".",bS="next_call",bT="Update the world now?",bU="skills",bV="Run Fight.",bW="Scene cast",bX="pol:",bY="join",bZ=" ",b$="Quest log",b_="number",b0="Whereabouts & Task",b1="after ",b2="answer",b3="Button",b4="secondary",b5=" to the crew purse",b6="defected",b7=": ",b8="merit",b9="Politics",ca=":",cb="the last island",cc="relations",cd="run_again",cf="upgrade_cost",cg="soldier",ch="defeat:",ci="decline",cj="split",ck="forEach",cl="eligible",cm="revolutionary",cn=" needs level ",co="Not this time",cp="started",cq=" to ",cr="isPlayer",cs="none",ct="normal",cu="maximum_core_power",cv="flunky",cw="summon",cx="max_hp",cy="bounty",cz=" (Day ",cA="Season order",cB="played",cC="off:",cD="accept",cE="Promoted to ",cF="no",cG="kind",cH="dawn island",cI="jobs",cJ="ready",cK="episodes",cL="Commended: ",cM="Demoted to ",cN="no seat of ",cO="trim",cP="Party",cQ="side",cR=" (",cS="$slug",cT="Recovery",cU="Defeat",cV="Promoted: ",cW="values",cX=" (rolled ",cY=")",cZ="refused",c$="npc",c_="names",c0="open",c1="facts",c2="turn",c3="stance",c4="resource_ledger",c5=" at turn ",c6="night",c7="yes",c8="crew",c9=" is now ",da=" struck ",db=" is free",dc="Faction",dd="isSafeInteger",df="max_health",dg="Monster",dh="manual",di="hostile",dj="Reserves",dk="#d9c9a3",dl="text-sm",dm="Actions",dn="stretch",dp="default",dq="reported",dr="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,f=e=>new Set(e),u=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(dc),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bh==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cO](),n=/#[0-9a-f]{6,}$/i[bI](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bI](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bI](t)?t[aY](/#[0-9a-f]+$/i,"")[cj]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[bY](bZ):e},S=(e,t)=>{const n=String(e??"")[aY](/\s+/g,bZ)[cO]()
return n[ac]>t?n[au](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},W=(game,e)=>I(game,aS,e),T=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aS]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aE]({[e]:r})}(game,aS,e,t),j=e=>aU===e[cG]&&"Vessel"===e[a_],D=e=>e[aw][a9](e=>"On Ship"===e[aO]),F=e=>e?.[a0]?.[a9](j)?.[ba]||[],U=e=>[bJ,bb][ab](e[a1]?.file?.[ax]),N=async(game,e)=>{const t=e[a1]?.file
return U(e)?bJ===t[ax]?t:(await game.files("Ship Compartment").get(t))?.ship:null},R=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function M(game,e){const t=e[aw][a9](e=>cP===e[aO])?.[a0][a9](e=>aV===e[a_])?.[ba]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aO])
return Object.assign(e=>R(e.captain,n)||R(e[aq],t?a:n?.[ap]),{r:t,pf:a,pc:n})}async function O(game,e,t){const n=e&&e.Season,a=((t||[])[a9](e=>b$===e[aO])||{})[a0]||[],r=n&&n[aO]?n[aO]:String((a[a9](e=>"Current season"===e[a_])||{}).text||"")[cO]()
return!r||/^not set$/i[bI](r)?null:game.files("Arc").get(r)}let C={}
async function P(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return C=t?JSON.parse(t[1]):{},C}function E(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[am]().normalize("NFD")[aY](/[\u0300-\u036f'’"]/g,"")[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-")[aY](/^-|-$/g,""))(e)
return C[t]||t})(t),a=bh==typeof n?n[aY](/-/g,bZ):t[am]()
return["goa kingdom",cH,"foosha village","grey terminal","mt colubo"][ab](a)?cH:Object.hasOwn(w,a)?w[a]:a}function A(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[bs]||{},technique:t[aF]||{},ultimate:t.ultimate||{}}}const L=e=>null==e?null:bh==typeof e?e:e[ad]||e.slug||null,q=(e,t)=>(e?.innate?.[bU]||[])[af](e=>{return a=t,L((n=e)[bs])===L(a[bs])&&(n[ar]||"")===(a[ar]||"")
var n,a})[bw]((e,t)=>e+(t[aW]||1),0),B=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cf]||0):0,z=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function K(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aO]?.[am]()===t[aO][am]()}const G=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bI](e)
async function J(game,e,t){if(!t)return null
const n=t.chart,a=e[a1]?.file,r={unverified:!0}
if([bJ,bb][ab](a?.[ax])){if(!t[cp]||!t[bJ]||!a[ad])return r
const e=bJ===a[ax]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bJ]))?.$referenceId?t:r}return e[aX]?v(e[aX].from)===t[bJ]?t:null:"location"!==a?.[ax]?null:n&&!n.deck&&e[a1][aO]===n[aO]&&n.ref&&n.ref===a[ad]?t:G(e[a1][aO])?r:null}const V=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aX]&&e[aX].from)return v(e[aX].from)
if(e[a1]&&!U(e))return e[a1][aO]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aS]?.["Lost ships"]||{},a=t?.[cI]?.[ay]?.[bJ]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[an]||""})(game,e,n),r=F(D(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aO])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cW]()],i=s[1]?s[af](await M(game,e)):s
return 1==i[ac]?i[0][an]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await W(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[au](s[bM](cq)+4)[cO]())||null
const i=r&&a[a[ac]-1],o=i?i[aY](/^day\s+\d+\s*/i,""):""
return o[ab](cq)&&v(o[au](0,o[bM](cq))[cO]())||null}(game,e),Q=e=>Number[dd](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[a_]||e.time)||""))||[0,0])[1])
function Y(e){const t=[]
for(const n of e[bx]||[])n[cr]&&!t[ab](n[aO])&&t[bk](n[aO])
for(const n of X(e)){const e=n.ref&&n.ref[aO]
e&&!t[ab](e)&&t[bk](e)}return t}const H=e=>e[aw]?.[a9](e=>cP===e[aO]),X=e=>H(e)?.[a0][bl](e=>aU===e[cG]&&aV!==e[a_]&&e[ba]||[])||[],Z=e=>H(e)?.[a0][a9](e=>aU===e[cG]&&aV===e[a_])?.[ba]?.[0]
async function ee(game,e,t){const n=Z(e),a=n?.ref,r=a?.[ad]||a?.[aO],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aO]!==s[an]){const{name:t,...r}=H(e)
r[a0]=r[a0].map(e=>e[ba]?.[ab](n)?{...e,entries:e[ba].map(e=>e===n?{...e,ref:{...a,name:s[an]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function te(e,t,n){if(!t||t[aa]!==Z(n)?.ref?.[ad]||t[aP]&&"active"!==t[aP]||!e[aa]||ue(e)||aN===e[bN]?.[aP]||Se(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[av])&&r.every(e=>s(e[aP]))}async function ne(game,e,t,n,a,u){const p="grow:"+c(n)[cO]()[am](),h=e[ai]||[],m=h[a9](e=>e&&e[ag]===p)
if(m)return{skip:e[an]+" already resolved this world update ("+m[a_]+"). Nothing changed."}
const y=e[bi]||1,w=y<t?await game.roll("1d4",{reason:e[an]+" growth",show:cs}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...u||{},advancement_history:[...h,{kind:bi,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cX+w.total+cY:""),transaction_key:p}]}
if(k>y){const t={$type:a5,name:e[an],level:y,npc_type:e[bn],attributes:e[a3],skills:e[bU],techniques:e[a4],flaws:e.flaws,hp:e.hp,stamina:e[bt],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e.flaw_files,innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),f="monster"===c.$type
delete c.$type
const u=(e,t)=>{if(!t)return null
const n=e||{}
return n[bh==typeof t?t:t[ad]]||n[bh==typeof t?t:t.slug]||null},p=e=>u(a[bs],e),h=e=>u(a[aF],e),m=c[bi]||1,y=c[bn]||ct,w=i(1,o(30,t)),g=n||y,k={name:c[aO],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bi]=w,c[bn]=g
const _=e=>{const t=h(e[aF])
return t?(t.technique_level||0)-(t[aB]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aB]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[bs])
if(!e)return null
t+=B(e,i(1,n[aW]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aF])
return d(t)&&(cs===t.core||t.mode&&aF!==t.mode)},$=e=>{const t=h(e[aF])
if(S(e))return e[aB]
const n=v(t)
return null!=n?n:o(23,t&&b_==typeof t[cu]?t[cu]:23)}
if((()=>{for(const e of c[a4]||[]){const t=v(h(e[aF]))
null!=t&&(e[aB]=t)}})(),f){for(const e of c[a4]||[]){const t=_(e)
if(null==t){k[cZ][bk]("no Technique file for a row")
continue}const n=(e[aG]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aB]&&(e[aB]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,W=(c.flaws||[])[bw]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aC](e?.flaws||[],a)
return a[aZ](e=>((e,t,n)=>L(t.flaw)===L(n.flaw)&&((t[ar]||"")===(n[ar]||"")||!(t[ar]&&n[ar])&&new Set(e[af](e=>L(e.flaw)===L(t.flaw)&&e[ar]).map(e=>e[ar])).size<2))(r,e,n))?0:B(t,Math.max(1,n[aW]||1),0)})(c,(n=t.flaw,u(a.flaw,n)||(c.flaw_files||[])[a9](e=>L(e.flaw)===L(t.flaw))||{}),t)
var n},0),T=c.race_mods||{},j=e=>(T.race?.[e]||0)+(T.subrace?.[e]||0),D=j("skillPointBonus"),F=()=>{return e=w,(bj===(t=g)?25+7*(e-1):[cg,cv,cw][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,W)+D
var e,t},U=()=>(c[bU]||[])[bw]((e,t)=>e+B(p(t[bs])||{},t[aW],q(c,t)),0),N=(e,t=c[bU])=>(t||[])[bw]((t,n)=>t+((p(n[bs])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bw]((e,t)=>e+t.initial+i(0,n[aW]-1)*t.per_rank,0),0),R=()=>c[a4]||[],M=["strength","agility","mind","spirit","guts"],O={...c[a3]||{}},C=M[bw]((e,t)=>e+(O[t]||0),0)
if(C>x)k[cZ][bk]("attributes over budget ("+C+"/"+x+"): unchanged")
else if(C>0){const e={}
for(const t of M)e[t]=(O[t]||0)/C
for(const t of M)O[t]=i(O[t]||0,o(I,l(e[t]*x)))
let t=x-M[bw]((e,t)=>e+O[t],0)
for(;t>0;){const n=M[af](e=>O[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-O[n]-(e[t]*x-O[t])||M[bu](t)-M[bu](n)),O[n[0]]++,t--}c[a3]=O}for(let e=!0;e;){e=!1
const t=(c[bU]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aW]-e.k[aW]||e.i-t.i)
for(const{k:n}of t){const t=p(n[bs])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aW]+q(c,n)+1>z(t,w)||(t[cf]||0)<=0||F()-U()<t[cf]||(n[aW]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bj===t?l+2+(e-1):[cg,"swarm",cw][ab](t)?6+2*n+3*a+3*r+4*s:cv===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-R()[bw]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aG]>0?i(0,n-(5*t[aG]+3)):n)},0),E=()=>R()[af](e=>!(e[aG]>0||null==b(e)||S(e))),A=(e,t)=>e[aB]+1<=$(e)&&b(e)+1<=t
for(;;){const e=E()[af](e=>b(e)<w&&A(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||R()[bu](e)-R()[bu](t)),e[0][aB]++}const K=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of K)P()>=1&&A(t,w+3)&&(t[aB]++,e=!0)}for(const e of R()[af](e=>e[aG]>0&&null!=b(e)))for(;A(e,w+3)&&!((b(e)+1>5*e[aG]+3?1:0)>P());)e[aB]++
P()<0&&k[cZ][bk]("technique points overspent before build-up ("+P()+cY)
for(const e of R()){const t=b(e)
null!=t&&t>w+3&&k[cZ][bk]("a Technique at "+t+" is above level + 3")}const G=c.stat_mods||{},J=t=>N(t)-N(t,e[bU]||[]),V=c[a3]||{},Q=cv===g?15:Math.ceil((50+5*V.strength+10*V.guts+10*w+(G[df]||0)+J(df))*(bj===g?2:[cg,cw][ab](g)?.5:1))+j("healthBonus"),Y=(8+2*V.spirit+2*V.mind+4*w+(G[bc]||0)+J(bc))*(bj===g?2:1)+j("staminaBonus")
return b_==typeof e.hp&&(c.hp=Q),b_==typeof e[bt]&&(c[bt]=Y),k.attributes_left=x-M[bw]((e,t)=>e+((c[a3]||{})[t]||0),0),k.skill_left=F()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-R()[af](e=>e[aG]>0)[ac]),k[cx]=Q,k[bc]=Y,{sheet:c,report:k}}(s(r(t)),k,e[bn],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a4],aF),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[ck]((e,t)=>{e&&(r[aF][n[t]]=e)})
const s=a[bl](e=>e&&"boost"===e.core?t(e.skill_grants,bs):[]),i=[...f(t(e[bU],bs)[aC](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[ck]((e,t)=>{e&&(r[bs][i[t]]=e)}),r}(game,t))
_[bi]=k
for(const e of[a3,bU,a4])null!=n[e]&&(_[e]=n[e])
e.hp>=e[cx]&&null!=n.hp&&(_.hp=n.hp),e[bt]>=e[bc]&&null!=n[bt]&&(_[bt]=n[bt])}return await e[aE](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ae="World update",re=e=>e[af]((t,n)=>t&&e[bu](t)===n),se=e=>c(e)[aY](/\B(?=(\d{3})+$)/g,","),ie=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,oe=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,le=(e,t)=>t?oe[bI](e[an]+bZ+(e.keywords||[])[bY](bZ))&&!/neo[ -]marine/i[bI](e[an]):(e=>[e[ap],e[aq]][aC](e.factionTies||[])[aZ](e=>ie[bI](e?.slug||(bh==typeof e?e[cj]("#")[0]:""))))(e),ce=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],de={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},fe=(e,t)=>de[t?e[bn]:e[aQ]]||.2,ue=e=>["marine","cipher-pol"][ab](e[cQ])&&bz!==(e[bN]||{})[aP],pe=(e,t)=>i(1e6*(ce[a9](([t])=>(e[bi]||1)>=t)||[0,1])[1]*fe(e,t),t?0:e[cy]||0)
async function he(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,f]of a.got){const u=t.get(f||n)||t.get(n)
if(!u||f&&u[aa]!==f||ue(u))continue
const p=r.get(u[aa])||{c:u,to:u[cy]||0,rows:[]},h=p.to
if([...u[ai]||[],...p.rows][aZ](e=>e?.[ag]===o))continue
const m=h<=1e3&&u.effective_flaws?.[aZ](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][a9](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bk]({day:a.day,kind:cy,label:S("Bounty "+se(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(u[aa],p),d&&i[bk](u[an]+" defeated "+c),e[bk](u[an]+bZ+se(y)+" Beri for beating "+c+cR+(y===h?"no higher":h?"raised from "+se(h):"a first bounty")+(m?", taken for a pet)":cY)))}e[ac]&&s[bk]("WANTED: "+e[bY]("; ")+". "+a.why+cz+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[bY](". ")+cz+a.day+cY,i:[a[aD]]}])}for(const{c:e,to:t,rows:n}of r[cW]()){const r=a.get(e[aa])
await e[aE]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ai]||[])[aC](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cW]())await e[aE](t)
return s}const me=e=>e.map(e=>e[0]+" beating "+e[2])[bY](bA)
async function ye(game,e,n,a,r,s,i,o){const l=r[bO]
i||(i=l[bx][ac]?(await game.files(g).getMany(l[bx])).filter(d).map(e=>({n:e[an],c:e})):[],o=l[aq]&&await m(game).get(l[aq]))
const c=l.need.splice(0,20),u=new Map(i.map(e=>[e.n,e.c])),p=c[af](e=>!u.has(e))
p[ac]&&(await game.files(g).getMany(p)).forEach((e,t)=>u.set(p[t],e))
const h=c[af](e=>!u.get(e)),y=await k(game,dg,h)
for(const e of c){const t=!u.get(e),n=u.get(e)||y[h[bu](e)]
n&&l.foes[bk]([e,{n:e,w:pe(n,t),law:le(n,t),major:n[cy]>0||bj===n[bn]||!t&&fe(n)>.2&&c8!==n[aQ]}])}if(l.need[ac]||c[ac]&&s(800))return
const w=l.members.splice(0,10),v=new Map,S=new Map,$=f(),x=f(),I=w[af](e=>e!==n[aa]),W=await k(game,g,I)
for(const t of w[ab](n[aa])?[n,...W]:W){if(!t)continue
if(v.set(t[an],t),!w[ab](t[aa])||!te(t,o,e))continue
_(t[ap])||S.set(t[aa],{c:t,edit:{primaryFaction:{slug:o[cS],referenceId:o[aa],fileTypeSlug:aq}}})
const a=/\bpirates$/i[bI](o[an])||/\bpirate crew\b/i[bI](o.description||"")
ie[bI](o[cS])||!a&&ue(n)||x.add(t[an]),_(t[ap])&&_(t[ap])!==o[aa]||!a||$.add(t[an])}if(l.fights[ac]){const s=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:u}=o,p=new Map(o.foes),h=Y(a),m=f(o.crewIds||[e[aa]])
for(const e of r[cW]())m.add(e[aa])
const y=e=>(e.learned||[])[aC](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bI](e),v=f([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&c$===e[ax]?c$:a5,n=_(e)
!n||v.has(n)||S[t][ac]>=(c$===t?4:6)||(v.add(n),S[t][bk](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aZ](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[bo]||[])t&&!h[ab](t[aO])&&c[aZ](e=>y(t)[aZ](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bx]||[])!e[cr]&&e.file&&[a5,c$][ab](e.file[ax])&&!h[ab](e[aO])&&$(e.file)
const x=(await k(game,g,S[a5]))[aC](await k(game,"NPC",S[c$])),I=n.map(e=>e.c)[aC](x)[af](e=>e&&!m.has(e[aa])&&le(e)&&a6!==e[bB]),W=e=>!e[aQ]||["grunt",bd][ab](e[aQ]),T=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aO]),j=[],D=[]
for(const e of c){const n=t(u[e.key]||{})[af](([e])=>{return r.has(e)&&!ue(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cQ]&&!t[cy]&&b6!==t[av]&&ie[bI](b(t[ap]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bd!==r.get(e)[cQ]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[c_][aZ](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[c_][ab](t[an])?[]:(t[bo]||[])[af](e=>e&&T(e)),a=t=>w(t,e.day)&&/: saw them fight/[bI](t),r=n[bl](y)[af](a)
return r[ac]&&(!e.ambiguous||t[bo][aZ](t=>e[c_][ab](t[aO])&&y(t)[aZ](e=>a(e)&&r[aZ](t=>t[cj](ca)[0]===e[cj](ca)[0]))))&&!n[aZ](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>W(e)-W(t))[0],l=o&&W(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?j[bk]({...c,why:"The crew fought Marine or Government forces"}):o?j[bk]({...c,why:o[an]+" saw the fight"}):n[aZ](e=>e[3])&&D[bk](c)}return{deeds:j,open:D}}(game,n,i,e,v,$,x,l,a.Watched)
if(l.law)for(const e of[bO,c0])s[e]=s[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[an])}))[af](e=>e.got[ac])
const o=await he(s[bO].map(e=>({...e,island:r[aD]})),v,a,S)
r[c1][bk](...o)
for(const e of s[c0]){const t=r[c0][a9](t=>t[0]===e.id)
t?t[2][bk](...e.got):r[c0][bk]([e.id,e.day,e.got,r[aD]])}}else await he([],v,a,S)
if(!l.members[ac]){for(const[e,t,n]of r[c0])r[c1][bk]("Unreported: "+me(n)+cz+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!l.fights[ac]||r[c0][ac]||r[c1][aZ](e=>e[al]("WANTED:"))||r[c1][bk](bP),delete r[bO]}}async function we(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const ge=(e,t)=>t&&e.ladders[a9](e=>e[cQ]===t)||null,ke=(e,t,n)=>e[bQ][t+1]?"Merit "+(n||0)+bf+(e[bQ][t+1][5]||0)+" for "+e[bQ][t+1][0]:"The top of the ladder",_e=(e,t,n)=>({rank:e[bQ][t][0],rung:t,gives:e[bQ][t][3],status:aN,merit:n||0,standing:ke(e,t,n)})
async function be(game,e,t,n){const a=[]
for(let r=e[bQ][ac]-1;r>n;r--){const n=e[bQ][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a5})))).some(e=>e&&(a6===e[bB]||[b6,a6,"captured"][ab](e[av])))&&a[bk](n[0])}return a}async function ve(game,e){const t=(await x(game,!1)||{})[aS]||{},n=(t.Season||t[ak]||{}).arc,a=t[cA],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await T(game,cA,{arc:n,failed:e}),e)}const Se=(e,t)=>a6===e[bB]||a6===e[av]||e[cx]>0&&e.hp<=-e[cx]||a6===((e,t)=>t[bx][a9](t=>t.file?.[ad]===e[aa]))(e,t)?.out,$e=e=>b_==typeof e?e:e?.day||Number(/\bday\s+(\d+)/i.exec(e?.[a_]||e)?.[1])||0,xe=e=>e[cx]>0&&(e.hp<e[cx]||e[bt]<e[bc])
function Ie(e,t){if(!(t>0))return[]
for(const n of Object.keys(e))$e(e[n])||(e[n]=t)
return Object.keys(e)[af](n=>$e(e[n])<t).sort((t,n)=>$e(e[t])-$e(e[n]))[au](0,24)}const We=e=>({tell_them:e,next_call:null,run_again:null}),Te=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aC]([n])
function je(e,t){const n=t?.fight?.now,a=t?.[cI]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[aw][aZ](e=>"Valor combat"===e[aO])?s(bV):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cT]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cT].pending[0])+bR):e[aw][aZ](e=>"Challenge Meter"===e[aO])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aS]?.[bW]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}async function De(game,t,u){const w=await x(game,!0),v={...w[aS]},$=v[ak],I=v[ae],W=/^season:/[bI](t),T=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),j=e=>T("The world update is under way"+e+". Tell the player nothing yet.",{run_again:az+t+bR})
if(I&&I.key===t||W&&$&&$[ah]===t&&$.done)return T(aT,{done:!0})
const D=await h(game),F=await p(game)
if(W&&(!$||$[ah]!==t||!(await Ae(game))[ab](bm+t+bC)))return T("Use the finale's World Update card: the player answers it first.",$?.[ah]===t&&await Be(game,$)?{next_call:aj}:void 0)
const U=(await Ae(game))[a9](e=>e[al](bp+t+ca)),N=Ce(v),R=t[al](ch),M=t[al]("sea:"),C=v[aJ]?.key===t&&v[aJ]
if(!W&&U!==bp+t+bC)return T(U?"The player said no to this World Update. Play on.":M?"Only the player starts this, on the sailing card. Continue the scene.":R?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=je(D,w)
if(P)return T(P.text,{next_call:P[bS]||null})
if(M){const e=v[a2]
if(e?.key!==t||I?.[c2]>e[c2]||w[cI]?.[ae]&&w[cI][ae].key!==t)return T("This sailing offer has passed. Follow Do First.")
const n=w[cI]?.[ay]
if(null!=n?.stopped||n?.[dh]?.stop||D[bx][aZ](e=>"enemy"===e[cQ]&&!e.out))return T("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[cJ])return T("Settle the defeat first. Run Do First.",{next_call:aK})
if(R&&!C&&w[cI]?.[ae]?.key!==t&&(!(N?.[cJ]&&null!=N[aI]&&N.key===t&&t===ch+N.id&&Ee(v)[c2]<=N[aI])||I?.[c2]>N[aI]))return T("That defeat is no longer current. Run Do First.",{next_call:aK})
if(v["Other ships"]&&(await scripts.otherShips({calendar:'{"tick":1}'})).advanced)return j("")
const E=Q(D),A=Y(D),L=new Map
let q={...v.Wounded},B=(w[cI]||{})[ae]
B=B&&B.key===t?s(r(B)):null
const z=e=>Date.now()-u>e
let G,H,te=!B||!!B.due,se=!(!B?.[bO]&&!B?.due)
if(!B){const r=await O(game,W?{Season:$}:v,D[aw]),s=M?"sea":R?(C||N)[a1]||"the battlefield":W&&$[aD]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await V(game,D,await J(game,D,w[cI]?.[ay]))||cb,o=F&&F[ai]||[],l=I&&I.n<=o[ac]?I.n:0,u=l?0:r&&r.opened_day||0,p=e=>c(e)[am]()[aY](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=f(),y=new Map,S=[]
o[ck]((e,t)=>{"xp"===e?.[cG]&&/^Defeated /[bI](e[a_]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),y.set(e.day,(y.get(e.day)||0)+1),t>=l&&(e.day||0)>=u&&S[bk]({h:e,i:t}))})
const x=S[au](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:y.get(e.day)>1,names:re(e[a_][au](9)[cj](bA)[aC](n(h[e[ag]]||{}).flat()))})),T=re(x[bl](e=>e[c_])),j=(r&&r[cK]||[])[af](e=>cB===e[aP]),U=re(T[aC](j[bl](e=>e.opponents||[]),[r&&r.season_power])),P=re(U[aC](j[bl](e=>e.cast||[])))[af](e=>!A[ab](e))[au](0,10),Y=await k(game,g,P)
G=P.map((e,t)=>{const n=x[af](t=>t[c_][ab](e)).at(-1)
return{n:e,c:Y[t],hit:n?n.day||E:0}})[af](e=>e.c)
for(const e of G)L.set(e.n,e.c)
const te=[],ne=D[aw][a9](e=>bK===e[aO]),ae=ne?.[a0][a9](e=>aU===e[cG])
let oe=ae&&ae[ba]||[]
if(ae){const e=X(D),n=D[bx][af](t=>e[aZ](e=>K(e,t))),a=(await Ae(game))[af](e=>e[al](cC+t+ca)).map(e=>e[au](5+t[ac]))
if(oe=oe[af](e=>!n[aZ](t=>K(e,t))&&!a[ab](e.ref?.[aO])),oe[ac]!==(ae[ba]||[])[ac]){const{name:e,...t}=ne
await game.currentState.update({trackers:{[e]:{...t,fields:ne[a0].map(e=>e===ae?{...e,entries:oe}:e)}}})}}const le={},ce=[]
let de=0
for(const e of oe){const t=e.ref?.[aO]
if(!t)continue
const n=c(e[a0]?.[a9](e=>b0===e[a_])?.text||"")[cO]()[cj](/[,—–·|]|\s+-\s+/)[0][cO](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
le[t]=[a,s],s>=2&&(ce[bk](n||t),s>de&&(de=s))}oe[ac]&&te[bk]("Away from the crew: "+oe.map(e=>e.ref[aO])[bY](bA)+bR+(ce[ac]?" Still at "+re(ce)[au](0,2)[bY]("/")+cR+de+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const fe=e=>U[ab](e.n)&&e.n===e.c[an]&&!Se(e.c,D)&&e.c.hp>0&&!e.c[bD]&&!["legend",c8,bd][ab](e.c[aQ])&&[ct,bj][ab](e.c[bn]||ct),ue=G[af](fe).sort((e,t)=>t.hit-e.hit)[au](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[aR]?.last_recovery_scene?.[cj]("|")[0],a=n&&w[cI]?.[cT]?.applied?.[a9](e=>e.text===n)
q[e[aa]]=i(t,I?.day||0,Q({time:a?.note?.[cj]("@").pop()}))}
for(const{n:t,c:n,hit:a}of G)if(a&&t===n[an]&&!n[bD]&&xe(n)&&!Se(n,D)){const a=x[af](e=>e[c_][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[au](-32).reverse()[a9](e=>"xp"===e[cG]&&"Lessons from defeat"===e[a_]&&e.day>0)
t&&F&&xe(F)&&!Se(F,D)&&e(F,t.day)}for(const{c:e,hit:t}of ue)t||!xe(e)||e[aa] in q||(q[e[aa]]=E)
B={key:t,island:s,n:o[ac],ri:0,facts:te,open:[],hidden:[],day:E,...a(le)[ac]&&{away:le},heal:Ie(q,E),rivals:ue.map(e=>[e.n,e.hit,e.c[aa]])},B.due={ids:re((r&&r.factions||[]).map(_)),cast:G.map(({n:e,c:t,hit:n})=>({n:e,hit:n,id:t[aa],dead:a6===t[bB],friend:(t[bo]||[])[aZ](e=>A[aZ](t=>p(t)===b(e.person)||t===e[aO])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}))},H=await ee(game,D,!0)
const pe=F&&function(t,n,a,r,s,i){const o=ie[bI](a?.[cS]),l=a&&a[aa]===Z(t)?.ref?.[ad],c=X(t).map(e=>e.ref)[af](d)
if(o&&bz!==n[bN]?.[aP]&&(r=[]),!l&&!r[ac])return
const f=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:f,members:re([n[aa],...c.map(e=>e[ad]||e[aO])]),crewIds:re([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:re(r[bl](e=>e[c_])),people:i.map(e=>e.id)}}(D,F,H,x,h,B.due.cast)
pe&&(B[bO]=pe),se=z(400)}!B.due||G&&se?!B.due&&B[bO]&&(await ye(game,D,F,v,B,z),te=!0):(H||=await ee(game,D),await async function(game,e,t,n){const{ids:r,cast:s}=t.due,{day:o,island:l}=t,c=[],d=[]
for(const e of await k(game,dc,r[af](e=>n&&e!==n[aa])[au](0,4))){if(!e)continue
const t=e.roster||[],r=s[af](e=>t[aZ](t=>_(t.member)===e.id)),f=r[af](e=>e.hit&&!c[ab](e.n)),u=f.map(e=>e.n),p=i(0,...f.map(e=>e.hit))
c[bk](...u)
const h=u[ac]?null:r[a9](e=>e.friend),m=e[cc]||[],w=m[a9](e=>_(e[aq])===n[aa]),g=w?w[c3]:"",k=u[ac]?[di,"at_war"][ab](g)?null:di:h&&["","unaware","neutral","wary"][ab](g)?"friendly":null,b=t.map(e=>r[aZ](t=>t[a6]&&_(e.member)===t.id)&&a6!==e[aP]?{...e,status:a6}:e),v=b[aZ]((e,n)=>e!==t[n])?{roster:b}:{}
if(k){const t=u[ac]?"the crew beat "+u[bY](bA):h.n+" stands with the crew",a={faction:{slug:n[cS],referenceId:n[aa],fileTypeSlug:aq},stance:k,note:S("Day "+(u[ac]?p:o+bA+l)+b7+t+bR,120),since_turn:y(game),last_shift_turn:y(game)}
v[cc]=Te(game,m,w,a),v.history=(e.history||[])[aC]([{day:u[ac]?p:o,kind:"relation",entry:a.note}]),d[bk](e[an]+c9+k+" toward the crew ("+t+").")}a(v)[ac]&&await e[aE](v)}t[c1].unshift(...d),delete t.due}(game,0,B,H),B[bO]&&(se=se||z(800)||B[bO].need[ac]>10||B[bO].members[ac]>8),B[bO]&&!z(800)&&await ye(game,D,F,v,B,z,G,H),se||=!!B[bO])
const oe=o(30,(F&&F[bi]||1)+2),le=F?F[an]+"'s crew":"the crew"
for(;!se&&B.ri<B.rivals[ac]&&(!te||!z(900));){const[e,n,a]=B.rivals[B.ri++],r=L.get(e)||await game.files(g).get(a||e)
if(te=!0,!r||a&&r[aa]!==a||Se(r,D)||r.hp<=0)continue
const s="Day "+n+": beaten by "+le+". ",i=await ne(game,r,oe,t,!1,n?{situation:S(s+c(r.situation||"")[aY](/^Day \d+: beaten by .*?\bcrew\b[^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bk](r[an]+" grew to level "+i.to)}if(!te&&B.heal?.[ac]&&E>=B.day){const e=await scripts.otherShips({calendar:r({job:B,ms:1200-Date.now()+u})})
B=e.job,q=e.wounded,te=!0}const ce=B.rivals[ac]-B.ri
ce||te||B.recruited||!n(v[dj]||{})[aZ](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dj]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[dd](a[bq])||a[bq]<1e4)continue
const o=[{day:l(r/1440),key:bL,beri:-1e4,entry:("Recruited one replacement at "+s+bR)[au](0,300)},...a[c4]||[]]
await a[aE]({resource_beri:a[bq]-1e4,resource_ledger:o[au](0,20)[aC](o[au](20)[af](e=>e?.key&&!["shop",bL][ab](e.key))[au](0,40))}),i[e]={...t,ready:t[cJ]+1,missing:t.missing[au](1),hiredAt:r}}t[dj]=i,n.recruited=s}(game,t,v,B),te=!0)
let de=null
if(!ce&&!te)try{de=await scripts.nextCanonEvent({...!R&&!M&&{island:B[aD]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
de={tell_them:c(e&&e.message||e)}}const fe=de?await x(game,!0):w,ue={...fe[cI]||{}}
if(!de)return await fe[aE]({marks:{...v,Wounded:q},jobs:{...ue,[ae]:B}}),j(ce?cR+ce+" rivals to go)":"")
delete ue[ae]
const pe={...fe[aS]||{},[ae]:{key:t,turn:y(game),day:E,n:B.n,open:(I&&I[c0]||[])[aC](B[c0]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
C&&delete pe[aJ],W&&(pe[ak]={...pe[ak],done:!0}),await fe[aE]({marks:pe,jobs:ue})
const he=!R&&!W&&ue[ay]?.[cp]&&pe["Voyage underway"],we=ao,ge=de[bS]||de[cd]
return T((e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"")(F)+"World update "+(M?"at sea":b1+(R?"the defeat":B[aD]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[c1][bY](bZ)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[bY]("; ")+bR:"")+(de[aL]?bZ+de[aL]:"")+(W?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":he?(ge?" Finish the calendar step first.":"")+" Keep the clock still. "+we:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B.recovered?.[ac]?"\nHidden from the player. Keep out of the story. "+B.recovered[bY]("; ")+bR:""),{done:!0,after:B[aD],facts:B[c1],news:de.news||[],unreported:(B[c0]||[]).map(e=>({id:e[0],deed:me(e[2]),day:e[1]})),next_call:ge||(he?we:null)})}const Fe=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),Ue=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ne=(e,t)=>Ue({gap:cs},[Fe(e,"#fcd34d","font-serif font-bold"),t?Fe(t,dk,dl):null]),Re=e=>Fe(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Me=(e,t)=>Ue({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[Fe(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),Fe(t,"#f1e6cf","flex-1 min-w-0 text-sm")]),Oe=(e,t,n,a)=>Ue({gap:cs,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[Fe(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),Fe(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?Fe(n,"#3a2414","truncate text-xs italic"):null,a?Re(a):null]),Ce=e=>!e?.[cU]?.gone&&e?.[cU],Pe=(game,e)=>scripts.sailPlan({by:cl,ship:e,turn:y(game)})
function Ee(e){const[t,a]=c(e[a7]||"")[cj]("|")
return[e[a2]||{turn:0},...n(e[aA]||{}),{turn:Number(t),key:b1+a+c5+t}].sort((e,t)=>t[c2]-e[c2])[0]}const Ae=async game=>(await p(game))?.[aR]?.[bg]||[]
async function Le(game,e){const t=e?.[aS]||{},n=t[ae],a=Ce(t),r=await Ae(game)
return[e?.[cI]?.[ae],t[aJ],a&&{key:a.key,turn:a[aI]},t[a2],Ee(t)][a9](e=>e?.key&&e.key!==n?.key&&!(n?.[c2]>e[c2])&&r[ab](bp+e.key+bC))?.key}async function qe(game,e,t){const n=await p(game)
null!==e[b2]&&u(aM),n||u("No player character to keep the answer on.")
const a=n[aR]||{},r=a[bg]||[],s=await x(game,!1),i=s?.[aS]||{},o=Ce(i)
if(e.sail){r[aZ](t=>t[al](bp+e[ah]+ca))&&u(aM)
const t=s?.[cI]?.[ay]?.[bJ],n=t&&await Pe(game,t)
e.sail.key===n?.key&&e.sail[dh]===n[dh]||u("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a2]
if(l&&r[ab](bp+l+bC)&&u(a$),c&&!e[bE]){const t=i[ae]
t?.key===c.key||t?.[c2]>c[c2]||!r[ab](bp+c.key+bC)||u(a$)
const n=Ee(i);(n[c2]<=c[c2]||n.key!==e[ah])&&u("Use the latest World Update card.")}if(o||e[bE]){const t=o?.key,n=r[a9](e=>e[al](bp+t+ca)),a=i[ae],s=Ee(i);(e[bE]?!t||e[ah]!==t||!o[cJ]||null==o[aI]||n||a?.key===t||a?.[c2]>o[aI]||s[c2]>o[aI]:!t||s[c2]<=o[aI]||e[ah]!==s.key||n?.endsWith(bC)&&a?.key!==t)&&u("Use the current unanswered World Update card.")}await n[aE]({scene_state:{...a,card_marks:[...r[af](e=>!e[al](bp)),bp+e[ah]+ca+t]}})}const Be=async(game,e)=>!!e?.[ah]&&null!=e[aI]&&e[aI]!==y(game)&&!e.done&&!(await Ae(game))[aZ](t=>t[al](bm+e[ah]+ca))
async function ze(game,e,t){const n=await h(game),a=n[aw][a9](e=>b$===e[aO])?.[a0][a9](e=>bF===e[a_])?.text,r=await p(game)
r&&e[br]&&null===e[b2]&&a&&a===e[ah]||u("Use the current finale's World Update card.")
const s=r[aR]||{},i=s[bg]||[],o=bm+a+ca
i[aZ](e=>e[al](o))&&u("The finale's World Update was already answered."),await r[aE]({scene_state:{...s,card_marks:[...i[af](e=>!e[al](bm)),o+t]}})}const Ke={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Ge=(e,t,n)=>({type:b3,props:{label:e,...n||{variant:b4}},on:{press:{action:a8,params:{choice:t}}}})
function Je(e){if(!e)return[]
const t=Ke[e.choice]
return[Ne("Your season",null),Ue({gap:"xs"},e[br].map(([e,t])=>Me(e,t))),Ne("Your standing",e[aW]+bf+e.of+". "+e.standing+bR),Ne("Seats above",e.seats[bY](" · ")),t?Ne(t[0]+("out"===e.choice?"":b7+e.offer),t[1]):e.offer?{type:dm,props:{align:dn},children:[Ge("Accept: become "+e.offer,cD,{variant:dp,icon:"star"}),Ge("Decline",ci),Ge("Stay out of it","out")]}:Ne("No promotion this season",e.note)]}const Ve=(e,t)=>e?.[ac]?t?e[aZ](e=>e.off)?[Ne("Off the Split Party list",e[af](e=>e.off).map(e=>e[aO])[bY](bA))]:[]:[Ne(bK,null),...e.map(e=>Ue({gap:"xs"},[Me(e[aO],e.off?"Leaves the list":e.at),{type:b3,props:{label:(e.off?"Keep ":"Remove ")+e[aO],variant:b4},on:{press:{action:"away",params:{name:e[aO]}}}}]))]:[]
async function Qe(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cO]()||(a=await async function(game,e){const t=await V(game,e,await J(game,e,await(game=>I(game,cI,ay))(game)))
return t?b1+t:"world update day "+(Q(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[am]()[aY](/ /g,"-"),r=e=>String(e||"")[am]()[cj](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[ax]===a).map(e=>e[aO]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bR+(i?bZ+i[an]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[an]+" out.":l?" Run World Update again with rival: "+l+bR:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[bY](bA)+bR:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bx]||[])[aZ](e=>e[cr]&&e[aO]===s[an]))throw new Error(s[an]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bx]||[])n[cr]&&!t[ab](n[aO])&&t[bk](n[aO])
const a=(e[aw]||[])[a9](e=>cP===e[aO])
for(const e of a&&a[a0]||[])if(aU===e[cG]&&aV!==e[a_])for(const n of e[ba]||[]){const e=n.ref&&n.ref[aO]
e&&!t[ab](e)&&t[bk](e)}const r=e=>n[a9](t=>[t[an],t[cS]][aZ](t=>String(t||"")[am]()===String(e)[am]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[au](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aC](o,[s])[af](Boolean).map(e=>e[bi]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[an],level:c(s[bi]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(Se(s,r))return i(s[an]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||je(r,await x(game)))return i(s[an]+" cannot grow now. Continue the scene.")
if(s[bD]||["legend",c8,bd][ab](s[aQ]))return i(s[an]+" is a "+(s[bD]?"non-combatant":s[aQ])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ai]||[])[aZ](e=>e&&e[ag]==="grow:"+c(a)[cO]()[am]())&&(s[bi]||1)>=l)return i(s[an]+" is level "+s[bi]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await ne(game,s,l,a,n)
if(d.skip)return i(d.skip)
const f=d.to>d.from
return{rival:s[an],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cY:""),left_for_later:f?{skill_points:A(s)[bs].remaining,technique_points:A(s)[aF].remaining}:null,update_key:a,tell_them:f?s[an]+" grew from level "+d.from+cq+d.to+cX+d.roll+"). Their points are spent; any left over stay for later.":s[an]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dq]&&a[dq][ac])return async function(game,e){const t=await x(game,!0),n={...t[aS]},a=n[ae]||{},s=a[c0]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return We(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cR+me(e[2])+", Day "+e[1]+cY)[bY]("; ")+bR:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=re(i[bl](e=>e[2].map(o)))[au](0,12),d=await game.files(g).getMany(l),f=new Map
l[ck]((e,t)=>{d[t]&&f.set(e,d[t])})
const u=await he(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),f,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aE]({marks:{...n,[ae]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...We(u[ac]?u[bY](bZ)+" Tell it in 1 to 2 sentences.":bP),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bR}}}(game,a[dq])
if(c(a.commend||"")[cO]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bN]||{}
if(!n||aN!==a[aP])return We("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ai]||[],s=r.map(e=>e&&e[cG])[bM](aW)+1
if(r[au](s)[aZ](e=>e&&b8===e[cG]))return We(n[an]+" was already commended this season. Nothing was changed.")
const i=2*(n[bi]||1),o=(a[b8]||0)+i,l=Q(t),c=ge(await we(game),n[cQ])
return await n[aE]({service:c?_e(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aC]([{day:l,kind:b8,label:S(cL+e,80),transaction_key:"commend:"+l+ca+r[ac]}])}),We(cL+n[an]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cO]())
const l=c(a[ah]||"")[cO]()
if(l&&(/^(defeat|sea):/[bI](l)||!a[bv]?.[ac]))return De(game,l,s)
const f=await h(game),u=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Ce(w?.[aS]),$=!l&&await Le(game,w),j=n(a).every(e=>null==e)
if(j&&(!b||b[cJ])){const e=w?.[aS]?.[ak],t=e?.[ah],n=$||t&&!e.done&&(await Ae(game))[ab](bm+t+bC)&&t
if(n)return De(game,n,s)
if((!b?.[cJ]||null!=b[aI])&&w?.[aS]?.[ae]?.[c2]===y(game))return u(aT)}if(!l&&(a[bE]||a.defeat_id||b&&(null==b[aI]||b[aI]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:s},i,o){let l=Ce(t?.[aS])
if(!l?.id||(n||a)&&a!==l.id)return i("Use the current defeat. Run Do First.",aK)
if(null!=l[aI])return i("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aZ](e=>y(game)-t[cI]?.[e]?.n<=2))return i(bV,bV)
const c=je(e,t)
if(c)return i(c.text,c[bS])
let d=""
if(!l[cJ]){if(l.chosen&&!n&&(n=l.chosen,a=l.id,s=l.victor),n||null==l.asked||l.asked===y(game)||(({id:a,winners:[{name:s}={}]=[]}=l),n="leave"),!n){await t[aE]({marks:{...t[aS],Defeat:{...t[aS][cU],asked:y(game)}}})
const e="Run World Update with defeat_id "+r(l.id)+", victor "+((l.winners||[]).map(e=>r(e[aO]))[bY](" or ")||"their full name")+" and defeat capture, leave or kill."
return i("Decide for the winners from motive and opportunity. "+e,e)}const e=await scripts.restAndRecover({by:bE,defeat:n,defeat_id:a,spent_ms:Date.now()-o,...s&&{victor:s}})
if(!e[cJ]||e.gone)return e
if(Date.now()-o>1200)return{...i(e[aL]),run_again:"Run World Update."}
d=e[aL]+bZ,l=(t=await x(game,!1))[aS][cU]}const f=await Le(game,t)
if(f){const e=az+f+bR
return i(d+e+" When done, run Do First for the defeat card.",e)}const u=ch+l.id
return await T(game,cU,{...l,key:u,offered:y(game)}),{...i(d+"Show the World Update card. Leave the choice to the player."),defeat:l.result,update_key:u}}(game,f,w,a,u,s)
const U=w?.[aS]?.[a2],C=w?.[aS]?.[ae],L=U&&(await Ae(game))[a9](e=>e[al](bp+U.key+ca))
if($)return{...u("Finish the approved update first.",az+$+bR),update_key:$}
const q=await J(game,f,w?.[cI]?.[ay])
let B=w?.[aS]?.[ak]
if(a[br]&&!l){let n=""
if(!B?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return u(c(e&&e.message||e))}if(await ve(game,a.order_failed),e[cd])return{...u(e[aL]),run_again:e[cd]}
if(n=e[aL]+bZ,B=await W(game,ak),!B?.closed)return u(n+"The season is not closed yet.",aj)
const t=await p(game)
if(t&&t[cQ]&&!["pirate",bd][ab](t[cQ]))return{...u(n+"The season is closed."),run_again:aj}}const r=f[aw][a9](e=>b$===e[aO])
if(!r)return u("Keep the Quest log open for the finale's choice.")
const{name:s,...o}=r,l=async(e,t,n)=>(await game.currentState.update({trackers:{"Quest log":{...o,fields:[...o[a0][af](e=>bF!==e[a_]),{kind:"text",label:bF,text:e[ah],hidden:!0}]}}}),{season:e[aO],island:e[aD],update_key:e[ah],answer:null,...n?{rank:n,next_call:"Run Award XP."}:{},...e[a8]?{politics:e[a8]}:{},tell_them:t+"The card asks the player whether to update the world after the finale. Say in one line that "+e[aO]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."})
if(null!=B[aI]){if(!await Be(game,B))return u("The finale's World Update choice was already offered.")
const e=B[a8]?.key,t=e&&((await p(game))?.[ai]||[])[aZ](t=>t?.[ag]===bX+e)
return await T(game,ak,{...B,offered:y(game)}),{...await l(t?{...B,politics:null}:B,""),tell_them:"The finale's World Update card is shown again under your reply. Tell the reply as usual, then say in one line that the card is theirs to answer."}}const h=await ve(game,a.order_failed),w=v(await V(game,f,q)||cb),b="season:"+B.arc
if(B={...B,offered:y(game),island:w,update_key:b},await T(game,ak,B),q?.[cp]&&q.port||f[aX]?.from){await P(game)
const n=E(w),a=await W(game,aA)||{}
n&&n!==E(v(f[aX]?.to||q?.destination))&&await T(game,aA,e([...t(a)[af](([e])=>e!==n)[au](-11),[n,{key:b,turn:y(game)}]]))}const{line:$,politics:x}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bN]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ai]||[]
if(!r||!r[cQ]||bz===s[aP]||c[aZ](e=>e&&e[ag]===o))return l
const f=await we(game),u=ge(f,r[cQ])
if(!u)return l
const h=c.map(e=>e&&e[cG])[bM](aW)+1,y=await W(game,"Takedowns")||{},w=re(c[au](h)[af](e=>e&&"xp"===e[cG]&&/^Defeated /[bI](e[a_]||""))[bl](e=>(y[e[ag]]||{})[r[an]]||[]))[au](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[au](0,4),$=await k(game,dg,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bu](e)]?{n:e,c:$[v[bu](e)],troop:!0}:null)[af](d)
let I=[]
if(cm===r[cQ]&&x[ac]){const e=await m(game).get({slug:u[aq][0],referenceId:u[aq][1],fileTypeSlug:aq})
I=(e&&e.roster||[]).map(e=>_(e.member))}const j=x[af](e=>((e,t,n,a,r)=>cm===e?n?/revolutionar/i[bI](t[an]):r[ab](t[aa])||/^revolutionary-army$/[bI](t[ap]&&t[ap].slug||""):a(t,n))(r[cQ],e.c,e.troop,le,I)),D=x[af](e=>!j[ab](e)),F=D.sort((e,t)=>pe(t.c,t.troop)-pe(e.c,e.troop))[0],U=aN===s[aP]?s.rung||0:-1,N=Q(e),R=r[an],M=r[bi]||1,O=((e,t)=>{const n=e&&e[bN]||{}
return!!t&&aN===n[aP]&&((e[bi]||1)>=10||(t[bQ][n.rung||0]||[])[1]>=10)})(r,u),C={},P=D[bw]((e,t)=>e+(t.troop?1:t.c[bi]||1),0)
let E,A,L,q=null,B=null,z=""
if(j[ac]&&c[aZ](e=>e&&aW===e[cG]&&/^Demoted/[bI](e[a_]||"")))E={rank:"",rung:0,gives:"",status:bz},A="Deserter: struck "+j[0].n,L="Deserter: "+R+da+j[0].n+" and is cast out of "+u.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",C[av]=b6
else if(j[ac])E=_e(u,i(0,U-1)),A=cM+E[aW]+": struck "+j[0].n,L=cM+E[aW]+b7+R+da+j[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=F?"for taking "+F.n:"",t=()=>{A=cE+E[aW]+(e?b7+e:""),L=cV+R+c9+E[aW]+bf+u.of+(e?cR+e+cY:"")+bR}
if(U<0){const e=function(e,t,n,a){const r=ge(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bQ][ck]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:_e(r,i)}(f,r[cQ],M,{seats:await be(game,u,M,U)})
E=e||_e(u,0),t()}else{const a=(s[b8]||0)+P+(n?0:M),r=u[bQ][U+1],i=r&&r[5]||0
q=await be(game,u,M,U)
const o=r&&r[4]&&!q[ab](r[0]),l=r&&(r[1]>M?r[0]+cn+r[1]:o?cN+r[0]+db:a<i?"merit "+a+bf+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[au](1)+bR:"The top of the ladder.",z||O?z?(E=_e(u,U,a),A="Kept rank: "+E[aW],L=R+" stays "+E[aW]+bf+u.of+(r?b7+l:"")+bR):(E=_e(u,U,a),B=r[0],A="Offered "+B+(e?b7+e:""),L="Offered: "+R+" may rise to "+B+bf+u.of+(e?cR+e+cY:"")+"; the card holds the choice."):(E=_e(u,U+1,a-i),t())}}const K=aN===E[aP]?u[bQ][E.rung][2]:0
let G=!1
if(K){const e={day:N,key:o,beri:K,entry:S(u.payWord+bA+E[aW]+bf+u.of+b7+R,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(G=!(!n||ie[bI](n[cS]||"")||f.ladders[aZ](e=>e[aq][1]===n[aa])),G)await n[aE]({resource_beri:(n[bq]||0)+K,resource_ledger:[e,...n[c4]||[]][au](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
C.wealth={...t,amount:(t.amount||0)+K,ledger:[e,...t.ledger||[]][au](0,20)}}L+=bZ+u.payWord+bZ+se(K)+" Beri"+(G?b5:"")+bG}if(await r[aE]({...C,service:E,advancement_history:c[aC]([{day:N,kind:aW,label:S(A,80),transaction_key:o}])}),O&&await T(game,b9,B?{key:t,rank:B}:null),!O||aN!==E[aP])return{line:L,politics:null}
const J=c[au](h)[aZ](e=>e&&b8===e[cG]),V=((e,t,n)=>e[bQ][au](t+1)[af](e=>e[4]).map(e=>e[0]+b7+e[4].map(e=>e[0])[bY](bA)+(n[ab](e[0])?" (a seat is open)":"")))(u,E.rung,q||await be(game,u,M,E.rung))
return{line:L,politics:{key:t,of:u.of,rank:E[aW],standing:E.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",j[ac]?"Struck "+j[0].n+", one of their own":D[ac]?S(D.map(e=>e.n)[bY](bA),60)+" (merit +"+P+cY:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+M+cY)+(J?"; commended":"")],[u.payWord,K?se(K)+" Beri"+(G?b5:""):"None"]],seats:V[ac]?V:["None: every rung above is earned with merit."]}}}(game,f,b,h,B[aO])
return $&&(n+=$+bZ,await T(game,"Crew ranks",{key:"arc:"+B.arc,failed:h})),x&&await T(game,ak,B={...B,politics:x}),l(B,n,$)}const z=f&&f[a1]&&f[a1].file,K=!!q||!(!z||![bJ,bb][ab](z[ax]))||!f[a1]&&!!f[aX],Y=!!q&&!!a[aD]&&(G(v(a[aD]))||[q.chart?.[aO],q[bJ],!f[aX]&&f[a1]?.[aO]][ab](v(a[aD]))),H=q?.[cp]&&U?.key==="sea:"+Q(f)+ca+q[c2]
let Z=null
if(!l&&!q&&K&&a[c6]&&(!a[aD]||Y)){const e=await N(game,f)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[cc]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[an]||G(n[an])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[an],r=t&&((e,t)=>{const n=F(e)
return n[a9](e=>e.ref?.[ad]===t[aa])||n[a9](e=>!e.ref?.[ad]&&[t[an],t[cS]][aZ](t=>String(t)[am]()===String(e.ref?.[aO])[am]()))})(D(f),t)&&await M(game,f),s=!!r&&!await(async(game,e,t)=>{const n=[t.pf,t.pc?.[ap]][af](Boolean),a=async e=>e?await game.files("Faction").get(e):null
if(!e?.[aq]||e.captain&&R(e.captain,t.pc))return!1
const r=await a(e[aq]),s=e=>n[aZ](t=>R(e,t))
if(s(e[aq]))return!!r?.treasury_closed&&!R(r.boss,t.pc)
if(s(r?.part_of))return!0
for(const t of n)if(R((await a(t))?.part_of,e[aq]))return!0
return!1})(game,t,r)
if(a)Z=a
else if(t&&!s){const e=await O(game,w?.[aS]||{},f[aw]),t=v(e?.[cK]?.[a9](e=>cB!==e[aP])?.[a1]||"")
t&&!G(t)&&(Z=t)}}if(!l&&(H||K&&a[c6]&&!Z&&(!a[aD]||Y))){if(!q)return u("A night at sea without an active voyage offers no update. Play the scene.")
if(H&&!L&&C?.key!==U.key){const e=await Pe(game,q[bJ])
if(e[cl]&&e.now===U.at&&w[aS]["Sailing card"]?.endsWith("|"+e.key))return u("Use the sailing card for today's choice.")}const e=q?.[cp]&&!je(f,w)?ao:aK
return u("Keep the clock still. "+e,e)}if(!l&&B)return u(aH,await Be(game,B)&&aj)
if(!l&&!q&&G(v(a[aD]||f[a1]?.[aO]||f[aX]?.from)))return u("A sea is not a departure port. Run Do First.")
if(!(l||a[aD]||a[c6]||K)){const e="night:"+c(z?.[ad]||z?.slug||f[a1]?.[aO]||"here")[am]()[au](0,90)+"@",t=j&&w?.[cI]?.[cT]?.applied?.[a9](e=>/^night:/[bI](e.note)),n=parseInt(w?.[aS]?.[a7])
if(!t||!t.note[al](e)||!(t.said>y(game)-4)||C?.[c2]>t.said||n>t.said&&n<y(game))return u("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const te=a[aD]&&!Y?S(v(a[aD]),80):null
if(!l&&q&&(q.unverified||!q.port))return u("Verify the ship and departure port first.")
const oe=te||Z||(K?await V(game,f,q):f[a1]&&f[a1][aO]||"this place")
if(!oe)return u("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ce=a[bv]?a[bv][au](0,4):null,de=!l&&!0===a[c6]&&!te,fe=a[bv]&&a[bv][ac]>4?" Only the first 4 reputation entries were written.":""
let ue=a[ah]||b1+oe+c5+y(game),ye=!1
const ke=async()=>{const e=await O(game,w?.[aS]||{},f[aw])
return"active"===e?.[aP]&&e[cK]?.[ac]&&e[cK].every(e=>cB===e[aP])&&u(aH,aj)}
if(de){const e=je(f,w),t=e?u(e.text,e[bS]):await ke()
if(t)return t
ye=await async function(game,e){return await W(game,a7)===e[au](0,160)||(await T(game,a7,e[au](0,160)),!1)}(game,y(game)+"|"+oe)}else if(!l){const n=w?.[aS]||{}
await P(game)
const a=E(oe),r=f[a1]&&f[a1][aO],s=q?.port||!f[a1]&&f[aX]?.from
if(te&&s&&E(s)!==a)return u("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cI]&&w[cI]["Sail plan"],o=!f[aX]&&!K&&r&&E(r)===a
if(f[aX]&&E(f[aX].from)===a&&E(f[aX].to)===a||o||!f[aX]&&(f[aw][aZ](e=>"Sail confirmation"===e[aO])||i&&i.time===f.time&&(i.from===r||E(i.from)===a)))return u("Finish the departure or Set sail choice first.")
const l=await ke()
if(l)return l
const c=n[bW]&&n[bW].departureVisit,p=c&&E(c[a1])===a?c[c2]:null,h=n[aA]||{},m=Object.hasOwn(h,a)?h[a]:null
if(ye=d(m&&(null===p||p<=m[c2])),ye)ue=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[au](-11)
await T(game,aA,e([...n,[a,{key:ue,turn:y(game)}]]))}}const $e=f&&f[aw]||[]
let xe=null
if(ce&&ce[ac]){const e=await ee(game,f)
if(e){const t=await m(game).getMany(ce.map(e=>e[aq])),n=[],a=[]
let r=!1
const s={slug:e[cS],referenceId:e[aa],fileTypeSlug:aq},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ce[ac];o++){const l=t[o],c=ce[o]
if(!l){a[bk](c[aq])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[cc]||[],f={faction:s,stance:c[c3],note:(c.why||"What the crew did on "+oe)[au](0,120),since_turn:y(game),last_shift_turn:y(game)},u=d[a9](e=>i(e[aq]))
u&&u[c3]===f[c3]&&u.note===f.note||await l[aE]({relations:Te(game,d,u,f)}),n[bk](l[an]+bZ+c[c3])}xe=(n[ac]?"Toward "+e[an]+b7+n[bY](bA)+bR:"")+(a[ac]?" Not found as Factions: "+a[bY](bA)+bR:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else xe="No reputation written: Party names no Player faction with a file."}if(l||ye)return{...u(xe||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:ue,reputation:xe}
const Ie=(de?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+oe+bR)+(xe?bZ+xe:"")+fe,Fe=[],Ue=[]
if(!de){const e=$e[a9](e=>"Guests aboard"===e[aO])?.[a0]?.[a9](e=>aU===e[cG]&&"Guests"===e[a_]),t=E(oe),n=X({trackers:$e})[af](e=>e[a0]?.[aZ](e=>"Until"===e[a_]))
for(const a of(e?.[ba]||[])[aC](n)){const e=a?.ref?.[aO]
if(!e)continue
const n=e=>c(a[a0]?.[a9](t=>t[a_]===e)?.text||"")[cO](),r=n("Until"),s=n("Plans")
!r||!t||E(r)!==t||s&&"staying"!==s[am]()||Ue[bk]({name:e,until:r}),Fe[bk]({name:e,why:s||n("Reason")||"Aboard"})}}const Ne=Ue[ac]?bZ+Ue.map(e=>e[aO])[bY](bA)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",Re=q?.[cp]&&await Pe(game,q[bJ])
return{night:!0===de,island:oe,update_key:ue,answer:null,staying:Fe,reached:Ue,leaving:[],asked:null,reputation:xe,...Re?.[cl]&&{sail:Re},tell_them:Ie+Ne+(Re?.[cl]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},async run(e,{game}){if(e[bL])return scripts.sceneBonds({by:bL,request:r(e[bL])})
const t=await async function(game,e,t,n){const a=await n()
if(a[cd]||a.done&&a[ah]||Object[cW](t||0)[aZ](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bR+s,o=game.currentTurn,l=await x(game,!0),c=l[aS]?.["Bare runs"],d=c?.t===o?c.s:{},f=d[e]===i,u=a[bS],p=!u||RegExp("run"+e,"i")[bI](u[aY](/\W/g,"")),h=p?"Nothing more. Write the story.":"Same answer. "+u
if(d[e]===i+"!")throw new Error(h)
return await l[aE]({marks:{...l[aS],"Bare runs":{t:o,s:{...d,[e]:i+(f?"!":"")}}}}),f?{...a,tell_them:h,next_call:p?null:u}:a}(game,"worldUpdate",e,async()=>{const t=await async function(game){const e=await W(game,b9)
if(!e)return""
const t=await p(game),n=t&&t[aR]||{},a=n[bg]||[],r=bX+e.key+ca,s=a[a9](e=>e[al](r))
if(!s)return""
await T(game,b9,null)
const i=s[au](r[ac]),o=t[bN]||{},l=t[ai]||[],c=bX+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[al](bX))}},f=ge(await we(game),t[cQ]),u=o.rung||0,m=f&&f[bQ][u+1],y=t[an],w=t[bi]||1
if(!f||aN!==o[aP]||l[aZ](e=>e&&e[ag]===c))return await t[aE](d),""
let g,k,_=o
if(cD===i){const t=m&&m[5]||0,n=o[b8]||0,a=m&&m[0]===e[aW]?m[1]>w?m[0]+cn+m[1]:m[4]&&!(await be(game,f,w,u))[ab](m[0])?cN+m[0]+db:n<t?"merit "+n+bf+t:"":"the rank changed"
a?(g="Lapsed: "+e[aW],k=y+"'s promotion to "+e[aW]+" lapsed: "+a+". Nothing changed."):(_=_e(f,u+1,n-t),g=cE+_[aW]+": accepted",k=cV+y+" accepts "+_[aW]+bf+f.of+bG)}else ci===i?(g="Declined "+e[aW],k=y+" declined the promotion to "+e[aW]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aW],k=y+" stays out of it this season: no promotion.")
return await t[aE]({...d,service:_,advancement_history:l[aC]([{day:Q(await h(game)),kind:a8,label:S(g,80),transaction_key:c}])}),k}(game),n=await Qe(e,game)
if(n[ah]&&null===n[b2]&&(n[aD]||n[bE])){const e=await h(game),t=e[bx][af](t=>X(e)[aZ](e=>K(e,t))),a=(e[aw][a9](e=>bK===e[aO])?.[a0][a9](e=>aU===e[cG])?.[ba]||[])[af](e=>e.ref?.[aO]&&!t[aZ](t=>K(e,t))),r=a[ac]?await Ae(game):[]
a[ac]&&(n.away=a.map(({ref:{name:e},fields:t})=>({name:e,at:S(c(t?.[a9](e=>b0===e[a_])?.text||""),90),off:r[ab](cC+n[ah]+ca+e)})))}return t?{...n,tell_them:t+(n[aL]?bZ+n[aL]:"")}:n})
if(/^Nothing more/[bI](t[aL]||"")){const e=Ce((await x(game,!1))?.[aS])
!e?.id||e[cJ]||e.chosen||(t[aL]="Write the story up to the fall. The victors decide in the next reply.")}return t},card(e){if(!(e[aD]||e[bE]&&e[ah]))return null
const t=null!==e[b2],n=c7===e[b2]
return a=e[bE]?Oe("After defeat","The world moves on",t?null:bT,n?"Extra":null):Oe(e[br]?ak:e[c6]?"Overnight":"Between islands",e[br]||(e[c6]?"A night on ":"Leaving ")+e[aD],e[br]?"Update the world after the finale?":e[c6]?bT:bH+e[aD]+"?",n?"Extra":null),r=[...Je(e[a8]),...t&&!n?[]:Ve(e.away,t),!t&&Fe("Bounties, factions and rivals move. It takes one turn.",dk,dl),t&&Ne(n?"World update: next turn":e[br]?dr:co),!t&&{type:dm,props:{align:dn},children:[{type:b3,props:{label:e[bE]?"Update the world":bH+e[aD],variant:dp,icon:"compass"},on:{press:{action:c7}}},{type:b3,props:{variant:b4,...e.sail?e.sail[dh]?{label:"Back to the helm",turn:ao}:{label:"Skip and sail on",turn:"Continue"}:{label:e[br]?dr:co}},on:{press:{action:e.sail?"resume":e[br]?"deferSeason":cF}}}]}][af](d),Ue({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aC](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await qe(game,t,cF),{...t,answer:cF,tell_them:t.sail?.[dh]?ao:aK})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[b2])throw new Error(aM)
return await(t[br]?ze:qe)(game,t,c7),{...t,answer:c7,tell_them:t[br]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[ah]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[a8],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[aR]||{},s=r[bg]||[],i=a[ai]||[],o=bX+n.key+ca,l=i[af](e=>e&&aW===e[cG]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[a9](e=>e[al](o)),d=i[a9](e=>e&&e[ag]===bX+n.key)
return c||d?{...t,politics:{...n,choice:c?c[au](o[ac]):{D:ci,S:"out"}[d[a_][0]]||cD}}:(await a[aE]({scene_state:{...r,card_marks:s[aC](o+e)}}),{...t,politics:{...n,choice:e}})}},away:{input:{name:{type:"string"}},async run({name:e},{game,result:t}){const n=await p(game),a=t.away?.[a9](t=>t[aO]===e)
if(null!==t[b2]||!a||!n)throw new Error("This card is answered.")
const r=n[aR]||{},s=cC+t[ah]+ca,i=s+e,o=(r[bg]||[])[af](e=>e!==i&&(!e[al](cC)||e[al](s)))
return await n[aE]({scene_state:{...r,card_marks:a.off?o:o[aC](i)}}),{...t,away:t.away.map(e=>e===a?{...e,off:!a.off}:e)}}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await ze(game,t,cF),{...t,answer:cF,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[b2])throw new Error(aM)
return await qe(game,t,cF),{...t,answer:cF,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

