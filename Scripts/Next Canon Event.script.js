// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="resolved",ah="character",aj="$name",ak="referenceId",al="primaryFaction",am="change",ao="technique",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="location",ax="specialization",ay="stringify",az="status",aA="core_power",aB="ultimate_slot",aC="techniques",aD="joins_faction",aE="some",aF="replace",aG="start_day",aH="update",aI="startsWith",aJ="people",aK="goes_to",aL="concat",aM="number",aN="entries",aO="equipped",aP="flatMap",aQ="toLowerCase",aR="available",aS="accessories",aT="threat_rank",aU="cannot_be_there",aV="name",aW="last_fired_day",aX=". Run Do First for the exact update().",aY="attributes",aZ="indexOf",a$="text",a_="scheduled",a0="active",a1="delete",a2="inventory",a3="test",a4="next_occurrence",a5="list",a6="Calendar",a7="captured",a8="max_stamina",a9="stamina",bb="reduce",bc="string",bd="fileTypeSlug",bf="factionTies",bg="level",bh="spend: ",bi="slug",bj="values",bk="trackers",bl="findIndex",bm="headline",bo="join",bp="find",bq="chg: ",br="sources",bu="npc_type",bv="paradise",bw="master",bx="skills",by="quantity",bz="Last world update turn",bA="dead",bB="forEach",bC="uncertain",bD="result",bE="Dangers",bF="soldier",bG="skill",bH=": ",bI="grows",bJ="item",bK="Canon day ",bL="place",bM="remembered",bN="$slug",bO="fields",bP="disbanded",bQ=", ",bR="offhand",bS="split",bT="isArray",bU=".",bV="items",bW="event",bX="relationships",bY="replaces",bZ="Next canon event",b$="rank",b_=" ",b0="size",b1="Not established",b2="world_changes_applied",b3="weapon",b4="resource_devil_fruits",b5="label",b6="records",b7="Player faction",b8="faction_stance",b9="upgrade_cost",cb="open",cc="faction_falls",cd="keys",cf="cactus-island",cg="advancement_history",ch="marks",ci="Day ",cj=" (",ck="wait: ",cl="maximum_core_power",cm="flunky",co="summon",cp="causes",cq="Sail voyage",cr="situation",cu="Items moved",cv="|",cw="remembered_older",cx="file",cy="Event",cz=")",cA="grand line",cB=" → ",cC="not_formed",cD="eats_fruit",cE="obligation",cF="gains_item",cG="off: ",cH="mem: ",cI="currentState",cJ="travel",cK="Quest log",cL="island",cM="new world",cN="east-blue",cO="updates",cP="Where now",cQ="played",cR="conflicts",cS="person",cT="Character",cU="current",cV="history",cW="scale",cX="due",cY="until",cZ="threat_level",c$="edition",c_="Canon day",c0="GM only. ",c1="refused",c2="-",c3="start",c4="Location",c5=" at ",c6="Deckhand",c7="game",c8="instead",c9="defeated",db="threatLevel",dc="bond",dd="faction_status",df="changed",dg=" is now ",dh="civilian",di="go: ",dj="days_remaining",dk="isPlayer",dl="is dead",dm="Dormant",dp="ended_by",dq="other_faction",dr="equip",du="flaw_files",dv="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b_).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[ay](a))},f=(game,e)=>u(game,ch,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[ch]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aH]({[e]:s})}(game,ch,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aP](e=>String(e)[bS](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a3](e),weight:t[bb]((e,t)=>e+Math.abs(t[2]),p[a3](e)&&!/^Day \d+: fought /[a3](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a$])[bo]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aZ](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cv+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cv+s:s
return a&&n[ap](e+a),n},y=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],v=/^(chg|spend|mem|go|off): /,b=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),_=y.slice(1,5),k="Next canon event",$="what changed",x="travels with the player",S=" Write what happened in outcome.",j=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,q={Igaram:"Mr. 8"},C=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],O=e=>e&&(e[ak]||e[av]),M=t=>e(t||"")[bS](c2).map(e=>e[au](0,1).toUpperCase()+e[au](1))[bo](b_),N=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[a3](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a3](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a3](t)?t[aF](/#[0-9a-f]+$/i,"")[bS](c2)[ac](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[bo](b_):e},I=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b_).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},T=I,D=["place","island","sea","world"]
function A(e,t,n){const a="["+(D[ad](n)?n:bL)+"] "+String(t??"")[aF](/\s+/g,b_).trim()[au](0,180),s=(e[bM]||[])[au](),i=(e[cw]||[])[au]()
if(s[aL](i)[aE](e=>String(e)[aQ]()===a[aQ]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function F(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return E=t?JSON.parse(t[1]):{},E}const z=e=>String(e??"")[aQ]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c2)[aF](/^-|-$/g,""),W=e=>{const t=z(e)
return E[t]||t},L=z,R=e=>e&&Array[bT](e[cp])&&e[cp][ab]?e[cp].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=W(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aI](n+c2)||a[ad](c2+n)||n[aI](a+c2))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[bp](t=>e[au](t[c3],t.last+1)[aE](e=>/arriv/i[a3](e[0])))||r[0]||i[i[ab]-1]}const P=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,J=e=>[e[al],e[aq]][aL](e[bf]||[])[aE](e=>P[a3](e?.[bi]||(bc==typeof e?e[bS]("#")[0]:""))),U=e=>e&&e[bN]&&e[av]?e[bN]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bo](""))[bo]("")}(e[av])[au](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bj](t||{})[aE](e=>null!=e))return a
const s=JSON[ay](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bU+i,o=game.currentTurn,l=await d(game,!0),c=l[ch]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(h)
return await l[aH]({marks:{...l[ch],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:D,island:z,leaving:P,left:H,happened:V,diverged:Z,reviewed:K,instead:Q,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:p??m,island:z,saga:D,leaving:P,left:H,world_update_turn:te},re=[...Object[bj]({...ie,today:p}),m,V,Z,Q,K].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bT](e)?e:Object[bj](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bT](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b0]}
game={currentState:e[cI],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bL]?.[cx]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=b(e.content,"json"),i=b(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bV][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[b0]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bc==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=y[aP](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aJ][bp](e=>e[dk]),n=G[t?.[cx]?.[ak]]
if(!n||e[cJ]||e[bk][aE](e=>"Valor combat"===e[aV]))return null
const[a,s,i,r=c4]=n,o=(t,n)=>e[bk][bp](e=>e[aV]===t)?.[bO][bp](e=>e[b5]===n),l="Set the opening in "+a+c5+s+" with "+i+aX,c=o("Do first","Now")?.[a$],d="Place "+t[aV]+c5+s+" in "+a+aX,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bL]?.[cx]?.[ak]
if(!u&&(game.currentTurn>1||!o(cK,"Main quest")?.[bV]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a$]&&(!e.state||cb===e.state))))return null
if("Not set"!==o(cK,"Current season")?.[a$]||"No season planned."!==o("Episode","Question")?.[a$]||b1!==o(bZ,cy)?.[a$])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bL]?.[cx]?.[ak]!==h[av]
if(p&&!f)return null
const m=e[aJ][bp](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cx]?.[ak]),g=c6===i?null:await game.files("Character").get(i)
if(!g&&c6!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bU}
const w=e[aJ][aE](e=>g?e[cx]?.[ak]===g[av]:e[aV]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aJ,m[aV]),p&&b("set",bL,U(h)),!p&&w||b("add",aJ,{...g?{id:U(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aV]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:c7,fields:[{kind:a$,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+c5+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[ay]({edits:v})+cz}}(game,fe)
if(he)return he
const pe=!fe[cJ]&&fe[bk][bp](e=>"Sail confirmation"===e[aV]),me=pe?.[bO]?.[0]?.[a$],ge=/^Starting /[a3](me)
if(pe&&!ge&&(P||H||(V||[])[aE](e=>/departure from/i[a3](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(P||V||Z||Q||K)&&await(game=>u(game,"jobs",cq))(game),ye=we?.departure&&!we.started
ye&&(ie[cL]=z=we.port||z,ie.leaving=P=!0),P&&(ee=null)
const ve=fe[bL]?.[aV]||"",be=fe[cJ]?.from
z=N(z),o[aE](e=>e[2]&&e[2]===W(z||ve||be))||await F(game)
const _e=fe[bk],ke=/\d+/.exec(p??m??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b5]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=p=t(ke[0]),ee&&(ee=I(ee,150))
const $e=e=>W(N(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aI](t+c2)||t[aI](e+c2)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aI](t[2]+c2))
z||=[P&&be,ve,!ve&&be][bp](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=_e[bp](e=>"On Ship"===e[aV]),qe=je?.[bO][bp](e=>b6===e.kind&&"Current Sea"===e[b5]),Ce=e(qe?.[aN]?.[0]?.ref?.[aV]||""),Oe=Ce[aQ]()
if(!H&&D){const e=Oe[ad](cM),t=e||Oe[ad](cA)||Oe[ad](bv),n=(e,t,n)=>new Error("The crew is in "+Ce+bH+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cN===D&&t)throw n("the East Blue saga",bv,cN)
if(_[ad](D)&&e)throw n(D,"fish-man-island",D)}if(!D&&z){let e=1e9
for(const t of y)for(const n of r[t]||[])Se($e(z),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),D=t)}const Me=_e[bp](e=>bZ===e[aV]),Ne=(e,t=a5)=>Me?.[bO][bp](n=>n.kind===t&&n[b5]===e),Ie=t=>(t?.[bV]||[]).map(t=>e(t[a$]||"")),Te=Ie(Ne(a6)),De=e=>Te[ac](t=>t[aI](e))[aP](t=>t[au](e[ab])[bS](cv))[ac](Boolean),Ae=s(De(bq)),Ee=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aG]<=n&&(cc===t[am]&&i===a+"-pirates"&&t[aq]?.[bi]===i&&e[aG]===n||t[ah]?.[bi]===a&&(aD===t[am]&&t[aq]?.[bi]===s||aK===t[am]&&"crew"===t.to)))),Fe=e=>Ee(e)[ac](t=>ar===lt(e)?Wt[e[aj]]&&bI===t[am]&&!j[a3](t[ah]?.[bi]):aK!==t[am]),ze=[],We=t=>![$,""][ad](e(t.outcome||"")[aQ]()[aF](/^\s+|[\s.!?]+$/g,"")),Le=s((Q||[])[ac](e=>e[bW]&&!We(e)).map(e=>e[bW])),Re=[...(Q||[])[ac](e=>e[bW]&&We(e)).map(e=>({name:e[bW],to:ar,result:T(e.outcome,400),updates:e[cO]||[]})),...(V||[]).map(e=>({name:e,to:ag})),...(Z||[]).map(e=>({name:e,to:ar}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[ay]({stay:{island:z,leaving:!(!P&&!H)}})})
se-=e.looks,ae-=e.saves}const Be=await f(game,cP)||{},Pe=Be[bA]||{},Je=e=>o[bl](t=>t[0]===e),Ue=[],Ge=[],He=[],Ve=s(),Ze=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=async e=>{const t=[...s(e[ac](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bB]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)},nt=e=>e?.[cp]?.[aE](e=>e[az]&&"intact"!==e[az]),at=[],st=[]
let it=0
const rt=e=>game.files("Character").get(e),ot=e=>game.files("Faction").get(e),lt=e=>Ze.get(e[aj])||e[az],ct=async(e,t)=>{await e[aH]({status:ag,last_fired_day:t}),it++,Ze.set(e[aj],ag),Qe.set(e[aj],t),Xe.add(e[aj])},dt=async(e,t)=>Xe[b0]>=16||it>=(Kn?14:21)?(Zn[ap](e[aj]),!1):await vn(e,t,!1,Kn?37:25)&&!await ct(e,t),ut=(e=>e[aJ][ac](e=>e[dk]).map(e=>({name:e[aV],referenceId:O(e[cx]),player:1}))[aL](e[bk][ac](e=>"Party"===e[aV])[aP](e=>e[bO]||[])[ac](e=>b6===e.kind&&b7!==e[b5])[aP](e=>(e[aN]||[]).map(e=>e.ref)[ac](Boolean))))(fe),ft=ut.map(e=>e[aV])[ac](Boolean),ht=ft[aE](e=>j[a3](e)),pt=(e,t)=>{const n=O(e)||O(e?.[cx])
return n?n===O(t):L(e?.[aV])===t[bi]},mt=fe[bk][aP](e=>/^(Split Party|Guests aboard)$/[a3](e[aV])&&e[bO]||[])[aP](e=>e[aN]||[]).map(e=>e.ref)[ac](Boolean),gt=e=>[...ut,...mt][aE](t=>pt(t,e)),wt=fe[bk][bp](e=>"Party"===e[aV])?.[bO]?.[bp](e=>b7===e[b5])?.[aN]?.[0]?.ref,yt=wt&&!/^straw hat/i[a3](wt[aV])?await ot(O(wt)||O(wt[cx])||wt[aV]):null,vt=yt?.treasury_closed&&!fe[aJ][aE](e=>e[dk]&&e[cx]&&O(e[cx])===O(yt.boss)),bt=e=>yt&&!vt&&e?.[al]&&pt(wt,e[al]),_t=Be[cQ]=[...s([...Be[cQ]||[],...!ne&&V||[]])][au](-12)
_t[ab]||delete Be[cQ]
const kt=(e,t,n)=>Pe[e]||[t?.vital_status,t?.[af]][ad](bA)?dl:/^(captured|neutralized)$/[a3](t?.[af])&&t[af]!==i.base[O(n)]?.[2]?"is "+t[af]:n&&(gt(n)||bt(t))?x:"",$t=(e,t)=>{const n=t&&!pn(e)[aE](e=>O(e)===O(t))&&kt(t[aj],t,t)
return dl!==n&&_t[ad](e[aj])?"":n},xt=[],St=[]
for(const e of Le)xt[ap]("Not ruled: "+e+bU+S)
const jt=Ne(cy,a$)?.[a$],qt=e=>Te[bp](t=>t[aI](e+bH))?.[au](e[ab]+2),Ct=qt(c3),Ot=!Me||!jt||b1===jt,Mt=/^\d+$/[a3](Ct)?t(Ct):Ot?p:0,Nt=z||ve||be||"",It=e=>{const t=W(e)
return"arlong-park"===t?"conomi-archipelago":t},Tt=e=>It(o[Je(e[aj])]?.[2]||e[aw]?.[bi]||e[aw]?.[bN]||e[aw]?.[aV]||(bc==typeof e[aw]?e[aw]:"")),Dt=[Nt,ve][ac](Boolean).map(It),At=e=>Dt[aE](t=>xe(t,e)),Et=JSON[ay](Be),Ft=Be.states||{},zt=Be.review||{},Wt=Be[c8]||{},Lt=s([...fe[aJ].map(e=>e[cx]),...ut].map(O)[ac](Boolean)),Rt=e=>Lt.has(O(e))||ft[aE](t=>L(t)===(e[bN]||e[bi])),Bt=e=>(i.needs[Je(e)]||[]).map(e=>o[e][0]),Pt=Be[cR]||{},Jt=e=>{Xt.add(e),nn()},Ut=e=>{Xt.has(e)||(xt[ap]("Missing World Event: "+e),Jt(e))},Gt=e=>Xt.has(e[aj])||Ht&&"*"!==(o[Je(e[aj])]?.[3]||"*")||At(Tt(e)),Ht=Be.hat,Vt=Be.freed,Zt=s(),Kt=s(),Qt=e=>e[1]<=p&&e[1]>=Mt
if(delete Be.freed,Ht){const e=async e=>(await tt(e[ac](e=>e[1]>=Mt).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[a3](e?.[az]))
for(const t of Be[cb]||[]){const n=o[ac](e=>e[3]===t&&Qt(e))
if(await e(n))for(const e of n)Zt.add(e[0])}for(const t of o)"*"===t[3]&&Qt(t)&&!await e(Bt(t[0]).map(e=>o[Je(e)]))&&Kt.add(t[0])}const Yt=e=>{const t=Ht&&o[Je(e)]
return!!t?.[3]&&Qt(t)&&!Zt.has(e)&&!Kt.has(e)}
for(const e of Object[cd](zt))Yt(e)&&delete zt[e]
const Xt=s((Be.local||[])[ac](e=>!Yt(e))),en=Be.passengers||{},tn=s(),nn=()=>{tn.clear()
for(const e of Object[cd](zt))tn.add(e)
for(let e=-1;e!==tn[b0];){e=tn[b0]
for(const[e,t]of Object[aN](i.needs))!Yt(o[e][0])&&t[aE](e=>Xt.has(o[e][0])||tn.has(o[e][0]))&&tn.add(o[e][0])}}
nn()
const an=new Map,sn=new Map,rn=[],on=s(),ln=s(),cn=new Map
let dn=!1
const un=e=>at[aE](t=>t[aV]===e&&ag===t.to)?2:Xe.has(e)?1:0,fn=()=>i[bV][aE](([e])=>2===un(e)&&Xe.has(e)),hn=e=>O(e)&&ah===e[bd],pn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](hn).map(e=>[O(e),e]))[bj]()],mn=async(e,t)=>{t<40&&fn()&&(t=52)
const n=o[Je(e[aj])],a=new Map,s=new Map,r=i.outcomes[e[aj]]||{}
for(const t of[...pn(e),...(e.cast||[])[ac](e=>r[e[bi]]),...Ee(e)[aP](e=>b$===e[am]?[]:[e[ah],e[cS]])])hn(t)&&a.set(O(t),t)
for(const t of[n?.[2],...Ee(e).map(e=>L(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:aw})}aw===e[aw]?.[bd]&&s.set(O(e[aw]),e[aw])
const l=[...a[cd](),...s[cd]()]
if(!ue(t+l[ac](e=>!an.has(e))[ab])||le())return null
for(const[e,t]of[[cT,a],[c4,s]]){const n=[...t[bj]()][ac](e=>!an.has(O(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>an.set(O(n[t]),e))}return l.map(e=>[an.get(e),s.has(e),e,(a.get(e)||s.get(e))[bi]])},gn=e=>/ - (Departure|Straw Hats depart) /[a3](e),wn=(e,t)=>{const n=_e[bp](e=>"Split Party"===e[aV])?.[bO][aP](e=>e[aN]||[])[ac](e=>!e[bO]?.[aE](e=>"Whereabouts & Task"===e[b5]&&/^with the party/i[a3](e[a$]))),a=pn(e)[ac](e=>j[a3](e?.[bi])),s=e=>ut[aE](t=>pt(t,e)),i=t&&a[aE](s)
return a.map(e=>[O(e),s(e)||!!i&&fe[aJ][aE](t=>"ally"===t.side&&pt(t,e)),!!n?.[aE](t=>pt(t.ref,e))])},yn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),vn=async(e,t,n,a,s,r,c=0)=>{const d=e[aj],u=Je(d),f=Bt(d),h=n&&!t&&!r&&!zt[d],m=h?[]:f[ac](e=>Xt.has(e)||tn.has(e)),g=e=>(n&&(St[ap](...e),xt[ap](d+" waits. Rule first on "+e[bo](" and ")+bU)),!1)
if(m[ab])return g(m)
if(c&&e[aG]>p)return xt[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>on.has(e)))return on.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Ye.has(e))[ab]))return on.add(d),!1
for(const[e,t]of(await tt(f))[aN]()){if(!t)return Ut(f[e]),!1
if(!Ze.has(t[aj])&&!Yt(t[aj])&&[a_,a0][ad](t[az])&&!await vn(t,null,!1,a,!1,null,c+1))return on.has(t[aj])?(on.add(d),!1):g([t[aj]])}}if(c>1&&e[aG]<Mt&&!nt(e)&&!f[aE](e=>Wt[e]))return!0
const y=gn(d)
let v
if(y&&(v=wn(e,n),t&&(n||s||e[aG]>=Mt)&&yn(v)))return xt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Jt(d),!!s
const b=Be[bC]?.[ad](d)?f[ac](e=>!Ye.has(e)):[]
if(!ue(a+b[ab]))return s||on.add(d),!1
await tt(b)
const _=await mn(e,a)
if(!_)return s||on.add(d),!1
const k=f[ac](e=>Wt[e]||ar===(Ze.get(e)||Ye.get(e)?.[az])).map(e=>e+cB+(Wt[e]||"did not happen"))
y&&(n&&t||zt[d])&&(e[aG]>p||At(Tt(e)))&&k[ap]((e[aG]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],q={people:[],places:[],names:{}},C=Ee(e),N=fe[bL]?.[aV],I={people:[],places:[],names:{}},D=o[u]?.[2],A=N&&D&&!Zt.has(d)&&!xe($e(N),$e(D))
for(const[a,c,f,h]of _){const m=i.base[f],g=pn(e)[aE](e=>O(e)===f)
if(!a||!m){!a&&g||k[ap](h+" needs a live record check")
continue}const w=c?cI:cr,y=a[w]||"",v=l(y),b=Ft[f],_=[],E=v!==(b?b[0]:m[0]),F=!c&&kt(a[aj],a,a),z=!c&&$t(e,a),W=E&&!c&&!s&&(Be.noted?.[f]?.[0]!==v||Be.noted[f][1]===u)&&!j[a3](a[bN]);(W||z&&C[aE](e=>aK===e[am]&&O(e[ah])===f))&&(q[aJ][ap](f),q.names[f]=a[aj],W&&((Be.noted||={})[f]=[v,u]))
const L=s||c||g&&F!==x&&(F||A&&Rt(a))
!c&&A&&Rt(a)&&(n||e[aG]>=p||!ft[ad](a[aj]))&&_[ap]("Here in "+N+", away from "+M(D)),E&&_[ap](y||w+" cleared"),s&&Be.at[f]?.[1]>u&&_[ap]("Later confirmed stop at "+Be.at[f][0]),(a[af]||aR)!==(b?.[2]||m[2])&&_[ap](a[af]||aR),L&&_[ab]&&!s&&(c?I.places[ap](h):(I[aJ][ap](f),I.names[f]=a[aj])),l(a.notes)!==m[1]&&_[ap](a.notes||"Notes cleared"),(a[al]?.[bi]||"")!==(b?.[3]??m[3])&&_[ap](a[al]?.[bi]||"faction changed")
const R=c?[...a[cw]||[],...a[bM]||[],a.placeMemoryState]:(a[bX]||[])[aP](e=>[e[cU],...e[cV]||[],...e.told||[]])
for(const e of R.reverse())!e||m[ad](l(e))||Be.printed?.[ad](l(e))||_[ap](e)
L&&_[ab]&&k[ap](a[aj]+" — "+_[bo](" / "))
const B=C[bp](e=>O(e[ah])===f&&aK===e[am]&&/^with /[a3](e.to))
if(B&&n&&t&&N&&D&&!A&&!_[ab]&&Rt(a)&&!ft[ad](a[aj])&&S[ap]([f,[B.to,u]]),!t&&!r||E||z||!c&&(Rt(a)||Pe[a[aj]])||b&&b[1]>=u||(t||p)<=Be.joinDay?.[f]||s&&(b||_[ab]))continue
const P=C[ac](e=>O(e[ah])===f),J=P[bp](e=>[bA,c9,a7][ad](e[am])),U=P[bp](e=>aK===e[am])?.to,G=P[bp](e=>aD===e[am])
let H=i.outcomes[d]?.[h]
J&&(H=J[am]+(J.whereabouts?". "+J.whereabouts:bU)),H||!c||!e[bm]||f!==O(e[aw])&&h!==o[u]?.[2]||(H=e[bm]),!H&&U&&(H="crew"===U?"Travels with the Straw Hats.":"gone"===U?"Out of reach.":/^with |^At sea:/[a3](U)?"Travels "+U[aF](/^At sea: /,"at sea in ")+bU:"At "+U+bU),!H&&G&&(H="Now with the "+M(G[aq][bi])+bU),r&&(H=r[bp](e=>e[aV]===a[aj])?.[a$]),H&&$[ap]({f:a,id:f,field:w,i:u,alternate:!!r,text:T((ci+(t||p)+(J&&!r?bH:". ")+H)[bS](/\s+/)[au](0,50)[bo](b_),480)})}if(s&&k[ab])return xt[ap](d+". Check the live records. "+T(k[bo](" / "),340)),!0
const E=Gt(e),F=pn(e),z=[],W=F.map(t=>{const n=an.get(O(t)),a=n?.[aj]||t[bi],s=n&&e[aG]>=Mt?kt(a,n,t):""
return!s||E&&s==x||z[ap](a+b_+s),a+cj+(n?s||"free":"broken link")+"): "+T(n?.[cr],140)}),L=E&&F[aE](gt),R=z[bo]("; ")
if(!s&&(k[ab]||R||zt[d])){if(I[aJ][ab]||I.places[ab]?Pt[d]=I:delete Pt[d],h)return!0
const t=[...f,...(e[cp]||[]).map(e=>e.condition+cj+e[az]+cz)],a=l(JSON[ay]([d,k,t,e.description,C,R,...v||[]]))
if(!n||zt[d]!==a||!K?.[ad](a)){if(n||zt[d]!==a||(dn||Le.has(d))&&!rn[aE](e=>e[bW]===d)){if(rn[ab]>=3)return n&&on.add(d),!1
delete zt[d],rn[ap]({event:d,reviewed:a,proposed:T(e.description,320),people:W[au](0,6),...R&&{cannot_be_there:R},requires:t[au](0,6).map(e=>T(e,220)),changed:k[au](0,6).map(e=>T(e,380))}),zt[d]=a,nn(),E&&cn.set(d,L)}return!1}}if(c&&(nt(e)||e[aG]>=Mt&&Gt(e)))return Jt(d),!1
if(it+$[ac](e=>!sn.has(e.id))[ab]>20)return on.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b2])(e)&&!Ae.has(e[aj])&&(w(bq,[...Ae,e[aj]])[ab]>2||(Ae.add(e[aj]),0))))(e))return on.add(d),!1
if((n&&Xt[a1](d)||zt[d])&&(delete zt[d],nn()),h&&q[aJ][ab]&&(Pt[d]=q),t&&!s){q[aJ][ab]?Pt[d]=q:delete Pt[d]
for(const[e,t]of Object[aN](Pt))Je(e)<u&&(t[aJ]=t[aJ][ac](e=>!C[aE](t=>O(t[ah])===e&&[aK,aD][ad](t[am]))||(delete t.names[e],!1)),t[aJ][ab]||t.places[ab]||delete Pt[e])}if(!k[ab])for(const[e,t]of S)en[e]=t
ln.add(d)
for(const e of $)(!sn.has(e.id)||sn.get(e.id).i<u)&&(sn.has(e.id)||it++,sn.set(e.id,e))
return!0},bn=s([...Le,...Re[ac](e=>ag!==e.to).map(e=>e[aV]),...Object[cd](zt),...Object[cd](Be.ruled||{})]),_n=s(Re[ac](e=>ag===e.to).map(e=>e[aV])),kn=async e=>e&&e[aG]<=p&&!nt(e)&&!(gn(e[aj])&&yn(wn(e,!0)))&&!!await mn(e,se-39)&&!pn(e)[aE](t=>{const n=an.get(O(t)),a=n&&kt(n[aj],n,t)
return a&&!(a==x&&Gt(e))})
for(const e of[..._n]){const t=[e]
for(const n of t){const a=Bt(n)[ac](e=>!_n.has(e)&&!t[ad](e)&&(Xt.has(e)||tn.has(e)))
if(a[aE](e=>bn.has(e))||(a[ab]||n!==e)&&!await kn((await tt([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)_n.has(e)||(_n.add(e),Re[ap]({name:e,to:ag}))}if(Re.sort((e,t)=>Je(e[aV])-Je(t[aV])),at[ap](...Re[au](0,16)),st[ap](...Re[au](16)),at[ab]){const t=await tt(at.map(e=>e[aV]))
for(let n=0;n<at[ab];n++){const a=t[n],s=at[n]
a?(et.add(a[aj]),Be.ruled&&delete Be.ruled[a[aj]],Je(a[aj])<0&&a.world_changes?.[aE](e=>aD===e[am])?xt[ap]("Use World Update with recruit for "+a[aj]+bU):ag!==a[az]&&ar!==a[az]||a[az]===s.to?Ze.has(a[aj])||(a[az]===s.to||await vn(a,ag===s.to?p:null,!0,se-39,!1,s[cO])?(Ze.set(a[aj],s.to),Ye.set(a[aj],a),Ye.set(s[aV],a),a[az]!==s.to&&(ag===s.to&&e(a[bm]||"").trim()&&Ke[ap](a),s[bD]&&(Wt[a[aj]]=s[bD]),await a[aH](ag===s.to?{status:ag,last_fired_day:p}:{status:ar,...s[bD]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+p+". "+s[bD]}:{}}),ag===s.to?(Qe.set(a[aj],p),Xe.add(a[aj])):Ve.add(a[aj]),it++,Ue[ap](a[aj]+bH+s.to))):(s[bD]&&((Be.ruled||={})[a[aj]]={outcome:s[bD],updates:s[cO]}),on.has(a[aj])&&ze[ap](s))):He[ap](a[aj]+" is already "+a[az])):Ge[ap](s[aV])}}if(Le[b0])for(const e of await tt([...Le][au](0,3)))e&&await vn(e,null,!1,50)
const $n=[],xn=D?r[D]:null
let Sn=null
if(ht&&xn){const e=xn[bl](e=>e[1]>=p),t=e<0?xn[ab]:e
Sn=B(xn,Nt,n(0,t-(P?1:0)))
const a=ve?B(xn,ve,n(0,t)):null
P||null==te||!z||!Sn||a&&a[c3]===Sn[c3]||(P=!0,Sn=B(xn,Nt,n(0,t-1)))}const jn=qt("scan")
let qn=jn&&!Vt?n(0,Je(jn)):0
"end"!==jn||Vt||(qn=o[ab])
for(const e of Be.wait||[])!tn.has(e)&&!Xt.has(e)&&!Yt(e)&&Je(e)>=0&&(!Be[bC]?.[ad](e)||o[Je(e)][1]<=p&&!Te[ad](ck+e))&&(qn=a(qn,Je(e)))
const Cn=[...s([...Te[ac](e=>e[aI](ck)).map(e=>e[au](6)),...Xt])][ac](e=>Je(e)>=0&&!Yt(e)),On=[]
let Mn=qn
for(;Mn<o[ab]&&o[Mn][1]<=p&&On[ab]<(fn()||Be.thin?7:16);Mn++)Yt(o[Mn][0])||On[ap](o[Mn])
for(const e of o)Kt.has(e[0])&&!On[ad](e)&&On[ap](e)
const Nn=o[bl](e=>e[1]>p),In=qt("ahead"),Tn=In?Je(In):-1,Dn=Nn<0?-1:n(Nn,Tn>=0&&o[Tn][1]>p?Tn:Nn)
let An=Dn<0?[]:o[au](Dn,Dn+8)
const En=Cn.map(e=>o[Je(e)]),Fn=[...o[ac](e=>Zt.has(e[0])),...Sn?xn[au](Sn[c3],Sn.last+1)[ac](e=>!Yt(e[0])&&!Zt.has(e[0])):[]],zn=s(Fn.map(e=>e[0]))
for(const e of Ve)delete zt[e],Xt[a1](e)
nn()
const Wn=[...new Map([...En,...On,...An,...Fn].map(e=>[e[0],e]))[bj]()],Ln=Wn.map(e=>e[0]),Rn=Ln[ab]?await tt(Ln):[],Bn=new Map(Ln.map((e,t)=>[e,Rn[t]])),Pn=e=>{const t=Bn.get(e),n=t&&lt(t)
return a_===n||a0===n}
for(let e=1;e<(Be.thin?1:3)&&Dn>=0&&!(An[ac](e=>Pn(e[0]))[ab]>=5);e++){const e=o[au](Dn+An[ab],Dn+An[ab]+8)
if(!e[ab])break
const t=await tt(e.map(e=>e[0]))
e[bB]((e,n)=>Bn.set(e[0],t[n])),An=An[aL](e)
for(const t of e)Wn[ad](t)||Wn[ap](t)}Wn.sort((e,t)=>Je(e[0])-Je(t[0]))
const Jn=Wn.map(e=>Bn.get(e[0])),Un=e=>Pn(Wn[e]?.[0]),Gn=[cf,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](L(ve))?ve:Nt,Hn=cf===L(Gn),Vn=i[bV][ac](([e,t])=>!Yt(e)&&t<=p||Ye.has(e)).map(e=>e[0])
await tt([...Ae,...Vn])
const Zn=[],Kn=ht&&!H&&!Hn&&Wn[aE](([e],t)=>Un(t)&&zn.has(e)&&/ - Arrival (at|in) /[a3](e))
for(let e=0;e<Wn[ab];e++){const t=Jn[e],[n,a]=Wn[e]
if(!t&&a<=p&&Ut(n),Un(e)&&!on.has(n)&&!tn.has(n))if(a<=p&&nt(t))await vn(t,null,!1,25)&&Jt(n)
else if(a<Mt&&!zn.has(n)&&!Xt.has(n))await dt(t,a)
else if(ht&&!H&&!Hn&&zn.has(n)&&/ - Arrival (at|in) /[a3](n)){if(!await vn(t,p,!1,25))continue
await ct(t,p),Ue[ap](t[aj]+": resolved (the crew reached it)")}else(a<=p||(P||H)&&zn.has(n))&&await vn(t,null,!1,25)&&a<=p&&Gt(t)&&Jt(n)}const Qn=e=>tn.has(e)||on.has(e),Yn=[]
if(ht&&(P||H))for(let e=0;e<Wn[ab];e++)Un(e)&&!Qn(Wn[e][0])&&zn.has(Wn[e][0])&&Yn[ap]({name:Wn[e][0],day:Wn[e][1],causes:R(Jn[e])})
const Xn=s(Yn.map(e=>e[aV])),ea=Nt?It(Nt):"",ta=e=>{const t=It(e)
return xe(ea,t)},na=!!z&&!P&&!H,aa=[],sa=[]
for(let t=0;t<Wn[ab];t++){const[n,a]=Wn[t],s=nt(Jn[t])
if(!Un(t)||Qn(n)||a>p||a<Mt&&!s&&!Xt.has(n)||Xn.has(n))continue
const i=Jn[t]&&Jn[t].danger
if(i&&i.id&&cL===i[cW]&&cX===(i.starts||cX)&&na&&e(i.where||"")[bS]("+")[aE](ta)&&!s){aa[ap]({name:n,day:a})
continue}if(ht&&!P&&zn.has(n))continue
const r=Jn[t],o=Tt(r)
if(Xt.has(n)||s||At(o))sa[ap]({name:n,day:a,causes:R(r)})
else{if(!await dt(r,a))continue
a>Mt&&e(r[bm]||"").trim()&&Ke[ap](r),Ue[ap](r[aj]+": resolved (off-screen)")}}const ia=Wn[ac]((e,t)=>e[1]<=p&&Un(t)&&!tn.has(e[0])&&(Cn[ad](e[0])||On[ad](e))).map(e=>e[0])[au](0,9),ra=On[bp](e=>{const t=Wn[aZ](e)
return t>=0&&Un(t)&&!tn.has(e[0])&&e[1]<=p&&!ia[ad](e[0])}),oa=ra?Je(ra[0]):Mn,la=oa>=o[ab]?"end":o[oa][0],ca=oa<o[ab]&&o[oa][1]<=p&&!ra&&ia[ab]<9
let da="",ua=!1
for(let e=0;e<Wn[ab];e++)if(Wn[e][1]>p&&Un(e)){da=Wn[e][0]
break}!da&&Dn>=0&&Dn+An[ab]<o[ab]&&(da=o[Dn+An[ab]][0],ua=!0)
const fa=await tt(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=fa[e]
if(!a||H)continue
const s=lt(a),r=aM==typeof a[a4]?a[a4]:n
if(!(a_!==s&&a0!==s||r>p))if(r<Mt&&!nt(a)&&it<16){if(!await vn(a,r,!1,20))continue
await ct(a,r)}else(r>=Mt||nt(a))&&await vn(a,null,!1,10)&&sa[ap]({name:t,day:r,causes:R(a)})}if(!at[ab]&&!it&&ue(30)&&Be.at){const e=Object[aN](en)[bp](([e])=>!Lt.has(e)),t=e||Object[aN](Be.at)[bp](([e,[,t]])=>!Ft[e]&&o[t]&&!Be.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await tt([i]))[0],l=ag===r?.[az]&&r[aW]&&Ee(r)[aE](e=>aK===e[am]&&O(e[ah])===n&&e.to===a)
l||xt[ap]("Confirm "+i+" against the live records."),l&&!await vn(r,r[aW],!1,23,!0)||((Be.inspected||=[])[ap](s),e&&(sn.has(n)&&(Be.at[n]=[a,s]),delete en[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of sn[bj]()){await e[aH]({[n]:s})
const r=Ft[t]||[]
r[0]=i?cQ:l(s),r[1]=a,Ft[t]=r}const ha=Date.now()-oe>(ne||2200),pa=Ne(bE),ma=new Map(Ie(pa)[ac](Boolean).map(e=>[e[bS](cv)[0],e])),ga=[...ma[bj]()][bo]("\n"),wa=e=>{const[n,a,s,i,r,o,l,...c]=e[bS](cv)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bo](cv)}},ya=e=>[e.id,e[cW],e.where,e[cY],e.chance,e.seen,e[aq]||"",e.meet][bo](cv),va=new Map,ba=async e=>(va.has(e)||va.set(e,await ot(e)),va.get(e)),_a=["destroyed",bP,"remnant"],ka=[],$a=async(e,t,n)=>{if(!e||_a[ad](e[az]))return
const a={}
n&&cC===e[az]&&(a[az]=a0)
for(const n of[cZ,db])C[aZ](t)>C[aZ](e[n]||dm)&&(a[n]=t)
Object[cd](a)[ab]&&(await e[aH](a),it++,ka[ap](e[aj]+(a[az]?" is now active":"")+(a[cZ]||a[db]?(a[az]?", threat ":" threat rises to ")+t:"")))},xa=s()
for(const e of Ye[bj]())if(e&&Array[bT](e.ends_danger)&&ag===lt(e))for(const t of e.ends_danger)xa.add(t),ma[a1](t)
for(const n of s(Ye[bj]())){const s=n&&n.danger
if(!s||Qn(n[aj])||!s.id||!s[cW]||xa.has(s.id)||ha&&!Xe.has(n[aj]))continue
if(s[dp]&&e(s[dp])!==n[aj]){const[t]=await tt([e(s[dp])])
if(t&&ag===lt(t)){ma[a1](e(s.id))
continue}}const r=n[aj],l=e(s.id),c=s[cW],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[aq]||null,m=s.threat||dm,g=s.starts||cX,w=e(s.meet||"")[aF](/\|/g,"/"),y=lt(n)
if(![a_,a0,ag][ad](y)){ma[a1](l)
continue}const v=nt(n),b=o[bp](e=>e[0]===r),_=i.films[bp](e=>e[0]===r),k=b?b[1]:_?aM==typeof n[a4]?n[a4]:_[1]:p,$=ag===y
if(!$&&!ln.has(r)&&!v)continue
const x=!h||!Xe.has(n[aj])&&ma.has(l)&&null==te?null:await ba(h)
if(x&&$&&(Xe.has(n[aj])||cC===x[az])&&await $a(x,m,!0),x&&_a[ad](x[az])){ma[a1](l)
continue}if(!($||cX===g&&k<=p&&!v)){ma[a1](l)
continue}const S=ma.has(l)?wa(ma.get(l)):null,j=na&&d[bS]("+")[aE](ta),q=Qe.has(n[aj])?Qe.get(n[aj]):aM==typeof n[aW]?n[aW]:k,C=$?j&&Xe.has(n[aj])?q:a(q,k):k
if($&&!Xe.has(n[aj])&&!S&&u&&a(q,k)+u<p){ma[a1](l)
continue}const O=u?$&&S&&!Xe.has(n[aj])&&aq!==S[cY]?t(S[cY]):C+u:aq
aM==typeof O&&O<p?ma[a1](l):ma.set(l,ya({id:l,scale:c,where:d,until:O,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ma]){const a=wa(n)
if(aq!==a[cY]&&t(a[cY])<p)ma[a1](e)
else if(null!=te){const t=a[aq]?await ba(a[aq]):null
t&&_a[ad](t[az])&&ma[a1](e)}}const Sa=Oe[ad](cM)?"new_world":Oe[ad](bv)||Oe[ad](cA)?bv:Oe[ad]("blue")?"four_blues":"",ja=[],qa=[],Ca=[],Oa=s()
for(const[e,t]of[...ma]){const n=wa(t),a=n.meet+(aq===n[cY]?"":" (until Day "+n[cY]+cz),s=cL===n[cW]&&n.where[bS]("+")[aE](ta)
s&&na?n.seen||(ja[ap](a),Oa.add(e),ma.set(e,ya({...n,seen:"1"}))):!n.seen||na&&s||ma.set(e,ya({...n,seen:""})),"sea"===n[cW]&&Sa&&n.where===Sa&&!na?qa[ap](a):"world"===n[cW]&&Ca[ap](a)}for(const t of aa[au]()){const n=Ye.get(t[aV]),a=n&&n.danger?[t[aV],e(n.danger.id)]:null
a&&ma.has(a[1])?t.tell=Oa.has(a[1]):(aa.splice(aa[aZ](t),1),sa[ap]({name:t[aV],day:t.day,causes:n?R(n):[]}))}const Ma=[...ma[bj]()][au](-16).map(e=>({text:T(e,160),state:cb})),Na=Ma.map(e=>e[a$])[bo]("\n")!==ga,Ia=/grand line|paradise|new world/[a3](Oe)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Ta=[],Da=[],Aa=[]
de=1+(Ae[b0]>=3&&!at[ab]&&!Kn?14:0)
const Ea=ue(2)?await f(game,"Forms")||{}:null,Fa=s(Ea&&Ea.done||[]),za=s(Ea&&Ea.wait||[]),Wa=Ea?[...Fa][bo](cv)+"/"+[...za][bo](cv):"",La=Ea?i.forms[ac](([e,t,,n])=>!Fa.has(e)&&(n||!Yt(e))&&(Ye.has(e)||za.has(e)||p>=t)):[]
let Ra=0
for(;Ra<La[ab]&&ue(1+La[au](0,Ra+1)[ac](e=>!Ye.has(e[0]))[ab]);)Ra++
La[au](Ra)[bB](e=>za.add(e[0]))
const Ba=await tt(La[au](0,Ra).map(e=>e[0])),Pa=[]
for(La[au](0,Ra)[bB](([e,t,n,a],s)=>{const i=Ba[s]
if(!i||Qn(e))return
const r=lt(i)
if(ar===r)return Fa.add(e),void za[a1](e)
ag===r||a&&p>=t&&(Yt(e)||ln.has(e))?Pa[ap]([e,n]):(Yn[aE](t=>t[aV]===e)||sa[aE](t=>t[aV]===e))&&Aa[ap](e+" opens "+n[bo](bQ))});Pa[ab]&&!ue(1+Pa[aP](e=>e[1])[ab]);){const[e,t]=Pa.pop()
Da[ap](...t),za.add(e)}const Ja=Pa[aP](e=>e[1])
if(Ja[ab]){const e=await game.files("Form").getMany(Ja)
let t=0
for(const[n,a]of Pa){let s=!0
for(let n=0;n<a[ab];n++){const n=e[t++]
n&&!n.awakened&&(n.source&&n[ah]&&!ue(2)?(Da[ap](n[aj]),s=!1):n.source&&n[ah]&&!(await rt(n[ah])||{sources:[]})[br]?.[aE](e=>O(e)===O(n.source))?s=!1:it+1>=ae||le()?(Da[ap](n[aj]),s=!1):(await n[aH]({awakened:!0}),it++,Ta[ap]({form:n[aj],kind:n.kind||""})))}s?(Fa.add(n),za[a1](n)):za.add(n)}}de--,Ea&&Wa!==[...Fa][bo](cv)+"/"+[...za][bo](cv)&&it<ae&&ue(1)&&(await h(game,"Forms",{done:[...Fa],wait:[...za]}),it++)
const Ua=e=>Ee(e)[ac](e=>aK===e[am]&&e[ah]&&e.to),Ga=[...Xe][ac](e=>ag===(Ze.get(e)||ag)&&Ua(Ye.get(e))[ab]),Ha=Ga[ab]>0||[...Ve][aE](e=>Ua(Ye.get(e))[ab])||Te[aE](e=>/^(go|off): /[a3](e)),Va=Ne(cu),Za=s((Va&&Va[bV]||[]).map(e=>e[a$])),Ka=[],Qa=[],Ya=[],Xa=i[bV].map(([e])=>Ye.get(e)),es=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bi]===t[bN]),ts=(e,t)=>({slug:e[bN],referenceId:e[av],fileTypeSlug:t}),ns={},as=async e=>{if(!ue(3))return ns
const t=await rt(e)||(q[e]?await rt(q[e]):null),n=t?null:await ot(e),a=t||n,s=t?a2:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cT:"Faction").get(a.$id,{include:[s]}),field:s}:ns:null}
for(const e of i[bV].map((e,t)=>t).sort((e,t)=>un(i[bV][t][0])-un(i[bV][e][0]))){const[t,n,a,s]=i[bV][e],r=Xa[e]
if(!r||Qn(t))continue
const o=lt(r)
if((!r[cp]?.[ab]&&ln.has(t)||ag===o)&&ar!==o&&(ht&&ag===o||(s||!ht)&&p>=n))for(const[e,n,s]of a){const a=T(e+bH+n+cB+(s||"gone"),150)
if(Za.has(a))continue
if(it+2>ae||Ka[ab]>=(Ha?2:3)||!ue(2)||le()){Qa[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await as(n),l=i&&s&&o&&o!==ns?await as(s):null
if(o===ns||l===ns){Qa[ap](a)
continue}if([o,l][aE](e=>a2===e?.field&&$t(r,e[cx]))){Ya[ap](a),Za.add(a)
continue}const c=o?(o[cx][o.field]||[]).map(e=>({...e})):[],d=i?c[bp](e=>es(e[bJ],i)&&(e[by]||0)>0):null
if(Ya[ap](a),Za.add(a),!d)continue
d[by]-=1
const u={}
if(a2===o.field&&!c[aE](e=>es(e[bJ],i)&&(e[by]||0)>0)){const e={...o[cx][aO]||{}}
let t=!1
for(const n of[b3,bR,"worn"])e[n]&&es(e[n],i)&&(e[n]=null,t=!0)
const n=e[aS]||[]
n[aE](e=>es(e,i))&&(e[aS]=n[ac](e=>!es(e,i)),t=!0),t&&(u[aO]=e)}if(await o[cx][aH]({[o.field]:c[ac](e=>(e[by]||0)>0).map(e=>({...e,item:e[bJ]})),...u}),it++,s&&l){const e=(l[cx][l.field]||[]).map(e=>({...e})),t=e[bp](e=>es(e[bJ],i))
t?t[by]=(t[by]||0)+1:e[ap]({item:i,quantity:1}),await l[cx][aH]({[l.field]:e.map(e=>({...e,item:e[bJ]}))}),it++}Ka[ap](e+(s?cB+s:" leaves play")+cj+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cz)}}de=0
const ss=[...s([...De(bq),...Xe,...[...Ve][ac](e=>Fe(Ye.get(e))[ab])])],is=[],rs=[]
let os=0,ls=0,cs=Ha?1:0,ds=!1
const us=e=>{is[ap](e)},fs=De(bh),hs=ss[ab]?await tt(ss):[]
for(let t=0;t<ss[ab];t++){const r=hs[t],o=Fe(r)
if(!r||/^(sch|act)/[a3](lt(r))||r[b2]||!o[ab])continue
const l=o[bb]((e,t)=>e+(/s_fr/[a3](t[am])?3:/s_fa/[a3](t[am])?2:1),0),c=o[bb]((e,t)=>e+(t[ah]?1:0)+(t[aq]?1:0)+(dc===t[am]||b8===t[am]?1:0)+(cD===t[am]?3:0)+(t.moves||[])[ab],0)
if(os>=4||os&&cs+o[ab]>12||!ue(c)||it+l+1>ae||le()){rs[ap](ss[t])
continue}const d=o[ac](e=>bI===e[am]&&e[ah]).map(t=>e(t[ah][bi]||t[ah][aV]||t[ah])+"  ")
if(ds||d[ab]&&fs[ab]&&w(bh,[...s([...fs,...d])])[ab]>2){ds=!0,rs[ap](ss[t])
continue}os++,cs+=o[ab]
const u=r[aj][aF](/^\[[A-Z0-9]+\] \d+ - /,""),f=e=>us("Not applied: "+e+u+cz)
for(const t of o){const s=t[ah]?await rt(t[ah]):null,o=t[aq]?await ot(t[aq]):null,l={},c=t[ah]&&!s&&(t[ah][bi]||t[ah])||t[aq]&&!o&&(t[aq][bi]||t[aq])
if(c){f(t[am]+": no file "+e(c)+cj)
continue}if(s&&(Pe[s[aj]]||bA===s[af])){f(s[aj]+" is dead ("+t[am]+bQ)
continue}const d=bI===t[am]?j[a3](t[ah]?.[bi])&&$t(r,s):$t(r,s)||aD===t[am]&&s&&bt(s)&&x
if(d!==x||bI!==t[am])if(d)f(s[aj]+b_+d+cj+t[am]+bQ)
else{if(aD===t[am]&&s&&o){const e=(s[bf]||[])[ac](e=>e),n=ts(o,aq)
e[aE](e=>es(e,o))||(l[bf]=[...e,n]),t.primary&&(l[al]=n),a7===s[af]&&a7===i.base[O(s)]?.[2]&&(l[af]=aR)
const a=(o.roster||[])[ac](e=>e),r=e=>es(e.member,s)
a[aE](r)||(await o[aH]({roster:[...a,{member:ts(s,ah)}]}),it++),us(s[aj]+" joins "+o[aj])}else if("leaves_faction"===t[am]&&s&&o){const e=e=>es(e,o)
l[bf]=(s[bf]||[])[ac](t=>!e(t)),e(s[al])&&(l[al]=null)
const t=(o.roster||[])[ac](e=>e&&!es(e.member,s))
t[ab]!==(o.roster||[])[ac](e=>e)[ab]&&(await o[aH]({roster:t}),it++),us(s[aj]+" leaves "+o[aj])}else if([c9,a7,bA][ad](t[am])&&s)(bA===t[am]||a7===t[am]&&aR===(s[af]||aR))&&(l[af]=t[am]),us(s[aj]+b_+t[am])
else{if(cc===t[am]&&o&&!_a[ad](o[az])){await o[aH]({status:t[dd]||bP}),it++,us(o[aj]+b_+(t[dd]||bP))
continue}if(dc===t[am]&&s&&t[cS]){const e=await rt(t[cS])
if(e){const i=(s[bX]||[])[au](),o=t=>t&&es(t[cS],e),c=i[bl](o),d=c<0?{person:ts(e,ah),bond:"",status:a0,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cV]||[])[au]()}
d[aV]=e[aj]
for(const e of["trust","affection","respect","fear",cE])aM==typeof t[e]&&(d[e]=n("fear"===e||cE===e?0:-5,a(5,t[e])))
t[dc]&&(d[dc]=t[dc]),t[cU]&&(d[cU]=t[cU]),d[cV]=g(d[cV],ci+(Qe.get(r[aj])||p)+bH+u),c<0?i[ap](d):i[c]=d,l[bX]=i,us(s[aj]+" now sees "+e[aj]+" as "+(t[dc]||df))}}else if(b8===t[am]&&o&&t[dq]&&t.stance){const e=await ot(t[dq])
if(e){const n=(e.relations||[])[au](),a=n[bl](e=>e&&es(e[aq],o)),s={...a<0?{}:n[a],faction:ts(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aH]({relations:n}),it++,us(e[aj]+dg+t.stance[aF]("_",b_)+" toward "+o[aj])
continue}}else if((cF===t[am]||"loses_item"===t[am])&&s&&t[bJ]){const n=e=>e&&(e[ak]&&t[bJ][ak]?e[ak]===t[bJ][ak]:(e[bi]||e)===(t[bJ][bi]||t[bJ])),a=(s[a2]||[])[au](),i=a[aE](e=>n(e[bJ])),r=e(t[bJ][bi]||t[bJ])[aF](/-/g,b_)
if(cF===t[am]){i||(l[a2]=a[aL]([{item:t[bJ],quantity:1,key:e(t[bJ][bi]||t[bJ][ak]||bJ)}]))
const o={...s[aO]||{}}
b3!==t[dr]||n(o[b3])||(l[aO]={...o,...l[aO]||{},weapon:t[bJ]}),bR!==t[dr]||n(o[bR])||(l[aO]={...o,...l[aO]||{},offhand:t[bJ]}),"accessory"!==t[dr]||(o[aS]||[])[aE](n)||(l[aO]={...o,...l[aO]||{},accessories:(o[aS]||[])[aL]([t[bJ]])}),Object[cd](l)[ab]&&us(s[aj]+" now has the "+r+(t[dr]&&"carried"!==t[dr]?cj+t[dr]+cz:""))}else if(i){l[a2]=a[ac](e=>!n(e[bJ]))
const e={...s[aO]||{}}
let t=!1
for(const a of[b3,bR])n(e[a])&&(e[a]=null,t=!0);(e[aS]||[])[aE](n)&&(e[aS]=(e[aS]||[])[ac](e=>!n(e)),t=!0),t&&(l[aO]=e),us(s[aj]+" no longer has the "+r)}}else if(cD===t[am]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[bp](e=>e.kit_name===t.fruit),r=o||await rt(t[cS]),c=s&&s[aC]||[],d=e&&r&&!(s&&(s[br]||[])[aE](e=>/-no-mi/[a3](e&&(e[bi]||e[bN]))))&&(i?cb===i.state&&O(i[aq]||i[ah])===r[av]&&(r[b4]||[])[aE](e=>e.id===i.id):bA===r.vital_status||/: dead\b/[a3](r[cr]||""))
d&&s&&(l[br]=[...s[br]||[],e],l[aC]=[...c,...(t.moves||[])[ac](e=>!c[aE](t=>O(t[ao])===O(e[ao])))]),d&&i&&(await r[aH]({resource_devil_fruits:r[b4][ac](e=>e.id!==i.id)}),await n[aH]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),it+=2),us((s?s[aj]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bI===t[am]&&s){const n=ft[aE](t=>e(t)[aQ]()===e(s[aj])[aQ]()),a=s[bg]||1
if(!n&&t[bg]>a){l[bg]=t[bg],fs[ap](s[aj])
const e=t[bg]-a
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bu]]??10)),s[a9]>=s[a8]&&(l[a9]=s[a9]+e*(bw===s[bu]?8:4)),l[cg]=[...s[cg]||[],{kind:bg,label:"Canon: "+u+": level "+a+" -> "+t[bg]}]}if(!n&&t.moves?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bi]||e[bN]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bi]&&t[bi]&&e[bi]===t[bi]),i=(s[aC]||[]).map(e=>({...e})),r=[],o=[...s[br]||[]],c=await game.files("Technique").getMany(t.moves.map(e=>e&&e[ao]||""))
for(const[l,d]of t.moves[aN]()){if(!d||!d[ao]||i[aE](e=>a(e[ao],d[ao])))continue
if(!c[l]){us("Technique "+e(d[ao][bi]||"?")+" is gone: "+s[aj]+" did not learn it ("+u+cz)
continue}const t={technique:d[ao],core_power:d[aA]||1,ultimate_slot:d[aB]||0},f=d[bY]?i[bl](e=>a(e[ao],d[bY])):-1
if(d[bY]&&f<0)us(s[aj]+bH+e(d[bY][bi]||n(d[bY]))+" is not on the sheet, so "+e(d[ao][bi]||n(d[ao]))+" was not added ("+u+cz)
else{f>=0?i[f]=t:i[ap](t),r[ap](e(d[ao][bi]||n(d[ao]))[aF](/-/g,b_))
for(const t of c[l][br]||[])/^(armament|observation|conquerors)-haki$/[a3](e(t&&(t[bi]||t[bN])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bi]||n[bN]))===e(t[bi]||t[bN]))&&o[ap](t)}}o[ab]>(s[br]||[])[ab]&&(l[br]=o),r[ab]&&(l[aC]=i,l[bg]||fs[ap](s[aj]),us(s[aj]+" learns "+r[bo](bQ)))}const i=[dh,"grunt",bF,"officer","boss","saga-boss","legend"]
t[aT]&&i[aZ](t[aT])>i[aZ](s[aT]||dh)&&(l[aT]=t[aT]),Object[cd](l)[ab]&&us(s[aj]+" grows"+(l[bg]?" to level "+l[bg]:"")+(l[aT]?cj+l[aT]+cz:""))}}if(s&&null!=t[b$]&&ar!==lt(r)&&!$t(r,s)){const e=O(s),n=Je(r[aj])
n>=(Be.ranks?.[e]??-1)&&((Be.ranks||={})[e]=n,t[b$]&&!J({primaryFaction:l[al]||s[al]})?(Be.owed||={})[e]=t[b$]:(s.rank_held||"")!==t[b$]&&(l.rank_held=t[b$],us(s[aj]+(t[b$]?dg+t[b$]:" holds no rank now"))))}if(s&&Object[cd](l)[ab]&&(await s[aH](l),it++,l[af]||al in l)){const e=Ft[O(s)]||[i.base[O(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[O(s)]?.[2]||aR,al in l&&(e[3]=l[al]?.[bi]||""),Ft[O(s)]=e}}}await r[aH]({world_changes_applied:!0}),it++,is[ab]&&us("("+u+cz)}const ps=[]
for(const e of s(fs)){if(ps[ab]||os||ls>1||!ue(32)||it+2>ae||le()){ps[ap](e)
continue}const t=await rt(e)
if(!t)continue
const n={$type:ah,name:t[aj]}
for(const e of[bg,bu,aY,bx,aC,"flaws","hp",a9,"race_mods","stat_mods",du,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON.parse(JSON[ay](n)),t[bg]||1,t[bu],await X(game,n)),s={}
for(const e of[aY,bx,aC,t.hp>=t.max_hp&&"hp",t[a9]>=t[a8]&&a9])null!=a[e]&&(s[e]=a[e])
Object[cd](s)[ab]&&(await t[aH](s),it++),ls++}let ms=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&it<ae&&(await e[aH]({current_year:t}),it++,ms=t)}catch(e){}let gs=-1
for(let e=0;e<Wn[ab];e++)if(Un(e)&&Wn[e][1]>p){gs=e
break}const ws=[]
for(let e=0;e<Wn[ab]&&ws[ab]<5;e++)Un(e)&&Wn[e][1]>p&&ws[ap]({name:Wn[e][0],day:Wn[e][1],days_remaining:Wn[e][1]-p})
const ys=De(di),vs=De(cG),bs=[...s(ys[aL](Ga))],_s=[...s(vs[aL]([...Ve][ac](e=>Ua(Ye.get(e))[ab])))],ks=[...s(De(cH)[aL](Ke.map(e=>e[aj])))],$s=[],xs=13-ia[ab]-w(bq,rs)[ab]-w(bh,ps)[ab]>0
let Ss=0
for(const t of ks){const n=ue(6)&&it+3<=ae
if(xs&&w(cH,$s[aL]([t]))[ab]<2&&(!n||Ss>=2||le())){$s[ap](t)
continue}if(!n){us("Not remembered at its place: "+t)
continue}const a=Ke[bp](e=>e[aj]===t)||(await tt([t]))[0],s=a&&ag===(Ze.get(t)||a[az])&&e(a[bm]||"").trim()?Tt(a):"",i=a&&a[aw]&&aw===a[aw][bd]?a[aw]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch(e){r=null}const o=r&&A(r,ci+(Qe.get(t)||a[aW]||p)+bH+e(a[bm]).trim(),"world")
try{o&&(await r[aH](o),it++,Ss++,(Be.printed||=[])[ap](l(o[bM][o[bM][ab]-1])))}catch(e){}}const js=[],qs=[]
let Cs=!1
for(const e of[...Be[c$]||[],...Ke.map(e=>[Tt(e),e[bm].trim()])])At(e[0])?Be[c$]?.[ad](e)&&qs[ap](e):js[ab]<5?js[ap](e[1]):(qs[ap](e),Cs=!0)
if((qs[ab]||Be[c$])&&(Be[c$]=qs),ue(7)&&it+3<=ae){const e=await d(game,!1),t=e?.[ch]?.News
if(t?.[ab]){Object[cd](E)[ab]||await F(game)
const n=e=>{const t=It(N(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[a3](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bL][cx]?.[bd]),s=be||(a?z:ve),i=e.jobs?.[cq],r=be&&fe[cJ].to?n(be)!==n(fe[cJ].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bT](t)&&t[aE](e=>n(e)===n(s))))||!js[ad](e)&&(js[ab]>=5?(o="",!0):(js[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),it++),Be.calendarNewsFrom=l[ab]?o:""}}let Os=[],Ms=[]
if(bs[ab]||_s[ab]){const t=13-ia[ab]-w(bq,rs)[ab]-w(bh,ps)[ab]-($s[ab]?1:0)
if((os>=2||Ka[ab]>=2||ls||!ue(4)||le())&&w(di,bs)[ab]+w(cG,_s)[ab]<=t)Os=bs,Ms=_s
else{let t=0
const s=n(0,a(8,se-ce-3)),i=bs[ac](e=>Ye.has(e)||t++<s)
Os=bs[ac](e=>!i[ad](e))
const r=await tt(i),o=Be.at||={},l=Be.off||=[]
i[bB]((t,n)=>{for(const a of Ua(r[n])){const n=O(a[ah]),s=Je(t)
!n||Rt(a[ah])||Pt[t]?.[aJ][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],$n[ap](e(a[ah][bi]||n)+bH+a.to))}})
for(const e of _s)l[ad](e)||l[ap](e)}}Object[cd](Ft)[ab]&&(Be.states=Ft),Object[cd](Wt)[ab]&&(Be[c8]=Wt)
const Ns=s(Be[bC]||[])
for(const e of Ve){for(const[t,n]of Object[aN](i.needs))n[ad](Je(e))&&Ns.add(o[t][0])
const t=Be.off||=[]
Wt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Ns)[ag,ar][ad](Ze.get(e)||Ye.get(e)?.[az])&&Ns[a1](e);(Be[bC]||Ns[b0])&&(Be[bC]=[...Ns])
const Is=[...st,...ze],Ts=!!Be.thin
let Ds=Cs||on[b0]||Is[ab]||Os[ab]||Ms[ab]||ha||Zn[ab]||ca||ua||rs[ab]||ps[ab]||Da[ab]||Qa[ab],As=it||Ue[ab]||!H&&(oa!=qn||da!=In)||js[ab]||$n[ab]||Os[ab]<ys[ab]||Ms[ab]<vs[ab]||le()
const Es=!P&&!H&&(re||at[ab]||Be.refill)
delete Be.refill
let Fs=!1
const zs=()=>{Ds=!ne,Be.refill=1,Fs=!0,Ts||(As=1)}
if(Es&&Ds)Be.refill=1
else if(Es){const e=Object[cd](zt)[ac](e=>!rn[aE](t=>t[bW]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&rn[ab]<3;){const n=e[au](t,t+(3-rn[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Ye.has(e))[ab])||le()){zs()
break}dn=1
const a=await tt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[a_,a0][ad](lt(s))?(await vn(s,null,!1,2),zt[t]||(As=1)):(delete zt[t],nn(),As=1)}if(dn=0,on[b0]){zs()
break}}}(Be[cR]||Object[cd](Pt)[ab])&&(Be[cR]=Pt),(Be.local||Xt[b0])&&(Be.local=[...Xt])
for(const[e,[,t]]of Object[aN](en))(Be.at?.[e]?.[1]>=t||Ft[e]?.[1]>t)&&delete en[e]
Object[cd](en)[ab]&&(Be.passengers=en),(Be.wait||Xt[b0]||tn[b0]||Ns[b0])&&(Be.wait=[...s([...tn,...Ns,...Xt])],Be.review=zt),Ds||H||(Be.calendarDay=p,P||delete Be.fresh),Fs||Ds&&!As?Be.thin=1:delete Be.thin
const Ws=sa[ac]((e,t)=>t<8||e[aV][aI]("[MOV]")),Ls=[...Ws,...Yn[au](0,12)].map(e=>e[aV]),Rs=(e,t,n=e=>e[bW])=>{const a=rn[ac](t).map(n)
return a[ab]?bQ+e+bH+JSON[ay](a):""},Bs=e=>!e[aU]&&cn.get(e[bW]),Ps=rn[ab]?"Run Next Canon Event with reviewed: "+JSON[ay](rn.map(e=>e.reviewed))+Rs("happened",Bs)+Rs(c8,e=>!e[aU]&&!Bs(e),e=>({event:e[bW],outcome:$}))+Rs(ar,e=>e[aU])+bU:Ls[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Ls.map(e=>JSON[ay](e))[bo](bQ)+bU:null,Js=!Ds&&ye,Us=Js&&!Yn[aE](e=>e.day<=p),Gs=rn[ab]||sa[ab]||Yn[ab],Hs=Be.asked===me
!Us||Gs&&!Hs&&Be.sail!==me?Js&&(Be.asked=me,Be.ask=Ps):(Be.sail=me,delete Be.asked,delete Be.ask)
const Vs=Us&&Gs&&Be.sail===me,Zs=Js&&(Vs||Hs||/^ship/[a3](fe[bL]?.[cx]?.[bd]))?"Run Sail with progress true.":null
JSON[ay](Be)!==Et&&await h(game,cP,Be)
const Ks=e=>game.currentState.update({trackers:{[k]:e}})
let Qs=null
const Ys=w(bq,rs)[aL](w(bh,ps),w(cH,$s))[aL](w(di,Os),w(cG,Ms)),Xs=e=>({text:T(e,160),state:cb})
if(H){if(Me&&Na||Ys[bo]("\n")!==Te[ac](e=>v[a3](e))[bo]("\n")){const t=(Me&&Me[bO]||[])[ac](e=>!(a5===e.kind&&bE===e[b5])).map(t=>a5===t.kind&&a6===t[b5]?{...t,items:(t[bV]||[])[ac](t=>!v[a3](e(t[a$]||"")))[aL](Ys.map(Xs))[au](0,16)}:t)
Ys[ab]&&!t[aE](e=>a5===e.kind&&a6===e[b5])&&t[ap]({kind:a5,label:a6,hidden:!0,items:Ys.map(Xs)}),await Ks({lasts:c7,fields:Ma[ab]?t[aL]([{kind:a5,label:bE,hidden:!0,items:Ma}]):t})}}else{const e=Ne(bz,a$),t=null!=te?"Turn "+te:e?e[a$]:"Not yet run"
let a,s,i,r
if(gs>=0){const[e,t,o]=Wn[gs]
Qs={name:e,day:t,days_remaining:n(0,t-p),place:o?M(o):null,causes:R(Jn[gs])}
const l=o&&!(zn.has(e)&&!P)
a=e,s=Qs[dj],i=ee||(ht?l?bK+t+". It waits for the crew at "+M(o)+(Ht&&Wn[gs][3]?bU:" until that day, then check its causes."):bK+t+". It happens when its causes hold, not by date.":bK+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Jn[gs]},fields:[{kind:a$,label:c_,text:ci+t}]}]}else a=ca||ua?"Reading the calendar":"None left in the calendar",s=0,i=ee||(ca||ua?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:c7,fields:[{kind:a$,label:cy,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aM},{kind:a$,label:"Timing",text:T(i,160)},{kind:b6,label:"Canon event file",each:[{kind:a$,label:c_,text:"Unknown"}],entries:e},{kind:a$,label:bz,text:T(t,160)},{kind:a5,label:a6,hidden:!0,items:["scan: "+la,"ahead: "+da,"start: "+Mt][aL](ia.map(e=>ck+e))[aL](Ys)[au](0,16).map(Xs)},...Za[b0]?[{kind:a5,label:cu,hidden:!0,items:[...Za][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Ma[ab]?[{kind:a5,label:bE,hidden:!0,items:Ma}]:[]]})
try{await Ks(o(r))}catch(e){await Ks(o(r.map(e=>({...e,ref:{name:e.ref[aV]}}))))}}const ei=xt.map(e=>c0+e),ti=(e,t,n)=>e[ab]&&ei[ap](t+e[bo]("; ")+n)
js[ab]&&ei[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),rn[ab]&&ei[ap](c0+rn.map(e=>e[bW]+(e[aU]?" cannot happen off-screen: "+e[aU]+". Rule it diverged unless played.":cn.has(e[bW])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+S:" happens off-screen unless played: its people are free."+S)+(e[df][0]?b_+T(e[df][0],210)[aF](/[^.…]$/,"$&."):""))[bo](b_)),ti(He,"Not changed: ",". A settled canon event keeps its ruling."),ti(Ge,"No World Event file is called: ",". Use the exact names given.")
const ni=e=>Ta[ac](t=>"era"===t.kind===e).map(e=>e.form),ai=ni(!0),si=ni(!1)
if(ai[ab]&&ei[ap]("New lasting looks opened: "+ai[bo](bQ)+". Run Transform with the character and that form when they are in a scene."),si[ab]&&ei[ap]("Forms now Ready: "+si[bo](bQ)+bU),ms&&ei[ap]("A new year began: it is now "+ms+bU),ti(is,"The world changed: ",". Tell the player only what their character would hear."),ti(Ka,"Canon items changed hands: ",bU),on[b0]&&ei[ap]("World changes are waiting, so "+on[b0]+" canon event(s) wait for the next run."),ti(Aa,"If it took place in play, name it in happened: ",bU),Zt[b0]&&!P&&!H)for(const[e]of Fn)aa[ab]<6&&Zt.has(e)&&Pn(e)&&!Qn(e)&&!aa[aE](t=>t[aV]===e)&&aa[ap]({name:e,day:p,tell:1})
if(aa[ab]){const e=aa[ac](e=>e.tell),t=e[ab]
ei[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:aa).map(e=>e[aV])[bo]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ti(ka,"Factions changed: ",bU),ti(ja,"Danger on this island: ",". Put it in a scene during this stay."),ti(qa,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ti(Ca,"World danger: ",". Use it in news and rumor."),ti(Ia,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Vs?ei[ap]("The port check is done. Open rulings wait for the next calendar check."):sa[ab]&&ei[ap](sa[ab]+" canon event(s) are due without the crew and need a ruling."),Yn[ab]&&!Vs&&ei[ap](Yn[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),ei[ap](H?Yn[ab]?"":"Nothing of that stay is open.":Qs?"Next: "+Qs[aV]+" (canon day "+Qs.day+bQ+Qs[dj]+" days by the calendar).":ua||ca?"Still reading the calendar.":"No canon event is still to come.")
const ii={reviewed:Is[ab]?K:null,instead:Is[ac](e=>e[bD]).map(e=>({event:e[aV],outcome:e[bD],updates:e[cO]})),happened:Is[ac](e=>ag===e.to).map(e=>e[aV]),diverged:Is[ac](e=>ar===e.to&&!e[bD]).map(e=>e[aV])},ri=Object[aN]({...ie,...ii})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bT](e)&&!e[ab])).map(([e,t])=>e+bH+JSON[ay](t))
return{tell_them:ei[ac](Boolean)[bo](b_),...rn[ab]?{review:rn}:{},...ne&&{firsts:St,say:ei},next_call:Vs?Zs:rn[ab]?Ps+" If all rulings must wait, stop without calling again.":Ps||Zs,run_again:Ds&&As?"Run Next Canon Event again with "+(ri[ab]?ri[bo](bQ):"no input")+bU:null,next:Qs,upcoming:ws,due_now:Ws,behind_you:Yn[au](0,12),marked:Ue,news:js,due_here:aa.map(e=>({name:e[aV],day:e.day})),dangers:ja[ab]||qa[ab]||Ca[ab]?{here:ja,at_sea:qa,world:Ca}:null,forms_opened:Ta.map(e=>e.form),items_moved:Ka,world_changes:is,moved:$n[au](0,12)}})})
const H=e=>null==e?null:bc==typeof e?e:e[ak]||e[bi]||null,V=(e,t)=>(e?.innate?.[bx]||[])[ac](e=>{return a=t,H((n=e)[bG])===H(a[bG])&&(n[ax]||"")===(a[ax]||"")
var n,a})[bb]((e,t)=>e+(t[b$]||1),0),Z=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[b9]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aL](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>H(t.flaw)===H(n.flaw)&&((t[ax]||"")===(n[ax]||"")||!(t[ax]&&n[ax])&&new Set(e[ac](e=>H(e.flaw)===H(t.flaw)&&e[ax]).map(e=>e[ax]))[b0]<2))(s,e,n))?0:Z(t,Math.max(1,n[b$]||1),0)}
function Y(e,t,s,i){const r=JSON.parse(JSON[ay](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bc==typeof t?t:t[ak]]||n[bc==typeof t?t:t[bi]]||null},c=e=>l(i[bG],e),d=e=>l(i[ao],e),u=r[bg]||1,f=r[bu]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aV],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bg]=h,r[bu]=p
const g=e=>{const t=d(e[ao])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bG])
if(!e)return null
t+=Z(e,n(1,a[b$]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[ao])
return Boolean(t)&&("none"===t.core||t.mode&&ao!==t.mode)},b=e=>{const t=d(e[ao])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aM==typeof t[cl]?t[cl]:23)}
if((()=>{for(const e of r[aC]||[]){const t=y(d(e[ao]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aC]||[]){const t=g(e)
if(null==t){m[c1][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(b(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const _=25+3*(h-1),k=h+7,$=(r.flaws||[])[bb]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[du]||[])[bp](e=>H(e.flaw)===H(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=h,(bw===(t=p)?25+7*(e-1):[bF,cm,co][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},C=()=>(r[bx]||[])[bb]((e,t)=>e+Z(c(t[bG])||{},t[b$],V(r,t)),0),O=(e,t=r[bx])=>(t||[])[bb]((t,a)=>t+((c(a[bG])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bb]((e,t)=>e+t.initial+n(0,a[b$]-1)*t.per_rank,0),0),M=()=>r[aC]||[],N=["strength","agility","mind","spirit","guts"],I={...r[aY]||{}},T=N[bb]((e,t)=>e+(I[t]||0),0)
if(T>_)m[c1][ap]("attributes over budget ("+T+"/"+_+"): unchanged")
else if(T>0){const e={}
for(const t of N)e[t]=(I[t]||0)/T
for(const t of N)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-N[bb]((e,t)=>e+I[t],0)
for(;t>0;){const n=N[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||N[aZ](t)-N[aZ](n)),I[n[0]]++,t--}r[aY]=I}for(let e=!0;e;){e=!1
const t=(r[bx]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[b$]-e.k[b$]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bG])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[b$]+V(r,n)+1>K(t,h)||(t[b9]||0)<=0||q()-C()<t[b9]||(n[b$]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return bw===t?l+2+(e-1):[bF,"swarm",co][ad](t)?6+2*s+3*i+3*r+4*o:cm===t?3+s+2*n(0,e-5):l})(h,p)+O("technique_points")-M()[bb]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),A=()=>M()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),E=(e,t)=>e[aA]+1<=b(e)&&w(e)+1<=t
for(;;){const e=A()[ac](e=>w(e)<h&&E(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||M()[aZ](e)-M()[aZ](t)),e[0][aA]++}const F=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&E(t,h+3)&&(t[aA]++,e=!0)}for(const e of M()[ac](e=>e[aB]>0&&null!=w(e)))for(;E(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c1][ap]("technique points overspent before build-up ("+D()+cz)
for(const e of M()){const t=w(e)
null!=t&&t>h+3&&m[c1][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>O(t)-O(t,e[bx]||[]),L=r[aY]||{},R=cm===p?15:Math.ceil((50+5*L.strength+10*L.guts+10*h+(z[dv]||0)+W(dv))*(bw===p?2:[bF,co][ad](p)?.5:1))+S("healthBonus"),B=(8+2*L.spirit+2*L.mind+4*h+(z[a8]||0)+W(a8))*(bw===p?2:1)+S("staminaBonus")
return aM==typeof e.hp&&(r.hp=R),aM==typeof e[a9]&&(r[a9]=B),m.attributes_left=_-N[bb]((e,t)=>e+((r[aY]||{})[t]||0),0),m.skill_left=q()-C(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-M()[ac](e=>e[aB]>0)[ab]),m.max_hp=R,m[a8]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bi]))[ac](Boolean),n=t(e[aC],ao),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bB]((e,t)=>{e&&(i[ao][n[t]]=e)})
const r=a[aP](e=>e&&"boost"===e.core?t(e.skill_grants,bG):[]),o=[...s(t(e[bx],bG)[aL](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bB]((e,t)=>{e&&(i[bG][o[t]]=e)}),i}
