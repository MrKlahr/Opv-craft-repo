// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="$name",ah="resolved",aj="character",ak="referenceId",al="primaryFaction",am="technique",ao="change",ap="diverged",aq="push",ar="faction",au="slice",av="stringify",aw="specialization",ax="status",ay="location",az="$referenceId",aA="core_power",aB="ultimate_slot",aC="joins_faction",aD="techniques",aE="some",aF="replace",aG="update",aH="start_day",aI="people",aJ="goes_to",aK="accessories",aL="toLowerCase",aM="startsWith",aN="concat",aO="entries",aP="number",aQ="indexOf",aR="available",aS="threat_rank",aT="cannot_be_there",aU="flatMap",aV="last_fired_day",aW="test",aX="name",aY="result",aZ="delete",a$=". Run Do First for the exact update().",a_="attributes",a0="text",a1="inventory",a2="values",a3="next_occurrence",a4="captured",a5="equipped",a6="max_stamina",a7="stamina",a8="reduce",a9="string",bb="factionTies",bc="fileTypeSlug",bd="advancement_history",bf="level",bg="list",bh="spend: ",bi="trackers",bj="findIndex",bk="find",bl="join",bm="chg: ",bo="npc_type",bp="paradise",bq="Calendar",br="sources",bu="master",bv="skills",bw=": ",bx="headline",by="quantity",bz="Story moves",bA="Last world update turn",bB="dead",bC="forEach",bD="uncertain",bE="Dangers",bF="soldier",bG="skill",bH=", ",bI="Canon day ",bJ="place",bK=".",bL="item",bM="slug",bN="remembered",bO="rank",bP="active",bQ="source",bR="disbanded",bS="split",bT="items",bU="fields",bV="relationships",bW="size",bX="Next canon event",bY=" ",bZ="Not established",b$="event",b_="world_changes_applied",b0="moves",b1="resource_devil_fruits",b2="records",b3="Player faction",b4="keys",b5="upgrade_cost",b6="toUpperCase",b7="isArray",b8="open",b9="faction_falls",cb="cactus-island",cc="marks",cd="$slug",cf="isPlayer",cg="label",ch=" at ",cj="Day ",ck=" (",cl="wait: ",cm="maximum_core_power",co="flunky",cp="summon",cq="causes",cr="Sail voyage",cu="situation",cv="Items moved",cw="|",cx="remembered_older",cy="file",cz="Event",cA=")",cB="grand line",cC="grows",cD=" → ",cE="not_formed",cF="obligation",cG="gains_item",cH="off: ",cI="mem: ",cJ="currentState",cK="travel",cL="Quest log",cM="island",cN="new world",cO="east-blue",cP="Where now",cQ="played",cR="conflicts",cS="person",cT="Character",cU="scheduled",cV="current",cW="history",cX="alternate",cY="scale",cZ="due",c$="until",c_="threat_level",c0="rank_held",c1="edition",c2="Canon day",c3="GM only. ",c4="refused",c5="-",c6="content",c7="start",c8="Location",c9="Deckhand",db="game",dc="updates",dd="instead",df="defeated",dg="threatLevel",dh="faction_status",dj="changed",dk=" is now ",dl="civilian",dm="go: ",dp="days_remaining",dq="parse",dr="is dead",du="Dormant",dv="ended_by",dw="source_mastery",dx="offhand",dy="other_faction",dz="replaces",dA="flaw_files",dB="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,bY).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON[dq](JSON[av](a))},f=(game,e)=>u(game,cc,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[cc]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,cc,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aU](e=>String(e)[bS](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[aW](e),weight:t[a8]((e,t)=>e+Math.abs(t[2]),p[aW](e)&&!/^Day \d+: fought /[aW](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a0])[bl]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aQ](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cw+s)[ab]>160?(n[aq](e+a),a=s):a=a?a+cw+s:s
return a&&n[aq](e+a),n},y=/^(chg|spend|mem|go|off): /,v=(t,n)=>JSON[dq](new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),_="Next canon event",b="what changed",k="travels with the player",$=" Write what happened in outcome.",x=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,S={Igaram:"Mr. 8"},j=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=e=>e&&(e[ak]||e[az]),q=e=>e&&(e[bM]||e[cd])||"",C=t=>e(t||"")[bS](c5).map(e=>e[au](0,1)[b6]()+e[au](1))[bl](bY),N=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[aW](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[aW](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[aW](t)?t[aF](/#[0-9a-f]+$/i,"")[bS](c5)[ac](Boolean).map(e=>e[0][b6]()+e[au](1))[bl](bY):e},M=(e,t)=>{const n=String(e??"")[aF](/\s+/g,bY).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},I=M,T=["place","island","sea","world"]
function D(e,t,n){const a="["+(T[ad](n)?n:bJ)+"] "+String(t??"")[aF](/\s+/g,bY).trim()[au](0,180),s=(e[bN]||[])[au](),i=(e[cx]||[])[au]()
if(s[aN](i)[aE](e=>String(e)[aL]()===a[aL]()))return null
for(s[aq](a);s[ab]>8;)i[aq](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function A(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e[c6]||""))
return E=t?JSON[dq](t[1]):{},E}const F=e=>String(e??"")[aL]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c5)[aF](/^-|-$/g,""),z=e=>{const t=F(e)
return E[t]||t},W=F,R=e=>e&&Array[b7](e[cq])&&e[cq][ab]?e[cq].map(e=>({condition:e.condition||"",status:e[ax]||"intact",evidence:e.evidence||""})):void 0
function L(e,t,n){const a=z(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aM](n+c5)||a[ad](c5+n)||n[aM](a+c5))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[aq]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[bk](t=>e[au](t[c7],t.last+1)[aE](e=>/arriv/i[aW](e[0])))||r[0]||i[i[ab]-1]}const B=async(game,e,t)=>{const n=await game.files("Lore").get("Script Data - Ranks"),a=/```json\s*([\s\S]*?)```/.exec(n?.[c6]||"")
return a&&JSON[dq](a[1]).ladders[aE](n=>{const a=n.rungs.map(e=>e[0]),s=a[aQ](t)
return s>=0&&a[aQ](e)>=s})},J=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,P=e=>[e[al],e[ar]][aN](e[bb]||[])[aE](e=>J[aW](e?.[bM]||(a9==typeof e?e[bS]("#")[0]:""))),U=e=>e&&e[cd]&&e[az]?e[cd]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bl](""))[bl]("")}(e[az])[au](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[a2](t||0)[aE](e=>null!=e))return a
const s=JSON[av](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bK+i,o=game.currentTurn,l=await d(game,!0),c=l[cc]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h=a.next_call,p=!h||RegExp("run"+e,"i")[aW](h[aF](/\W/g,"")),m=p?"Nothing more. Write the story.":"Same answer. "+h
if(u[e]===r+"!")throw new Error(m)
return await l[aG]({marks:{...l[cc],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:m,next_call:p?null:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:T,island:F,leaving:J,left:H,happened:V,diverged:Z,reviewed:K,instead:Q,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:p??m,island:F,saga:T,leaving:J,left:H,world_update_turn:te},re=[...Object[a2]({...ie,today:p}),m,V,Z,Q,K].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[az]||e[ak]
if(s)a.add(s)
else for(const s of Array[b7](e)?e:Object[a2](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[b7](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[bW]}
game={currentState:e[cJ],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bJ]?.[cy]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=v(e[c6],"json"),i=v(e[c6],"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bT][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[bW]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||a9==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=Object[a2](r).flat().map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aI][bk](e=>e[cf]),n=G[t?.[cy]?.[ak]]
if(!n||e[cK]||e[bi][aE](e=>"Valor combat"===e[aX]))return null
const[a,s,i,r=c8]=n,o=(t,n)=>e[bi][bk](e=>e[aX]===t)?.[bU][bk](e=>e[cg]===n),l="Set the opening in "+a+ch+s+" with "+i+a$,c=o("Do first","Now")?.[a0],d="Place "+t[aX]+ch+s+" in "+a+a$,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bJ]?.[cy]?.[ak]
if(!u&&(game.currentTurn>1||!o(cL,"Main quest")?.[bT]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a0]&&(!e.state||b8===e.state))))return null
if("Not set"!==o(cL,"Current season")?.[a0]||"No season planned."!==o("Episode","Question")?.[a0]||bZ!==o(bX,cz)?.[a0])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bJ]?.[cy]?.[ak]!==h[az]
if(p&&!f)return null
const m=e[aI][bk](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cy]?.[ak]),g=c9===i?null:await game.files("Character").get(i)
if(!g&&c9!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bK}
const w=e[aI][aE](e=>g?e[cy]?.[ak]===g[az]:e[aX]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],_=(e,t,n)=>v[aq]({id:"current-state",op:e,field:t,value:n})
m&&_("remove",aI,m[aX]),p&&_("set",bJ,U(h)),!p&&w||_("add",aI,{...g?{id:U(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&_("set","people["+t[aX]+"].position",s)
const b=y?d:l
return c!==b&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:db,fields:[{kind:a0,label:"Now",text:b}]}}}),{tell_them:"Open in "+a+ch+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[av]({edits:v})+cA}}(game,fe)
if(he)return he
const pe=!fe[cK]&&fe[bi][bk](e=>"Sail confirmation"===e[aX]),me=pe?.[bU]?.[0]?.[a0],ge=/^Starting /[aW](me)
if(pe&&!ge&&(J||H||(V||[])[aE](e=>/departure from/i[aW](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(J||V||Z||Q||K)&&await(game=>u(game,"jobs",cr))(game),ye=we?.departure&&!we.started
ye&&(ie[cM]=F=we.port||F,ie.leaving=J=!0),J&&(ee=null)
const ve=fe[bJ]?.[aX]||"",_e=fe[cK]?.from
F=N(F),o[aE](e=>e[2]&&e[2]===z(F||ve||_e))||await A(game)
const be=fe[bi],ke=/\d+/.exec(p??m??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[cg]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=p=t(ke[0]),ee&&(ee=M(ee,150))
const $e=e=>z(N(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aM](t+c5)||t[aM](e+c5)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aM](t[2]+c5))
F||=[J&&_e,ve,!ve&&_e][bk](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=be[bk](e=>"On Ship"===e[aX]),Oe=je?.[bU][bk](e=>b2===e.kind&&"Current Sea"===e[cg]),qe=e(Oe?.[aO]?.[0]?.ref?.[aX]||""),Ce=qe[aL]()
if(!H&&T){const e=Ce[ad](cN),t=e||Ce[ad](cB)||Ce[ad](bp),n=(e,t,n)=>new Error("The crew is in "+qe+bw+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cO===T&&t)throw n("the East Blue saga",bp,cO)
if(/^(paradise|water-7|thriller-bark|summit-war)$/[aW](T)&&e)throw n(T,"fish-man-island",T)}if(!T&&F){let e=1e9
for(const t in r)for(const n of r[t])Se($e(F),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),T=t)}const Ne=be[bk](e=>bX===e[aX]),Me=(e,t=bg)=>Ne?.[bU][bk](n=>n.kind===t&&n[cg]===e),Ie=t=>(t?.[bT]||[]).map(t=>e(t[a0]||"")),Te=Ie(Me(bq)),De=e=>Te[ac](t=>t[aM](e))[aU](t=>t[au](e[ab])[bS](cw))[ac](Boolean),Ee=s(De(bm)),Ae=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(b9===t[ao]&&i===a+"-pirates"&&t[ar]?.[bM]===i&&e[aH]===n||t[aj]?.[bM]===a&&(aC===t[ao]&&t[ar]?.[bM]===s||aJ===t[ao]&&"crew"===t.to)))),Fe=e=>Ae(e)[ac](t=>ap===ut(e)?Jt[e[ag]]&&cC===t[ao]&&!x[aW](t[aj]?.[bM]):aJ!==t[ao]),ze=[],We=t=>![b,""][ad](e(t.outcome||"")[aL]()[aF](/^\s+|[\s.!?]+$/g,"")),Re=(Q||[])[ac](e=>e[b$]),Le=s(Re[ac](e=>!We(e)).map(e=>e[b$])),Be=[...Re[ac](We).map(e=>({name:e[b$],to:ap,result:I(e.outcome,400),updates:e[dc]||[]})),...(V||[]).map(e=>({name:e,to:ah})),...(Z||[]).map(e=>({name:e,to:ap}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[av]({stay:{island:F,leaving:!(!J&&!H)}})})
se-=e.looks,ae-=e.saves}const Je=await f(game,cP)||{},Pe=Je[bB]||{},Ue=e=>o[bj](t=>t[0]===e),Ge=[],He=[],Ve=[],Ze=s(),Ke=new Map,Qe=[],Ye=new Map,Xe=new Map,et=s(),tt=s(),nt=s(),at=[],st=async e=>{const t=[...s(e[ac](e=>!Xe.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bC]((t,n)=>Xe.set(t,e[n]||null))}return e.map(e=>Xe.get(e)||null)},it=e=>e?.[cq]?.[aE](e=>e[ax]&&"intact"!==e[ax]),rt=[],ot=[]
let lt=0
const ct=e=>game.files("Character").get(e),dt=e=>game.files("Faction").get(e),ut=e=>Ke.get(e[ag])||e[ax],ft=e=>/^(sch|act)/[aW](ut(e)),ht=async(e,t)=>{await e[aG]({status:ah,last_fired_day:t}),lt++,Ke.set(e[ag],ah),Ye.set(e[ag],t),et.add(e[ag])},pt=async(e,t)=>et[bW]>=16||lt>=(ta?14:21)?(ea[aq](e[ag]),!1):await xn(e,t,!1,ta?37:25)&&!await ht(e,t),mt=(e=>e[aI][ac](e=>e[cf]).map(e=>({name:e[aX],referenceId:O(e[cy]),player:1}))[aN](e[bi][ac](e=>"Party"===e[aX])[aU](e=>e[bU]||[])[ac](e=>b2===e.kind&&b3!==e[cg])[aU](e=>(e[aO]||[]).map(e=>e.ref)[ac](Boolean))))(fe),gt=mt.map(e=>e[aX])[ac](Boolean),wt=gt[aE](e=>x[aW](e)),yt=(e,t)=>{const n=O(e)||O(e?.[cy])
return n?n===O(t):W(e?.[aX])===t[bM]},vt=fe[bi][aU](e=>/^(Split Party|Guests aboard)$/[aW](e[aX])&&e[bU]||[])[aU](e=>e[aO]||[]).map(e=>e.ref)[ac](Boolean),_t=e=>[...mt,...vt][aE](t=>yt(t,e)),bt=fe[bi][bk](e=>"Party"===e[aX])?.[bU]?.[bk](e=>b3===e[cg])?.[aO]?.[0]?.ref,kt=bt&&!/^straw hat/i[aW](bt[aX])?await dt(O(bt)||O(bt[cy])||bt[aX]):null,$t=kt?.treasury_closed&&!fe[aI][aE](e=>e[cf]&&e[cy]&&O(e[cy])===O(kt.boss)),xt=e=>kt&&!$t&&e?.[al]&&yt(bt,e[al]),St=Je[cQ]=[...s([...Je[cQ]||[],...!ne&&V||[]])][au](-12)
St[ab]||delete Je[cQ]
const jt=(e,t,n)=>Pe[e]||[t?.vital_status,t?.[af]][ad](bB)?dr:/^(captured|neutralized)$/[aW](t?.[af])&&t[af]!==i.base[O(n)]?.[2]?"is "+t[af]:n&&(_t(n)||xt(t))?k:"",Ot=(e,t)=>{const n=t&&!vn(e)[aE](e=>O(e)===O(t))&&jt(t[ag],t,t)
return dr!==n&&St[ad](e[ag])?"":n},qt=[],Ct=[]
for(const e of Le)qt[aq]("Not ruled: "+e+bK+$)
const Nt=Me(cz,a0)?.[a0],Mt=e=>Te[bk](t=>t[aM](e+bw))?.[au](e[ab]+2),It=Mt(c7),Tt=!Ne||!Nt||bZ===Nt,Dt=/^\d+$/[aW](It)?t(It):Tt?p:0,Et=F||ve||_e||"",At=e=>{const t=z(e)
return"arlong-park"===t?"conomi-archipelago":t},Ft=e=>At(o[Ue(e[ag])]?.[2]||e[ay]?.[bM]||e[ay]?.[cd]||e[ay]?.[aX]||(a9==typeof e[ay]?e[ay]:"")),zt=[Et,ve][ac](Boolean).map(At),Wt=e=>zt[aE](t=>xe(t,e)),Rt=JSON[av](Je),Lt=Je.states||{},Bt=Je.review||{},Jt=Je[dd]||{},Pt=s([...fe[aI].map(e=>e[cy]),...mt].map(O)[ac](Boolean)),Ut=e=>Pt.has(O(e))||gt[aE](t=>W(t)===(e[cd]||e[bM])),Gt=e=>(i.needs[Ue(e)]||[]).map(e=>o[e][0]),Ht=Je[cR]||{},Vt=e=>{at[aq]({event:e[ag],outcome:b}),(Je.how||=[])[aq](e[ag])},Zt=e=>{sn.add(e),ln()},Kt=e=>{sn.has(e)||(qt[aq]("Missing World Event: "+e),Zt(e))},Qt=e=>sn.has(e[ag])||Yt&&"*"!==(o[Ue(e[ag])]?.[3]||"*")||Wt(Ft(e)),Yt=Je.hat,Xt=Je.freed,en=s(),tn=s(),nn=e=>e[1]<=p&&e[1]>=Dt
if(delete Je.freed,Yt){const e=async e=>(await st(e[ac](e=>e[1]>=Dt).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[aW](e?.[ax]))
for(const t of Je[b8]||[]){const n=o[ac](e=>e[3]===t&&nn(e))
if(await e(n))for(const e of n)en.add(e[0])}for(const t of o)"*"===t[3]&&nn(t)&&!await e(Gt(t[0]).map(e=>o[Ue(e)]))&&tn.add(t[0])}const an=e=>{const t=Yt&&o[Ue(e)]
return!!t?.[3]&&nn(t)&&!en.has(e)&&!tn.has(e)}
for(const e of Object[b4](Bt))an(e)&&delete Bt[e]
const sn=s((Je.local||[])[ac](e=>!an(e))),rn=Je.passengers||{},on=s(),ln=()=>{on.clear()
for(const e of Object[b4](Bt))on.add(e)
for(let e=-1;e!==on[bW];){e=on[bW]
for(const[e,t]of Object[aO](i.needs))!an(o[e][0])&&t[aE](e=>sn.has(o[e][0])||on.has(o[e][0]))&&on.add(o[e][0])}}
ln()
const cn=new Map,dn=new Map,un=[],fn=s(),hn=s(),pn=new Map
let mn=!1
const gn=e=>rt[aE](t=>t[aX]===e&&ah===t.to)?2:et.has(e)?1:0,wn=()=>i[bT][aE](([e])=>2===gn(e)&&et.has(e)),yn=e=>O(e)&&aj===e[bc],vn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](yn).map(e=>[O(e),e]))[a2]()],_n=async(e,t)=>{t<40&&wn()&&(t=52)
const n=o[Ue(e[ag])],a=new Map,s=new Map,r=i.outcomes[e[ag]]||{}
for(const t of[...vn(e),...(e.cast||[])[ac](e=>r[e[bM]]),...Ae(e)[aU](e=>bO===e[ao]?[]:[e[aj],e[cS]])])yn(t)&&a.set(O(t),t)
for(const t of[n?.[2],...Ae(e).map(e=>W(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:ay})}ay===e[ay]?.[bc]&&s.set(O(e[ay]),e[ay])
const l=[...a[b4](),...s[b4]()]
if(!ue(t+l[ac](e=>!cn.has(e))[ab])||le())return null
for(const[e,t]of[[cT,a],[c8,s]]){const n=[...t[a2]()][ac](e=>!cn.has(O(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>cn.set(O(n[t]),e))}return l.map(e=>[cn.get(e),s.has(e),e,(a.get(e)||s.get(e))[bM]])},bn=e=>/ - (Departure|Straw Hats depart) /[aW](e),kn=(e,t)=>{const n=be[bk](e=>"Split Party"===e[aX])?.[bU][aU](e=>e[aO]||[])[ac](e=>!e[bU]?.[aE](e=>"Whereabouts & Task"===e[cg]&&/^with the party/i[aW](e[a0]))),a=vn(e)[ac](e=>x[aW](e?.[bM])),s=e=>mt[aE](t=>yt(t,e)),i=t&&a[aE](s)
return a.map(e=>[O(e),s(e)||!!i&&fe[aI][aE](t=>"ally"===t.side&&yt(t,e)),!!n?.[aE](t=>yt(t.ref,e))])},$n=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),xn=async(e,t,n,a,s,r,c=0)=>{const d=e[ag],u=Ue(d),f=Gt(d),h=n&&!t&&!r&&!Bt[d],m=h||r?.late?[]:f[ac](e=>sn.has(e)||on.has(e)),g=e=>(n&&(Ct[aq](...e),qt[aq](d+" waits. Rule first on "+e[bl](" and ")+bK)),!1)
if(m[ab])return g(m)
if(c&&e[aH]>p)return qt[aq](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>fn.has(e)))return fn.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Xe.has(e))[ab]))return fn.add(d),!1
for(const[e,t]of(await st(f))[aO]()){if(!t)return Kt(f[e]),!1
if(!Ke.has(t[ag])&&!an(t[ag])&&[cU,bP][ad](t[ax])&&!await xn(t,null,!1,a,!1,null,c+1))return fn.has(t[ag])?(fn.add(d),!1):g([t[ag]])}}if(c>1&&e[aH]<Dt&&!it(e)&&!f[aE](e=>Jt[e]))return!0
const y=bn(d)
let v
if(y&&(v=kn(e,n),t&&(n||s||e[aH]>=Dt)&&$n(v)))return qt[aq](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Zt(d),!!s
const _=Je[bD]?.[ad](d)?f[ac](e=>!Xe.has(e)):[]
if(!ue(a+_[ab]))return s||fn.add(d),!1
await st(_)
const b=await _n(e,a)
if(!b)return s||fn.add(d),!1
const $=f[ac](e=>Jt[e]||ap===(Ke.get(e)||Xe.get(e)?.[ax])).map(e=>e+cD+(Jt[e]||"did not happen"))
y&&(n&&t||Bt[d])&&(e[aH]>p||Wt(Ft(e)))&&$[aq]((e[aH]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const S=[],j=[],q={people:[],places:[],names:{}},N=Ae(e),M=fe[bJ]?.[aX],T={people:[],places:[],names:{}},D=o[u]?.[2],E=M&&D&&!en.has(d)&&!xe($e(M),$e(D))
for(const[a,c,f,h]of b){const m=i.base[f],g=vn(e)[aE](e=>O(e)===f)
if(!a||!m){!a&&g||$[aq](h+" needs a live record check")
continue}const w=c?cJ:cu,y=a[w]||"",v=l(y),_=Lt[f],b=[],A=v!==(_?_[0]:m[0]),F=!c&&jt(a[ag],a,a),z=!c&&Ot(e,a),W=A&&!c&&!s&&(Je.noted?.[f]?.[0]!==v||Je.noted[f][1]===u)&&!x[aW](a[cd]);(W||z&&N[aE](e=>aJ===e[ao]&&O(e[aj])===f))&&(q[aI][aq](f),q.names[f]=a[ag],W&&((Je.noted||={})[f]=[v,u]))
const R=s||c||g&&F!==k&&(F||E&&Ut(a))
!c&&E&&Ut(a)&&(n||e[aH]>=p||!gt[ad](a[ag]))&&b[aq]("Here in "+M+", away from "+C(D)),A&&b[aq](y||w+" cleared"),s&&Je.at[f]?.[1]>u&&b[aq]("Later confirmed stop at "+Je.at[f][0]),(a[af]||aR)!==(_?.[2]||m[2])&&b[aq](a[af]||aR),R&&b[ab]&&!s&&(c?T.places[aq](h):(T[aI][aq](f),T.names[f]=a[ag])),l(a.notes)!==m[1]&&b[aq](a.notes||"Notes cleared"),(a[al]?.[bM]||"")!==(_?.[3]??m[3])&&b[aq](a[al]?.[bM]||"faction changed")
const L=c?[...a[cx]||[],...a[bN]||[],a.placeMemoryState]:(a[bV]||[])[aU](e=>[e[cV],...e[cW]||[],...e.told||[]])
for(const e of L.reverse())!e||m[ad](l(e))||Je.printed?.[ad](l(e))||b[aq](e)
R&&b[ab]&&$[aq](a[ag]+" — "+b[bl](" / "))
const B=N[bk](e=>O(e[aj])===f&&aJ===e[ao]&&/^with /[aW](e.to))
B&&n&&t&&M&&D&&!E&&!b[ab]&&Ut(a)&&!gt[ad](a[ag])&&j[aq]([f,[B.to,u]])
const J=mt[aE](e=>yt(e,{referenceId:f,slug:a[cd]}))
if(!t&&!r||A||z||!c&&(Ut(a)&&(!r||J)||Pe[a[ag]])||_&&_[1]>=u||(t||p)<=Je.joinDay?.[f]||s&&(_||b[ab]))continue
const P=N[ac](e=>O(e[aj])===f),U=P[bk](e=>[bB,df,a4][ad](e[ao])),G=P[bk](e=>aJ===e[ao])?.to,H=P[bk](e=>aC===e[ao])
let V=i.outcomes[d]?.[h]
U&&(V=U[ao]+(U.whereabouts?". "+U.whereabouts:bK))
const Z=c&&(f===O(e[ay])||h===o[u]?.[2])
!V&&Z&&(V=e[bx]),!V&&G&&(V="crew"===G?"Travels with the Straw Hats.":"gone"===G?"Out of reach.":/^with |^At sea:/[aW](G)?"Travels "+G[aF](/^At sea: /,"at sea in ")+bK:"At "+G+bK),!V&&H&&(V="Now with the "+C(H[ar][bM])+bK)
const K=r?.[dc][bk](e=>e[aX]===a[ag])?.[a0],Q=r&&!K
r&&(V=K||(Z||P[ab]&&!J&&RegExp("(?<!\\p{L})"+a[ag]+"(?!\\p{L})","u")[aW](r[aY]))&&r[aY]),V&&S[aq]({f:a,id:f,field:w,i:Q?Math.min(u,o[ac](e=>e[1]<=p)[ab]-1):u,alternate:!!K,text:I((r?.late?"":cj+(t||p)+(U&&!r?bw:". "))+(Q?V:V[bS](/\s+/)[au](0,48)[bl](bY)),480)})}if(s&&$[ab])return qt[aq](d+". Check the live records. "+I($[bl](" / "),340)),!0
const A=Qt(e),F=vn(e),z=[],W=F.map(t=>{const n=cn.get(O(t)),a=n?.[ag]||t[bM],s=n&&e[aH]>=Dt?jt(a,n,t):""
return!s||A&&s==k||z[aq](a+bY+s),a+ck+(n?s||"free":"broken link")+"): "+I(n?.[cu],140)}),R=A&&F[aE](_t),L=z[bl]("; ")
if(!s&&!r?.late&&($[ab]||L||Bt[d])){if(T[aI][ab]||T.places[ab]?Ht[d]=T:delete Ht[d],h)return!0
const t=[...f,...(e[cq]||[]).map(e=>e.condition+ck+e[ax]+cA)],a=l(JSON[av]([d,$,t,e.description,N,L,...v||[]]))
if(!n||Bt[d]!==a||!K?.[ad](a)){if(n||Bt[d]!==a||(mn||Le.has(d))&&!un[aE](e=>e[b$]===d)){if(un[ab]>=3)return n&&fn.add(d),!1
delete Bt[d],un[aq]({event:d,reviewed:a,proposed:I(e.description,320),people:W[au](0,6),...L&&{cannot_be_there:L},requires:t[au](0,6).map(e=>I(e,220)),changed:$[au](0,6).map(e=>I(e,380))}),Bt[d]=a,ln(),A&&pn.set(d,R)}return!1}}if(c&&(it(e)||e[aH]>=Dt&&Qt(e)))return Zt(d),!1
if(lt+S[ac](e=>!dn.has(e.id))[ab]>20)return fn.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b_])(e)&&!Ee.has(e[ag])&&(w(bm,[...Ee,e[ag]])[ab]>2||(Ee.add(e[ag]),0))))(e))return fn.add(d),!1
if((n&&sn[aZ](d)||Bt[d])&&(delete Bt[d],ln()),h&&q[aI][ab]&&(Ht[d]=q),t&&!s){q[aI][ab]?Ht[d]=q:delete Ht[d]
for(const[e,t]of Object[aO](Ht))Ue(e)<u&&(t[aI]=t[aI][ac](e=>!N[aE](t=>O(t[aj])===e&&[aJ,aC][ad](t[ao]))||(delete t.names[e],!1)),t[aI][ab]||t.places[ab]||delete Ht[e])}if(!$[ab])for(const[e,t]of j)rn[e]=t
hn.add(d)
for(const e of S)(!dn.has(e.id)||dn.get(e.id).i<u&&(e[cX]||!dn.get(e.id)[cX]))&&(dn.has(e.id)||lt++,dn.set(e.id,e))
return!0},Sn=s([...Le,...Be[ac](e=>ah!==e.to).map(e=>e[aX]),...Object[b4](Bt),...Object[b4](Je.ruled||{})]),jn=s(Be[ac](e=>ah===e.to).map(e=>e[aX])),On=async e=>e&&e[aH]<=p&&!it(e)&&!(bn(e[ag])&&$n(kn(e,!0)))&&!!await _n(e,se-39)&&!vn(e)[aE](t=>{const n=cn.get(O(t)),a=n&&jt(n[ag],n,t)
return a&&!(a==k&&Qt(e))})
for(const e of[...jn]){const t=[e]
for(const n of t){const a=Gt(n)[ac](e=>!jn.has(e)&&!t[ad](e)&&(sn.has(e)||on.has(e)))
if(a[aE](e=>Sn.has(e))||(a[ab]||n!==e)&&!await On((await st([n]))[0])){t[ab]=0
break}t[aq](...a)}for(const e of t)jn.has(e)||(jn.add(e),Be[aq]({name:e,to:ah}))}if(Be.sort((e,t)=>Ue(e[aX])-Ue(t[aX])),rt[aq](...Be[au](0,16)),ot[aq](...Be[au](16)),rt[ab]){const e=await st(rt.map(e=>e[aX]))
for(let t=0;t<rt[ab];t++){const n=e[t],a=rt[t]
if(!n){He[aq](a[aX])
continue}if(tt.add(n[ag]),Je.ruled&&delete Je.ruled[n[ag]],Ue(n[ag])<0&&n.world_changes?.[aE](e=>aC===e[ao])){qt[aq]("Use World Update with recruit for "+n[ag]+bK)
continue}if((ah===n[ax]||ap===n[ax])&&n[ax]!==a.to){Ve[aq](n[ag]+" is already "+n[ax])
continue}if(Ke.has(n[ag]))continue
const s=n[ax]===a.to&&a[aY]&&!Jt[n[ag]],i=n[ax]!==a.to||s
if(!i||await xn(n,ah===a.to?p:null,!0,se-39,!1,a[aY]&&{...a,late:s})){if(Ke.set(n[ag],a.to),Xe.set(n[ag],n),Xe.set(a[aX],n),i)if(ah===a.to&&n[bx]?.trim()&&Qe[aq](n),a[aY]&&(Jt[n[ag]]=a[aY]),await n[aG](ah===a.to?{status:ah,last_fired_day:p}:{status:ap,...a[aY]?{resolution_notes:(n.resolution_notes||"")+"\nDay "+p+". "+a[aY]}:{}}),ah===a.to?(Ye.set(n[ag],p),et.add(n[ag])):Ze.add(n[ag]),lt++,Ge[aq](n[ag]+bw+a.to),a[aY]){const e=[...vn(n),...Ae(n)[ac](e=>aJ===e[ao]).map(e=>e[aj])].map(e=>cn.get(O(e))?.[ag])[aN]((a[aY].match(new RegExp(x[bQ]+"(?! (?:family|house))","gi"))||[]).map(e=>e[0][b6]()+e[au](1)[aL]()))
for(const t of e)!t||gt[ad](t)||fe[aI][aE](e=>e[cf]&&e[aX]===t)||[...dn[a2]()][aE](e=>e[cX]&&e.f[ag]===t)||nt.add(t)}else ap===a.to&&Qt(n)&&Vt(n)}else a[aY]&&((Je.ruled||={})[n[ag]]={outcome:a[aY],updates:a[dc]}),fn.has(n[ag])&&ze[aq](a)}}if(Le[bW])for(const e of await st([...Le][au](0,3)))/^(scheduled|active)$/[aW](e?.[ax])&&await xn(e,null,!1,50)
const qn=[],Cn=T?r[T]:null
let Nn=null
if(wt&&Cn){const e=Cn[bj](e=>e[1]>=p),t=e<0?Cn[ab]:e
Nn=L(Cn,Et,n(0,t-(J?1:0)))
const a=ve?L(Cn,ve,n(0,t)):null
J||null==te||!F||!Nn||a&&a[c7]===Nn[c7]||(J=!0,Nn=L(Cn,Et,n(0,t-1)))}const Mn=Mt("scan")
let In=Mn&&!Xt?n(0,Ue(Mn)):0
"end"!==Mn||Xt||(In=o[ab])
for(const e of Je.wait||[])!on.has(e)&&!sn.has(e)&&!an(e)&&Ue(e)>=0&&(!Je[bD]?.[ad](e)||o[Ue(e)][1]<=p&&!Te[ad](cl+e))&&(In=a(In,Ue(e)))
const Tn=[...s([...Te[ac](e=>e[aM](cl)).map(e=>e[au](6)),...sn])][ac](e=>Ue(e)>=0&&!an(e)),Dn=[]
let En=In
for(;En<o[ab]&&o[En][1]<=p&&Dn[ab]<(wn()||Je.thin?7:16);En++)an(o[En][0])||Dn[aq](o[En])
for(const e of o)tn.has(e[0])&&!Dn[ad](e)&&Dn[aq](e)
const An=o[bj](e=>e[1]>p),Fn=Mt("ahead"),zn=Fn?Ue(Fn):-1,Wn=An<0?-1:n(An,zn>=0&&o[zn][1]>p?zn:An)
let Rn=Wn<0?[]:o[au](Wn,Wn+8)
const Ln=Tn.map(e=>o[Ue(e)]),Bn=[...o[ac](e=>en.has(e[0])),...Nn?Cn[au](Nn[c7],Nn.last+1)[ac](e=>!an(e[0])&&!en.has(e[0])):[]],Jn=s(Bn.map(e=>e[0]))
for(const e of Ze)delete Bt[e],sn[aZ](e)
ln()
const Pn=[...new Map([...Ln,...Dn,...Rn,...Bn].map(e=>[e[0],e]))[a2]()],Un=Pn.map(e=>e[0]),Gn=Un[ab]?await st(Un):[],Hn=new Map(Un.map((e,t)=>[e,Gn[t]])),Vn=e=>{const t=Hn.get(e)
return t&&ft(t)}
for(let e=1;e<(Je.thin?1:3)&&Wn>=0&&!(Rn[ac](e=>Vn(e[0]))[ab]>=5);e++){const e=o[au](Wn+Rn[ab],Wn+Rn[ab]+8)
if(!e[ab])break
const t=await st(e.map(e=>e[0]))
e[bC]((e,n)=>Hn.set(e[0],t[n])),Rn=Rn[aN](e)
for(const t of e)Pn[ad](t)||Pn[aq](t)}Pn.sort((e,t)=>Ue(e[0])-Ue(t[0]))
const Zn=Pn.map(e=>Hn.get(e[0])),Kn=e=>Vn(Pn[e]?.[0]),Qn=[cb,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](W(ve))?ve:Et,Yn=cb===W(Qn),Xn=i[bT][ac](([e,t])=>!an(e)&&t<=p||Xe.has(e)).map(e=>e[0])
await st([...Ee,...Xn])
const ea=[],ta=wt&&!H&&!Yn&&Pn[aE](([e],t)=>Kn(t)&&Jn.has(e)&&/ - Arrival (at|in) /[aW](e))
for(let e=0;e<Pn[ab];e++){const t=Zn[e],[n,a]=Pn[e]
if(!t&&a<=p&&Kt(n),ap===t?.[ax]&&!Jt[n]&&!Je.how?.[ad](n)&&a>=Dt&&Qt(t)&&(Vt(t),sn[aZ](n)),Kn(e)&&!fn.has(n)&&!on.has(n))if(a<=p&&it(t))await xn(t,null,!1,25)&&Zt(n)
else if(a<Dt&&!Jn.has(n)&&!sn.has(n))await pt(t,a)
else if(wt&&!H&&!Yn&&Jn.has(n)&&/ - Arrival (at|in) /[aW](n)){if(!await xn(t,p,!1,25))continue
await ht(t,p),Ge[aq](t[ag]+": resolved (the crew reached it)")}else(a<=p||(J||H)&&Jn.has(n))&&await xn(t,null,!1,25)&&a<=p&&Qt(t)&&Zt(n)}const na=e=>on.has(e)||fn.has(e),aa=[]
if(wt&&(J||H))for(let e=0;e<Pn[ab];e++)Kn(e)&&!na(Pn[e][0])&&Jn.has(Pn[e][0])&&aa[aq]({name:Pn[e][0],day:Pn[e][1],causes:R(Zn[e])})
const sa=s(aa.map(e=>e[aX])),ia=Et?At(Et):"",ra=e=>{const t=At(e)
return xe(ia,t)},oa=!!F&&!J&&!H,la=[]
let ca
const da=[]
for(let t=0;t<Pn[ab];t++){const[n,a]=Pn[t],s=it(Zn[t])
if(ca||=fn.has(n),!Kn(t)||na(n)||a>p||a<Dt&&!s&&!sn.has(n)||sa.has(n))continue
const i=Zn[t]&&Zn[t].danger
if(i&&i.id&&cM===i[cY]&&cZ===(i.starts||cZ)&&oa&&e(i.where||"")[bS]("+")[aE](ra)&&!s){la[aq]({name:n,day:a})
continue}if(wt&&!J&&Jn.has(n))continue
const r=Zn[t],o=Ft(r)
if(oa&&a===p&&!s&&Wt(o))[...la,...da][aE](e=>e.day===a)||(la[aq]({name:n,day:a,met:1,tell:Je.met!==n}),Je.met=n)
else if(sn.has(n)||s||Wt(o))da[aq]({name:n,day:a,causes:R(r)})
else{if(ca||!await pt(r,a)){ca||=fn.has(n)||ea[ab]
continue}a>Dt&&r[bx]?.trim()&&Qe[aq](r),Ge[aq](r[ag]+": resolved (off-screen)")}}const ua=Pn[ac]((e,t)=>e[1]<=p&&Kn(t)&&!on.has(e[0])&&(Tn[ad](e[0])||Dn[ad](e))).map(e=>e[0])[au](0,9),fa=Dn[bk](e=>{const t=Pn[aQ](e)
return t>=0&&Kn(t)&&!on.has(e[0])&&e[1]<=p&&!ua[ad](e[0])}),ha=fa?Ue(fa[0]):En,pa=ha>=o[ab]?"end":o[ha][0],ma=ha<o[ab]&&o[ha][1]<=p&&!fa&&ua[ab]<9
let ga="",wa=!1
for(let e=0;e<Pn[ab];e++)if(Pn[e][1]>p&&Kn(e)){ga=Pn[e][0]
break}!ga&&Wn>=0&&Wn+Rn[ab]<o[ab]&&(ga=o[Wn+Rn[ab]][0],wa=!0)
const ya=await st(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=ya[e]
if(!a||H)continue
const s=aP==typeof a[a3]?a[a3]:n
if(ft(a)&&!(s>p))if(s<Dt&&!it(a)&&lt<16){if(!await xn(a,s,!1,20))continue
await ht(a,s)}else(s>=Dt||it(a))&&await xn(a,null,!1,10)&&da[aq]({name:t,day:s,causes:R(a)})}if(!rt[ab]&&!lt&&ue(30)&&Je.at){const e=Object[aO](rn)[bk](([e])=>!Pt.has(e)),t=e||Object[aO](Je.at)[bk](([e,[,t]])=>!Lt[e]&&o[t]&&!Je.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await st([i]))[0],l=ah===r?.[ax]&&r[aV]&&Ae(r)[aE](e=>aJ===e[ao]&&O(e[aj])===n&&e.to===a)
l||qt[aq]("Confirm "+i+" against the live records."),l&&!await xn(r,r[aV],!1,23,!0)||((Je.inspected||=[])[aq](s),e&&(dn.has(n)&&(Je.at[n]=[a,s]),delete rn[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of dn[a2]()){await e[aG]({[n]:s})
const r=Lt[t]||[]
r[0]=i?cQ:l(s),r[1]=a,Lt[t]=r}const va=Date.now()-oe>(ne||2200),_a=Me(bE),ba=new Map(Ie(_a)[ac](Boolean).map(e=>[e[bS](cw)[0],e])),ka=[...ba[a2]()][bl]("\n"),$a=e=>{const[n,a,s,i,r,o,l,...c]=e[bS](cw)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bl](cw)}},xa=e=>[e.id,e[cY],e.where,e[c$],e.chance,e.seen,e[ar]||"",e.meet][bl](cw),Sa=new Map,ja=async e=>(Sa.has(e)||Sa.set(e,await dt(e)),Sa.get(e)),Oa=["destroyed",bR,"remnant"],qa=[],Ca=async(e,t,n)=>{if(!e||Oa[ad](e[ax]))return
const a={}
n&&cE===e[ax]&&(a[ax]=bP)
for(const n of[c_,dg])j[aQ](t)>j[aQ](e[n]||du)&&(a[n]=t)
Object[b4](a)[ab]&&(await e[aG](a),lt++,qa[aq](e[ag]+(a[ax]?" is now active":"")+(a[c_]||a[dg]?(a[ax]?", threat ":" threat rises to ")+t:"")))},Na=s()
for(const e of Xe[a2]())if(e&&Array[b7](e.ends_danger)&&ah===ut(e))for(const t of e.ends_danger)Na.add(t),ba[aZ](t)
for(const n of s(Xe[a2]())){const s=n&&n.danger
if(!s||na(n[ag])||!s.id||!s[cY]||Na.has(s.id)||va&&!et.has(n[ag]))continue
if(s[dv]&&e(s[dv])!==n[ag]){const[t]=await st([e(s[dv])])
if(t&&ah===ut(t)){ba[aZ](e(s.id))
continue}}const r=n[ag],l=e(s.id),c=s[cY],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[ar]||null,m=s.threat||du,g=s.starts||cZ,w=e(s.meet||"")[aF](/\|/g,"/"),y=ut(n)
if(![cU,bP,ah][ad](y)){ba[aZ](l)
continue}const v=it(n),_=o[bk](e=>e[0]===r),b=i.films[bk](e=>e[0]===r),k=_?_[1]:b?aP==typeof n[a3]?n[a3]:b[1]:p,$=ah===y
if(!$&&!hn.has(r)&&!v)continue
const x=!h||!et.has(n[ag])&&ba.has(l)&&null==te?null:await ja(h)
if(x&&$&&(et.has(n[ag])||cE===x[ax])&&await Ca(x,m,!0),x&&Oa[ad](x[ax])){ba[aZ](l)
continue}if(!($||cZ===g&&k<=p&&!v)){ba[aZ](l)
continue}const S=ba.has(l)?$a(ba.get(l)):null,j=oa&&d[bS]("+")[aE](ra),O=Ye.has(n[ag])?Ye.get(n[ag]):aP==typeof n[aV]?n[aV]:k,q=$?j&&et.has(n[ag])?O:a(O,k):k
if($&&!et.has(n[ag])&&!S&&u&&a(O,k)+u<p){ba[aZ](l)
continue}const C=u?$&&S&&!et.has(n[ag])&&ar!==S[c$]?t(S[c$]):q+u:ar
aP==typeof C&&C<p?ba[aZ](l):ba.set(l,xa({id:l,scale:c,where:d,until:C,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ba]){const a=$a(n)
if(ar!==a[c$]&&t(a[c$])<p)ba[aZ](e)
else if(null!=te){const t=a[ar]?await ja(a[ar]):null
t&&Oa[ad](t[ax])&&ba[aZ](e)}}const Ma=Ce[ad](cN)?"new_world":Ce[ad](bp)||Ce[ad](cB)?bp:Ce[ad]("blue")?"four_blues":"",Ia=[],Ta=[],Da=[],Ea=s()
for(const[e,t]of[...ba]){const n=$a(t),a=n.meet+(ar===n[c$]?"":" (until Day "+n[c$]+cA),s=cM===n[cY]&&n.where[bS]("+")[aE](ra)
s&&oa?n.seen||(Ia[aq](a),Ea.add(e),ba.set(e,xa({...n,seen:"1"}))):!n.seen||oa&&s||ba.set(e,xa({...n,seen:""})),"sea"===n[cY]&&Ma&&n.where===Ma&&!oa?Ta[aq](a):"world"===n[cY]&&Da[aq](a)}for(const t of la[ac](e=>!e.met)){const n=Xe.get(t[aX]),a=n?.danger&&e(n.danger.id)
ba.has(a)?t.tell=Ea.has(a):(la.splice(la[aQ](t),1),da[aq]({...t,causes:R(n)}))}const Aa=[...ba[a2]()][au](-16).map(e=>({text:I(e,160),state:b8})),Fa=Aa.map(e=>e[a0])[bl]("\n")!==ka,za=/grand line|paradise|new world/[aW](Ce)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Wa=[],Ra=[],La=[]
de=1+(Ee[bW]>=3&&!rt[ab]&&!ta?14:0)
const Ba=ue(2)?await f(game,"Forms")||{}:null,Ja=s(Ba?.done||[]),Pa=s(Ba?.wait||[]),Ua=Ba?[...Ja][bl](cw)+"/"+[...Pa][bl](cw):"",Ga=Ba?i.forms[ac](([e,t,,n])=>!Ja.has(e)&&(n||!an(e))&&(Xe.has(e)||Pa.has(e)||p>=t)):[]
let Ha=0
for(;Ha<Ga[ab]&&ue(1+Ga[au](0,Ha+1)[ac](e=>!Xe.has(e[0]))[ab]);)Ha++
Ga[au](Ha)[bC](e=>Pa.add(e[0]))
const Va=await st(Ga[au](0,Ha).map(e=>e[0])),Za=[]
for(Ga[au](0,Ha)[bC](([e,t,n,a],s)=>{const i=Va[s]
if(!i||na(e))return
const r=ut(i)
if(ap===r)return Ja.add(e),void Pa[aZ](e)
ah===r||a&&p>=t&&(an(e)||hn.has(e))?Za[aq]([e,n]):(aa[aE](t=>t[aX]===e)||da[aE](t=>t[aX]===e))&&La[aq](e+" opens "+n[bl](bH))});Za[ab]&&!ue(1+Za[aU](e=>e[1])[ab]);){const[e,t]=Za.pop()
Ra[aq](...t),Pa.add(e)}const Ka=Za[aU](e=>e[1])
if(Ka[ab]){const t=await game.files("Form").getMany(Ka)
let n=0
for(const[a,s]of Za){let r=!0
for(let o=0;o<s[ab];o++){const s=t[n++]
if(!s)continue
if(s.awakened){"era"===s.kind&&i.forms[aE](([e,,t])=>e!==a&&Ja.has(e)&&t[ad](s[ag]))&&(Ra[ab]?(Ra[aq](s[ag]),r=!1):Wa[aq]({form:s[ag],kind:"era"}))
continue}if(s[bQ]&&s[aj]&&!ue(2)){Ra[aq](s[ag]),r=!1
continue}let o=0
const l=s[bQ]&&s[aj]?await ct(s[aj])||{}:null
!l||l[br]?.[aE](e=>O(e)===O(s[bQ]))?lt+2>=ae||le()?(Ra[aq](s[ag]),r=!1):(await s[aG]({awakened:!0}),lt++,l?.[dw]?.[aE](e=>O(e[bQ])===O(s[bQ])&&(e.tier||0)<s.unlock_tier)&&(o=s.unlock_tier,await l[aG]({source_mastery:l[dw].map(t=>O(t[bQ])===O(s[bQ])?{...t,tier:o,unlocked_day:e(p),milestone_note:"Tier "+o+ch+a+bK}:t),advancement_history:[...l[bd]||[],{day:p,kind:"mastery",label:"Mastery Tier "+o+bw+a}]}),lt++),Wa[aq]({form:s[ag],kind:s.kind||"",tier:o})):r=!1}r?(Ja.add(a),Pa[aZ](a)):Pa.add(a)}}de--,Ba&&Ua!==[...Ja][bl](cw)+"/"+[...Pa][bl](cw)&&lt<ae&&ue(1)&&(await h(game,"Forms",{done:[...Ja],wait:[...Pa]}),lt++)
const Qa=e=>Ae(e)[ac](e=>aJ===e[ao]&&e[aj]&&e.to),Ya=[...et][ac](e=>ah===(Ke.get(e)||ah)&&Qa(Xe.get(e))[ab]),Xa=Ya[ab]>0||[...Ze][aE](e=>Qa(Xe.get(e))[ab])||Te[aE](e=>/^(go|off): /[aW](e)),es=Me(cv),ts=s((es&&es[bT]||[]).map(e=>e[a0])),ns=[],as=[],ss=[],is=i[bT].map(([e])=>Xe.get(e)),rs=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[az]||e[bM]===t[cd]),os=(e,t)=>({slug:e[cd],referenceId:e[az],fileTypeSlug:t}),ls={},cs=async e=>{if(!ue(3))return ls
const t=await ct(e)||(S[e]?await ct(S[e]):null),n=t?null:await dt(e),a=t||n,s=t?a1:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cT:"Faction").get(a.$id,{include:[s]}),field:s}:ls:null}
for(const e of i[bT].map((e,t)=>t).sort((e,t)=>gn(i[bT][t][0])-gn(i[bT][e][0]))){const[t,n,a,s]=i[bT][e],r=is[e]
if(!r||na(t))continue
const o=ut(r)
if((!r[cq]?.[ab]&&hn.has(t)||ah===o)&&ap!==o&&(wt&&ah===o||(s||!wt)&&p>=n))for(const[e,n,s]of a){const a=I(e+bw+n+cD+(s||"gone"),150)
if(ts.has(a))continue
if(lt+2>ae||ns[ab]>=(Xa?2:3)||!ue(2)||le()){as[aq](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await cs(n),l=i&&s&&o&&o!==ls?await cs(s):null
if(o===ls||l===ls){as[aq](a)
continue}if([o,l][aE](e=>a1===e?.field&&Ot(r,e[cy]))){ss[aq](a),ts.add(a)
continue}const c=o?(o[cy][o.field]||[]).map(e=>({...e})):[],d=i?c[bk](e=>rs(e[bL],i)&&(e[by]||0)>0):null
if(ss[aq](a),ts.add(a),!d)continue
d[by]-=1
const u={}
if(a1===o.field&&!c[aE](e=>rs(e[bL],i)&&(e[by]||0)>0)){const e={...o[cy][a5]||{}}
let t=!1
for(const n of["weapon",dx,"worn"])e[n]&&rs(e[n],i)&&(e[n]=null,t=!0)
const n=e[aK]||[]
n[aE](e=>rs(e,i))&&(e[aK]=n[ac](e=>!rs(e,i)),t=!0),t&&(u[a5]=e)}if(await o[cy][aG]({[o.field]:c[ac](e=>(e[by]||0)>0).map(e=>({...e,item:e[bL]})),...u}),lt++,s&&l){const e=(l[cy][l.field]||[]).map(e=>({...e})),t=e[bk](e=>rs(e[bL],i))
t?t[by]=(t[by]||0)+1:e[aq]({item:i,quantity:1}),await l[cy][aG]({[l.field]:e.map(e=>({...e,item:e[bL]}))}),lt++}ns[aq](e+(s?cD+s:" leaves play")+ck+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cA)}}de=0
const ds=[...s([...De(bm),...et,...[...Ze][ac](e=>Fe(Xe.get(e))[ab])])]
let us=null
const fs=[],hs=[]
let ps=0,ms=0,gs=Xa?1:0,ws=!1
const ys=e=>{fs[aq](e)},vs=De(bh),_s=ds[ab]?await st(ds):[]
for(let t=0;t<ds[ab];t++){const r=_s[t],o=Fe(r)
if(!r||ft(r)||r[b_]||!o[ab])continue
const l=o[a8]((e,t)=>e+(/s_fr/[aW](t[ao])?3:/s_fa/[aW](t[ao])?2:1),0),c=o[a8]((e,t)=>e+!!t[aj]+!!t[ar]+/^bond$|_stance/[aW](t[ao])+3*/s_fr/[aW](t[ao])+(t[b0]||[])[ab],0)
if(ps>=4||ps&&gs+o[ab]>12||!ue(c)||lt+l+1>ae||le()){hs[aq](ds[t])
continue}const d=o[ac](e=>cC===e[ao]&&e[aj]).map(t=>e(t[aj][bM]||t[aj][aX]||t[aj])+"  ")
if(ws||d[ab]&&vs[ab]&&w(bh,[...s([...vs,...d])])[ab]>2){ws=!0,hs[aq](ds[t])
continue}ps++,gs+=o[ab]
const u=r[ag][aF](/^\[[A-Z0-9]+\] \d+ - /,""),m=e=>ys("Not applied: "+e+u+cA),y={}
for(const t of o){const s=t[aj]?await ct(t[aj]):null,o=t[ar]?await dt(t[ar]):null,l={},c=!s&&t[aj]||!o&&t[ar]
if(c){m(t[ao]+": no file "+e(c[bM]||c)+ck)
continue}if(s&&(Pe[s[ag]]||bB===s[af])){m(s[ag]+" is dead ("+t[ao]+bH)
continue}const d=cC===t[ao],h=d?x[aW](t[aj]?.[bM])&&Ot(r,s):Ot(r,s)||aC===t[ao]&&s&&xt(s)&&k,w=d&&s&&(jt(s[ag],s,s)===k||gt[aE](t=>e(t)[aL]()===e(s[ag])[aL]()))
if(w&&t[b0]?.[ab]&&ap!==ut(r)&&(y[O(s)]||={who:s[ag],moves:[]})[b0][aq](...t[b0][ac](e=>e?.[am])),h!==k||!d)if(h)m(s[ag]+bY+h+ck+t[ao]+bH)
else{if(aC===t[ao]&&s&&o){const e=s[bb]?.[ac](e=>e)||[],n=os(o,ar)
e[aE](e=>rs(e,o))||(l[bb]=[...e,n]),t.primary&&(l[al]=n),a4===s[af]&&a4===i.base[O(s)]?.[2]&&(l[af]=aR)
const a=o.roster?.[ac](e=>e)||[]
a[aE](e=>rs(e.member,s))||(await o[aG]({roster:[...a,{member:os(s,aj)}]}),lt++),ys(s[ag]+" joins "+o[ag])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>rs(e,o)
l[bb]=(s[bb]||[])[ac](t=>!e(t)),e(s[al])&&(l[al]=null)
const t=(o.roster||[])[ac](e=>e),n=t[ac](e=>!rs(e.member,s))
n[ab]<t[ab]&&(await o[aG]({roster:n}),lt++),ys(s[ag]+" leaves "+o[ag])}else if([df,a4,bB][ad](t[ao])&&s)(bB===t[ao]||a4===t[ao]&&aR===(s[af]||aR))&&(l[af]=t[ao]),ys(s[ag]+bY+t[ao])
else{if(b9===t[ao]&&o&&!Oa[ad](o[ax])){await o[aG]({status:t[dh]||bR}),lt++,ys(o[ag]+bY+(t[dh]||bR))
continue}if("bond"===t[ao]&&s&&t[cS]){const e=await ct(t[cS])
if(e){const i=[...s[bV]||[]],o=i[bj](t=>t&&rs(t[cS],e)),c=o<0?{person:os(e,aj),bond:"",status:bP,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[o],history:(i[o][cW]||[])[au]()}
c[aX]=e[ag]
for(const e of["trust","affection","respect","fear",cF])aP==typeof t[e]&&(c[e]=n("fear"===e||cF===e?0:-5,a(5,t[e])))
t.bond&&(c.bond=t.bond),t[cV]&&(c[cV]=t[cV]),c[cW]=g(c[cW],cj+(Ye.get(r[ag])||p)+bw+u),i[o<0?i[ab]:o]=c,l[bV]=i,ys(s[ag]+" now sees "+e[ag]+" as "+(t.bond||dj))}}else if("faction_stance"===t[ao]&&o&&t[dy]&&t.stance){const e=await dt(t[dy])
if(e){const n=[...e.relations||[]],a=n[bj](e=>e&&rs(e[ar],o)),s={...n[a],faction:os(o,ar),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
n[a<0?n[ab]:a]=s,await e[aG]({relations:n}),lt++,ys(e[ag]+dk+t.stance[aF]("_",bY)+" toward "+o[ag])
continue}}else if((cG===t[ao]||"loses_item"===t[ao])&&s&&t[bL]){const n=e=>e&&(e[ak]&&t[bL][ak]?e[ak]===t[bL][ak]:(e[bM]||e)===(t[bL][bM]||t[bL])),a=s[a1]||[],i=a[aE](e=>n(e[bL])),r=["weapon",dx],o=e(t[bL][bM]||t[bL])[aF](/-/g,bY)
if(cG===t[ao]){i||(l[a1]=a[aN]([{item:t[bL],quantity:1,key:e(t[bL][bM]||t[bL][ak]||bL)}]))
const c=s[a5]||{},d=(e,t)=>{l[a5]={...c,...l[a5],[e]:t}}
for(const e of r)t.equip!==e||n(c[e])||d(e,t[bL])
"accessory"!==t.equip||c[aK]?.[aE](n)||d(aK,(c[aK]||[])[aN]([t[bL]])),Object[b4](l)[ab]&&ys(s[ag]+" now has the "+o+(t.equip&&"carried"!==t.equip?ck+t.equip+cA:""))}else if(i){l[a1]=a[ac](e=>!n(e[bL]))
const e={...s[a5]}
for(const t of r)n(e[t])&&(e[t]=null,l[a5]=e)
e[aK]?.[aE](n)&&(e[aK]=e[aK][ac](e=>!n(e)),l[a5]=e),ys(s[ag]+" no longer has the "+o)}}else if("eats_fruit"===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n?.fruit_finds||[],i=a[bk](e=>e.kit_name===t.fruit),r=o||await ct(t[cS]),c=s?.[aD]||[],d=e&&r&&!s?.[br]?.[aE](e=>/-no-mi/[aW](q(e)))&&(i?b8===i.state&&O(i[ar]||i[aj])===r[az]&&r[b1]?.[aE](e=>e.id===i.id):bB===r.vital_status||/: dead\b/[aW](r[cu]||""))
d&&s&&(l[br]=[...s[br]||[],e],l[aD]=[...c,...(t[b0]||[])[ac](e=>!c[aE](t=>O(t[am])===O(e[am])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b1][ac](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),lt+=2),ys((s?s[ag]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(d&&s){const n=s[bf]||1
if(!w&&t[bf]>n){l[bf]=t[bf],vs[aq](s[ag])
const e=t[bf]-n
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bo]]??10)),s[a7]>=s[a6]&&(l[a7]=s[a7]+e*(bu===s[bo]?8:4)),l[bd]=[...s[bd]||[],{kind:bf,label:"Canon: "+u+": level "+n+" -> "+t[bf]}]}if(!w&&t[b0]?.[ab]){const n=e=>q(e)||O(e),a=(e,t)=>e&&t&&(e[ak]&&e[ak]===t[ak]||e[bM]&&e[bM]===t[bM]),i=[...s[aD]||[]],r=[],o=[...s[br]||[]],c=await game.files("Technique").getMany(t[b0].map(e=>e?.[am]||""))
for(const[l,d]of t[b0][aO]()){if(!d?.[am]||i[aE](e=>a(e[am],d[am])))continue
if(!c[l]){ys("Technique "+e(d[am][bM]||"?")+" is gone: "+s[ag]+" did not learn it ("+u+cA)
continue}const t={technique:d[am],core_power:d[aA]||1,ultimate_slot:d[aB]||0},h=()=>i[bj](e=>a(e[am],p))
let p=d[dz],m=h()
for(let e=0;p&&m<0&&e<9;e++){us||=await f(game,bz)||{}
const e=us[O(s)]?.[b0][bk](e=>a(e[am],p))
if(!e)break
p=e[dz],m=h()}if(p&&m<0)ys(s[ag]+bw+n(d[dz])+" is not on the sheet, so "+n(d[am])+" was not added ("+u+cA)
else{i[m<0?i[ab]:m]=t,r[aq](n(d[am])[aF](/-/g,bY))
for(const e of c[l][br]||[])/^(armament|observation|conquerors)-haki$/[aW](q(e))&&!o[aE](t=>a(t,e)||q(t)===q(e))&&o[aq](e)}}o[ab]>(s[br]||[])[ab]&&(l[br]=o),r[ab]&&(l[aD]=i,l[bf]||vs[aq](s[ag]),ys(s[ag]+" learns "+r[bl](bH)))}const a=[dl,"grunt",bF,"officer","boss","saga-boss","legend"]
t[aS]&&a[aQ](t[aS])>a[aQ](s[aS]||dl)&&(l[aS]=t[aS]),Object[b4](l)[ab]&&ys(s[ag]+" grows"+(l[bf]?" to level "+l[bf]:"")+(l[aS]?ck+l[aS]+cA:""))}}if(s&&null!=t[bO]&&ap!==ut(r)&&!Ot(r,s)){const e=O(s),n=Ue(r[ag])
n>=(Je.ranks?.[e]??-1)&&((Je.ranks||={})[e]=n,t[bO]&&!P({primaryFaction:l[al]||s[al]})?(Je.owed||={})[e]=t[bO]:(s[c0]||"")===t[bO]||t[bO]&&null!=s.service?.rung&&await B(game,s[c0],t[bO])||(l[c0]=t[bO],ys(s[ag]+(t[bO]?dk+t[bO]:" holds no rank now"))))}if(s&&Object[b4](l)[ab]&&(await s[aG](l),lt++,l[af]||al in l)){const e=Lt[O(s)]||[i.base[O(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[O(s)]?.[2]||aR,al in l&&(e[3]=l[al]?.[bM]||""),Lt[O(s)]=e}}}if(Object[b4](y)[ab]){us||=await f(game,bz)||{}
for(const[e,t]of Object[aO](y))us[e]={who:t.who,moves:[...us[e]?.[b0]||[],...t[b0]]}
await h(game,bz,us),lt++}await r[aG]({world_changes_applied:!0}),lt++,fs[ab]&&ys("("+u+cA)}const bs=[]
for(const e of s(vs)){if(bs[ab]||ps||ms>1||!ue(32)||lt+2>ae||le()){bs[aq](e)
continue}const t=await ct(e)
if(!t)continue
const n={$type:aj,name:t[ag]}
for(const e of[bf,bo,a_,bv,aD,"flaws","hp",a7,"race_mods","stat_mods",dA,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON[dq](JSON[av](n)),t[bf]||1,t[bo],await X(game,n)),s={}
for(const e of[a_,bv,aD,t.hp>=t.max_hp&&"hp",t[a7]>=t[a6]&&a7])null!=a[e]&&(s[e]=a[e])
Object[b4](s)[ab]&&(await t[aG](s),lt++),ms++}let ks=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&lt<ae&&(await e[aG]({current_year:t}),lt++,ks=t)}catch{}let $s=-1
for(let e=0;e<Pn[ab];e++)if(Kn(e)&&Pn[e][1]>p){$s=e
break}const xs=[]
for(let e=0;e<Pn[ab]&&xs[ab]<5;e++)Kn(e)&&Pn[e][1]>p&&xs[aq]({name:Pn[e][0],day:Pn[e][1],days_remaining:Pn[e][1]-p})
const Ss=De(dm),js=De(cH),Os=[...s(Ss[aN](Ya))],qs=[...s(js[aN]([...Ze][ac](e=>Qa(Xe.get(e))[ab])))],Cs=[...s(De(cI)[aN](Qe.map(e=>e[ag])))],Ns=[],Ms=13-ua[ab]-w(bm,hs)[ab]-w(bh,bs)[ab]>0
let Is=0
for(const t of Cs){const n=ue(6)&&lt+3<=ae
if(Ms&&w(cI,Ns[aN]([t]))[ab]<2&&(!n||Is>=2||le())){Ns[aq](t)
continue}if(!n){ys("Not remembered at its place: "+t)
continue}const a=Qe[bk](e=>e[ag]===t)||(await st([t]))[0],s=a&&ah===(Ke.get(t)||a[ax])&&a[bx]?.trim()?Ft(a):"",i=ay===a?.[ay]?.[bc]?a[ay]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&(await e(s)||i&&ue(1)&&await e(i))}catch{}const o=r&&D(r,cj+(Ye.get(t)||a[aV]||p)+bw+e(a[bx]).trim(),"world")
try{o&&(await r[aG](o),lt++,Is++,(Je.printed||=[])[aq](l(o[bN][o[bN][ab]-1])))}catch{}}const Ts=[],Ds=[]
let Es=!1
for(const e of[...Je[c1]||[],...Qe.map(e=>[Ft(e),e[bx].trim()])])Wt(e[0])?Je[c1]?.[ad](e)&&Ds[aq](e):Ts[ab]<5?Ts[aq](e[1]):(Ds[aq](e),Es=!0)
if((Ds[ab]||Je[c1])&&(Je[c1]=Ds),ue(7)&&lt+3<=ae){const e=await d(game,!1),t=e?.[cc]?.News
if(t?.[ab]){Object[b4](E)[ab]||await A(game)
const n=e=>{const t=At(N(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[aW](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bJ][cy]?.[bc]),s=_e||(a?F:ve),i=e.jobs?.[cr],r=_e&&fe[cK].to?n(_e)!==n(fe[cK].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[b7](t)&&t[aE](e=>n(e)===n(s))))||!Ts[ad](e)&&(Ts[ab]>=5?(o="",!0):(Ts[aq](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),lt++),Je.calendarNewsFrom=l[ab]?o:""}}let As=[],Fs=[]
if(Os[ab]||qs[ab]){const t=13-ua[ab]-w(bm,hs)[ab]-w(bh,bs)[ab]-(Ns[ab]?1:0)
if((ps>=2||ns[ab]>=2||ms||!ue(4)||le())&&w(dm,Os)[ab]+w(cH,qs)[ab]<=t)As=Os,Fs=qs
else{let t=0
const s=n(0,a(8,se-ce-3)),i=Os[ac](e=>Xe.has(e)||t++<s)
As=Os[ac](e=>!i[ad](e))
const r=await st(i),o=Je.at||={},l=Je.off||=[]
i[bC]((t,n)=>{for(const a of Qa(r[n])){const n=O(a[aj]),s=Ue(t)
!n||Ut(a[aj])||Ht[t]?.[aI][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],qn[aq](e(a[aj][bM]||n)+bw+a.to))}})
for(const e of qs)l[ad](e)||l[aq](e)}}Object[b4](Lt)[ab]&&(Je.states=Lt),Object[b4](Jt)[ab]&&(Je[dd]=Jt)
const zs=s(Je[bD]||[])
for(const e of Ze){for(const[t,n]of Object[aO](i.needs))n[ad](Ue(e))&&zs.add(o[t][0])
const t=Je.off||=[]
Jt[e]&&!t[ad](e)&&t[aq](e)}for(const e of zs)[ah,ap][ad](Ke.get(e)||Xe.get(e)?.[ax])&&zs[aZ](e);(Je[bD]||zs[bW])&&(Je[bD]=[...zs])
const Ws=[...ot,...ze],Rs=!!Je.thin
let Ls=Es||fn[bW]||Ws[ab]||As[ab]||Fs[ab]||va||ea[ab]||ma||wa||hs[ab]||bs[ab]||Ra[ab]||as[ab],Bs=lt||Ge[ab]||!H&&(ha!=In||ga!=Fn)||Ts[ab]||qn[ab]||As[ab]<Ss[ab]||Fs[ab]<js[ab]||le()
const Js=!J&&!H&&(re||rt[ab]||Je.refill)
delete Je.refill
let Ps=!1
const Us=()=>{Ls=!ne,Je.refill=1,Ps=!0,Rs||(Bs=1)}
if(Js&&Ls)Je.refill=1
else if(Js){const e=Object[b4](Bt)[ac](e=>!un[aE](t=>t[b$]===e)&&!tt.has(e))
for(let t=0;t<e[ab]&&un[ab]<3;){const n=e[au](t,t+(3-un[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Xe.has(e))[ab])||le()){Us()
break}mn=1
const a=await st(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&ft(s)?(await xn(s,null,!1,2),Bt[t]||(Bs=1)):(delete Bt[t],ln(),Bs=1)}if(mn=0,fn[bW]){Us()
break}}}(Je[cR]||Object[b4](Ht)[ab])&&(Je[cR]=Ht),(Je.local||sn[bW])&&(Je.local=[...sn])
for(const[e,[,t]]of Object[aO](rn))(Je.at?.[e]?.[1]>=t||Lt[e]?.[1]>t)&&delete rn[e]
Object[b4](rn)[ab]&&(Je.passengers=rn),(Je.wait||sn[bW]||on[bW]||zs[bW])&&(Je.wait=[...s([...on,...zs,...sn])],Je.review=Bt),Ls||H||(Je.calendarDay=p,J||delete Je.fresh),Ps||Ls&&!Bs?Je.thin=1:delete Je.thin
const Gs=da[ac]((e,t)=>t<8||e[aX][aM]("[MOV]")),Hs=[...Gs,...aa[au](0,12)].map(e=>e[aX]),Vs=(e,t,n=e=>e[b$])=>{const a=un[ac](t).map(n)
return a[ab]?bH+e+bw+JSON[av](a):""},Zs=e=>!e[aT]&&pn.get(e[b$]),Ks=un[ab]?"Run Next Canon Event with reviewed: "+JSON[av](un.map(e=>e.reviewed))+Vs("happened",Zs)+Vs(dd,e=>!e[aT]&&!Zs(e),e=>({event:e[b$],outcome:b}))+Vs(ap,e=>e[aT])+bK:Hs[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Hs.map(e=>JSON[av](e))[bl](bH)+bK:null,Qs=!Ls&&ye,Ys=Qs&&!aa[aE](e=>e.day<=p),Xs=un[ab]||da[ab]||aa[ab],ei=Je.asked===me
!Ys||Xs&&!ei&&Je.sail!==me?Qs&&(Je.asked=me,Je.ask=Ks):(Je.sail=me,delete Je.asked,delete Je.ask)
const ti=Ys&&Xs&&Je.sail===me,ni=Qs&&(ti||ei||/^ship/[aW](fe[bJ]?.[cy]?.[bc]))?"Run Sail with progress true.":null
JSON[av](Je)!==Rt&&await h(game,cP,Je)
const ai=e=>game.currentState.update({trackers:{[_]:e}})
let si=null
const ii=w(bm,hs)[aN](w(bh,bs),w(cI,Ns))[aN](w(dm,As),w(cH,Fs)),ri=e=>({text:I(e,160),state:b8})
if(H){if(Ne&&Fa||ii[bl]("\n")!==Te[ac](e=>y[aW](e))[bl]("\n")){const t=e=>bg===e.kind&&bq===e[cg],n=(Ne?.[bU]||[])[ac](e=>!(bg===e.kind&&bE===e[cg])).map(n=>t(n)?{...n,items:(n[bT]||[])[ac](t=>!y[aW](e(t[a0]||"")))[aN](ii.map(ri))[au](0,16)}:n)
ii[ab]&&!n[aE](t)&&n[aq]({kind:bg,label:bq,hidden:!0,items:ii.map(ri)}),await ai({lasts:db,fields:Aa[ab]?n[aN]([{kind:bg,label:bE,hidden:!0,items:Aa}]):n})}}else{const e=Me(bA,a0),t=null!=te?"Turn "+te:e?e[a0]:"Not yet run"
let a,s,i,r
if($s>=0){const[e,t,o]=Pn[$s]
si={name:e,day:t,days_remaining:n(0,t-p),place:o?C(o):null,causes:R(Zn[$s])}
const l=o&&!(Jn.has(e)&&!J)
a=e,s=si[dp],i=ee||(wt?l?bI+t+". It waits for the crew at "+C(o)+(Yt&&Pn[$s][3]?bK:" until that day, then check its causes."):bI+t+". It happens when its causes hold, not by date.":bI+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Zn[$s]},fields:[{kind:a0,label:c2,text:cj+t}]}]}else a=ma||wa?"Reading the calendar":"None left in the calendar",s=0,i=ee||(ma||wa?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:db,fields:[{kind:a0,label:cz,text:I(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aP},{kind:a0,label:"Timing",text:I(i,160)},{kind:b2,label:"Canon event file",each:[{kind:a0,label:c2,text:"Unknown"}],entries:e},{kind:a0,label:bA,text:I(t,160)},{kind:bg,label:bq,hidden:!0,items:["scan: "+pa,"ahead: "+ga,"start: "+Dt][aN](ua.map(e=>cl+e))[aN](ii)[au](0,16).map(ri)},...ts[bW]?[{kind:bg,label:cv,hidden:!0,items:[...ts][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Aa[ab]?[{kind:bg,label:bE,hidden:!0,items:Aa}]:[]]})
try{await ai(o(r))}catch(e){await ai(o(r.map(e=>({...e,ref:{name:e.ref[aX]}}))))}}const oi=qt.map(e=>c3+e),li=(e,t,n,a="; ")=>e[ab]&&oi[aq](t+e[bl](a)+n)
nt[bW]&&oi[aq]("An event went another way. Run Other Ships with moved [{name, place, text}] for each of "+[...nt][bl](bH)+" and anyone else whose place it changed."),at[ab]&&oi[aq]("Run Next Canon Event with instead: "+JSON[av](at)+bK+$),Ts[ab]&&oi[aq]("Give the news in one brief News Coo delivery. Let the crew respond."),un[ab]&&oi[aq](c3+un.map(e=>e[b$]+(e[aT]?" cannot happen off-screen: "+e[aT]+". Rule it diverged unless played.":pn.has(e[b$])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+$:" happens off-screen unless played: its people are free."+$)+(e[dj][0]?bY+I(e[dj][0],210)[aF](/[^.…]$/,"$&."):""))[bl](bY)),li(Ve,"Not changed: ",". A settled canon event keeps its ruling."),li(He,"No World Event file is called: ",". Use the exact names given.")
const ci=e=>Wa[ac](t=>"era"===t.kind===e).map(e=>e.form)[ac]((e,t,n)=>n.lastIndexOf(e)===t),di=ci(!0),ui=ci(!1)
li(di,"New lasting looks opened: ",". Run Transform with the character and that form when they are in a scene.",bH),li(ui,"Forms now Ready: ",bK,bH)
for(const e of Wa)e.tier&&oi[aq](e.form+": mastery Tier "+e.tier+" is on the sheet already.")
if(ks&&oi[aq]("A new year began: it is now "+ks+bK),li(fs,"The world changed: ",". Tell the player only what their character would hear."),li(ns,"Canon items changed hands: ",bK),fn[bW]&&oi[aq](fn[bW]+" canon event(s) wait for the next run."),li(La,"If it took place in play, name it in happened: ",bK),en[bW]&&!J&&!H)for(const[e]of Bn)la[ab]<6&&en.has(e)&&Vn(e)&&!na(e)&&!la[aE](t=>t[aX]===e)&&la[aq]({name:e,day:p,tell:1})
if(la[ab]){const e=la[ac](e=>e.tell),t=e[ab]
oi[aq]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:la).map(e=>e[aX])[bl]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}li(qa,"Factions changed: ",bK),li(Ia,"Danger on this island: ",". Put it in a scene during this stay."),li(Ta,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),li(Da,"World danger: ",". Use it in news and rumor."),li(za,"Weather now: ",". Play its rough seas on every voyage while it lasts."),ti?oi[aq]("The port check is done. Open rulings wait for the next calendar check."):da[ab]&&oi[aq](da[ab]+" canon event(s) are due without the crew and need a ruling."),aa[ab]&&!ti&&oi[aq](aa[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),oi[aq](H?aa[ab]?"":"Nothing of that stay is open.":si?"Next: "+si[aX]+" (canon day "+si.day+bH+si[dp]+" days by the calendar).":wa||ma?"Still reading the calendar.":"No canon event is still to come.")
const fi={reviewed:Ws[ab]?K:null,instead:Ws[ac](e=>e[aY]).map(e=>({event:e[aX],outcome:e[aY],updates:e[dc]})),happened:Ws[ac](e=>ah===e.to).map(e=>e[aX]),diverged:Ws[ac](e=>ap===e.to&&!e[aY]).map(e=>e[aX])},hi=Object[aO]({...ie,...fi})[ac](([,e])=>null!=e&&!1!==e&&0!==e[ab]).map(([e,t])=>e+bw+JSON[av](t))
return{tell_them:oi[ac](Boolean)[bl](bY),...un[ab]&&{review:un},...ne&&{firsts:Ct,say:oi},next_call:ti?ni:un[ab]?Ks+" If all rulings must wait, stop without calling again.":Ks||ni,run_again:Ls&&Bs?"Run Next Canon Event again with "+(hi[ab]?hi[bl](bH):"no input")+bK:null,next:si,upcoming:xs,due_now:Gs,behind_you:aa[au](0,12),marked:Ge,news:Ts,due_here:la.map(e=>({name:e[aX],day:e.day})),dangers:Ia[ab]||Ta[ab]||Da[ab]?{here:Ia,at_sea:Ta,world:Da}:null,forms_opened:Wa.map(e=>e.form),items_moved:ns,world_changes:fs,moved:qn[au](0,12)}})})
const H=e=>null==e?null:a9==typeof e?e:e[ak]||e[bM]||null,V=(e,t)=>(e?.innate?.[bv]||[])[ac](e=>{return a=t,H((n=e)[bG])===H(a[bG])&&(n[aw]||"")===(a[aw]||"")
var n,a})[a8]((e,t)=>e+(t[bO]||1),0),Z=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[b5]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aN](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>H(t.flaw)===H(n.flaw)&&((t[aw]||"")===(n[aw]||"")||!(t[aw]&&n[aw])&&new Set(e[ac](e=>H(e.flaw)===H(t.flaw)&&e[aw]).map(e=>e[aw]))[bW]<2))(s,e,n))?0:Z(t,Math.max(1,n[bO]||1),0)}
function Y(e,t,s,i){const r=JSON[dq](JSON[av](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[a9==typeof t?t:t[ak]]||n[a9==typeof t?t:t[bM]]||null},c=e=>l(i[bG],e),d=e=>l(i[am],e),u=r[bf]||1,f=r[bo]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aX],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bf]=h,r[bo]=p
const g=e=>{const t=d(e[am])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bG])
if(!e)return null
t+=Z(e,n(1,a[bO]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[am])
return Boolean(t)&&("none"===t.core||t.mode&&am!==t.mode)},_=e=>{const t=d(e[am])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aP==typeof t[cm]?t[cm]:23)}
if((()=>{for(const e of r[aD]||[]){const t=y(d(e[am]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aD]||[]){const t=g(e)
if(null==t){m[c4][aq]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(_(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const b=25+3*(h-1),k=h+7,$=(r.flaws||[])[a8]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[dA]||[])[bk](e=>H(e.flaw)===H(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),O=()=>{return e=h,(bu===(t=p)?25+7*(e-1):[bF,co,cp][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},q=()=>(r[bv]||[])[a8]((e,t)=>e+Z(c(t[bG])||{},t[bO],V(r,t)),0),C=(e,t=r[bv])=>(t||[])[a8]((t,a)=>t+((c(a[bG])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[a8]((e,t)=>e+t.initial+n(0,a[bO]-1)*t.per_rank,0),0),N=()=>r[aD]||[],M=["strength","agility","mind","spirit","guts"],I={...r[a_]||{}},T=M[a8]((e,t)=>e+(I[t]||0),0)
if(T>b)m[c4][aq]("attributes over budget ("+T+"/"+b+"): unchanged")
else if(T>0){const e={}
for(const t of M)e[t]=(I[t]||0)/T
for(const t of M)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*b)))
let t=b-M[a8]((e,t)=>e+I[t],0)
for(;t>0;){const n=M[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*b-I[n]-(e[t]*b-I[t])||M[aQ](t)-M[aQ](n)),I[n[0]]++,t--}r[a_]=I}for(let e=!0;e;){e=!1
const t=(r[bv]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[bO]-e.k[bO]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bG])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[bO]+V(r,n)+1>K(t,h)||(t[b5]||0)<=0||O()-q()<t[b5]||(n[bO]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bu===t?l+2+(e-1):[bF,"swarm",cp][ad](t)?6+2*s+3*i+3*r+4*o:co===t?3+s+2*n(0,e-5):l})(h,p)+C("technique_points")-N()[a8]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),E=()=>N()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),A=(e,t)=>e[aA]+1<=_(e)&&w(e)+1<=t
for(;;){const e=E()[ac](e=>w(e)<h&&A(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||N()[aQ](e)-N()[aQ](t)),e[0][aA]++}const F=E().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&A(t,h+3)&&(t[aA]++,e=!0)}for(const e of N()[ac](e=>e[aB]>0&&null!=w(e)))for(;A(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c4][aq]("technique points overspent before build-up ("+D()+cA)
for(const e of N()){const t=w(e)
null!=t&&t>h+3&&m[c4][aq]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>C(t)-C(t,e[bv]||[]),R=r[a_]||{},L=co===p?15:Math.ceil((50+5*R.strength+10*R.guts+10*h+(z[dB]||0)+W(dB))*(bu===p?2:[bF,cp][ad](p)?.5:1))+S("healthBonus"),B=(8+2*R.spirit+2*R.mind+4*h+(z[a6]||0)+W(a6))*(bu===p?2:1)+S("staminaBonus")
return aP==typeof e.hp&&(r.hp=L),aP==typeof e[a7]&&(r[a7]=B),m.attributes_left=b-M[a8]((e,t)=>e+((r[a_]||{})[t]||0),0),m.skill_left=O()-q(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-N()[ac](e=>e[aB]>0)[ab]),m.max_hp=L,m[a6]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bM]))[ac](Boolean),n=t(e[aD],am),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bC]((e,t)=>{e&&(i[am][n[t]]=e)})
const r=a[aU](e=>e&&"boost"===e.core?t(e.skill_grants,bG):[]),o=[...s(t(e[bv],bG)[aN](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bC]((e,t)=>{e&&(i[bG][o[t]]=e)}),i}
