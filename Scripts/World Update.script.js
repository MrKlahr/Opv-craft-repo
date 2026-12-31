// $craft {"referenceId":"01a1ea62-9af0-70d1-9e08-3aa4265405da","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const aa="$referenceId",ab="includes",ac="length",ad="referenceId",af="filter",ag="transaction_key",ah="update_key",ai="advancement_history",aj="Run World Update with season true.",ak="Season finale",al="startsWith",am="toLowerCase",an="$name",ao="Run Sail with progress true.",ap="specialization",aq="slice",ar="primaryFaction",au="operationAvailability",av="trackers",aw="fileTypeSlug",ax="Sail voyage",ay="Run World Update with update_key ",az="faction",aA="Run Do First.",aB="World departures",aC="island",aD="core_power",aE="concat",aF="technique",aG="ultimate_slot",aH="Use the finale's World Update choice for this departure.",aI="update",aJ="Defeat update",aK="Already answered.",aL="serving",aM="offered",aN="name",aO="status",aP="threat_rank",aQ="scene_state",aR="This world update is already done. Play on.",aS="records",aT="rank",aU="travel",aV="Player faction",aW="some",aX="Finish the approved World Update first.",aY="marks",aZ="label",a$="replace",a_="fields",a0="place",a1="Sea offer",a2="attributes",a3="techniques",a4="find",a5="character",a6="tell_them",a7="World offer",a8="politics",a9="entries",ba="ship-compartment",bb="max_stamina",bc="dead",bd="civilian",bf=" of ",bg="card_marks",bh="string",bi="level",bj="master",bk="push",bl="flatMap",bm="finale:",bn="npc_type",bo="relationships",bp="wu:",bq="resource_beri",br="season",bs="skill",bt="stamina",bu="indexOf",bv="reputation",bw="reduce",bx="people",bz="deserter",bA=", ",bB="vital_status",bC=":yes",bD="noncombatant",bE="defeat",bF="Finale offer",bG=". Tell it in 1 sentence.",bH="Update the world after ",bI="ship",bJ="Split Party",bK="recruit",bL="lastIndexOf",bM="service",bN="No bounty was raised.",bO="rungs",bP=".",bQ="next_call",bR="Update the world now?",bS="test",bT="skills",bU="Run Fight.",bV="Scene cast",bW="pol:",bX=" ",bY="Quest log",bZ="number",b$="Whereabouts & Task",b_="after ",b0="answer",b1="Button",b2="secondary",b3=" to the crew purse",b4="join",b5="defected",b6=": ",b7="merit",b8="Politics",b9="worldUpdate",ca=":",cb="the last island",cc="relations",cd="run_again",cf="upgrade_cost",cg="soldier",ch="defeat:",ci="decline",cj="split",ck="forEach",cl="eligible",cm="revolutionary",cn=" needs level ",co="Not this time",cp="started",cq=" to ",cr="isPlayer",cs="none",ct="normal",cu="maximum_core_power",cv="flunky",cw="summon",cx="max_hp",cy="bounty",cz=" (Day ",cA="Season order",cB="played",cC="off:",cD="accept",cE="Promoted to ",cF="no",cG="kind",cH="dawn island",cI="jobs",cJ="deeds",cK="episodes",cL="Commended: ",cM="Demoted to ",cN="no seat of ",cO="trim",cP="Party",cQ="side",cR=" (",cS="$slug",cT="Recovery",cU="Promoted: ",cV="values",cW=" (rolled ",cX=")",cY="refused",cZ="npc",c$="open",c_="turn",c0="stance",c1="resource_ledger",c2=" at turn ",c3="night",c4="yes",c5="crew",c6="ready",c7=" is now ",c8=" struck ",c9=" is free",da="Faction",db="isSafeInteger",dc="max_health",dd="Monster",df="names",dg="facts",dh="manual",di="hostile",dj="Reserves",dk="#d9c9a3",dl="text-sm",dm="Defeat",dn="Actions",dp="stretch",dq="default",dr="reported",ds="Not now"
const e=Object.fromEntries,t=Object.entries,n=Object.values,a=Object.keys,r=JSON.stringify,s=JSON.parse,i=Math.max,o=Math.min,l=Math.floor,c=String,d=Boolean,f=e=>new Set(e),u=e=>{throw new Error(e)},p=e=>e.playerCharacter(),h=e=>e.currentState.get(),m=e=>e.files(da),y=e=>e.currentTurn,w={"shells town":"shell town","cactus island":"whisky peak",alubarna:"alabasta",rainbase:"alabasta",nanohana:"alabasta",conomi:"arlong",cocoyasi:"arlong","mock town":"jaya","angel island":"skypiea","upper yard":"skypiea","fishman island":"fish-man island","twin capes":"reverse mountain"},g="Character",k=async(game,e,t)=>t[ac]?game.files(e).getMany(t):[],_=e=>null==e?"":bh==typeof e?e:e[ad]||e.slug||"",b=e=>e&&"object"==typeof e&&e.slug||"",v=e=>{const t=String(e||"")[cO](),n=/#[0-9a-f]{6,}$/i[bS](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[bS](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[bS](t)?t[a$](/#[0-9a-f]+$/i,"")[cj]("-")[af](Boolean).map(e=>e[0].toUpperCase()+e[aq](1))[b4](bX):e},S=(e,t)=>{const n=String(e??"")[a$](/\s+/g,bX)[cO]()
return n[ac]>t?n[aq](0,t-1).trimEnd()+"…":n},$="Script Memory",x=async(game,e)=>await game.files($).get($)||(e?await game.files($).create({name:$,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),I=async(game,e,t)=>{const n=await x(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON.stringify(a))},T=(game,e)=>I(game,aY,e),W=(game,e,t)=>async function(game,e,t,n){const a=await x(game,!0),r={...a&&a[aY]||{}}
if(null==n||""===n){if(!(t in r))return
delete r[t]}else r[t]=n
await a[aI]({[e]:r})}(game,aY,e,t),j=e=>aS===e[cG]&&"Vessel"===e[aZ],F=e=>e[av][a4](e=>"On Ship"===e[aN]),D=e=>e?.[a_]?.[a4](j)?.[a9]||[],U=e=>[bI,ba][ab](e[a0]?.file?.[aw]),N=async(game,e)=>{const t=e[a0]?.file
return U(e)?bI===t[aw]?t:(await game.files("Ship Compartment").get(t))?.ship:null},R=(e,t)=>!!e?.[ad]&&e[ad]===(t?.[aa]||t?.[ad])
async function M(game,e,t){const n=e&&e.Season,a=((t||[])[a4](e=>bY===e[aN])||{})[a_]||[],r=n&&n[aN]?n[aN]:String((a[a4](e=>"Current season"===e[aZ])||{}).text||"")[cO]()
return!r||/^not set$/i[bS](r)?null:game.files("Arc").get(r)}let O={}
async function C(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return O=t?JSON.parse(t[1]):{},O}function P(e){const t=v(e),n=(e=>{const t=(e=>String(e??"")[am]().normalize("NFD")[a$](/[\u0300-\u036f'’"]/g,"")[a$](/[^\p{L}\p{M}\p{N}]+/gu,"-")[a$](/^-|-$/g,""))(e)
return O[t]||t})(t),a=bh==typeof n?n[a$](/-/g,bX):t[am]()
return["goa kingdom",cH,"foosha village","grey terminal","mt colubo"][ab](a)?cH:Object.hasOwn(w,a)?w[a]:a}function E(e){const t=e&&e.points||{}
return{attribute:t.attribute||{},skill:t[bs]||{},technique:t[aF]||{},ultimate:t.ultimate||{}}}const A=e=>null==e?null:bh==typeof e?e:e[ad]||e.slug||null,L=(e,t)=>(e?.innate?.[bT]||[])[af](e=>{return a=t,A((n=e)[bs])===A(a[bs])&&(n[ap]||"")===(a[ap]||"")
var n,a})[bw]((e,t)=>e+(t[aT]||1),0),q=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cf]||0):0,B=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1}
function z(e,t){const n=e.ref,a=n?.[ad]||n?.file?.[ad]||n?.file
return a?a===t.file?.[ad]:n?.[aN]?.[am]()===t[aN][am]()}const K=e=>/^(?:east blue|west blue|north blue|south blue|(?:grand line )?(?:paradise|new world))$/i[bS](e)
async function G(game,e,t){if(!t)return null
const n=t.chart,a=e[a0]?.file,r={unverified:!0}
if([bI,ba][ab](a?.[aw])){if(!t[cp]||!t[bI]||!a[ad])return r
const e=bI===a[aw]?a[ad]:(await game.files("Ship Compartment").get(a))?.ship?.referenceId
return!e||t.vesselId&&t.vesselId!==e?r:e===(await game.files("Ship").get(t[bI]))?.$referenceId?t:r}return e[aU]?v(e[aU].from)===t[bI]?t:null:"location"!==a?.[aw]?null:n&&!n.deck&&e[a0][aN]===n[aN]&&n.ref&&n.ref===a[ad]?t:K(e[a0][aN])?r:null}const J=async(game,e,t)=>t?v(t.port)||null:async function(game,e){if(e[aU]&&e[aU].from)return v(e[aU].from)
if(e[a0]&&!U(e))return e[a0][aN]||null
const t=await(async(game,e)=>{const t=await x(game),n=t?.[aY]?.["Lost ships"]||{},a=t?.[cI]?.[ax]?.[bI]||await(async(game,e,t)=>{const n=await N(game,e),a=n&&await game.files("Ship").get(n)
return t?.[a?.[aa]]?"":a?.[an]||""})(game,e,n),r=D(F(e)).map(e=>e.ref?.[ad]?e.ref:e.ref?.[aN])[af](Boolean)
if(a||!r[0])return a
const s=[...new Map((await game.files("Ship").getMany(r)).map(e=>e&&!n[e[aa]]&&[e[aa],e]).filter(Boolean))[cV]()],i=s[1]?s[af](await async function(game,e){const t=e[av][a4](e=>cP===e[aN])?.[a_][a4](e=>aV===e[aZ])?.[a9]?.[0]?.ref,n=await game.playerCharacter(),a=t&&await game.files("Faction").get(t[ad]||t[aN])
return Object.assign(e=>R(e.captain,n)||R(e[az],t?a:n?.[ar]),{r:t,pf:a,pc:n})}(game,e)):s
return 1==i[ac]?i[0][an]:""})(game,e),n=t?await game.files("Ship").get(t):null,a=[...String(n&&n.notes||"").matchAll(/^\[sailed: (.*)\]$/gm)].map(e=>e[1]),r=String(await T(game,"Landfall due")||""),s=r?a[a[ac]-2]:a[a[ac]-1]
if(s)return v(s[aq](s[bL](cq)+4)[cO]())||null
const i=r&&a[a[ac]-1],o=i?i[a$](/^day\s+\d+\s*/i,""):""
return o[ab](cq)&&v(o[aq](0,o[bL](cq))[cO]())||null}(game,e),V=e=>Number[db](e.time?.day)?e.time.day:Number((/\bday\s+(\d+)/i.exec(c(e.time&&(e.time[aZ]||e.time)||""))||[0,0])[1])
function Q(e){const t=[]
for(const n of e[bx]||[])n[cr]&&!t[ab](n[aN])&&t[bk](n[aN])
for(const n of H(e)){const e=n.ref&&n.ref[aN]
e&&!t[ab](e)&&t[bk](e)}return t}const Y=e=>e[av]?.[a4](e=>cP===e[aN]),H=e=>Y(e)?.[a_][bl](e=>aS===e[cG]&&aV!==e[aZ]&&e[a9]||[])||[],X=e=>Y(e)?.[a_][a4](e=>aS===e[cG]&&aV===e[aZ])?.[a9]?.[0]
async function Z(game,e,t){const n=X(e),a=n?.ref,r=a?.[ad]||a?.[aN],s=r&&await m(game).get(r)
if(!s||a[ad]&&a[ad]!==s[aa])return null
if(t&&a[ad]&&a[aN]!==s[an]){const{name:t,...r}=Y(e)
r[a_]=r[a_].map(e=>e[a9]?.[ab](n)?{...e,entries:e[a9].map(e=>e===n?{...e,ref:{...a,name:s[an]}}:e)}:e),await game.currentState.update({trackers:{Party:r}})}return s}function ee(e,t,n){if(!t||t[aa]!==X(n)?.ref?.[ad]||t[aO]&&"active"!==t[aO]||!e[aa]||fe(e)||aL===e[bM]?.[aO]||ve(e,n))return!1
const a=e[aa],r=(t.roster||[])[af](e=>_(e.member)===a),s=e=>!e||["available","deployed"][ab](e)
return(r[ac]>0||_(t.boss)===a)&&s(e[au])&&r.every(e=>s(e[aO]))}async function te(game,e,t,n,a,u){const p="grow:"+c(n)[cO]()[am](),h=e[ai]||[],m=h[a4](e=>e&&e[ag]===p)
if(m)return{skip:e[an]+" already resolved this world update ("+m[aZ]+"). Nothing changed."}
const y=e[bi]||1,w=y<t?await game.roll("1d4",{reason:e[an]+" growth",show:cs}):null,g=w?(1===w.total?0:4===w.total?2:1)+(a?1:0):0,k=o(t,y+g),_={...u||{},advancement_history:[...h,{kind:bi,label:k>y?"Grew between islands: level "+y+" -> "+k:"World update: no growth"+(w?cW+w.total+cX:""),transaction_key:p}]}
if(k>y){const t={$type:a5,name:e[an],level:y,npc_type:e[bn],attributes:e[a2],skills:e[bT],techniques:e[a3],flaws:e.flaws,hp:e.hp,stamina:e[bt],race_mods:e.race_mods,stat_mods:e.stat_mods,flaw_files:e.flaw_files,innate:e.innate},{sheet:n}=function(e,t,n,a){const c=s(r(e)),f="monster"===c.$type
delete c.$type
const u=(e,t)=>{if(!t)return null
const n=e||{}
return n[bh==typeof t?t:t[ad]]||n[bh==typeof t?t:t.slug]||null},p=e=>u(a[bs],e),h=e=>u(a[aF],e),m=c[bi]||1,y=c[bn]||ct,w=i(1,o(30,t)),g=n||y,k={name:c[aN],old_level:m,new_level:w,old_type:y,new_type:g,refused:[]}
c[bi]=w,c[bn]=g
const _=e=>{const t=h(e[aF])
return t?(t.technique_level||0)-(t[aD]||0):null},b=e=>{const t=_(e)
return null==t?null:e[aD]+t},v=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const n of e.skill_grants||[]){const e=p(n[bs])
if(!e)return null
t+=q(e,i(1,n[aT]||1),0)}return t})(e):null
return null==t?null:i(1,Math.ceil(t/2))},S=e=>{const t=h(e[aF])
return d(t)&&(cs===t.core||t.mode&&aF!==t.mode)},$=e=>{const t=h(e[aF])
if(S(e))return e[aD]
const n=v(t)
return null!=n?n:o(23,t&&bZ==typeof t[cu]?t[cu]:23)}
if((()=>{for(const e of c[a3]||[]){const t=v(h(e[aF]))
null!=t&&(e[aD]=t)}})(),f){for(const e of c[a3]||[]){const t=_(e)
if(null==t){k[cY][bk]("no Technique file for a row")
continue}const n=(e[aG]||0)>0?w+3:w,a=o($(e),n-t)
a>e[aD]&&(e[aD]=a)}return{sheet:c,report:k}}const x=25+3*(w-1),I=w+7,T=(c.flaws||[])[bw]((e,t)=>{return e+((e,t,n)=>{const a=e?.innate?.flaws||[],r=[n][aE](e?.flaws||[],a)
return a[aW](e=>((e,t,n)=>A(t.flaw)===A(n.flaw)&&((t[ap]||"")===(n[ap]||"")||!(t[ap]&&n[ap])&&new Set(e[af](e=>A(e.flaw)===A(t.flaw)&&e[ap]).map(e=>e[ap])).size<2))(r,e,n))?0:q(t,Math.max(1,n[aT]||1),0)})(c,(n=t.flaw,u(a.flaw,n)||(c.flaw_files||[])[a4](e=>A(e.flaw)===A(t.flaw))||{}),t)
var n},0),W=c.race_mods||{},j=e=>(W.race?.[e]||0)+(W.subrace?.[e]||0),F=j("skillPointBonus"),D=()=>{return e=w,(bj===(t=g)?25+7*(e-1):[cg,cv,cw][ab](t)?10+3*(e-1):20+6*(e-1))+o(w+7,T)+F
var e,t},U=()=>(c[bT]||[])[bw]((e,t)=>e+q(p(t[bs])||{},t[aT],L(c,t)),0),N=(e,t=c[bT])=>(t||[])[bw]((t,n)=>t+((p(n[bs])||{}).stat_adjustments||[])[af](t=>t.stat===e)[bw]((e,t)=>e+t.initial+i(0,n[aT]-1)*t.per_rank,0),0),R=()=>c[a3]||[],M=["strength","agility","mind","spirit","guts"],O={...c[a2]||{}},C=M[bw]((e,t)=>e+(O[t]||0),0)
if(C>x)k[cY][bk]("attributes over budget ("+C+"/"+x+"): unchanged")
else if(C>0){const e={}
for(const t of M)e[t]=(O[t]||0)/C
for(const t of M)O[t]=i(O[t]||0,o(I,l(e[t]*x)))
let t=x-M[bw]((e,t)=>e+O[t],0)
for(;t>0;){const n=M[af](e=>O[e]<I)
if(!n[ac])break
n.sort((t,n)=>e[n]*x-O[n]-(e[t]*x-O[t])||M[bu](t)-M[bu](n)),O[n[0]]++,t--}c[a2]=O}for(let e=!0;e;){e=!1
const t=(c[bT]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[aT]-e.k[aT]||e.i-t.i)
for(const{k:n}of t){const t=p(n[bs])
t&&!["boost-only","weaken-only"][ab](t.availability)&&(n[aT]+L(c,n)+1>B(t,w)||(t[cf]||0)<=0||D()-U()<t[cf]||(n[aT]++,e=!0))}}const P=()=>((e,t)=>{const n=o(4,e-1),a=i(0,o(5,e-5)),r=i(0,o(5,e-10)),s=i(0,e-15),l=12+4*n+5*a+6*r+7*s
return bj===t?l+2+(e-1):[cg,"swarm",cw][ab](t)?6+2*n+3*a+3*r+4*s:cv===t?3+n+2*i(0,e-5):l})(w,g)+N("technique_points")-R()[bw]((e,t)=>{const n=b(t)
return null==n||S(t)?e:e+(t[aG]>0?i(0,n-(5*t[aG]+3)):n)},0),E=()=>R()[af](e=>!(e[aG]>0||null==b(e)||S(e))),z=(e,t)=>e[aD]+1<=$(e)&&b(e)+1<=t
for(;;){const e=E()[af](e=>b(e)<w&&z(e,w))
if(!e[ac]||P()<1)break
e.sort((e,t)=>b(e)-b(t)||R()[bu](e)-R()[bu](t)),e[0][aD]++}const K=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>b(t.r)-b(e.r)||e.i-t.i)[aq](0,2).map(e=>e.r)
for(let e=!0;e&&P()>=1;){e=!1
for(const t of K)P()>=1&&z(t,w+3)&&(t[aD]++,e=!0)}for(const e of R()[af](e=>e[aG]>0&&null!=b(e)))for(;z(e,w+3)&&!((b(e)+1>5*e[aG]+3?1:0)>P());)e[aD]++
P()<0&&k[cY][bk]("technique points overspent before build-up ("+P()+cX)
for(const e of R()){const t=b(e)
null!=t&&t>w+3&&k[cY][bk]("a Technique at "+t+" is above level + 3")}const G=c.stat_mods||{},J=t=>N(t)-N(t,e[bT]||[]),V=c[a2]||{},Q=cv===g?15:Math.ceil((50+5*V.strength+10*V.guts+10*w+(G[dc]||0)+J(dc))*(bj===g?2:[cg,cw][ab](g)?.5:1))+j("healthBonus"),Y=(8+2*V.spirit+2*V.mind+4*w+(G[bb]||0)+J(bb))*(bj===g?2:1)+j("staminaBonus")
return bZ==typeof e.hp&&(c.hp=Q),bZ==typeof e[bt]&&(c[bt]=Y),k.attributes_left=x-M[bw]((e,t)=>e+((c[a2]||{})[t]||0),0),k.skill_left=D()-U(),k.technique_left=P(),k.ultimate_slots_empty=i(0,o(4,l(w/5))-R()[af](e=>e[aG]>0)[ac]),k[cx]=Q,k[bb]=Y,{sheet:c,report:k}}(s(r(t)),k,e[bn],await async function(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ad]||e[t].slug))[af](d),n=t(e[a3],aF),a=n[ac]?await game.files("Technique").getMany(n):[],r={technique:{},skill:{},flaw:{}}
a[ck]((e,t)=>{e&&(r[aF][n[t]]=e)})
const s=a[bl](e=>e&&"boost"===e.core?t(e.skill_grants,bs):[]),i=[...f(t(e[bT],bs)[aE](s))]
return(i[ac]?await game.files("Valor Skill").getMany(i):[])[ck]((e,t)=>{e&&(r[bs][i[t]]=e)}),r}(game,t))
_[bi]=k
for(const e of[a2,bT,a3])null!=n[e]&&(_[e]=n[e])
e.hp>=e[cx]&&null!=n.hp&&(_.hp=n.hp),e[bt]>=e[bb]&&null!=n[bt]&&(_[bt]=n[bt])}return await e[aI](_),{from:y,to:k,roll:w?w.total:null,over:y+g>t}}const ne="World update",ae=e=>e[af]((t,n)=>t&&e[bu](t)===n),re=e=>c(e)[a$](/\B(?=(\d{3})+$)/g,","),se=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,ie=/\b(marines?|cipher[ -]pol|government|holy land)\b/i,oe=(e,t)=>t?ie[bS](e[an]+bX+(e.keywords||[])[b4](bX))&&!/neo[ -]marine/i[bS](e[an]):(e=>[e[ar],e[az]][aE](e.factionTies||[])[aW](e=>se[bS](e?.slug||(bh==typeof e?e[cj]("#")[0]:""))))(e),le=[[28,600],[25,400],[22,250],[19,150],[16,100],[13,50],[10,30],[7,15],[4,5],[1,1]],ce={"saga-boss":2,legend:2,boss:1,master:1,officer:.5,crew:.5,normal:.5},de=(e,t)=>ce[t?e[bn]:e[aP]]||.2,fe=e=>["marine","cipher-pol"][ab](e[cQ])&&bz!==(e[bM]||{})[aO],ue=(e,t)=>i(1e6*(le[a4](([t])=>(e[bi]||1)>=t)||[0,1])[1]*de(e,t),t?0:e[cy]||0)
async function pe(e,t,n,a=new Map){const r=new Map,s=[]
for(const a of e){const e=[],i=[],o="bounty:"+a.id
for(const[n,s,c,d,f]of a.got){const u=t.get(f||n)||t.get(n)
if(!u||f&&u[aa]!==f||fe(u))continue
const p=r.get(u[aa])||{c:u,to:u[cy]||0,rows:[]},h=p.to
if([...u[ai]||[],...p.rows][aW](e=>e?.[ag]===o))continue
const m=h<=1e3&&u.effective_flaws?.[aW](e=>"taken-for-a-pet"===b(e.flaw)),y=m?[50,100,500][a4](e=>e>h)||1e3:s>h?s:h+l(.1*s)
y<=h&&!m||(p.to=y,p.rows[bk]({day:a.day,kind:cy,label:S("Bounty "+re(y)+" Beri: beating "+c,80),transaction_key:o}),r.set(u[aa],p),d&&i[bk](u[an]+" defeated "+c),e[bk](u[an]+bX+re(y)+" Beri for beating "+c+cR+(y===h?"no higher":h?"raised from "+re(h):"a first bounty")+(m?", taken for a pet)":cX)))}e[ac]&&s[bk]("WANTED: "+e[b4]("; ")+". "+a.why+cz+a.day+")."),i[ac]&&(n.News=[...n.News||[],{t:i[b4](". ")+cz+a.day+cX,i:[a[aC]]}])}for(const{c:e,to:t,rows:n}of r[cV]()){const r=a.get(e[aa])
await e[aI]({...r?.edit,bounty:t,...e.bounty_unknown&&{bounty_unknown:!1},advancement_history:(e[ai]||[])[aE](n)}),a.delete(e[aa])}for(const{c:e,edit:t}of a[cV]())await e[aI](t)
return s}const he=e=>e.map(e=>e[0]+" beating "+e[2])[b4](bA)
async function me(game,e,n,a,r,s,i){const o=r[cJ]
s||(s=o[bx][ac]?(await game.files(g).getMany(o[bx])).filter(d).map(e=>({n:e[an],c:e})):[],i=o[az]&&await m(game).get(o[az]))
const l=o.need.splice(0,20),c=new Map(s.map(e=>[e.n,e.c])),u=l[af](e=>!c.has(e))
u[ac]&&(await game.files(g).getMany(u)).forEach((e,t)=>c.set(u[t],e))
const p=l[af](e=>!c.get(e)),h=await k(game,dd,p)
for(const e of l){const t=!c.get(e),n=c.get(e)||h[p[bu](e)]
n&&o.foes[bk]([e,{n:e,w:ue(n,t),law:oe(n,t),major:n[cy]>0||bj===n[bn]||!t&&de(n)>.2&&c5!==n[aP]}])}if(o.need[ac])return
const y=o.members.splice(0,10),w=new Map,v=new Map,S=f(),$=f(),x=y[af](e=>e!==n[aa]),I=await k(game,g,x)
for(const t of y[ab](n[aa])?[n,...I]:I){if(!t)continue
if(w.set(t[an],t),!y[ab](t[aa])||!ee(t,i,e))continue
_(t[ar])||v.set(t[aa],{c:t,edit:{primaryFaction:{slug:i[cS],referenceId:i[aa],fileTypeSlug:az}}})
const a=/\bpirates$/i[bS](i[an])||/\bpirate crew\b/i[bS](i.description||"")
se[bS](i[cS])||!a&&fe(n)||$.add(t[an]),_(t[ar])&&_(t[ar])!==i[aa]||!a||S.add(t[an])}if(o.fights[ac]){const i=await async function(game,e,n,a,r,s,i,o,l){const{fights:c,records:u}=o,p=new Map(o.foes),h=Q(a),m=f(o.crewIds||[e[aa]])
for(const e of r[cV]())m.add(e[aa])
const y=e=>(e.learned||[])[aE](e.older||[]),w=(e,t)=>new RegExp("^Day "+t+"[,:]")[bS](e),v=f([...m,...n.map(e=>e.c[aa])]),S={character:[],npc:[]},$=e=>{const t=e&&cZ===e[aw]?cZ:a5,n=_(e)
!n||v.has(n)||S[t][ac]>=(cZ===t?4:6)||(v.add(n),S[t][bk](e))}
for(let e=0;e<40;e++)for(const[t,n]of l||[])n[e]&&c[aW](e=>e.key===t+"-close")&&$(n[e])
for(const t of e[bo]||[])t&&!h[ab](t[aN])&&c[aW](e=>y(t)[aW](t=>w(t,e.day)))&&$(t.person)
for(const e of a[bx]||[])!e[cr]&&e.file&&[a5,cZ][ab](e.file[aw])&&!h[ab](e[aN])&&$(e.file)
const x=(await k(game,g,S[a5]))[aE](await k(game,"NPC",S[cZ])),I=n.map(e=>e.c)[aE](x)[af](e=>e&&!m.has(e[aa])&&oe(e)&&bc!==e[bB]),T=e=>!e[aP]||["grunt",bd][ab](e[aP]),W=e=>e.person?.[ad]?m.has(e.person[ad]):h[ab](e[aN]),j=[],F=[]
for(const e of c){const n=t(u[e.key]||{})[af](([e])=>{return r.has(e)&&!fe(r.get(e))&&(i.has(e)||!(!(t=r.get(e))[cQ]&&!t[cy]&&b5!==t[au]&&se[bS](b(t[ar]))))
var t}).map(([e,t])=>{const n=t.map(e=>p.get(e))[af](t=>t&&(bd!==r.get(e)[cQ]||s.has(e)||t.law)).sort((e,t)=>t.w-e.w)[0]
return n&&[e,n.w,n.n,n.major,r.get(e)[aa]]})[af](d)
if(!n[ac])continue
const a=e[df][aW](e=>p.get(e)?.law),o=a?null:I[af](t=>{const n=e[df][ab](t[an])?[]:(t[bo]||[])[af](e=>e&&W(e)),a=t=>w(t,e.day)&&/: saw them fight/[bS](t),r=n[bl](y)[af](a)
return r[ac]&&(!e.ambiguous||t[bo][aW](t=>e[df][ab](t[aN])&&y(t)[aW](e=>a(e)&&r[aW](t=>t[cj](ca)[0]===e[cj](ca)[0]))))&&!n[aW](e=>(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)}).sort((e,t)=>T(e)-T(t))[0],l=o&&T(o)?.5:1,c={id:e.id,day:e.day,got:n.map(([e,t,...n])=>[e,t*l,...n])}
a?j[bk]({...c,why:"The crew fought Marine or Government forces"}):o?j[bk]({...c,why:o[an]+" saw the fight"}):n[aW](e=>e[3])&&F[bk](c)}return{deeds:j,open:F}}(game,n,s,e,w,S,$,o,a.Watched)
if(o.law)for(const e of[cJ,c$])i[e]=i[e].map(e=>({...e,got:e.got[af](e=>e[0]===n[an])}))[af](e=>e.got[ac])
const l=await pe(i[cJ].map(e=>({...e,island:r[aC]})),w,a,v)
r[dg][bk](...l)
for(const e of i[c$]){const t=r[c$][a4](t=>t[0]===e.id)
t?t[2][bk](...e.got):r[c$][bk]([e.id,e.day,e.got,r[aC]])}}else await pe([],w,a,v)
if(!o.members[ac]){for(const[e,t,n]of r[c$])r[dg][bk]("Unreported: "+he(n)+cz+t+'). No Marine or Government saw it: no bounty. Only if the story shows they heard of it, run World Update with reported ["'+e+'"].')
!o.fights[ac]||r[c$][ac]||r[dg][aW](e=>e[al]("WANTED:"))||r[dg][bk](bN),delete r[cJ]}}async function ye(game){const e=await game.files("Lore").get("Script Data - Ranks"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return t?JSON.parse(t[1]):{ladders:[]}}const we=(e,t)=>t&&e.ladders[a4](e=>e[cQ]===t)||null,ge=(e,t,n)=>e[bO][t+1]?"Merit "+(n||0)+bf+(e[bO][t+1][5]||0)+" for "+e[bO][t+1][0]:"The top of the ladder",ke=(e,t,n)=>({rank:e[bO][t][0],rung:t,gives:e[bO][t][3],status:aL,merit:n||0,standing:ge(e,t,n)})
async function _e(game,e,t,n){const a=[]
for(let r=e[bO][ac]-1;r>n;r--){const n=e[bO][r]
!n[4]||n[1]>t||(await game.files("Character").getMany(n[4].map(e=>({slug:e[1],referenceId:e[2],fileTypeSlug:a5})))).some(e=>e&&(bc===e[bB]||[b5,bc,"captured"][ab](e[au])))&&a[bk](n[0])}return a}async function be(game,e){const t=(await x(game,!1)||{})[aY]||{},n=(t.Season||t[ak]||{}).arc,a=t[cA],r=d(n&&a&&a.arc===n&&a.failed)
return void 0===e?r:(n&&e!==r&&await W(game,cA,{arc:n,failed:e}),e)}const ve=(e,t)=>bc===e[bB]||bc===e[au]||e[cx]>0&&e.hp<=-e[cx]||bc===((e,t)=>t[bx][a4](t=>t.file?.[ad]===e[aa]))(e,t)?.out,Se=e=>bZ==typeof e?e:e?.day||Number(/\bday\s+(\d+)/i.exec(e?.[aZ]||e)?.[1])||0,$e=e=>e[cx]>0&&(e.hp<e[cx]||e[bt]<e[bb])
function xe(e,t){if(!(t>0))return[]
for(const n of Object.keys(e))Se(e[n])||(e[n]=t)
return Object.keys(e)[af](n=>Se(e[n])<t).sort((t,n)=>Se(e[t])-Se(e[n]))[aq](0,24)}const Ie=e=>({tell_them:e,next_call:null,run_again:null}),Te=(game,e,t,n)=>t?e.map(e=>e===t?{...n,since_turn:e.since_turn??y(game)}:e):e[aE]([n])
function We(e,t){const n=t?.fight?.now,a=t?.[cI]||{},s=e=>({text:e,next_call:e})
return n?.start||n?.close||n?.next||a["Start a Fight"]||e[av][aW](e=>"Valor combat"===e[aN])?s(bU):n?.on?s("Run Fight with break_off set to why the fight stopped, in one line."):a[cT]?.pending?s("Run Rest and Recover with pause_id: "+r(a[cT].pending[0])+bP):e[av][aW](e=>"Challenge Meter"===e[aN])?{text:"After the Challenge, when safe, run Rest and Recover with pause breather."}:t?.[aY]?.[bV]?.recovery?.hold?{text:"When safe, run Rest and Recover with pause breather."}:null}async function je(game,t,u){const w=await x(game,!0),v={...w[aY]},$=v[ak],I=v[ne],T=/^season:/[bS](t),W=(e,n)=>({update_key:t,tell_them:e,next_call:null,run_again:null,...n}),j=e=>W("The world update is under way"+e+". Tell the player nothing yet.",{run_again:ay+t+bP})
if(I&&I.key===t||T&&$&&$[ah]===t&&$.done)return W(aR,{done:!0})
const F=await h(game),D=await p(game)
if(T&&(!$||$[ah]!==t||!(await Ee(game))[ab](bm+t+bC)))return W("Use the finale's World Update card: the player answers it first.",$?.[ah]===t&&await qe(game,$)?{next_call:aj}:void 0)
const U=(await Ee(game))[a4](e=>e[al](bp+t+ca)),N=Oe(v),R=t[al](ch),O=t[al]("sea:"),C=v[aJ]?.key===t&&v[aJ]
if(!T&&U!==bp+t+bC)return W(U?"The player said no to this World Update. Play on.":O?"Only the player starts this, on the sailing card. Continue the scene.":R?N?.key===t?'Only the player can start this update by pressing "Update the world" on the defeat card. Follow Do First.':"This defeat has no approved update. Follow Do First.":"The player has not accepted this update. Tell them in one line that 'Update the world' on its card starts it. Play on.")
const P=We(F,w)
if(P)return W(P.text,{next_call:P[bQ]||null})
if(O){const e=v[a1]
if(e?.key!==t||I?.[c_]>e[c_]||w[cI]?.[ne]&&w[cI][ne].key!==t)return W("This sailing offer has passed. Follow Do First.")
const n=w[cI]?.[ax]
if(null!=n?.stopped||n?.[dh]?.stop||F[bx][aW](e=>"enemy"===e[cQ]&&!e.out))return W("Finish the encounter first. Follow Do First when safe.")}if(N&&!N[c6])return W("Settle the defeat first. Run Do First.",{next_call:aA})
if(R&&!C&&w[cI]?.[ne]?.key!==t&&(!(N?.[c6]&&null!=N[aM]&&N.key===t&&t===ch+N.id&&Pe(v)[c_]<=N[aM])||I?.[c_]>N[aM]))return W("That defeat is no longer current. Run Do First.",{next_call:aA})
if(v["Other ships"]&&(await scripts.otherShips({calendar:'{"tick":1}'})).advanced)return j("")
const E=V(F),A=Q(F),L=new Map
let q={...v.Wounded},B=(w[cI]||{})[ne]
B=B&&B.key===t?s(r(B)):null
let K=!B,Y=!!B?.[cJ]
if(B)B[cJ]&&(await me(game,F,D,v,B),K=!0)
else{const r=await M(game,T?{Season:$}:v,F[av]),s=O?"sea":R?(C||N)[a0]||"the battlefield":T&&$[aC]||(/^after (.+?)(?: at turn \d+)?$/.exec(t)||[])[1]||await J(game,F,await G(game,F,w[cI]?.[ax]))||cb,o=D&&D[ai]||[],l=I&&I.n<=o[ac]?I.n:0,u=l?0:r&&r.opened_day||0,p=e=>c(e)[am]()[a$](/[^\p{L}\p{M}\p{N}]+/gu,"-"),h=v.Takedowns||{},m=f(),x=new Map,W=[]
o[ck]((e,t)=>{"xp"===e?.[cG]&&/^Defeated /[bS](e[aZ]||"")&&!m.has(e[ag])&&(e[ag]&&m.add(e[ag]),x.set(e.day,(x.get(e.day)||0)+1),t>=l&&(e.day||0)>=u&&W[bk]({h:e,i:t}))})
const j=W[aq](-8).map(({h:e,i:t})=>({id:"f"+t,day:e.day||0,key:e[ag],ambiguous:x.get(e.day)>1,names:ae(e[aZ][aq](9)[cj](bA)[aE](n(h[e[ag]]||{}).flat()))})),U=ae(j[bl](e=>e[df])),P=(r&&r[cK]||[])[af](e=>cB===e[aO]),K=ae(U[aE](P[bl](e=>e.opponents||[]),[r&&r.season_power])),Q=ae(K[aE](P[bl](e=>e.cast||[])))[af](e=>!A[ab](e))[aq](0,10),ee=await k(game,g,Q),te=Q.map((e,t)=>({n:e,c:ee[t],hit:U[ab](e)}))[af](e=>e.c)
for(const e of te)L.set(e.n,e.c)
const ne=[],re=await Z(game,F,!0),ie=[],oe=ae((r&&r.factions||[]).map(_))[af](e=>re&&e!==re[aa])[aq](0,4)
for(const e of await k(game,da,oe)){if(!e)continue
const t=e.roster||[],n=te[af](e=>t[aW](t=>_(t.member)===e.c[aa])),r=n[af](e=>e.hit&&!ie[ab](e.n)).map(e=>e.n)
ie[bk](...r)
const i=r[ac]?null:n[a4](e=>(e.c[bo]||[])[aW](e=>A[aW](t=>p(t)===b(e.person)||t===e[aN])&&(e.trust||0)+(e.affection||0)+(e.obligation||0)>=8)),o=e[cc]||[],l=o[a4](e=>_(e[az])===re[aa]),c=l?l[c0]:"",d=r[ac]?[di,"at_war"][ab](c)?null:di:i&&["","unaware","neutral","wary"][ab](c)?"friendly":null,f=t.map(e=>{const t=n[a4](t=>_(e.member)===t.c[aa])
return t&&bc===t.c[bB]&&bc!==e[aO]?{...e,status:bc}:e}),u=f[aW]((e,n)=>e!==t[n])?{roster:f}:{}
if(d){const t=r[ac]?"the crew beat "+r[b4](bA):i.n+" stands with the crew",n={faction:{slug:re[cS],referenceId:re[aa],fileTypeSlug:az},stance:d,note:S("Day "+E+bA+s+b6+t+bP,120),since_turn:y(game),last_shift_turn:y(game)}
u[cc]=Te(game,o,l,n),u.history=(e.history||[])[aE]([{day:E,kind:"relation",entry:n.note}]),ne[bk](e[an]+c7+d+" toward the crew ("+t+").")}a(u)[ac]&&await e[aI](u)}const le=F[av][a4](e=>bJ===e[aN]),ce=le?.[a_][a4](e=>aS===e[cG])
let de=ce&&ce[a9]||[]
if(ce){const e=H(F),n=F[bx][af](t=>e[aW](e=>z(e,t))),a=(await Ee(game))[af](e=>e[al](cC+t+ca)).map(e=>e[aq](5+t[ac]))
if(de=de[af](e=>!n[aW](t=>z(e,t))&&!a[ab](e.ref?.[aN])),de[ac]!==(ce[a9]||[])[ac]){const{name:e,...t}=le
await game.currentState.update({trackers:{[e]:{...t,fields:le[a_].map(e=>e===ce?{...e,entries:de}:e)}}})}}const fe={},ue=[]
let pe=0
for(const e of de){const t=e.ref?.[aN]
if(!t)continue
const n=c(e[a_]?.[a4](e=>b$===e[aZ])?.text||"")[cO]()[cj](/[,—–·|]|\s+-\s+/)[0][cO](),a=p(n),r=I?.away?.[t],s=r&&r[0]===a?(r[1]||1)+1:1
fe[t]=[a,s],s>=2&&(ue[bk](n||t),s>pe&&(pe=s))}de[ac]&&ne[bk]("Away from the crew: "+de.map(e=>e.ref[aN])[b4](bA)+bP+(ue[ac]?" Still at "+ae(ue)[aq](0,2)[b4]("/")+cR+pe+" updates): move them now (sail, search, job, or trouble)":" Advance where they moved and did (goal, lead, sail, or trouble; no repeating chores)")+": run Challenge Shift with stay [{name, task, at}] for each.")
const he=e=>K[ab](e.n)&&e.n===e.c[an]&&!ve(e.c,F)&&e.c.hp>0&&!e.c[bD]&&!["legend",c5,bd][ab](e.c[aP])&&[ct,bj][ab](e.c[bn]||ct),ye=te[af](he).sort((e,t)=>t.hit-e.hit)[aq](0,5)
if(!v.Wounded){const e=(e,t)=>{const n=e[aQ]?.last_recovery_scene?.[cj]("|")[0],a=n&&w[cI]?.[cT]?.applied?.[a4](e=>e.text===n)
q[e[aa]]=i(t,I?.day||0,V({time:a?.note?.[cj]("@").pop()}))}
for(const{n:t,c:n,hit:a}of te)if(a&&t===n[an]&&!n[bD]&&$e(n)&&!ve(n,F)){const a=j[af](e=>e[df][ab](t)).pop()
a?.day>0&&e(n,a.day)}const t=o[aq](-32).reverse()[a4](e=>"xp"===e[cG]&&"Lessons from defeat"===e[aZ]&&e.day>0)
t&&D&&$e(D)&&!ve(D,F)&&e(D,t.day)}for(const{c:e,hit:t}of ye)t||!$e(e)||e[aa] in q||(q[e[aa]]=E)
if(B={key:t,island:s,n:o[ac],ri:0,facts:ne,open:[],hidden:[],day:E,...a(fe)[ac]&&{away:fe},heal:xe(q,E),rivals:ye.map(e=>[e.n,e.hit?1:0,e.c[aa]])},D){const t=function(t,n,a,r,s,i){const o=se[bS](a?.[cS]),l=a&&a[aa]===X(t)?.ref?.[ad],c=H(t).map(e=>e.ref)[af](d)
if(o&&bz!==n[bM]?.[aO]&&(r=[]),!l&&!r[ac])return
const f=e(r.map(e=>[e.key,s[e.key]||{}]))
return{fights:r,law:o,records:f,members:ae([n[aa],...c.map(e=>e[ad]||e[aN])]),crewIds:ae([n[aa],...c.map(e=>e[ad])]),faction:a?.[aa],foes:[],need:ae(r[bl](e=>e[df])),people:i.map(e=>e.c[aa])}}(F,D,re,j,h,te)
t&&(Y=t.need[ac]>10||t.members[ac]>8,B[cJ]=t,await me(game,F,D,v,B,te,re))}}const ee=o(30,(D&&D[bi]||1)+2),re=D?D[an]+"'s crew":"the crew"
for(;!Y&&B.ri<B.rivals[ac]&&Date.now()-u<1200;){const[e,n,a]=B.rivals[B.ri++],r=L.get(e)||await game.files(g).get(a||e)
if(K=!0,!r||a&&r[aa]!==a||ve(r,F)||r.hp<=0)continue
const s="Day "+E+": beaten by "+re+" at "+B[aC]+". ",i=await te(game,r,ee,t,!1,n?{situation:S(s+c(r.situation||"")[a$](/^Day \d+: beaten by [^.]*\. /,""),600)}:{})
i.to>i.from&&B.hidden[bk](r[an]+" grew to level "+i.to)}if(!K&&B.heal?.[ac]&&E>=B.day){const e=await scripts.otherShips({calendar:r({job:B,ms:1200-Date.now()+u})})
B=e.job,q=e.wounded,K=!0}const ie=B.rivals[ac]-B.ri
ie||K||B.recruited||!n(v[dj]||{})[aW](e=>e.wounded[ac]||e.missing[ac])||(await async function(game,e,t,n){const{rows:a,now:r,done:s}=await scripts.sceneBonds({by:"reserves",request:e}),i={...t[dj]}
for(const{id:e,r:t,hire:s}of a){if(n.lastPost=e,i[e]=t,!s)continue
const a=await m(game).get(t.owner)
if(!a||!Number[db](a[bq])||a[bq]<1e4)continue
const o=[{day:l(r/1440),key:bK,beri:-1e4,entry:("Recruited one replacement at "+s+bP)[aq](0,300)},...a[c1]||[]]
await a[aI]({resource_beri:a[bq]-1e4,resource_ledger:o[aq](0,20)[aE](o[aq](20)[af](e=>e?.key&&!["shop",bK][ab](e.key))[aq](0,40))}),i[e]={...t,ready:t[c6]+1,missing:t.missing[aq](1),hiredAt:r}}t[dj]=i,n.recruited=s}(game,t,v,B),K=!0)
let oe=null
if(!ie&&!K)try{oe=await scripts.nextCanonEvent({...!R&&!O&&{island:B[aC]},world_update_turn:y(game)})}catch(e){if(e&&e.code)throw e
oe={tell_them:c(e&&e.message||e)}}const le=oe?await x(game,!0):w,ce={...le[cI]||{}}
if(!oe)return await le[aI]({marks:{...v,Wounded:q},jobs:{...ce,[ne]:B}}),j(ie?cR+ie+" rivals to go)":"")
delete ce[ne]
const de={...le[aY]||{},[ne]:{key:t,turn:y(game),day:E,n:B.n,open:(I&&I[c$]||[])[aE](B[c$]||[]),...a(B.away||{})[ac]&&{away:B.away}}}
C&&delete de[aJ],T&&(de[ak]={...de[ak],done:!0}),await le[aI]({marks:de,jobs:ce})
const fe=!R&&!T&&ce[ax]?.[cp]&&de["Voyage underway"],ue=ao,pe=oe[bQ]||oe[cd]
return W((e=>e?.[an]?e[an]+" is the player. Omit every **"+e[an]+"** line. Only NPCs may speak. ":"")(D)+"World update "+(O?"at sea":b_+(R?"the defeat":B[aC]))+": done. Tell it in 2 to 5 sentences of plain story, one headline per bounty. "+(B[dg][b4](bX)||"Nothing on record changed how the world sees the crew.")+(B.hidden[ac]?" Hidden from the player, shown only as rumours, posters or sightings: "+B.hidden[b4]("; ")+bP:"")+(oe[a6]?bX+oe[a6]:"")+(T?" End the reply there. Follow Do First next reply. Finish any crossing before opening the next season.":fe?(pe?" Finish the calendar step first.":"")+" Keep the clock still. "+ue:" Finish with one sentence showing where the crew is. End before anyone reacts.")+(B.table?"\nTable talk only. "+B.table:"")+(B.recovered?.[ac]?"\nHidden from the player. Keep out of the story. "+B.recovered[b4]("; ")+bP:""),{done:!0,after:B[aC],facts:B[dg],news:oe.news||[],unreported:(B[c$]||[]).map(e=>({id:e[0],deed:he(e[2]),day:e[1]})),next_call:pe||(fe?ue:null)})}const Fe=(e,t,n)=>({type:"Text",props:{text:e,color:t,className:n}}),De=(e,t)=>({type:"Stack",props:{gap:"sm",...e},children:t||[]}),Ue=(e,t)=>De({gap:cs},[Fe(e,"#fcd34d","font-serif font-bold"),t?Fe(t,dk,dl):null]),Ne=e=>Fe(e,"#9b1c1c","absolute bottom-7 right-4 z-10 -rotate-6 rounded-md border-2 border-current bg-black/20 px-2 py-1 text-lg font-serif font-bold tracking-widest uppercase animate-in zoom-in-150 fade-in duration-300 delay-300 fill-mode-backwards"),Re=(e,t)=>De({direction:"horizontal",gap:"sm",className:"flex-nowrap"},[Fe(e,"#a8956b","w-24 shrink-0 pt-0.5 text-xs uppercase tracking-wide"),Fe(t,"#f1e6cf","flex-1 min-w-0 text-sm")]),Me=(e,t,n,a)=>De({gap:cs,bgImage:"https://media.craftrpgs.com/projects/01a18653-7440-7a14-9343-ee80eb423c31/images/e2998312-593e-4887-8b35-8c14e7ea2493",className:"relative self-center w-72 h-40 shrink-0 px-5 pt-11"},[Fe(e,"#5a3a1a","truncate text-xs tracking-widest uppercase"),Fe(t,"#2b2620","truncate text-xl font-serif font-bold leading-tight"),n?Fe(n,"#3a2414","truncate text-xs italic"):null,a?Ne(a):null]),Oe=e=>!e?.[dm]?.gone&&e?.[dm],Ce=(game,e)=>scripts.sailPlan({by:cl,ship:e,turn:y(game)})
function Pe(e){const[t,a]=c(e[a7]||"")[cj]("|")
return[e[a1]||{turn:0},...n(e[aB]||{}),{turn:Number(t),key:b_+a+c2+t}].sort((e,t)=>t[c_]-e[c_])[0]}const Ee=async game=>(await p(game))?.[aQ]?.[bg]||[]
async function Ae(game,e){const t=e?.[aY]||{},n=t[ne],a=Oe(t),r=await Ee(game)
return[e?.[cI]?.[ne],t[aJ],a&&{key:a.key,turn:a[aM]},t[a1],Pe(t)][a4](e=>e?.key&&e.key!==n?.key&&!(n?.[c_]>e[c_])&&r[ab](bp+e.key+bC))?.key}async function Le(game,e,t){const n=await p(game)
null!==e[b0]&&u(aK),n||u("No player character to keep the answer on.")
const a=n[aQ]||{},r=a[bg]||[],s=await x(game,!1),i=s?.[aY]||{},o=Oe(i)
if(e.sail){r[aW](t=>t[al](bp+e[ah]+ca))&&u(aK)
const t=s?.[cI]?.[ax]?.[bI],n=t&&await Ce(game,t)
e.sail.key===n?.key&&e.sail[dh]===n[dh]||u("This card is out of date. Ask for the sailing card.")}const l=i[aJ]?.key,c=i[a1]
if(l&&r[ab](bp+l+bC)&&u(aX),c&&!e[bE]){const t=i[ne]
t?.key===c.key||t?.[c_]>c[c_]||!r[ab](bp+c.key+bC)||u(aX)
const n=Pe(i);(n[c_]<=c[c_]||n.key!==e[ah])&&u("Use the latest World Update card.")}if(o||e[bE]){const t=o?.key,n=r[a4](e=>e[al](bp+t+ca)),a=i[ne],s=Pe(i);(e[bE]?!t||e[ah]!==t||!o[c6]||null==o[aM]||n||a?.key===t||a?.[c_]>o[aM]||s[c_]>o[aM]:!t||s[c_]<=o[aM]||e[ah]!==s.key||n?.endsWith(bC)&&a?.key!==t)&&u("Use the current unanswered World Update card.")}await n[aI]({scene_state:{...a,card_marks:[...r[af](e=>!e[al](bp)),bp+e[ah]+ca+t]}})}const qe=async(game,e)=>!!e?.[ah]&&null!=e[aM]&&e[aM]!==y(game)&&!e.done&&!(await Ee(game))[aW](t=>t[al](bm+e[ah]+ca))
async function Be(game,e,t){const n=await h(game),a=n[av][a4](e=>bY===e[aN])?.[a_][a4](e=>bF===e[aZ])?.text,r=await p(game)
r&&e[br]&&null===e[b0]&&a&&a===e[ah]||u("Use the current finale's World Update card.")
const s=r[aQ]||{},i=s[bg]||[],o=bm+a+ca
i[aW](e=>e[al](o))&&u("The finale's World Update was already answered."),await r[aI]({scene_state:{...s,card_marks:[...i[af](e=>!e[al](bm)),o+t]}})}const ze={accept:["Accepted","It takes effect at the next world update."],decline:["Declined","The merit is kept; the offer comes back next season."],out:["Staying out of it","No promotion this season."]},Ke=(e,t,n)=>({type:b1,props:{label:e,...n||{variant:b2}},on:{press:{action:a8,params:{choice:t}}}})
function Ge(e){if(!e)return[]
const t=ze[e.choice]
return[Ue("Your season",null),De({gap:"xs"},e[br].map(([e,t])=>Re(e,t))),Ue("Your standing",e[aT]+bf+e.of+". "+e.standing+bP),Ue("Seats above",e.seats[b4](" · ")),t?Ue(t[0]+("out"===e.choice?"":b6+e.offer),t[1]):e.offer?{type:dn,props:{align:dp},children:[Ke("Accept: become "+e.offer,cD,{variant:dq,icon:"star"}),Ke("Decline",ci),Ke("Stay out of it","out")]}:Ue("No promotion this season",e.note)]}const Je=(e,t)=>e?.[ac]?t?e[aW](e=>e.off)?[Ue("Off the Split Party list",e[af](e=>e.off).map(e=>e[aN])[b4](bA))]:[]:[Ue(bJ,null),...e.map(e=>De({gap:"xs"},[Re(e[aN],e.off?"Leaves the list":e.at),{type:b1,props:{label:(e.off?"Keep ":"Remove ")+e[aN],variant:b2},on:{press:{action:"away",params:{name:e[aN]}}}}]))]:[]
async function Ve(a,game){const s=Date.now()
if(a.rival)return async function({rival:e,party_highest_level:t,strong_reason:n,update_key:a},game){const r=await h(game)
c(a||"")[cO]()||(a=await async function(game,e){const t=await J(game,e,await G(game,e,await(game=>I(game,cI,ax))(game)))
return t?b_+t:"world update day "+(V(e)||y(game))}(game,r))
const s=await async function(game,e,t){const n=t?await game.files(e).get(t):null
if(n)return n
const a=e[am]()[a$](/ /g,"-"),r=e=>String(e||"")[am]()[cj](/[^\p{L}\p{M}\p{N}]+/u)[af](e=>e[ac]>2),s=((await game.currentState.get()).people||[])[af](e=>e.file&&e.file[aw]===a).map(e=>e[aN]),i=t?await game.files("NPC").get(t):null,o=i?[]:t?s[af](e=>{const n=r(t),a=r(e),[s,i]=n[ac]<a[ac]?[n,a]:[a,n]
return s[ac]>0&&s.every(e=>i[ab](e))}):s,l=1===o[ac]?o[0]:null
throw new Error("No "+e+" called "+(t||"(none given)")+bP+(i?bX+i[an]+" has an NPC file and no Character sheet: World Update needs a Character sheet. Leave "+i[an]+" out.":l?" Run World Update again with rival: "+l+bP:"")+(!i&&s[ac]>(l?1:0)?" Here with a sheet: "+s[b4](bA)+bP:"")+(i||l?"":" Give rival the exact name of a "+e+" sheet, or leave it out."))}(game,"Character",e)
if((r[bx]||[])[aW](e=>e[cr]&&e[aN]===s[an]))throw new Error(s[an]+" is the player's own character and grows by XP. Pick another rival or none.")
t||(t=await async function(game,e){const t=[],n=[][af](Boolean)
for(const n of e[bx]||[])n[cr]&&!t[ab](n[aN])&&t[bk](n[aN])
const a=(e[av]||[])[a4](e=>cP===e[aN])
for(const e of a&&a[a_]||[])if(aS===e[cG]&&aV!==e[aZ])for(const n of e[a9]||[]){const e=n.ref&&n.ref[aN]
e&&!t[ab](e)&&t[bk](e)}const r=e=>n[a4](t=>[t[an],t[cS]][aW](t=>String(t||"")[am]()===String(e)[am]())),s=t[ac]?null:await game.playerCharacter(),i=t[af](e=>!r(e))[aq](0,8),o=i[ac]?await game.files("Character").getMany(i):[],l=t.map(r)[aE](o,[s])[af](Boolean).map(e=>e[bi]||0)
return Math.max(0,...l)}(game,r)||1)
const i=e=>({rival:s[an],level:c(s[bi]),to_spend:null,update_key:a,tell_them:e,next_call:null,run_again:null})
if(ve(s,r))return i(s[an]+" is dead and does not grow. Pick another rival or none.")
if(s.hp<=0||We(r,await x(game)))return i(s[an]+" cannot grow now. Continue the scene.")
if(s[bD]||["legend",c5,bd][ab](s[aP]))return i(s[an]+" is a "+(s[bD]?"non-combatant":s[aP])+" and does not grow between islands. Pick another rival or none.")
const l=o(30,t+(n?3:2))
if(!(s[ai]||[])[aW](e=>e&&e[ag]==="grow:"+c(a)[cO]()[am]())&&(s[bi]||1)>=l)return i(s[an]+" is level "+s[bi]+", already at or above the cap of "+l+": no growth, no roll.")
const d=await te(game,s,l,a,n)
if(d.skip)return i(d.skip)
const f=d.to>d.from
return{rival:s[an],roll:d.roll,level:d.from+" -> "+d.to+(d.over?" (capped at "+l+cX:""),left_for_later:f?{skill_points:E(s)[bs].remaining,technique_points:E(s)[aF].remaining}:null,update_key:a,tell_them:f?s[an]+" grew from level "+d.from+cq+d.to+cW+d.roll+"). Their points are spent; any left over stay for later.":s[an]+" did not grow this time (rolled "+d.roll+").",next_call:null,run_again:null}}(a,game)
if(a[dr]&&a[dr][ac])return async function(game,e){const t=await x(game,!0),n={...t[aY]},a=n[ne]||{},s=a[c$]||[],i=s[af](t=>e.map(c)[ab](t[0]))
if(!i[ac])return Ie(s[ac]?"No unreported deed has that id. Unreported: "+s.map(e=>e[0]+cR+he(e[2])+", Day "+e[1]+cX)[b4]("; ")+bP:"No unreported deed is on record.")
const o=e=>e[4]||e[0],l=ae(i[bl](e=>e[2].map(o)))[aq](0,12),d=await game.files(g).getMany(l),f=new Map
l[ck]((e,t)=>{d[t]&&f.set(e,d[t])})
const u=await pe(i.map(([e,t,n,a])=>({id:e,day:t,got:n[af](e=>l[ab](o(e))),island:a,why:"The authorities heard of it"})),f,n),p=s.map(e=>i[ab](e)?[e[0],e[1],e[2][af](e=>!l[ab](o(e))),e[3]]:e)[af](e=>e[2][ac])
await t[aI]({marks:{...n,[ne]:{...a,open:p}}})
const h=p[af](t=>e[ab](t[0])).map(e=>e[0])
return{...Ie(u[ac]?u[b4](bX)+" Tell it in 1 to 2 sentences.":bN),...h[ac]&&{run_again:"Run World Update with reported "+r(h)+bP}}}(game,a[dr])
if(c(a.commend||"")[cO]())return async function(game,e){const t=await h(game),n=await p(game),a=n&&n[bM]||{}
if(!n||aL!==a[aO])return Ie("Only a character serving in a rank is commended. Nothing was changed.")
const r=n[ai]||[],s=r.map(e=>e&&e[cG])[bL](aT)+1
if(r[aq](s)[aW](e=>e&&b7===e[cG]))return Ie(n[an]+" was already commended this season. Nothing was changed.")
const i=2*(n[bi]||1),o=(a[b7]||0)+i,l=V(t),c=we(await ye(game),n[cQ])
return await n[aI]({service:c?ke(c,a.rung||0,o):{...a,merit:o},advancement_history:r[aE]([{day:l,kind:b7,label:S(cL+e,80),transaction_key:"commend:"+l+ca+r[ac]}])}),Ie(cL+n[an]+" gains "+i+" merit (now "+o+") toward the next rank. A superior says so in 1 sentence.")}(game,c(a.commend)[cO]())
const l=c(a[ah]||"")[cO]()
if(l&&(/^(defeat|sea):/[bS](l)||!a[bv]?.[ac]))return je(game,l,s)
const f=await h(game),u=(e,t)=>({island:null,answer:null,staying:[],reached:[],leaving:[],asked:null,tell_them:e,next_call:t||null,run_again:null}),w=!l&&await x(game,!1),b=Oe(w?.[aY]),$=!l&&await Ae(game,w),j=n(a).every(e=>null==e)
if(j&&(!b||b[c6])){const e=w?.[aY]?.[ak],t=e?.[ah],n=$||t&&!e.done&&(await Ee(game))[ab](bm+t+bC)&&t
if(n)return je(game,n,s)
if(w?.[aY]?.[ne]?.[c_]===y(game))return u(aR)}if(!l&&(a[bE]||a.defeat_id||b&&(null==b[aM]||b[aM]===y(game))))return async function(game,e,t,{defeat:n,defeat_id:a,victor:r},s){let i=Oe(t?.[aY])
if(!i?.id||(n||a)&&a!==i.id)return s("Use the current defeat. Run Do First.",aA)
if(null!=i[aM])return s("This defeat is settled. Follow Do First.")
if(["Fight return","Fight spot"][aW](e=>y(game)-t[cI]?.[e]?.n<=2))return s(bU,bU)
const o=We(e,t)
if(o)return s(o.text,o[bQ])
let l=""
if(!i[c6]){if(i.chosen&&!n&&(n=i.chosen,a=i.id,r=i.victor),!n)return s("Decide for the winners from motive and opportunity. Run Do First.",aA)
const e=await scripts.restAndRecover({by:bE,defeat:n,defeat_id:a,...r&&{victor:r}})
if(!e[c6]||e.gone)return e
l=e[a6]+bX,i=(t=await x(game,!1))[aY][dm]}const c=await Ae(game,t)
if(c){const e=ay+c+bP
return s(l+e+" When done, run Do First for the defeat card.",e)}const d=ch+i.id
return await W(game,dm,{...i,key:d,offered:y(game)}),{...s(l+"Show the World Update card. Leave the choice to the player."),defeat:i.result,update_key:d}}(game,f,w,a,u)
const U=w?.[aY]?.[a1],R=w?.[aY]?.[ne],O=U&&(await Ee(game))[a4](e=>e[al](bp+U.key+ca))
if($)return{...u("Finish the approved update first.",ay+$+bP),update_key:$}
const A=await G(game,f,w?.[cI]?.[ax])
let L=w?.[aY]?.[ak]
if(a[br]&&!l){let n=""
if(!L?.closed){let e
try{e=await scripts.planSeason({finish:!0})}catch(e){if(e&&e.code)throw e
return u(c(e&&e.message||e))}if(await be(game,a.order_failed),e[cd])return{...u(e[a6]),run_again:e[cd]}
if(n=e[a6]+bX,L=await T(game,ak),!L?.closed)return u(n+"The season is not closed yet.",aj)
const t=await p(game)
if(t&&t[cQ]&&!["pirate",bd][ab](t[cQ]))return{...u(n+"The season is closed."),run_again:aj}}const r=f[av][a4](e=>bY===e[aN])
if(!r)return u("Keep the Quest log open for the finale's choice.")
const{name:s,...o}=r,l=async(e,t,n)=>(await game.currentState.update({trackers:{"Quest log":{...o,fields:[...o[a_][af](e=>bF!==e[aZ]),{kind:"text",label:bF,text:e[ah],hidden:!0}]}}}),{season:e[aN],island:e[aC],update_key:e[ah],answer:null,...n?{rank:n,next_call:"Run Award XP."}:{},...e[a8]?{politics:e[a8]}:{},tell_them:t+"The card asks the player whether to update the world after the finale. Say in one line that "+e[aN]+" is closed and the card is theirs to answer. Add no choices of your own. End the reply there."})
if(null!=L[aM]){if(!await qe(game,L))return u("The finale's World Update choice was already offered.")
const e=L[a8]?.key,t=e&&((await p(game))?.[ai]||[])[aW](t=>t?.[ag]===bW+e)
return await W(game,ak,{...L,offered:y(game)}),{...await l(t?{...L,politics:null}:L,""),tell_them:"The finale's World Update card is shown again under your reply. Tell the reply as usual, then say in one line that the card is theirs to answer."}}const h=await be(game,a.order_failed),w=v(await J(game,f,A)||cb),b="season:"+L.arc
if(L={...L,offered:y(game),island:w,update_key:b},await W(game,ak,L),A?.[cp]&&A.port||f[aU]?.from){await C(game)
const n=P(w),a=await T(game,aB)||{}
n&&n!==P(v(f[aU]?.to||A?.destination))&&await W(game,aB,e([...t(a)[af](([e])=>e!==n)[aq](-11),[n,{key:b,turn:y(game)}]]))}const{line:$,politics:x}=await async function(game,e,t,n,a){const r=await p(game),s=r&&r[bM]||{},o="rank:"+t,l={line:"",politics:null},c=r&&r[ai]||[]
if(!r||!r[cQ]||bz===s[aO]||c[aW](e=>e&&e[ag]===o))return l
const f=await ye(game),u=we(f,r[cQ])
if(!u)return l
const h=c.map(e=>e&&e[cG])[bL](aT)+1,y=await T(game,"Takedowns")||{},w=ae(c[aq](h)[af](e=>e&&"xp"===e[cG]&&/^Defeated /[bS](e[aZ]||""))[bl](e=>(y[e[ag]]||{})[r[an]]||[]))[aq](-8),b=await k(game,g,w),v=w[af]((e,t)=>!b[t])[aq](0,4),$=await k(game,dd,v),x=w.map((e,t)=>b[t]?{n:e,c:b[t]}:$[v[bu](e)]?{n:e,c:$[v[bu](e)],troop:!0}:null)[af](d)
let I=[]
if(cm===r[cQ]&&x[ac]){const e=await m(game).get({slug:u[az][0],referenceId:u[az][1],fileTypeSlug:az})
I=(e&&e.roster||[]).map(e=>_(e.member))}const j=x[af](e=>((e,t,n,a,r)=>cm===e?n?/revolutionar/i[bS](t[an]):r[ab](t[aa])||/^revolutionary-army$/[bS](t[ar]&&t[ar].slug||""):a(t,n))(r[cQ],e.c,e.troop,oe,I)),F=x[af](e=>!j[ab](e)),D=F.sort((e,t)=>ue(t.c,t.troop)-ue(e.c,e.troop))[0],U=aL===s[aO]?s.rung||0:-1,N=V(e),R=r[an],M=r[bi]||1,O=((e,t)=>{const n=e&&e[bM]||{}
return!!t&&aL===n[aO]&&((e[bi]||1)>=10||(t[bO][n.rung||0]||[])[1]>=10)})(r,u),C={},P=F[bw]((e,t)=>e+(t.troop?1:t.c[bi]||1),0)
let E,A,L,q=null,B=null,z=""
if(j[ac]&&c[aW](e=>e&&aT===e[cG]&&/^Demoted/[bS](e[aZ]||"")))E={rank:"",rung:0,gives:"",status:bz},A="Deserter: struck "+j[0].n,L="Deserter: "+R+c8+j[0].n+" and is cast out of "+u.of+". No rank and no pay; they are hunted now. Tell it in 1 sentence.",C[au]=b5
else if(j[ac])E=ke(u,i(0,U-1)),A=cM+E[aT]+": struck "+j[0].n,L=cM+E[aT]+b6+R+c8+j[0].n+". A second strike means desertion.",z="Demoted this season."
else{const e=D?"for taking "+D.n:"",t=()=>{A=cE+E[aT]+(e?b6+e:""),L=cU+R+c7+E[aT]+bf+u.of+(e?cR+e+cX:"")+bP}
if(U<0){const e=function(e,t,n,a){const r=we(e,t),s=a&&a.seats||[]
let i=-1
return r&&r[bO][ck]((e,t)=>{e[1]<=n&&(!e[4]||s[ab](e[0]))&&(i=t)}),i<0?null:ke(r,i)}(f,r[cQ],M,{seats:await _e(game,u,M,U)})
E=e||ke(u,0),t()}else{const a=(s[b7]||0)+P+(n?0:M),r=u[bO][U+1],i=r&&r[5]||0
q=await _e(game,u,M,U)
const o=r&&r[4]&&!q[ab](r[0]),l=r&&(r[1]>M?r[0]+cn+r[1]:o?cN+r[0]+c9:a<i?"merit "+a+bf+i+" for "+r[0]:"")
z=r?l&&l[0].toUpperCase()+l[aq](1)+bP:"The top of the ladder.",z||O?z?(E=ke(u,U,a),A="Kept rank: "+E[aT],L=R+" stays "+E[aT]+bf+u.of+(r?b6+l:"")+bP):(E=ke(u,U,a),B=r[0],A="Offered "+B+(e?b6+e:""),L="Offered: "+R+" may rise to "+B+bf+u.of+(e?cR+e+cX:"")+"; the card holds the choice."):(E=ke(u,U+1,a-i),t())}}const K=aL===E[aO]?u[bO][E.rung][2]:0
let G=!1
if(K){const e={day:N,key:o,beri:K,entry:S(u.payWord+bA+E[aT]+bf+u.of+b6+R,300)},t=(await scripts.shop({resolve_purse:!0})).faction_id,n=t&&await m(game).get(t)
if(G=!(!n||se[bS](n[cS]||"")||f.ladders[aW](e=>e[az][1]===n[aa])),G)await n[aI]({resource_beri:(n[bq]||0)+K,resource_ledger:[e,...n[c1]||[]][aq](0,60)})
else{const t=r.wealth||{amount:0,debt:0,currency:"Beri"}
C.wealth={...t,amount:(t.amount||0)+K,ledger:[e,...t.ledger||[]][aq](0,20)}}L+=bX+u.payWord+bX+re(K)+" Beri"+(G?b3:"")+bG}if(await r[aI]({...C,service:E,advancement_history:c[aE]([{day:N,kind:aT,label:S(A,80),transaction_key:o}])}),O&&await W(game,b8,B?{key:t,rank:B}:null),!O||aL!==E[aO])return{line:L,politics:null}
const J=c[aq](h)[aW](e=>e&&b7===e[cG]),Q=((e,t,n)=>e[bO][aq](t+1)[af](e=>e[4]).map(e=>e[0]+b6+e[4].map(e=>e[0])[b4](bA)+(n[ab](e[0])?" (a seat is open)":"")))(u,E.rung,q||await _e(game,u,M,E.rung))
return{line:L,politics:{key:t,of:u.of,rank:E[aT],standing:E.standing,offer:B,note:z,choice:null,season:[["Season",S((a||"The season")+", closed Day "+N,80)],["Deeds",j[ac]?"Struck "+j[0].n+", one of their own":F[ac]?S(F.map(e=>e.n)[b4](bA),60)+" (merit +"+P+cX:"No foe taken down for the side"],["Order",(n?"Not carried out":"Carried out (merit +"+M+cX)+(J?"; commended":"")],[u.payWord,K?re(K)+" Beri"+(G?b3:""):"None"]],seats:Q[ac]?Q:["None: every rung above is earned with merit."]}}}(game,f,b,h,L[aN])
return $&&(n+=$+bX,await W(game,"Crew ranks",{key:"arc:"+L.arc,failed:h})),x&&await W(game,ak,L={...L,politics:x}),l(L,n,$)}const q=f&&f[a0]&&f[a0].file,B=!!A||!(!q||![bI,ba][ab](q[aw]))||!f[a0]&&!!f[aU],z=!!A&&!!a[aC]&&(K(v(a[aC]))||[A.chart?.[aN],A[bI],!f[aU]&&f[a0]?.[aN]][ab](v(a[aC]))),Q=A?.[cp]&&U?.key==="sea:"+V(f)+ca+A[c_]
let Y=null
if(!l&&!A&&B&&a[c3]&&(!a[aC]||z)){const e=await N(game,f)
let t=null,n=null
try{t=e&&await game.files("Ship").get(e),n=t&&(await t[cc]())?.inside}catch(e){if("LIMIT_EXCEEDED"===e?.code)throw e}const a=!n?.[an]||K(n[an])||["Sea","Battle Map","Ship"][ab](n.type)?null:n[an],r=t&&!!((e,t)=>{const n=D(e)
return n[a4](e=>e.ref?.[ad]===t[aa])||n[a4](e=>!e.ref?.[ad]&&[t[an],t[cS]][aW](t=>String(t)[am]()===String(e.ref?.[aN])[am]()))})(F(f),t)
if(a)Y=a
else if(t&&!r){const e=await M(game,w?.[aY]||{},f[av]),t=v(e?.[cK]?.[a4](e=>cB!==e[aO])?.[a0]||"")
t&&!K(t)&&(Y=t)}}if(!l&&(Q||B&&a[c3]&&!Y&&(!a[aC]||z))){if(!A)return u("A night at sea without an active voyage offers no update. Play the scene.")
if(Q&&!O&&R?.key!==U.key){const e=await Ce(game,A[bI])
if(e[cl]&&e.now===U.at&&w[aY]["Sailing card"]?.endsWith("|"+e.key))return u("Use the sailing card for today's choice.")}const e=A?.[cp]&&!We(f,w)?ao:aA
return u("Keep the clock still. "+e,e)}if(!l&&L)return u(aH,await qe(game,L)&&aj)
if(!l&&!A&&K(v(a[aC]||f[a0]?.[aN]||f[aU]?.from)))return u("A sea is not a departure port. Run Do First.")
if(!(l||a[aC]||a[c3]||B)){const e="night:"+c(q?.[ad]||q?.slug||f[a0]?.[aN]||"here")[am]()[aq](0,90)+"@",t=j&&w?.[cI]?.[cT]?.applied?.[a4](e=>/^night:/[bS](e.note)),n=parseInt(w?.[aY]?.[a7])
if(!t||!t.note[al](e)||!(t.said>y(game)-4)||R?.[c_]>t.said||n>t.said&&n<y(game))return u("Use the island just left for a departure offer, or night true after a rest.")
a={...a,night:!0}}const X=a[aC]&&!z?S(v(a[aC]),80):null
if(!l&&A&&(A.unverified||!A.port))return u("Verify the ship and departure port first.")
const ee=X||Y||(B?await J(game,f,A):f[a0]&&f[a0][aN]||"this place")
if(!ee)return u("The island just left is not on record.","Run World Update with island: <the island just left>.")
const ie=a[bv]?a[bv][aq](0,4):null,le=!l&&!0===a[c3]&&!X,ce=a[bv]&&a[bv][ac]>4?" Only the first 4 reputation entries were written.":""
let de=a[ah]||b_+ee+c2+y(game),fe=!1
const me=async()=>{const e=await M(game,w?.[aY]||{},f[av])
return"active"===e?.[aO]&&e[cK]?.[ac]&&e[cK].every(e=>cB===e[aO])&&u(aH,aj)}
if(le){const e=We(f,w),t=e?u(e.text,e[bQ]):await me()
if(t)return t
fe=await async function(game,e){return await T(game,a7)===e[aq](0,160)||(await W(game,a7,e[aq](0,160)),!1)}(game,y(game)+"|"+ee)}else if(!l){const n=w?.[aY]||{}
await C(game)
const a=P(ee),r=f[a0]&&f[a0][aN],s=A?.port||!f[a0]&&f[aU]?.from
if(X&&s&&P(s)!==a)return u("Use the recorded departure port.","Run World Update with no input.")
const i=w&&w[cI]&&w[cI]["Sail plan"],o=!f[aU]&&!B&&r&&P(r)===a
if(f[aU]&&P(f[aU].from)===a&&P(f[aU].to)===a||o||!f[aU]&&(f[av][aW](e=>"Sail confirmation"===e[aN])||i&&i.time===f.time&&(i.from===r||P(i.from)===a)))return u("Finish the departure or Set sail choice first.")
const l=await me()
if(l)return l
const c=n[bV]&&n[bV].departureVisit,p=c&&P(c[a0])===a?c[c_]:null,h=n[aB]||{},m=Object.hasOwn(h,a)?h[a]:null
if(fe=d(m&&(null===p||p<=m[c_])),fe)de=m.key
else if(a){const n=t(h)[af](([e])=>e!==a)[aq](-11)
await W(game,aB,e([...n,[a,{key:de,turn:y(game)}]]))}}const ge=f&&f[av]||[]
let Se=null
if(ie&&ie[ac]){const e=await Z(game,f)
if(e){const t=await m(game).getMany(ie.map(e=>e[az])),n=[],a=[]
let r=!1
const s={slug:e[cS],referenceId:e[aa],fileTypeSlug:az},i=t=>!!t&&"object"==typeof t&&t[ad]===e[aa]
for(let o=0;o<ie[ac];o++){const l=t[o],c=ie[o]
if(!l){a[bk](c[az])
continue}if(l[aa]===e[aa]){r=!0
continue}const d=l[cc]||[],f={faction:s,stance:c[c0],note:(c.why||"What the crew did on "+ee)[aq](0,120),since_turn:y(game),last_shift_turn:y(game)},u=d[a4](e=>i(e[az]))
u&&u[c0]===f[c0]&&u.note===f.note||await l[aI]({relations:Te(game,d,u,f)}),n[bk](l[an]+bX+c[c0])}Se=(n[ac]?"Toward "+e[an]+b6+n[b4](bA)+bP:"")+(a[ac]?" Not found as Factions: "+a[b4](bA)+bP:"")+(r?" The crew's own Faction takes no stance toward itself.":"")}else Se="No reputation written: Party names no Player faction with a file."}if(l||fe)return{...u(Se||"The world update was already offered for this departure or night. It comes again at the next departure or night."),update_key:de,reputation:Se}
const $e=(le?"The card asks the player whether to spend a turn on the world update.":"The card offers the world update after "+ee+bP)+(Se?bX+Se:"")+ce,xe=[],Fe=[]
if(!le){const e=ge[a4](e=>"Guests aboard"===e[aN])?.[a_]?.[a4](e=>aS===e[cG]&&"Guests"===e[aZ]),t=P(ee),n=H({trackers:ge})[af](e=>e[a_]?.[aW](e=>"Until"===e[aZ]))
for(const a of(e?.[a9]||[])[aE](n)){const e=a?.ref?.[aN]
if(!e)continue
const n=e=>c(a[a_]?.[a4](t=>t[aZ]===e)?.text||"")[cO](),r=n("Until"),s=n("Plans")
!r||!t||P(r)!==t||s&&"staying"!==s[am]()||Fe[bk]({name:e,until:r}),xe[bk]({name:e,why:s||n("Reason")||"Aboard"})}}const De=Fe[ac]?bX+Fe.map(e=>e[aN])[b4](bA)+" reached their agreed destination. Keep them aboard unless they part ways in the story. Honor any agreement to stay.":"",Ue=A?.[cp]&&await Ce(game,A[bI])
return{night:!0===le,island:ee,update_key:de,answer:null,staying:xe,reached:Fe,leaving:[],asked:null,reputation:Se,...Ue?.[cl]&&{sail:Ue},tell_them:$e+De+(Ue?.[cl]?" End on this card.":""),next_call:null,run_again:null}}export default defineScript({description:"Resolve a loss with defeat and defeat_id. Offer World Update after defeat, departure, a night ashore or the finale (season true closes it). Sail offers it on a new day at sea. After Yes, use update_key to settle factions, known deeds, bounties, rivals and the canon clock.",beforeNarrationTrigger:"Every episode of the season is played, or Fight asks for a decision after defeat.",afterNarrationTrigger:"The crew has actually left an island this reply (pass the island), or finished a night's rest ashore (night true).",visibility:"player",input:{defeat_id:{type:"string",optional:true,description:"Defeat ID from Do First."},defeat:{type:"string",optional:true,enum:["capture","leave","kill"],description:"Victors' choice; pass defeat_id."},victor:{type:"string",optional:true,description:"Exact name of standing victor."},recruit:{type:"object",optional:true,description:"Exact recruitment event to check live facts.",properties:{event:{type:"string"},reviewed:{type:"string",optional:true},met:{type:"boolean",optional:true},accepted:{type:"boolean",optional:true},permanent:{type:"boolean",optional:true},outcome:{type:"string",optional:true},instead:{type:"string",optional:true}}},island:{type:"string",optional:true,description:"Island left (omit for night true)."},rival:{type:"string",optional:true,description:"One rival Character name to grow outside an update."},strong_reason:{type:"boolean",optional:true,description:"With rival: true for a strong story reason."},update_key:{type:"string",optional:true,description:"Key from approved card to run the update."},party_highest_level:{type:"integer",minimum:1,maximum:30,optional:true,description:"Optional; read from Party."},night:{type:"boolean",optional:true,description:"true after a night's rest ashore."},season:{type:"boolean",optional:true,description:"true after finale to close season and offer card."},commend:{type:"string",optional:true,description:"One great deed for own side, once per season."},order_failed:{type:"boolean",optional:true,description:"With season true: true if the order failed."},reported:{type:"array",optional:true,items:{type:"string"},description:"Unreported deed IDs now known to Marines/Government."},reputation:{type:"array",optional:true,description:"Up to 4 local Faction stance changes by exact Faction name.",items:{type:"object",properties:{faction:{type:"string",description:"Exact Faction name."},stance:{type:"string",enum:["allied","friendly","neutral","wary","hostile"]},why:{type:"string",optional:true,description:"One-line reason."}}}}},run:async(e,{game})=>e[bK]?scripts.sceneBonds({by:bK,request:r(e[bK])}):async function(game,e,t,n){const a=await n()
if(a[cd]||a.done&&a[ah]||Object[cV](t||{})[aW](e=>null!=e))return a
const r=JSON.stringify(a)
let s=0
for(let e=0;e<r[ac];e++)s=31*s+r.charCodeAt(e)|0
const i=r[ac]+bP+s,o=game.currentTurn,l=await x(game,!0),c=l[aY]?.["Bare runs"],d=c?.t===o?c.s:{},f=d[b9]===i,u="Same answer as before. "+(a[bQ]||"Play the scene.")
if(d[b9]===i+"!")throw new Error(u)
return await l[aI]({marks:{...l[aY],"Bare runs":{t:o,s:{...d,[e]:i+(f?"!":"")}}}}),f?{...a,tell_them:u}:a}(game,b9,e,async()=>{const t=await async function(game){const e=await T(game,b8)
if(!e)return""
const t=await p(game),n=t&&t[aQ]||{},a=n[bg]||[],r=bW+e.key+ca,s=a[a4](e=>e[al](r))
if(!s)return""
await W(game,b8,null)
const i=s[aq](r[ac]),o=t[bM]||{},l=t[ai]||[],c=bW+e.key,d={scene_state:{...n,card_marks:a[af](e=>!e[al](bW))}},f=we(await ye(game),t[cQ]),u=o.rung||0,m=f&&f[bO][u+1],y=t[an],w=t[bi]||1
if(!f||aL!==o[aO]||l[aW](e=>e&&e[ag]===c))return await t[aI](d),""
let g,k,_=o
if(cD===i){const t=m&&m[5]||0,n=o[b7]||0,a=m&&m[0]===e[aT]?m[1]>w?m[0]+cn+m[1]:m[4]&&!(await _e(game,f,w,u))[ab](m[0])?cN+m[0]+c9:n<t?"merit "+n+bf+t:"":"the rank changed"
a?(g="Lapsed: "+e[aT],k=y+"'s promotion to "+e[aT]+" lapsed: "+a+". Nothing changed."):(_=ke(f,u+1,n-t),g=cE+_[aT]+": accepted",k=cU+y+" accepts "+_[aT]+bf+f.of+bG)}else ci===i?(g="Declined "+e[aT],k=y+" declined the promotion to "+e[aT]+"; the merit is kept. Tell it in 1 sentence."):(g="Stayed out: "+e[aT],k=y+" stays out of it this season: no promotion.")
return await t[aI]({...d,service:_,advancement_history:l[aE]([{day:V(await h(game)),kind:a8,label:S(g,80),transaction_key:c}])}),k}(game),n=await Ve(e,game)
if(n[ah]&&null===n[b0]&&(n[aC]||n[bE])){const e=await h(game),t=e[bx][af](t=>H(e)[aW](e=>z(e,t))),a=(e[av][a4](e=>bJ===e[aN])?.[a_][a4](e=>aS===e[cG])?.[a9]||[])[af](e=>e.ref?.[aN]&&!t[aW](t=>z(e,t))),r=a[ac]?await Ee(game):[]
a[ac]&&(n.away=a.map(({ref:{name:e},fields:t})=>({name:e,at:S(c(t?.[a4](e=>b$===e[aZ])?.text||""),90),off:r[ab](cC+n[ah]+ca+e)})))}return t?{...n,tell_them:t+(n[a6]?bX+n[a6]:"")}:n}),card(e){if(!(e[aC]||e[bE]&&e[ah]))return null
const t=null!==e[b0],n=c4===e[b0]
return a=e[bE]?Me("After defeat","The world moves on",t?null:bR,n?"Extra":null):Me(e[br]?ak:e[c3]?"Overnight":"Between islands",e[br]||(e[c3]?"A night on ":"Leaving ")+e[aC],e[br]?"Update the world after the finale?":e[c3]?bR:bH+e[aC]+"?",n?"Extra":null),r=[...Ge(e[a8]),...t&&!n?[]:Je(e.away,t),!t&&Fe("Bounties, factions and rivals move. It takes one turn.",dk,dl),t&&Ue(n?"World update: next turn":e[br]?ds:co),!t&&{type:dn,props:{align:dp},children:[{type:b1,props:{label:e[bE]?"Update the world":bH+e[aC],variant:dq,icon:"compass"},on:{press:{action:c4}}},{type:b1,props:{variant:b2,...e.sail?e.sail[dh]?{label:"Back to the helm",turn:ao}:{label:"Skip and sail on",turn:"Continue"}:{label:e[br]?ds:co}},on:{press:{action:e.sail?"resume":e[br]?"deferSeason":cF}}}]}][af](d),De({bgColor:"rgba(31,21,13,0.92)",className:"rounded-2xl border border-amber-400/50 p-3"},[a][aE](r))
var a,r},actions:{resume:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Le(game,t,cF),{...t,answer:cF,tell_them:t.sail?.[dh]?ao:aA})},yes:{input:{},startsTurn:true,async run(e,{game,result:t}){if(null!==t[b0])throw new Error(aK)
return await(t[br]?Be:Le)(game,t,c4),{...t,answer:c4,tell_them:t[br]?"The player pressed Yes on the finale's world update. Run Do First.":"The player pressed Yes on this world update. Run World Update with update_key "+t[ah]+". Follow its run_again until its result says done."}}},politics:{input:{choice:{type:"string",enum:["accept","decline","out"]}},async run({choice:e},{game,result:t}){const n=t[a8],a=await p(game)
if(!n||!n.offer||n.choice||!a)throw new Error("This season's choice is made.")
const r=a[aQ]||{},s=r[bg]||[],i=a[ai]||[],o=bW+n.key+ca,l=i[af](e=>e&&aT===e[cG]).pop()
if(!l||l[ag]!=="rank:"+n.key)throw new Error("This season's choice has passed.")
const c=s[a4](e=>e[al](o)),d=i[a4](e=>e&&e[ag]===bW+n.key)
return c||d?{...t,politics:{...n,choice:c?c[aq](o[ac]):{D:ci,S:"out"}[d[aZ][0]]||cD}}:(await a[aI]({scene_state:{...r,card_marks:s[aE](o+e)}}),{...t,politics:{...n,choice:e}})}},away:{input:{name:{type:"string"}},async run({name:e},{game,result:t}){const n=await p(game),a=t.away?.[a4](t=>t[aN]===e)
if(null!==t[b0]||!a||!n)throw new Error("This card is answered.")
const r=n[aQ]||{},s=cC+t[ah]+ca,i=s+e,o=(r[bg]||[])[af](e=>e!==i&&(!e[al](cC)||e[al](s)))
return await n[aI]({scene_state:{...r,card_marks:a.off?o:o[aE](i)}}),{...t,away:t.away.map(e=>e===a?{...e,off:!a.off}:e)}}},deferSeason:{input:{},startsTurn:true,run:async(e,{game,result:t})=>(await Be(game,t,cF),{...t,answer:cF,tell_them:"The player deferred this World Update. Follow Do First. Finish any crossing before opening the next season."})},no:{input:{},async run(e,{game,result:t}){if(null!==t[b0])throw new Error(aK)
return await Le(game,t,cF),{...t,answer:cF,tell_them:"The player declined. Continue the scene."}}},stay:{input:{},run:(e,{result:t})=>({...t,asked:!0,tell_them:"Discuss guest plans in the scene. The World Update choice is still open."})}}})

