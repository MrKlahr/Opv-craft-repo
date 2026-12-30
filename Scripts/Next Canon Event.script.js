// $craft {"referenceId":"01a1e342-31a5-7154-a049-c90d8c610b5a","metadata":{"script":{"version":2},"schemaVersionId":"file-designation-metadata:v14"}}
const ab="length",ac="filter",ad="includes",af="operationAvailability",ag="resolved",ah="$name",aj="character",ak="referenceId",al="technique",am="primaryFaction",ao="change",ap="push",aq="faction",ar="diverged",au="slice",av="$referenceId",aw="location",ax="specialization",ay="stringify",az="status",aA="core_power",aB="ultimate_slot",aC="techniques",aD="joins_faction",aE="some",aF="replace",aG="update",aH="start_day",aI="startsWith",aJ="people",aK="entries",aL="goes_to",aM="concat",aN="number",aO="equipped",aP="flatMap",aQ="toLowerCase",aR="available",aS="accessories",aT="threat_rank",aU="cannot_be_there",aV="name",aW="last_fired_day",aX=". Run Do First for the exact update().",aY="attributes",aZ="indexOf",a$="text",a_="scheduled",a0="active",a1="delete",a2="inventory",a3="test",a4="findIndex",a5="next_occurrence",a6="list",a7="Calendar",a8="captured",a9="max_stamina",bb="stamina",bc="reduce",bd="string",bf="fileTypeSlug",bg="factionTies",bh="advancement_history",bi="level",bj="spend: ",bk="slug",bl="values",bm="trackers",bo="headline",bp="join",bq="find",br="chg: ",bu="grows",bv="sources",bw="npc_type",bx="paradise",by="master",bz="skills",bA=": ",bB="quantity",bC="Story moves",bD="Last world update turn",bE="dead",bF="forEach",bG="uncertain",bH="result",bI="Dangers",bJ="soldier",bK="skill",bL="item",bM="Canon day ",bN="place",bO="remembered",bP="$slug",bQ=".",bR="fields",bS="disbanded",bT=", ",bU="offhand",bV="split",bW="isArray",bX="items",bY="event",bZ="relationships",b$="Next canon event",b_="rank",b0=" ",b1="size",b2="Not established",b3="world_changes_applied",b4="source",b5="weapon",b6="moves",b7="resource_devil_fruits",b8="label",b9="records",cb="Player faction",cc="keys",cd="faction_stance",cf="upgrade_cost",cg="open",ch="faction_falls",ci="cactus-island",cj="marks",ck=" at ",cl="Day ",cm=" (",co="wait: ",cp="replaces",cq="maximum_core_power",cr="flunky",cu="summon",cv="causes",cw="Sail voyage",cx="situation",cy="Items moved",cz="|",cA="remembered_older",cB="file",cC="Event",cD=")",cE="grand line",cF=" → ",cG="not_formed",cH="eats_fruit",cI="obligation",cJ="gains_item",cK="off: ",cL="mem: ",cM="currentState",cN="travel",cO="Quest log",cP="island",cQ="new world",cR="east-blue",cS="updates",cT="Where now",cU="played",cV="conflicts",cW="person",cX="Character",cY="current",cZ="history",c$="scale",c_="due",c0="until",c1="threat_level",c2="edition",c3="Canon day",c4="GM only. ",c5="refused",c6="-",c7="start",c8="Location",c9="Deckhand",db="game",dc="instead",dd="defeated",df="threatLevel",dg="bond",dh="faction_status",di="changed",dj=" is now ",dk="civilian",dl="go: ",dm="days_remaining",dp="isPlayer",dq="is dead",dr="Dormant",du="ended_by",dv="source_mastery",dw="other_faction",dx="equip",dy="flaw_files",dz="max_health"
const e=String,t=Number,n=Math.max,a=Math.min,s=e=>new Set(e)
let i,r={},o=[]
function l(t){let n=2166136261
for(const a of e(t||"")[aF](/\s+/g,b0).trim())n=Math.imul(n^a.codePointAt(0),16777619)
return(n>>>0).toString(36)}const c="Script Memory",d=async(game,e)=>await game.files(c).get(c)||(e?await game.files(c).create({name:c,description:"Scripts' own bookkeeping. Leave it as it is.",marks:{},jobs:{},fight:{}}):null),u=async(game,e,t)=>{const n=await d(game,!1),a=n&&n[e]&&n[e][t]
return null==a?null:JSON.parse(JSON[ay](a))},f=(game,e)=>u(game,cj,e),h=(game,e,t)=>async function(game,e,t,n){const a=await d(game,!0),s={...a&&a[cj]||{}}
if(null==n||""===n){if(!(t in s))return
delete s[t]}else s[t]=n
await a[aG]({[e]:s})}(game,cj,e,t),p=/\b(?:sav(?:ed?|ing) |rescu|betray|kill(?!er)|murder|sacrific|abandon|dying|died|death)/i,m=e=>(e||[])[aP](e=>String(e)[bV](/; (?=Day \d+: )/)).map(e=>{const t=[...e.matchAll(/(\w+) ([+-]\d)(?=[^()]*\)$)/g)]
return{text:e,moved:t,dated:/^Day \d+: /[a3](e),weight:t[bc]((e,t)=>e+Math.abs(t[2]),p[a3](e)&&!/^Day \d+: fought /[a3](e)?3:0)}})
function g(e,t){let n=[...e||[],t]
for(;n[ab]>3;){const e=m(n[au](0,2)).sort((e,t)=>e.dated-t.dated),t=()=>e.map(e=>e[a$])[bp]("; ")
for(;t()[ab]>600&&e[1]?.dated;)e.splice(e[aZ](e[ac](e=>e.dated).sort((e,t)=>e.weight-t.weight)[0]),1)
n=[t()[au](0,600),...n[au](2)]}return n}const w=(e,t)=>{const n=[]
let a=""
for(const s of t)a&&(e+a+cz+s)[ab]>160?(n[ap](e+a),a=s):a=a?a+cz+s:s
return a&&n[ap](e+a),n},y=["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],v=/^(chg|spend|mem|go|off): /,b=(t,n)=>JSON.parse(new RegExp("```"+n+"\\s*([\\s\\S]*?)```").exec(e(t||""))[1]),_=y.slice(1,5),k="Next canon event",$="what changed",x="travels with the player",S=" Write what happened in outcome.",j=/\b(luffy|zoro|nami|usopp|sanji|chopper|robin|franky|brook|jinbe)\b/i,q={Igaram:"Mr. 8"},O=["Dormant","Emerging","Developing","Escalating","Critical","Crisis"],C=e=>e&&(e[ak]||e[av]),M=t=>e(t||"")[bV](c6).map(e=>e[au](0,1).toUpperCase()+e[au](1))[bp](b0),N=e=>{const t=String(e||"").trim(),n=/#[0-9a-f]{6,}$/i[a3](t)
return/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i[a3](t)?e:n||/^[a-z0-9À-ɏ]+(-[a-z0-9À-ɏ]+)+$/[a3](t)?t[aF](/#[0-9a-f]+$/i,"")[bV](c6)[ac](Boolean).map(e=>e[0].toUpperCase()+e[au](1))[bp](b0):e},I=(e,t)=>{const n=String(e??"")[aF](/\s+/g,b0).trim()
return n[ab]>t?n[au](0,t-1).trimEnd()+"…":n},T=I,D=["place","island","sea","world"]
function A(e,t,n){const a="["+(D[ad](n)?n:bN)+"] "+String(t??"")[aF](/\s+/g,b0).trim()[au](0,180),s=(e[bO]||[])[au](),i=(e[cA]||[])[au]()
if(s[aM](i)[aE](e=>String(e)[aQ]()===a[aQ]()))return null
for(s[ap](a);s[ab]>8;)i[ap](s.shift())
for(;i[ab]>100;)i.splice(0,2,(i[0]+" | "+i[1])[au](0,400))
return i[ab]?{remembered:s,remembered_older:i}:{remembered:s}}let E={}
async function F(game){const e=await game.files("Lore").get("Script Data - Town Map"),t=/```json\s*([\s\S]*?)```/.exec(String(e&&e.content||""))
return E=t?JSON.parse(t[1]):{},E}const z=e=>String(e??"")[aQ]().normalize("NFD")[aF](/[\u0300-\u036f'’"]/g,"")[aF](/[^\p{L}\p{M}\p{N}]+/gu,c6)[aF](/^-|-$/g,""),W=e=>{const t=z(e)
return E[t]||t},L=z,R=e=>e&&Array[bW](e[cv])&&e[cv][ab]?e[cv].map(e=>({condition:e.condition||"",status:e[az]||"intact",evidence:e.evidence||""})):void 0
function B(e,t,n){const a=W(t)
if(!a)return null
const s=t=>{const n=e[t][2]
return!!n&&(a===n||a[aI](n+c6)||a[ad](c6+n)||n[aI](a+c6))},i=[]
for(let t=0;t<e[ab];t++){if(!s(t))continue
let n=t
for(;n+1<e[ab]&&s(n+1);)n++
i[ap]({start:t,last:n}),t=n}if(!i[ab])return null
const r=i[ac](e=>e.last>=(n||0))
return r[bq](t=>e[au](t[c7],t.last+1)[aE](e=>/arriv/i[a3](e[0])))||r[0]||i[i[ab]-1]}const P=/^(marines|world-government|cipher-pol|impel-down-jailers|knights-of-god|sword|smokers-pursuit|g-\d+|\d+\w*-marine-branch|marine-\d+\w*-branch)$/,J=e=>[e[am],e[aq]][aM](e[bg]||[])[aE](e=>P[a3](e?.[bk]||(bd==typeof e?e[bV]("#")[0]:""))),U=e=>e&&e[bP]&&e[av]?e[bP]+"#"+function(e){const t=String(e),n=1+(t[ab]+8>>6),a=new Array(16*n).fill(0)
for(let e=0;e<t[ab];e++)a[e>>2]|=t.charCodeAt(e)<<e%4*8
a[t[ab]>>2]|=128<<t[ab]%4*8,a[16*n-2]=8*t[ab]
const s=[],i=[7,12,17,22,5,9,14,20,4,11,16,23,6,10,15,21]
for(let e=0;e<64;e++)s[e]=0|Math.floor(4294967296*Math.abs(Math.sin(e+1)))
let r=1732584193,o=-271733879,l=-1732584194,c=271733878
for(let e=0;e<a[ab];e+=16){let t=r,n=o,d=l,u=c
for(let r=0;r<64;r++){const o=r>>4,l=0===o?r:1===o?(5*r+1)%16:2===o?(3*r+5)%16:7*r%16,c=u,f=i[4*o+r%4],h=t+(0===o?n&d|~n&u:1===o?n&u|d&~u:2===o?n^d^u:d^(n|~u))+s[r]+a[e+l]|0
u=d,d=n,n=n+(h<<f|h>>>32-f)|0,t=c}r=r+t|0,o=o+n|0,l=l+d|0,c=c+u|0}return[r,o,l,c].map(e=>[0,8,16,24].map(t=>(e>>>t&255).toString(16).padStart(2,"0"))[bp](""))[bp]("")}(e[av])[au](0,8):null,G={"019eea2a-6d6e-7ed4-89cf-4011af367f13":["Shell Town","Execution Yard","Rika"],"019ef65b-c032-7ec4-963a-a6d465d7fe86":["Conomi Archipelago","Southwest Bent Pier","Deckhand"],"019f1513-6a8b-7e14-b62e-e355ff2578cc":["Baratie Middle Deck","Preparation Floor","Zeff","Ship Compartment"],"019f139f-b33f-7bfc-aa8b-684d47d1f581":["Syrup Village","The Village Green","Ninjin"],"019f33af-f53e-7868-bf13-a54cdf54d0b5":["Rain Dinners","West Gaming Hall","Crocodile"],"019f387c-6ca2-70d4-862f-071aa2250c43":["Ryugu Palace","Palace doors","Neptune"],"019f38f8-6e51-714c-b784-e4143a90a60c":["Inside Dr. Kureha's Castle","West Ward","Kureha"],"019f75dc-19ce-7c74-ac96-644d5bdc2688":["Franky House","Workshop floor","Zambai"]}
export default defineScript({description:"Update the calendar, forms, items and dangers. Report news and events needing a ruling.",beforeNarrationTrigger:"Event is Not established, the crew reaches an island or sea, a canon event plays out or fails, a new day.",input:{today:{type:"integer",optional:true,minimum:0,description:"Day number if changing day. Defaults to Time."},day:{type:"integer",optional:true,minimum:0,description:"Same as today."},saga:{type:"string",optional:true,enum:["east-blue","paradise","water-7","thriller-bark","summit-war","fish-man-island","dressrosa","whole-cake-and-reverie","wano","final"],description:"Straw Hats' path only. Default: the island's saga."},island:{type:"string",optional:true,description:"The island when docked. Default: scene or departure port."},leaving:{type:"boolean",optional:true,description:"At cast-off copy only the inputs in Sail’s next_call."},left:{type:"boolean",optional:true,description:"After entering a new sea, run again with the old saga and left true."},happened:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names to resolve as played."},diverged:{type:"array",optional:true,items:{type:"string"},description:"Exact World Event names made impossible by play."},reviewed:{type:"array",optional:true,items:{type:"string"},description:"Copy the current reviewed codes with your rulings on changed facts."},instead:{type:"array",optional:true,items:{type:"object",properties:{event:{type:"string"},outcome:{type:"string"},updates:{type:"array",optional:true,items:{type:"object",properties:{name:{type:"string"},text:{type:"string"}}}}}},description:"Exact event and outcome. Optional updates [{name,text}]: places, offstage people."},timing:{type:"string",optional:true,description:"Omit at departure. Else give a cause changing the next event's date."},world_update_turn:{type:"integer",optional:true,minimum:0,description:"World Update only: the current turn."},ms:{type:"integer",optional:true,description:"Leave out."}},run:async(c,{game})=>async function(game,e,t,n){const a=await n()
if(a.run_again||a.done&&a.update_key||Object[bl](t||{})[aE](e=>null!=e))return a
const s=JSON[ay](a)
let i=0
for(let e=0;e<s[ab];e++)i=31*i+s.charCodeAt(e)|0
const r=s[ab]+bQ+i,o=game.currentTurn,l=await d(game,!0),c=l[cj]?.["Bare runs"],u=c?.t===o?c.s:{},f=u[e]===r,h="Same answer as before. "+(a.next_call||"Send happened or diverged inside input as the last answer asks, or play the scene.")
if(u[e]===r+"!")throw new Error(h)
return await l[aG]({marks:{...l[cj],"Bare runs":{t:o,s:{...u,[e]:r+(f?"!":"")}}}}),f?{...a,tell_them:h}:a}(game,"nextCanonEvent",c,async()=>{let{today:p,day:m,saga:D,island:z,leaving:P,left:H,happened:V,diverged:Z,reviewed:K,instead:Q,timing:ee,world_update_turn:te,ms:ne}=c,ae=ne?20:null!=te?24:28,se=ne?64:96
const ie={today:p??m,island:z,saga:D,leaving:P,left:H,world_update_turn:te},re=[...Object[bl]({...ie,today:p}),m,V,Z,Q,K].every(e=>null==e),oe=Date.now(),le=()=>Date.now()-oe>(ne||2e3)
let ce=0,de=0
const ue=e=>ce+e+de<=se
{const e=game,t=(e,n,a)=>{if(!e||"object"!=typeof e||n>3)return
const s=e[av]||e[ak]
if(s)a.add(s)
else for(const s of Array[bW](e)?e:Object[bl](e))t(s,n+1,a)},n=(e,n)=>{if(!e||!n||!Array[bW](n.include))return 0
const a=s()
for(const s of n.include)t(e[s],0,a)
return a[b1]}
game={currentState:e[cM],currentTurn:e.currentTurn,files:t=>{const a=e.files(t)
return{get:async(e,t)=>{ce++
const s=await a.get(e,t)
return ce+=n(s,t),s},getMany:async(e,t)=>{ce+=e[ab]
const s=await a.getMany(e,t)
for(const e of s)ce+=n(e,t)
return s},create:(e,t)=>a.create(e,t)}}}}const fe=await game.currentState.get()
if(await async function(game,e){return"019fa048-c88b-755b-9ac4-bc0f659c3863"===e[bN]?.[cB]?.[ak]&&(await f(game,"Corrida")||"High Noon — Corrida Colosseum Combat Crucible"===e.time)}(game,fe))return{tell_them:"Corrida Combat Trials has no calendar or season. Follow Do First."}
await(async game=>{const e=await game.files("Lore").get("Canon Calendar")
try{r=b(e.content,"json"),i=b(e.content,"state")
const t=i.recruitments
if(!i.forms[ab]||!i[bX][ab]||!i.films||4!==t[ab]||4!==s(t.map(e=>e[2]))[b1]||t[aE](e=>6!==e[ab]||!Number.isInteger(e[1])||e[1]<1||e[aE]((e,t)=>!(1===t||t>3&&null===e||bd==typeof e&&e.trim()))))throw 0}catch{throw new Error("Nothing was changed. Open Get updates and take the Canon Calendar page.")}o=y[aP](e=>r[e]||[]).map((e,t)=>[e,t]).sort((e,t)=>e[0][1]-t[0][1]||e[1]-t[1]).map(([e])=>e)})(game)
const he=await async function(game,e){const t=e[aJ][bq](e=>e[dp]),n=G[t?.[cB]?.[ak]]
if(!n||e[cN]||e[bm][aE](e=>"Valor combat"===e[aV]))return null
const[a,s,i,r=c8]=n,o=(t,n)=>e[bm][bq](e=>e[aV]===t)?.[bR][bq](e=>e[b8]===n),l="Set the opening in "+a+ck+s+" with "+i+aX,c=o("Do first","Now")?.[a$],d="Place "+t[aV]+ck+s+" in "+a+aX,u=c===l||c===d,f="019ec2b2-bed6-7810-8ec2-b8ff1e9c99a0"===e[bN]?.[cB]?.[ak]
if(!u&&(game.currentTurn>1||!o(cO,"Main quest")?.[bX]?.[aE](e=>"Decide what to do about the trouble in front of you."===e[a$]&&(!e.state||cg===e.state))))return null
if("Not set"!==o(cO,"Current season")?.[a$]||"No season planned."!==o("Episode","Question")?.[a$]||b2!==o(b$,cC)?.[a$])return null
const h=await game.files(r).get(a)
if(!h)return{tell_them:"The opening place "+a+" is missing. Find the original place and restore it before starting the calendar."}
const p=e[bN]?.[cB]?.[ak]!==h[av]
if(p&&!f)return null
const m=e[aJ][bq](e=>"019fae64-58f5-7079-8f89-6192fe42eecc"===e[cB]?.[ak]),g=c9===i?null:await game.files("Character").get(i)
if(!g&&c9!==i)return{tell_them:"Find the original Character file for "+i+" before opening at "+a+bQ}
const w=e[aJ][aE](e=>g?e[cB]?.[ak]===g[av]:e[aV]===i),y=!p&&!m&&w
if(y&&(t.area===s||c===d||!t.area&&!e.map&&u))return null
const v=[],b=(e,t,n)=>v[ap]({id:"current-state",op:e,field:t,value:n})
m&&b("remove",aJ,m[aV]),p&&b("set",bN,U(h)),!p&&w||b("add",aJ,{...g?{id:U(g)}:{name:i,what:"A deckhand on a moored pirate launch"},position:s,how:"here",side:"Rika"===i?"ally":"neutral"}),(p||t.area!==s)&&b("set","people["+t[aV]+"].position",s)
const _=y?d:l
return c!==_&&await game.currentState.update({trackers:{"Do first":{hidden:!0,lasts:db,fields:[{kind:a$,label:"Now",text:_}]}}}),{tell_them:"Open in "+a+ck+s+" with "+i+". Send next_call exactly as written. Then run Do First again. No travel time passes.",next_call:"update("+JSON[ay]({edits:v})+cD}}(game,fe)
if(he)return he
const pe=!fe[cN]&&fe[bm][bq](e=>"Sail confirmation"===e[aV]),me=pe?.[bR]?.[0]?.[a$],ge=/^Starting /[a3](me)
if(pe&&!ge&&(P||H||(V||[])[aE](e=>/departure from/i[a3](e))))return{tell_them:"The ship is in port. End the reply at the Set sail card. Close the visit after cast-off.",next_call:null,run_again:null}
const we=ge&&!H&&null==te&&(P||V||Z||Q||K)&&await(game=>u(game,"jobs",cw))(game),ye=we?.departure&&!we.started
ye&&(ie[cP]=z=we.port||z,ie.leaving=P=!0),P&&(ee=null)
const ve=fe[bN]?.[aV]||"",be=fe[cN]?.from
z=N(z),o[aE](e=>e[2]&&e[2]===W(z||ve||be))||await F(game)
const _e=fe[bm],ke=/\d+/.exec(p??m??fe.time?.day??/\bday\s+(\d+)/i.exec(fe.time?.[b8]||fe.time)?.[1])
if(!ke)throw new Error("Nothing was changed. The Time tracker names no day. Run Next Canon Event with today: the day number.")
ie.today=p=t(ke[0]),ee&&(ee=I(ee,150))
const $e=e=>W(N(e)),xe=(e,t)=>!!e&&!!t&&(e===t||e[aI](t+c6)||t[aI](e+c6)),Se=(e,t)=>!!e&&!!t[2]&&(e===t[2]||e[aI](t[2]+c6))
z||=[P&&be,ve,!ve&&be][bq](e=>e&&o[aE](t=>Se($e(e),t)))||""
const je=_e[bq](e=>"On Ship"===e[aV]),qe=je?.[bR][bq](e=>b9===e.kind&&"Current Sea"===e[b8]),Oe=e(qe?.[aK]?.[0]?.ref?.[aV]||""),Ce=Oe[aQ]()
if(!H&&D){const e=Ce[ad](cQ),t=e||Ce[ad](cE)||Ce[ad](bx),n=(e,t,n)=>new Error("The crew is in "+Oe+bA+e+' is behind them. Run Next Canon Event again with saga: "'+t+'", then once with saga: "'+n+'", left: true.')
if(cR===D&&t)throw n("the East Blue saga",bx,cR)
if(_[ad](D)&&e)throw n(D,"fish-man-island",D)}if(!D&&z){let e=1e9
for(const t of y)for(const n of r[t]||[])Se($e(z),n)&&Math.abs(n[1]-p)<e&&(e=Math.abs(n[1]-p),D=t)}const Me=_e[bq](e=>b$===e[aV]),Ne=(e,t=a6)=>Me?.[bR][bq](n=>n.kind===t&&n[b8]===e),Ie=t=>(t?.[bX]||[]).map(t=>e(t[a$]||"")),Te=Ie(Ne(a7)),De=e=>Te[ac](t=>t[aI](e))[aP](t=>t[au](e[ab])[bV](cz))[ac](Boolean),Ae=s(De(br)),Ee=e=>(e?.world_changes||[])[ac](t=>t&&!i.recruitments?.[aE](([,n,a,s,,i])=>e[aH]<=n&&(ch===t[ao]&&i===a+"-pirates"&&t[aq]?.[bk]===i&&e[aH]===n||t[aj]?.[bk]===a&&(aD===t[ao]&&t[aq]?.[bk]===s||aL===t[ao]&&"crew"===t.to)))),Fe=e=>Ee(e)[ac](t=>ar===lt(e)?Wt[e[ah]]&&bu===t[ao]&&!j[a3](t[aj]?.[bk]):aL!==t[ao]),ze=[],We=t=>![$,""][ad](e(t.outcome||"")[aQ]()[aF](/^\s+|[\s.!?]+$/g,"")),Le=s((Q||[])[ac](e=>e[bY]&&!We(e)).map(e=>e[bY])),Re=[...(Q||[])[ac](e=>e[bY]&&We(e)).map(e=>({name:e[bY],to:ar,result:T(e.outcome,400),updates:e[cS]||[]})),...(V||[]).map(e=>({name:e,to:ag})),...(Z||[]).map(e=>({name:e,to:ar}))]
if(!ne){const e=await scripts.otherShips({calendar:JSON[ay]({stay:{island:z,leaving:!(!P&&!H)}})})
se-=e.looks,ae-=e.saves}const Be=await f(game,cT)||{},Pe=Be[bE]||{},Je=e=>o[a4](t=>t[0]===e),Ue=[],Ge=[],He=[],Ve=s(),Ze=new Map,Ke=[],Qe=new Map,Ye=new Map,Xe=s(),et=s(),tt=async e=>{const t=[...s(e[ac](e=>!Ye.has(e)))]
if(t[ab]){const e=await game.files("World Event").getMany(t)
t[bF]((t,n)=>Ye.set(t,e[n]||null))}return e.map(e=>Ye.get(e)||null)},nt=e=>e?.[cv]?.[aE](e=>e[az]&&"intact"!==e[az]),at=[],st=[]
let it=0
const rt=e=>game.files("Character").get(e),ot=e=>game.files("Faction").get(e),lt=e=>Ze.get(e[ah])||e[az],ct=async(e,t)=>{await e[aG]({status:ag,last_fired_day:t}),it++,Ze.set(e[ah],ag),Qe.set(e[ah],t),Xe.add(e[ah])},dt=async(e,t)=>Xe[b1]>=16||it>=(Kn?14:21)?(Zn[ap](e[ah]),!1):await vn(e,t,!1,Kn?37:25)&&!await ct(e,t),ut=(e=>e[aJ][ac](e=>e[dp]).map(e=>({name:e[aV],referenceId:C(e[cB]),player:1}))[aM](e[bm][ac](e=>"Party"===e[aV])[aP](e=>e[bR]||[])[ac](e=>b9===e.kind&&cb!==e[b8])[aP](e=>(e[aK]||[]).map(e=>e.ref)[ac](Boolean))))(fe),ft=ut.map(e=>e[aV])[ac](Boolean),ht=ft[aE](e=>j[a3](e)),pt=(e,t)=>{const n=C(e)||C(e?.[cB])
return n?n===C(t):L(e?.[aV])===t[bk]},mt=fe[bm][aP](e=>/^(Split Party|Guests aboard)$/[a3](e[aV])&&e[bR]||[])[aP](e=>e[aK]||[]).map(e=>e.ref)[ac](Boolean),gt=e=>[...ut,...mt][aE](t=>pt(t,e)),wt=fe[bm][bq](e=>"Party"===e[aV])?.[bR]?.[bq](e=>cb===e[b8])?.[aK]?.[0]?.ref,yt=wt&&!/^straw hat/i[a3](wt[aV])?await ot(C(wt)||C(wt[cB])||wt[aV]):null,vt=yt?.treasury_closed&&!fe[aJ][aE](e=>e[dp]&&e[cB]&&C(e[cB])===C(yt.boss)),bt=e=>yt&&!vt&&e?.[am]&&pt(wt,e[am]),_t=Be[cU]=[...s([...Be[cU]||[],...!ne&&V||[]])][au](-12)
_t[ab]||delete Be[cU]
const kt=(e,t,n)=>Pe[e]||[t?.vital_status,t?.[af]][ad](bE)?dq:/^(captured|neutralized)$/[a3](t?.[af])&&t[af]!==i.base[C(n)]?.[2]?"is "+t[af]:n&&(gt(n)||bt(t))?x:"",$t=(e,t)=>{const n=t&&!pn(e)[aE](e=>C(e)===C(t))&&kt(t[ah],t,t)
return dq!==n&&_t[ad](e[ah])?"":n},xt=[],St=[]
for(const e of Le)xt[ap]("Not ruled: "+e+bQ+S)
const jt=Ne(cC,a$)?.[a$],qt=e=>Te[bq](t=>t[aI](e+bA))?.[au](e[ab]+2),Ot=qt(c7),Ct=!Me||!jt||b2===jt,Mt=/^\d+$/[a3](Ot)?t(Ot):Ct?p:0,Nt=z||ve||be||"",It=e=>{const t=W(e)
return"arlong-park"===t?"conomi-archipelago":t},Tt=e=>It(o[Je(e[ah])]?.[2]||e[aw]?.[bk]||e[aw]?.[bP]||e[aw]?.[aV]||(bd==typeof e[aw]?e[aw]:"")),Dt=[Nt,ve][ac](Boolean).map(It),At=e=>Dt[aE](t=>xe(t,e)),Et=JSON[ay](Be),Ft=Be.states||{},zt=Be.review||{},Wt=Be[dc]||{},Lt=s([...fe[aJ].map(e=>e[cB]),...ut].map(C)[ac](Boolean)),Rt=e=>Lt.has(C(e))||ft[aE](t=>L(t)===(e[bP]||e[bk])),Bt=e=>(i.needs[Je(e)]||[]).map(e=>o[e][0]),Pt=Be[cV]||{},Jt=e=>{Xt.add(e),nn()},Ut=e=>{Xt.has(e)||(xt[ap]("Missing World Event: "+e),Jt(e))},Gt=e=>Xt.has(e[ah])||Ht&&"*"!==(o[Je(e[ah])]?.[3]||"*")||At(Tt(e)),Ht=Be.hat,Vt=Be.freed,Zt=s(),Kt=s(),Qt=e=>e[1]<=p&&e[1]>=Mt
if(delete Be.freed,Ht){const e=async e=>(await tt(e[ac](e=>e[1]>=Mt).map(e=>e[0])))[aE](e=>/^(scheduled|active)$/[a3](e?.[az]))
for(const t of Be[cg]||[]){const n=o[ac](e=>e[3]===t&&Qt(e))
if(await e(n))for(const e of n)Zt.add(e[0])}for(const t of o)"*"===t[3]&&Qt(t)&&!await e(Bt(t[0]).map(e=>o[Je(e)]))&&Kt.add(t[0])}const Yt=e=>{const t=Ht&&o[Je(e)]
return!!t?.[3]&&Qt(t)&&!Zt.has(e)&&!Kt.has(e)}
for(const e of Object[cc](zt))Yt(e)&&delete zt[e]
const Xt=s((Be.local||[])[ac](e=>!Yt(e))),en=Be.passengers||{},tn=s(),nn=()=>{tn.clear()
for(const e of Object[cc](zt))tn.add(e)
for(let e=-1;e!==tn[b1];){e=tn[b1]
for(const[e,t]of Object[aK](i.needs))!Yt(o[e][0])&&t[aE](e=>Xt.has(o[e][0])||tn.has(o[e][0]))&&tn.add(o[e][0])}}
nn()
const an=new Map,sn=new Map,rn=[],on=s(),ln=s(),cn=new Map
let dn=!1
const un=e=>at[aE](t=>t[aV]===e&&ag===t.to)?2:Xe.has(e)?1:0,fn=()=>i[bX][aE](([e])=>2===un(e)&&Xe.has(e)),hn=e=>C(e)&&aj===e[bf],pn=e=>[...new Map([e.subject,...e.requires_people||[]][ac](hn).map(e=>[C(e),e]))[bl]()],mn=async(e,t)=>{t<40&&fn()&&(t=52)
const n=o[Je(e[ah])],a=new Map,s=new Map,r=i.outcomes[e[ah]]||{}
for(const t of[...pn(e),...(e.cast||[])[ac](e=>r[e[bk]]),...Ee(e)[aP](e=>b_===e[ao]?[]:[e[aj],e[cW]])])hn(t)&&a.set(C(t),t)
for(const t of[n?.[2],...Ee(e).map(e=>L(e.to))]){const e=i.places[t]
e&&s.set(e,{slug:t,referenceId:e,fileTypeSlug:aw})}aw===e[aw]?.[bf]&&s.set(C(e[aw]),e[aw])
const l=[...a[cc](),...s[cc]()]
if(!ue(t+l[ac](e=>!an.has(e))[ab])||le())return null
for(const[e,t]of[[cX,a],[c8,s]]){const n=[...t[bl]()][ac](e=>!an.has(C(e)))
n[ab]&&(await game.files(e).getMany(n)).forEach((e,t)=>an.set(C(n[t]),e))}return l.map(e=>[an.get(e),s.has(e),e,(a.get(e)||s.get(e))[bk]])},gn=e=>/ - (Departure|Straw Hats depart) /[a3](e),wn=(e,t)=>{const n=_e[bq](e=>"Split Party"===e[aV])?.[bR][aP](e=>e[aK]||[])[ac](e=>!e[bR]?.[aE](e=>"Whereabouts & Task"===e[b8]&&/^with the party/i[a3](e[a$]))),a=pn(e)[ac](e=>j[a3](e?.[bk])),s=e=>ut[aE](t=>pt(t,e)),i=t&&a[aE](s)
return a.map(e=>[C(e),s(e)||!!i&&fe[aJ][aE](t=>"ally"===t.side&&pt(t,e)),!!n?.[aE](t=>pt(t.ref,e))])},yn=e=>e[aE](e=>e[2])||e[aE](e=>e[1])&&!e.every(e=>e[1]),vn=async(e,t,n,a,s,r,c=0)=>{const d=e[ah],u=Je(d),f=Bt(d),h=n&&!t&&!r&&!zt[d],m=h?[]:f[ac](e=>Xt.has(e)||tn.has(e)),g=e=>(n&&(St[ap](...e),xt[ap](d+" waits. Rule first on "+e[bp](" and ")+bQ)),!1)
if(m[ab])return g(m)
if(c&&e[aH]>p)return xt[ap](d+" comes first. If both happened, send both."),!1
if(!h&&f[aE](e=>on.has(e)))return on.add(d),!1
if((n&&t||c)&&f[ab]){if(!ue(a+f[ac](e=>!Ye.has(e))[ab]))return on.add(d),!1
for(const[e,t]of(await tt(f))[aK]()){if(!t)return Ut(f[e]),!1
if(!Ze.has(t[ah])&&!Yt(t[ah])&&[a_,a0][ad](t[az])&&!await vn(t,null,!1,a,!1,null,c+1))return on.has(t[ah])?(on.add(d),!1):g([t[ah]])}}if(c>1&&e[aH]<Mt&&!nt(e)&&!f[aE](e=>Wt[e]))return!0
const y=gn(d)
let v
if(y&&(v=wn(e,n),t&&(n||s||e[aH]>=Mt)&&yn(v)))return xt[ap](d+". Travelers apart. Use instead for the actual voyage or diverged if impossible."),s||Jt(d),!!s
const b=Be[bG]?.[ad](d)?f[ac](e=>!Ye.has(e)):[]
if(!ue(a+b[ab]))return s||on.add(d),!1
await tt(b)
const _=await mn(e,a)
if(!_)return s||on.add(d),!1
const k=f[ac](e=>Wt[e]||ar===(Ze.get(e)||Ye.get(e)?.[az])).map(e=>e+cF+(Wt[e]||"did not happen"))
y&&(n&&t||zt[d])&&(e[aH]>p||At(Tt(e)))&&k[ap]((e[aH]>p?"Early departure. ":"")+"Confirm the named travelers sailed together and every cause held.")
const $=[],S=[],q={people:[],places:[],names:{}},O=Ee(e),N=fe[bN]?.[aV],I={people:[],places:[],names:{}},D=o[u]?.[2],A=N&&D&&!Zt.has(d)&&!xe($e(N),$e(D))
for(const[a,c,f,h]of _){const m=i.base[f],g=pn(e)[aE](e=>C(e)===f)
if(!a||!m){!a&&g||k[ap](h+" needs a live record check")
continue}const w=c?cM:cx,y=a[w]||"",v=l(y),b=Ft[f],_=[],E=v!==(b?b[0]:m[0]),F=!c&&kt(a[ah],a,a),z=!c&&$t(e,a),W=E&&!c&&!s&&(Be.noted?.[f]?.[0]!==v||Be.noted[f][1]===u)&&!j[a3](a[bP]);(W||z&&O[aE](e=>aL===e[ao]&&C(e[aj])===f))&&(q[aJ][ap](f),q.names[f]=a[ah],W&&((Be.noted||={})[f]=[v,u]))
const L=s||c||g&&F!==x&&(F||A&&Rt(a))
!c&&A&&Rt(a)&&(n||e[aH]>=p||!ft[ad](a[ah]))&&_[ap]("Here in "+N+", away from "+M(D)),E&&_[ap](y||w+" cleared"),s&&Be.at[f]?.[1]>u&&_[ap]("Later confirmed stop at "+Be.at[f][0]),(a[af]||aR)!==(b?.[2]||m[2])&&_[ap](a[af]||aR),L&&_[ab]&&!s&&(c?I.places[ap](h):(I[aJ][ap](f),I.names[f]=a[ah])),l(a.notes)!==m[1]&&_[ap](a.notes||"Notes cleared"),(a[am]?.[bk]||"")!==(b?.[3]??m[3])&&_[ap](a[am]?.[bk]||"faction changed")
const R=c?[...a[cA]||[],...a[bO]||[],a.placeMemoryState]:(a[bZ]||[])[aP](e=>[e[cY],...e[cZ]||[],...e.told||[]])
for(const e of R.reverse())!e||m[ad](l(e))||Be.printed?.[ad](l(e))||_[ap](e)
L&&_[ab]&&k[ap](a[ah]+" — "+_[bp](" / "))
const B=O[bq](e=>C(e[aj])===f&&aL===e[ao]&&/^with /[a3](e.to))
if(B&&n&&t&&N&&D&&!A&&!_[ab]&&Rt(a)&&!ft[ad](a[ah])&&S[ap]([f,[B.to,u]]),!t&&!r||E||z||!c&&(Rt(a)||Pe[a[ah]])||b&&b[1]>=u||(t||p)<=Be.joinDay?.[f]||s&&(b||_[ab]))continue
const P=O[ac](e=>C(e[aj])===f),J=P[bq](e=>[bE,dd,a8][ad](e[ao])),U=P[bq](e=>aL===e[ao])?.to,G=P[bq](e=>aD===e[ao])
let H=i.outcomes[d]?.[h]
J&&(H=J[ao]+(J.whereabouts?". "+J.whereabouts:bQ)),H||!c||!e[bo]||f!==C(e[aw])&&h!==o[u]?.[2]||(H=e[bo]),!H&&U&&(H="crew"===U?"Travels with the Straw Hats.":"gone"===U?"Out of reach.":/^with |^At sea:/[a3](U)?"Travels "+U[aF](/^At sea: /,"at sea in ")+bQ:"At "+U+bQ),!H&&G&&(H="Now with the "+M(G[aq][bk])+bQ),r&&(H=r[bq](e=>e[aV]===a[ah])?.[a$]),H&&$[ap]({f:a,id:f,field:w,i:u,alternate:!!r,text:T((cl+(t||p)+(J&&!r?bA:". ")+H)[bV](/\s+/)[au](0,50)[bp](b0),480)})}if(s&&k[ab])return xt[ap](d+". Check the live records. "+T(k[bp](" / "),340)),!0
const E=Gt(e),F=pn(e),z=[],W=F.map(t=>{const n=an.get(C(t)),a=n?.[ah]||t[bk],s=n&&e[aH]>=Mt?kt(a,n,t):""
return!s||E&&s==x||z[ap](a+b0+s),a+cm+(n?s||"free":"broken link")+"): "+T(n?.[cx],140)}),L=E&&F[aE](gt),R=z[bp]("; ")
if(!s&&(k[ab]||R||zt[d])){if(I[aJ][ab]||I.places[ab]?Pt[d]=I:delete Pt[d],h)return!0
const t=[...f,...(e[cv]||[]).map(e=>e.condition+cm+e[az]+cD)],a=l(JSON[ay]([d,k,t,e.description,O,R,...v||[]]))
if(!n||zt[d]!==a||!K?.[ad](a)){if(n||zt[d]!==a||(dn||Le.has(d))&&!rn[aE](e=>e[bY]===d)){if(rn[ab]>=3)return n&&on.add(d),!1
delete zt[d],rn[ap]({event:d,reviewed:a,proposed:T(e.description,320),people:W[au](0,6),...R&&{cannot_be_there:R},requires:t[au](0,6).map(e=>T(e,220)),changed:k[au](0,6).map(e=>T(e,380))}),zt[d]=a,nn(),E&&cn.set(d,L)}return!1}}if(c&&(nt(e)||e[aH]>=Mt&&Gt(e)))return Jt(d),!1
if(it+$[ac](e=>!sn.has(e.id))[ab]>20)return on.add(d),!1
if((t||r)&&!s&&!(e=>!((e=>!!e&&Fe(e)[ab]>0&&!e[b3])(e)&&!Ae.has(e[ah])&&(w(br,[...Ae,e[ah]])[ab]>2||(Ae.add(e[ah]),0))))(e))return on.add(d),!1
if((n&&Xt[a1](d)||zt[d])&&(delete zt[d],nn()),h&&q[aJ][ab]&&(Pt[d]=q),t&&!s){q[aJ][ab]?Pt[d]=q:delete Pt[d]
for(const[e,t]of Object[aK](Pt))Je(e)<u&&(t[aJ]=t[aJ][ac](e=>!O[aE](t=>C(t[aj])===e&&[aL,aD][ad](t[ao]))||(delete t.names[e],!1)),t[aJ][ab]||t.places[ab]||delete Pt[e])}if(!k[ab])for(const[e,t]of S)en[e]=t
ln.add(d)
for(const e of $)(!sn.has(e.id)||sn.get(e.id).i<u)&&(sn.has(e.id)||it++,sn.set(e.id,e))
return!0},bn=s([...Le,...Re[ac](e=>ag!==e.to).map(e=>e[aV]),...Object[cc](zt),...Object[cc](Be.ruled||{})]),_n=s(Re[ac](e=>ag===e.to).map(e=>e[aV])),kn=async e=>e&&e[aH]<=p&&!nt(e)&&!(gn(e[ah])&&yn(wn(e,!0)))&&!!await mn(e,se-39)&&!pn(e)[aE](t=>{const n=an.get(C(t)),a=n&&kt(n[ah],n,t)
return a&&!(a==x&&Gt(e))})
for(const e of[..._n]){const t=[e]
for(const n of t){const a=Bt(n)[ac](e=>!_n.has(e)&&!t[ad](e)&&(Xt.has(e)||tn.has(e)))
if(a[aE](e=>bn.has(e))||(a[ab]||n!==e)&&!await kn((await tt([n]))[0])){t[ab]=0
break}t[ap](...a)}for(const e of t)_n.has(e)||(_n.add(e),Re[ap]({name:e,to:ag}))}if(Re.sort((e,t)=>Je(e[aV])-Je(t[aV])),at[ap](...Re[au](0,16)),st[ap](...Re[au](16)),at[ab]){const t=await tt(at.map(e=>e[aV]))
for(let n=0;n<at[ab];n++){const a=t[n],s=at[n]
a?(et.add(a[ah]),Be.ruled&&delete Be.ruled[a[ah]],Je(a[ah])<0&&a.world_changes?.[aE](e=>aD===e[ao])?xt[ap]("Use World Update with recruit for "+a[ah]+bQ):ag!==a[az]&&ar!==a[az]||a[az]===s.to?Ze.has(a[ah])||(a[az]===s.to||await vn(a,ag===s.to?p:null,!0,se-39,!1,s[cS])?(Ze.set(a[ah],s.to),Ye.set(a[ah],a),Ye.set(s[aV],a),a[az]!==s.to&&(ag===s.to&&e(a[bo]||"").trim()&&Ke[ap](a),s[bH]&&(Wt[a[ah]]=s[bH]),await a[aG](ag===s.to?{status:ag,last_fired_day:p}:{status:ar,...s[bH]?{resolution_notes:(a.resolution_notes||"")+"\nDay "+p+". "+s[bH]}:{}}),ag===s.to?(Qe.set(a[ah],p),Xe.add(a[ah])):Ve.add(a[ah]),it++,Ue[ap](a[ah]+bA+s.to))):(s[bH]&&((Be.ruled||={})[a[ah]]={outcome:s[bH],updates:s[cS]}),on.has(a[ah])&&ze[ap](s))):He[ap](a[ah]+" is already "+a[az])):Ge[ap](s[aV])}}if(Le[b1])for(const e of await tt([...Le][au](0,3)))e&&await vn(e,null,!1,50)
const $n=[],xn=D?r[D]:null
let Sn=null
if(ht&&xn){const e=xn[a4](e=>e[1]>=p),t=e<0?xn[ab]:e
Sn=B(xn,Nt,n(0,t-(P?1:0)))
const a=ve?B(xn,ve,n(0,t)):null
P||null==te||!z||!Sn||a&&a[c7]===Sn[c7]||(P=!0,Sn=B(xn,Nt,n(0,t-1)))}const jn=qt("scan")
let qn=jn&&!Vt?n(0,Je(jn)):0
"end"!==jn||Vt||(qn=o[ab])
for(const e of Be.wait||[])!tn.has(e)&&!Xt.has(e)&&!Yt(e)&&Je(e)>=0&&(!Be[bG]?.[ad](e)||o[Je(e)][1]<=p&&!Te[ad](co+e))&&(qn=a(qn,Je(e)))
const On=[...s([...Te[ac](e=>e[aI](co)).map(e=>e[au](6)),...Xt])][ac](e=>Je(e)>=0&&!Yt(e)),Cn=[]
let Mn=qn
for(;Mn<o[ab]&&o[Mn][1]<=p&&Cn[ab]<(fn()||Be.thin?7:16);Mn++)Yt(o[Mn][0])||Cn[ap](o[Mn])
for(const e of o)Kt.has(e[0])&&!Cn[ad](e)&&Cn[ap](e)
const Nn=o[a4](e=>e[1]>p),In=qt("ahead"),Tn=In?Je(In):-1,Dn=Nn<0?-1:n(Nn,Tn>=0&&o[Tn][1]>p?Tn:Nn)
let An=Dn<0?[]:o[au](Dn,Dn+8)
const En=On.map(e=>o[Je(e)]),Fn=[...o[ac](e=>Zt.has(e[0])),...Sn?xn[au](Sn[c7],Sn.last+1)[ac](e=>!Yt(e[0])&&!Zt.has(e[0])):[]],zn=s(Fn.map(e=>e[0]))
for(const e of Ve)delete zt[e],Xt[a1](e)
nn()
const Wn=[...new Map([...En,...Cn,...An,...Fn].map(e=>[e[0],e]))[bl]()],Ln=Wn.map(e=>e[0]),Rn=Ln[ab]?await tt(Ln):[],Bn=new Map(Ln.map((e,t)=>[e,Rn[t]])),Pn=e=>{const t=Bn.get(e),n=t&&lt(t)
return a_===n||a0===n}
for(let e=1;e<(Be.thin?1:3)&&Dn>=0&&!(An[ac](e=>Pn(e[0]))[ab]>=5);e++){const e=o[au](Dn+An[ab],Dn+An[ab]+8)
if(!e[ab])break
const t=await tt(e.map(e=>e[0]))
e[bF]((e,n)=>Bn.set(e[0],t[n])),An=An[aM](e)
for(const t of e)Wn[ad](t)||Wn[ap](t)}Wn.sort((e,t)=>Je(e[0])-Je(t[0]))
const Jn=Wn.map(e=>Bn.get(e[0])),Un=e=>Pn(Wn[e]?.[0]),Gn=[ci,"whisky-peak","whisky-peak-banquet-hall","whisky-peak-cactus-garden"][ad](L(ve))?ve:Nt,Hn=ci===L(Gn),Vn=i[bX][ac](([e,t])=>!Yt(e)&&t<=p||Ye.has(e)).map(e=>e[0])
await tt([...Ae,...Vn])
const Zn=[],Kn=ht&&!H&&!Hn&&Wn[aE](([e],t)=>Un(t)&&zn.has(e)&&/ - Arrival (at|in) /[a3](e))
for(let e=0;e<Wn[ab];e++){const t=Jn[e],[n,a]=Wn[e]
if(!t&&a<=p&&Ut(n),Un(e)&&!on.has(n)&&!tn.has(n))if(a<=p&&nt(t))await vn(t,null,!1,25)&&Jt(n)
else if(a<Mt&&!zn.has(n)&&!Xt.has(n))await dt(t,a)
else if(ht&&!H&&!Hn&&zn.has(n)&&/ - Arrival (at|in) /[a3](n)){if(!await vn(t,p,!1,25))continue
await ct(t,p),Ue[ap](t[ah]+": resolved (the crew reached it)")}else(a<=p||(P||H)&&zn.has(n))&&await vn(t,null,!1,25)&&a<=p&&Gt(t)&&Jt(n)}const Qn=e=>tn.has(e)||on.has(e),Yn=[]
if(ht&&(P||H))for(let e=0;e<Wn[ab];e++)Un(e)&&!Qn(Wn[e][0])&&zn.has(Wn[e][0])&&Yn[ap]({name:Wn[e][0],day:Wn[e][1],causes:R(Jn[e])})
const Xn=s(Yn.map(e=>e[aV])),ea=Nt?It(Nt):"",ta=e=>{const t=It(e)
return xe(ea,t)},na=!!z&&!P&&!H,aa=[],sa=[]
for(let t=0;t<Wn[ab];t++){const[n,a]=Wn[t],s=nt(Jn[t])
if(!Un(t)||Qn(n)||a>p||a<Mt&&!s&&!Xt.has(n)||Xn.has(n))continue
const i=Jn[t]&&Jn[t].danger
if(i&&i.id&&cP===i[c$]&&c_===(i.starts||c_)&&na&&e(i.where||"")[bV]("+")[aE](ta)&&!s){aa[ap]({name:n,day:a})
continue}if(ht&&!P&&zn.has(n))continue
const r=Jn[t],o=Tt(r)
if(Xt.has(n)||s||At(o))sa[ap]({name:n,day:a,causes:R(r)})
else{if(!await dt(r,a))continue
a>Mt&&e(r[bo]||"").trim()&&Ke[ap](r),Ue[ap](r[ah]+": resolved (off-screen)")}}const ia=Wn[ac]((e,t)=>e[1]<=p&&Un(t)&&!tn.has(e[0])&&(On[ad](e[0])||Cn[ad](e))).map(e=>e[0])[au](0,9),ra=Cn[bq](e=>{const t=Wn[aZ](e)
return t>=0&&Un(t)&&!tn.has(e[0])&&e[1]<=p&&!ia[ad](e[0])}),oa=ra?Je(ra[0]):Mn,la=oa>=o[ab]?"end":o[oa][0],ca=oa<o[ab]&&o[oa][1]<=p&&!ra&&ia[ab]<9
let da="",ua=!1
for(let e=0;e<Wn[ab];e++)if(Wn[e][1]>p&&Un(e)){da=Wn[e][0]
break}!da&&Dn>=0&&Dn+An[ab]<o[ab]&&(da=o[Dn+An[ab]][0],ua=!0)
const fa=await tt(i.films.map(e=>e[0]))
for(let e=0;e<i.films[ab];e++){const[t,n]=i.films[e],a=fa[e]
if(!a||H)continue
const s=lt(a),r=aN==typeof a[a5]?a[a5]:n
if(!(a_!==s&&a0!==s||r>p))if(r<Mt&&!nt(a)&&it<16){if(!await vn(a,r,!1,20))continue
await ct(a,r)}else(r>=Mt||nt(a))&&await vn(a,null,!1,10)&&sa[ap]({name:t,day:r,causes:R(a)})}if(!at[ab]&&!it&&ue(30)&&Be.at){const e=Object[aK](en)[bq](([e])=>!Lt.has(e)),t=e||Object[aK](Be.at)[bq](([e,[,t]])=>!Ft[e]&&o[t]&&!Be.inspected?.[ad](t))
if(t){const[n,[a,s]]=t,i=o[s][0],r=(await tt([i]))[0],l=ag===r?.[az]&&r[aW]&&Ee(r)[aE](e=>aL===e[ao]&&C(e[aj])===n&&e.to===a)
l||xt[ap]("Confirm "+i+" against the live records."),l&&!await vn(r,r[aW],!1,23,!0)||((Be.inspected||=[])[ap](s),e&&(sn.has(n)&&(Be.at[n]=[a,s]),delete en[n]))}}for(const{f:e,id:t,field:n,i:a,text:s,alternate:i}of sn[bl]()){await e[aG]({[n]:s})
const r=Ft[t]||[]
r[0]=i?cU:l(s),r[1]=a,Ft[t]=r}const ha=Date.now()-oe>(ne||2200),pa=Ne(bI),ma=new Map(Ie(pa)[ac](Boolean).map(e=>[e[bV](cz)[0],e])),ga=[...ma[bl]()][bp]("\n"),wa=e=>{const[n,a,s,i,r,o,l,...c]=e[bV](cz)
return{id:n,scale:a,where:s,until:i,chance:t(r)||0,seen:o,faction:l,meet:c[bp](cz)}},ya=e=>[e.id,e[c$],e.where,e[c0],e.chance,e.seen,e[aq]||"",e.meet][bp](cz),va=new Map,ba=async e=>(va.has(e)||va.set(e,await ot(e)),va.get(e)),_a=["destroyed",bS,"remnant"],ka=[],$a=async(e,t,n)=>{if(!e||_a[ad](e[az]))return
const a={}
n&&cG===e[az]&&(a[az]=a0)
for(const n of[c1,df])O[aZ](t)>O[aZ](e[n]||dr)&&(a[n]=t)
Object[cc](a)[ab]&&(await e[aG](a),it++,ka[ap](e[ah]+(a[az]?" is now active":"")+(a[c1]||a[df]?(a[az]?", threat ":" threat rises to ")+t:"")))},xa=s()
for(const e of Ye[bl]())if(e&&Array[bW](e.ends_danger)&&ag===lt(e))for(const t of e.ends_danger)xa.add(t),ma[a1](t)
for(const n of s(Ye[bl]())){const s=n&&n.danger
if(!s||Qn(n[ah])||!s.id||!s[c$]||xa.has(s.id)||ha&&!Xe.has(n[ah]))continue
if(s[du]&&e(s[du])!==n[ah]){const[t]=await tt([e(s[du])])
if(t&&ag===lt(t)){ma[a1](e(s.id))
continue}}const r=n[ah],l=e(s.id),c=s[c$],d=e(s.where||""),u=t(s.days)||0,f=t(s.chance)||0,h=s[aq]||null,m=s.threat||dr,g=s.starts||c_,w=e(s.meet||"")[aF](/\|/g,"/"),y=lt(n)
if(![a_,a0,ag][ad](y)){ma[a1](l)
continue}const v=nt(n),b=o[bq](e=>e[0]===r),_=i.films[bq](e=>e[0]===r),k=b?b[1]:_?aN==typeof n[a5]?n[a5]:_[1]:p,$=ag===y
if(!$&&!ln.has(r)&&!v)continue
const x=!h||!Xe.has(n[ah])&&ma.has(l)&&null==te?null:await ba(h)
if(x&&$&&(Xe.has(n[ah])||cG===x[az])&&await $a(x,m,!0),x&&_a[ad](x[az])){ma[a1](l)
continue}if(!($||c_===g&&k<=p&&!v)){ma[a1](l)
continue}const S=ma.has(l)?wa(ma.get(l)):null,j=na&&d[bV]("+")[aE](ta),q=Qe.has(n[ah])?Qe.get(n[ah]):aN==typeof n[aW]?n[aW]:k,O=$?j&&Xe.has(n[ah])?q:a(q,k):k
if($&&!Xe.has(n[ah])&&!S&&u&&a(q,k)+u<p){ma[a1](l)
continue}const C=u?$&&S&&!Xe.has(n[ah])&&aq!==S[c0]?t(S[c0]):O+u:aq
aN==typeof C&&C<p?ma[a1](l):ma.set(l,ya({id:l,scale:c,where:d,until:C,chance:f,seen:S?S.seen:"",faction:h||"",meet:w}))}for(const[e,n]of[...ma]){const a=wa(n)
if(aq!==a[c0]&&t(a[c0])<p)ma[a1](e)
else if(null!=te){const t=a[aq]?await ba(a[aq]):null
t&&_a[ad](t[az])&&ma[a1](e)}}const Sa=Ce[ad](cQ)?"new_world":Ce[ad](bx)||Ce[ad](cE)?bx:Ce[ad]("blue")?"four_blues":"",ja=[],qa=[],Oa=[],Ca=s()
for(const[e,t]of[...ma]){const n=wa(t),a=n.meet+(aq===n[c0]?"":" (until Day "+n[c0]+cD),s=cP===n[c$]&&n.where[bV]("+")[aE](ta)
s&&na?n.seen||(ja[ap](a),Ca.add(e),ma.set(e,ya({...n,seen:"1"}))):!n.seen||na&&s||ma.set(e,ya({...n,seen:""})),"sea"===n[c$]&&Sa&&n.where===Sa&&!na?qa[ap](a):"world"===n[c$]&&Oa[ap](a)}for(const t of aa[au]()){const n=Ye.get(t[aV]),a=n&&n.danger?[t[aV],e(n.danger.id)]:null
a&&ma.has(a[1])?t.tell=Ca.has(a[1]):(aa.splice(aa[aZ](t),1),sa[ap]({name:t[aV],day:t.day,causes:n?R(n):[]}))}const Ma=[...ma[bl]()][au](-16).map(e=>({text:T(e,160),state:cg})),Na=Ma.map(e=>e[a$])[bp]("\n")!==ga,Ia=/grand line|paradise|new world/[a3](Ce)&&p>42&&p<54?["Grand Line Storm Season (days 43 to 53)"]:[],Ta=[],Da=[],Aa=[]
de=1+(Ae[b1]>=3&&!at[ab]&&!Kn?14:0)
const Ea=ue(2)?await f(game,"Forms")||{}:null,Fa=s(Ea&&Ea.done||[]),za=s(Ea&&Ea.wait||[]),Wa=Ea?[...Fa][bp](cz)+"/"+[...za][bp](cz):"",La=Ea?i.forms[ac](([e,t,,n])=>!Fa.has(e)&&(n||!Yt(e))&&(Ye.has(e)||za.has(e)||p>=t)):[]
let Ra=0
for(;Ra<La[ab]&&ue(1+La[au](0,Ra+1)[ac](e=>!Ye.has(e[0]))[ab]);)Ra++
La[au](Ra)[bF](e=>za.add(e[0]))
const Ba=await tt(La[au](0,Ra).map(e=>e[0])),Pa=[]
for(La[au](0,Ra)[bF](([e,t,n,a],s)=>{const i=Ba[s]
if(!i||Qn(e))return
const r=lt(i)
if(ar===r)return Fa.add(e),void za[a1](e)
ag===r||a&&p>=t&&(Yt(e)||ln.has(e))?Pa[ap]([e,n]):(Yn[aE](t=>t[aV]===e)||sa[aE](t=>t[aV]===e))&&Aa[ap](e+" opens "+n[bp](bT))});Pa[ab]&&!ue(1+Pa[aP](e=>e[1])[ab]);){const[e,t]=Pa.pop()
Da[ap](...t),za.add(e)}const Ja=Pa[aP](e=>e[1])
if(Ja[ab]){const t=await game.files("Form").getMany(Ja)
let n=0
for(const[a,s]of Pa){let r=!0
for(let o=0;o<s[ab];o++){const s=t[n++]
if(!s)continue
if(s.awakened){"era"===s.kind&&i.forms[aE](([e,,t])=>e!==a&&Fa.has(e)&&t[ad](s[ah]))&&(Da[ab]?(Da[ap](s[ah]),r=!1):Ta[ap]({form:s[ah],kind:"era"}))
continue}if(s[b4]&&s[aj]&&!ue(2)){Da[ap](s[ah]),r=!1
continue}let o=0
const l=s[b4]&&s[aj]?await rt(s[aj])||{}:null
!l||l[bv]?.[aE](e=>C(e)===C(s[b4]))?it+2>=ae||le()?(Da[ap](s[ah]),r=!1):(await s[aG]({awakened:!0}),it++,l?.[dv]?.[aE](e=>C(e[b4])===C(s[b4])&&(e.tier||0)<s.unlock_tier)&&(o=s.unlock_tier,await l[aG]({source_mastery:l[dv].map(t=>C(t[b4])===C(s[b4])?{...t,tier:o,unlocked_day:e(p),milestone_note:"Tier "+o+ck+a+bQ}:t),advancement_history:[...l[bh]||[],{day:p,kind:"mastery",label:"Mastery Tier "+o+bA+a}]}),it++),Ta[ap]({form:s[ah],kind:s.kind||"",tier:o})):r=!1}r?(Fa.add(a),za[a1](a)):za.add(a)}}de--,Ea&&Wa!==[...Fa][bp](cz)+"/"+[...za][bp](cz)&&it<ae&&ue(1)&&(await h(game,"Forms",{done:[...Fa],wait:[...za]}),it++)
const Ua=e=>Ee(e)[ac](e=>aL===e[ao]&&e[aj]&&e.to),Ga=[...Xe][ac](e=>ag===(Ze.get(e)||ag)&&Ua(Ye.get(e))[ab]),Ha=Ga[ab]>0||[...Ve][aE](e=>Ua(Ye.get(e))[ab])||Te[aE](e=>/^(go|off): /[a3](e)),Va=Ne(cy),Za=s((Va&&Va[bX]||[]).map(e=>e[a$])),Ka=[],Qa=[],Ya=[],Xa=i[bX].map(([e])=>Ye.get(e)),es=(e,t)=>!!e&&(e===t||e.$id===t.$id||e[ak]===t[av]||e[bk]===t[bP]),ts=(e,t)=>({slug:e[bP],referenceId:e[av],fileTypeSlug:t}),ns={},as=async e=>{if(!ue(3))return ns
const t=await rt(e)||(q[e]?await rt(q[e]):null),n=t?null:await ot(e),a=t||n,s=t?a2:"resource_stash"
return a?ue(1+(a[s]||[])[ab])?{file:await game.files(t?cX:"Faction").get(a.$id,{include:[s]}),field:s}:ns:null}
for(const e of i[bX].map((e,t)=>t).sort((e,t)=>un(i[bX][t][0])-un(i[bX][e][0]))){const[t,n,a,s]=i[bX][e],r=Xa[e]
if(!r||Qn(t))continue
const o=lt(r)
if((!r[cv]?.[ab]&&ln.has(t)||ag===o)&&ar!==o&&(ht&&ag===o||(s||!ht)&&p>=n))for(const[e,n,s]of a){const a=T(e+bA+n+cF+(s||"gone"),150)
if(Za.has(a))continue
if(it+2>ae||Ka[ab]>=(Ha?2:3)||!ue(2)||le()){Qa[ap](a)
continue}const i=await game.files("Equipment").get(e)||await game.files("Ego").get(e),o=i&&await as(n),l=i&&s&&o&&o!==ns?await as(s):null
if(o===ns||l===ns){Qa[ap](a)
continue}if([o,l][aE](e=>a2===e?.field&&$t(r,e[cB]))){Ya[ap](a),Za.add(a)
continue}const c=o?(o[cB][o.field]||[]).map(e=>({...e})):[],d=i?c[bq](e=>es(e[bL],i)&&(e[bB]||0)>0):null
if(Ya[ap](a),Za.add(a),!d)continue
d[bB]-=1
const u={}
if(a2===o.field&&!c[aE](e=>es(e[bL],i)&&(e[bB]||0)>0)){const e={...o[cB][aO]||{}}
let t=!1
for(const n of[b5,bU,"worn"])e[n]&&es(e[n],i)&&(e[n]=null,t=!0)
const n=e[aS]||[]
n[aE](e=>es(e,i))&&(e[aS]=n[ac](e=>!es(e,i)),t=!0),t&&(u[aO]=e)}if(await o[cB][aG]({[o.field]:c[ac](e=>(e[bB]||0)>0).map(e=>({...e,item:e[bL]})),...u}),it++,s&&l){const e=(l[cB][l.field]||[]).map(e=>({...e})),t=e[bq](e=>es(e[bL],i))
t?t[bB]=(t[bB]||0)+1:e[ap]({item:i,quantity:1}),await l[cB][aG]({[l.field]:e.map(e=>({...e,item:e[bL]}))}),it++}Ka[ap](e+(s?cF+s:" leaves play")+cm+t[aF](/^\[[A-Z0-9]+\] \d+ - /,"")+cD)}}de=0
const ss=[...s([...De(br),...Xe,...[...Ve][ac](e=>Fe(Ye.get(e))[ab])])]
let is=null
const rs=[],os=[]
let ls=0,cs=0,ds=Ha?1:0,us=!1
const fs=e=>{rs[ap](e)},hs=De(bj),ps=ss[ab]?await tt(ss):[]
for(let t=0;t<ss[ab];t++){const r=ps[t],o=Fe(r)
if(!r||/^(sch|act)/[a3](lt(r))||r[b3]||!o[ab])continue
const l=o[bc]((e,t)=>e+(/s_fr/[a3](t[ao])?3:/s_fa/[a3](t[ao])?2:1),0),c=o[bc]((e,t)=>e+(t[aj]?1:0)+(t[aq]?1:0)+(dg===t[ao]||cd===t[ao]?1:0)+(cH===t[ao]?3:0)+(t[b6]||[])[ab],0)
if(ls>=4||ls&&ds+o[ab]>12||!ue(c)||it+l+1>ae||le()){os[ap](ss[t])
continue}const d=o[ac](e=>bu===e[ao]&&e[aj]).map(t=>e(t[aj][bk]||t[aj][aV]||t[aj])+"  ")
if(us||d[ab]&&hs[ab]&&w(bj,[...s([...hs,...d])])[ab]>2){us=!0,os[ap](ss[t])
continue}ls++,ds+=o[ab]
const u=r[ah][aF](/^\[[A-Z0-9]+\] \d+ - /,""),m=e=>fs("Not applied: "+e+u+cD),y={}
for(const t of o){const s=t[aj]?await rt(t[aj]):null,o=t[aq]?await ot(t[aq]):null,l={},c=t[aj]&&!s&&(t[aj][bk]||t[aj])||t[aq]&&!o&&(t[aq][bk]||t[aq])
if(c){m(t[ao]+": no file "+e(c)+cm)
continue}if(s&&(Pe[s[ah]]||bE===s[af])){m(s[ah]+" is dead ("+t[ao]+bT)
continue}const d=bu===t[ao]?j[a3](t[aj]?.[bk])&&$t(r,s):$t(r,s)||aD===t[ao]&&s&&bt(s)&&x,h=bu===t[ao]&&s&&(kt(s[ah],s,s)===x||ft[aE](t=>e(t)[aQ]()===e(s[ah])[aQ]()))
if(h&&t[b6]?.[ab]&&ar!==lt(r)&&(y[C(s)]||={who:s[ah],moves:[]})[b6][ap](...t[b6][ac](e=>e?.[al])),d!==x||bu!==t[ao])if(d)m(s[ah]+b0+d+cm+t[ao]+bT)
else{if(aD===t[ao]&&s&&o){const e=(s[bg]||[])[ac](e=>e),n=ts(o,aq)
e[aE](e=>es(e,o))||(l[bg]=[...e,n]),t.primary&&(l[am]=n),a8===s[af]&&a8===i.base[C(s)]?.[2]&&(l[af]=aR)
const a=(o.roster||[])[ac](e=>e),r=e=>es(e.member,s)
a[aE](r)||(await o[aG]({roster:[...a,{member:ts(s,aj)}]}),it++),fs(s[ah]+" joins "+o[ah])}else if("leaves_faction"===t[ao]&&s&&o){const e=e=>es(e,o)
l[bg]=(s[bg]||[])[ac](t=>!e(t)),e(s[am])&&(l[am]=null)
const t=(o.roster||[])[ac](e=>e&&!es(e.member,s))
t[ab]!==(o.roster||[])[ac](e=>e)[ab]&&(await o[aG]({roster:t}),it++),fs(s[ah]+" leaves "+o[ah])}else if([dd,a8,bE][ad](t[ao])&&s)(bE===t[ao]||a8===t[ao]&&aR===(s[af]||aR))&&(l[af]=t[ao]),fs(s[ah]+b0+t[ao])
else{if(ch===t[ao]&&o&&!_a[ad](o[az])){await o[aG]({status:t[dh]||bS}),it++,fs(o[ah]+b0+(t[dh]||bS))
continue}if(dg===t[ao]&&s&&t[cW]){const e=await rt(t[cW])
if(e){const i=(s[bZ]||[])[au](),o=t=>t&&es(t[cW],e),c=i[a4](o),d=c<0?{person:ts(e,aj),bond:"",status:a0,trust:0,affection:0,respect:0,fear:0,obligation:0,history:[]}:{...i[c],history:(i[c][cZ]||[])[au]()}
d[aV]=e[ah]
for(const e of["trust","affection","respect","fear",cI])aN==typeof t[e]&&(d[e]=n("fear"===e||cI===e?0:-5,a(5,t[e])))
t[dg]&&(d[dg]=t[dg]),t[cY]&&(d[cY]=t[cY]),d[cZ]=g(d[cZ],cl+(Qe.get(r[ah])||p)+bA+u),c<0?i[ap](d):i[c]=d,l[bZ]=i,fs(s[ah]+" now sees "+e[ah]+" as "+(t[dg]||di))}}else if(cd===t[ao]&&o&&t[dw]&&t.stance){const e=await ot(t[dw])
if(e){const n=(e.relations||[])[au](),a=n[a4](e=>e&&es(e[aq],o)),s={...a<0?{}:n[a],faction:ts(o,aq),stance:t.stance,note:t.why||u,last_shift_turn:game.currentTurn||null}
a<0?n[ap](s):n[a]=s,await e[aG]({relations:n}),it++,fs(e[ah]+dj+t.stance[aF]("_",b0)+" toward "+o[ah])
continue}}else if((cJ===t[ao]||"loses_item"===t[ao])&&s&&t[bL]){const n=e=>e&&(e[ak]&&t[bL][ak]?e[ak]===t[bL][ak]:(e[bk]||e)===(t[bL][bk]||t[bL])),a=(s[a2]||[])[au](),i=a[aE](e=>n(e[bL])),r=e(t[bL][bk]||t[bL])[aF](/-/g,b0)
if(cJ===t[ao]){i||(l[a2]=a[aM]([{item:t[bL],quantity:1,key:e(t[bL][bk]||t[bL][ak]||bL)}]))
const o={...s[aO]||{}}
b5!==t[dx]||n(o[b5])||(l[aO]={...o,...l[aO]||{},weapon:t[bL]}),bU!==t[dx]||n(o[bU])||(l[aO]={...o,...l[aO]||{},offhand:t[bL]}),"accessory"!==t[dx]||(o[aS]||[])[aE](n)||(l[aO]={...o,...l[aO]||{},accessories:(o[aS]||[])[aM]([t[bL]])}),Object[cc](l)[ab]&&fs(s[ah]+" now has the "+r+(t[dx]&&"carried"!==t[dx]?cm+t[dx]+cD:""))}else if(i){l[a2]=a[ac](e=>!n(e[bL]))
const e={...s[aO]||{}}
let t=!1
for(const a of[b5,bU])n(e[a])&&(e[a]=null,t=!0);(e[aS]||[])[aE](n)&&(e[aS]=(e[aS]||[])[ac](e=>!n(e)),t=!0),t&&(l[aO]=e),fs(s[ah]+" no longer has the "+r)}}else if(cH===t[ao]&&t.fruit){const e=await game.files("Kit").get(t.fruit),n=await game.files("Secret").get("Devil Fruit discoveries"),a=n&&n.fruit_finds||[],i=a[bq](e=>e.kit_name===t.fruit),r=o||await rt(t[cW]),c=s&&s[aC]||[],d=e&&r&&!(s&&(s[bv]||[])[aE](e=>/-no-mi/[a3](e&&(e[bk]||e[bP]))))&&(i?cg===i.state&&C(i[aq]||i[aj])===r[av]&&(r[b7]||[])[aE](e=>e.id===i.id):bE===r.vital_status||/: dead\b/[a3](r[cx]||""))
d&&s&&(l[bv]=[...s[bv]||[],e],l[aC]=[...c,...(t[b6]||[])[ac](e=>!c[aE](t=>C(t[al])===C(e[al])))]),d&&i&&(await r[aG]({resource_devil_fruits:r[b7][ac](e=>e.id!==i.id)}),await n[aG]({fruit_finds:a.map(t=>t===i?{...t,state:"eaten",...s&&{eater:s},kit:e}:t)}),it+=2),fs((s?s[ah]:t.why)+(d?" eats the ":" never gets the ")+t.fruit)}else if(bu===t[ao]&&s){const n=s[bi]||1
if(!h&&t[bi]>n){l[bi]=t[bi],hs[ap](s[ah])
const e=t[bi]-n
s.hp>=s.max_hp&&(l.hp=s.hp+e*({flunky:0,master:20,soldier:5,summon:5}[s[bw]]??10)),s[bb]>=s[a9]&&(l[bb]=s[bb]+e*(by===s[bw]?8:4)),l[bh]=[...s[bh]||[],{kind:bi,label:"Canon: "+u+": level "+n+" -> "+t[bi]}]}if(!h&&t[b6]?.[ab]){const n=e=>e&&(e[ak]||e[av]||e[bk]||e[bP]),a=(e,t)=>e&&t&&(e[ak]&&t[ak]&&e[ak]===t[ak]||e[bk]&&t[bk]&&e[bk]===t[bk]),i=(s[aC]||[]).map(e=>({...e})),r=[],o=[...s[bv]||[]],c=await game.files("Technique").getMany(t[b6].map(e=>e&&e[al]||""))
for(const[l,d]of t[b6][aK]()){if(!d||!d[al]||i[aE](e=>a(e[al],d[al])))continue
if(!c[l]){fs("Technique "+e(d[al][bk]||"?")+" is gone: "+s[ah]+" did not learn it ("+u+cD)
continue}const t={technique:d[al],core_power:d[aA]||1,ultimate_slot:d[aB]||0}
let h=d[cp],p=h?i[a4](e=>a(e[al],h)):-1
for(let e=0;h&&p<0&&e<9;e++){is||=await f(game,bC)||{}
const e=is[C(s)]?.[b6][bq](e=>a(e[al],h))
if(!e)break
h=e[cp],p=h?i[a4](e=>a(e[al],h)):-1}if(h&&p<0)fs(s[ah]+bA+e(d[cp][bk]||n(d[cp]))+" is not on the sheet, so "+e(d[al][bk]||n(d[al]))+" was not added ("+u+cD)
else{p>=0?i[p]=t:i[ap](t),r[ap](e(d[al][bk]||n(d[al]))[aF](/-/g,b0))
for(const t of c[l][bv]||[])/^(armament|observation|conquerors)-haki$/[a3](e(t&&(t[bk]||t[bP])||""))&&!o[aE](n=>a(n,t)||e(n&&(n[bk]||n[bP]))===e(t[bk]||t[bP]))&&o[ap](t)}}o[ab]>(s[bv]||[])[ab]&&(l[bv]=o),r[ab]&&(l[aC]=i,l[bi]||hs[ap](s[ah]),fs(s[ah]+" learns "+r[bp](bT)))}const a=[dk,"grunt",bJ,"officer","boss","saga-boss","legend"]
t[aT]&&a[aZ](t[aT])>a[aZ](s[aT]||dk)&&(l[aT]=t[aT]),Object[cc](l)[ab]&&fs(s[ah]+" grows"+(l[bi]?" to level "+l[bi]:"")+(l[aT]?cm+l[aT]+cD:""))}}if(s&&null!=t[b_]&&ar!==lt(r)&&!$t(r,s)){const e=C(s),n=Je(r[ah])
n>=(Be.ranks?.[e]??-1)&&((Be.ranks||={})[e]=n,t[b_]&&!J({primaryFaction:l[am]||s[am]})?(Be.owed||={})[e]=t[b_]:(s.rank_held||"")!==t[b_]&&(l.rank_held=t[b_],fs(s[ah]+(t[b_]?dj+t[b_]:" holds no rank now"))))}if(s&&Object[cc](l)[ab]&&(await s[aG](l),it++,l[af]||am in l)){const e=Ft[C(s)]||[i.base[C(s)]?.[0]||"",-1]
e[2]=l[af]||e[2]||i.base[C(s)]?.[2]||aR,am in l&&(e[3]=l[am]?.[bk]||""),Ft[C(s)]=e}}}if(Object[cc](y)[ab]){is||=await f(game,bC)||{}
for(const[e,t]of Object[aK](y))is[e]={who:t.who,moves:[...is[e]?.[b6]||[],...t[b6]]}
await h(game,bC,is),it++}await r[aG]({world_changes_applied:!0}),it++,rs[ab]&&fs("("+u+cD)}const ms=[]
for(const e of s(hs)){if(ms[ab]||ls||cs>1||!ue(32)||it+2>ae||le()){ms[ap](e)
continue}const t=await rt(e)
if(!t)continue
const n={$type:aj,name:t[ah]}
for(const e of[bi,bw,aY,bz,aC,"flaws","hp",bb,"race_mods","stat_mods",dy,"innate"])n[e]=t[e]
const{sheet:a}=Y(JSON.parse(JSON[ay](n)),t[bi]||1,t[bw],await X(game,n)),s={}
for(const e of[aY,bz,aC,t.hp>=t.max_hp&&"hp",t[bb]>=t[a9]&&bb])null!=a[e]&&(s[e]=a[e])
Object[cc](s)[ab]&&(await t[aG](s),it++),cs++}let gs=null
try{const e=ue(1)?await game.files("World Clock").get("World Clock"):null,t=1522+Math.floor((n(1,p)-1)/365)
e&&t>(e.current_year||1522)&&it<ae&&(await e[aG]({current_year:t}),it++,gs=t)}catch(e){}let ws=-1
for(let e=0;e<Wn[ab];e++)if(Un(e)&&Wn[e][1]>p){ws=e
break}const ys=[]
for(let e=0;e<Wn[ab]&&ys[ab]<5;e++)Un(e)&&Wn[e][1]>p&&ys[ap]({name:Wn[e][0],day:Wn[e][1],days_remaining:Wn[e][1]-p})
const vs=De(dl),bs=De(cK),_s=[...s(vs[aM](Ga))],ks=[...s(bs[aM]([...Ve][ac](e=>Ua(Ye.get(e))[ab])))],$s=[...s(De(cL)[aM](Ke.map(e=>e[ah])))],xs=[],Ss=13-ia[ab]-w(br,os)[ab]-w(bj,ms)[ab]>0
let js=0
for(const t of $s){const n=ue(6)&&it+3<=ae
if(Ss&&w(cL,xs[aM]([t]))[ab]<2&&(!n||js>=2||le())){xs[ap](t)
continue}if(!n){fs("Not remembered at its place: "+t)
continue}const a=Ke[bq](e=>e[ah]===t)||(await tt([t]))[0],s=a&&ag===(Ze.get(t)||a[az])&&e(a[bo]||"").trim()?Tt(a):"",i=a&&a[aw]&&aw===a[aw][bf]?a[aw]:null
let r=null
try{const e=e=>game.files("Location").get(e)
r=s&&await e(s)||(s&&i&&ue(1)?await e(i):null)}catch(e){r=null}const o=r&&A(r,cl+(Qe.get(t)||a[aW]||p)+bA+e(a[bo]).trim(),"world")
try{o&&(await r[aG](o),it++,js++,(Be.printed||=[])[ap](l(o[bO][o[bO][ab]-1])))}catch(e){}}const qs=[],Os=[]
let Cs=!1
for(const e of[...Be[c2]||[],...Ke.map(e=>[Tt(e),e[bo].trim()])])At(e[0])?Be[c2]?.[ad](e)&&Os[ap](e):qs[ab]<5?qs[ap](e[1]):(Os[ap](e),Cs=!0)
if((Os[ab]||Be[c2])&&(Be[c2]=Os),ue(7)&&it+3<=ae){const e=await d(game,!1),t=e?.[cj]?.News
if(t?.[ab]){Object[cc](E)[ab]||await F(game)
const n=e=>{const t=It(N(e))
return/^(goa-kingdom|foosha-village|grey-terminal|mt-colubo)$/[a3](t)?"dawn-island":t},a=!ve||["ship","ship-compartment"][ad](fe[bN][cB]?.[bf]),s=be||(a?z:ve),i=e.jobs?.[cw],r=be&&fe[cN].to?n(be)!==n(fe[cN].to):a&&(i?.started||i?.left)
let o=s
const l=t[ac](({t:e,i:t})=>!(r||!(!s||Array[bW](t)&&t[aE](e=>n(e)===n(s))))||!qs[ad](e)&&(qs[ab]>=5?(o="",!0):(qs[ap](e),!1)))
l[ab]!==t[ab]&&(await h(game,"News",l[ab]?l:null),it++),Be.calendarNewsFrom=l[ab]?o:""}}let Ms=[],Ns=[]
if(_s[ab]||ks[ab]){const t=13-ia[ab]-w(br,os)[ab]-w(bj,ms)[ab]-(xs[ab]?1:0)
if((ls>=2||Ka[ab]>=2||cs||!ue(4)||le())&&w(dl,_s)[ab]+w(cK,ks)[ab]<=t)Ms=_s,Ns=ks
else{let t=0
const s=n(0,a(8,se-ce-3)),i=_s[ac](e=>Ye.has(e)||t++<s)
Ms=_s[ac](e=>!i[ad](e))
const r=await tt(i),o=Be.at||={},l=Be.off||=[]
i[bF]((t,n)=>{for(const a of Ua(r[n])){const n=C(a[aj]),s=Je(t)
!n||Rt(a[aj])||Pt[t]?.[aJ][ad](n)||o[n]&&!(o[n][1]<s)||(o[n]=[a.to,s],$n[ap](e(a[aj][bk]||n)+bA+a.to))}})
for(const e of ks)l[ad](e)||l[ap](e)}}Object[cc](Ft)[ab]&&(Be.states=Ft),Object[cc](Wt)[ab]&&(Be[dc]=Wt)
const Is=s(Be[bG]||[])
for(const e of Ve){for(const[t,n]of Object[aK](i.needs))n[ad](Je(e))&&Is.add(o[t][0])
const t=Be.off||=[]
Wt[e]&&!t[ad](e)&&t[ap](e)}for(const e of Is)[ag,ar][ad](Ze.get(e)||Ye.get(e)?.[az])&&Is[a1](e);(Be[bG]||Is[b1])&&(Be[bG]=[...Is])
const Ts=[...st,...ze],Ds=!!Be.thin
let As=Cs||on[b1]||Ts[ab]||Ms[ab]||Ns[ab]||ha||Zn[ab]||ca||ua||os[ab]||ms[ab]||Da[ab]||Qa[ab],Es=it||Ue[ab]||!H&&(oa!=qn||da!=In)||qs[ab]||$n[ab]||Ms[ab]<vs[ab]||Ns[ab]<bs[ab]||le()
const Fs=!P&&!H&&(re||at[ab]||Be.refill)
delete Be.refill
let zs=!1
const Ws=()=>{As=!ne,Be.refill=1,zs=!0,Ds||(Es=1)}
if(Fs&&As)Be.refill=1
else if(Fs){const e=Object[cc](zt)[ac](e=>!rn[aE](t=>t[bY]===e)&&!et.has(e))
for(let t=0;t<e[ab]&&rn[ab]<3;){const n=e[au](t,t+(3-rn[ab]))
if(t+=n[ab],!ue(2+n[ac](e=>!Ye.has(e))[ab])||le()){Ws()
break}dn=1
const a=await tt(n)
for(let e=0;e<n[ab];e++){const t=n[e],s=a[e]
s&&[a_,a0][ad](lt(s))?(await vn(s,null,!1,2),zt[t]||(Es=1)):(delete zt[t],nn(),Es=1)}if(dn=0,on[b1]){Ws()
break}}}(Be[cV]||Object[cc](Pt)[ab])&&(Be[cV]=Pt),(Be.local||Xt[b1])&&(Be.local=[...Xt])
for(const[e,[,t]]of Object[aK](en))(Be.at?.[e]?.[1]>=t||Ft[e]?.[1]>t)&&delete en[e]
Object[cc](en)[ab]&&(Be.passengers=en),(Be.wait||Xt[b1]||tn[b1]||Is[b1])&&(Be.wait=[...s([...tn,...Is,...Xt])],Be.review=zt),As||H||(Be.calendarDay=p,P||delete Be.fresh),zs||As&&!Es?Be.thin=1:delete Be.thin
const Ls=sa[ac]((e,t)=>t<8||e[aV][aI]("[MOV]")),Rs=[...Ls,...Yn[au](0,12)].map(e=>e[aV]),Bs=(e,t,n=e=>e[bY])=>{const a=rn[ac](t).map(n)
return a[ab]?bT+e+bA+JSON[ay](a):""},Ps=e=>!e[aU]&&cn.get(e[bY]),Js=rn[ab]?"Run Next Canon Event with reviewed: "+JSON[ay](rn.map(e=>e.reviewed))+Bs("happened",Ps)+Bs(dc,e=>!e[aU]&&!Ps(e),e=>({event:e[bY],outcome:$}))+Bs(ar,e=>e[aU])+bQ:Rs[ab]?"Run Next Canon Event with happened: [those that took place] and diverged: [those that cannot happen], each of these once: "+Rs.map(e=>JSON[ay](e))[bp](bT)+bQ:null,Us=!As&&ye,Gs=Us&&!Yn[aE](e=>e.day<=p),Hs=rn[ab]||sa[ab]||Yn[ab],Vs=Be.asked===me
!Gs||Hs&&!Vs&&Be.sail!==me?Us&&(Be.asked=me,Be.ask=Js):(Be.sail=me,delete Be.asked,delete Be.ask)
const Zs=Gs&&Hs&&Be.sail===me,Ks=Us&&(Zs||Vs||/^ship/[a3](fe[bN]?.[cB]?.[bf]))?"Run Sail with progress true.":null
JSON[ay](Be)!==Et&&await h(game,cT,Be)
const Qs=e=>game.currentState.update({trackers:{[k]:e}})
let Ys=null
const Xs=w(br,os)[aM](w(bj,ms),w(cL,xs))[aM](w(dl,Ms),w(cK,Ns)),ei=e=>({text:T(e,160),state:cg})
if(H){if(Me&&Na||Xs[bp]("\n")!==Te[ac](e=>v[a3](e))[bp]("\n")){const t=(Me&&Me[bR]||[])[ac](e=>!(a6===e.kind&&bI===e[b8])).map(t=>a6===t.kind&&a7===t[b8]?{...t,items:(t[bX]||[])[ac](t=>!v[a3](e(t[a$]||"")))[aM](Xs.map(ei))[au](0,16)}:t)
Xs[ab]&&!t[aE](e=>a6===e.kind&&a7===e[b8])&&t[ap]({kind:a6,label:a7,hidden:!0,items:Xs.map(ei)}),await Qs({lasts:db,fields:Ma[ab]?t[aM]([{kind:a6,label:bI,hidden:!0,items:Ma}]):t})}}else{const e=Ne(bD,a$),t=null!=te?"Turn "+te:e?e[a$]:"Not yet run"
let a,s,i,r
if(ws>=0){const[e,t,o]=Wn[ws]
Ys={name:e,day:t,days_remaining:n(0,t-p),place:o?M(o):null,causes:R(Jn[ws])}
const l=o&&!(zn.has(e)&&!P)
a=e,s=Ys[dm],i=ee||(ht?l?bM+t+". It waits for the crew at "+M(o)+(Ht&&Wn[ws][3]?bQ:" until that day, then check its causes."):bM+t+". It happens when its causes hold, not by date.":bM+t+". Check its causes on that day, wherever the crew is."),r=[{ref:{name:e,file:Jn[ws]},fields:[{kind:a$,label:c3,text:cl+t}]}]}else a=ca||ua?"Reading the calendar":"None left in the calendar",s=0,i=ee||(ca||ua?"Run Next Canon Event again: it is still reading ahead.":"The story's last canon event is done."),r=[]
const o=e=>({lasts:db,fields:[{kind:a$,label:cC,text:T(a,160)},{kind:"count",label:"Days remaining",value:s,min:0,display:aN},{kind:a$,label:"Timing",text:T(i,160)},{kind:b9,label:"Canon event file",each:[{kind:a$,label:c3,text:"Unknown"}],entries:e},{kind:a$,label:bD,text:T(t,160)},{kind:a6,label:a7,hidden:!0,items:["scan: "+la,"ahead: "+da,"start: "+Mt][aM](ia.map(e=>co+e))[aM](Xs)[au](0,16).map(ei)},...Za[b1]?[{kind:a6,label:cy,hidden:!0,items:[...Za][au](-16).map(e=>({text:e,state:"done"}))}]:[],...Ma[ab]?[{kind:a6,label:bI,hidden:!0,items:Ma}]:[]]})
try{await Qs(o(r))}catch(e){await Qs(o(r.map(e=>({...e,ref:{name:e.ref[aV]}}))))}}const ti=xt.map(e=>c4+e),ni=(e,t,n)=>e[ab]&&ti[ap](t+e[bp]("; ")+n)
qs[ab]&&ti[ap]("Give the news in one brief News Coo delivery. Let the crew respond."),rn[ab]&&ti[ap](c4+rn.map(e=>e[bY]+(e[aU]?" cannot happen off-screen: "+e[aU]+". Rule it diverged unless played.":cn.has(e[bY])?" is in play with the crew. Play it here. Then rule it happened if it went as canon. Otherwise use instead."+S:" happens off-screen unless played: its people are free."+S)+(e[di][0]?b0+T(e[di][0],210)[aF](/[^.…]$/,"$&."):""))[bp](b0)),ni(He,"Not changed: ",". A settled canon event keeps its ruling."),ni(Ge,"No World Event file is called: ",". Use the exact names given.")
const ai=e=>Ta[ac](t=>"era"===t.kind===e).map(e=>e.form)[ac]((e,t,n)=>n.lastIndexOf(e)===t),si=ai(!0),ii=ai(!1)
si[ab]&&ti[ap]("New lasting looks opened: "+si[bp](bT)+". Run Transform with the character and that form when they are in a scene."),ii[ab]&&ti[ap]("Forms now Ready: "+ii[bp](bT)+bQ)
for(const e of Ta)e.tier&&ti[ap](e.form+": mastery Tier "+e.tier+" is on the sheet already.")
if(gs&&ti[ap]("A new year began: it is now "+gs+bQ),ni(rs,"The world changed: ",". Tell the player only what their character would hear."),ni(Ka,"Canon items changed hands: ",bQ),on[b1]&&ti[ap]("World changes are waiting, so "+on[b1]+" canon event(s) wait for the next run."),ni(Aa,"If it took place in play, name it in happened: ",bQ),Zt[b1]&&!P&&!H)for(const[e]of Fn)aa[ab]<6&&Zt.has(e)&&Pn(e)&&!Qn(e)&&!aa[aE](t=>t[aV]===e)&&aa[ap]({name:e,day:p,tell:1})
if(aa[ab]){const e=aa[ac](e=>e.tell),t=e[ab]
ti[ap]((t?"Happening on this island now: ":"Still open on this island: ")+(t?e:aa).map(e=>e[aV])[bp]("; ")+(t?". Bring it into the scene and let the crew act":"")+". Rule it happened or diverged in the reply that ends its scene.")}ni(ka,"Factions changed: ",bQ),ni(ja,"Danger on this island: ",". Put it in a scene during this stay."),ni(qa,"Danger in these waters: ",". Sail rolls for it each leg; in port it is rumor and news."),ni(Oa,"World danger: ",". Use it in news and rumor."),ni(Ia,"Weather now: ",". Play its rough seas on every voyage while it lasts."),Zs?ti[ap]("The port check is done. Open rulings wait for the next calendar check."):sa[ab]&&ti[ap](sa[ab]+" canon event(s) are due without the crew and need a ruling."),Yn[ab]&&!Zs&&ti[ap](Yn[ab]+" event(s) of the stay just left need a ruling. One whose canon day has not come may wait."),ti[ap](H?Yn[ab]?"":"Nothing of that stay is open.":Ys?"Next: "+Ys[aV]+" (canon day "+Ys.day+bT+Ys[dm]+" days by the calendar).":ua||ca?"Still reading the calendar.":"No canon event is still to come.")
const ri={reviewed:Ts[ab]?K:null,instead:Ts[ac](e=>e[bH]).map(e=>({event:e[aV],outcome:e[bH],updates:e[cS]})),happened:Ts[ac](e=>ag===e.to).map(e=>e[aV]),diverged:Ts[ac](e=>ar===e.to&&!e[bH]).map(e=>e[aV])},oi=Object[aK]({...ie,...ri})[ac](([,e])=>null!=e&&!1!==e&&""!==e&&!(Array[bW](e)&&!e[ab])).map(([e,t])=>e+bA+JSON[ay](t))
return{tell_them:ti[ac](Boolean)[bp](b0),...rn[ab]?{review:rn}:{},...ne&&{firsts:St,say:ti},next_call:Zs?Ks:rn[ab]?Js+" If all rulings must wait, stop without calling again.":Js||Ks,run_again:As&&Es?"Run Next Canon Event again with "+(oi[ab]?oi[bp](bT):"no input")+bQ:null,next:Ys,upcoming:ys,due_now:Ls,behind_you:Yn[au](0,12),marked:Ue,news:qs,due_here:aa.map(e=>({name:e[aV],day:e.day})),dangers:ja[ab]||qa[ab]||Oa[ab]?{here:ja,at_sea:qa,world:Oa}:null,forms_opened:Ta.map(e=>e.form),items_moved:Ka,world_changes:rs,moved:$n[au](0,12)}})})
const H=e=>null==e?null:bd==typeof e?e:e[ak]||e[bk]||null,V=(e,t)=>(e?.innate?.[bz]||[])[ac](e=>{return a=t,H((n=e)[bK])===H(a[bK])&&(n[ax]||"")===(a[ax]||"")
var n,a})[bc]((e,t)=>e+(t[b_]||1),0),Z=(e,t,n)=>t>0?(n?0:e?.initial_cost||0)+(n?t:t-1)*(e?.[cf]||0):0,K=(e,t)=>{const n=String(e?.progression||"")
return"F"===n||"Fast"===n?Math.ceil(t/3):"S"===n||"Slow"===n?Math.ceil(t/5):1},Q=(e,t,n)=>{const a=e?.innate?.flaws||[],s=[n][aM](e?.flaws||[],a)
return a[aE](e=>((e,t,n)=>H(t.flaw)===H(n.flaw)&&((t[ax]||"")===(n[ax]||"")||!(t[ax]&&n[ax])&&new Set(e[ac](e=>H(e.flaw)===H(t.flaw)&&e[ax]).map(e=>e[ax]))[b1]<2))(s,e,n))?0:Z(t,Math.max(1,n[b_]||1),0)}
function Y(e,t,s,i){const r=JSON.parse(JSON[ay](e)),o="monster"===r.$type
delete r.$type
const l=(e,t)=>{if(!t)return null
const n=e||{}
return n[bd==typeof t?t:t[ak]]||n[bd==typeof t?t:t[bk]]||null},c=e=>l(i[bK],e),d=e=>l(i[al],e),u=r[bi]||1,f=r[bw]||"normal",h=n(1,a(30,t)),p=s||f,m={name:r[aV],old_level:u,new_level:h,old_type:f,new_type:p,refused:[]}
r[bi]=h,r[bw]=p
const g=e=>{const t=d(e[al])
return t?(t.technique_level||0)-(t[aA]||0):null},w=e=>{const t=g(e)
return null==t?null:e[aA]+t},y=e=>{const t=e&&"boost"===e.core?(e=>{let t=0
for(const a of e.skill_grants||[]){const e=c(a[bK])
if(!e)return null
t+=Z(e,n(1,a[b_]||1),0)}return t})(e):null
return null==t?null:n(1,Math.ceil(t/2))},v=e=>{const t=d(e[al])
return Boolean(t)&&("none"===t.core||t.mode&&al!==t.mode)},b=e=>{const t=d(e[al])
if(v(e))return e[aA]
const n=y(t)
return null!=n?n:a(23,t&&aN==typeof t[cq]?t[cq]:23)}
if((()=>{for(const e of r[aC]||[]){const t=y(d(e[al]))
null!=t&&(e[aA]=t)}})(),o){for(const e of r[aC]||[]){const t=g(e)
if(null==t){m[c5][ap]("no Technique file for a row")
continue}const n=(e[aB]||0)>0?h+3:h,s=a(b(e),n-t)
s>e[aA]&&(e[aA]=s)}return{sheet:r,report:m}}const _=25+3*(h-1),k=h+7,$=(r.flaws||[])[bc]((e,t)=>{return e+Q(r,(n=t.flaw,l(i.flaw,n)||(r[dy]||[])[bq](e=>H(e.flaw)===H(t.flaw))||{}),t)
var n},0),x=r.race_mods||{},S=e=>(x.race?.[e]||0)+(x.subrace?.[e]||0),j=S("skillPointBonus"),q=()=>{return e=h,(by===(t=p)?25+7*(e-1):[bJ,cr,cu][ad](t)?10+3*(e-1):20+6*(e-1))+a(h+7,$)+j
var e,t},O=()=>(r[bz]||[])[bc]((e,t)=>e+Z(c(t[bK])||{},t[b_],V(r,t)),0),C=(e,t=r[bz])=>(t||[])[bc]((t,a)=>t+((c(a[bK])||{}).stat_adjustments||[])[ac](t=>t.stat===e)[bc]((e,t)=>e+t.initial+n(0,a[b_]-1)*t.per_rank,0),0),M=()=>r[aC]||[],N=["strength","agility","mind","spirit","guts"],I={...r[aY]||{}},T=N[bc]((e,t)=>e+(I[t]||0),0)
if(T>_)m[c5][ap]("attributes over budget ("+T+"/"+_+"): unchanged")
else if(T>0){const e={}
for(const t of N)e[t]=(I[t]||0)/T
for(const t of N)I[t]=n(I[t]||0,a(k,Math.floor(e[t]*_)))
let t=_-N[bc]((e,t)=>e+I[t],0)
for(;t>0;){const n=N[ac](e=>I[e]<k)
if(!n[ab])break
n.sort((t,n)=>e[n]*_-I[n]-(e[t]*_-I[t])||N[aZ](t)-N[aZ](n)),I[n[0]]++,t--}r[aY]=I}for(let e=!0;e;){e=!1
const t=(r[bz]||[]).map((e,t)=>({k:e,i:t})).sort((e,t)=>t.k[b_]-e.k[b_]||e.i-t.i)
for(const{k:n}of t){const t=c(n[bK])
t&&!["boost-only","weaken-only"][ad](t.availability)&&(n[b_]+V(r,n)+1>K(t,h)||(t[cf]||0)<=0||q()-O()<t[cf]||(n[b_]++,e=!0))}}const D=()=>((e,t)=>{const s=a(4,e-1),i=n(0,a(5,e-5)),r=n(0,a(5,e-10)),o=n(0,e-15),l=12+4*s+5*i+6*r+7*o
return by===t?l+2+(e-1):[bJ,"swarm",cu][ad](t)?6+2*s+3*i+3*r+4*o:cr===t?3+s+2*n(0,e-5):l})(h,p)+C("technique_points")-M()[bc]((e,t)=>{const a=w(t)
return null==a||v(t)?e:e+(t[aB]>0?n(0,a-(5*t[aB]+3)):a)},0),A=()=>M()[ac](e=>!(e[aB]>0||null==w(e)||v(e))),E=(e,t)=>e[aA]+1<=b(e)&&w(e)+1<=t
for(;;){const e=A()[ac](e=>w(e)<h&&E(e,h))
if(!e[ab]||D()<1)break
e.sort((e,t)=>w(e)-w(t)||M()[aZ](e)-M()[aZ](t)),e[0][aA]++}const F=A().map((e,t)=>({r:e,i:t})).sort((e,t)=>w(t.r)-w(e.r)||e.i-t.i)[au](0,2).map(e=>e.r)
for(let e=!0;e&&D()>=1;){e=!1
for(const t of F)D()>=1&&E(t,h+3)&&(t[aA]++,e=!0)}for(const e of M()[ac](e=>e[aB]>0&&null!=w(e)))for(;E(e,h+3)&&!((w(e)+1>5*e[aB]+3?1:0)>D());)e[aA]++
D()<0&&m[c5][ap]("technique points overspent before build-up ("+D()+cD)
for(const e of M()){const t=w(e)
null!=t&&t>h+3&&m[c5][ap]("a Technique at "+t+" is above level + 3")}const z=r.stat_mods||{},W=t=>C(t)-C(t,e[bz]||[]),L=r[aY]||{},R=cr===p?15:Math.ceil((50+5*L.strength+10*L.guts+10*h+(z[dz]||0)+W(dz))*(by===p?2:[bJ,cu][ad](p)?.5:1))+S("healthBonus"),B=(8+2*L.spirit+2*L.mind+4*h+(z[a9]||0)+W(a9))*(by===p?2:1)+S("staminaBonus")
return aN==typeof e.hp&&(r.hp=R),aN==typeof e[bb]&&(r[bb]=B),m.attributes_left=_-N[bc]((e,t)=>e+((r[aY]||{})[t]||0),0),m.skill_left=q()-O(),m.technique_left=D(),m.ultimate_slots_empty=n(0,a(4,Math.floor(h/5))-M()[ac](e=>e[aB]>0)[ab]),m.max_hp=R,m[a9]=B,{sheet:r,report:m}}async function X(game,e){const t=(e,t)=>(e||[]).map(e=>e[t]&&(e[t][ak]||e[t][bk]))[ac](Boolean),n=t(e[aC],al),a=n[ab]?await game.files("Technique").getMany(n):[],i={technique:{},skill:{},flaw:{}}
a[bF]((e,t)=>{e&&(i[al][n[t]]=e)})
const r=a[aP](e=>e&&"boost"===e.core?t(e.skill_grants,bK):[]),o=[...s(t(e[bz],bK)[aM](r))]
return(o[ab]?await game.files("Valor Skill").getMany(o):[])[bF]((e,t)=>{e&&(i[bK][o[t]]=e)}),i}
