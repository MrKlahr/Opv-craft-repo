// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="$name",ah="resolved",aj="character",ak="referenceId",al="primaryFaction",am="technique",ao="change",ap="push",aq="diverged",ar="faction",au="slice",av="stringify",aw="specialization",ax="status",ay="location",az="$referenceId",aA="core_power",aB="ultimate_slot",aC="joins_faction",aD="techniques",aE="some",aF="replace",aG="update",aH="start_day",aI="people",aJ="goes_to",aK="accessories",aL="toLowerCase",aM="startsWith",aN="concat",aO="entries",aP="number",aQ="indexOf",aR="available",aS="threat_rank",aT="cannot_be_there",aU="flatMap",aV="last_fired_day",aW="test",aX="name",aY="result",aZ=". Run Do First for the exact update().",a$="attributes",a_="text",a0="scheduled",a1="active",a2="delete",a3="inventory",a4="values",a5="next_occurrence",a6="list",a7="Calendar",a8="captured",a9="equipped",bb="max_stamina",bc="stamina",bd="reduce",bf="string",bg="factionTies",bh="fileTypeSlug",bi="advancement_history",bj="level",bk="spend: ",bl="trackers",bm="findIndex",bo="find",bp="join",bq="chg: ",br="npc_type",bu="paradise",bv="sources",bw="master",bx="skills",by=": ",bz="headline",bA="quantity",bB="Story moves",bC="Last world update turn",bD="dead",bE="forEach",bF="uncertain",bG="Dangers",bH="soldier",bI="skill",bJ=", ",bK="Canon day ",bL="place",bM=".",bN="item",bO="slug",bP="remembered",bQ="fields",bR="rank",bS="source",bT="disbanded",bU="split",bV="isArray",bW="items",bX="event",bY="relationships",bZ="size",b$="Next canon event",b_=" ",b0="Not established",b1="world_changes_applied",b2="moves",b3="resource_devil_fruits",b4="label",b5="records",b6="Player faction",b7="keys",b8="upgrade_cost",b9="toUpperCase",cb="open",cc="faction_falls",cd="cactus-island",cf="marks",cg="$slug",ch="isPlayer",cj=" at ",ck="Day ",cl=" (",cm="wait: ",co="maximum_core_power",cp="flunky",cq="summon",cr="causes",cu="Sail voyage",cv="situation",cw="Items moved",cx="|",cy="remembered_older",cz="file",cA="Event",cB=")",cC="grand line",cD="grows",cE=" → ",cF="not_formed",cG="obligation",cH="gains_item",cI="off: ",cJ="mem: ",cK="currentState",cL="travel",cM="Quest log",cN="island",cO="new world",cP="east-blue",cQ="Where now",cR="played",cS="conflicts",cT="person",cU="Character",cV="current",cW="history",cX="alternate",cY="scale",cZ="due",c$="until",c_="threat_level",c0="rank_held",c1="edition",c2="Canon day",c3="GM only. ",c4="refused",c5="-",c6="content",c7="start",c8="Location",c9="Deckhand",db="game",dc="updates",dd="instead",df="defeated",dg="threatLevel",dh="faction_status",dj="changed",dk=" is now ",dl="civilian",dm="go: ",dp="days_remaining",dq="parse",dr="is dead",du="Dormant",dv="ended_by",dw="source_mastery",dx="offhand",dy="other_faction",dz="replaces",dA="flaw_files",dB="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b_).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON[dq](JSON[av](a))},f=(game,e)=>u(game,cf,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[cf]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,cf,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aU](e=>String(e)[bU](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aW](e),weight:t[bd]((e,t)=>e+Math.abs(t[2]),p[aW](e)&&!/^Day \d+: fought /[aW](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a_])[bp]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aQ](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cx+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cx+s:s
return a&&n[ap](e+a),n},y=/^(chg|spend|mem|go|off): /,v=(t,n)=>JSON[dq](new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),_="Next canon event",b="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S={Igaram:"Mr. 8"},j=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=e=>e&&(e[ak]||e[az]),q=e=>e&&(e[bO]||e[cg])||"",C=t=>e(t||"")[bU](c5).map(e=>e[au](0,1)[b9]()+e[au](1))[bp](b_),N=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[aW](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aW](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aW](t)?t[aF](/#[0-9a-f]+$/i,"")[bU](c5)[ac](Boolean).map(e=>e[0][b9]()+e[au](1))[bp](b_):e},M=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b_).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},I=M,T=["place","island","sea","world"]
function D(e,t,n){const a="["+(T[ad](n)?n:bL)+"] "+String(t??"")[aF](/\s+/g,b_).trim()[au](0,180),s=(e[bP]||[])[au](),i=(e[cy]||[])[au]()
if(s[aN](i)[aE](e=>String(e)[aL]()===a[aL]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function A(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[c6]||""))
return E=t?JSON[dq](t[1]):{},E}const F=e=>String(e??"")[aL]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c5)[aF](/^-|-$/g,""),z=e=>{const t=F(e)
return E[t]||t},W=F,R=e=>e&&Array[bV](e[cr])&&e[cr][ab]?e[cr].map(e=>({condition:e.condition||"",status:e[ax]||"intact",evidence:e.evidence||""})):void 0
function L(e,t,n){const a=z(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aM](n+c5)||a[ad](c5+n)||n[aM](a+c5))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[bo](t=>e[au](t[c7],t.last+1)[aE](e=>/arriv/i[aW](e[0])))||r[0]||i[i[ab]-1]}const B=async(game,e,t)=>{const n=await game.files("Lore").get("Script Data - Ranks"),a=/```json\s*([\s\S]*?)```/.exec(n?.[c6]||"")
return a&&JSON[dq](a[1]).ladders[aE](n=>{const a=n.rungs.map(e=>e[0]),s=a[aQ](t)
return s>=0&&a[aQ](e)>=s})},J=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,P=e=>[e[al],e[ar]][aN](e[bg]||[])[aE](e=>J[aW](e?.[bO]||(bf==typeof e?e[bU]("#")[0]:""))),U=e=>e&&e[cg]&&e[az]?e[cg]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bp](""))[bp]("")}(e[az])[au](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[a4](t||0)[aE](e=>null!=e))return a
const s=JSON[av](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bM+i,o=game.currentTurn,l=await d(game,!0),c=l[cf]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h=a.next_call,p=!h||RegExp("run"+e,"i")[aW](h[aF](/\W/g,"")),m=p?"Nothing more. Write the story.":"Same answer. "+h
if(u[e]===r+"!")throw new Error(m)
return await l[aG]({marks:{...l[cf],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:m,next_call:p?null:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:T,island:F,leaving:J,left:H,happened:V,diverged:Z,reviewed:K,instead:Q,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:p??m,island:F,saga:T,leaving:J,left:H,world_update_turn:te},re=[...Object[a4]({...ie,today:p}),m,V,Z,Q,K].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[az]||e[ak]
if(s)a.add(s)
else for(const s of Array[bV](e)?e:Object[a4](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bV](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[bZ]}
game={currentState:e[cK],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bL]?.[cz]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=v(e[c6],"json"),i=v(e[c6],"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bW][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[bZ]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bf==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=Object[a4](r).flat().map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aI][bo](e=>e[ch]),n=G[t?.[cz]?.[ak]]
if(!n||e[cL]||e[bl][aE](e=>"Valor combat"===e[aX]))return null
const[a,s,i,r=c8]=n,o=(t,n)=>e[bl][bo](e=>e[aX]===t)?.[bQ][bo](e=>e[b4]===n),l="Set the opening in "+a+cj+s+" with "+i+aZ,c=o("Do first","Now")?.[a_],d="Place "+t[aX]+cj+s+" in "+a+aZ,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bL]?.[cz]?.[ak]
if(!u&&(game.currentTurn>1||!o(cM,"Main quest")?.[bW]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a_]&&(!e.state||cb===e.state))))return null
if("Not set"!==o(cM,"Current season")?.[a_]||"No season planned."!==o("Episode","Question")?.[a_]||b0!==o(b$,cA)?.[a_])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bL]?.[cz]?.[ak]!==h[az]
if(p&&!f)return null
const m=e[aI][bo](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cz]?.[ak]),g=c9===i?null:await game.files("Character").get(i)
if(!g&&c9!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bM}
const w=e[aI][aE](e=>g?e[cz]?.[ak]===g[az]:e[aX]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],_=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&_("remove",aI,m[aX]),p&&_("set",bL,U(h)),!p&&w||_("add",aI,{...g?{id:U(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&_("set","people["+t[aX]+"].position",s)
const b=y?d:l
return c!==b&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:db,fields:[{kind:a_,label:"Now",text:b}]}}}),{tell_them:"Open in "+a+cj+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[av]({edits:v})+cB}}(game,fe)
if(he)return he
const pe=!fe[cL]&&fe[bl][bo](e=>"Sail confirmation"===e[aX]),me=pe?.[bQ]?.[0]?.[a_],ge=/^Starting /[aW](me)
if(pe&&!ge&&(J||H||(V||[])[aE](e=>/departure from/i[aW](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(J||V||Z||Q||K)&&await(game=>u(game,"jobs",cu))(game),ye=we?.departure&&!we.started
ye&&(ie[cN]=F=we.port||F,ie.leaving=J=!0),J&&(ee=null)
const ve=fe[bL]?.[aX]||"",_e=fe[cL]?.from
F=N(F),o[aE](e=>e[2]&&e[2]===z(F||ve||_e))||await A(game)
const be=fe[bl],ke=/\d+/.exec(p??m??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b4]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=p=t(ke[0]),ee&&(ee=M(ee,150))
const $e=e=>z(N(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aM](t+c5)||t[aM](e+c5)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aM](t[2]+c5))
F||=[J&&_e,ve,!ve&&_e][bo](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=be[bo](e=>"On Ship"===e[aX]),Oe=je?.[bQ][bo](e=>b5===e.kind&&"Current Sea"===e[b4]),qe=e(Oe?.[aO]?.[0]?.ref?.[aX]||""),Ce=qe[aL]()
if(!H&&T){const e=Ce[ad](cO),t=e||Ce[ad](cC)||Ce[ad](bu),n=(e,t,n)=>new Error("The crew is in "+qe+by+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cP===T&&t)throw n("the East Blue saga",bu,cP)
if(/^(paradise|water-7|thriller-bark|summit-war)$/[aW](T)&&e)throw n(T,"fish-man-island",T)}if(!T&&F){let e=1e9
for(const t in r)for(const n of r[t])Se($e(F),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),T=t)}const Ne=be[bo](e=>b$===e[aX]),Me=(e,t=a6)=>Ne?.[bQ][bo](n=>n.kind===t&&n[b4]===e),Ie=t=>(t?.[bW]||[]).map(t=>e(t[a_]||"")),Te=Ie(Me(a7)),De=e=>Te[ac](t=>t[aM](e))[aU](t=>t[au](e[ab])[bU](cx))[ac](Boolean),Ee=s(De(bq)),Ae=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(cc===t[ao]&&i===a+"-pirates"&&t[ar]?.[bO]===i&&e[aH]===n||t[aj]?.[bO]===a&&(aC===t[ao]&&t[ar]?.[bO]===s||aJ===t[ao]&&"crew"===t.to)))),Fe=e=>Ae(e)[ac](t=>aq===dt(e)?Lt[e[ag]]&&cD===t[ao]&&!x[aW](t[aj]?.[bO]):aJ!==t[ao]),ze=[],We=t=>![b,""][ad](e(t.outcome||"")[aL]()[aF](/^\s+|[\s.!?]+$/g,"")),Re=s((Q||[])[ac](e=>e[bX]&&!We(e)).map(e=>e[bX])),Le=[...(Q||[])[ac](e=>e[bX]&&We(e)).map(e=>({name:e[bX],to:aq,result:I(e.outcome,400),updates:e[dc]||[]})),...(V||[]).map(e=>({name:e,to:ah})),...(Z||[]).map(e=>({name:e,to:aq}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[av]({stay:{island:F,leaving:!(!J&&!H)}})})
se-=e.looks,ae-=e.saves}const Be=await f(game,cQ)||{},Je=Be[bD]||{},Pe=e=>o[bm](t=>t[0]===e),Ue=[],Ge=[],He=[],Ve=s(),Ze=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=s(),nt=[],at=async e=>{const t=[...s(e[ac](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bE]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)},st=e=>e?.[cr]?.[aE](e=>e[ax]&&"intact"!==e[ax]),it=[],rt=[]
let ot=0
const lt=e=>game.files("Character").get(e),ct=e=>game.files("Faction").get(e),dt=e=>Ze.get(e[ag])||e[ax],ut=async(e,t)=>{await e[aG]({status:ah,last_fired_day:t}),ot++,Ze.set(e[ag],ah),Qe.set(e[ag],t),Xe.add(e[ag])},ft=async(e,t)=>Xe[bZ]>=16||ot>=(Yn?14:21)?(Qn[ap](e[ag]),!1):await bn(e,t,!1,Yn?37:25)&&!await ut(e,t),ht=(e=>e[aI][ac](e=>e[ch]).map(e=>({name:e[aX],referenceId:O(e[cz]),player:1}))[aN](e[bl][ac](e=>"Party"===e[aX])[aU](e=>e[bQ]||[])[ac](e=>b5===e.kind&&b6!==e[b4])[aU](e=>(e[aO]||[]).map(e=>e.ref)[ac](Boolean))))(fe),pt=ht.map(e=>e[aX])[ac](Boolean),mt=pt[aE](e=>x[aW](e)),gt=(e,t)=>{const n=O(e)||O(e?.[cz])
return n?n===O(t):W(e?.[aX])===t[bO]},wt=fe[bl][aU](e=>/^(Split Party|Guests aboard)$/[aW](e[aX])&&e[bQ]||[])[aU](e=>e[aO]||[]).map(e=>e.ref)[ac](Boolean),yt=e=>[...ht,...wt][aE](t=>gt(t,e)),vt=fe[bl][bo](e=>"Party"===e[aX])?.[bQ]?.[bo](e=>b6===e[b4])?.[aO]?.[0]?.ref,_t=vt&&!/^straw hat/i[aW](vt[aX])?await ct(O(vt)||O(vt[cz])||vt[aX]):null,bt=_t?.treasury_closed&&!fe[aI][aE](e=>e[ch]&&e[cz]&&O(e[cz])===O(_t.boss)),kt=e=>_t&&!bt&&e?.[al]&&gt(vt,e[al]),$t=Be[cR]=[...s([...Be[cR]||[],...!ne&&V||[]])][au](-12)
$t[ab]||delete Be[cR]
const xt=(e,t,n)=>Je[e]||[t?.vital_status,t?.[af]][ad](bD)?dr:/^(captured|neutralized)$/[aW](t?.[af])&&t[af]!==i.base[O(n)]?.[2]?"is "+t[af]:n&&(yt(n)||kt(t))?k:"",St=(e,t)=>{const n=t&&!gn(e)[aE](e=>O(e)===O(t))&&xt(t[ag],t,t)
return dr!==n&&$t[ad](e[ag])?"":n},jt=[],Ot=[]
for(const e of Re)jt[ap]("Not ruled: "+e+bM+$)
const qt=Me(cA,a_)?.[a_],Ct=e=>Te[bo](t=>t[aM](e+by))?.[au](e[ab]+2),Nt=Ct(c7),Mt=!Ne||!qt||b0===qt,It=/^\d+$/[aW](Nt)?t(Nt):Mt?p:0,Tt=F||ve||_e||"",Dt=e=>{const t=z(e)
return"arlong-park"===t?"conomi-archipelago":t},Et=e=>Dt(o[Pe(e[ag])]?.[2]||e[ay]?.[bO]||e[ay]?.[cg]||e[ay]?.[aX]||(bf==typeof e[ay]?e[ay]:"")),At=[Tt,ve][ac](Boolean).map(Dt),Ft=e=>At[aE](t=>xe(t,e)),zt=JSON[av](Be),Wt=Be.states||{},Rt=Be.review||{},Lt=Be[dd]||{},Bt=s([...fe[aI].map(e=>e[cz]),...ht].map(O)[ac](Boolean)),Jt=e=>Bt.has(O(e))||pt[aE](t=>W(t)===(e[cg]||e[bO])),Pt=e=>(i.needs[Pe(e)]||[]).map(e=>o[e][0]),Ut=Be[cS]||{},Gt=e=>{tn.add(e),sn()},Ht=e=>{tn.has(e)||(jt[ap]("Missing World Event: "+e),Gt(e))},Vt=e=>tn.has(e[ag])||Zt&&"*"!==(o[Pe(e[ag])]?.[3]||"*")||Ft(Et(e)),Zt=Be.hat,Kt=Be.freed,Qt=s(),Yt=s(),Xt=e=>e[1]<=p&&e[1]>=It
if(delete Be.freed,Zt){const e=async e=>(await at(e[ac](e=>e[1]>=It).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[aW](e?.[ax]))
for(const t of Be[cb]||[]){const n=o[ac](e=>e[3]===t&&Xt(e))
if(await e(n))for(const e of n)Qt.add(e[0])}for(const t of o)"*"===t[3]&&Xt(t)&&!await e(Pt(t[0]).map(e=>o[Pe(e)]))&&Yt.add(t[0])}const en=e=>{const t=Zt&&o[Pe(e)]
return!!t?.[3]&&Xt(t)&&!Qt.has(e)&&!Yt.has(e)}
for(const e of Object[b7](Rt))en(e)&&delete Rt[e]
const tn=s((Be.local||[])[ac](e=>!en(e))),nn=Be.passengers||{},an=s(),sn=()=>{an.clear()
for(const e of Object[b7](Rt))an.add(e)
for(let e=-1;e!==an[bZ];){e=an[bZ]
for(const[e,t]of Object[aO](i.needs))!en(o[e][0])&&t[aE](e=>tn.has(o[e][0])||an.has(o[e][0]))&&an.add(o[e][0])}}
sn()
const rn=new Map,on=new Map,ln=[],cn=s(),dn=s(),un=new Map
let fn=!1
const hn=e=>it[aE](t=>t[aX]===e&&ah===t.to)?2:Xe.has(e)?1:0,pn=()=>i[bW][aE](([e])=>2===hn(e)&&Xe.has(e)),mn=e=>O(e)&&aj===e[bh],gn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](mn).map(e=>[O(e),e]))[a4]()],wn=async(e,t)=>{t<40&&pn()&&(t=52)
const n=o[Pe(e[ag])],a=new Map,s=new Map,r=i.outcomes[e[ag]]||{}
for(const t of[...gn(e),...(e.cast||[])[ac](e=>r[e[bO]]),...Ae(e)[aU](e=>bR===e[ao]?[]:[e[aj],e[cT]])])mn(t)&&a.set(O(t),t)
for(const t of[n?.[2],...Ae(e).map(e=>W(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:ay})}ay===e[ay]?.[bh]&&s.set(O(e[ay]),e[ay])
const l=[...a[b7](),...s[b7]()]
if(!ue(t+l[ac](e=>!rn.has(e))[ab])||le())return null
for(const[e,t]of[[cU,a],[c8,s]]){const n=[...t[a4]()][ac](e=>!rn.has(O(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>rn.set(O(n[t]),e))}return l.map(e=>[rn.get(e),s.has(e),e,(a.get(e)||s.get(e))[bO]])},yn=e=>/ - (Departure|Straw Hats depart) /[aW](e),vn=(e,t)=>{const n=be[bo](e=>"Split Party"===e[aX])?.[bQ][aU](e=>e[aO]||[])[ac](e=>!e[bQ]?.[aE](e=>"Whereabouts & Task"===e[b4]&&/^with the party/i[aW](e[a_]))),a=gn(e)[ac](e=>x[aW](e?.[bO])),s=e=>ht[aE](t=>gt(t,e)),i=t&&a[aE](s)
return a.map(e=>[O(e),s(e)||!!i&&fe[aI][aE](t=>"ally"===t.side&&gt(t,e)),!!n?.[aE](t=>gt(t.ref,e))])},_n=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),bn=async(e,t,n,a,s,r,c=0)=>{const d=e[ag],u=Pe(d),f=Pt(d),h=n&&!t&&!r&&!Rt[d],m=h||r?.late?[]:f[ac](e=>tn.has(e)||an.has(e)),g=e=>(n&&(Ot[ap](...e),jt[ap](d+" waits. Rule first on "+e[bp](" and ")+bM)),!1)
if(m[ab])return g(m)
if(c&&e[aH]>p)return jt[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>cn.has(e)))return cn.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Ye.has(e))[ab]))return cn.add(d),!1
for(const[e,t]of(await at(f))[aO]()){if(!t)return Ht(f[e]),!1
if(!Ze.has(t[ag])&&!en(t[ag])&&[a0,a1][ad](t[ax])&&!await bn(t,null,!1,a,!1,null,c+1))return cn.has(t[ag])?(cn.add(d),!1):g([t[ag]])}}if(c>1&&e[aH]<It&&!st(e)&&!f[aE](e=>Lt[e]))return!0
const y=yn(d)
let v
if(y&&(v=vn(e,n),t&&(n||s||e[aH]>=It)&&_n(v)))return jt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Gt(d),!!s
const _=Be[bF]?.[ad](d)?f[ac](e=>!Ye.has(e)):[]
if(!ue(a+_[ab]))return s||cn.add(d),!1
await at(_)
const b=await wn(e,a)
if(!b)return s||cn.add(d),!1
const $=f[ac](e=>Lt[e]||aq===(Ze.get(e)||Ye.get(e)?.[ax])).map(e=>e+cE+(Lt[e]||"did not happen"))
y&&(n&&t||Rt[d])&&(e[aH]>p||Ft(Et(e)))&&$[ap]((e[aH]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const S=[],j=[],q={people:[],places:[],names:{}},N=Ae(e),M=fe[bL]?.[aX],T={people:[],places:[],names:{}},D=o[u]?.[2],E=M&&D&&!Qt.has(d)&&!xe($e(M),$e(D))
for(const[a,c,f,h]of b){const m=i.base[f],g=gn(e)[aE](e=>O(e)===f)
if(!a||!m){!a&&g||$[ap](h+" needs a live record check")
continue}const w=c?cK:cv,y=a[w]||"",v=l(y),_=Wt[f],b=[],A=v!==(_?_[0]:m[0]),F=!c&&xt(a[ag],a,a),z=!c&&St(e,a),W=A&&!c&&!s&&(Be.noted?.[f]?.[0]!==v||Be.noted[f][1]===u)&&!x[aW](a[cg]);(W||z&&N[aE](e=>aJ===e[ao]&&O(e[aj])===f))&&(q[aI][ap](f),q.names[f]=a[ag],W&&((Be.noted||={})[f]=[v,u]))
const R=s||c||g&&F!==k&&(F||E&&Jt(a))
!c&&E&&Jt(a)&&(n||e[aH]>=p||!pt[ad](a[ag]))&&b[ap]("Here in "+M+", away from "+C(D)),A&&b[ap](y||w+" cleared"),s&&Be.at[f]?.[1]>u&&b[ap]("Later confirmed stop at "+Be.at[f][0]),(a[af]||aR)!==(_?.[2]||m[2])&&b[ap](a[af]||aR),R&&b[ab]&&!s&&(c?T.places[ap](h):(T[aI][ap](f),T.names[f]=a[ag])),l(a.notes)!==m[1]&&b[ap](a.notes||"Notes cleared"),(a[al]?.[bO]||"")!==(_?.[3]??m[3])&&b[ap](a[al]?.[bO]||"faction changed")
const L=c?[...a[cy]||[],...a[bP]||[],a.placeMemoryState]:(a[bY]||[])[aU](e=>[e[cV],...e[cW]||[],...e.told||[]])
for(const e of L.reverse())!e||m[ad](l(e))||Be.printed?.[ad](l(e))||b[ap](e)
R&&b[ab]&&$[ap](a[ag]+" — "+b[bp](" / "))
const B=N[bo](e=>O(e[aj])===f&&aJ===e[ao]&&/^with /[aW](e.to))
B&&n&&t&&M&&D&&!E&&!b[ab]&&Jt(a)&&!pt[ad](a[ag])&&j[ap]([f,[B.to,u]])
const J=ht[aE](e=>gt(e,{referenceId:f,slug:a[cg]}))
if(!t&&!r||A||z||!c&&(Jt(a)&&(!r||J)||Je[a[ag]])||_&&_[1]>=u||(t||p)<=Be.joinDay?.[f]||s&&(_||b[ab]))continue
const P=N[ac](e=>O(e[aj])===f),U=P[bo](e=>[bD,df,a8][ad](e[ao])),G=P[bo](e=>aJ===e[ao])?.to,H=P[bo](e=>aC===e[ao])
let V=i.outcomes[d]?.[h]
U&&(V=U[ao]+(U.whereabouts?". "+U.whereabouts:bM))
const Z=c&&(f===O(e[ay])||h===o[u]?.[2])
!V&&Z&&(V=e[bz]),!V&&G&&(V="crew"===G?"Travels with the Straw Hats.":"gone"===G?"Out of reach.":/^with |^At sea:/[aW](G)?"Travels "+G[aF](/^At sea: /,"at sea in ")+bM:"At "+G+bM),!V&&H&&(V="Now with the "+C(H[ar][bO])+bM)
const K=r?.[dc][bo](e=>e[aX]===a[ag])?.[a_],Q=r&&!K
r&&(V=K||(Z||P[ab]&&!J&&RegExp("(?<!\\p{L})"+a[ag]+"(?!\\p{L})","u")[aW](r[aY]))&&r[aY]),V&&S[ap]({f:a,id:f,field:w,i:Q?Math.min(u,o[ac](e=>e[1]<=p)[ab]-1):u,alternate:!!K,text:I((r?.late?"":ck+(t||p)+(U&&!r?by:". "))+(Q?V:V[bU](/\s+/)[au](0,48)[bp](b_)),480)})}if(s&&$[ab])return jt[ap](d+". Check the live records. "+I($[bp](" / "),340)),!0
const A=Vt(e),F=gn(e),z=[],W=F.map(t=>{const n=rn.get(O(t)),a=n?.[ag]||t[bO],s=n&&e[aH]>=It?xt(a,n,t):""
return!s||A&&s==k||z[ap](a+b_+s),a+cl+(n?s||"free":"broken link")+"): "+I(n?.[cv],140)}),R=A&&F[aE](yt),L=z[bp]("; ")
if(!s&&!r?.late&&($[ab]||L||Rt[d])){if(T[aI][ab]||T.places[ab]?Ut[d]=T:delete Ut[d],h)return!0
const t=[...f,...(e[cr]||[]).map(e=>e.condition+cl+e[ax]+cB)],a=l(JSON[av]([d,$,t,e.description,N,L,...v||[]]))
if(!n||Rt[d]!==a||!K?.[ad](a)){if(n||Rt[d]!==a||(fn||Re.has(d))&&!ln[aE](e=>e[bX]===d)){if(ln[ab]>=3)return n&&cn.add(d),!1
delete Rt[d],ln[ap]({event:d,reviewed:a,proposed:I(e.description,320),people:W[au](0,6),...L&&{cannot_be_there:L},requires:t[au](0,6).map(e=>I(e,220)),changed:$[au](0,6).map(e=>I(e,380))}),Rt[d]=a,sn(),A&&un.set(d,R)}return!1}}if(c&&(st(e)||e[aH]>=It&&Vt(e)))return Gt(d),!1
if(ot+S[ac](e=>!on.has(e.id))[ab]>20)return cn.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b1])(e)&&!Ee.has(e[ag])&&(w(bq,[...Ee,e[ag]])[ab]>2||(Ee.add(e[ag]),0))))(e))return cn.add(d),!1
if((n&&tn[a2](d)||Rt[d])&&(delete Rt[d],sn()),h&&q[aI][ab]&&(Ut[d]=q),t&&!s){q[aI][ab]?Ut[d]=q:delete Ut[d]
for(const[e,t]of Object[aO](Ut))Pe(e)<u&&(t[aI]=t[aI][ac](e=>!N[aE](t=>O(t[aj])===e&&[aJ,aC][ad](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Ut[e])}if(!$[ab])for(const[e,t]of j)nn[e]=t
dn.add(d)
for(const e of S)(!on.has(e.id)||on.get(e.id).i<u&&(e[cX]||!on.get(e.id)[cX]))&&(on.has(e.id)||ot++,on.set(e.id,e))
return!0},kn=s([...Re,...Le[ac](e=>ah!==e.to).map(e=>e[aX]),...Object[b7](Rt),...Object[b7](Be.ruled||{})]),$n=s(Le[ac](e=>ah===e.to).map(e=>e[aX])),xn=async e=>e&&e[aH]<=p&&!st(e)&&!(yn(e[ag])&&_n(vn(e,!0)))&&!!await wn(e,se-39)&&!gn(e)[aE](t=>{const n=rn.get(O(t)),a=n&&xt(n[ag],n,t)
return a&&!(a==k&&Vt(e))})
for(const e of[...$n]){const t=[e]
for(const n of t){const a=Pt(n)[ac](e=>!$n.has(e)&&!t[ad](e)&&(tn.has(e)||an.has(e)))
if(a[aE](e=>kn.has(e))||(a[ab]||n!==e)&&!await xn((await at([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)$n.has(e)||($n.add(e),Le[ap]({name:e,to:ah}))}if(Le.sort((e,t)=>Pe(e[aX])-Pe(t[aX])),it[ap](...Le[au](0,16)),rt[ap](...Le[au](16)),it[ab]){const t=await at(it.map(e=>e[aX]))
for(let n=0;n<it[ab];n++){const a=t[n],s=it[n]
if(!a){Ge[ap](s[aX])
continue}if(et.add(a[ag]),Be.ruled&&delete Be.ruled[a[ag]],Pe(a[ag])<0&&a.world_changes?.[aE](e=>aC===e[ao])){jt[ap]("Use World Update with recruit for "+a[ag]+bM)
continue}if((ah===a[ax]||aq===a[ax])&&a[ax]!==s.to){He[ap](a[ag]+" is already "+a[ax])
continue}if(Ze.has(a[ag]))continue
const i=a[ax]===s.to&&s[aY]&&!Lt[a[ag]],r=a[ax]!==s.to||i
if(!r||await bn(a,ah===s.to?p:null,!0,se-39,!1,s[aY]&&{...s,late:i})){if(Ze.set(a[ag],s.to),Ye.set(a[ag],a),Ye.set(s[aX],a),r)if(ah===s.to&&e(a[bz]||"").trim()&&Ke[ap](a),s[aY]&&(Lt[a[ag]]=s[aY]),await a[aG](ah===s.to?{status:ah,last_fired_day:p}:{status:aq,...s[aY]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+p+". "+s[aY]}:{}}),ah===s.to?(Qe.set(a[ag],p),Xe.add(a[ag])):Ve.add(a[ag]),ot++,Ue[ap](a[ag]+by+s.to),s[aY]){const e=[...gn(a),...Ae(a)[ac](e=>aJ===e[ao]).map(e=>e[aj])].map(e=>rn.get(O(e))?.[ag])[aN]((s[aY].match(new RegExp(x[bS]+"(?! (?:family|house))","gi"))||[]).map(e=>e[0][b9]()+e[au](1)[aL]()))
for(const t of e)!t||pt[ad](t)||fe[aI][aE](e=>e[ch]&&e[aX]===t)||[...on[a4]()][aE](e=>e[cX]&&e.f[ag]===t)||tt.add(t)}else aq===s.to&&Vt(a)&&nt[ap]({event:a[ag],outcome:b})}else s[aY]&&((Be.ruled||={})[a[ag]]={outcome:s[aY],updates:s[dc]}),cn.has(a[ag])&&ze[ap](s)}}if(Re[bZ])for(const e of await at([...Re][au](0,3)))/^(scheduled|active)$/[aW](e?.[ax])&&await bn(e,null,!1,50)
const Sn=[],jn=T?r[T]:null
let On=null
if(mt&&jn){const e=jn[bm](e=>e[1]>=p),t=e<0?jn[ab]:e
On=L(jn,Tt,n(0,t-(J?1:0)))
const a=ve?L(jn,ve,n(0,t)):null
J||null==te||!F||!On||a&&a[c7]===On[c7]||(J=!0,On=L(jn,Tt,n(0,t-1)))}const qn=Ct("scan")
let Cn=qn&&!Kt?n(0,Pe(qn)):0
"end"!==qn||Kt||(Cn=o[ab])
for(const e of Be.wait||[])!an.has(e)&&!tn.has(e)&&!en(e)&&Pe(e)>=0&&(!Be[bF]?.[ad](e)||o[Pe(e)][1]<=p&&!Te[ad](cm+e))&&(Cn=a(Cn,Pe(e)))
const Nn=[...s([...Te[ac](e=>e[aM](cm)).map(e=>e[au](6)),...tn])][ac](e=>Pe(e)>=0&&!en(e)),Mn=[]
let In=Cn
for(;In<o[ab]&&o[In][1]<=p&&Mn[ab]<(pn()||Be.thin?7:16);In++)en(o[In][0])||Mn[ap](o[In])
for(const e of o)Yt.has(e[0])&&!Mn[ad](e)&&Mn[ap](e)
const Tn=o[bm](e=>e[1]>p),Dn=Ct("ahead"),En=Dn?Pe(Dn):-1,An=Tn<0?-1:n(Tn,En>=0&&o[En][1]>p?En:Tn)
let Fn=An<0?[]:o[au](An,An+8)
const zn=Nn.map(e=>o[Pe(e)]),Wn=[...o[ac](e=>Qt.has(e[0])),...On?jn[au](On[c7],On.last+1)[ac](e=>!en(e[0])&&!Qt.has(e[0])):[]],Rn=s(Wn.map(e=>e[0]))
for(const e of Ve)delete Rt[e],tn[a2](e)
sn()
const Ln=[...new Map([...zn,...Mn,...Fn,...Wn].map(e=>[e[0],e]))[a4]()],Bn=Ln.map(e=>e[0]),Jn=Bn[ab]?await at(Bn):[],Pn=new Map(Bn.map((e,t)=>[e,Jn[t]])),Un=e=>{const t=Pn.get(e),n=t&&dt(t)
return a0===n||a1===n}
for(let e=1;e<(Be.thin?1:3)&&An>=0&&!(Fn[ac](e=>Un(e[0]))[ab]>=5);e++){const e=o[au](An+Fn[ab],An+Fn[ab]+8)
if(!e[ab])break
const t=await at(e.map(e=>e[0]))
e[bE]((e,n)=>Pn.set(e[0],t[n])),Fn=Fn[aN](e)
for(const t of e)Ln[ad](t)||Ln[ap](t)}Ln.sort((e,t)=>Pe(e[0])-Pe(t[0]))
const Gn=Ln.map(e=>Pn.get(e[0])),Hn=e=>Un(Ln[e]?.[0]),Vn=[cd,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](W(ve))?ve:Tt,Zn=cd===W(Vn),Kn=i[bW][ac](([e,t])=>!en(e)&&t<=p||Ye.has(e)).map(e=>e[0])
await at([...Ee,...Kn])
const Qn=[],Yn=mt&&!H&&!Zn&&Ln[aE](([e],t)=>Hn(t)&&Rn.has(e)&&/ - Arrival (at|in) /[aW](e))
for(let e=0;e<Ln[ab];e++){const t=Gn[e],[n,a]=Ln[e]
if(!t&&a<=p&&Ht(n),Hn(e)&&!cn.has(n)&&!an.has(n))if(a<=p&&st(t))await bn(t,null,!1,25)&&Gt(n)
else if(a<It&&!Rn.has(n)&&!tn.has(n))await ft(t,a)
else if(mt&&!H&&!Zn&&Rn.has(n)&&/ - Arrival (at|in) /[aW](n)){if(!await bn(t,p,!1,25))continue
await ut(t,p),Ue[ap](t[ag]+": resolved (the crew reached it)")}else(a<=p||(J||H)&&Rn.has(n))&&await bn(t,null,!1,25)&&a<=p&&Vt(t)&&Gt(n)}const Xn=e=>an.has(e)||cn.has(e),ea=[]
if(mt&&(J||H))for(let e=0;e<Ln[ab];e++)Hn(e)&&!Xn(Ln[e][0])&&Rn.has(Ln[e][0])&&ea[ap]({name:Ln[e][0],day:Ln[e][1],causes:R(Gn[e])})
const ta=s(ea.map(e=>e[aX])),na=Tt?Dt(Tt):"",aa=e=>{const t=Dt(e)
return xe(na,t)},sa=!!F&&!J&&!H,ia=[]
let ra
const oa=[]
for(let t=0;t<Ln[ab];t++){const[n,a]=Ln[t],s=st(Gn[t])
if(ra||=cn.has(n),!Hn(t)||Xn(n)||a>p||a<It&&!s&&!tn.has(n)||ta.has(n))continue
const i=Gn[t]&&Gn[t].danger
if(i&&i.id&&cN===i[cY]&&cZ===(i.starts||cZ)&&sa&&e(i.where||"")[bU]("+")[aE](aa)&&!s){ia[ap]({name:n,day:a})
continue}if(mt&&!J&&Rn.has(n))continue
const r=Gn[t],o=Et(r)
if(sa&&a===p&&!s&&Ft(o))[...ia,...oa][aE](e=>e.day===a)||(ia[ap]({name:n,day:a,met:1,tell:Be.met!==n}),Be.met=n)
else if(tn.has(n)||s||Ft(o))oa[ap]({name:n,day:a,causes:R(r)})
else{if(ra||!await ft(r,a)){ra||=cn.has(n)||Qn[ab]
continue}a>It&&e(r[bz]||"").trim()&&Ke[ap](r),Ue[ap](r[ag]+": resolved (off-screen)")}}const la=Ln[ac]((e,t)=>e[1]<=p&&Hn(t)&&!an.has(e[0])&&(Nn[ad](e[0])||Mn[ad](e))).map(e=>e[0])[au](0,9),ca=Mn[bo](e=>{const t=Ln[aQ](e)
return t>=0&&Hn(t)&&!an.has(e[0])&&e[1]<=p&&!la[ad](e[0])}),da=ca?Pe(ca[0]):In,ua=da>=o[ab]?"end":o[da][0],fa=da<o[ab]&&o[da][1]<=p&&!ca&&la[ab]<9
let ha="",pa=!1
for(let e=0;e<Ln[ab];e++)if(Ln[e][1]>p&&Hn(e)){ha=Ln[e][0]
break}!ha&&An>=0&&An+Fn[ab]<o[ab]&&(ha=o[An+Fn[ab]][0],pa=!0)
const ma=await at(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=ma[e]
if(!a||H)continue
const s=dt(a),r=aP==typeof a[a5]?a[a5]:n
if(!(a0!==s&&a1!==s||r>p))if(r<It&&!st(a)&&ot<16){if(!await bn(a,r,!1,20))continue
await ut(a,r)}else(r>=It||st(a))&&await bn(a,null,!1,10)&&oa[ap]({name:t,day:r,causes:R(a)})}if(!it[ab]&&!ot&&ue(30)&&Be.at){const e=Object[aO](nn)[bo](([e])=>!Bt.has(e)),t=e||Object[aO](Be.at)[bo](([e,[,t]])=>!Wt[e]&&o[t]&&!Be.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await at([i]))[0],l=ah===r?.[ax]&&r[aV]&&Ae(r)[aE](e=>aJ===e[ao]&&O(e[aj])===n&&e.to===a)
l||jt[ap]("Confirm "+i+" against the live records."),l&&!await bn(r,r[aV],!1,23,!0)||((Be.inspected||=[])[ap](s),e&&(on.has(n)&&(Be.at[n]=[a,s]),delete nn[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of on[a4]()){await e[aG]({[n]:s})
const r=Wt[t]||[]
r[0]=i?cR:l(s),r[1]=a,Wt[t]=r}const ga=Date.now()-oe>(ne||2200),wa=Me(bG),ya=new Map(Ie(wa)[ac](Boolean).map(e=>[e[bU](cx)[0],e])),va=[...ya[a4]()][bp]("\n"),_a=e=>{const[n,a,s,i,r,o,l,...c]=e[bU](cx)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bp](cx)}},ba=e=>[e.id,e[cY],e.where,e[c$],e.chance,e.seen,e[ar]||"",e.meet][bp](cx),ka=new Map,$a=async e=>(ka.has(e)||ka.set(e,await ct(e)),ka.get(e)),xa=["destroyed",bT,"remnant"],Sa=[],ja=async(e,t,n)=>{if(!e||xa[ad](e[ax]))return
const a={}
n&&cF===e[ax]&&(a[ax]=a1)
for(const n of[c_,dg])j[aQ](t)>j[aQ](e[n]||du)&&(a[n]=t)
Object[b7](a)[ab]&&(await e[aG](a),ot++,Sa[ap](e[ag]+(a[ax]?" is now active":"")+(a[c_]||a[dg]?(a[ax]?", threat ":" threat rises to ")+t:"")))},Oa=s()
for(const e of Ye[a4]())if(e&&Array[bV](e.ends_danger)&&ah===dt(e))for(const t of e.ends_danger)Oa.add(t),ya[a2](t)
for(const n of s(Ye[a4]())){const s=n&&n.danger
if(!s||Xn(n[ag])||!s.id||!s[cY]||Oa.has(s.id)||ga&&!Xe.has(n[ag]))continue
if(s[dv]&&e(s[dv])!==n[ag]){const[t]=await at([e(s[dv])])
if(t&&ah===dt(t)){ya[a2](e(s.id))
continue}}const r=n[ag],l=e(s.id),c=s[cY],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[ar]||null,m=s.threat||du,g=s.starts||cZ,w=e(s.meet||"")[aF](/\|/g,"/"),y=dt(n)
if(![a0,a1,ah][ad](y)){ya[a2](l)
continue}const v=st(n),_=o[bo](e=>e[0]===r),b=i.films[bo](e=>e[0]===r),k=_?_[1]:b?aP==typeof n[a5]?n[a5]:b[1]:p,$=ah===y
if(!$&&!dn.has(r)&&!v)continue
const x=!h||!Xe.has(n[ag])&&ya.has(l)&&null==te?null:await $a(h)
if(x&&$&&(Xe.has(n[ag])||cF===x[ax])&&await ja(x,m,!0),x&&xa[ad](x[ax])){ya[a2](l)
continue}if(!($||cZ===g&&k<=p&&!v)){ya[a2](l)
continue}const S=ya.has(l)?_a(ya.get(l)):null,j=sa&&d[bU]("+")[aE](aa),O=Qe.has(n[ag])?Qe.get(n[ag]):aP==typeof n[aV]?n[aV]:k,q=$?j&&Xe.has(n[ag])?O:a(O,k):k
if($&&!Xe.has(n[ag])&&!S&&u&&a(O,k)+u<p){ya[a2](l)
continue}const C=u?$&&S&&!Xe.has(n[ag])&&ar!==S[c$]?t(S[c$]):q+u:ar
aP==typeof C&&C<p?ya[a2](l):ya.set(l,ba({id:l,scale:c,where:d,until:C,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ya]){const a=_a(n)
if(ar!==a[c$]&&t(a[c$])<p)ya[a2](e)
else if(null!=te){const t=a[ar]?await $a(a[ar]):null
t&&xa[ad](t[ax])&&ya[a2](e)}}const qa=Ce[ad](cO)?"new_world":Ce[ad](bu)||Ce[ad](cC)?bu:Ce[ad]("blue")?"four_blues":"",Ca=[],Na=[],Ma=[],Ia=s()
for(const[e,t]of[...ya]){const n=_a(t),a=n.meet+(ar===n[c$]?"":" (until Day "+n[c$]+cB),s=cN===n[cY]&&n.where[bU]("+")[aE](aa)
s&&sa?n.seen||(Ca[ap](a),Ia.add(e),ya.set(e,ba({...n,seen:"1"}))):!n.seen||sa&&s||ya.set(e,ba({...n,seen:""})),"sea"===n[cY]&&qa&&n.where===qa&&!sa?Na[ap](a):"world"===n[cY]&&Ma[ap](a)}for(const t of ia[ac](e=>!e.met)){const n=Ye.get(t[aX]),a=n?.danger&&e(n.danger.id)
ya.has(a)?t.tell=Ia.has(a):(ia.splice(ia[aQ](t),1),oa[ap]({...t,causes:R(n)}))}const Ta=[...ya[a4]()][au](-16).map(e=>({text:I(e,160),state:cb})),Da=Ta.map(e=>e[a_])[bp]("\n")!==va,Ea=/grand line|paradise|new world/[aW](Ce)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Aa=[],Fa=[],za=[]
de=1+(Ee[bZ]>=3&&!it[ab]&&!Yn?14:0)
const Wa=ue(2)?await f(game,"Forms")||{}:null,Ra=s(Wa&&Wa.done||[]),La=s(Wa&&Wa.wait||[]),Ba=Wa?[...Ra][bp](cx)+"/"+[...La][bp](cx):"",Ja=Wa?i.forms[ac](([e,t,,n])=>!Ra.has(e)&&(n||!en(e))&&(Ye.has(e)||La.has(e)||p>=t)):[]
let Pa=0
for(;Pa<Ja[ab]&&ue(1+Ja[au](0,Pa+1)[ac](e=>!Ye.has(e[0]))[ab]);)Pa++
Ja[au](Pa)[bE](e=>La.add(e[0]))
const Ua=await at(Ja[au](0,Pa).map(e=>e[0])),Ga=[]
for(Ja[au](0,Pa)[bE](([e,t,n,a],s)=>{const i=Ua[s]
if(!i||Xn(e))return
const r=dt(i)
if(aq===r)return Ra.add(e),void La[a2](e)
ah===r||a&&p>=t&&(en(e)||dn.has(e))?Ga[ap]([e,n]):(ea[aE](t=>t[aX]===e)||oa[aE](t=>t[aX]===e))&&za[ap](e+" opens "+n[bp](bJ))});Ga[ab]&&!ue(1+Ga[aU](e=>e[1])[ab]);){const[e,t]=Ga.pop()
Fa[ap](...t),La.add(e)}const Ha=Ga[aU](e=>e[1])
if(Ha[ab]){const t=await game.files("Form").getMany(Ha)
let n=0
for(const[a,s]of Ga){let r=!0
for(let o=0;o<s[ab];o++){const s=t[n++]
if(!s)continue
if(s.awakened){"era"===s.kind&&i.forms[aE](([e,,t])=>e!==a&&Ra.has(e)&&t[ad](s[ag]))&&(Fa[ab]?(Fa[ap](s[ag]),r=!1):Aa[ap]({form:s[ag],kind:"era"}))
continue}if(s[bS]&&s[aj]&&!ue(2)){Fa[ap](s[ag]),r=!1
continue}let o=0
const l=s[bS]&&s[aj]?await lt(s[aj])||{}:null
!l||l[bv]?.[aE](e=>O(e)===O(s[bS]))?ot+2>=ae||le()?(Fa[ap](s[ag]),r=!1):(await s[aG]({awakened:!0}),ot++,l?.[dw]?.[aE](e=>O(e[bS])===O(s[bS])&&(e.tier||0)<s.unlock_tier)&&(o=s.unlock_tier,await l[aG]({source_mastery:l[dw].map(t=>O(t[bS])===O(s[bS])?{...t,tier:o,unlocked_day:e(p),milestone_note:"Tier "+o+cj+a+bM}:t),advancement_history:[...l[bi]||[],{day:p,kind:"mastery",label:"Mastery Tier "+o+by+a}]}),ot++),Aa[ap]({form:s[ag],kind:s.kind||"",tier:o})):r=!1}r?(Ra.add(a),La[a2](a)):La.add(a)}}de--,Wa&&Ba!==[...Ra][bp](cx)+"/"+[...La][bp](cx)&&ot<ae&&ue(1)&&(await h(game,"Forms",{done:[...Ra],wait:[...La]}),ot++)
const Va=e=>Ae(e)[ac](e=>aJ===e[ao]&&e[aj]&&e.to),Za=[...Xe][ac](e=>ah===(Ze.get(e)||ah)&&Va(Ye.get(e))[ab]),Ka=Za[ab]>0||[...Ve][aE](e=>Va(Ye.get(e))[ab])||Te[aE](e=>/^(go|off): /[aW](e)),Qa=Me(cw),Ya=s((Qa&&Qa[bW]||[]).map(e=>e[a_])),Xa=[],es=[],ts=[],ns=i[bW].map(([e])=>Ye.get(e)),as=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[az]||e[bO]===t[cg]),ss=(e,t)=>({slug:e[cg],referenceId:e[az],fileTypeSlug:t}),is={},rs=async e=>{if(!ue(3))return is
const t=await lt(e)||(S[e]?await lt(S[e]):null),n=t?null:await ct(e),a=t||n,s=t?a3:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cU:"Faction").get(a.$id,{include:[s]}),field:s}:is:null}
for(const e of i[bW].map((e,t)=>t).sort((e,t)=>hn(i[bW][t][0])-hn(i[bW][e][0]))){const[t,n,a,s]=i[bW][e],r=ns[e]
if(!r||Xn(t))continue
const o=dt(r)
if((!r[cr]?.[ab]&&dn.has(t)||ah===o)&&aq!==o&&(mt&&ah===o||(s||!mt)&&p>=n))for(const[e,n,s]of a){const a=I(e+by+n+cE+(s||"gone"),150)
if(Ya.has(a))continue
if(ot+2>ae||Xa[ab]>=(Ka?2:3)||!ue(2)||le()){es[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await rs(n),l=i&&s&&o&&o!==is?await rs(s):null
if(o===is||l===is){es[ap](a)
continue}if([o,l][aE](e=>a3===e?.field&&St(r,e[cz]))){ts[ap](a),Ya.add(a)
continue}const c=o?(o[cz][o.field]||[]).map(e=>({...e})):[],d=i?c[bo](e=>as(e[bN],i)&&(e[bA]||0)>0):null
if(ts[ap](a),Ya.add(a),!d)continue
d[bA]-=1
const u={}
if(a3===o.field&&!c[aE](e=>as(e[bN],i)&&(e[bA]||0)>0)){const e={...o[cz][a9]||{}}
let t=!1
for(const n of["weapon",dx,"worn"])e[n]&&as(e[n],i)&&(e[n]=null,t=!0)
const n=e[aK]||[]
n[aE](e=>as(e,i))&&(e[aK]=n[ac](e=>!as(e,i)),t=!0),t&&(u[a9]=e)}if(await o[cz][aG]({[o.field]:c[ac](e=>(e[bA]||0)>0).map(e=>({...e,item:e[bN]})),...u}),ot++,s&&l){const e=(l[cz][l.field]||[]).map(e=>({...e})),t=e[bo](e=>as(e[bN],i))
t?t[bA]=(t[bA]||0)+1:e[ap]({item:i,quantity:1}),await l[cz][aG]({[l.field]:e.map(e=>({...e,item:e[bN]}))}),ot++}Xa[ap](e+(s?cE+s:" leaves play")+cl+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cB)}}de=0
const os=[...s([...De(bq),...Xe,...[...Ve][ac](e=>Fe(Ye.get(e))[ab])])]
let ls=null
const cs=[],ds=[]
let us=0,fs=0,hs=Ka?1:0,ps=!1
const ms=e=>{cs[ap](e)},gs=De(bk),ws=os[ab]?await at(os):[]
for(let t=0;t<os[ab];t++){const r=ws[t],o=Fe(r)
if(!r||/^(sch|act)/[aW](dt(r))||r[b1]||!o[ab])continue
const l=o[bd]((e,t)=>e+(/s_fr/[aW](t[ao])?3:/s_fa/[aW](t[ao])?2:1),0),c=o[bd]((e,t)=>e+!!t[aj]+!!t[ar]+/^bond$|_stance/[aW](t[ao])+3*/s_fr/[aW](t[ao])+(t[b2]||[])[ab],0)
if(us>=4||us&&hs+o[ab]>12||!ue(c)||ot+l+1>ae||le()){ds[ap](os[t])
continue}const d=o[ac](e=>cD===e[ao]&&e[aj]).map(t=>e(t[aj][bO]||t[aj][aX]||t[aj])+"  ")
if(ps||d[ab]&&gs[ab]&&w(bk,[...s([...gs,...d])])[ab]>2){ps=!0,ds[ap](os[t])
continue}us++,hs+=o[ab]
const u=r[ag][aF](/^\[[A-Z0-9]+\] \d+ - /,""),m=e=>ms("Not applied: "+e+u+cB),y={}
for(const t of o){const s=t[aj]?await lt(t[aj]):null,o=t[ar]?await ct(t[ar]):null,l={},c=!s&&t[aj]||!o&&t[ar]
if(c){m(t[ao]+": no file "+e(c[bO]||c)+cl)
continue}if(s&&(Je[s[ag]]||bD===s[af])){m(s[ag]+" is dead ("+t[ao]+bJ)
continue}const d=cD===t[ao],h=d?x[aW](t[aj]?.[bO])&&St(r,s):St(r,s)||aC===t[ao]&&s&&kt(s)&&k,w=d&&s&&(xt(s[ag],s,s)===k||pt[aE](t=>e(t)[aL]()===e(s[ag])[aL]()))
if(w&&t[b2]?.[ab]&&aq!==dt(r)&&(y[O(s)]||={who:s[ag],moves:[]})[b2][ap](...t[b2][ac](e=>e?.[am])),h!==k||!d)if(h)m(s[ag]+b_+h+cl+t[ao]+bJ)
else{if(aC===t[ao]&&s&&o){const e=s[bg]?.[ac](e=>e)||[],n=ss(o,ar)
e[aE](e=>as(e,o))||(l[bg]=[...e,n]),t.primary&&(l[al]=n),a8===s[af]&&a8===i.base[O(s)]?.[2]&&(l[af]=aR)
const a=o.roster?.[ac](e=>e)||[]
a[aE](e=>as(e.member,s))||(await o[aG]({roster:[...a,{member:ss(s,aj)}]}),ot++),ms(s[ag]+" joins "+o[ag])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>as(e,o)
l[bg]=(s[bg]||[])[ac](t=>!e(t)),e(s[al])&&(l[al]=null)
const t=(o.roster||[])[ac](e=>e),n=t[ac](e=>!as(e.member,s))
n[ab]<t[ab]&&(await o[aG]({roster:n}),ot++),ms(s[ag]+" leaves "+o[ag])}else if([df,a8,bD][ad](t[ao])&&s)(bD===t[ao]||a8===t[ao]&&aR===(s[af]||aR))&&(l[af]=t[ao]),ms(s[ag]+b_+t[ao])
else{if(cc===t[ao]&&o&&!xa[ad](o[ax])){await o[aG]({status:t[dh]||bT}),ot++,ms(o[ag]+b_+(t[dh]||bT))
continue}if("bond"===t[ao]&&s&&t[cT]){const e=await lt(t[cT])
if(e){const i=[...s[bY]||[]],o=i[bm](t=>t&&as(t[cT],e)),c=o<0?{person:ss(e,aj),bond:"",status:a1,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[o],history:(i[o][cW]||[])[au]()}
c[aX]=e[ag]
for(const e of["trust","affection","respect","fear",cG])aP==typeof t[e]&&(c[e]=n("fear"===e||cG===e?0:-5,a(5,t[e])))
t.bond&&(c.bond=t.bond),t[cV]&&(c[cV]=t[cV]),c[cW]=g(c[cW],ck+(Qe.get(r[ag])||p)+by+u),i[o<0?i[ab]:o]=c,l[bY]=i,ms(s[ag]+" now sees "+e[ag]+" as "+(t.bond||dj))}}else if("faction_stance"===t[ao]&&o&&t[dy]&&t.stance){const e=await ct(t[dy])
if(e){const n=[...e.relations||[]],a=n[bm](e=>e&&as(e[ar],o)),s={...n[a],faction:ss(o,ar),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
n[a<0?n[ab]:a]=s,await e[aG]({relations:n}),ot++,ms(e[ag]+dk+t.stance[aF]("_",b_)+" toward "+o[ag])
continue}}else if((cH===t[ao]||"loses_item"===t[ao])&&s&&t[bN]){const n=e=>e&&(e[ak]&&t[bN][ak]?e[ak]===t[bN][ak]:(e[bO]||e)===(t[bN][bO]||t[bN])),a=s[a3]||[],i=a[aE](e=>n(e[bN])),r=["weapon",dx],o=e(t[bN][bO]||t[bN])[aF](/-/g,b_)
if(cH===t[ao]){i||(l[a3]=a[aN]([{item:t[bN],quantity:1,key:e(t[bN][bO]||t[bN][ak]||bN)}]))
const c=s[a9]||{},d=(e,t)=>{l[a9]={...c,...l[a9],[e]:t}}
for(const e of r)t.equip!==e||n(c[e])||d(e,t[bN])
"accessory"!==t.equip||c[aK]?.[aE](n)||d(aK,(c[aK]||[])[aN]([t[bN]])),Object[b7](l)[ab]&&ms(s[ag]+" now has the "+o+(t.equip&&"carried"!==t.equip?cl+t.equip+cB:""))}else if(i){l[a3]=a[ac](e=>!n(e[bN]))
const e={...s[a9]}
for(const t of r)n(e[t])&&(e[t]=null,l[a9]=e)
e[aK]?.[aE](n)&&(e[aK]=e[aK][ac](e=>!n(e)),l[a9]=e),ms(s[ag]+" no longer has the "+o)}}else if("eats_fruit"===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n?.fruit_finds||[],i=a[bo](e=>e.kit_name===t.fruit),r=o||await lt(t[cT]),c=s?.[aD]||[],d=e&&r&&!s?.[bv]?.[aE](e=>/-no-mi/[aW](q(e)))&&(i?cb===i.state&&O(i[ar]||i[aj])===r[az]&&r[b3]?.[aE](e=>e.id===i.id):bD===r.vital_status||/: dead\b/[aW](r[cv]||""))
d&&s&&(l[bv]=[...s[bv]||[],e],l[aD]=[...c,...(t[b2]||[])[ac](e=>!c[aE](t=>O(t[am])===O(e[am])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b3][ac](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),ot+=2),ms((s?s[ag]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(d&&s){const n=s[bj]||1
if(!w&&t[bj]>n){l[bj]=t[bj],gs[ap](s[ag])
const e=t[bj]-n
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[br]]??10)),s[bc]>=s[bb]&&(l[bc]=s[bc]+e*(bw===s[br]?8:4)),l[bi]=[...s[bi]||[],{kind:bj,label:"Canon: "+u+": level "+n+" -> "+t[bj]}]}if(!w&&t[b2]?.[ab]){const n=e=>q(e)||O(e),a=(e,t)=>e&&t&&(e[ak]&&e[ak]===t[ak]||e[bO]&&e[bO]===t[bO]),i=[...s[aD]||[]],r=[],o=[...s[bv]||[]],c=await game.files("Technique").getMany(t[b2].map(e=>e?.[am]||""))
for(const[l,d]of t[b2][aO]()){if(!d?.[am]||i[aE](e=>a(e[am],d[am])))continue
if(!c[l]){ms("Technique "+e(d[am][bO]||"?")+" is gone: "+s[ag]+" did not learn it ("+u+cB)
continue}const t={technique:d[am],core_power:d[aA]||1,ultimate_slot:d[aB]||0},h=()=>i[bm](e=>a(e[am],p))
let p=d[dz],m=h()
for(let e=0;p&&m<0&&e<9;e++){ls||=await f(game,bB)||{}
const e=ls[O(s)]?.[b2][bo](e=>a(e[am],p))
if(!e)break
p=e[dz],m=h()}if(p&&m<0)ms(s[ag]+by+n(d[dz])+" is not on the sheet, so "+n(d[am])+" was not added ("+u+cB)
else{i[m<0?i[ab]:m]=t,r[ap](n(d[am])[aF](/-/g,b_))
for(const e of c[l][bv]||[])/^(armament|observation|conquerors)-haki$/[aW](q(e))&&!o[aE](t=>a(t,e)||q(t)===q(e))&&o[ap](e)}}o[ab]>(s[bv]||[])[ab]&&(l[bv]=o),r[ab]&&(l[aD]=i,l[bj]||gs[ap](s[ag]),ms(s[ag]+" learns "+r[bp](bJ)))}const a=[dl,"grunt",bH,"officer","boss","saga-boss","legend"]
t[aS]&&a[aQ](t[aS])>a[aQ](s[aS]||dl)&&(l[aS]=t[aS]),Object[b7](l)[ab]&&ms(s[ag]+" grows"+(l[bj]?" to level "+l[bj]:"")+(l[aS]?cl+l[aS]+cB:""))}}if(s&&null!=t[bR]&&aq!==dt(r)&&!St(r,s)){const e=O(s),n=Pe(r[ag])
n>=(Be.ranks?.[e]??-1)&&((Be.ranks||={})[e]=n,t[bR]&&!P({primaryFaction:l[al]||s[al]})?(Be.owed||={})[e]=t[bR]:(s[c0]||"")===t[bR]||t[bR]&&null!=s.service?.rung&&await B(game,s[c0],t[bR])||(l[c0]=t[bR],ms(s[ag]+(t[bR]?dk+t[bR]:" holds no rank now"))))}if(s&&Object[b7](l)[ab]&&(await s[aG](l),ot++,l[af]||al in l)){const e=Wt[O(s)]||[i.base[O(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[O(s)]?.[2]||aR,al in l&&(e[3]=l[al]?.[bO]||""),Wt[O(s)]=e}}}if(Object[b7](y)[ab]){ls||=await f(game,bB)||{}
for(const[e,t]of Object[aO](y))ls[e]={who:t.who,moves:[...ls[e]?.[b2]||[],...t[b2]]}
await h(game,bB,ls),ot++}await r[aG]({world_changes_applied:!0}),ot++,cs[ab]&&ms("("+u+cB)}const ys=[]
for(const e of s(gs)){if(ys[ab]||us||fs>1||!ue(32)||ot+2>ae||le()){ys[ap](e)
continue}const t=await lt(e)
if(!t)continue
const n={$type:aj,name:t[ag]}
for(const e of[bj,br,a$,bx,aD,"flaws","hp",bc,"race_mods","stat_mods",dA,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON[dq](JSON[av](n)),t[bj]||1,t[br],await X(game,n)),s={}
for(const e of[a$,bx,aD,t.hp>=t.max_hp&&"hp",t[bc]>=t[bb]&&bc])null!=a[e]&&(s[e]=a[e])
Object[b7](s)[ab]&&(await t[aG](s),ot++),fs++}let vs=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&ot<ae&&(await e[aG]({current_year:t}),ot++,vs=t)}catch{}let _s=-1
for(let e=0;e<Ln[ab];e++)if(Hn(e)&&Ln[e][1]>p){_s=e
break}const bs=[]
for(let e=0;e<Ln[ab]&&bs[ab]<5;e++)Hn(e)&&Ln[e][1]>p&&bs[ap]({name:Ln[e][0],day:Ln[e][1],days_remaining:Ln[e][1]-p})
const ks=De(dm),$s=De(cI),xs=[...s(ks[aN](Za))],Ss=[...s($s[aN]([...Ve][ac](e=>Va(Ye.get(e))[ab])))],js=[...s(De(cJ)[aN](Ke.map(e=>e[ag])))],Os=[],qs=13-la[ab]-w(bq,ds)[ab]-w(bk,ys)[ab]>0
let Cs=0
for(const t of js){const n=ue(6)&&ot+3<=ae
if(qs&&w(cJ,Os[aN]([t]))[ab]<2&&(!n||Cs>=2||le())){Os[ap](t)
continue}if(!n){ms("Not remembered at its place: "+t)
continue}const a=Ke[bo](e=>e[ag]===t)||(await at([t]))[0],s=a&&ah===(Ze.get(t)||a[ax])&&e(a[bz]||"").trim()?Et(a):"",i=ay===a?.[ay]?.[bh]?a[ay]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch{}const o=r&&D(r,ck+(Qe.get(t)||a[aV]||p)+by+e(a[bz]).trim(),"world")
try{o&&(await r[aG](o),ot++,Cs++,(Be.printed||=[])[ap](l(o[bP][o[bP][ab]-1])))}catch{}}const Ns=[],Ms=[]
let Is=!1
for(const e of[...Be[c1]||[],...Ke.map(e=>[Et(e),e[bz].trim()])])Ft(e[0])?Be[c1]?.[ad](e)&&Ms[ap](e):Ns[ab]<5?Ns[ap](e[1]):(Ms[ap](e),Is=!0)
if((Ms[ab]||Be[c1])&&(Be[c1]=Ms),ue(7)&&ot+3<=ae){const e=await d(game,!1),t=e?.[cf]?.News
if(t?.[ab]){Object[b7](E)[ab]||await A(game)
const n=e=>{const t=Dt(N(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[aW](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bL][cz]?.[bh]),s=_e||(a?F:ve),i=e.jobs?.[cu],r=_e&&fe[cL].to?n(_e)!==n(fe[cL].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bV](t)&&t[aE](e=>n(e)===n(s))))||!Ns[ad](e)&&(Ns[ab]>=5?(o="",!0):(Ns[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),ot++),Be.calendarNewsFrom=l[ab]?o:""}}let Ts=[],Ds=[]
if(xs[ab]||Ss[ab]){const t=13-la[ab]-w(bq,ds)[ab]-w(bk,ys)[ab]-(Os[ab]?1:0)
if((us>=2||Xa[ab]>=2||fs||!ue(4)||le())&&w(dm,xs)[ab]+w(cI,Ss)[ab]<=t)Ts=xs,Ds=Ss
else{let t=0
const s=n(0,a(8,se-ce-3)),i=xs[ac](e=>Ye.has(e)||t++<s)
Ts=xs[ac](e=>!i[ad](e))
const r=await at(i),o=Be.at||={},l=Be.off||=[]
i[bE]((t,n)=>{for(const a of Va(r[n])){const n=O(a[aj]),s=Pe(t)
!n||Jt(a[aj])||Ut[t]?.[aI][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],Sn[ap](e(a[aj][bO]||n)+by+a.to))}})
for(const e of Ss)l[ad](e)||l[ap](e)}}Object[b7](Wt)[ab]&&(Be.states=Wt),Object[b7](Lt)[ab]&&(Be[dd]=Lt)
const Es=s(Be[bF]||[])
for(const e of Ve){for(const[t,n]of Object[aO](i.needs))n[ad](Pe(e))&&Es.add(o[t][0])
const t=Be.off||=[]
Lt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Es)[ah,aq][ad](Ze.get(e)||Ye.get(e)?.[ax])&&Es[a2](e);(Be[bF]||Es[bZ])&&(Be[bF]=[...Es])
const As=[...rt,...ze],Fs=!!Be.thin
let zs=Is||cn[bZ]||As[ab]||Ts[ab]||Ds[ab]||ga||Qn[ab]||fa||pa||ds[ab]||ys[ab]||Fa[ab]||es[ab],Ws=ot||Ue[ab]||!H&&(da!=Cn||ha!=Dn)||Ns[ab]||Sn[ab]||Ts[ab]<ks[ab]||Ds[ab]<$s[ab]||le()
const Rs=!J&&!H&&(re||it[ab]||Be.refill)
delete Be.refill
let Ls=!1
const Bs=()=>{zs=!ne,Be.refill=1,Ls=!0,Fs||(Ws=1)}
if(Rs&&zs)Be.refill=1
else if(Rs){const e=Object[b7](Rt)[ac](e=>!ln[aE](t=>t[bX]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&ln[ab]<3;){const n=e[au](t,t+(3-ln[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Ye.has(e))[ab])||le()){Bs()
break}fn=1
const a=await at(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[a0,a1][ad](dt(s))?(await bn(s,null,!1,2),Rt[t]||(Ws=1)):(delete Rt[t],sn(),Ws=1)}if(fn=0,cn[bZ]){Bs()
break}}}(Be[cS]||Object[b7](Ut)[ab])&&(Be[cS]=Ut),(Be.local||tn[bZ])&&(Be.local=[...tn])
for(const[e,[,t]]of Object[aO](nn))(Be.at?.[e]?.[1]>=t||Wt[e]?.[1]>t)&&delete nn[e]
Object[b7](nn)[ab]&&(Be.passengers=nn),(Be.wait||tn[bZ]||an[bZ]||Es[bZ])&&(Be.wait=[...s([...an,...Es,...tn])],Be.review=Rt),zs||H||(Be.calendarDay=p,J||delete Be.fresh),Ls||zs&&!Ws?Be.thin=1:delete Be.thin
const Js=oa[ac]((e,t)=>t<8||e[aX][aM]("[MOV]")),Ps=[...Js,...ea[au](0,12)].map(e=>e[aX]),Us=(e,t,n=e=>e[bX])=>{const a=ln[ac](t).map(n)
return a[ab]?bJ+e+by+JSON[av](a):""},Gs=e=>!e[aT]&&un.get(e[bX]),Hs=ln[ab]?"Run Next Canon Event with reviewed: "+JSON[av](ln.map(e=>e.reviewed))+Us("happened",Gs)+Us(dd,e=>!e[aT]&&!Gs(e),e=>({event:e[bX],outcome:b}))+Us(aq,e=>e[aT])+bM:Ps[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Ps.map(e=>JSON[av](e))[bp](bJ)+bM:null,Vs=!zs&&ye,Zs=Vs&&!ea[aE](e=>e.day<=p),Ks=ln[ab]||oa[ab]||ea[ab],Qs=Be.asked===me
!Zs||Ks&&!Qs&&Be.sail!==me?Vs&&(Be.asked=me,Be.ask=Hs):(Be.sail=me,delete Be.asked,delete Be.ask)
const Ys=Zs&&Ks&&Be.sail===me,Xs=Vs&&(Ys||Qs||/^ship/[aW](fe[bL]?.[cz]?.[bh]))?"Run Sail with progress true.":null
JSON[av](Be)!==zt&&await h(game,cQ,Be)
const ei=e=>game.currentState.update({trackers:{[_]:e}})
let ti=null
const ni=w(bq,ds)[aN](w(bk,ys),w(cJ,Os))[aN](w(dm,Ts),w(cI,Ds)),ai=e=>({text:I(e,160),state:cb})
if(H){if(Ne&&Da||ni[bp]("\n")!==Te[ac](e=>y[aW](e))[bp]("\n")){const t=(Ne&&Ne[bQ]||[])[ac](e=>!(a6===e.kind&&bG===e[b4])).map(t=>a6===t.kind&&a7===t[b4]?{...t,items:(t[bW]||[])[ac](t=>!y[aW](e(t[a_]||"")))[aN](ni.map(ai))[au](0,16)}:t)
ni[ab]&&!t[aE](e=>a6===e.kind&&a7===e[b4])&&t[ap]({kind:a6,label:a7,hidden:!0,items:ni.map(ai)}),await ei({lasts:db,fields:Ta[ab]?t[aN]([{kind:a6,label:bG,hidden:!0,items:Ta}]):t})}}else{const e=Me(bC,a_),t=null!=te?"Turn "+te:e?e[a_]:"Not yet run"
let a,s,i,r
if(_s>=0){const[e,t,o]=Ln[_s]
ti={name:e,day:t,days_remaining:n(0,t-p),place:o?C(o):null,causes:R(Gn[_s])}
const l=o&&!(Rn.has(e)&&!J)
a=e,s=ti[dp],i=ee||(mt?l?bK+t+". It waits for the crew at "+C(o)+(Zt&&Ln[_s][3]?bM:" until that day, then check its causes."):bK+t+". It happens when its causes hold, not by date.":bK+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Gn[_s]},fields:[{kind:a_,label:c2,text:ck+t}]}]}else a=fa||pa?"Reading the calendar":"None left in the calendar",s=0,i=ee||(fa||pa?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:db,fields:[{kind:a_,label:cA,text:I(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aP},{kind:a_,label:"Timing",text:I(i,160)},{kind:b5,label:"Canon event file",each:[{kind:a_,label:c2,text:"Unknown"}],entries:e},{kind:a_,label:bC,text:I(t,160)},{kind:a6,label:a7,hidden:!0,items:["scan: "+ua,"ahead: "+ha,"start: "+It][aN](la.map(e=>cm+e))[aN](ni)[au](0,16).map(ai)},...Ya[bZ]?[{kind:a6,label:cw,hidden:!0,items:[...Ya][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Ta[ab]?[{kind:a6,label:bG,hidden:!0,items:Ta}]:[]]})
try{await ei(o(r))}catch(e){await ei(o(r.map(e=>({...e,ref:{name:e.ref[aX]}}))))}}const si=jt.map(e=>c3+e),ii=(e,t,n,a="; ")=>e[ab]&&si[ap](t+e[bp](a)+n)
tt[bZ]&&si[ap]("An event went another way. Run Other Ships with moved [{name, place, text}] for each of "+[...tt][bp](bJ)+" and anyone else whose place it changed."),nt[ab]&&si[ap]("Run Next Canon Event with instead: "+JSON[av](nt)+bM+$),Ns[ab]&&si[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),ln[ab]&&si[ap](c3+ln.map(e=>e[bX]+(e[aT]?" cannot happen off-screen: "+e[aT]+". Rule it diverged unless played.":un.has(e[bX])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[dj][0]?b_+I(e[dj][0],210)[aF](/[^.…]$/,"$&."):""))[bp](b_)),ii(He,"Not changed: ",". A settled canon event keeps its ruling."),ii(Ge,"No World Event file is called: ",". Use the exact names given.")
const ri=e=>Aa[ac](t=>"era"===t.kind===e).map(e=>e.form)[ac]((e,t,n)=>n.lastIndexOf(e)===t),oi=ri(!0),li=ri(!1)
ii(oi,"New lasting looks opened: ",". Run Transform with the character and that form when they are in a scene.",bJ),ii(li,"Forms now Ready: ",bM,bJ)
for(const e of Aa)e.tier&&si[ap](e.form+": mastery Tier "+e.tier+" is on the sheet already.")
if(vs&&si[ap]("A new year began: it is now "+vs+bM),ii(cs,"The world changed: ",". Tell the player only what their character would hear."),ii(Xa,"Canon items changed hands: ",bM),cn[bZ]&&si[ap](cn[bZ]+" canon event(s) wait for the next run."),ii(za,"If it took place in play, name it in happened: ",bM),Qt[bZ]&&!J&&!H)for(const[e]of Wn)ia[ab]<6&&Qt.has(e)&&Un(e)&&!Xn(e)&&!ia[aE](t=>t[aX]===e)&&ia[ap]({name:e,day:p,tell:1})
if(ia[ab]){const e=ia[ac](e=>e.tell),t=e[ab]
si[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:ia).map(e=>e[aX])[bp]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ii(Sa,"Factions changed: ",bM),ii(Ca,"Danger on this island: ",". Put it in a scene during this stay."),ii(Na,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ii(Ma,"World danger: ",". Use it in news and rumor."),ii(Ea,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Ys?si[ap]("The port check is done. Open rulings wait for the next calendar check."):oa[ab]&&si[ap](oa[ab]+" canon event(s) are due without the crew and need a ruling."),ea[ab]&&!Ys&&si[ap](ea[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),si[ap](H?ea[ab]?"":"Nothing of that stay is open.":ti?"Next: "+ti[aX]+" (canon day "+ti.day+bJ+ti[dp]+" days by the calendar).":pa||fa?"Still reading the calendar.":"No canon event is still to come.")
const ci={reviewed:As[ab]?K:null,instead:As[ac](e=>e[aY]).map(e=>({event:e[aX],outcome:e[aY],updates:e[dc]})),happened:As[ac](e=>ah===e.to).map(e=>e[aX]),diverged:As[ac](e=>aq===e.to&&!e[aY]).map(e=>e[aX])},di=Object[aO]({...ie,...ci})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bV](e)&&!e[ab])).map(([e,t])=>e+by+JSON[av](t))
return{tell_them:si[ac](Boolean)[bp](b_),...ln[ab]?{review:ln}:{},...ne&&{firsts:Ot,say:si},next_call:Ys?Xs:ln[ab]?Hs+" If all rulings must wait, stop without calling again.":Hs||Xs,run_again:zs&&Ws?"Run Next Canon Event again with "+(di[ab]?di[bp](bJ):"no input")+bM:null,next:ti,upcoming:bs,due_now:Js,behind_you:ea[au](0,12),marked:Ue,news:Ns,due_here:ia.map(e=>({name:e[aX],day:e.day})),dangers:Ca[ab]||Na[ab]||Ma[ab]?{here:Ca,at_sea:Na,world:Ma}:null,forms_opened:Aa.map(e=>e.form),items_moved:Xa,world_changes:cs,moved:Sn[au](0,12)}})})
const H=e=>null==e?null:bf==typeof e?e:e[ak]||e[bO]||null,V=(e,t)=>(e?.innate?.[bx]||[])[ac](e=>{return a=t,H((n=e)[bI])===H(a[bI])&&(n[aw]||"")===(a[aw]||"")
var n,a})[bd]((e,t)=>e+(t[bR]||1),0),Z=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[b8]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aN](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>H(t.flaw)===H(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ac](e=>H(e.flaw)===H(t.flaw)&&e[aw]).map(e=>e[aw]))[bZ]<2))(s,e,n))?0:Z(t,Math.max(1,n[bR]||1),0)}
function Y(e,t,s,i){const r=JSON[dq](JSON[av](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bf==typeof t?t:t[ak]]||n[bf==typeof t?t:t[bO]]||null},c=e=>l(i[bI],e),d=e=>l(i[am],e),u=r[bj]||1,f=r[br]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aX],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bj]=h,r[br]=p
const g=e=>{const t=d(e[am])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bI])
if(!e)return null
t+=Z(e,n(1,a[bR]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[am])
return Boolean(t)&&("none"===t.core||t.mode&&am!==t.mode)},_=e=>{const t=d(e[am])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aP==typeof t[co]?t[co]:23)}
if((()=>{for(const e of r[aD]||[]){const t=y(d(e[am]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aD]||[]){const t=g(e)
if(null==t){m[c4][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(_(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const b=25+3*(h-1),k=h+7,$=(r.flaws||[])[bd]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[dA]||[])[bo](e=>H(e.flaw)===H(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),O=()=>{return e=h,(bw===(t=p)?25+7*(e-1):[bH,cp,cq][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},q=()=>(r[bx]||[])[bd]((e,t)=>e+Z(c(t[bI])||{},t[bR],V(r,t)),0),C=(e,t=r[bx])=>(t||[])[bd]((t,a)=>t+((c(a[bI])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bd]((e,t)=>e+t.initial+n(0,a[bR]-1)*t.per_rank,0),0),N=()=>r[aD]||[],M=["strength","agility","mind","spirit","guts"],I={...r[a$]||{}},T=M[bd]((e,t)=>e+(I[t]||0),0)
if(T>b)m[c4][ap]("attributes over budget ("+T+"/"+b+"): unchanged")
else if(T>0){const e={}
for(const t of M)e[t]=(I[t]||0)/T
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*b)))
let t=b-M[bd]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*b-I[n]-(e[t]*b-I[t])||M[aQ](t)-M[aQ](n)),I[n[0]]++,t--}r[a$]=I}for(let e=!0;e;){e=!1
const t=(r[bx]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bR]-e.k[bR]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bI])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[bR]+V(r,n)+1>K(t,h)||(t[b8]||0)<=0||O()-q()<t[b8]||(n[bR]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bw===t?l+2+(e-1):[bH,"swarm",cq][ad](t)?6+2*s+3*i+3*r+4*o:cp===t?3+s+2*n(0,e-5):l})(h,p)+C("technique_points")-N()[bd]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),E=()=>N()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),A=(e,t)=>e[aA]+1<=_(e)&&w(e)+1<=t
for(;;){const e=E()[ac](e=>w(e)<h&&A(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||N()[aQ](e)-N()[aQ](t)),e[0][aA]++}const F=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&A(t,h+3)&&(t[aA]++,e=!0)}for(const e of N()[ac](e=>e[aB]>0&&null!=w(e)))for(;A(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c4][ap]("technique points overspent before build-up ("+D()+cB)
for(const e of N()){const t=w(e)
null!=t&&t>h+3&&m[c4][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>C(t)-C(t,e[bx]||[]),R=r[a$]||{},L=cp===p?15:Math.ceil((50+5*R.strength+10*R.guts+10*h+(z[dB]||0)+W(dB))*(bw===p?2:[bH,cq][ad](p)?.5:1))+S("healthBonus"),B=(8+2*R.spirit+2*R.mind+4*h+(z[bb]||0)+W(bb))*(bw===p?2:1)+S("staminaBonus")
return aP==typeof e.hp&&(r.hp=L),aP==typeof e[bc]&&(r[bc]=B),m.attributes_left=b-M[bd]((e,t)=>e+((r[a$]||{})[t]||0),0),m.skill_left=O()-q(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-N()[ac](e=>e[aB]>0)[ab]),m.max_hp=L,m[bb]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bO]))[ac](Boolean),n=t(e[aD],am),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bE]((e,t)=>{e&&(i[am][n[t]]=e)})
const r=a[aU](e=>e&&"boost"===e.core?t(e.skill_grants,bI):[]),o=[...s(t(e[bx],bI)[aN](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bE]((e,t)=>{e&&(i[bI][o[t]]=e)}),i}
